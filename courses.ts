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

export type CourseAcademicReference = {
  id: string;
  title: string;
  publisher: string;
  url: string;
  accessedAt: string;
  lessonIds: string[];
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
  commonMistakes: string[];
  riskConsiderations: string[];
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
  academicReferences: CourseAcademicReference[];
  sourceLinks: string[];
  levelRequirements: Record<CourseLevel, string[]>;
};

const slugify = (value: string) => value
  .toLowerCase()
  .normalize("NFKD")
  .replace(/[\u0300-\u036f]/g, "")
  .replace(/[^a-z0-9]+/g, "-")
  .replace(/^-|-$/g, "");

const lessonTypes: CourseLessonOutline["type"][] = [
  "reading",
  "reading",
  "reading",
  "exercise",
  "knowledge-check",
];

const chapterThemesByProgram: Record<string, string[]> = {
  Trading: ["Market participants and venue structure", "Order types, execution, and price discovery", "Liquidity, spreads, and market depth", "Chart evidence and trend context", "Strategy rules and signal validation", "Position sizing and loss limits", "Behavioral discipline and trade journals", "Broker, venue, and execution controls", "Scenario analysis across market regimes", "Backtesting bias and model failure", "Performance measurement and review", "Integrated trading plan and limitations"],
  Cryptocurrency: ["Distributed ledgers and network roles", "Addresses, keys, and transaction flow", "Consensus, validation, and finality", "Protocol rules and asset issuance", "Wallets, custody, and signing", "Fees, transfers, and settlement", "Token design and governance", "Applications and ecosystem dependencies", "Network and counterparty risk", "Security incidents and failure patterns", "Primary-source research and verification", "Integrated protocol assessment and limitations"],
  "Digital Finance and FinTech": ["Users, providers, and regulated services", "Accounts, balances, and ledger models", "Payment initiation and authorization", "Clearing, settlement, and reconciliation", "APIs, identity, and permissions", "Fraud controls and transaction monitoring", "Privacy, data retention, and consent", "Resilience, outages, and continuity", "Product economics and inclusion outcomes", "Operational failures and remediation", "Architecture evaluation and evidence", "End-to-end service design and limitations"],
  "Virtual Cards and Digital Payments": ["Card ecosystem roles and responsibilities", "Card credentials and lifecycle states", "Authorization, capture, and clearing", "Network rules, fees, and settlement", "Authentication and transaction controls", "Disputes, refunds, and chargebacks", "Tokenization and credential protection", "Reconciliation and exception handling", "Fraud patterns and merchant scenarios", "Operational failures and recovery", "Control testing and evidence", "Integrated payment operations and limitations"],
  "Financial Fraud and Ponzi Prevention": ["Fraud typologies and victim impact", "Claims, incentives, and promised returns", "Identity, licensing, and platform verification", "Payment paths and custody claims", "Evidence preservation and source quality", "Impersonation and social engineering", "Red flags, escalation, and safe reporting", "Transaction tracing boundaries", "Case reconstruction and competing explanations", "Investigation errors and personal safety", "Prevention controls and recovery options", "Evidence-based risk assessment and limitations"],
  "Online Income and Digital Entrepreneurship": ["Customer problems and value propositions", "Offer design, scope, and delivery", "Pricing, costs, and contribution margin", "Marketing claims and disclosure duties", "Platforms, suppliers, and dependency", "Payments, records, and tax obligations", "Customer service, refunds, and fulfillment", "Cash planning and working capital", "Validation, metrics, and realistic growth", "Business failure modes and continuity", "Ethical operations and evidence", "Sustainable business plan and limitations"],
  "Stock Market and Investment": ["Securities, issuers, and market structure", "Orders, execution, and ownership records", "Financial statements and issuer disclosures", "Valuation inputs and uncertainty", "Income, yield, and total return", "Interest rates, credit, and duration", "Diversification and concentration", "Costs, taxes, and account constraints", "Portfolio objectives and time horizon", "Market stress and behavioral errors", "Investment evidence and monitoring", "Integrated plan and suitability limitations"],
  "Crypto Security": ["Threat models and security boundaries", "Key generation and authorization", "Backup, recovery, and access control", "Wallet design and signing flows", "Addresses, networks, and transaction review", "Approvals, permissions, and least privilege", "Device, browser, and application hygiene", "Detection, containment, and evidence", "Recovery choices and service escalation", "Incident case analysis", "Control testing and safe practice", "Personal security plan and limitations"],
  "Financial Literacy": ["Income, expenses, and household priorities", "Cash-flow timing and record keeping", "Saving goals and emergency reserves", "Borrowing, interest, and repayment", "Credit terms and consumer rights", "Insurance, shocks, and resilience", "Financial choices and opportunity costs", "Fraud prevention and safe payments", "Family planning and shared decisions", "Common money-management pitfalls", "Action plans and progress review", "Integrated household decision plan and limitations"],
  "DeFi and Blockchain": ["Protocol architecture and participants", "Smart-contract state and transaction flow", "Liquidity pools and market mechanisms", "Collateral, borrowing, and liquidation", "Oracles, bridges, and external dependencies", "Fees, incentives, and net yield", "Governance powers and execution", "Custody, permissions, and composability", "Protocol risk interactions and scenarios", "Exploit, depeg, and liquidity failures", "Monitoring, evidence, and due diligence", "Integrated risk assessment and limitations"],
  "Financial Regulation and Compliance": ["Regulatory scope and jurisdiction", "Governance, accountability, and licensing", "Customer identification and due diligence", "Transaction monitoring and escalation", "Sanctions screening and match review", "Consumer protection and disclosures", "Records, privacy, and retention", "Control design and testing", "Investigations and reporting workflows", "Audit findings and remediation", "Program effectiveness and evidence", "Compliance operating plan and limitations"],
  "Advanced Financial Analysis": ["Reporting context and source documents", "Revenue, margins, and earnings quality", "Liquidity, working capital, and cash flow", "Leverage, solvency, and capital structure", "Ratios, peers, and comparability", "Forecast drivers and operating assumptions", "Discounting, valuation, and sensitivity", "Macro scenarios and market exposures", "Stress testing and reverse stress", "Model risk and analytical bias", "Evidence, uncertainty, and conclusions", "Integrated analysis and limitations"],
};
const chapterThemesByCourse: Record<string, string[]> = {
  "crypto-blockchain-foundations": [
    "Blockchain terminology, scope, and use cases",
    "Distributed ledgers and conventional databases",
    "Hash functions, integrity, and linked records",
    "Public-key cryptography and digital signatures",
    "Addresses, accounts, and identity boundaries",
    "Transaction structure and lifecycle",
    "Blocks, headers, and transaction commitments",
    "Peer-to-peer networks and node roles",
    "Consensus rules and independent validation",
    "Proof of work and mining incentives",
    "Proof of stake and validator responsibilities",
    "Forks, reorganizations, and finality models",
    "Wallets, signing, custody, and recovery",
    "Fees, throughput, and scaling trade-offs",
    "Ethereum accounts, execution, and gas",
    "Smart contracts, state, and events",
    "Tokens, standards, and asset representation",
    "Celo as an Ethereum Layer 2 case study",
    "Privacy, transparency, and identity",
    "Security, governance, and risk assessment",
  ],
  "crypto-bitcoin": [
    "Bitcoin protocol scope, history, and units",
    "Transaction outputs and the UTXO model",
    "Transaction inputs, outputs, and scripts",
    "Keys, addresses, and wallet responsibilities",
    "Peer-to-peer propagation and node operation",
    "Blocks, headers, and transaction commitments",
    "Proof of work, mining, and incentives",
    "Consensus rules, forks, and confirmations",
    "Fees, mempools, and transaction timing",
    "Supply schedule, issuance, and monetary claims",
    "Custody, backups, and operational security",
    "Payment use cases and protocol limitations",
  ],
  "crypto-ethereum": [
    "Ethereum scope, history, and network layers",
    "Accounts, keys, and global state",
    "Transactions, signatures, and nonces",
    "Gas, fees, and resource accounting",
    "Blocks, execution, and consensus",
    "Proof of stake and validator roles",
    "Smart contracts, state, and events",
    "EVM execution and developer toolchain",
    "Token standards and application interfaces",
    "Wallets, permissions, and user safety",
    "Scaling, rollups, and data availability",
    "Application case study and risk assessment",
  ],
  "crypto-celo": [
    "Celo purpose, users, and ecosystem scope",
    "Network architecture and Ethereum L2 design",
    "Execution, settlement, and data availability",
    "Accounts, addresses, and EVM compatibility",
    "CELO token duality and account balances",
    "Gas fees and fee abstraction",
    "Stable assets, Mento, and currency context",
    "Mobile-first applications and MiniPay",
    "Core contracts and onchain services",
    "Governance, upgrades, and network participation",
    "Bridges, interoperability, and ecosystem risk",
    "Celo use-case analysis and limitations",
  ],
  "crypto-altcoins": [
    "Network design and protocol boundaries",
    "Native assets, tokens, and contract interfaces",
    "Consensus, security, and validator incentives",
    "Token functions, rights, and dependencies",
    "Supply schedules, issuance, and unlocks",
    "Distribution, concentration, and ownership data",
    "Governance, upgrade powers, and accountability",
    "Adoption metrics and measurement limits",
    "Value claims, demand, and uncertainty",
    "Security, bridges, and administrative controls",
    "Liquidity, disclosures, and jurisdictional context",
    "Evidence-based token due-diligence case",
  ],
  "crypto-stablecoins": [
    "Money concepts and reference-value targets",
    "Issuers, arrangements, claims, and redemption",
    "Reserve assets, custody, and attestations",
    "Fiat-referenced and e-money models",
    "Crypto-collateralized designs and liquidation",
    "Algorithmic stabilization and depeg pathways",
    "Secondary markets, liquidity, and arbitrage",
    "Onchain payments, transfer, and settlement",
    "Governance, providers, and operational dependencies",
    "Disclosure, regulation, and jurisdiction",
    "Redemption stress, runs, and recovery scenarios",
    "Stablecoin model comparison and risk case",
  ],
  "crypto-token-standards": [
    "Standards, interfaces, and interoperability",
    "ERC-20 balances, transfers, and events",
    "Allowances, approvals, and delegated transfers",
    "ERC-721 ownership and unique identifiers",
    "ERC-1155 multiple token types and batches",
    "Metadata, token URIs, and offchain dependencies",
    "Events, indexing, and balance reconstruction",
    "Interface detection and compatibility claims",
    "Safe transfers and receiver behavior",
    "Extensions, upgrades, and implementation variation",
    "Integration checks, approvals, and user protection",
    "Token-standard comparison and evidence exercise",
  ],
  "crypto-exchanges": [
    "Venue roles, custody, and market structure",
    "Order books, automated market makers, and execution",
    "Quotes, liquidity, spreads, and price formation",
    "Order types, routing, and transaction stages",
    "Custodial balances, onchain settlement, and withdrawals",
    "Fees, rebates, listing, and conflicts of interest",
    "Decentralized exchange contracts and permissions",
    "Market integrity, surveillance, and manipulation risks",
    "Counterparty, operational, and technology risks",
    "Disclosures, jurisdiction, and consumer protections",
    "Venue due diligence and evidence limitations",
    "Exchange comparison case and risk assessment",
  ],
  "crypto-bridges": [
    "Cross-chain purpose, scope, and trust boundaries",
    "Lock-and-mint, burn-and-release, and asset models",
    "Validators, multisigs, proofs, and message relayers",
    "Source and destination chain transaction states",
    "Finality, confirmations, and reorganization handling",
    "Bridge liquidity, fees, limits, and transfer delays",
    "Contract permissions, upgrades, and governance",
    "Failure modes, exploits, and incident evidence",
    "Wrapped assets, canonical assets, and redemption claims",
    "Monitoring, recovery, and user communication",
    "Bridge due diligence and threat-model comparison",
    "Cross-chain transfer case and limitations",
  ],
  "crypto-research": [
    "Research questions, scope, and evidence hierarchy",
    "Protocol documentation and version verification",
    "Token functions, supply data, and contract inspection",
    "Onchain records, explorers, and indexing limits",
    "Governance, issuers, and control disclosures",
    "Adoption metrics, data quality, and denominators",
    "Market data, liquidity, and snapshot timing",
    "Incentives, conflicts, and promotional claims",
    "Security, dependencies, and risk documentation",
    "Jurisdiction, investor safeguards, and uncertainty",
    "Reproducible research notes and source citation",
    "Integrated crypto-asset research case",
  ],
  "trading-market-foundations": [
    "Purpose and functions of financial markets",
    "Participant groups and their roles",
    "Trading venues and market models",
    "Instruments and contract specifications",
    "Order types and execution priority",
    "Quotes, spreads, and transaction costs",
    "Liquidity, depth, and resiliency",
    "Price discovery and information",
    "Clearing, settlement, and counterparty roles",
    "Market hours, sessions, and interruptions",
    "Market integrity, conflicts, and conduct",
    "Integrated market-structure case analysis",
  ],
  "trading-technical-analysis": [
    "Scope, data, and testable chart questions",
    "Price series, sampling, and chart construction",
    "Trends, swings, and structural context",
    "Support, resistance, and level uncertainty",
    "Volume, participation, and data limitations",
    "Moving averages and trend-following measures",
    "Momentum indicators and parameter sensitivity",
    "Volatility measures and range context",
    "Multiple timeframes and signal conflicts",
    "Rules, entry criteria, and invalidation",
    "Regime changes, false signals, and limitations",
    "Evidence-based technical-analysis case study",
  ],
  "trading-price-action": [
    "Open, high, low, close, and candle construction",
    "Body, wick, range, and observable information",
    "Swing structure and sequence of price moves",
    "Location, trend, and surrounding context",
    "Single-candle formations as conditional evidence",
    "Multi-candle formations and rule definitions",
    "Gaps, sessions, and discontinuous prices",
    "Range expansion, contraction, and volatility",
    "Price-action hypotheses and falsifiable rules",
    "Execution, risk, and invalidation boundaries",
    "Pattern selection bias and backtest limits",
    "Context-first price-action case analysis",
  ],
  "trading-risk-management": [
    "Trading risk categories and loss pathways",
    "Capital, equity, and exposure measurement",
    "Risk budgets and position-size calculations",
    "Stops, invalidation, and gap risk",
    "Leverage, margin, and liquidation mechanics",
    "Portfolio concentration and correlated positions",
    "Payoff distributions and risk-reward assumptions",
    "Drawdown, recovery, and ruin considerations",
    "Liquidity, spread, and slippage under stress",
    "Scenario analysis and loss limits",
    "Risk controls, exceptions, and review evidence",
    "Integrated position-risk plan and limitations",
  ],
  "trading-psychology": [
    "Decision quality under uncertainty",
    "Probability, outcomes, and process evaluation",
    "Loss aversion and disposition effects",
    "Overconfidence, confirmation, and attention biases",
    "Emotional triggers and observable behaviors",
    "Pre-trade plans and decision rules",
    "Routines, breaks, and cognitive load",
    "Journaling decisions without hindsight distortion",
    "Loss sequences and risk-taking behavior",
    "Feedback, attribution, and performance review",
    "Ethics, wellbeing, and limits of self-control",
    "Personal decision-process improvement plan",
  ],
  "trading-forex": [
    "Foreign-exchange market participants and venues",
    "Currency pairs, base currency, and quote currency",
    "Spot, forwards, swaps, and settlement conventions",
    "Pips, lot sizes, spreads, and quote precision",
    "Order execution and retail dealer models",
    "Interest rates, central banks, and policy data",
    "Carry, rollover, and financing adjustments",
    "Leverage, margin, and close-out risk",
    "Sessions, liquidity, and market gaps",
    "Counterparty, custody, and regulatory protections",
    "Currency exposure and cross-rate risk",
    "Foreign-exchange scenario and risk case study",
  ],
  "trading-indices-commodities": [
    "Index construction and constituent weighting",
    "Equity-index futures and contract specifications",
    "Commodity classifications and market participants",
    "Physical supply, demand, storage, and transport",
    "Futures curves, basis, and convergence",
    "Contango, backwardation, and roll considerations",
    "Seasonality, inventories, and observable data",
    "Macro drivers and cross-market relationships",
    "Volatility, concentration, and event exposures",
    "Contract expiry, delivery, and position limits",
    "Data quality, proxies, and benchmark limitations",
    "Index and commodity comparative case study",
  ],
  "trading-fundamental-analysis": [
    "Questions, horizons, and evidence hierarchy",
    "Economic indicators and publication calendars",
    "Growth, labor, and inflation measures",
    "Central-bank mandates and policy transmission",
    "Rates, yield curves, and currency implications",
    "Corporate earnings and financial disclosures",
    "Valuation inputs and uncertainty ranges",
    "Expectations, consensus, and surprise measures",
    "Sector and cross-asset transmission channels",
    "Event risk and scenario analysis",
    "Revisions, data vintages, and hindsight bias",
    "Documented fundamental-analysis case study",
  ],
  "trading-backtesting": [
    "Research question and strategy hypothesis",
    "Data sourcing, cleaning, and provenance",
    "Time alignment and sampling choices",
    "Look-ahead, survivorship, and selection bias",
    "Execution assumptions and order simulation",
    "Fees, spread, slippage, and market impact",
    "Parameter search and overfitting risk",
    "Holdout data and walk-forward evaluation",
    "Performance metrics and benchmark comparison",
    "Robustness, sensitivity, and stress tests",
    "Reproducibility, versioning, and audit trails",
    "Backtest report with explicit limitations",
  ],
  "trading-professional-journal": [
    "Purpose, scope, and recordkeeping principles",
    "Pre-trade thesis and decision timestamp",
    "Orders, fills, and execution evidence",
    "Position sizing and risk record",
    "Market context and information available at decision time",
    "Costs, slippage, and execution quality",
    "Rule adherence and exception documentation",
    "Outcome attribution without hindsight bias",
    "Performance metrics and denominator choices",
    "Review cadence and corrective actions",
    "Data privacy, access, and retention boundaries",
    "Professional process manual and case review",
  ],
};
const householdBudgetChapters = [
  "Household budget foundations",
  "Income and cash flow",
  "Expense classification",
  "Priorities and allocation",
  "Savings and emergency reserves",
  "Debt and repayment capacity",
  "Planning and scenarios",
  "Tracking and adjustment",
  "Ethics and financial fairness",
  "Tools and worksheet practice",
  "Case studies and analysis",
  "Final examination and project",
];
const householdBudgetLessons = [
  "Concepts and definitions",
  "Principles and theory",
  "Worked application",
  "Practical exercise",
  "Knowledge check and reflection",
];

const lessonThemes = [
  "Definitions, scope, and decision context",
  "Mechanism, evidence, and key variables",
  "Worked case with explicit assumptions",
  "Applied exercise and verification",
  "Misconceptions, risks, and knowledge check",
];
const programMistakes: Record<string, string[]> = {
  Trading: ["Reading chart patterns as certain predictions instead of conditional evidence.", "Sizing a position before defining its invalidation point and maximum loss."],
  Cryptocurrency: ["Confusing a token contract with a network's native asset.", "Treating a transaction confirmation or project claim as proof of safety or value."],
  "Digital Finance and FinTech": ["Treating a displayed balance as reconciled funds without checking ledger and settlement states.", "Assuming a successful API response proves the underlying payment is final."],
  "Virtual Cards and Digital Payments": ["Confusing authorization with capture or final settlement.", "Closing a reconciliation exception without tracing fees, refunds, and chargebacks."],
  "Financial Fraud and Ponzi Prevention": ["Confronting a suspected fraud operator or sharing sensitive evidence publicly.", "Treating a logo, license claim, or on-chain record as independent proof of legitimacy."],
  "Online Income and Digital Entrepreneurship": ["Forecasting revenue without returns, taxes, platform fees, and unpaid work.", "Making earnings or product claims without substantiation or required disclosure."],
  "Stock Market and Investment": ["Comparing investments using headline returns while ignoring costs, risk, and time horizon.", "Treating diversification as protection against every market loss."],
  "Crypto Security": ["Entering a recovery phrase into a website or sharing it with purported support.", "Approving a transaction without independently checking network, recipient, and permissions."],
  "Financial Literacy": ["Planning from irregular income as though it were guaranteed.", "Leaving annual, medical, school, or other irregular costs out of a monthly plan."],
  "DeFi and Blockchain": ["Treating displayed yield as net return without fees, liquidation, and token-price risk.", "Assuming audits, governance votes, or composability eliminate protocol risk."],
  "Financial Regulation and Compliance": ["Applying a rule without checking the institution's activity and relevant jurisdiction.", "Closing an alert without documenting rationale, evidence, and escalation."],
  "Advanced Financial Analysis": ["Treating accounting earnings as cash available without reconciling cash flows.", "Presenting valuation outputs without sensitivity, comparability, and model limits."],
};
const programRisks: Record<string, string[]> = {
  Trading: ["Losses, volatility, leverage, liquidity gaps, and execution slippage can exceed assumptions.", "Historical performance and backtests do not guarantee future outcomes."],
  Cryptocurrency: ["Key loss, irreversible transfers, protocol defects, custody failure, and market volatility can cause loss.", "Network, exchange, bridge, and token risks are separate and may interact."],
  "Digital Finance and FinTech": ["Personal-data exposure, account takeover, payment fraud, outages, and third-party dependency require controls.", "Ledger and settlement errors can affect customer balances and reporting."],
  "Virtual Cards and Digital Payments": ["Credential theft, unauthorized use, disputes, settlement delays, and processor outages can affect funds.", "Payment authorization does not guarantee capture, settlement, or a successful dispute outcome."],
  "Financial Fraud and Ponzi Prevention": ["Investigation may expose learners to retaliation, doxxing, evidence loss, or recovery scams.", "Report through official channels; do not promise recovery or contact suspected operators."],
  "Online Income and Digital Entrepreneurship": ["Revenue is uncertain and exposed to platform changes, supplier failures, refunds, tax obligations, and cash shortfalls.", "Comply with current local consumer, advertising, tax, and business rules."],
  "Stock Market and Investment": ["Market, credit, liquidity, inflation, concentration, and behavioral risks can reduce capital.", "No example or historical result guarantees a return; individual suitability varies."],
  "Crypto Security": ["Key compromise, malicious approvals, device compromise, address substitution, and irreversible transactions can cause loss.", "Recovery attempts are frequently targeted by impersonators; never disclose recovery secrets."],
  "Financial Literacy": ["Income shocks, inflation, health costs, debt, and family obligations can make a budget obsolete.", "Avoid sharing account credentials or treating generalized examples as individualized advice."],
  "DeFi and Blockchain": ["Smart-contract, oracle, governance, bridge, liquidity, liquidation, and depeg risks can compound.", "Displayed returns are variable and may not cover fees, losses, or protocol failures."],
  "Financial Regulation and Compliance": ["Obligations vary by jurisdiction and business activity; privacy, false positives, and missed alerts are material risks.", "Escalation and reporting duties must be verified with current official rules and qualified counsel."],
  "Advanced Financial Analysis": ["Accounting choices, stale data, model error, macro shocks, and correlated exposures can distort conclusions.", "Forecasts and valuation estimates are sensitive to assumptions and are not guarantees."],
};

function buildCurriculum(seed: Pick<CourseSeed, "id" | "title" | "program" | "tags">): {
  curriculum: CourseChapter[];
  lessonOutlines: CourseLessonOutline[];
  modules: string[];
  chapters: string[];
} {
  const courseSlug = slugify(seed.title);
  const curriculum: CourseChapter[] = [];
  const lessonOutlines: CourseLessonOutline[] = [];
  const modules: string[] = [];
  const chapters: string[] = [];

  const chapterNames = seed.id === "financial-literacy-household-budget-design"
    ? householdBudgetChapters
    : chapterThemesByCourse[seed.id] ??
      chapterThemesByProgram[seed.program] ??
      chapterThemesByProgram["Financial Literacy"];
  chapterNames.forEach((baseName, chapterIndex) => {
    const chapterId = `${courseSlug}-chapter-${chapterIndex + 1}`;
    const focus = seed.tags[chapterIndex % seed.tags.length] ?? seed.title;
    const title = `${chapterIndex + 1}. ${baseName}: ${focus}`;
    chapters.push(title);
    modules.push(title);
    const objectives = [
      `Explain how ${baseName.toLowerCase()} applies to ${seed.title} and distinguish its key terms.`,
      `Apply ${focus} to a realistic ${seed.title.toLowerCase()} scenario using documented evidence.`,
      `Identify limitations, common errors, and risks relevant to ${seed.title.toLowerCase()}.`,
    ];
    const lessonIds: string[] = [];

    lessonTypes.forEach((type, lessonIndex) => {
      const lessonId = `${chapterId}-lesson-${lessonIndex + 1}`;
      lessonIds.push(lessonId);
      lessonOutlines.push({
        id: lessonId,
        chapterId,
        title: seed.id === "financial-literacy-household-budget-design"
          ? `${chapterIndex + 1}.${lessonIndex + 1} ${baseName}: ${householdBudgetLessons[lessonIndex]}`
          : `${chapterIndex + 1}.${lessonIndex + 1} ${focus}: ${lessonThemes[lessonIndex]}`,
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
  const generated = buildCurriculum(seed);
  const primaryFocus = seed.tags.slice(0, 3).join(", ");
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
    description: `${seed.summary} The curriculum examines ${primaryFocus}, develops practical analysis through hypothetical cases, and asks learners to document assumptions, evidence, and limitations.`,
    objectives: [
      `Explain the concepts, mechanisms, and boundaries central to ${seed.title.toLowerCase()}.`,
      `Apply ${primaryFocus} to structured, hypothetical ${seed.title.toLowerCase()} cases.`,
      `Identify common errors, evaluate material risks, and verify claims against primary sources.`,
      `Produce an evidence-based practical analysis that states assumptions and limitations.`,
    ],
    learningObjectives: [
      `Define the key terms and mechanisms in ${seed.title.toLowerCase()}.`,
      `Apply methods for ${primaryFocus} to a documented example.`,
      `Recognize common mistakes and explain how they affect ${seed.title.toLowerCase()}.`,
      "Use official sources to support conclusions and clearly state uncertainty.",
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
      `Create a concept map linking ${seed.tags[0]} to the main decisions in ${seed.title}.`,
      `Work through a hypothetical ${seed.title.toLowerCase()} case; show inputs, method, result, and checks.`,
      `Compare two alternatives involving ${seed.tags[1] ?? seed.title} and explain their trade-offs.`,
      `Audit a sample claim about ${seed.title.toLowerCase()} against at least two official sources.`,
      `Prepare a one-page risk register for ${seed.tags[2] ?? seed.title}, including a limitation and a mitigation.`,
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
      `Explain a key mechanism in ${seed.title.toLowerCase()} in your own words.`,
      `Interpret a worked ${seed.tags[0]} example and identify its assumptions.`,
      `Choose a response to a hypothetical ${seed.title.toLowerCase()} risk and justify it with evidence.`,
    ],
    moduleExaminations: [
      `Five-item assessment for each lesson, covering ${seed.tags[0]}, application, and risk.`,
      `Cumulative chapter assessment using a new ${seed.title.toLowerCase()} scenario.`,
    ],
    finalExamination:
      `A comprehensive assessment of ${seed.title.toLowerCase()} concepts, methods, evidence, common mistakes, and risk limitations.`,
    finalProject:
      `Prepare a documented ${seed.title.toLowerCase()} analysis using official sources, a hypothetical case, explicit assumptions, and a risk/limitations section.`,
    grading: [
      "Practical exercises: 25%",
      "Module examinations: 35%",
      "Final examination: 25%",
      "Final project: 15%",
    ],
    interactiveTools: [
      `${seed.title} chapter review checklist`,
      `${seed.tags[0]} scenario analysis worksheet`,
      "Calculation, assumptions, and official-source audit worksheet",
    ],
    durationMinutes: seed.id === "crypto-blockchain-foundations" ? 600 : seed.durationMinutes,
    estimatedReadingPages: generated.lessonOutlines.length * 5,
    language: "Haitian Creole",
    level: seed.level,
    academicLevels: ["Beginner", "Intermediate", "Advanced", "Professional"],
    tags: seed.tags,
    certificateEligible: false,
    publicationStatus: "in_review",
    reviewStatus: "not_reviewed",
    translations: [],
    professionallyReviewedLanguages: [],
    localizedTitles: { en: seed.title },
    localizedSummaries: { en: seed.summary },
    references: referencesByProgram[seed.program] ?? [
      "Institutional references must be selected and reviewed for every chapter before publication.",
    ],
    academicReferences: [],
    sourceLinks: sourceLinksByProgram[seed.program] ?? ["https://www.oecd.org/"],
    commonMistakes: [
      ...(programMistakes[seed.program] ?? []),
      `Treating a claim about ${seed.title.toLowerCase()} as established fact without checking its source.`,
      `Ignoring assumptions or confusing ${seed.tags[0]} with a complete explanation of the outcome.`,
    ],
    riskConsiderations: [
      ...(programRisks[seed.program] ?? []),
      `Outcomes involving ${seed.title.toLowerCase()} are uncertain; examples and calculations in this course are hypothetical, not forecasts or guarantees.`,
      `Rules and protections relevant to ${seed.program.toLowerCase()} vary by jurisdiction; verify current local requirements with official authorities.`,
      "This educational material is not individualized financial, legal, tax, investment, or security advice.",
    ],
    levelRequirements: {
      Beginner: ["Understand definitions", "Complete foundational exercises", "Pass the introductory chapter checks"],
      Intermediate: ["Apply concepts to realistic scenarios", `Complete all ${generated.lessonOutlines.length} lesson checks`, "Score at least 80%"],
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
householdBudget.objectives = [
  "Explain a household budget and distinguish income, essential spending, discretionary spending, and savings.",
  "Calculate a monthly surplus or shortfall and test it under changing assumptions.",
  "Create a prioritized allocation plan for essential needs, emergency reserves, debt, and goals.",
];
householdBudget.publicationStatus = "in_review";
householdBudget.reviewStatus = "not_reviewed";
householdBudget.translations = [];
householdBudget.professionallyReviewedLanguages = [];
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
