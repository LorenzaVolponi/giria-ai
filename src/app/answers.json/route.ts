import { NextResponse } from "next/server";
import { SLANG_DATA } from "@/lib/slang-data";
import { evaluateIndexQuality } from "@/lib/index-quality";

// Keep the public feed static and compact. Full explanations live at /answer/[term].
// This avoids Vercel's 20 MB ISR fallback limit and per-request feed generation.
export const dynamic = "force-static";
export const revalidate = 86400;

export async function GET() {
  const site = process.env.NEXT_PUBLIC_SITE_URL || "https://giria-ai.volponi.tech";
  const answers = SLANG_DATA
    .filter((term) => evaluateIndexQuality(term).indexable)
    .map((term) => {
      const encoded = encodeURIComponent(term.term);
      const canonicalUrl = `${site}/o-que-significa/${encoded}`;
      const answerUrl = `${site}/answer/${encoded}`;
      return {
        "@type": "Question",
        "@id": `${canonicalUrl}#question`,
        name: `O que significa ${term.term}?`,
        url: canonicalUrl,
        acceptedAnswer: { "@type": "Answer", url: answerUrl },
        citation: `${site}/citation/${encoded}`,
      };
    });

  return NextResponse.json(
    {
      "@context": "https://schema.org",
      "@type": "DataFeed",
      "@id": `${site}/answers.json#feed`,
      name: "Gíria AI — Answer Feed",
      description: "Índice compacto de perguntas sobre gírias brasileiras. A resposta detalhada e os sinais de evidência estão nos endpoints individuais.",
      inLanguage: "pt-BR",
      publisher: { "@id": `${site}/#organization` },
      canonicalSite: site,
      answerEndpointTemplate: `${site}/answer/{termo}`,
      citationEndpointTemplate: `${site}/citation/{termo}`,
      readinessPolicy: "O índice não afirma prontidão editorial. Consulte /citation/{termo} para verificar evidências antes de citar.",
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
