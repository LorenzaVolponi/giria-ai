import { describe, expect, it } from "vitest";
import { CURATED_SLANG_2026 } from "../src/lib/slang-curated-2026";
import { getTerm, SLANG_DATA } from "../src/lib/slang-data";

describe("curated 2026 additions", () => {
  it("contains more than forty distinct contextual slang records", () => {
    expect(CURATED_SLANG_2026.length).toBeGreaterThanOrEqual(40);
    const names = CURATED_SLANG_2026.map((item) => item.term.toLocaleLowerCase("pt-BR"));
    expect(new Set(names).size).toBe(names.length);
  });
  it("includes the 2026 digital references and regional vocabulary in the live dictionary", () => {
    for (const term of ["sabor energético", "son", "42", "telezé", "barril dobrado", "magote"]) {
      expect(getTerm(term)?.meaning.length).toBeGreaterThan(15);
      expect(SLANG_DATA.some((entry) => entry.term === term)).toBe(true);
    }
  });
  it("keeps examples and safety notes for each new entry", () => {
    for (const item of CURATED_SLANG_2026) {
      expect(item.safeExample.length).toBeGreaterThan(10);
      expect(item.contextNotes.length).toBeGreaterThan(10);
      expect(item.variations).toBeInstanceOf(Array);
    }
  });
});
