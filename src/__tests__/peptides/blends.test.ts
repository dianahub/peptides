import { describe, it, expect } from "vitest";
import {
  BLENDS,
  lookupBlend,
  blendIngredients,
  blendTopicSlug,
} from "@/lib/peptides/blends";
import { lookup } from "@/lib/peptides/normalize";

describe("BLENDS config", () => {
  it("includes KLOW, Ipamorelin + CJC-1295, and Semax + Selank", () => {
    expect(BLENDS.map((b) => b.id).sort()).toEqual(
      ["ipamorelin-cjc-1295", "klow", "semax-selank"],
    );
  });

  it("every blend's ingredientIds resolve to real peptide entries", () => {
    for (const b of BLENDS) {
      const ings = blendIngredients(b);
      expect(ings.length).toBe(b.ingredientIds.length);
      expect(ings.map((i) => i.id)).toEqual(b.ingredientIds);
    }
  });
});

describe("lookupBlend — direct", () => {
  const cases: Array<[string, string]> = [
    // KLOW
    ["KLOW", "klow"],
    ["klow", "klow"],
    ["klow blend", "klow"],
    // Ipamorelin + CJC-1295
    ["Ipamorelin + CJC-1295", "ipamorelin-cjc-1295"],
    ["ipamorelin cjc", "ipamorelin-cjc-1295"],
    ["cjc ipamorelin", "ipamorelin-cjc-1295"],
    ["cjc-1295 ipamorelin", "ipamorelin-cjc-1295"],
    // Semax + Selank
    ["Semax + Selank", "semax-selank"],
    ["semax selank", "semax-selank"],
    ["selank semax", "semax-selank"],
  ];
  it.each(cases)("resolves %s → %s", (input, expectedId) => {
    const r = lookupBlend(input);
    expect(r).not.toBeNull();
    expect(r?.entry.id).toBe(expectedId);
  });

  it("returns null for non-blend queries", () => {
    expect(lookupBlend("BPC-157")).toBeNull();
    expect(lookupBlend("ipamorelin")).toBeNull();
    expect(lookupBlend("semax")).toBeNull();
    expect(lookupBlend("unknown-xyz")).toBeNull();
  });
});

describe("normalize.lookup — blend before peptide", () => {
  it("matches the KLOW blend via canonical and synonym", () => {
    for (const q of ["KLOW", "klow", "klow blend"]) {
      const r = lookup(q);
      expect(r.found).toBe(true);
      if (r.found) {
        expect(r.kind).toBe("blend");
        expect(r.id).toBe("klow");
        expect(r.canonicalName).toBe("KLOW");
      }
    }
  });

  it("matches the Ipamorelin + CJC-1295 blend via synonyms", () => {
    for (const q of ["ipamorelin cjc", "cjc ipamorelin", "cjc-1295 ipamorelin"]) {
      const r = lookup(q);
      expect(r.found).toBe(true);
      if (r.found) {
        expect(r.kind).toBe("blend");
        expect(r.id).toBe("ipamorelin-cjc-1295");
      }
    }
  });

  it("matches the Semax + Selank blend via synonyms", () => {
    for (const q of ["semax selank", "selank semax"]) {
      const r = lookup(q);
      expect(r.found).toBe(true);
      if (r.found) {
        expect(r.kind).toBe("blend");
        expect(r.id).toBe("semax-selank");
      }
    }
  });

  it("still resolves single peptides when the query is not a blend", () => {
    const ipa = lookup("Ipamorelin");
    expect(ipa.found).toBe(true);
    if (ipa.found) {
      expect(ipa.kind).toBe("peptide");
      expect(ipa.id).toBe("ipamorelin");
    }
    const cjc = lookup("CJC-1295");
    expect(cjc.found).toBe(true);
    if (cjc.found) {
      expect(cjc.kind).toBe("peptide");
      expect(cjc.id).toBe("cjc-1295");
    }
    const semax = lookup("Semax");
    expect(semax.found).toBe(true);
    if (semax.found) {
      expect(semax.kind).toBe("peptide");
      expect(semax.id).toBe("semax");
    }
  });
});

describe("blendTopicSlug", () => {
  it("returns 'klow' for KLOW (topic page exists)", () => {
    const klow = BLENDS.find((b) => b.id === "klow")!;
    expect(blendTopicSlug(klow)).toBe("klow");
  });

  it("returns 'semax-selank' for Semax + Selank (topic page exists)", () => {
    const ss = BLENDS.find((b) => b.id === "semax-selank")!;
    expect(blendTopicSlug(ss)).toBe("semax-selank");
  });

  it("returns null for blends without a topic page", () => {
    const ipa = BLENDS.find((b) => b.id === "ipamorelin-cjc-1295")!;
    expect(blendTopicSlug(ipa)).toBeNull();
  });
});
