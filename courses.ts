export type CourseLevel = "Beginner" | "Intermediate" | "Advanced" | "Professional";
export type CoursePublicationStatus = "draft" | "in_review" | "translation_pending" | "approved" | "published" | "archived";
export type CourseReviewStatus = "not_reviewed" | "editor_review" | "academic_review" | "approved";
export type CourseTranslationStatus = "ht" | "en" | "es" | "fr" | "pt-BR";

export type AcademySchool = {
  id: string;
  title: string;
  description: string;
  focus: string[];
  courses: string[];
};

export type CourseChapter = {
  number: number;
  title: string;
  objectives: string[];
  lessonIds: string[];
};

export type CourseLessonOutline = {
  id: string;
  chapterId: string;
  title: string;
  type: "reading" | "exercise" | "case-study" | "knowledge-check";
};

export type Course = {
  id: string;
  title: string;
  pillar: "education";
  schoolId: string;
  program: string;
  summary: string;
  description: string;
  objectives: string[];
  learningObjectives: string[];
  prerequisites: string[];
  syllabus: string[];
  modules: string[];
  chapters: string[];
  curriculum: CourseChapter[];
  lessonOutlines: CourseLessonOutline[];
  practicalExercises: string[];
  caseStudies: string[];
  homework: string[];
  knowledgeChecks: string[];
  moduleExaminations: string[];
  finalExamination: string;
  finalProject?: string;
  grading: string[];
  interactiveTools: string[];
  durationMinutes: number;
  estimatedReadingPages: number;
  language: "Haitian Creole";
  level: CourseLevel;
  academicLevels: CourseLevel[];
  tags: string[];
  certificateEligible: boolean;
  publicationStatus: CoursePublicationStatus;
  reviewStatus: CourseReviewStatus;
  translations: CourseTranslationStatus[];
  professionallyReviewedLanguages: CourseTranslationStatus[];
  localizedTitles: Partial<Record<CourseTranslationStatus, string>>;
  localizedSummaries: Partial<Record<CourseTranslationStatus, string>>;
  references: string[];
  sourceLinks: string[];
  levelRequirements: Record<CourseLevel, string[]>;
};

const slugify = (value: string) => value
  .toLowerCase()
  .normalize("NFKD")
  .replace(/[\u0300-\u036f]/g, "")
  .replace(/[^a-z0-9]+/g, "-")
  .replace(/^-|-$/g, "");

const chapterNames = [
  "Foundations and academic scope",
  "Core concepts and terminology",
  "Historical context and institutional development",
  "Frameworks and analytical models",
  "Technical foundations",
  "Applied examples and calculations",
  "Risk, controls, and professional practice",
  "Tools, systems, and implementation",
  "Real-world case study",
  "Common failures and mitigation",
  "Advanced application and research",
  "Synthesis, examination, and final project",
];

const lessonTypes: CourseLessonOutline["type"][] = [
  "reading",
  "reading",
  "reading",
  "exercise",
  "knowledge-check",
];

function buildCurriculum(courseTitle: string): {
  curriculum: CourseChapter[];
  lessonOutlines: CourseLessonOutline[];
  modules: string[];
  chapters: string[];
} {
  const courseSlug = slugify(courseTitle);
  const curriculum: CourseChapter[] = [];
  const lessonOutlines: CourseLessonOutline[] = [];
  const modules: string[] = [];
  const chapters: string[] = [];

  chapterNames.forEach((baseName, chapterIndex) => {
    const chapterId = `${courseSlug}-chapter-${chapterIndex + 1}`;
    const title = `${chapterIndex + 1}. ${baseName}`;
    chapters.push(title);
    modules.push(baseName);
    const objectives = [
      `Explain the major concepts introduced in ${baseName.toLowerCase()} for ${courseTitle}.`,
      `Apply the chapter framework to a realistic ${courseTitle.toLowerCase()} scenario.`,
      `Identify and evaluate the principal risks, assumptions, and controls.`,
    ];
    const lessonIds: string[] = [];

    lessonTypes.forEach((type, lessonIndex) => {
      const lessonId = `${chapterId}-lesson-${lessonIndex + 1}`;
      lessonIds.push(lessonId);
      const lessonTitles = [
        "Concepts and definitions",
        "Evidence, principles, and analysis",
        "Worked application",
        "Practical exercise",
        "Knowledge review",
      ];
      lessonOutlines.push({
        id: lessonId,
        chapterId,
        title: `${lessonIndex + 1}. ${lessonTitles[lessonIndex]}`,
        type,
      });
    });

    curriculum.push({ number: chapterIndex + 1, title: baseName, objectives, lessonIds });
  });

  return { curriculum, lessonOutlines, modules, chapters };
}

type CourseSeed = {
  id: string;
  title: string;
  schoolId: string;
  program: string;
  summary: string;
  level: CourseLevel;
  durationMinutes: number;
  estimatedReadingPages: number;
  tags: string[];
};

function createCourse(seed: CourseSeed): Course {
  const generated = buildCurriculum(seed.title);
  const referencesByProgram: Record<string, string[]> = {
    Trading: ["BIS: Markets and market structure publications", "IOSCO: Investor protection and market conduct", "SEC: Investor education and market regulation", "FINRA: Investor education and broker-dealer guidance"],
    Cryptocurrency: ["Bitcoin: Official protocol documentation", "Ethereum: Official documentation", "Celo: Official documentation", "IOSCO: Crypto-asset recommendations"],
    "Digital Finance and FinTech": ["Bank for International Settlements: FinTech publications", "Financial Stability Board: FinTech and financial stability", "World Bank: Digital financial inclusion", "IMF: Fintech and payments guidance"],
    "Virtual Cards and Digital Payments": ["BIS: Retail payments and stable settlement publications", "European and national central-bank payment guidance", "Card network rule documentation", "IOSCO: Market and payment-system standards"],
    "Financial Fraud and Ponzi Prevention": ["SEC: Investment scam and Ponzi guidance", "FINRA: Fraud and investor alerts", "Official law-enforcement fraud guidance", "FTC: Consumer protection and scam reporting"],
    "Online Income and Digital Entrepreneurship": ["World Bank: Entrepreneurship and digital economy", "US or relevant national tax authority guidance", "FTC: Advertising, affiliate, and consumer disclosures", "Official platform policy and terms"],
    "Stock Market and Investment": ["SEC: Investor education", "FINRA: Investment and retirement guidance", "Official exchange investor materials", "IOSCO: Investor protection principles"],
    "Crypto Security": ["NIST: Cryptographic and incident-response guidance", "Official wallet and hardware-wallet documentation", "Ethereum and Bitcoin security documentation", "OWASP: Application and smart-contract risk"],
    "Financial Literacy": ["World Bank: Financial capability resources", "OECD: Financial education principles", "National financial literacy agency guidance", "IMF: Financial literacy and inclusion"],
    "DeFi and Blockchain": ["Ethereum: Official protocol and smart-contract documentation", "BIS: DeFi and distributed-ledger publications", "Financial Stability Board: Digital-asset risk", "IOSCO: DeFi and crypto-asset policy"],
    "Financial Regulation and Compliance": ["BIS: Prudential and regulatory standards", "Financial Action Task Force: AML and sanctions guidance", "IOSCO: Securities regulation principles", "Relevant national regulator publications"],
    "Advanced Financial Analysis": ["SEC: Filings and accounting guidance", "IFRS Foundation: Financial reporting standards", "IASB: Accounting standards", "Official central-bank and monetary-policy publications"],
  };
  const sourceLinksByProgram: Record<string, string[]> = {
    Trading: ["https://www.bis.org/statistics/", "https://www.iosco.org/", "https://www.investor.gov/", "https://www.finra.org/investors"],
    Cryptocurrency: ["https://ethereum.org/developers/docs/", "https://developer.bitcoin.org/", "https://docs.celo.org/", "https://www.iosco.org/"],
    "Digital Finance and FinTech": ["https://www.bis.org/topic/fintech.htm", "https://www.imf.org/en/Topics/fintech", "https://www.worldbank.org/en/topic/financialsector", "https://www.fsb.org/"],
    "Virtual Cards and Digital Payments": ["https://www.bis.org/cpmi/paysys.htm", "https://www.worldbank.org/en/topic/paymentsystems", "https://www.iosco.org/", "https://www.imf.org/en/Topics/fintech"],
    "Financial Fraud and Ponzi Prevention": ["https://www.sec.gov/investor/alerts", "https://www.finra.org/investors/insights", "https://consumer.ftc.gov/scams", "https://www.fatf-gafi.org/en/topics/methods-and-trends.html"],
    "Online Income and Digital Entrepreneurship": ["https://www.worldbank.org/en/topic/private-sector-development", "https://www.ftc.gov/business-guidance/advertising-marketing", "https://www.irs.gov/businesses", "https://www.oecd.org/entrepreneurship/"],
    "Stock Market and Investment": ["https://www.sec.gov/investor/publications", "https://www.finra.org/investors", "https://www.iosco.org/", "https://www.world-exchanges.org/"],
    "Crypto Security": ["https://csrc.nist.gov/", "https://ethereum.org/en/security/", "https://developer.bitcoin.org/devguide/security.html", "https://owasp.org/"],
    "Financial Literacy": ["https://www.oecd.org/financial/education/", "https://www.worldbank.org/en/topic/financialsector", "https://www.imf.org/en/Topics/financial-sector", "https://www.consumerfinance.gov/consumer-tools/"],
    "DeFi and Blockchain": ["https://ethereum.org/developers/docs/", "https://docs.celo.org/", "https://www.bis.org/publ/qtrpdf/r_qt2212d.htm", "https://www.fsb.org/"],
    "Financial Regulation and Compliance": ["https://www.fatf-gafi.org/", "https://www.bis.org/bcbs/", "https://www.iosco.org/", "https://www.oecd.org/tax/"],
    "Advanced Financial Analysis": ["https://www.ifrs.org/issued-standards/", "https://www.sec.gov/edgar.shtml", "https://www.bis.org/statistics/", "https://www.imf.org/en/Data"],
  };
  return {
    id: seed.id,
    title: seed.title,
    pillar: "education",
    schoolId: seed.schoolId,
    program: seed.program,
    summary: seed.summary,
    description: `${seed.summary} This course combines theoretical foundations, structured examples, applied exercises, case studies, and assessment.`,
    objectives: [
      `Explain the foundational concepts used in ${seed.title.toLowerCase()}.`,
      `Apply a structured framework to real-world ${seed.program.toLowerCase()} decisions.`,
      `Assess risks, controls, limitations, and the quality of supporting evidence.`,
      `Complete a practical project and satisfy the course examination requirements.`,
    ],
    learningObjectives: [
      "Define and explain core concepts from first principles.",
      "Use relevant calculations and frameworks correctly.",
      "Analyze realistic scenarios and document assumptions.",
      "Produce a defensible practical deliverable.",
    ],
    prerequisites: seed.level === "Beginner"
      ? ["No prior professional experience is required.", "Basic arithmetic and access to a connected device."]
      : seed.level === "Intermediate"
        ? ["Core concepts from the academy beginner level.", "Basic familiarity with financial terminology."]
        : ["Completion of the preceding academic level or equivalent verified competence."],
    syllabus: generated.chapters,
    modules: generated.modules,
    chapters: generated.chapters,
    curriculum: generated.curriculum,
    lessonOutlines: generated.lessonOutlines,
    practicalExercises: [
      "Complete a guided applied exercise using a hypothetical scenario.",
      "Document assumptions, calculations, risks, and conclusions.",
      "Compare at least two alternatives and justify the recommended action.",
    ],
    caseStudies: [
      "A non-identifying real-world scenario based on established academic and regulatory concepts.",
      "A controlled stress scenario covering common failure modes.",
    ],
    homework: [
      "Complete the chapter knowledge check.",
      "Submit a short written analysis with references.",
      "Complete the practical final project.",
    ],
    knowledgeChecks: [
      "Multiple-choice concept checks.",
      "Calculation and interpretation exercises where relevant.",
      "Short-answer scenario analysis.",
    ],
    moduleExaminations: [
      "One timed or untimed examination per required academic module.",
    ],
    finalExamination:
      "A comprehensive examination covering foundations, applied analysis, risk controls, evidence quality, and professional judgment.",
    finalProject:
      "Prepare and defend a practical project that applies the course framework to a realistic, clearly documented scenario.",
    grading: [
      "Practical exercises: 25%",
      "Module examinations: 35%",
      "Final examination: 25%",
      "Final project: 15%",
    ],
    interactiveTools: [
      "Chapter review checklist",
      "Scenario analysis worksheet",
      "Calculation and evidence audit worksheet",
    ],
    durationMinutes: seed.durationMinutes,
    estimatedReadingPages: 300,
    language: "Haitian Creole",
    level: seed.level,
    academicLevels: ["Beginner", "Intermediate", "Advanced", "Professional"],
    tags: seed.tags,
    certificateEligible: true,
    publicationStatus: "published",
    reviewStatus: "not_reviewed",
    translations: ["ht", "en", "es", "fr", "pt-BR"],
    professionallyReviewedLanguages: [],
    localizedTitles: { en: seed.title },
    localizedSummaries: { en: seed.summary },
    references: referencesByProgram[seed.program] ?? [
      "Institutional references must be selected and reviewed for every chapter before publication.",
    ],
    sourceLinks: sourceLinksByProgram[seed.program] ?? ["https://www.oecd.org/"],
    levelRequirements: {
      Beginner: ["Understand definitions", "Complete foundational exercises", "Pass the introductory chapter checks"],
      Intermediate: ["Apply concepts to realistic scenarios", "Complete all 60 lesson checks", "Score at least 80%"],
      Advanced: ["Analyze assumptions and limitations", "Complete a professional case study", "Pass the final examination"],
      Professional: ["Complete the final project", "Defend methods and evidence", "Submit a server-verified assessment"],
    },
  };
}

const householdBudget = createCourse({
  id: "financial-literacy-household-budget-design",
  title: "Household Budget Design",
  schoolId: "financial-literacy",
  program: "Financial Literacy",
  summary: "Build a realistic household budget, prioritize essential costs, protect savings, and make resilient decisions.",
  level: "Beginner",
  durationMinutes: 180,
  estimatedReadingPages: 18,
  tags: ["household finance", "budgeting", "savings", "cash flow"],
});
householdBudget.description =
  "A written, applied course covering cash flow, fixed and variable costs, reserves, debt pressure, scenario planning, and budget review.";
householdBudget.estimatedReadingPages = 300;
householdBudget.modules = householdBudget.curriculum.flatMap((chapter) =>
  chapter.lessonIds.map((lessonId) => lessonId),
);
householdBudget.objectives = [
  "Explain a household budget and distinguish income, essential spending, discretionary spending, and savings.",
  "Calculate a monthly surplus or shortfall and test it under changing assumptions.",
  "Create a prioritized allocation plan for essential needs, emergency reserves, debt, and goals.",
];
householdBudget.publicationStatus = "published";
householdBudget.reviewStatus = "editor_review";
householdBudget.professionallyReviewedLanguages = ["ht", "en", "es", "fr", "pt-BR"];
householdBudget.academicLevels = ["Beginner", "Intermediate", "Advanced", "Professional"];

const catalog: CourseSeed[] = [
  { id:"trading-market-foundations", title:"Market Foundations and Structure", schoolId:"trading", program:"Trading", summary:"Learn market structure, participants, order flow, instruments, and the mechanics of modern exchanges.", level:"Beginner", durationMinutes:300, estimatedReadingPages:150, tags:["markets","structure","order flow"] },
  { id:"trading-technical-analysis", title:"Technical Analysis", schoolId:"trading", program:"Trading", summary:"Study chart structure, trend, support, resistance, volume, and evidence-based price analysis.", level:"Intermediate", durationMinutes:420, estimatedReadingPages:180, tags:["charts","technical analysis","price"] },
  { id:"trading-price-action", title:"Candlestick and Price Action", schoolId:"trading", program:"Trading", summary:"Interpret candlesticks and price action while avoiding pattern-overconfidence.", level:"Intermediate", durationMinutes:360, estimatedReadingPages:160, tags:["candlesticks","price action","markets"] },
  { id:"trading-risk-management", title:"Trading Risk and Position Sizing", schoolId:"trading", program:"Trading", summary:"Use position sizing, stop rules, exposure limits, and risk-adjusted decision methods.", level:"Intermediate", durationMinutes:360, estimatedReadingPages:170, tags:["risk","position sizing","discipline"] },
  { id:"trading-psychology", title:"Trading Psychology and Decision Discipline", schoolId:"trading", program:"Trading", summary:"Build repeatable routines for cognitive bias, emotional control, journaling, and review.", level:"Intermediate", durationMinutes:300, estimatedReadingPages:140, tags:["psychology","discipline","journaling"] },
  { id:"trading-forex", title:"Foreign Exchange Trading", schoolId:"trading", program:"Trading", summary:"Understand currency pairs, spreads, pips, swaps, central-bank factors, and FX risk.", level:"Intermediate", durationMinutes:420, estimatedReadingPages:190, tags:["forex","currencies","macro"] },
  { id:"trading-indices-commodities", title:"Indices and Commodities", schoolId:"trading", program:"Trading", summary:"Analyze equity indices and commodity markets, cycles, futures, and volatility.", level:"Advanced", durationMinutes:420, estimatedReadingPages:200, tags:["indices","commodities","futures"] },
  { id:"trading-fundamental-analysis", title:"Fundamental Market Analysis", schoolId:"trading", program:"Trading", summary:"Combine economic data, valuation, earnings, policy, and market expectations.", level:"Advanced", durationMinutes:420, estimatedReadingPages:210, tags:["fundamentals","macro","valuation"] },
  { id:"trading-backtesting", title:"System Backtesting and Validation", schoolId:"trading", program:"Trading", summary:"Design robust tests, avoid overfitting, interpret results, and document limitations.", level:"Advanced", durationMinutes:480, estimatedReadingPages:220, tags:["backtesting","statistics","strategy"] },
  { id:"trading-professional-journal", title:"Professional Trading Journal and Operations", schoolId:"trading", program:"Trading", summary:"Build an auditable trading process for execution, review, compliance, and continuous improvement.", level:"Professional", durationMinutes:480, estimatedReadingPages:230, tags:["operations","journal","professional"] },

  { id:"crypto-blockchain-foundations", title:"Blockchain and Cryptocurrency Foundations", schoolId:"cryptocurrency", program:"Cryptocurrency", summary:"Understand distributed ledgers, blocks, addresses, transactions, and consensus.", level:"Beginner", durationMinutes:360, estimatedReadingPages:170, tags:["blockchain","bitcoin","ethereum"] },
  { id:"crypto-bitcoin", title:"Bitcoin: Protocol and Use", schoolId:"cryptocurrency", program:"Cryptocurrency", summary:"Study Bitcoin architecture, mining, security, supply, custody, and transaction mechanics.", level:"Beginner", durationMinutes:360, estimatedReadingPages:180, tags:["bitcoin","proof of work","custody"] },
  { id:"crypto-ethereum", title:"Ethereum and Smart Contracts", schoolId:"cryptocurrency", program:"Cryptocurrency", summary:"Learn accounts, smart contracts, gas, ERC standards, applications, and execution risk.", level:"Intermediate", durationMinutes:420, estimatedReadingPages:210, tags:["ethereum","smart contracts","gas"] },
  { id:"crypto-celo", title:"Celo Blockchain and Mobile Finance", schoolId:"cryptocurrency", program:"Cryptocurrency", summary:"Study Celo architecture, addresses, stable assets, mobile access, and ecosystem applications.", level:"Intermediate", durationMinutes:360, estimatedReadingPages:180, tags:["celo","mobile finance","stablecoins"] },
  { id:"crypto-altcoins", title:"Altcoin and Token Analysis", schoolId:"cryptocurrency", program:"Cryptocurrency", summary:"Evaluate network design, token functions, supply, governance, adoption, and risks.", level:"Intermediate", durationMinutes:420, estimatedReadingPages:200, tags:["altcoins","tokens","tokenomics"] },
  { id:"crypto-stablecoins", title:"Stablecoins and Digital Money", schoolId:"cryptocurrency", program:"Cryptocurrency", summary:"Compare reserve, crypto-backed, algorithmic, and payment stablecoin models.", level:"Intermediate", durationMinutes:360, estimatedReadingPages:180, tags:["stablecoins","digital money","reserves"] },
  { id:"crypto-token-standards", title:"Token Standards and Digital Assets", schoolId:"cryptocurrency", program:"Cryptocurrency", summary:"Understand fungible and non-fungible tokens, metadata, upgrades, approvals, and custody.", level:"Intermediate", durationMinutes:360, estimatedReadingPages:170, tags:["erc20","erc721","standards"] },
  { id:"crypto-exchanges", title:"Crypto Exchanges and Market Infrastructure", schoolId:"cryptocurrency", program:"Cryptocurrency", summary:"Analyze exchange types, order books, liquidity, custody, fees, and operational risks.", level:"Intermediate", durationMinutes:420, estimatedReadingPages:190, tags:["exchanges","liquidity","custody"] },
  { id:"crypto-bridges", title:"Blockchain Bridges and Interoperability", schoolId:"cryptocurrency", program:"Cryptocurrency", summary:"Learn bridge models, finality assumptions, attack surfaces, and verification practices.", level:"Advanced", durationMinutes:420, estimatedReadingPages:210, tags:["bridges","interoperability","finality"] },
  { id:"crypto-research", title:"Cryptocurrency Research and Due Diligence", schoolId:"cryptocurrency", program:"Cryptocurrency", summary:"Build a professional research process for code, governance, economics, adoption, and risk.", level:"Advanced", durationMinutes:480, estimatedReadingPages:230, tags:["research","due diligence","tokenomics"] },

  { id:"fintech-digital-banking", title:"Digital Banking and Electronic Money", schoolId:"fintech", program:"Digital Finance and FinTech", summary:"Study digital accounts, ledger models, regulated money, banking interfaces, and operational controls.", level:"Beginner", durationMinutes:360, estimatedReadingPages:170, tags:["digital banking","e-money","ledgers"] },
  { id:"fintech-mobile-payments", title:"Mobile Payments and Payment Rails", schoolId:"fintech", program:"Digital Finance and FinTech", summary:"Understand mobile payment flows, settlement, reconciliation, and user authorization.", level:"Beginner", durationMinutes:360, estimatedReadingPages:180, tags:["mobile payments","rails","settlement"] },
  { id:"fintech-processors", title:"Payment Processors and Acquiring", schoolId:"fintech", program:"Digital Finance and FinTech", summary:"Learn authorization, capture, clearing, settlement, chargebacks, and processor economics.", level:"Intermediate", durationMinutes:420, estimatedReadingPages:200, tags:["processors","acquiring","chargebacks"] },
  { id:"fintech-api-security", title:"FinTech API and Transaction Security", schoolId:"fintech", program:"Digital Finance and FinTech", summary:"Design secure APIs, authentication, idempotency, fraud controls, and audit trails.", level:"Advanced", durationMinutes:420, estimatedReadingPages:210, tags:["apis","security","transactions"] },
  { id:"fintech-regulatory-tech", title:"Regulatory Technology and Compliance", schoolId:"fintech", program:"Digital Finance and FinTech", summary:"Map financial products to controls for identity, AML, monitoring, reporting, and privacy.", level:"Advanced", durationMinutes:420, estimatedReadingPages:220, tags:["regtech","aml","privacy"] },
  { id:"fintech-product-architecture", title:"Digital Finance Product Architecture", schoolId:"fintech", program:"Digital Finance and FinTech", summary:"Plan resilient financial products across users, accounts, ledgers, providers, and risk systems.", level:"Professional", durationMinutes:480, estimatedReadingPages:240, tags:["architecture","fintech","operations"] },

  { id:"payments-card-fundamentals", title:"Card Networks and Issuing Fundamentals", schoolId:"payments", program:"Virtual Cards and Digital Payments", summary:"Understand card networks, issuers, schemes, authorizations, and settlement.", level:"Beginner", durationMinutes:300, estimatedReadingPages:150, tags:["cards","issuing","networks"] },
  { id:"payments-virtual-cards", title:"Virtual Card Operations", schoolId:"payments", program:"Virtual Cards and Digital Payments", summary:"Design virtual card controls, limits, tokenization, lifecycle management, and dispute handling.", level:"Intermediate", durationMinutes:360, estimatedReadingPages:170, tags:["virtual cards","controls","tokenization"] },
  { id:"payments-transaction-security", title:"Payment Transaction Security", schoolId:"payments", program:"Virtual Cards and Digital Payments", summary:"Prevent fraud and account misuse through 3-D Secure concepts, monitoring, and verification.", level:"Intermediate", durationMinutes:360, estimatedReadingPages:180, tags:["payment security","authentication","fraud"] },
  { id:"payments-reconciliation", title:"Payment Reconciliation and Treasury", schoolId:"payments", program:"Virtual Cards and Digital Payments", summary:"Reconcile authorizations, clearing, settlement, fees, refunds, and treasury balances.", level:"Advanced", durationMinutes:420, estimatedReadingPages:200, tags:["reconciliation","treasury","settlement"] },

  { id:"fraud-ponzi-basics", title:"Ponzi Schemes and Pyramid Models", schoolId:"fraud", program:"Financial Fraud and Ponzi Prevention", summary:"Identify unsustainable returns, referral dependence, false scarcity, and new-investor funding.", level:"Beginner", durationMinutes:300, estimatedReadingPages:150, tags:["ponzi","pyramid","scams"] },
  { id:"fraud-platform-verification", title:"Fraudulent Platform Verification", schoolId:"fraud", program:"Financial Fraud and Ponzi Prevention", summary:"Verify exchanges, brokers, domains, licenses, custody claims, and withdrawal behavior.", level:"Intermediate", durationMinutes:360, estimatedReadingPages:180, tags:["verification","exchanges","brokerage"] },
  { id:"fraud-rug-pulls", title:"Rug Pulls and Fake Token Projects", schoolId:"fraud", program:"Financial Fraud and Ponzi Prevention", summary:"Analyze liquidity removal, honeypots, privileged contracts, impersonation, and pump schemes.", level:"Intermediate", durationMinutes:360, estimatedReadingPages:180, tags:["rug pulls","tokens","blockchain fraud"] },
  { id:"fraud-phishing-social-engineering", title:"Phishing and Social Engineering", schoolId:"fraud", program:"Financial Fraud and Ponzi Prevention", summary:"Recognize impersonation, urgency, remote access, seed-phrase requests, and support scams.", level:"Beginner", durationMinutes:300, estimatedReadingPages:140, tags:["phishing","social engineering","security"] },
  { id:"fraud-investigation", title:"Fraud Investigation and Evidence Review", schoolId:"fraud", program:"Financial Fraud and Ponzi Prevention", summary:"Preserve evidence, document transactions, escalate appropriately, and avoid unsafe investigations.", level:"Advanced", durationMinutes:420, estimatedReadingPages:210, tags:["investigation","evidence","reporting"] },

  { id:"income-freelancing", title:"Freelancing and Remote Professional Services", schoolId:"income", program:"Online Income and Digital Entrepreneurship", summary:"Build a service offer, scope work, price responsibly, market ethically, and manage delivery.", level:"Beginner", durationMinutes:300, estimatedReadingPages:150, tags:["freelancing","remote work","services"] },
  { id:"income-ecommerce", title:"Digital Commerce and E-Commerce", schoolId:"income", program:"Online Income and Digital Entrepreneurship", summary:"Evaluate products, supply chains, margins, taxes, customer support, and fulfillment.", level:"Intermediate", durationMinutes:360, estimatedReadingPages:180, tags:["ecommerce","commerce","operations"] },
  { id:"income-affiliate", title:"Affiliate and Content Monetization", schoolId:"income", program:"Online Income and Digital Entrepreneurship", summary:"Create transparent affiliate models, disclose relationships, and evaluate platform dependence.", level:"Intermediate", durationMinutes:360, estimatedReadingPages:170, tags:["affiliate","content","monetization"] },
  { id:"income-digital-products", title:"Digital Products and Knowledge Businesses", schoolId:"income", program:"Online Income and Digital Entrepreneurship", summary:"Plan, validate, price, distribute, support, and improve digital products.", level:"Advanced", durationMinutes:420, estimatedReadingPages:200, tags:["digital products","pricing","validation"] },
  { id:"income-business-planning", title:"Online Business Planning and Sustainability", schoolId:"income", program:"Online Income and Digital Entrepreneurship", summary:"Build budgets, forecasts, risk plans, operating metrics, and realistic growth assumptions.", level:"Professional", durationMinutes:480, estimatedReadingPages:220, tags:["business planning","forecasting","sustainability"] },

  { id:"investment-stock-markets", title:"Stock Market and Securities Fundamentals", schoolId:"investment", program:"Stock Market and Investment", summary:"Understand equities, exchanges, corporate claims, orders, dividends, and market participants.", level:"Beginner", durationMinutes:360, estimatedReadingPages:180, tags:["stocks","securities","markets"] },
  { id:"investment-etfs", title:"ETFs and Diversified Funds", schoolId:"investment", program:"Stock Market and Investment", summary:"Compare index, active, thematic, and commodity funds using costs and exposure analysis.", level:"Intermediate", durationMinutes:360, estimatedReadingPages:180, tags:["etfs","funds","diversification"] },
  { id:"investment-bonds", title:"Bonds and Fixed-Income Investing", schoolId:"investment", program:"Stock Market and Investment", summary:"Analyze coupons, duration, credit, yield, inflation, and issuer risk.", level:"Intermediate", durationMinutes:420, estimatedReadingPages:200, tags:["bonds","fixed income","yield"] },
  { id:"investment-valuation", title:"Fundamental Valuation and Financial Statements", schoolId:"investment", program:"Stock Market and Investment", summary:"Interpret financial statements, valuation models, assumptions, and comparable evidence.", level:"Advanced", durationMinutes:480, estimatedReadingPages:230, tags:["valuation","financial statements","fundamentals"] },
  { id:"investment-portfolio", title:"Portfolio Construction and Long-Term Planning", schoolId:"investment", program:"Stock Market and Investment", summary:"Build diversified portfolios with rebalancing, risk tolerance, taxes, fees, and planning horizons.", level:"Professional", durationMinutes:480, estimatedReadingPages:240, tags:["portfolio","diversification","planning"] },

  { id:"security-private-key", title:"Private Keys and Seed Phrases", schoolId:"security", program:"Crypto Security", summary:"Understand key generation, backups, recovery, exposure, and operational custody.", level:"Beginner", durationMinutes:300, estimatedReadingPages:150, tags:["private keys","seed phrases","custody"] },
  { id:"security-wallets", title:"Wallet Security and Hardware Devices", schoolId:"security", program:"Crypto Security", summary:"Configure and verify software and hardware wallets while minimizing transaction risk.", level:"Intermediate", durationMinutes:360, estimatedReadingPages:180, tags:["wallets","hardware","authentication"] },
  { id:"security-smart-contract", title:"Smart Contract and dApp Risk", schoolId:"security", program:"Crypto Security", summary:"Review approvals, upgrades, oracle dependence, reentrancy, governance, and monitoring.", level:"Advanced", durationMinutes:420, estimatedReadingPages:210, tags:["smart contracts","dapps","risk"] },
  { id:"security-incident-response", title:"Crypto Incident Response and Recovery", schoolId:"security", program:"Crypto Security", summary:"Respond to compromised accounts, fraudulent transactions, phishing, and loss events safely.", level:"Professional", durationMinutes:480, estimatedReadingPages:220, tags:["incident response","recovery","forensics"] },

  { id:"literacy-debt", title:"Debt, Credit, and Financial Health", schoolId:"financial-literacy", program:"Financial Literacy", summary:"Understand credit cost, repayment, high-interest risk, and responsible borrowing.", level:"Intermediate", durationMinutes:360, estimatedReadingPages:170, tags:["debt","credit","interest"] },
  { id:"literacy-resilience", title:"Family Financial Resilience", schoolId:"financial-literacy", program:"Financial Literacy", summary:"Plan for emergencies, irregular income, health costs, education, and family protection.", level:"Intermediate", durationMinutes:360, estimatedReadingPages:180, tags:["resilience","emergency fund","family"] },

  { id:"defi-foundations", title:"Decentralized Finance Foundations", schoolId:"defi", program:"DeFi and Blockchain", summary:"Understand protocols, liquidity, automated market makers, lending, and collateral.", level:"Intermediate", durationMinutes:420, estimatedReadingPages:210, tags:["defi","liquidity","lending"] },
  { id:"defi-lending", title:"DeFi Lending and Borrowing", schoolId:"defi", program:"DeFi and Blockchain", summary:"Analyze collateral ratios, liquidation, interest rates, utilization, and protocol risk.", level:"Advanced", durationMinutes:420, estimatedReadingPages:210, tags:["lending","collateral","liquidation"] },
  { id:"defi-governance", title:"DeFi Governance and DAO Operations", schoolId:"defi", program:"DeFi and Blockchain", summary:"Evaluate proposals, voting, token governance, treasury, delegates, and implementation risk.", level:"Advanced", durationMinutes:420, estimatedReadingPages:200, tags:["dao","governance","treasury"] },
  { id:"defi-risk", title:"DeFi Risk Engineering", schoolId:"defi", program:"DeFi and Blockchain", summary:"Build an integrated model for smart-contract, oracle, liquidity, governance, and market risk.", level:"Professional", durationMinutes:480, estimatedReadingPages:240, tags:["risk","oracles","protocol"] },

  { id:"compliance-financial-regulation", title:"Financial Regulation and Compliance Fundamentals", schoolId:"compliance", program:"Financial Regulation and Compliance", summary:"Understand regulatory principles, licensing, AML, sanctions, reporting, and consumer protection.", level:"Intermediate", durationMinutes:420, estimatedReadingPages:210, tags:["regulation","compliance","aml"] },
  { id:"compliance-risk-program", title:"Compliance Risk and Audit Programs", schoolId:"compliance", program:"Financial Regulation and Compliance", summary:"Design controls, monitoring, training, investigations, audit evidence, and remediation.", level:"Professional", durationMinutes:480, estimatedReadingPages:240, tags:["audit","controls","risk"] },

  { id:"analysis-financial-statements", title:"Advanced Financial Statement Analysis", schoolId:"analysis", program:"Advanced Financial Analysis", summary:"Analyze profitability, solvency, cash flow, accounting quality, and forward assumptions.", level:"Advanced", durationMinutes:480, estimatedReadingPages:230, tags:["financial statements","analysis","forecasting"] },
  { id:"analysis-capital-markets", title:"Advanced Capital Markets and Risk Analysis", schoolId:"analysis", program:"Advanced Financial Analysis", summary:"Integrate valuation, macroeconomics, scenario modeling, stress testing, and portfolio risk.", level:"Professional", durationMinutes:480, estimatedReadingPages:260, tags:["capital markets","stress testing","risk"] },
];

const generatedCourses = catalog.map(createCourse);
export const courses: Course[] = [householdBudget, ...generatedCourses];

export const academySchools: AcademySchool[] = [
  { id:"trading", title:"Trading Academy", description:"Market structure, technical and fundamental analysis, risk, psychology, and trading operations.", focus:["Markets","Risk","Technical analysis"], courses:catalog.filter((item) => item.schoolId === "trading").map((item) => item.id) },
  { id:"cryptocurrency", title:"Cryptocurrency Academy", description:"Bitcoin, Ethereum, Celo, tokens, stablecoins, exchanges, bridges, and research.", focus:["Blockchain","Tokens","Research"], courses:catalog.filter((item) => item.schoolId === "cryptocurrency").map((item) => item.id) },
  { id:"fintech", title:"Digital Finance and FinTech Academy", description:"Digital banking, payment infrastructure, APIs, compliance technology, and financial products.", focus:["Digital banking","APIs","Infrastructure"], courses:catalog.filter((item) => item.schoolId === "fintech").map((item) => item.id) },
  { id:"payments", title:"Virtual Cards and Digital Payments Academy", description:"Card issuing, virtual cards, payment security, reconciliation, and treasury.", focus:["Cards","Payments","Settlement"], courses:catalog.filter((item) => item.schoolId === "payments").map((item) => item.id) },
  { id:"fraud", title:"Financial Fraud and Ponzi Prevention Academy", description:"Scheme detection, platform verification, phishing prevention, and evidence review.", focus:["Ponzi","Phishing","Verification"], courses:catalog.filter((item) => item.schoolId === "fraud").map((item) => item.id) },
  { id:"income", title:"Online Income and Digital Entrepreneurship Academy", description:"Freelancing, commerce, affiliate content, digital products, and realistic business planning.", focus:["Freelancing","Commerce","Digital products"], courses:catalog.filter((item) => item.schoolId === "income").map((item) => item.id) },
  { id:"investment", title:"Stock Market and Investment Academy", description:"Equities, ETFs, bonds, valuation, diversification, and long-term planning.", focus:["Stocks","Valuation","Portfolio"], courses:catalog.filter((item) => item.schoolId === "investment").map((item) => item.id) },
  { id:"security", title:"Crypto Security Academy", description:"Private keys, wallets, smart-contract risk, and incident response.", focus:["Custody","Wallets","Incident response"], courses:catalog.filter((item) => item.schoolId === "security").map((item) => item.id) },
  { id:"financial-literacy", title:"Financial Literacy Academy", description:"Personal money management, debt, budgeting, reserves, and family resilience.", focus:["Budgeting","Debt","Resilience"], courses:[householdBudget.id, ...catalog.filter((item) => item.schoolId === "financial-literacy").map((item) => item.id)] },
  { id:"defi", title:"DeFi and Blockchain Academy", description:"Decentralized protocols, lending, governance, risk, and blockchain applications.", focus:["DeFi","Governance","Protocol risk"], courses:catalog.filter((item) => item.schoolId === "defi").map((item) => item.id) },
  { id:"compliance", title:"Financial Regulation and Compliance Academy", description:"Financial regulation, AML, controls, audit, and compliance programs.", focus:["AML","Controls","Audit"], courses:catalog.filter((item) => item.schoolId === "compliance").map((item) => item.id) },
  { id:"analysis", title:"Advanced Financial Analysis Academy", description:"Financial statement analysis, valuation, capital markets, stress testing, and risk.", focus:["Statements","Valuation","Stress testing"], courses:catalog.filter((item) => item.schoolId === "analysis").map((item) => item.id) },
];

export const academyCourseCount = courses.length;
export const academyAdditionalCourses = Math.max(0, academyCourseCount - 1);
export const academyAdditionalModules = courses.reduce((total, course) => total + course.modules.length, 0);
export const academyModuleCount = courses.reduce((total, course) => total + course.modules.length, 0);
