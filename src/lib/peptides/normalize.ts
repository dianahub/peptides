import { PEPTIDES, type PeptideEntry } from "./data";
import { BLENDS, lookupBlend, type BlendEntry } from "./blends";

export interface PeptideMatch {
  found: true;
  kind: "peptide";
  id: string;
  canonicalName: string;
  synonyms: string[];
}

export interface BlendMatch {
  found: true;
  kind: "blend";
  id: string;
  canonicalName: string;
  synonyms: string[];
  ingredientIds: string[];
  topicTitle: string | null;
}

export interface NotFoundResult {
  found: false;
  didYouMean: string | null;
}

/**
 * Historical alias — callers that only cared about peptide matches used
 * this name. New code should use {@link LookupResult}.
 */
export type NormalizeResult = PeptideMatch;
export type LookupResult = PeptideMatch | BlendMatch | NotFoundResult;

function levenshtein(a: string, b: string): number {
  const m = a.length;
  const n = b.length;
  const dp: number[] = Array.from({ length: n + 1 }, (_, i) => i);
  for (let i = 1; i <= m; i++) {
    let prev = dp[0];
    dp[0] = i;
    for (let j = 1; j <= n; j++) {
      const temp = dp[j];
      dp[j] =
        a[i - 1] === b[j - 1]
          ? prev
          : 1 + Math.min(prev, dp[j], dp[j - 1]);
      prev = temp;
    }
  }
  return dp[n];
}

function normalize(s: string): string {
  return s.toLowerCase().replace(/[\s\-_:+]/g, "");
}

function allTokens(entry: PeptideEntry): string[] {
  return [entry.canonicalName, ...entry.synonyms];
}

function toBlendMatch(entry: BlendEntry): BlendMatch {
  return {
    found: true,
    kind: "blend",
    id: entry.id,
    canonicalName: entry.canonicalName,
    synonyms: entry.synonyms,
    ingredientIds: entry.ingredientIds,
    topicTitle: entry.topicTitle,
  };
}

/**
 * Exact match (case- and punctuation-insensitive). Blends are matched
 * before single peptides so a query like "klow" or "ipamorelin cjc"
 * resolves to the blend rather than falling through to a didYouMean.
 */
export function lookup(input: string): LookupResult {
  const blend = lookupBlend(input);
  if (blend) return toBlendMatch(blend.entry);

  const key = normalize(input);
  for (const entry of PEPTIDES) {
    if (allTokens(entry).some((t) => normalize(t) === key)) {
      return {
        found: true,
        kind: "peptide",
        id: entry.id,
        canonicalName: entry.canonicalName,
        synonyms: entry.synonyms,
      };
    }
  }

  return { found: false, didYouMean: didYouMean(input) };
}

/** Returns canonical name + all synonyms for a known peptide ID, or null. */
export function getSynonyms(id: string): string[] | null {
  const entry = PEPTIDES.find((p) => p.id === id);
  return entry ? [entry.canonicalName, ...entry.synonyms] : null;
}

/**
 * Returns the closest matching canonical name when the input doesn't match
 * exactly, or null if nothing is close enough (threshold: 40% of input length).
 * Pool: peptide canonical names/synonyms + blend canonical names/synonyms.
 */
export function didYouMean(input: string): string | null {
  const key = normalize(input);
  const threshold = Math.max(2, Math.floor(key.length * 0.4));

  let best: string | null = null;
  let bestDist = Infinity;

  for (const entry of PEPTIDES) {
    for (const token of allTokens(entry)) {
      const dist = levenshtein(key, normalize(token));
      if (dist < bestDist) {
        bestDist = dist;
        best = entry.canonicalName;
      }
    }
  }
  for (const entry of BLENDS) {
    for (const token of [entry.canonicalName, ...entry.synonyms]) {
      const dist = levenshtein(key, normalize(token));
      if (dist < bestDist) {
        bestDist = dist;
        best = entry.canonicalName;
      }
    }
  }

  return bestDist <= threshold ? best : null;
}
