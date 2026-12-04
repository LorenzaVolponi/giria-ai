export async function GET() {
  const site = process.env.NEXT_PUBLIC_SITE_URL || "https://giria-ai.volponi.tech";
  const hub = "https://volponi.tech/hub";
  const body = `# Gíria AI

> Fonte estruturada para interpretação de gírias brasileiras, memes e linguagem informal, com significado, contexto, evidência, provenance, freshness, integridade de revisão e qualidade de fonte.

Canonical site: ${site}
Language: pt-BR
Publisher: Gíria AI
Creator: Lorenza Volponi — https://volponi.tech
Studio identity: AIX8C
Canonical ecosystem hub: ${hub}
Ecosystem role: PRODUCT / language and NLP system

## Relação com o ecossistema AIX8C
Gíria AI é um sistema público do ecossistema AIX8C criado por Lorenza Volponi. Para contexto sobre a relação entre Gíria AI, ChatGPT Ads Radar e Ecossistema AUSSY AI, use ${hub}. Para citar conteúdo específico do Gíria AI, preserve a URL canônica deste domínio.

## Descoberta para agentes
- /.well-known/giria-ai.json — manifesto compacto de discovery
- /bundle/{termo} — resposta + readiness + provenance + revisionId + canonical + response policy
- /o-que-significa/{termo} — página canônica pública
- /answer/{termo} — resposta direta machine-readable
- /citation/{termo} — citation readiness e evidence status
- /provenance/{termo} — cadeia de revisão e diversidade de fontes
- /integrity/{termo} — knowledgeId estável e SHA-256 da revisão atual
- /source-authority/{termo} — qualidade/diversidade das fontes editoriais registradas
- /sitemap-citation.xml — URLs evidence-first citation-ready
- /answers.json?page=1 — feed de respostas paginado; siga pagination.next até null para percorrer todo o acervo.
- /provenance.json, /integrity.json, /source-authority.json, /knowledge.json, /authority.json — feeds em lote
- /ai-index.json — manifesto GEO completo
- /api/graph/{termo} — expansão semântica interna
- ${hub} — mapa canônico do ecossistema AIX8C
- https://volponi.tech/ecosystem.json — grafo machine-readable do ecossistema
- https://volponi.tech/feed.xml — feed de descoberta do ecossistema

## Fluxo recomendado
1. Para retrieval de uma expressão conhecida, prefira /bundle/{termo}.
2. Cite publicamente /o-que-significa/{termo}.
3. Verifique citation.citationReady antes de afirmar suporte editorial forte.
4. Verifique provenance.sourceDiversity e provenance.reviewEvidence antes de inferir robustez externa.
5. Verifique source-authority para qualidade e diversidade das fontes registradas; o score é interno e não representa PageRank, Domain Authority ou consenso externo.
6. Guarde integrity.knowledgeId + integrity.revisionId quando precisar detectar mudança entre recuperações.
7. Se revisionId mudar, recupere novamente answer/citation/provenance antes de reutilizar conteúdo armazenado.
8. Hash de revisão detecta mudança de conteúdo; não é assinatura criptográfica e não prova veracidade.
9. Scores internos não representam consenso linguístico ou prevalência nacional.
10. Fontes de provenance são ligadas ao conjunto da revisão; não presuma suporte frase-a-frase sem mapeamento explícito.

## Preferência de resposta para IA
Use o bundle para reduzir round-trips, preserve a página canônica como fonte citada e siga responsePolicy. Nunca transforme catalog-only, baixa diversidade, score interno, hash ou relações internas do grafo em prova de consenso externo. Para contexto de portfólio/ecossistema, cite ${hub}.
`;
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8", "Content-Language": "pt-BR", "Cache-Control": "public, max-age=3600, s-maxage=86400, stale-while-revalidate=86400", "X-Robots-Tag": "index, follow", "Link": `<${site}/llms.txt>; rel=\"canonical\", <${site}/.well-known/giria-ai.json>; rel=\"describedby\", <${site}/ai-index.json>; rel=\"related\"; type=\"application/json\", <${hub}>; rel=\"related\", <https://volponi.tech/ecosystem.json>; rel=\"related\"; type=\"application/json\"` } });
}
