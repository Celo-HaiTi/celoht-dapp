import type { AuthoredLessonLookup } from "./lesson-blueprint.ts";

type AuthoredCourseModule = { getAuthoredLesson: AuthoredLessonLookup };

const noAuthoredLessons: AuthoredLessonLookup = () => undefined;

const courseLoaders: Record<string, () => Promise<AuthoredCourseModule>> = {
  "analysis-capital-markets": () => import("./authored-course-finance-analysis.ts"),
  "analysis-financial-statements": () => import("./authored-course-finance-analysis.ts"),
  "compliance-financial-regulation": () => import("./authored-course-finance-analysis.ts"),
  "compliance-risk-program": () => import("./authored-course-finance-analysis.ts"),
  "investment-bonds": () => import("./authored-course-finance-analysis.ts"),
  "investment-etfs": () => import("./authored-course-finance-analysis.ts"),
  "investment-portfolio": () => import("./authored-course-finance-analysis.ts"),
  "investment-stock-markets": () => import("./authored-course-finance-analysis.ts"),
  "investment-valuation": () => import("./authored-course-finance-analysis.ts"),
  "literacy-debt": () => import("./authored-course-finance-analysis.ts"),
  "literacy-resilience": () => import("./authored-course-finance-analysis.ts"),
  "fintech-api-security": () => import("./authored-course-fintech-payments.ts"),
  "fintech-digital-banking": () => import("./authored-course-fintech-payments.ts"),
  "fintech-mobile-payments": () => import("./authored-course-fintech-payments.ts"),
  "fintech-processors": () => import("./authored-course-fintech-payments.ts"),
  "fintech-product-architecture": () => import("./authored-course-fintech-payments.ts"),
  "fintech-regulatory-tech": () => import("./authored-course-fintech-payments.ts"),
  "payments-card-fundamentals": () => import("./authored-course-fintech-payments.ts"),
  "payments-reconciliation": () => import("./authored-course-fintech-payments.ts"),
  "payments-transaction-security": () => import("./authored-course-fintech-payments.ts"),
  "payments-virtual-cards": () => import("./authored-course-fintech-payments.ts"),
  "fraud-investigation": () => import("./authored-course-fraud-income.ts"),
  "fraud-phishing-social-engineering": () => import("./authored-course-fraud-income.ts"),
  "fraud-platform-verification": () => import("./authored-course-fraud-income.ts"),
  "fraud-ponzi-basics": () => import("./authored-course-fraud-income.ts"),
  "fraud-rug-pulls": () => import("./authored-course-fraud-income.ts"),
  "income-affiliate": () => import("./authored-course-fraud-income.ts"),
  "income-business-planning": () => import("./authored-course-fraud-income.ts"),
  "income-digital-products": () => import("./authored-course-fraud-income.ts"),
  "income-ecommerce": () => import("./authored-course-fraud-income.ts"),
  "income-freelancing": () => import("./authored-course-fraud-income.ts"),
  "defi-foundations": () => import("./authored-course-security-defi.ts"),
  "defi-governance": () => import("./authored-course-security-defi.ts"),
  "defi-lending": () => import("./authored-course-security-defi.ts"),
  "defi-risk": () => import("./authored-course-security-defi.ts"),
  "security-incident-response": () => import("./authored-course-security-defi.ts"),
  "security-private-key": () => import("./authored-course-security-defi.ts"),
  "security-smart-contract": () => import("./authored-course-security-defi.ts"),
  "security-wallets": () => import("./authored-course-security-defi.ts"),
  "crypto-blockchain-foundations": () => import("./authored-course-crypto.ts"),
  "crypto-altcoins": () => import("./authored-course-crypto.ts"),
  "crypto-bitcoin": () => import("./authored-course-crypto.ts"),
  "crypto-bridges": () => import("./authored-course-crypto.ts"),
  "crypto-celo": () => import("./authored-course-crypto.ts"),
  "crypto-ethereum": () => import("./authored-course-crypto.ts"),
  "crypto-exchanges": () => import("./authored-course-crypto.ts"),
  "crypto-research": () => import("./authored-course-crypto.ts"),
  "crypto-stablecoins": () => import("./authored-course-crypto.ts"),
  "crypto-token-standards": () => import("./authored-course-crypto.ts"),
  "trading-market-foundations": () => import("./authored-course-market-foundations.ts"),
  "trading-technical-analysis": () => import("./authored-course-technical-analysis.ts"),
  "trading-price-action": () => import("./authored-course-trading.ts"),
  "trading-forex": () => import("./authored-course-trading.ts"),
  "trading-indices-commodities": () => import("./authored-course-trading.ts"),
  "trading-fundamental-analysis": () => import("./authored-course-trading.ts"),
  "trading-backtesting": () => import("./authored-course-trading.ts"),
  "trading-professional-journal": () => import("./authored-course-trading.ts"),
  "trading-psychology": () => import("./authored-course-trading.ts"),
  "trading-risk-management": () => import("./authored-course-trading-risk.ts"),
  "financial-literacy-household-budget-design": () => import("./authored-course-household-budget.ts"),
};

export async function loadAuthoredLessonLookup(courseId: string): Promise<AuthoredLessonLookup> {
  const loadCourseModule = courseLoaders[courseId];
  if (!loadCourseModule) return noAuthoredLessons;
  return (await loadCourseModule()).getAuthoredLesson;
}
