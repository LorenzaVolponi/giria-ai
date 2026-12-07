import { NextResponse } from "next/server";
import { SLANG_DATA } from "@/lib/slang-data";
import { evaluateIndexQuality } from "@/lib/index-quality";

export const dynamic = "force-static";
export const revalidate = 86400;

export async function GET() {
  const site = process.env.NEXT_PUBLIC_SITE_URL || "https://giria-ai.volponi.tech";
  const answers = SLANG_DATA
    .filter((term) => evaluateIndexQuality(term).indexable)
    .map((term) => {
      const encoded = encodeURIComponent(term.term);
      const url = `${site}/o-que-significa/${encoded}`;
      return {
        "@type": "DataFeedItem",
        item: {
          "@type": "Question",
          "@id": `${url}#question`,
          name: `O que significa ${term.term}?`,
          url: `${site}/answer/${encoded}`,
          citation: `${site}/citation/${encoded}`,
        },
      };
    });

  return NextResponse.json(
    {
      "@context": "https://schema.org",
      "@type": "DataFeed",
      "@id": `${site}/answers.json#feed`,
      name: "Gíria AI — Answer Feed",
      description: "Índice compacto de perguntas canônicas sobre gírias brasileiras. Cada item aponta para a resposta completa e sua evidência.",
      inLanguage: "pt-BR",
      publisher: { "@id": `${site}/#organization` },
      canonicalSite: site,
      answerEndpointTemplate: `${site}/answer/{termo}`,
      citationEndpointTemplate: `${site}/citation/{termo}`,
      readinessPolicy: "O índice não afirma prontidão editorial. Consulte a resposta completa e citationEndpointTemplate por termo.",
      itemCount: answers.length,
      dataFeedElement: answers,
    },
    {
      headers: {
        "cache-control": "public, max-age=3600, s-maxage=86400, stale-while-revalidate=86400",
        "content-language": "pt-BR",
        "x-robots-tag": "index, follow",
        link: `<${site}/answers.json>; rel="canonical", <${site}/ai-index.json>; rel="describedby"`,
      },
    },
  );
}
