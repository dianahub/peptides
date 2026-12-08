import { db } from "@/db";
import { sql } from "drizzle-orm";
import { PEPTIDES } from "@/lib/peptides/data";
import { GOALS } from "@/lib/goals/data";
import { lookup as lookupPeptide, didYouMean as peptideDidYouMean } from "@/lib/peptides/normalize";
import {
  BLENDS,
  blendIngredients,
  blendTopicSlug,
  blendParentForPeptide,
} from "@/lib/peptides/blends";
import { lookupGoal, type Lang } from "@/lib/goals/normalize";
import { evidenceLabel, type EvidenceLabel } from "@/lib/evidence/label";
import { peptideTopic, type TopicDetail } from "@/lib/peptides/topic-map";
import { videosForPeptide, youtubeSearchUrl } from "@/lib/videos/for-peptide";
import { getFeaturedVideosForSlugs, mergeFeatured } from "@/lib/videos/featured";
import type { VideoEntry } from "@/types/videos";

export interface TopPaper {
  pmid: string | null;
  title: string | null;
  pubYear: number | null;
  species: string[] | null;
  studyType: string | null;
  sampleSize: number | null;
  evidenceScore: number | null;
  pubmedUrl: string | null;
}

export interface PeptideCard {
  id: string;
  canonicalName: string;
  synonyms: string[];
  fdaStatus: string | null;
  fdaIndication: string | null;
  /** i18n key for a secondary note under the FDA status line, or null. */
  fdaStatusNote: string | null;
  paperCount: number;
  bestEvidence: EvidenceLabel | null;
  topPapers: TopPaper[];
  topicSlug: string | null;
  topicTitle: string | null;
  topicDetail: TopicDetail | null;
  /** Parent blend topic (if this peptide is an ingredient of a blend
   *  that has its own topic page). */
  parentBlend: { name: string; slug: string } | null;
  ourVideos: VideoEntry[];
  youtubeUrlEn: string;
  youtubeUrlEs: string;
}

export type Matched =
  | { kind: "goal"; slug: string; matchedTerm: string; lang: Lang }
  | { kind: "peptide"; id: string; canonicalName: string }
  | { kind: "blend"; id: string; canonicalName: string };

export interface BlendCardData {
  id: string;
  canonicalName: string;
  synonyms: string[];
  ingredients: { id: string; canonicalName: string }[];
  topicSlug: string | null;
  topicTitle: string | null;
}

export interface SearchResult {
  query: string;
  matched: Matched | null;
  didYouMean: string | null;
  blend: BlendCardData | null;
  peptides: PeptideCard[];
}

type PaperRow = {
  pmid: string | null;
  title: string | null;
  pub_year: number | null;
  species: string[] | null;
  study_type: string | null;
  sample_size: number | null;
  evidence_score: number | null;
} & Record<string, unknown>;

function pubmedUrl(pmid: string | null): string | null {
  return pmid ? `https://pubmed.ncbi.nlm.nih.gov/${pmid}/` : null;
}

function peptideLowerNames(id: string): string[] {
  const p = PEPTIDES.find((x) => x.id === id);
  if (!p) return [];
  return [p.canonicalName, ...p.synonyms].map((s) => s.toLowerCase());
}

/** Build `ARRAY[$1,$2,…]::<type>` from a JS array for use with `ANY(…)`. */
function arrayLiteral(values: string[], pgType: string) {
  if (values.length === 0) return sql`ARRAY[]::${sql.raw(pgType)}[]`;
  const parts = values.map((v, i) => (i === 0 ? sql`${v}` : sql`, ${v}`));
  return sql`ARRAY[${sql.join(parts)}]::${sql.raw(pgType)}[]`;
}

async function paperRowsForPeptide(
  peptideId: string,
  goalSlug: string | null,
  limit: number,
): Promise<PaperRow[]> {
  const names = peptideLowerNames(peptideId);
  if (names.length === 0) return [];

  const nameArr = arrayLiteral(names, "text");

  if (goalSlug) {
    const res = await db.execute<PaperRow>(sql`
      SELECT pmid, title, pub_year, species, study_type::text, sample_size, evidence_score
      FROM papers
      WHERE ${goalSlug} = ANY(goals)
        AND LOWER(extraction->>'peptide') = ANY(${nameArr})
      ORDER BY COALESCE(evidence_score, 0) DESC,
               pub_year DESC NULLS LAST,
               pmid DESC
      LIMIT ${limit}
    `);
    return Array.from(res) as PaperRow[];
  }

  const res = await db.execute<PaperRow>(sql`
    SELECT pmid, title, pub_year, species, study_type::text, sample_size, evidence_score
    FROM papers
    WHERE LOWER(extraction->>'peptide') = ANY(${nameArr})
    ORDER BY COALESCE(evidence_score, 0) DESC,
             pub_year DESC NULLS LAST,
             pmid DESC
    LIMIT ${limit}
  `);
  return Array.from(res) as PaperRow[];
}

async function paperCountForPeptide(
  peptideId: string,
  goalSlug: string | null,
): Promise<number> {
  const names = peptideLowerNames(peptideId);
  if (names.length === 0) return 0;
  const nameArr = arrayLiteral(names, "text");
  if (goalSlug) {
    const res = await db.execute<{ cnt: string } & Record<string, unknown>>(sql`
      SELECT COUNT(*)::text AS cnt FROM papers
      WHERE ${goalSlug} = ANY(goals)
        AND LOWER(extraction->>'peptide') = ANY(${nameArr})
    `);
    const row = Array.from(res)[0] as { cnt: string } | undefined;
    return Number(row?.cnt ?? 0);
  }
  const res = await db.execute<{ cnt: string } & Record<string, unknown>>(sql`
    SELECT COUNT(*)::text AS cnt FROM papers
    WHERE LOWER(extraction->>'peptide') = ANY(${nameArr})
  `);
  const row = Array.from(res)[0] as { cnt: string } | undefined;
  return Number(row?.cnt ?? 0);
}

function toCard(
  entry: (typeof PEPTIDES)[number],
  rows: PaperRow[],
  paperCount: number,
  locale: Lang,
): PeptideCard {
  const topPapers: TopPaper[] = rows.map((r) => ({
    pmid: r.pmid,
    title: r.title,
    pubYear: r.pub_year,
    species: r.species,
    studyType: r.study_type,
    sampleSize: r.sample_size,
    evidenceScore: r.evidence_score,
    pubmedUrl: pubmedUrl(r.pmid),
  }));
  const bestEvidence = rows[0]
    ? evidenceLabel({
        studyType: rows[0].study_type,
        species: rows[0].species,
        sampleSize: rows[0].sample_size,
      })
    : null;
  const topic = peptideTopic(entry, locale);
  return {
    id: entry.id,
    canonicalName: entry.canonicalName,
    synonyms: entry.synonyms,
    fdaStatus: entry.fdaStatus ?? null,
    fdaIndication: entry.fdaIndication,
    fdaStatusNote: entry.fdaStatusNote ?? null,
    paperCount,
    bestEvidence,
    topPapers,
    topicSlug: topic?.slug ?? null,
    topicTitle: topic?.title ?? null,
    topicDetail: topic?.detail ?? null,
    parentBlend: blendParentForPeptide(entry.id),
    ourVideos: videosForPeptide(entry, topic?.slug ?? null),
    youtubeUrlEn: youtubeSearchUrl(entry.canonicalName, "en"),
    youtubeUrlEs: youtubeSearchUrl(entry.canonicalName, "es"),
  };
}

async function peptidesForGoal(goalSlug: string, locale: Lang): Promise<PeptideCard[]> {
  const rows = await db.execute<{ peptide_id: string } & Record<string, unknown>>(sql`
    SELECT pg.peptide_id
    FROM peptide_goals pg
    JOIN goals g ON g.id = pg.goal_id
    WHERE g.slug = ${goalSlug}
  `);
  const ids = Array.from(rows).map((r) => (r as { peptide_id: string }).peptide_id);
  if (ids.length === 0) return [];

  // Map DB peptide ids → local PEPTIDES entries by canonical_name join.
  // DB stores uuids; data.ts uses slug ids. We match via canonical_name.
  const idArr = arrayLiteral(ids, "uuid");
  const names = await db.execute<{ id: string; canonical_name: string } & Record<string, unknown>>(sql`
    SELECT id::text AS id, canonical_name FROM peptides
    WHERE id = ANY(${idArr})
  `);
  const nameById = new Map<string, string>();
  for (const r of Array.from(names) as { id: string; canonical_name: string }[]) {
    nameById.set(r.id, r.canonical_name);
  }

  const cards: PeptideCard[] = [];
  for (const dbId of ids) {
    const canonical = nameById.get(dbId);
    if (!canonical) continue;
    const entry = PEPTIDES.find(
      (p) => p.canonicalName.toLowerCase() === canonical.toLowerCase(),
    );
    if (!entry) continue;
    const [papers, paperCount] = await Promise.all([
      paperRowsForPeptide(entry.id, goalSlug, 3),
      paperCountForPeptide(entry.id, goalSlug),
    ]);
    cards.push(toCard(entry, papers, paperCount, locale));
  }
  // Order by paper count desc, then canonical name.
  cards.sort((a, b) =>
    b.paperCount - a.paperCount || a.canonicalName.localeCompare(b.canonicalName),
  );
  return cards;
}

async function cardForPeptide(peptideId: string, locale: Lang): Promise<PeptideCard | null> {
  const entry = PEPTIDES.find((p) => p.id === peptideId);
  if (!entry) return null;
  const [papers, paperCount] = await Promise.all([
    paperRowsForPeptide(entry.id, null, 3),
    paperCountForPeptide(entry.id, null),
  ]);
  return toCard(entry, papers, paperCount, locale);
}

/**
 * Direct slug lookup — bypasses all text normalization. Used by the
 * research-page goal buttons so clicks never depend on the current
 * locale's label rendering.
 */
export async function searchByGoalSlug(
  slug: string,
  lang: Lang = "en",
): Promise<SearchResult> {
  const trimmed = slug.trim();
  if (!trimmed) {
    return { query: slug, matched: null, didYouMean: null, blend: null, peptides: [] };
  }
  // Validate against the static GOALS list so an unknown slug returns
  // "not matched" rather than hitting the DB for nothing.
  const known = GOALS.find((g) => g.slug === trimmed);
  if (!known) {
    return { query: slug, matched: null, didYouMean: null, blend: null, peptides: [] };
  }
  const peptides = await attachFeaturedVideos(
    await peptidesForGoal(trimmed, lang),
    lang,
  );
  return {
    query: slug,
    matched: { kind: "goal", slug: trimmed, matchedTerm: trimmed, lang },
    didYouMean: null,
    blend: null,
    peptides,
  };
}

/** Core search: goal → peptide fallback → empty with didYouMean. */
export async function searchByGoalOrPeptide(
  query: string,
  lang?: Lang,
): Promise<SearchResult> {
  // NFC-normalize to canonicalize any decomposed input from browsers/URL layer
  // before trimming; normalize lib already NFD-strips combining marks internally.
  const trimmed = query.normalize("NFC").trim();
  if (!trimmed) {
    return { query, matched: null, didYouMean: null, blend: null, peptides: [] };
  }

  const goalMatch = lookupGoal(trimmed, lang);
  if (goalMatch.found) {
    const peptides = await attachFeaturedVideos(
      await peptidesForGoal(goalMatch.slug, lang ?? "en"),
      lang ?? "en",
    );
    return {
      query,
      matched: {
        kind: "goal",
        slug: goalMatch.slug,
        matchedTerm: goalMatch.matchedTerm,
        lang: goalMatch.lang,
      },
      didYouMean: null,
      blend: null,
      peptides,
    };
  }

  // Normalizer tries blends before single peptides, so a blend query
  // like "klow" or "ipamorelin cjc" surfaces here first.
  const pepMatch = lookupPeptide(trimmed);
  if (pepMatch.found && pepMatch.kind === "blend") {
    const blendEntry = BLENDS.find((b) => b.id === pepMatch.id);
    if (blendEntry) {
      const ingredientEntries = blendIngredients(blendEntry);
      const cards: PeptideCard[] = [];
      for (const ing of ingredientEntries) {
        const [papers, paperCount] = await Promise.all([
          paperRowsForPeptide(ing.id, null, 3),
          paperCountForPeptide(ing.id, null),
        ]);
        cards.push(toCard(ing, papers, paperCount, lang ?? "en"));
      }
      const withFeatured = await attachFeaturedVideos(cards, lang ?? "en");
      const topicSlug = blendTopicSlug(blendEntry);
      const blend: BlendCardData = {
        id: blendEntry.id,
        canonicalName: blendEntry.canonicalName,
        synonyms: blendEntry.synonyms,
        ingredients: ingredientEntries.map((e) => ({
          id: e.id,
          canonicalName: e.canonicalName,
        })),
        topicSlug,
        topicTitle: topicSlug ? blendEntry.topicTitle : null,
      };
      return {
        query,
        matched: { kind: "blend", id: blendEntry.id, canonicalName: blendEntry.canonicalName },
        didYouMean: null,
        blend,
        peptides: withFeatured,
      };
    }
  }

  if (pepMatch.found && pepMatch.kind === "peptide") {
    const card = await cardForPeptide(pepMatch.id, lang ?? "en");
    const entry = PEPTIDES.find((p) => p.id === pepMatch.id);
    const withFeatured = card ? await attachFeaturedVideos([card], lang ?? "en") : [];
    return {
      query,
      matched: entry
        ? { kind: "peptide", id: pepMatch.id, canonicalName: entry.canonicalName }
        : null,
      didYouMean: null,
      blend: null,
      peptides: withFeatured,
    };
  }

  // Neither matched — try to suggest a peptide/blend name as a hint.
  return {
    query,
    matched: null,
    didYouMean: peptideDidYouMean(trimmed),
    blend: null,
    peptides: [],
  };
}

async function attachFeaturedVideos(
  cards: PeptideCard[],
  locale: Lang,
): Promise<PeptideCard[]> {
  const slugs = cards
    .map((c) => c.topicSlug)
    .filter((s): s is string => Boolean(s));
  if (slugs.length === 0) return cards;
  const featuredMap = await getFeaturedVideosForSlugs(slugs, locale);
  return cards.map((c) => {
    if (!c.topicSlug) return c;
    const featured = featuredMap.get(c.topicSlug) ?? [];
    if (featured.length === 0) return c;
    return { ...c, ourVideos: mergeFeatured(featured, c.ourVideos) };
  });
}

export interface GoalForMenu {
  slug: string;
  peptideCount: number;
}

/** Goals with ≥1 linked peptide, for the research-page button bar. */
export async function listGoalsWithPeptides(): Promise<GoalForMenu[]> {
  const rows = await db.execute<{ slug: string; cnt: string } & Record<string, unknown>>(sql`
    SELECT g.slug, COUNT(pg.peptide_id)::text AS cnt
    FROM goals g
    LEFT JOIN peptide_goals pg ON pg.goal_id = g.id
    GROUP BY g.slug
    HAVING COUNT(pg.peptide_id) > 0
    ORDER BY COUNT(pg.peptide_id) DESC, g.slug ASC
  `);
  return (Array.from(rows) as { slug: string; cnt: string }[]).map((r) => ({
    slug: r.slug,
    peptideCount: Number(r.cnt),
  }));
}
