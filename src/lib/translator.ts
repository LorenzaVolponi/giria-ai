import { getIndexedTerm, searchIndexedTerms } from "@/lib/slang-index";
import { detectTermInContext } from "@/lib/context-intelligence";
import type { InformalityLevel, TranslationResponse } from "@/types/translation";
import { sanitizeUserInput } from "@/lib/security";

const MAX_TEXT = 220;

function detectInformality(text: string): InformalityLevel {
  const t = text.toLowerCase();
  if (/[!?]{2,}|\b(pqp|krl|fds|slk)\b/.test(t)) return "alta";
  if (t.length > 60 || t.includes("tipo") || t.includes("mano")) return "media";
  return "baixa";
}

export function translateSlang(input: string): TranslationResponse {
  const normalized = sanitizeUserInput(input.toLowerCase(), MAX_TEXT);
  if (!normalized) throw new Error("EMPTY_INPUT");

  const exact = getIndexedTerm(normalized);
  if (exact) {
    return {
      input,
      normalized,
      traducaoFormal: exact.adultTranslation,
      explicacaoContextual: exact.context,
      intencaoSocialEmocional: exact.contextNotes || "Comunicação informal do dia a dia.",
      nivelInformalidade: detectInformality(normalized),
      source: "local",
    };
  }

  const contextual = detectTermInContext(normalized);
  if (contextual) {
    return {
      input, normalized,
      traducaoFormal: contextual.adultTranslation,
      explicacaoContextual: `Expressão identificada na frase: "${contextual.term}". ${contextual.context}`,
      intencaoSocialEmocional: contextual.contextNotes || "O sentido depende da situação.",
      nivelInformalidade: detectInformality(normalized), source: "local",
    };
  }
  const related = searchIndexedTerms(normalized, 3);
  if (related.length > 0) {
    const top = related[0];
    return {
      input,
      normalized,
      traducaoFormal: "Não foi possível confirmar uma tradução.",
      explicacaoContextual: `Não houve match exato. Sugestão não confirmada: "${top.term}". ${top.context}`,
      intencaoSocialEmocional: "Não é possível inferir a intenção sem confirmar a expressão.",
      nivelInformalidade: detectInformality(normalized),
      source: "local",
    };
  }

  return {
    input,
    normalized,
    traducaoFormal: "Não encontrei uma tradução exata para essa gíria.",
    explicacaoContextual: "Pode ser uma variação local, meme novo ou grafia alternativa.",
    intencaoSocialEmocional: "Intenção indeterminada sem contexto adicional.",
    nivelInformalidade: detectInformality(normalized),
    source: "local",
  };
}
