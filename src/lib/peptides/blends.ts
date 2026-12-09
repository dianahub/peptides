import topicDetails from "@/data/topicDetails.json";
import { PEPTIDES, type PeptideEntry } from "./data";
import { slugify } from "@/lib/slugify";

export interface BlendEntry {
  id: string;
  canonicalName: string;
  synonyms: string[];
  ingredientIds: string[];
  /**
   * Title in topicDetails.json. Null if no dedicated topic page exists
   * for this blend yet.
   */
  topicTitle: string | null;
}

export const BLENDS: BlendEntry[] = [
  {
    id: "klow",
    canonicalName: "KLOW",
    synonyms: ["klow blend"],
    ingredientIds: ["ghk-cu", "kpv", "bpc-157", "tb-500"],
    topicTitle: "KLOW",
  },
  {
    id: "ipamorelin-cjc-1295",
    canonicalName: "Ipamorelin + CJC-1295",
    synonyms: ["ipamorelin cjc", "cjc ipamorelin", "cjc-1295 ipamorelin"],
    ingredientIds: ["ipamorelin", "cjc-1295"],
    topicTitle: null,
  },
  {
    id: "semax-selank",
    canonicalName: "Semax + Selank",
    synonyms: ["semax selank", "selank semax"],
    ingredientIds: ["semax", "selank"],
    topicTitle: "Semax + Selank",
  },
];

function normalize(s: string): string {
  return s.toLowerCase().replace(/[\s\-_:+]/g, "");
}

export interface BlendLookupResult {
  entry: BlendEntry;
  matchedTerm: string;
}

/**
 * Case- and punctuation-insensitive blend lookup. Returns the first
 * blend whose canonical name or any synonym matches the normalized
 * input, or null.
 */
export function lookupBlend(input: string): BlendLookupResult | null {
  const key = normalize(input);
  if (!key) return null;
  for (const entry of BLENDS) {
    const tokens = [entry.canonicalName, ...entry.synonyms];
    for (const t of tokens) {
      if (normalize(t) === key) return { entry, matchedTerm: t };
    }
  }
  return null;
}

/**
 * Resolve the ingredient peptide entries for a blend, preserving the
 * order declared in BLENDS[].ingredientIds. Ingredients that are not in
 * PEPTIDES are silently skipped (should not happen in normal builds).
 */
export function blendIngredients(entry: BlendEntry): PeptideEntry[] {
  const byId = new Map(PEPTIDES.map((p) => [p.id, p]));
  return entry.ingredientIds
    .map((id) => byId.get(id))
    .filter((p): p is PeptideEntry => p != null);
}

/**
 * Returns the topic slug for a blend if a topic entry exists in
 * topicDetails.json, otherwise null.
 */
export function blendTopicSlug(entry: BlendEntry): string | null {
  if (!entry.topicTitle) return null;
  const titles = Object.keys(topicDetails as Record<string, unknown>);
  if (!titles.includes(entry.topicTitle)) return null;
  return slugify(entry.topicTitle);
}

/** All blend canonical names + synonyms, for fuzzy suggestion pools. */
export function allBlendTokens(): string[] {
  return BLENDS.flatMap((b) => [b.canonicalName, ...b.synonyms]);
}

/**
 * If this peptide id is an ingredient of a blend that has its own topic
 * page, return the blend's canonical name and topic slug. Used by the
 * research PeptideCard to show "Part of the <blend> blend →" when the
 * peptide has no topic page of its own but its parent blend does.
 */
export function blendParentForPeptide(
  peptideId: string,
): { name: string; slug: string } | null {
  for (const blend of BLENDS) {
    if (!blend.ingredientIds.includes(peptideId)) continue;
    const slug = blendTopicSlug(blend);
    if (slug) return { name: blend.canonicalName, slug };
  }
  return null;
}
