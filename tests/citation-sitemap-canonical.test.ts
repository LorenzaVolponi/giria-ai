import { describe, expect, it } from "vitest";
import { GET as citationSitemap } from "../src/app/sitemap-citation.xml/route";
import { GET as termSitemap } from "../src/app/sitemap-terms.xml/route";

describe("citation sitemap canonical URLs", () => {
  it("uses the same meaning URLs as the term sitemap without changing machine citation routes", async () => {
    const citationXml = await (await citationSitemap()).text();
    const termXml = await (await termSitemap()).text();
    const locations = (xml: string) => [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1]);
    const meaningUrls = locations(citationXml).filter((url) => url.includes("/o-que-significa/"));
    const termUrls = locations(termXml);

    expect(meaningUrls.length).toBeGreaterThanOrEqual(4);
    for (const url of meaningUrls) expect(termUrls).toContain(url);
    for (const term of ["farmar aura", "six seven"]) {
      const canonical = "/o-que-significa/" + encodeURIComponent(term);
      const slug = term.replace(/\s+/g, "-");
      expect(meaningUrls.some((url) => url.endsWith(canonical))).toBe(true);
      expect(meaningUrls.some((url) => url.endsWith("/o-que-significa/" + slug))).toBe(false);
      for (const route of ["citation", "provenance", "source-authority"]) {
        expect(locations(citationXml).some((url) => url.endsWith("/" + route + "/" + slug))).toBe(true);
      }
    }
  });
});
