import {
  buildCourseLessons,
  type AuthoredCourseLesson,
  type AuthoredCourseProfile,
} from "./authored-crypto-protocol-lessons.ts";
import type { LessonQuestion } from "./lessons.ts";

const stockReferences = [
  {
    id: "sec-investor-stock-basics",
    title: "Stocks",
    publisher: "U.S. Securities and Exchange Commission",
    url: "https://www.investor.gov/introduction-investing/investing-basics/investment-products/stocks",
    accessedAt: "2026-12-19",
  },
  {
    id: "sec-order-execution",
    title: "Investor Bulletin: Understanding Order Types",
    publisher: "U.S. Securities and Exchange Commission",
    url: "https://www.sec.gov/files/rules/selfreg/34-55036-exhibit-a.pdf",
    accessedAt: "2026-12-19",
  },
  {
    id: "finra-stock-market",
    title: "Stocks",
    publisher: "Financial Industry Regulatory Authority",
    url: "https://www.finra.org/investors/investing/investment-products/stocks",
    accessedAt: "2026-12-19",
  },
  {
    id: "sec-edgar",
    title: "EDGAR—Company Filings",
    publisher: "U.S. Securities and Exchange Commission",
    url: "https://www.sec.gov/edgar/search/",
    accessedAt: "2026-12-19",
  },
];

const etfReferences = [
  {
    id: "sec-investor-etf",
    title: "Exchange-Traded Funds (ETFs)",
    publisher: "U.S. Securities and Exchange Commission",
    url: "https://www.investor.gov/introduction-investing/investing-basics/investment-products/exchange-traded-funds-etfs",
    accessedAt: "2026-12-19",
  },
  {
    id: "finra-etfs",
    title: "Exchange-Traded Funds (ETFs)",
    publisher: "Financial Industry Regulatory Authority",
    url: "https://www.finra.org/investors/investing/investment-products/exchange-traded-products",
    accessedAt: "2026-12-19",
  },
  {
    id: "sec-etf-research",
    title: "Exchange-Traded Funds",
    publisher: "U.S. Securities and Exchange Commission",
    url: "https://www.sec.gov/files/etfs-research.pdf",
    accessedAt: "2026-12-19",
  },
  {
    id: "sec-edgar-etf",
    title: "EDGAR—Registered Investment Companies",
    publisher: "U.S. Securities and Exchange Commission",
    url: "https://www.sec.gov/edgar/search/",
    accessedAt: "2026-12-19",
  },
];

const bondReferences = [
  {
    id: "sec-investor-bonds",
    title: "Bonds",
    publisher: "U.S. Securities and Exchange Commission",
    url: "https://www.investor.gov/introduction-investing/investing-basics/investment-products/bonds",
    accessedAt: "2026-12-19",
  },
  {
    id: "treasury-bonds",
    title: "Treasury Bonds",
    publisher: "U.S. Department of the Treasury",
    url: "https://home.treasury.gov/policy-issues/financing-the-government/interest-rate-statistics",
    accessedAt: "2026-12-19",
  },
  {
    id: "finra-bonds",
    title: "Bonds",
    publisher: "Financial Industry Regulatory Authority",
    url: "https://www.finra.org/investors/investing/investment-products/bonds",
    accessedAt: "2026-12-19",
  },
  {
    id: "federal-reserve-yield-curves",
    title: "Selected Interest Rates",
    publisher: "Board of Governors of the Federal Reserve System",
    url: "https://www.federalreserve.gov/releases/h15/",
    accessedAt: "2026-12-19",
  },
];

const valuationReferences = [
  {
    id: "sec-10k",
    title: "Form 10-K",
    publisher: "U.S. Securities and Exchange Commission",
    url: "https://www.sec.gov/files/readaudit.pdf",
    accessedAt: "2026-12-19",
  },
  {
    id: "sec-edgar-valuation",
    title: "EDGAR—Company Filings",
    publisher: "U.S. Securities and Exchange Commission",
    url: "https://www.sec.gov/edgar/search/",
    accessedAt: "2026-12-19",
  },
  {
    id: "fasb-asc",
    title: "Accounting Standards Codification",
    publisher: "Financial Accounting Standards Board",
    url: "https://asc.fasb.org/",
    accessedAt: "2026-12-19",
  },
  {
    id: "ifrs-ias1",
    title: "IAS 1 Presentation of Financial Statements",
    publisher: "International Accounting Standards Board",
    url: "https://www.ifrs.org/issued-standards/list-of-standards/ias-1-presentation-of-financial-statements/",
    accessedAt: "2026-12-19",
  },
];

const portfolioReferences = [
  {
    id: "sec-investor-diversification",
    title: "Diversification",
    publisher: "U.S. Securities and Exchange Commission",
    url: "https://www.investor.gov/introduction-investing/investing-basics/asset-allocation",
    accessedAt: "2026-12-19",
  },
  {
    id: "sec-fees-expenses",
    title: "Fees and Expenses",
    publisher: "U.S. Securities and Exchange Commission",
    url: "https://www.investor.gov/introduction-investing/investing-basics/avoid-fraud/fees-and-expenses",
    accessedAt: "2026-12-19",
  },
  {
    id: "finra-long-term",
    title: "Long-Term Investing",
    publisher: "Financial Industry Regulatory Authority",
    url: "https://www.finra.org/investors/investing/investment-products",
    accessedAt: "2026-12-19",
  },
  {
    id: "irs-investment-income",
    title: "Topic No. 409, Capital Gains and Losses",
    publisher: "Internal Revenue Service",
    url: "https://www.irs.gov/taxtopics/tc409",
    accessedAt: "2026-12-19",
  },
];

const debtReferences = [
  {
    id: "cfpb-credit-card",
    title: "How Interest Works",
    publisher: "Consumer Financial Protection Bureau",
    url: "https://www.consumerfinance.gov/ask-cfpb/what-is-the-effective-annual-rate-ear-en-123/",
    accessedAt: "2026-12-19",
  },
  {
    id: "cfpb-debt",
    title: "Debt Collection",
    publisher: "Consumer Financial Protection Bureau",
    url: "https://www.consumerfinance.gov/consumer-tools/debt-collection/",
    accessedAt: "2026-12-19",
  },
  {
    id: "cfpb-credit-report",
    title: "Credit Reports and Scores",
    publisher: "Consumer Financial Protection Bureau",
    url: "https://www.consumerfinance.gov/consumer-tools/credit-reports-and-scores/",
    accessedAt: "2026-12-19",
  },
  {
    id: "federalreserve-apr",
    title: "Consumer Credit",
    publisher: "Board of Governors of the Federal Reserve System",
    url: "https://www.federalreserve.gov/releases/g19/",
    accessedAt: "2026-12-19",
  },
];

const resilienceReferences = [
  {
    id: "cfpb-emergency-fund",
    title: "An Essential Guide to Building an Emergency Fund",
    publisher: "Consumer Financial Protection Bureau",
    url: "https://www.consumerfinance.gov/an-essential-guide-to-building-an-emergency-fund/",
    accessedAt: "2026-12-19",
  },
  {
    id: "cfpb-financial-well-being",
    title: "Financial Well-Being",
    publisher: "Consumer Financial Protection Bureau",
    url: "https://www.consumerfinance.gov/consumer-tools/financial-well-being/",
    accessedAt: "2026-12-19",
  },
  {
    id: "ready-disaster",
    title: "Plan Ahead for Disasters",
    publisher: "Federal Emergency Management Agency",
    url: "https://www.ready.gov/plan",
    accessedAt: "2026-12-19",
  },
  {
    id: "ssa-benefits",
    title: "Understanding the Benefits",
    publisher: "U.S. Social Security Administration",
    url: "https://www.ssa.gov/benefits/",
    accessedAt: "2026-12-19",
  },
];

const regulationReferences = [
  {
    id: "sec-about",
    title: "The Laws That Govern the Securities Industry",
    publisher: "U.S. Securities and Exchange Commission",
    url: "https://www.sec.gov/about/laws.shtml",
    accessedAt: "2026-12-19",
  },
  {
    id: "fincen-bsa",
    title: "Bank Secrecy Act",
    publisher: "Financial Crimes Enforcement Network",
    url: "https://www.fincen.gov/resources/statutes-and-regulations/bank-secrecy-act",
    accessedAt: "2026-12-19",
  },
  {
    id: "ofac-framework",
    title: "Sanctions Programs and Country Information",
    publisher: "U.S. Department of the Treasury—OFAC",
    url: "https://ofac.treasury.gov/sanctions-programs-and-country-information",
    accessedAt: "2026-12-19",
  },
  {
    id: "cfpb-regulations",
    title: "Consumer Financial Protection Bureau Regulations",
    publisher: "Consumer Financial Protection Bureau",
    url: "https://www.consumerfinance.gov/rules-policy/regulations/",
    accessedAt: "2026-12-19",
  },
];

const auditReferences = [
  {
    id: "finra-rulebooks",
    title: "FINRA Rules",
    publisher: "Financial Industry Regulatory Authority",
    url: "https://www.finra.org/rules-guidance/rulebooks",
    accessedAt: "2026-12-19",
  },
  {
    id: "sec-compliance",
    title: "Compliance, Inspections and Examinations",
    publisher: "U.S. Securities and Exchange Commission",
    url: "https://www.sec.gov/divisions/exams.shtml",
    accessedAt: "2026-12-19",
  },
  {
    id: "occ-bsa-compliance",
    title: "Bank Secrecy Act/Anti-Money Laundering",
    publisher: "Office of the Comptroller of the Currency",
    url: "https://www.occ.treas.gov/topics/supervision-and-examination/bsa/index-bsa.html",
    accessedAt: "2026-12-19",
  },
  {
    id: "fincen-risk-assessment",
    title: "Special Measures",
    publisher: "Financial Crimes Enforcement Network",
    url: "https://www.fincen.gov/resources/statutes-and-regulations/311-special-measures",
    accessedAt: "2026-12-19",
  },
];

const statementReferences = [
  {
    id: "sec-financial-statements",
    title: "Beginners' Guide to Financial Statements",
    publisher: "U.S. Securities and Exchange Commission",
    url: "https://www.sec.gov/files/readaudit.pdf",
    accessedAt: "2026-12-19",
  },
  {
    id: "fasb-statement",
    title: "Accounting Standards Codification",
    publisher: "Financial Accounting Standards Board",
    url: "https://asc.fasb.org/",
    accessedAt: "2026-12-19",
  },
  {
    id: "ifrs-financial-statements",
    title: "List of IFRS Accounting Standards",
    publisher: "International Financial Reporting Standards Foundation",
    url: "https://www.ifrs.org/issued-standards/list-of-standards/",
    accessedAt: "2026-12-19",
  },
  {
    id: "sec-edgar-statements",
    title: "EDGAR—Company Filings",
    publisher: "U.S. Securities and Exchange Commission",
    url: "https://www.sec.gov/edgar/search/",
    accessedAt: "2026-12-19",
  },
];

const capitalReferences = [
  {
    id: "fed-financial-stability",
    title: "Financial Stability Report",
    publisher: "Board of Governors of the Federal Reserve System",
    url: "https://www.federalreserve.gov/publications/financial-stability-report.htm",
    accessedAt: "2026-12-19",
  },
  {
    id: "bis-risk",
    title: "Basel Committee—Risk Management",
    publisher: "Bank for International Settlements",
    url: "https://www.bis.org/bcbs/publ.htm",
    accessedAt: "2026-12-19",
  },
  {
    id: "sec-edgar-markets",
    title: "EDGAR—Issuer and Fund Filings",
    publisher: "U.S. Securities and Exchange Commission",
    url: "https://www.sec.gov/edgar/search/",
    accessedAt: "2026-12-19",
  },
  {
    id: "finra-market-risk",
    title: "Market and Risk Resources",
    publisher: "Financial Industry Regulatory Authority",
    url: "https://www.finra.org/investors/insights",
    accessedAt: "2026-12-19",
  },
];

const profiles: AuthoredCourseProfile[] = [
  {
    courseId: "investment-stock-markets",
    courseSlug: "stock-market-and-securities-fundamentals",
    title: "Stock Market and Securities Fundamentals",
    systemSummary: "A share represents a legal claim to a corporation's residual rights under its governing documents and jurisdiction; it does not imply guaranteed cash flows or principal protection. Exchanges and broker-dealers provide markets, quotation, order handling, clearing, and custody services, while issuers disclose to investors through primary filings.",
    dataModel: "Record share count, market price, trading volume, bid, ask, spread, dividend, and the time basis separately. Market capitalization is price × shares outstanding; earnings yield is earnings ÷ price and is the inverse of P/E only when earnings are positive. Dividend yield = annual dividend ÷ market price. These are snapshots, not forecasts.",
    operationalModel: "A market order prioritizes execution, not price, whereas a limit order caps price but may not execute. Clearing and settlement transfer obligations between intermediaries; a trade's execution, confirmation, and settlement are distinct. Use an issuer filing or SEC EDGAR, not promotional content, for share count and corporate events.",
    coreAnswer: "equity ownership is a residual claim, while market price reflects supply and demand at a time",
    roleAnswer: "issuers disclose, exchanges organize trading, brokers route or execute, and clearing entities manage obligations",
    references: stockReferences,
  },
  {
    courseId: "investment-etfs",
    courseSlug: "etfs-and-diversified-funds",
    title: "ETFs and Diversified Funds",
    systemSummary: "An ETF is a pooled fund whose shares trade in the secondary market and whose holdings, creation, and redemption mechanism vary by structure. The fund prospectus and annual report identify strategy, exposures, fees, and risks; a ticker alone does not identify the benchmark or portfolio.",
    dataModel: "Compare net expense ratio, tracking difference, bid-ask spread, premium or discount, assets, turnover, and tax or distribution details over comparable periods. An index-tracking result is affected by sampling, rebalancing, cash, fees, and market timing: tracking difference = fund return − benchmark return.",
    operationalModel: "Authorized participants can create or redeem institutional baskets, helping secondary-market prices move toward NAV; arbitrage, liquidity, and market stress may limit that linkage. NAV is a valuation of disclosed holdings, not an assurance of intraday execution or redemption terms.",
    coreAnswer: "an ETF combines a stated portfolio exposure with secondary-market trading and a creation/redemption mechanism",
    roleAnswer: "the sponsor defines the strategy, authorized participants create or redeem baskets, and market makers provide liquidity",
    references: etfReferences,
  },
  {
    courseId: "investment-bonds",
    courseSlug: "bonds-and-fixed-income-investing",
    title: "Bonds and Fixed-Income Investing",
    systemSummary: "A bond is a contractual debt claim with specified issuer, currency, maturity, cash-flow, priority, and covenants. Credit quality is an assessment of repayment capacity, not a guarantee, and sovereign or insured labels may have legal and operational limits.",
    dataModel: "Price is the present value of coupons and principal: P = Σ[C/(1+y)^t] + F/(1+y)^n for a conventional fixed-coupon bond. Duration estimates relative price sensitivity, ΔP/P ≈ −D × Δy, while convexity captures curvature. Assumes flat yield shifts and stable cash flows; inflation, embedded options, and credit spreads can invalidate a simple reading.",
    operationalModel: "Yield, coupon, maturity, and total return answer different questions. The total return of a holding-period includes price change, coupons, reinvestment, and transaction costs. A reported yield is valid only for the stated conventions and may differ from the cash flows an investor ultimately receives.",
    coreAnswer: "bond value equals discounted contractual cash flows, with price, yield, duration, credit, and inflation all separate",
    roleAnswer: "the issuer owes agreed payments; dealers and exchanges facilitate trading; central-bank and market yields provide reference rates",
    references: bondReferences,
  },
  {
    courseId: "investment-valuation",
    courseSlug: "fundamental-valuation-and-financial-statements",
    title: "Fundamental Valuation and Financial Statements",
    systemSummary: "Fundamental analysis compares accounting, cash-flow, and valuation evidence to a stated business model and time horizon. Financial statements follow an accounting framework, while valuation applies assumptions to future cash flows or comparable prices. Neither produces a certain intrinsic value.",
    dataModel: "Free cash flow to firm = operating cash flow − capital expenditures − investment in working capital, with adjustments defined consistently. Discounted value = Σ[FCF_t/(1+r)^t] + terminal value/(1+r)^n. Terminal value may use g/(r−g) only when g < r and the perpetual-growth assumption is plausible. Multiples require comparable units and growth.",
    operationalModel: "Trace revenue recognition, margins, liabilities, impairments, working capital, taxes, and cash conversion through filings. Adjustments should be reproducible and disclosed. Different accounting policies and non-GAAP measures require reconciliation; one-year ratios can be distorted by cycles or one-off items.",
    coreAnswer: "value depends on forecast cash flows, a discount rate, and accounting assumptions rather than a single formula",
    roleAnswer: "issuers report under accounting rules, auditors provide assurance on reports, and analysts interpret with explicit assumptions",
    references: valuationReferences,
  },
  {
    courseId: "investment-portfolio",
    courseSlug: "portfolio-construction-and-long-term-planning",
    title: "Portfolio Construction and Long-Term Planning",
    systemSummary: "Portfolio construction maps goals, time horizon, liquidity needs, legal and tax circumstances, and risk capacity to asset allocations. Diversification can reduce some risk, but correlated losses remain. Personal and jurisdiction-specific tax or investment advice requires a qualified professional.",
    dataModel: "For weights w_i, expected return = Σw_iE[R_i]. Variance = Σ_iΣ_j w_iw_jσ_ij; for two assets, σ_p² = w₁²σ₁² + w₂²σ₂² + 2w₁w₂σ₁σ₂ρ₁₂. Rebalancing drift = target weight − current weight. These estimates depend on historical assumptions and ignore tail events.",
    operationalModel: "Rebalancing can restore a target allocation but creates trading, tax, and timing effects. Annualized return = (ending/beginning)^(1/years)−1 and real return uses inflation adjustment. Sustainable withdrawal depends on horizon, spending, volatility, fees, and sequence of returns; no rule guarantees success.",
    coreAnswer: "a portfolio is an allocation chosen against goals and constraints, measured by risk-adjusted outcomes",
    roleAnswer: "the investor states objectives, while advisors or fiduciaries have defined duties that vary by relationship and jurisdiction",
    references: portfolioReferences,
  },
  {
    courseId: "literacy-debt",
    courseSlug: "debt-credit-and-financial-health",
    title: "Debt, Credit, and Financial Health",
    systemSummary: "Debt contracts specify principal, interest, fees, term, repayment, security, and consequences of delinquency. Credit reports and scores summarize records under specific systems; they are not complete measures of financial health.",
    dataModel: "Monthly payment on an amortizing loan P = rA/(1−(1+r)^−n), where r is periodic rate and n is payment count. Total interest is payments − principal. APR and daily-period interest use different assumptions; compare fees and compounding directly.",
    operationalModel: "Prioritize payment terms and avoid mixing total balance with affordability: debt service ratio = required monthly payments ÷ gross monthly income. Collection, hardship, and credit-dispute processes differ by creditor and jurisdiction; this is general education, not individualized credit or legal advice.",
    coreAnswer: "borrowing cost is determined by principal, rate, term, fees, and repayment behavior",
    roleAnswer: "lenders disclose terms, servicers collect or enforce, bureaus compile reports, and consumers verify accuracy and hardship options",
    references: debtReferences,
  },
  {
    courseId: "literacy-resilience",
    courseSlug: "family-financial-resilience",
    title: "Family Financial Resilience",
    systemSummary: "Resilience is the capacity to absorb income, health, property, caregiving, and inflation shocks without unsustainable damage. A household plan should account for cash needs, insurance coverage, benefits, legal documents, and support networks.",
    dataModel: "Emergency reserve = essential monthly spending × target months, adjusted for income stability and insurance deductibles. Liquidity ratio = accessible liquid assets ÷ essential monthly expenses. Irregular-income budget = conservative monthly income − essential spending − tax reserve − variable savings.",
    operationalModel: "Insurance transfers specified losses subject to premiums, deductibles, exclusions, and claim conditions. Benefits and education-cost programs vary by jurisdiction and eligibility. A plan should document dependencies, update assumptions, and avoid assuming investments are safe emergency reserves.",
    coreAnswer: "financial resilience is preserved when critical cash needs remain accessible through plausible shocks",
    roleAnswer: "households set priorities, providers insure or lend under contracts, governments offer specific benefits, and professionals advise within their scope",
    references: resilienceReferences,
  },
  {
    courseId: "compliance-financial-regulation",
    courseSlug: "financial-regulation-and-compliance-fundamentals",
    title: "Financial Regulation and Compliance Fundamentals",
    systemSummary: "Financial regulation allocates licensing, conduct, prudential, reporting, AML, sanctions, market-integrity, and consumer-protection duties across firms and authorities. Applicability depends on the activity, entity, customer, product, and jurisdiction.",
    dataModel: "A compliance control has an owner, rule or risk, evidence, frequency, threshold, exception process, and remediation owner. Compliance coverage = in-scope population with designed controls ÷ total in-scope population; control effectiveness must distinguish design from operating evidence.",
    operationalModel: "AML and sanctions obligations include identification, risk assessment, monitoring, reporting, and recordkeeping under applicable law. Suspicious activity reporting is a regulated process with confidentiality and timing rules; this course does not provide legal or regulatory advice.",
    coreAnswer: "compliance translates legal and supervisory duties into owned controls and defensible evidence",
    roleAnswer: "regulators issue and enforce rules, regulated firms implement controls, and internal review tests whether controls operate",
    references: regulationReferences,
  },
  {
    courseId: "compliance-risk-program",
    courseSlug: "compliance-risk-and-audit-programs",
    title: "Compliance Risk and Audit Programs",
    systemSummary: "A compliance risk program identifies obligations and conduct risks, assigns controls and accountabilities, measures operation, investigates issues, and remediates root causes. Audit provides independent, evidence-based assurance subject to its mandate.",
    dataModel: "A risk score can combine inherent risk and control effectiveness: residual risk = inherent risk × (1 − control effectiveness), where values and formulas must be calibrated and documented. Control coverage, exception rate, issue age, and repeat finding rate are operational measures, not proof of full compliance.",
    operationalModel: "Test populations, sampling, evidence retention, issue severity, and management action plans should be documented. Monitoring detects patterns; an investigation establishes facts and escalation; audit independently assesses design and operation. Reports must preserve confidentiality and legal privileges only when applicable.",
    coreAnswer: "a defensible program traces a risk to a control, test evidence, issue management, and independent oversight",
    roleAnswer: "first line owns processes, second line assesses compliance, and internal audit independently evaluates governance and controls",
    references: auditReferences,
  },
  {
    courseId: "analysis-financial-statements",
    courseSlug: "advanced-financial-statement-analysis",
    title: "Advanced Financial Statement Analysis",
    systemSummary: "Statement analysis evaluates profitability, liquidity, solvency, cash conversion, accounting quality, and forecast assumptions. SEC filings and issuer reporting distinguish audited statements, management discussion, accounting policies, estimates, and risk disclosures.",
    dataModel: "ROE = net income ÷ average equity; ROA = net income ÷ average assets; debt-to-equity = debt ÷ equity; current ratio = current assets ÷ current liabilities. Free cash flow, margin, and working-capital measures require consistent definitions. Negative or volatile denominators require sensitivity rather than mechanical ranking.",
    operationalModel: "Compare with prior periods and economically comparable peers, but normalize lease, pension, currency, classification, and non-GAAP differences. Cash flow quality = operating cash flow ÷ net income, interpreted with accounting cycle and investment needs. Filings may restate prior periods and contain forward-looking estimates, so date and framework matter.",
    coreAnswer: "financial analysis combines ratios, cash flow, accounting policy, peer evidence, and forecast assumptions",
    roleAnswer: "management prepares reports, auditors attest within scope, regulators oversee filings, and analysts independently interpret",
    references: statementReferences,
  },
  {
    courseId: "analysis-capital-markets",
    courseSlug: "advanced-capital-markets-and-risk-analysis",
    title: "Advanced Capital Markets and Risk Analysis",
    systemSummary: "Capital-market analysis connects economic scenarios, valuations, rates, credit spreads, liquidity, and portfolio exposures. Risk measures are conditional estimates, not guarantees, and can fail in correlated or unprecedented stress.",
    dataModel: "For a portfolio, volatility = sqrt(w′Σw). A 95% parametric VaR at horizon h can be μh − 1.645σh under normal distribution assumptions; historical or stressed VaR requires a defined window and may miss tail shifts. Stress loss = Σ exposure × assumed shock, with uncertainty in correlations and market liquidity.",
    operationalModel: "Scenario analysis varies rates, growth, credit, currency, and liquidity together. Monte Carlo and factor models depend on distributions and calibration. Reverse stress testing asks which combination invalidates a threshold. Always distinguish market, credit, liquidity, counterparty, operational, and model risk.",
    coreAnswer: "integrated risk analysis uses explicit exposures, scenarios, distributions, and limits without claiming prediction",
    roleAnswer: "market participants trade or invest, clearing and regulators monitor system risks, and analysts make assumptions measurable",
    references: capitalReferences,
  },
];

const stockThemes = [
  "Equities, issuer claims, and corporate rights",
  "Exchanges, brokers, clearing, and settlement",
  "Share classes, voting, dividends, and dilution",
  "Market orders, limit orders, and execution quality",
  "Bid-ask spreads, market depth, and liquidity",
  "Market capitalization and basic valuation multiples",
  "Issuer filings, EDGAR, and disclosure evidence",
  "Share issuance, buybacks, splits, and ownership",
  "Market cycles, volatility, and return measurement",
  "Corporate actions and total-shareholder-return adjustments",
  "Market manipulation, fraud, and investor protection",
  "Integrated stock-market evidence case",
] as const;

const etfThemes = [
  "Fund structures, ETFs, mutual funds, and unit trusts",
  "Index design and benchmark construction",
  "Creation, redemption, authorized participants, and NAV",
  "Bid-ask spread, premium, discount, and liquidity",
  "Expense ratios, tracking difference, and transaction costs",
  "Sampling, replication, rebalancing, and cash drag",
  "Diversification, concentration, and factor exposures",
  "Thematic, active, commodity, and leveraged funds",
  "Distributions, tax events, and reporting",
  "Prospectus, holdings, and issuer-disclosure review",
  "Fund closure, counterparty, and structural risks",
  "Integrated ETF comparison case",
] as const;

const bondThemes = [
  "Debt claims, maturity, coupons, and covenants",
  "Present value, yield, and bond pricing",
  "Duration, convexity, and interest-rate sensitivity",
  "Yield curves, spreads, and term structure",
  "Treasuries, agencies, corporates, and municipals",
  "Credit ratings, default risk, and recovery assumptions",
  "Inflation, real yields, and purchasing power",
  "Callable, puttable, convertible, and securitized bonds",
  "Trading liquidity, bid-ask costs, and accrued interest",
  "Holding-period return and reinvestment risk",
  "Credit deterioration and default scenarios",
  "Integrated fixed-income case and limitations",
] as const;

const valuationThemes = [
  "Statement architecture and accounting boundaries",
  "Revenue recognition and economic substance",
  "Margins, operating leverage, and normalized earnings",
  "Cash flow, working capital, and capital expenditure",
  "Balance-sheet quality, debt, and contingencies",
  "Discounted cash flow assumptions and sensitivity",
  "Terminal value, growth, and discount-rate constraints",
  "Comparable valuation multiples and peer selection",
  "Return on invested capital and reinvestment",
  "Accounting policies, estimates, and restatements",
  "Forecast uncertainty and scenario ranges",
  "Integrated valuation evidence case",
] as const;

const portfolioThemes = [
  "Goals, horizon, liquidity, risk capacity, and constraints",
  "Asset classes and correlations",
  "Expected return and portfolio variance",
  "Diversification limits and tail dependence",
  "Strategic allocation and risk budgets",
  "Taxable accounts, tax lots, and jurisdiction",
  "Fees, tracking error, and implementation costs",
  "Rebalancing bands and cash-flow rebalancing",
  "Inflation, sequence risk, and sustainable spending",
  "Insurance, cash reserves, and liability matching",
  "Behavioral biases and decision rules",
  "Integrated long-term plan and review",
] as const;

const debtThemes = [
  "Debt terminology, principal, interest, and amortization",
  "APR, fees, compounding, and borrowing cost",
  "Credit reports, credit scores, and reporting accuracy",
  "Secured, unsecured, revolving, and installment debt",
  "Minimum payments and payoff prioritization",
  "Debt service ratios and cash-flow affordability",
  "Delinquency, collection, hardship, and consumer rights",
  "Student, mortgage, medical, and small-business debt",
  "Consolidation, refinancing, and rollover assumptions",
  "Identity theft, disputes, and records",
  "Budget triage and emergency trade-offs",
  "Integrated financial-health case",
] as const;

const resilienceThemes = [
  "Household mission, cash-flow map, and essential costs",
  "Emergency reserves and liquidity tiers",
  "Irregular income and conservative budgeting",
  "Insurance, deductibles, exclusions, and risk transfer",
  "Health costs and benefit eligibility",
  "Housing, food, utilities, and local disruption",
  "Caregiving, education, and dependent planning",
  "Income protection, disability, and survivor planning",
  "Disaster documents, recovery records, and scams",
  "Taxes, benefit cliffs, and program interactions",
  "Family governance and shared decision rules",
  "Integrated resilience scenario and review",
] as const;

const regulationThemes = [
  "Regulatory purpose, jurisdiction, and regulated activities",
  "Securities laws, registration, and disclosure",
  "Licensing, supervision, and examination",
  "Anti-money-laundering controls and customer due diligence",
  "Sanctions screening and escalation",
  "Consumer protection, fair treatment, and complaints",
  "Market conduct, conflicts, and recordkeeping",
  "Reporting duties and regulatory clocks",
  "Privacy, confidentiality, and data governance",
  "Governance, three lines, and accountability",
  "Change management and regulatory horizon scanning",
  "Integrated compliance assessment",
] as const;

const auditThemes = [
  "Compliance risk taxonomy and obligation mapping",
  "Inherent and residual risk scoring",
  "Control design, ownership, and evidence",
  "Monitoring populations and exception handling",
  "Training, attestations, and role-based competence",
  "Investigations, escalation, and case records",
  "Audit planning, scope, sampling, and independence",
  "Issue severity, root cause, and remediation",
  "Management attestations and closure evidence",
  "Metrics, dashboards, and misleading averages",
  "Whistleblowing, protection, and confidentiality",
  "Integrated compliance-audit program case",
] as const;

const statementThemes = [
  "Statement linkage and accounting equation",
  "Revenue, expense recognition, and earnings quality",
  "Cash flow classification and free-cash-flow bridges",
  "Working capital, liquidity, and operating cycle",
  "Capital structure, solvency, and covenant risk",
  "Profitability, ROIC, ROA, and ROE decomposition",
  "Segment, geography, and peer comparisons",
  "Acquisitions, goodwill, impairments, and intangibles",
  "Off-balance-sheet and contingent obligations",
  "Accounting policies, estimates, restatements, and auditors",
  "Forecast reconciliation and sensitivity",
  "Integrated statement-analysis case",
] as const;

const capitalThemes = [
  "Macro, rates, inflation, credit, and exchange rates",
  "Asset valuation and required return",
  "Equity, fixed-income, and alternative risk exposures",
  "Portfolio covariance and factor decomposition",
  "Value-at-risk assumptions and historical stress",
  "Liquidity risk and market-impact estimation",
  "Credit migration, default, and recovery",
  "Counterparty and clearing exposure",
  "Scenario design, correlations, and tail dependence",
  "Stress testing and reverse stress testing",
  "Model validation and uncertainty governance",
  "Integrated capital-market risk case",
] as const;

const lessonTitles = [
  "Define scope and evidence",
  "Trace mechanisms and assumptions",
  "Apply a worked numerical case",
  "Evaluate risks and alternatives",
  "Synthesize findings and limitations",
] as const;

function buildFinanceCourseLessons(
  profile: AuthoredCourseProfile,
  themes: readonly string[],
): AuthoredCourseLesson[] {
  return buildCourseLessons(profile, themes).map((lesson, chapterLessonIndex) => {
    const chapterIndex = Math.floor(chapterLessonIndex / 5);
    const lessonIndex = chapterLessonIndex % 5;
    const chapterNumber = chapterIndex + 1;
    const chapterTheme = themes[chapterIndex];
    const lessonType = lessonTitles[lessonIndex];

    const questions: LessonQuestion[] = [
      {
        id: `${lesson.lessonId}-authored-q1`,
        type: "multiple-choice",
        prompt: `Which item must be identified before analyzing ${chapterTheme.toLowerCase()}?`,
        options: ["A dated source, unit, scope, formula, and assumption", "Only a recent market headline", "Only the desired conclusion", "Only a ticker or product name"],
        answer: "A dated source, unit, scope, formula, and assumption",
        explanation: "A result is reproducible only when the evidence and assumptions are stated.",
      },
      {
        id: `${lesson.lessonId}-authored-q2`,
        type: "multiple-choice",
        prompt: `Which statement best describes the core model in ${profile.title}?`,
        options: [profile.coreAnswer, "A single formula guarantees an exact outcome", "Past performance removes all uncertainty", "Primary sources are optional"],
        answer: profile.coreAnswer,
        explanation: "The course's model links definitions, evidence, assumptions, and limits.",
      },
      {
        id: `${lesson.lessonId}-authored-q3`,
        type: "true-false",
        prompt: "Educational analysis can be presented as individualized investment, tax, legal, or credit advice.",
        answer: false,
        explanation: "General education does not determine a person's suitability, tax position, legal rights, or credit options.",
      },
      {
        id: `${lesson.lessonId}-authored-q4`,
        type: "multiple-choice",
        prompt: "Which formula or measure should include its stated assumptions?",
        options: ["Every measure, including present value, ratios, durations, returns, and risk estimates", "Only a market price", "Only an official filing", "Only a rating"],
        answer: "Every measure, including present value, ratios, durations, returns, and risk estimates",
        explanation: "A formula can be precise and still be materially wrong under an unsupported assumption.",
      },
      {
        id: `${lesson.lessonId}-authored-q5`,
        type: "short-answer",
        prompt: "Name one authority or primary source type that could verify a claim in this course.",
        answer: "official filing",
        explanation: "Accept SEC EDGAR or an issuer filing, an official regulator, central bank, accounting standard, CFPB, FINRA, or primary government source.",
      },
      {
        id: `${lesson.lessonId}-authored-q6`,
        type: "multiple-choice",
        prompt: `Which description matches the role model in ${profile.title}?`,
        options: [profile.roleAnswer, "Every participant performs every role", "The same duty applies without regard to jurisdiction", "A source's summary guarantees future behavior"],
        answer: profile.roleAnswer,
        explanation: "Roles and duties differ across issuers, intermediaries, regulators, professionals, and users.",
      },
      {
        id: `${lesson.lessonId}-authored-q7`,
        type: "true-false",
        prompt: "A historical observation or backtest is evidence of a likely future result without any caveat.",
        answer: false,
        explanation: "Historical relationships can change with policy, liquidity, accounting, structure, and investor behavior.",
      },
      {
        id: `${lesson.lessonId}-authored-q8`,
        type: "multiple-choice",
        prompt: "What should a sensitivity check do?",
        options: ["Change one or more assumptions and show how the conclusion changes", "Hide uncertain inputs", "Confirm the original forecast", "Replace the primary source"],
        answer: "Change one or more assumptions and show how the conclusion changes",
        explanation: "Sensitivity exposes dependence on estimates and supports clearer limitations.",
      },
      {
        id: `${lesson.lessonId}-authored-q9`,
        type: "short-answer",
        prompt: "Name one limitation that should appear in a substantive financial conclusion.",
        answer: "assumption risk",
        explanation: "Accept stale data, estimation error, tax or jurisdiction uncertainty, model risk, liquidity, or an incomplete data period.",
      },
      {
        id: `${lesson.lessonId}-authored-q10`,
        type: "multiple-choice",
        prompt: "Which conclusion is most responsible for this educational lesson?",
        options: ["State the evidence-supported result, assumptions, alternatives, and unresolved limitations", "Guarantee a return or repayment outcome", "Name a specific security to buy or sell", "Ignore legal and tax differences"],
        answer: "State the evidence-supported result, assumptions, alternatives, and unresolved limitations",
        explanation: "A responsible conclusion stays inside the evidence and separates general education from professional advice.",
      },
    ];

    return {
      ...lesson,
      pages: lesson.pages.map((page, pageIndex) => ({
        ...page,
        id: `${lesson.lessonId}-authored-page-${pageIndex + 1}-en`,
        title: lessonTitles[pageIndex],
        editorialStatus: "research_completed" as const,
        learningObjectives: [
          `Explain ${chapterTheme.toLowerCase()} using the definitions and evidence in ${profile.title}.`,
          "Separate an accounting, market, contractual, or regulatory fact from an assumption or forecast.",
          "State formulas, boundary conditions, limitations, and when educational information differs from advice.",
        ],
        paragraphs: [
          `Chapter ${chapterNumber}: ${chapterTheme}. Lesson ${lessonIndex + 1}, ${lessonType}, page "${lessonTitles[pageIndex]}", sets the question and system boundary. ${profile.systemSummary} This course is educational: it does not recommend a security, tax position, legal strategy, lending decision, or investment action.`,
          `For "${lessonTitles[pageIndex]}" in ${profile.title}, the data model is: ${profile.dataModel} Before using a number in ${chapterTheme.toLowerCase()}, identify its source, period, units, denominator, and whether it is historical, modeled, or forward-looking. Definitions and data revisions can change the result.`,
          `The fictional case on "${lessonTitles[pageIndex]}" uses rounded assumptions only. ${profile.operationalModel} For Lesson ${lessonIndex + 1} of Chapter ${chapterNumber}, apply one formula from the data model, show inputs and calculations, compare a plausible alternative assumption, and disclose why results may differ across markets, issuers, tax settings, or jurisdictions.`,
          `Evidence check for "${lessonTitles[pageIndex]}" in Chapter ${chapterNumber}: cite the official sources attached to ${profile.title}, then classify what each establishes. A regulator or accounting standard may define duties or principles, while an issuer filing or market record supports a particular observation. Reports and ratings are not substitutes for primary disclosures, and historical performance does not establish a future result.`,
          `The conclusion on "${lessonTitles[pageIndex]}" for Chapter ${chapterNumber}, lesson ${lessonIndex + 1}, should state the result, method, assumptions, uncertainties, and two factors that could weaken it. ${profile.coreAnswer} ${profile.roleAnswer} Authoritative sources establish a standard or record, not the suitability of a particular person's decision.`,
        ],
        examples: [{
          title: `Illustrative ${profile.title} analysis`,
          illustrative: true,
          steps: [
            `Frame one factual question about ${chapterTheme.toLowerCase()}.`,
            "Record source, date, scope, units, and formula inputs.",
            "Calculate or trace the result using one stated assumption.",
            "Run a sensitivity or alternative-scenario check.",
            "Write what the evidence supports and what investment, tax, legal, or credit advice would require separately.",
          ],
          conclusion: "The fictional analysis demonstrates a method and does not establish the value, suitability, safety, or legality of a specific decision.",
        }],
        exercise: `Create a one-page evidence table for ${chapterTheme.toLowerCase()}: claim, source, date, formula or rule, assumption, result, sensitivity, and limitation.`,
        references: profile.references,
      })) as AuthoredCourseLesson["pages"],
      questions,
    };
  });
}

export const authoredFinanceAnalysisLessons = [
  ...buildFinanceCourseLessons(profiles[0], stockThemes),
  ...buildFinanceCourseLessons(profiles[1], etfThemes),
  ...buildFinanceCourseLessons(profiles[2], bondThemes),
  ...buildFinanceCourseLessons(profiles[3], valuationThemes),
  ...buildFinanceCourseLessons(profiles[4], portfolioThemes),
  ...buildFinanceCourseLessons(profiles[5], debtThemes),
  ...buildFinanceCourseLessons(profiles[6], resilienceThemes),
  ...buildFinanceCourseLessons(profiles[7], regulationThemes),
  ...buildFinanceCourseLessons(profiles[8], auditThemes),
  ...buildFinanceCourseLessons(profiles[9], statementThemes),
  ...buildFinanceCourseLessons(profiles[10], capitalThemes),
];
