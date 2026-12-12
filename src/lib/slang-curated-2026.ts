import type { PopularityStatus, RiskLevel, SlangTerm } from "./slang-data";
type Entry = readonly [
  term: string, meaning: string, safeExample: string, category: string,
  region: string, variations: readonly string[], popularityStatus: PopularityStatus,
  riskLevel: RiskLevel, origin: string, contextNotes?: string
];

/** Curadoria de expressões documentadas; sem geração em runtime ou consultas externas. */
const entries: Entry[] = [
  [
    "sabor energético",
    "Resposta circular e engraçada usada para brincar quando alguém explica um sabor sem explicar nada.",
    "Perguntei qual era o sabor e me disseram: sabor energético.",
    "meme",
    "Brasil / internet",
    [
      "sabor de energético"
    ],
    "trending",
    "green",
    "Meme brasileiro destacado nas retrospectivas de 2026."
  ],
  [
    "son",
    "Interjeição ou reação de espanto, constrangimento ou vergonha alheia em determinados memes.",
    "Vi a cena e só consegui responder: son.",
    "meme",
    "Brasil / internet",
    [],
    "trending",
    "yellow",
    "Reação difundida em vídeos curtos em 2026.",
    "Sem o vídeo ou o tom, o significado exato é incerto."
  ],
  [
    "42",
    "Número usado como resposta nonsense em memes, às vezes como tentativa de continuar a brincadeira do 67.",
    "A turma respondeu 42 só pela piada.",
    "meme",
    "Internet",
    [
      "quarenta e dois"
    ],
    "trending",
    "green",
    "Memes numéricos difundidos em 2026.",
    "Pode também ser apenas um número comum; verifique o contexto."
  ],
  [
    "passinho do jamal",
    "Referência a uma coreografia e tendência de vídeos curtos, não a uma palavra com tradução literal.",
    "A turma gravou uma versão do passinho do Jamal.",
    "meme",
    "Brasil / internet",
    [],
    "trending",
    "green",
    "Trend de dança citada entre os fenômenos digitais de 2026."
  ],
  [
    "se toca, babu",
    "Bordão usado em brincadeiras que fazem referência a momentos de reality show.",
    "Ele escreveu se toca, Babu no comentário para brincar com a situação.",
    "meme",
    "Brasil / internet",
    [],
    "trending",
    "yellow",
    "Referência a um bordão associado ao BBB 26.",
    "Fora do meme pode soar como bronca pessoal."
  ],
  [
    "gag de la gag",
    "Expressão de surpresa intensa diante de algo impactante, engraçado ou impressionante.",
    "Ela mostrou o look e o grupo ficou gag de la gag.",
    "meme",
    "Brasil / internet",
    [
      "gag"
    ],
    "trending",
    "green",
    "Linguagem de comunidades digitais e cultura pop."
  ],
  [
    "buffado",
    "Algo ou alguém que recebeu vantagem, melhora ou fortalecimento; vem da linguagem de jogos.",
    "Depois da atualização, meu personagem ficou buffado.",
    "gaming",
    "Brasil / gaming",
    [
      "buffar",
      "buff"
    ],
    "ativo",
    "green",
    "Vocabulário de jogos eletrônicos."
  ],
  [
    "nerfado",
    "Algo ou alguém que ficou mais fraco ou perdeu uma vantagem, especialmente após ajuste de um jogo.",
    "A habilidade foi nerfada na nova versão.",
    "gaming",
    "Brasil / gaming",
    [
      "nerfar",
      "nerf"
    ],
    "ativo",
    "green",
    "Vocabulário de balanceamento de jogos."
  ],
  [
    "side quest",
    "Atividade inesperada ou desvio divertido de uma tarefa principal, como uma missão secundária.",
    "Saí para comprar pão e acabei numa side quest com meus amigos.",
    "meme",
    "Brasil / internet",
    [
      "sidequests"
    ],
    "ativo",
    "green",
    "Expressão dos games adaptada à conversa cotidiana."
  ],
  [
    "plot armor",
    "Proteção narrativa que faz um personagem escapar de situações improváveis.",
    "O herói sobreviveu outra vez graças ao plot armor.",
    "cultura",
    "Internet / cultura pop",
    [
      "armadura de roteiro"
    ],
    "ativo",
    "green",
    "Vocabulário informal de fãs de séries, filmes e jogos."
  ],
  [
    "speedrun",
    "Concluir algo o mais rápido possível, como nas partidas cronometradas de games.",
    "Fiz um speedrun da arrumação antes da visita.",
    "gaming",
    "Brasil / internet",
    [
      "speed run"
    ],
    "ativo",
    "green",
    "Comunidades de jogos e desafios de velocidade."
  ],
  [
    "microtrend",
    "Moda ou tendência que aparece e desaparece muito rapidamente nas redes.",
    "Essa microtrend durou só alguns dias.",
    "redes_sociais",
    "Brasil / internet",
    [
      "microtendência"
    ],
    "ativo",
    "green",
    "Discussões de moda e cultura digital."
  ],
  [
    "we listen we don't judge",
    "Frase-meme que propõe ouvir confissões ou histórias sem julgar de imediato.",
    "Na brincadeira, falaram we listen we don't judge antes das histórias.",
    "meme",
    "Internacional / internet",
    [
      "we listen and we don't judge",
      "ouvimos e não julgamos"
    ],
    "ativo",
    "yellow",
    "Formato de brincadeira e confissões nas redes.",
    "A brincadeira não obriga ninguém a aceitar comportamentos prejudiciais."
  ],
  [
    "serviu tudo",
    "Elogio para uma pessoa que entregou uma apresentação, visual ou resultado excelente.",
    "Ela cantou, dançou e serviu tudo no palco.",
    "elogio",
    "Brasil / internet",
    [
      "serviu"
    ],
    "ativo",
    "green",
    "Linguagem informal de fãs e comunidades digitais."
  ],
  [
    "fazer a egípcia",
    "Fingir que não percebeu algo, ignorar discretamente ou se fazer de desentendido.",
    "Vi a confusão, mas preferi fazer a egípcia.",
    "expressão",
    "Brasil",
    [
      "fez a egípcia"
    ],
    "ativo",
    "yellow",
    "Expressão difundida na cultura pop e conversas informais.",
    "O uso pode ser brincalhão ou indicar que alguém evitou se envolver."
  ],
  [
    "era canônica",
    "Fase ou experiência vista como parte importante da história pessoal de alguém.",
    "Minha fase de aprender violão foi uma era canônica.",
    "meme",
    "Brasil / internet",
    [
      "evento canônico"
    ],
    "ativo",
    "green",
    "Vocabulário de narrativas e memes adaptado ao cotidiano."
  ],
  [
    "arre diacho",
    "Interjeição de susto, surpresa ou espanto.",
    "Arre diacho, quase perdi o ônibus!",
    "regional",
    "Norte (AC)",
    [
      "arre diacho!"
    ],
    "regional",
    "green",
    "Expressão popular registrada no Acre."
  ],
  [
    "arrodear",
    "Dar a volta ou contornar uma pessoa, objeto ou caminho.",
    "Arrodeia a praça para chegar do outro lado.",
    "regional",
    "Norte / Nordeste",
    [
      "arrodeia",
      "arrodeando"
    ],
    "regional",
    "green",
    "Vocabulário regional do Brasil."
  ],
  [
    "espocar",
    "Estourar, arrebentar ou fazer um barulho de estouro.",
    "O balão espocou antes da festa.",
    "regional",
    "Norte (AC) / Brasil",
    [
      "espocou"
    ],
    "regional",
    "green",
    "Uso popular documentado no Acre e em outras regiões."
  ],
  [
    "xiringar",
    "Espalhar ou espirrar líquido, conforme o uso regional.",
    "Cuidado para não xiringar água no chão.",
    "regional",
    "Norte (AC)",
    [
      "xiringou"
    ],
    "regional",
    "green",
    "Vocabulário regional do Acre.",
    "Não confundir com sentidos diferentes em outros lugares."
  ],
  [
    "ruma",
    "Grande quantidade ou amontoado de coisas.",
    "Tinha uma ruma de livros para organizar.",
    "regional",
    "Norte / Nordeste",
    [
      "uma ruma"
    ],
    "regional",
    "green",
    "Uso regional brasileiro para quantidade."
  ],
  [
    "eita gota",
    "Interjeição de surpresa ou espanto, às vezes em tom bem-humorado.",
    "Eita gota, esse resultado me surpreendeu!",
    "regional",
    "Nordeste (AL)",
    [
      "eita gota!"
    ],
    "regional",
    "green",
    "Expressão popular de Alagoas."
  ],
  [
    "azogado",
    "Agitado, inquieto ou ansioso, conforme o contexto.",
    "O menino estava azogado antes da viagem.",
    "regional",
    "Nordeste (AL)",
    [
      "azogada",
      "azogou"
    ],
    "regional",
    "yellow",
    "Expressão regional de Alagoas.",
    "Não use a palavra para diagnosticar condições de saúde."
  ],
  [
    "lomba",
    "Em determinados usos regionais, pessoa ou situação engraçada; em outros lugares a palavra tem outros sentidos.",
    "O comentário foi uma lomba, ninguém segurou o riso.",
    "regional",
    "Nordeste (AL)",
    [],
    "regional",
    "yellow",
    "Uso regional de Alagoas.",
    "A palavra também pode significar ladeira; o contexto geográfico importa."
  ],
  [
    "telezé",
    "Reação informal equivalente a perguntar se alguém está sem juízo ou desatento.",
    "Telezé? Era para virar na outra rua!",
    "regional",
    "Norte (AM)",
    [
      "tu é leso é"
    ],
    "regional",
    "yellow",
    "Abreviação de expressão usada no Amazonas.",
    "Pode soar ofensiva dependendo da intimidade."
  ],
  [
    "te arreda",
    "Pedido para a pessoa sair da frente ou se afastar um pouco.",
    "Te arreda que vou passar com a caixa.",
    "regional",
    "Norte (AM)",
    [
      "arreda",
      "se arreda"
    ],
    "regional",
    "yellow",
    "Expressão popular do Amazonas."
  ],
  [
    "de rocha",
    "De verdade, com sinceridade ou com convicção.",
    "De rocha, eu gostei do projeto.",
    "regional",
    "Norte (AM)",
    [
      "é de rocha"
    ],
    "regional",
    "green",
    "Expressão coloquial do Amazonas."
  ],
  [
    "dana de rato",
    "Enrolação ou situação confusa, conforme a fala regional.",
    "Deixa dessa dana de rato e conta logo.",
    "regional",
    "Norte (AM)",
    [],
    "regional",
    "yellow",
    "Expressão popular registrada no Amazonas.",
    "O sentido depende da situação e da região."
  ],
  [
    "no olho",
    "Resposta certeira, direta ou muito precisa em uso regional.",
    "Ele respondeu no olho e acertou.",
    "regional",
    "Norte (AM)",
    [],
    "regional",
    "green",
    "Uso informal regional no Amazonas.",
    "Não interpretar literalmente sem considerar a frase."
  ],
  [
    "comer água",
    "Sair para beber, geralmente associado a bebidas alcoólicas em contextos baianos.",
    "O pessoal falou em comer água depois do evento.",
    "regional",
    "Nordeste (BA)",
    [],
    "regional",
    "yellow",
    "Expressão coloquial baiana.",
    "Pode se referir a bebida alcoólica; o contexto é essencial."
  ],
  [
    "crocodilagem",
    "Atitude desleal, trapaça ou tentativa de enganar alguém.",
    "Prometer ajuda e sumir foi crocodilagem.",
    "regional",
    "Nordeste (BA)",
    [
      "crocodilar"
    ],
    "regional",
    "yellow",
    "Gíria regional baiana."
  ],
  [
    "barril dobrado",
    "Situação especialmente complicada, difícil ou tensa.",
    "O trânsito hoje está barril dobrado.",
    "regional",
    "Nordeste (BA)",
    [
      "barril"
    ],
    "regional",
    "yellow",
    "Gíria popular na Bahia.",
    "Pode ter sentidos diferentes do termo isolado barril."
  ],
  [
    "parta a mil",
    "Mandato ou conselho para sair bem depressa.",
    "Se está atrasado, parta a mil!",
    "regional",
    "Nordeste (BA)",
    [],
    "regional",
    "green",
    "Expressão coloquial baiana."
  ],
  [
    "dar um zig",
    "Enganar, despistar ou fazer um movimento para escapar de algo.",
    "Ele tentou dar um zig na conversa.",
    "regional",
    "Nordeste (BA)",
    [
      "deu um zig"
    ],
    "regional",
    "yellow",
    "Expressão popular baiana.",
    "Pode ser brincadeira ou indicar engano intencional."
  ],
  [
    "acunhar",
    "Apertar o passo, insistir ou chegar com vontade, a depender da região.",
    "Acunha que ainda dá tempo de terminar!",
    "regional",
    "Nordeste (CE)",
    [
      "acunha"
    ],
    "regional",
    "green",
    "Expressão regional cearense.",
    "Verifique o contexto: pode ser incentivo ou pressão."
  ],
  [
    "bregueço",
    "Objeto ou coisa considerada antiquada, estranha ou sem utilidade.",
    "Achei um bregueço guardado no armário.",
    "regional",
    "Nordeste (CE)",
    [],
    "regional",
    "yellow",
    "Vocabulário popular cearense.",
    "Pode soar depreciativo quando dirigido a algo de valor afetivo."
  ],
  [
    "magote",
    "Grupo grande ou aglomeração de pessoas ou coisas.",
    "Chegou um magote de gente para o evento.",
    "regional",
    "Nordeste (CE)",
    [
      "um magote"
    ],
    "regional",
    "green",
    "Vocabulário regional cearense."
  ],
  [
    "ariado",
    "Pessoa confusa, perdida ou desnorteada.",
    "Fiquei ariado tentando achar a saída.",
    "regional",
    "Nordeste (CE)",
    [
      "ariada"
    ],
    "regional",
    "yellow",
    "Expressão regional cearense.",
    "O sentido é coloquial, não diagnóstico clínico."
  ],
  [
    "ceroto",
    "Sujeira acumulada, frequentemente na pele ou em objetos.",
    "Lava a mão para tirar esse ceroto.",
    "regional",
    "Nordeste (CE)",
    [],
    "regional",
    "yellow",
    "Vocabulário popular cearense."
  ],
  [
    "pitiú",
    "Odor forte, geralmente associado a peixe ou água do rio.",
    "Depois da pescaria ficou um pitiú no barco.",
    "regional",
    "Norte",
    [
      "pitiu"
    ],
    "regional",
    "green",
    "Expressão regional do Norte do Brasil."
  ],
  [
    "carapanã",
    "Nome regional para mosquito, comum em parte do Norte.",
    "Fecha a janela para não entrar carapanã.",
    "regional",
    "Norte",
    [
      "carapanãs"
    ],
    "regional",
    "green",
    "Vocabulário popular do Norte do Brasil."
  ],
  [
    "aperriado",
    "Muito preocupado, aflito ou ocupado.",
    "Tô aperriado com as provas desta semana.",
    "regional",
    "Nordeste",
    [
      "aperreado",
      "aperreio"
    ],
    "regional",
    "yellow",
    "Expressão informal nordestina.",
    "O uso é coloquial e não substitui avaliação de sofrimento real."
  ],
  [
    "ficar pianinho",
    "Ficar quieto, discreto ou evitar chamar atenção.",
    "Depois do aviso, ele ficou pianinho.",
    "expressão",
    "Brasil",
    [
      "ficou pianinho"
    ],
    "ativo",
    "green",
    "Expressão popular brasileira."
  ],
  [
    "jogo de cintura",
    "Capacidade de se adaptar e contornar situações difíceis.",
    "Precisou de jogo de cintura para resolver o atraso.",
    "expressão",
    "Brasil",
    [],
    "ativo",
    "green",
    "Expressão popular brasileira."
  ]
];

export const CURATED_SLANG_2026: SlangTerm[] = entries.map(
  ([term, meaning, safeExample, category, region, variations, popularityStatus, riskLevel, origin, contextNotes]) => ({
    term,
    meaning,
    adultTranslation: meaning,
    context: category === "regional"
      ? "Uso coloquial que pode variar conforme a região e a situação."
      : "Expressão informal encontrada em conversas, jogos ou conteúdos digitais.",
    category,
    riskLevel,
    safeExample,
    contextNotes: contextNotes ?? "O significado depende do contexto, da intenção e de quem fala.",
    origin,
    variations: [...variations],
    popularityStatus,
    region,
  }),
);
