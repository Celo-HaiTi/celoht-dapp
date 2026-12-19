import type { Course, CourseTranslationStatus, CourseLevel } from "../../courses";

export type AcademyLanguage = Extract<CourseTranslationStatus, "ht" | "en" | "es" | "fr" | "pt-BR">;
type LocalizableCourse = Partial<Pick<Course, "id" | "title" | "summary" | "localizedTitles" | "localizedSummaries">>;

const titleTranslations: Record<string, Partial<Record<AcademyLanguage, string>>> = {
  "trading-market-foundations": {
    ht: "Fondasyon ak Estrikti Mache",
    es: "Fundamentos y estructura de los mercados",
    fr: "Fondements et structure des marchés",
    "pt-BR": "Fundamentos e estrutura dos mercados",
  },
  "trading-technical-analysis": {
    ht: "Analiz Teknik",
    es: "Análisis técnico",
    fr: "Analyse technique",
    "pt-BR": "Análise técnica",
  },
  "trading-price-action": {
    ht: "Chandèl ak Mouvman Pri",
    es: "Velas japonesas y acción del precio",
    fr: "Chandelier et action des prix",
    "pt-BR": "Candles japoneses e ação do preço",
  },
  "trading-risk-management": {
    ht: "Jesyon Risk ak Gwosè Pozisyon",
    es: "Gestión de riesgo y tamaño de posición",
    fr: "Gestion du risque et taille de position",
    "pt-BR": "Gestão de risco e dimensionamento da posição",
  },
  "trading-psychology": {
    ht: "Psikoloji Komès ak Disiplin",
    es: "Psicología del trading y disciplina",
    fr: "Psychologie du trading et discipline",
    "pt-BR": "Psicologia do trading e disciplina",
  },
  "trading-forex": {
    ht: "Komès Lajan Etranje",
    es: "Trading de divisas",
    fr: "Trading des devises",
    "pt-BR": "Trading de câmbio",
  },
  "trading-indices-commodities": {
    ht: "Endis ak Matyè Premyè",
    es: "Índices y materias primas",
    fr: "Indices et matières premières",
    "pt-BR": "Índices e commodities",
  },
  "trading-fundamental-analysis": {
    ht: "Analiz Fondamantal Mache",
    es: "Análisis fundamental de mercados",
    fr: "Analyse fondamentale des marchés",
    "pt-BR": "Análise fundamentalista dos mercados",
  },
  "trading-backtesting": {
    ht: "Tès Retwo ak Validasyon Sistèm",
    es: "Backtesting y validación de sistemas",
    fr: "Backtesting et validation des systèmes",
    "pt-BR": "Backtest e validação de sistemas",
  },
  "trading-professional-journal": {
    ht: "Jounal ak Operasyon Komès Pwofesyonèl",
    es: "Journal profesional y operaciones de trading",
    fr: "Journal professionnel et opérations de trading",
    "pt-BR": "Diário profissional e operações de trading",
  },
};

const summaryByTopic: Record<string, Record<AcademyLanguage, string>> = {
  trading: {
    ht: "Aprann mache, analiz, kontwòl risk, disiplin ak metodoloji komès nan yon kontèks akademik ak pridan.",
    en: "Learn market structure, analysis, risk controls, discipline, and trading methodology in an evidence-based academic context.",
    es: "Aprende estructura de mercado, análisis, controles de riesgo, disciplina y metodología de trading con un enfoque académico.",
    fr: "Apprenez la structure des marchés, l’analyse, les contrôles du risque, la discipline et les méthodes de trading.",
    "pt-BR": "Aprenda estrutura de mercado, análise, controles de risco, disciplina e metodologia de trading com foco acadêmico.",
  },
  crypto: {
    ht: "Etidye teknoloji blockchain, ekonomi dijital, sekirite, ekonomik ak risk ak yon metòd verifyab.",
    en: "Study blockchain technology, digital assets, security, economics, and risk with a verifiable method.",
    es: "Estudia tecnología blockchain, activos digitales, seguridad, economía y riesgo con un método verificable.",
    fr: "Étudiez la blockchain, les actifs numériques, la sécurité, l’économie et le risque avec une méthode vérifiable.",
    "pt-BR": "Estude blockchain, ativos digitais, segurança, economia e risco com um método verificável.",
  },
};

const categoryTitles: Record<string, Record<AcademyLanguage, string>> = {
  trading: {
    ht: "Mache ak komès",
    en: "Markets and Trading",
    es: "Mercados y trading",
    fr: "Marchés et trading",
    "pt-BR": "Mercados e trading",
  },
  cryptocurrency: {
    ht: "Blockchain ak kriptomonnen",
    en: "Blockchain and Cryptocurrency",
    es: "Blockchain y criptomonedas",
    fr: "Blockchain et cryptomonnaies",
    "pt-BR": "Blockchain e criptomoedas",
  },
  fintech: {
    ht: "Bank dijital ak fintech",
    en: "Digital Banking and FinTech",
    es: "Banca digital y tecnología financiera",
    fr: "Banque numérique et fintech",
    "pt-BR": "Bancos digitais e fintech",
  },
  payments: {
    ht: "Rezo kat ak peman",
    en: "Card Networks and Payments",
    es: "Redes de tarjetas y pagos",
    fr: "Réseaux de cartes et paiements",
    "pt-BR": "Redes de cartões e pagamentos",
  },
  fraud: {
    ht: "Prevansyon fwod ak sekirite finansye",
    en: "Fraud Prevention and Financial Security",
    es: "Prevención del fraude y seguridad financiera",
    fr: "Prévention de la fraude et sécurité financière",
    "pt-BR": "Prevenção a fraudes e segurança financeira",
  },
  income: {
    ht: "Antreprenarya dijital",
    en: "Digital Entrepreneurship",
    es: "Emprendimiento digital",
    fr: "Entrepreneuriat numérique",
    "pt-BR": "Empreendedorismo digital",
  },
  investment: {
    ht: "Mache aksyon ak envestisman",
    en: "Stock Markets and Investing",
    es: "Mercados de valores e inversión",
    fr: "Marchés boursiers et investissement",
    "pt-BR": "Mercado de ações e investimentos",
  },
  security: {
    ht: "Sekirite byen dijital",
    en: "Digital Asset Security",
    es: "Seguridad de activos digitales",
    fr: "Sécurité des actifs numériques",
    "pt-BR": "Segurança de ativos digitais",
  },
  "financial-literacy": {
    ht: "Finans pèsonèl",
    en: "Personal Finance",
    es: "Finanzas personales",
    fr: "Finances personnelles",
    "pt-BR": "Finanças pessoais",
  },
  defi: {
    ht: "DeFi ak blockchain",
    en: "DeFi and Blockchain",
    es: "DeFi y blockchain",
    fr: "DeFi et blockchain",
    "pt-BR": "DeFi e blockchain",
  },
  compliance: {
    ht: "Règleman finansye ak konfòmite",
    en: "Financial Regulation and Compliance",
    es: "Regulación financiera y cumplimiento",
    fr: "Réglementation financière et conformité",
    "pt-BR": "Regulação financeira e conformidade",
  },
  analysis: {
    ht: "Analiz finansye avanse",
    en: "Advanced Financial Analysis",
    es: "Análisis financiero avanzado",
    fr: "Analyse financière avancée",
    "pt-BR": "Análise financeira avançada",
  },
};

export function localizedCategoryTitle(schoolId: string, language: AcademyLanguage): string {
  return categoryTitles[schoolId]?.[language] ?? categoryTitles[schoolId]?.en ?? schoolId;
}

export function localizedCourseTitle(course: LocalizableCourse, language: AcademyLanguage): string {
  if (course.localizedTitles?.[language]) return course.localizedTitles[language]!;
  const override = titleTranslations[course.id ?? ""]?.[language];
  if (override) return override;

  if (language === "en") return course.title ?? "";
  const en = course.title ?? "";
  const wordMap: Array<[RegExp, Record<AcademyLanguage, string>]> = [
    [/Foundations/gi, { ht: "Fondasyon", en: "Foundations", es: "Fundamentos", fr: "Fondements", "pt-BR": "Fundamentos" }],
    [/Analysis/gi, { ht: "Analiz", en: "Analysis", es: "Análisis", fr: "Analyse", "pt-BR": "Análise" }],
    [/Security/gi, { ht: "Sekirite", en: "Security", es: "Seguridad", fr: "Sécurité", "pt-BR": "Segurança" }],
    [/Management/gi, { ht: "Jesyon", en: "Management", es: "Gestión", fr: "Gestion", "pt-BR": "Gestão" }],
    [/Investment/gi, { ht: "Envestisman", en: "Investment", es: "Inversión", fr: "Investissement", "pt-BR": "Investimento" }],
  ];
  let translated = en;
  for (const [pattern, replacements] of wordMap) translated = translated.replace(pattern, replacements[language]);
  if (language === "ht") {
    translated = translated
      .replace(/\bCrypto\b/gi, "Kriptomonnen")
      .replace(/\bCryptocurrency\b/gi, "Kriptomonnen")
      .replace(/\bBitcoin\b/gi, "Bitcoin")
      .replace(/\bEthereum\b/gi, "Ethereum")
      .replace(/\bCelo\b/gi, "Celo")
      .replace(/\bStablecoins?\b/gi, "Stablecoin")
      .replace(/\bToken Standards?\b/gi, "Estanda Token")
      .replace(/\bTrading\b/gi, "Komès")
      .replace(/\bTechnical\b/gi, "Teknik")
      .replace(/\bFundamental\b/gi, "Fondamantal")
      .replace(/\bBacktesting\b/gi, "Tès Retwo")
      .replace(/\bPsychology\b/gi, "Psikoloji")
      .replace(/\bProfessional\b/gi, "Pwofesyonèl")
      .replace(/\bJournal\b/gi, "Jounal")
      .replace(/\bMarket\b/gi, "Mache")
      .replace(/\bMarkets\b/gi, "Machè")
      .replace(/\bRisk\b/gi, "Risk")
      .replace(/\bPosition Sizing\b/gi, "Gwosè Pozisyon")
      .replace(/\bPortfolio\b/gi, "Pòtfolyo")
      .replace(/\bStocks?\b/gi, "Aksyon")
      .replace(/\bFinancial\b/gi, "Finansye")
      .replace(/\bLiteracy\b/gi, "Literasi")
      .replace(/\bCompliance\b/gi, "Konfòmite")
      .replace(/\bFraud\b/gi, "Fwod")
      .replace(/\bPrevention\b/gi, "Prevansyon")
      .replace(/\bIncome\b/gi, "Revni")
      .replace(/\bEntrepreneurship\b/gi, "Antreprenarya")
      .replace(/\bCard\b/gi, "Kat")
      .replace(/\bPayments\b/gi, "Pemàn")
      .replace(/\bFinance\b/gi, "Finans")
      .replace(/\bVirtual\b/gi, "Vityèl")
      .replace(/\bDigital\b/gi, "Dijital")
      .replace(/\bSecurity\b/gi, "Sekirite")
      .replace(/\bGovernance\b/gi, "Gouvènans")
      .replace(/\bExchanges?\b/gi, "Bous")
      .replace(/\bBridges?\b/gi, "Pòn")
      .replace(/\bResearch\b/gi, "Rechèch")
      .replace(/\bAdvanced\b/gi, "Avanse");
  }
  return translated;
}

export function localizedCourseSummary(course: LocalizableCourse, language: AcademyLanguage): string {
  if (course.localizedSummaries?.[language]) return course.localizedSummaries[language]!;
  if (course.id?.startsWith("trading-")) return summaryByTopic.trading[language];
  if (course.id?.startsWith("crypto-") || course.id?.startsWith("defi-")) return summaryByTopic.crypto[language];
  if (language === "en") return course.summary ?? "";

  const templates: Record<AcademyLanguage, string> = {
    en: "Learn concepts, practice, and risk controls for ",
    ht: "Aprann konsèp, pratik ak kontwòl risk pou: ",
    es: "Aprende conceptos, práctica y controles de riesgo para: ",
    fr: "Apprenez les concepts, la pratique et les contrôles du risque pour : ",
    "pt-BR": "Aprenda conceitos, prática e controles de risco para: ",
  };
  return `${templates[language]}${localizedCourseTitle(course, language).toLowerCase()}.`;
}

export function localizedLevel(level: CourseLevel, language: AcademyLanguage): string {
  const labels: Record<CourseLevel, Record<AcademyLanguage, string>> = {
    Beginner: { ht: "Debitan", en: "Beginner", es: "Principiante", fr: "Débutant", "pt-BR": "Iniciante" },
    Intermediate: { ht: "Entèmedyè", en: "Intermediate", es: "Intermedio", fr: "Intermédiaire", "pt-BR": "Intermediário" },
    Advanced: { ht: "Avanse", en: "Advanced", es: "Avanzado", fr: "Avancé", "pt-BR": "Avançado" },
    Professional: { ht: "Pwofesyonèl", en: "Professional", es: "Profesional", fr: "Professionnel", "pt-BR": "Profissional" },
  };
  return labels[level][language];
}

export function localizedChapterTitle(title: string, language: AcademyLanguage): string {
  if (language === "en") return title;
  const chapterMap: Record<AcademyLanguage, Record<string, string>> = {
    en: {},
    ht: {
      "Foundations and academic scope": "Fondasyon ak domèn akademik",
      "Core concepts and terminology": "Konsèp esansyèl ak tèm",
      "Historical context and institutional development": "Kontèks istorik ak devlopman enstitisyonèl",
      "Frameworks and analytical models": "Kad ak modèl analiz",
      "Technical foundations": "Fondasyon teknik",
      "Applied examples and calculations": "Egzanp ak kalkil aplike",
      "Risk, controls, and professional practice": "Risk, kontwòl ak pratik pwofesyonèl",
      "Tools, systems, and implementation": "Zouti, sistèm ak aplikasyon",
      "Real-world case study": "Etid ka reyèl",
      "Common failures and mitigation": "Pann komen ak metòd koreksyon",
      "Advanced application and research": "Aplikasyon avanse ak rechèch",
      "Synthesis, examination, and final project": "Sentèz, egzamen ak pwojè final",
    },
    es: {
      "Foundations and academic scope": "Fundamentos y alcance académico",
      "Core concepts and terminology": "Conceptos clave y terminología",
      "Historical context and institutional development": "Contexto histórico y desarrollo institucional",
      "Frameworks and analytical models": "Marcos y modelos analíticos",
      "Technical foundations": "Fundamentos técnicos",
      "Applied examples and calculations": "Ejemplos aplicados y cálculos",
      "Risk, controls, and professional practice": "Riesgo, controles y práctica profesional",
      "Tools, systems, and implementation": "Herramientas, sistemas e implementación",
      "Real-world case study": "Caso práctico real",
      "Common failures and mitigation": "Errores comunes y mitigación",
      "Advanced application and research": "Aplicación avanzada e investigación",
      "Synthesis, examination, and final project": "Síntesis, examen y proyecto final",
    },
    fr: {
      "Foundations and academic scope": "Fondements et portée académique",
      "Core concepts and terminology": "Concepts clés et terminologie",
      "Historical context and institutional development": "Contexte historique et développement institutionnel",
      "Frameworks and analytical models": "Cadres et modèles analytiques",
      "Technical foundations": "Fondements techniques",
      "Applied examples and calculations": "Exemples appliqués et calculs",
      "Risk, controls, and professional practice": "Risque, contrôles et pratique professionnelle",
      "Tools, systems, and implementation": "Outils, systèmes et mise en œuvre",
      "Real-world case study": "Étude de cas réelle",
      "Common failures and mitigation": "Échecs courants et atténuation",
      "Advanced application and research": "Application avancée et recherche",
      "Synthesis, examination, and final project": "Synthèse, examen et projet final",
    },
    "pt-BR": {
      "Foundations and academic scope": "Fundamentos e abrangência acadêmica",
      "Core concepts and terminology": "Conceitos essenciais e terminologia",
      "Historical context and institutional development": "Contexto histórico e desenvolvimento institucional",
      "Frameworks and analytical models": "Estruturas e modelos analíticos",
      "Technical foundations": "Fundamentos técnicos",
      "Applied examples and calculations": "Exemplos aplicados e cálculos",
      "Risk, controls, and professional practice": "Riscos, controles e prática profissional",
      "Tools, systems, and implementation": "Ferramentas, sistemas e implementação",
      "Real-world case study": "Estudo de caso real",
      "Common failures and mitigation": "Falhas comuns e mitigação",
      "Advanced application and research": "Aplicação avançada e pesquisa",
      "Synthesis, examination, and final project": "Síntese, exame e projeto final",
    },
  };
  const clean = title.replace(/^\d+\.\s*/, "");
  const mapped = chapterMap[language][clean];
  return mapped ? `${title.match(/^\d+/)?.[0] ?? ""}${mapped ? `. ${mapped}` : ""}` : title;
}
