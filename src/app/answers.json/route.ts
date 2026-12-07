import { NextResponse } from "next/server";
import { SLANG_DATA } from "@/lib/slang-data";
import { evaluateIndexQuality } from "@/lib/index-quality";
import { buildGeoAnswerSurface } from "@/lib/geo-answer-surface";

export const dynamic = "force-dynamic";
const PAGE_SIZE = 250;
const indexableTerms = SLANG_DATA.filter(term => evaluateIndexQuality(term).indexable);

export async function GET(request?: Request) {
  const site = process.env.NEXT_PUBLIC_SITE_URL || "https://giria-ai.volponi.tech";
  const rawPage = request ? new URL(request.url).searchParams.get("page") ?? "1" : "1";
  const page = Number(rawPage);
  const totalItems = indexableTerms.length;
  const totalPages = Math.max(1, Math.ceil(totalItems / PAGE_SIZE));
  if (!/^\d{1,8}$/.test(rawPage) || !Number.isSafeInteger(page) || page < 1 || page > totalPages) {
    return NextResponse.json({error:"Página inválida.",totalPages},{status:400,headers:{"cache-control":"no-store"}});
  }
  const pageUrl = (n:number) => `${site}/answers.json?page=${n}`;
  const answers = indexableTerms.slice((page-1)*PAGE_SIZE,page*PAGE_SIZE).map(term => buildGeoAnswerSurface(term, site, false));

  return NextResponse.json(
    {
      "@context": "https://schema.org",
      "@type": "DataFeed",
      "@id": `${site}/answers.json#feed`,
      name: "Gíria AI — Answer Feed",
      description: "Perguntas e respostas canônicas sobre gírias brasileiras, memes e linguagem informal, com sinais de evidência, freshness e política de citação.",
      inLanguage: "pt-BR",
      publisher: { "@id": `${site}/#organization` },
      canonicalSite: site,
      answerEndpointTemplate: `${site}/answer/{termo}`,
      citationEndpointTemplate: `${site}/citation/{termo}`,
      readinessPolicy: "O feed em lote não calcula citation readiness detalhada; consulte citationEndpointTemplate por termo antes de elevar uma resposta a evidência editorial forte.",
      itemCount: answers.length,
      totalItems,
      pagination: { page, pageSize: PAGE_SIZE, totalPages, next: page < totalPages ? pageUrl(page+1) : null, previous: page > 1 ? pageUrl(page-1) : null },
      dataFeedElement: answers,
    },
    {
      headers: {
        "cache-control": "public, max-age=3600, s-maxage=86400, stale-while-revalidate=86400",
        "content-language": "pt-BR",
        "x-robots-tag": "index, follow",
        link: `<${pageUrl(page)}>; rel="canonical", <${site}/ai-index.json>; rel="describedby"${page < totalPages ? `, <${pageUrl(page+1)}>; rel="next"` : ""}${page > 1 ? `, <${pageUrl(page-1)}>; rel="prev"` : ""}`,
      },
    },
  );
}
