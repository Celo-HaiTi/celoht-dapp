import type { CourseTranslationStatus } from "../../courses";
import type { LessonPage, LessonQuestion } from "./lessons.ts";
import { authoredMarketFoundationsLesson } from "./authored-market-foundations.ts";
import { authoredBlockchainFoundationsLessons } from "./authored-blockchain-foundations.ts";
import { authoredFinanceAnalysisLessons } from "./authored-academic-finance-analysis.ts";
import { authoredFintechPaymentsLessons } from "./authored-academic-fintech-payments.ts";
import { authoredFraudIncomeLessons } from "./authored-academic-fraud-income.ts";
import { authoredSecurityDefiLessons } from "./authored-academic-security-defi.ts";
import {
  authoredAltcoinLessons,
  authoredBitcoinLessons,
  authoredCryptoBridgeLessons,
  authoredCryptoExchangeLessons,
  authoredCryptoResearchLessons,
  authoredCeloLessons,
  authoredEthereumLessons,
  authoredStablecoinLessons,
  authoredTokenStandardLessons,
} from "./authored-crypto-protocol-lessons.ts";
import { authoredMarketFoundationsMechanismLesson } from "./authored-market-foundations-mechanism.ts";
import { authoredMarketFoundationsWorkedCaseLesson } from "./authored-market-foundations-worked-case.ts";
import { authoredMarketFoundationsExerciseLesson } from "./authored-market-foundations-exercise.ts";
import { authoredMarketFoundationsKnowledgeCheckLesson } from "./authored-market-foundations-knowledge-check.ts";
import { authoredMarketParticipantsLessons } from "./authored-market-participants.ts";
import { authoredMarketParticipantCaseLessons } from "./authored-market-participant-cases.ts";
import { authoredMarketVenueLessons } from "./authored-market-venues.ts";
import { authoredMarketVenueCaseLessons } from "./authored-market-venue-cases.ts";
import { authoredMarketInstrumentLessons } from "./authored-market-instruments.ts";
import { authoredMarketInstrumentPracticeLessons } from "./authored-market-instrument-practice.ts";
import { authoredMarketOrderTypeLessons } from "./authored-market-order-types.ts";
import { authoredMarketOrderFollowupLessons } from "./authored-market-order-followup.ts";
import { authoredMarketTransactionCostLessons } from "./authored-market-transaction-costs.ts";
import { authoredMarketLiquidityLessons } from "./authored-market-liquidity.ts";
import { authoredMarketLiquidityCompletionLessons } from "./authored-market-liquidity-completion.ts";
import { authoredMarketPriceDiscoveryLessons } from "./authored-market-price-discovery.ts";
import { authoredMarketSettlementLessons } from "./authored-market-settlement.ts";
import { authoredMarketSessionLessons } from "./authored-market-sessions.ts";
import { authoredMarketIntegrityLessons } from "./authored-market-integrity.ts";
import { authoredMarketCaseAnalysisLessons } from "./authored-market-case-analysis.ts";
import { authoredTechnicalAnalysisFoundationsLessons } from "./authored-technical-analysis-foundations.ts";
import { authoredTechnicalAnalysisCompletionLessons } from "./authored-technical-analysis-completion.ts";
import { authoredTradingPriceActionLessons } from "./authored-trading-price-action.ts";
import { authoredTradingRiskTranslations } from "./authored-trading-risk-translations.ts";
import { authoredTradingRiskCompletionLessons } from "./authored-trading-risk-completion.ts";
import { authoredTradingPsychologyLessons } from "./authored-trading-psychology.ts";
import { authoredTradingForexLessons } from "./authored-trading-forex.ts";
import { authoredTradingIndicesCommoditiesLessons } from "./authored-trading-indices-commodities.ts";
import { authoredTradingFundamentalAnalysisLessons } from "./authored-trading-fundamental-analysis.ts";
import { authoredTradingBacktestingLessons } from "./authored-trading-backtesting.ts";
import { authoredTradingProfessionalJournalLessons } from "./authored-trading-professional-journal.ts";
import { authoredTradingMarginCallLesson } from "./authored-trading-margin-call.ts";
import { authoredTradingMarginCallTranslations } from "./authored-trading-margin-call-translations.ts";
import { authoredPaymentsCardFundamentalsLessons } from "./authored-payments-card-fundamentals.ts";
import { authoredVirtualCardOperationsLesson } from "./authored-virtual-card-operations.ts";
import { authoredVirtualCardOperationsEsLesson } from "./authored-virtual-card-operations-es.ts";
import { authoredVirtualCardOperationsFrLesson } from "./authored-virtual-card-operations-fr.ts";
import { authoredVirtualCardOperationsHtLesson } from "./authored-virtual-card-operations-ht.ts";
import { authoredVirtualCardOperationsPtBrLesson } from "./authored-virtual-card-operations-pt-BR.ts";
import {
  authoredHouseholdBudgetDesignLesson,
  authoredHouseholdCashFlowCalendarLesson,
  authoredHouseholdCashFlowKnowledgeCheckLesson,
  authoredHouseholdCashFlowPracticalExerciseLesson,
  authoredHouseholdCashFlowWorkedApplicationLesson,
  authoredHouseholdExpenseClassificationLesson,
  authoredHouseholdExpenseClassificationApplicationLesson,
  authoredHouseholdExpenseClassificationExerciseLesson,
  authoredHouseholdExpenseClassificationKnowledgeCheckLesson,
  authoredHouseholdExpenseClassificationPrinciplesLesson,
  authoredHouseholdPrioritiesFoundationsLesson,
  authoredHouseholdPrioritiesKnowledgeCheckLesson,
  authoredHouseholdPrioritiesPrinciplesLesson,
  authoredHouseholdPrioritiesPracticalExerciseLesson,
  authoredHouseholdPrioritiesWorkedApplicationLesson,
  authoredHouseholdSavingsFoundationsLesson,
  authoredHouseholdSavingsPrinciplesLesson,
  authoredHouseholdSavingsWorkedApplicationLesson,
  authoredHouseholdIncomeCashFlowLesson,
  authoredHouseholdBudgetKnowledgeCheckLesson,
  authoredHouseholdBudgetPrinciplesLesson,
  authoredHouseholdBudgetPracticalExerciseLesson,
  authoredHouseholdBudgetWorkedApplicationLesson,
} from "./authored-household-budget-design.ts";
import { authoredHouseholdBudgetDesignEsLesson } from "./authored-household-budget-design-es.ts";
import { authoredHouseholdBudgetDesignFrLesson } from "./authored-household-budget-design-fr.ts";
import { authoredHouseholdBudgetDesignHtLesson } from "./authored-household-budget-design-ht.ts";
import {
  authoredHouseholdBudgetKnowledgeCheckHtLesson,
  authoredHouseholdBudgetPracticalExerciseHtLesson,
} from "./authored-household-budget-design-ht-lessons-1-4-1-5.ts";
import { authoredHouseholdBudgetDesignPtBrLesson } from "./authored-household-budget-design-pt-BR.ts";
import {
  authoredHouseholdExpenseClassificationPrinciplesEsLesson,
  authoredHouseholdExpenseClassificationPrinciplesFrLesson,
  authoredHouseholdExpenseClassificationPrinciplesHtLesson,
  authoredHouseholdExpenseClassificationPrinciplesPtBrLesson,
} from "./authored-household-expense-classification-principles-translations.ts";
import { authoredHouseholdSavingsPracticalExerciseLesson } from "./authored-household-savings-practical-exercise.ts";
import {
  authoredHouseholdDebtFoundationsLesson,
  authoredHouseholdSavingsKnowledgeCheckLesson,
} from "./authored-household-debt-foundations.ts";
import { authoredHouseholdDebtPrinciplesLesson } from "./authored-household-debt-principles.ts";
import { authoredHouseholdDebtWorkedApplicationLesson } from "./authored-household-debt-worked-application.ts";
import { authoredHouseholdDebtPracticalExerciseLesson } from "./authored-household-debt-practical-exercise.ts";
import { authoredHouseholdDebtKnowledgeCheckLesson } from "./authored-household-debt-knowledge-check.ts";
import { authoredHouseholdPlanningScenariosLesson } from "./authored-household-planning-scenarios.ts";
import { authoredHouseholdScenarioPrinciplesLesson } from "./authored-household-scenario-principles.ts";
import { authoredHouseholdScenarioWorkedApplicationLesson } from "./authored-household-scenario-worked-application.ts";
import { authoredHouseholdScenarioPracticalExerciseLesson } from "./authored-household-scenario-practical-exercise.ts";
import { authoredHouseholdScenarioKnowledgeCheckLesson } from "./authored-household-scenario-knowledge-check.ts";
import { authoredHouseholdTrackingFoundationsLesson } from "./authored-household-tracking-foundations.ts";
import { authoredHouseholdTrackingPrinciplesLesson } from "./authored-household-tracking-principles.ts";
import { authoredHouseholdTrackingWorkedApplicationLesson } from "./authored-household-tracking-worked-application.ts";
import { authoredHouseholdTrackingPracticalExerciseLesson } from "./authored-household-tracking-practical-exercise.ts";
import { authoredHouseholdTrackingKnowledgeCheckLesson } from "./authored-household-tracking-knowledge-check.ts";
import { authoredHouseholdFairnessFoundationsLesson } from "./authored-household-fairness-foundations.ts";
import { authoredHouseholdFairnessPrinciplesLesson } from "./authored-household-fairness-principles.ts";
import { authoredHouseholdFairnessWorkedApplicationLesson } from "./authored-household-fairness-worked-application.ts";
import { authoredHouseholdFairnessPracticalExerciseLesson } from "./authored-household-fairness-practical-exercise.ts";
import { authoredHouseholdFairnessKnowledgeCheckLesson } from "./authored-household-fairness-knowledge-check.ts";
import { authoredHouseholdToolsFoundationsLesson } from "./authored-household-tools-foundations.ts";
import { authoredHouseholdToolsWorksheetDesignLesson } from "./authored-household-tools-worksheet-design.ts";
import { authoredHouseholdToolsWorkedApplicationLesson } from "./authored-household-tools-worked-application.ts";
import { authoredHouseholdToolsPracticalExerciseLesson } from "./authored-household-tools-practical-exercise.ts";
import { authoredHouseholdToolsKnowledgeCheckLesson } from "./authored-household-tools-knowledge-check.ts";
import { authoredHouseholdCaseFoundationsLesson } from "./authored-household-case-foundations.ts";
import { authoredHouseholdCaseAnalysisPrinciplesLesson } from "./authored-household-case-analysis-principles.ts";
import { authoredHouseholdCaseWorkedApplicationLesson } from "./authored-household-case-worked-application.ts";
import { authoredHouseholdCasePracticalExerciseLesson } from "./authored-household-case-practical-exercise.ts";
import { authoredHouseholdCaseKnowledgeCheckLesson } from "./authored-household-case-knowledge-check.ts";
import { authoredHouseholdCapstoneFoundationsLesson } from "./authored-household-capstone-foundations.ts";
import { authoredHouseholdCapstonePrinciplesLesson } from "./authored-household-capstone-principles.ts";
import { authoredHouseholdCapstoneApplicationLesson } from "./authored-household-capstone-application.ts";
import {
  authoredHouseholdCapstoneExerciseLesson,
  authoredHouseholdCapstoneReviewLesson,
} from "./authored-household-capstone-final.ts";
import {
  authoredHouseholdBudgetPrinciplesEsLesson,
  authoredHouseholdBudgetPrinciplesFrLesson,
  authoredHouseholdBudgetPrinciplesHtLesson,
  authoredHouseholdBudgetPrinciplesPtBrLesson,
} from "./authored-household-budget-principles-translations.ts";
import {
  authoredHouseholdBudgetWorkedApplicationEsLesson,
  authoredHouseholdBudgetWorkedApplicationHtLesson,
} from "./authored-household-budget-worked-application-translations.ts";

type AuthoredLesson = {
  courseId: string;
  lessonId: string;
  language: CourseTranslationStatus;
  pages: [LessonPage, LessonPage, LessonPage, LessonPage, LessonPage];
  questions: LessonQuestion[];
};

const finraFrequentTradingReference = {
  id: "finra-frequent-intraday-trading-2026",
  title: "Frequent Intraday Trading: Understanding the Basics",
  publisher: "Financial Industry Regulatory Authority (FINRA)",
  url: "https://www.finra.org/investors/insights/frequent-intraday-trading",
  accessedAt: "2026-12-09",
  publishedAt: "2026-06-04",
};

const authoredTradingRiskLesson: AuthoredLesson = {
  courseId: "trading-risk-management",
  lessonId: "trading-risk-and-position-sizing-chapter-1-lesson-1",
  language: "en",
  pages: [
    {
      id: "trading-risk-foundations-page-1-en",
      title: "Risk, exposure, and the decision being made",
      editorialStatus: "academic_review_pending",
      learningObjectives: [
        "Distinguish a possible loss from a forecast of what the market will do.",
        "Identify market, leverage, liquidity, cost, and operational sources of trading risk.",
        "Describe the assumptions needed before estimating a position's loss exposure.",
      ],
      paragraphs: [
        "Risk management begins by naming the decision and the ways it can go wrong. In a trade, exposure is the amount of an asset or contract whose value can change; loss is the adverse financial result after price movement, costs, and execution are considered. A risk estimate is conditional: it describes an outcome under stated assumptions, not a promise that the loss will stop at that amount. This distinction matters because a planned exit price can be skipped during a gap, a market can become illiquid, and an order may execute at a different price from the one requested.",
        "Separate risk from uncertainty. A model can estimate sensitivity to a one-unit price change or calculate the loss between an entry and an intended stop. It cannot know every future event, guarantee a fill, or make a volatile market predictable. Volatility describes variation in observed prices over a chosen period; it is one input to risk analysis, not a complete measure of risk. Two positions with similar historical volatility can have different liquidity, leverage, event exposure, and contractual terms.",
        "A useful inventory starts at several levels. Trade-level questions include direction, notional size, stop assumptions, spread, and fees. Portfolio-level questions include concentration and whether positions may lose together when the same factor moves. Account-level questions include available cash, borrowing, margin requirements, and the consequences of a deficit. Operational questions include platform availability, order handling, and whether the learner understands the instrument. A control is useful only when it addresses a risk that has actually been identified.",
        "Before calculating anything, write down the instrument, account type, currency, entry assumption, exit or invalidation condition, quantity, and cost assumptions. For a contract, record its multiplier and settlement terms. If a necessary input is unknown, the honest result is an incomplete estimate, not a guessed number. FINRA cautions that frequent trading may lead to losses, higher costs, and, when margin is used, losses greater than the original amount deposited. Its investor guidance also says traders should evaluate goals and risk tolerance and should not use essential assets for frequent trading.",
      ],
      definitions: [
        { term: "Exposure", explanation: "The amount of market value or contractual sensitivity affected by a price or rate change." },
        { term: "Risk estimate", explanation: "A conditional calculation based on explicit assumptions; it is not a guaranteed maximum loss." },
      ],
      exercise: "Choose one hypothetical instrument and list the six inputs needed to estimate its loss exposure. Mark any input you cannot verify.",
      references: [finraFrequentTradingReference],
    },
    {
      id: "trading-risk-foundations-page-2-en",
      title: "How a planned loss can differ from a realized loss",
      editorialStatus: "academic_review_pending",
      paragraphs: [
        "A basic position-sizing calculation begins with the distance between an assumed entry and an intended exit. For a linear instrument quoted in the account currency, estimated price risk per unit is the absolute entry-to-exit difference multiplied by the contract multiplier. The estimated position quantity is a chosen loss budget divided by that per-unit amount. This arithmetic can make a plan internally consistent, but it does not determine whether the trade is suitable, whether the exit will execute, or whether the budget is appropriate for a particular person.",
        "For example, a stop order is an instruction about what should happen after a trigger condition; it is not necessarily a guaranteed fill at the trigger price. A fast market, a gap between sessions, a trading halt, or limited depth can produce slippage. A limit order controls the worst acceptable price but may not execute at all. The trader therefore faces an execution trade-off: price certainty versus execution certainty. A plan that counts on an unfilled limit as if it were a completed risk reduction can understate exposure.",
        "Leverage changes exposure relative to the cash or equity committed. Borrowed funds or derivatives can create a larger market position than the initial outlay. This magnifies the financial effect of price changes and can trigger margin requirements, forced liquidation, or losses beyond the initial deposit, depending on the instrument, account, firm terms, and jurisdiction. Margin is not a loss limit. FINRA describes risks of frequent trading on margin and notes that firms may monitor intraday equity and require a deficit to be addressed promptly; exact requirements and protections must be checked with the relevant firm and authority.",
        "Costs belong in the plan. Commissions, exchange and financing charges, spread, and slippage reduce net results; repeated small costs can accumulate in a high-turnover strategy. Liquidity is also state-dependent: visible depth may change before an order arrives, and the price available for a large order may differ from the last displayed quote. A risk estimate should therefore show its price assumptions separately from fees and execution assumptions. When the evidence does not justify a precise slippage estimate, report a range or run a stress scenario instead of presenting false precision.",
      ],
      formulas: [{
        expression: "Estimated units = loss budget ÷ (|entry − planned exit| × contract multiplier)",
        explanation: "This simplified relationship assumes a linear payoff, a known multiplier, an exit near the planned price, and no currency conversion.",
        variables: [
          { symbol: "loss budget", meaning: "A hypothetical amount selected for the exercise, not a personal recommendation." },
          { symbol: "entry", meaning: "Assumed opening price per unit." },
          { symbol: "planned exit", meaning: "Assumed adverse closing price per unit." },
          { symbol: "contract multiplier", meaning: "Currency value represented by one quoted price unit." },
        ],
        workedCalculation: "If the loss budget is $50, the price distance is $0.50, and the multiplier is 1, the arithmetic gives 100 units before costs and slippage.",
      }],
      exercise: "Explain why a stop trigger, an executed fill, and a guaranteed maximum loss are three different ideas.",
      references: [finraFrequentTradingReference],
    },
    {
      id: "trading-risk-foundations-page-3-en",
      title: "Worked example: calculate, then challenge the estimate",
      editorialStatus: "academic_review_pending",
      paragraphs: [
        "Consider an explicitly hypothetical exercise account with equity of $10,000. A learner assumes an entry at $25 per share and a planned exit at $24.50. The price distance is $0.50 per share. For a simple share position with a multiplier of one, a $50 exercise budget divided by $0.50 produces 100 shares. The assumed notional value is 100 × $25, or $2,500. These figures illustrate arithmetic only; they are not a recommended risk percentage, trade size, or forecast.",
        "Now include the assumptions that the first calculation left out. Suppose round-trip trading costs are estimated at $4 and a stress allowance for adverse execution is $0.10 per share. Under this deliberately simplified stress case, loss exposure becomes 100 × ($0.50 + $0.10) + $4 = $64, rather than $50. The position does not meet the original arithmetic budget under those assumptions. The learner could reconsider the assumptions, reduce units, or decide not to proceed; the equation does not choose among those actions.",
        "Next test a gap scenario. If the market opens at $23.50 rather than trading near the planned $24.50 exit, the price loss for 100 shares is 100 × ($25 − $23.50) = $150 before costs. The stop may still have been entered correctly; the difference arises because the market did not offer the assumed price. This example demonstrates why a planned stop distance is an estimate, not a contractual guarantee of maximum loss.",
        "A useful calculation is auditable. Record units, price difference, multiplier, costs, currency conversion if applicable, and stress assumptions. Keep the arithmetic separate from the judgment about whether the resulting exposure is tolerable. If the instrument has nonlinear payoffs, variable contract terms, funding charges, or a foreign-currency settlement, the simple share formula is insufficient; use the instrument's official specifications and a suitable method. Do not copy the hypothetical $50 budget into another account as a rule.",
      ],
      examples: [{
        title: "Illustrative share-position calculation",
        illustrative: true,
        steps: [
          "Assume entry $25.00 and planned exit $24.50: price distance is $0.50.",
          "Divide the hypothetical $50 budget by $0.50 per share: 100 shares before costs.",
          "At $25 per share, the assumed notional value is $2,500.",
          "Add $4 costs and a $0.10-per-share stress allowance: 100 × $0.60 + $4 = $64.",
          "If price gaps to $23.50, the price loss is $150 before costs; the planned stop did not guarantee a $24.50 fill.",
        ],
        conclusion: "The calculation is conditional on its inputs and should not be read as a trading recommendation.",
      }],
      tables: [{
        title: "What changes the estimate",
        headers: ["Input", "Base assumption", "Stress question"],
        rows: [
          ["Exit price", "$24.50", "What if the next available price is $23.50?"],
          ["Costs", "$4 round trip", "Could fees, spread, or financing be higher?"],
          ["Quantity", "100 shares", "Does another position add the same exposure?"],
        ],
      }],
      exercise: "Recalculate the hypothetical loss if the exit is $24.00 and the adverse execution allowance is $0.15 per share. Show every step.",
      references: [finraFrequentTradingReference],
    },
    {
      id: "trading-risk-foundations-page-4-en",
      title: "Case laboratory: two positions, one shared risk",
      editorialStatus: "academic_review_pending",
      paragraphs: [
        "This case is illustrative, not a report of an actual investor or historical market event. A learner records two hypothetical positions. Position A has a planned loss estimate of $50 and Position B has a planned loss estimate of $40. The arithmetic sum is $90 before costs and any slippage beyond the assumed exits. That sum is useful, but it does not fully describe portfolio risk. If both positions depend on the same sector, currency, interest-rate expectation, or market direction, one event may affect them together.",
        "The first laboratory task is to identify common drivers without pretending to know a precise correlation. Write down what could cause each position to lose and mark overlapping factors. Then ask whether the same liquidity condition, news event, venue interruption, or financing constraint could affect both. A portfolio with several symbols is not automatically diversified; apparent variety can conceal concentration in a common source of risk. The conclusion should describe the evidence and uncertainty rather than invent a correlation coefficient.",
        "The second task is to compare planned and stressed outcomes. If A reaches its intended exit but B gaps through its exit, calculate B's loss using the stressed price and then recompute the combined amount. Add transaction costs separately. If either position uses borrowed funds or a derivative, review the account and contract terms rather than assuming that the planned loss is capped. FINRA's guidance on frequent intraday trading emphasizes that margin can expose investors to losses greater than the funds initially deposited and that firms may impose requirements based on positions during the day.",
        "Finally, record the control that would change the exposure: fewer units, no overlapping positions, an account-level limit, a verified exit instruction, or choosing not to trade. A control should be observable and reviewable. For example, 'watch the market carefully' is not a measurable control; 'calculate total planned loss across positions before submitting an order' is. Even the latter does not prevent gaps or guarantee a fill. A professional-quality case answer states what the control can reduce, what it cannot control, and which assumption needs better evidence.",
      ],
      examples: [{
        title: "Illustrative shared-driver review",
        illustrative: true,
        steps: [
          "Record Position A's planned estimate ($50) and Position B's planned estimate ($40).",
          "Add the estimates: $90 before costs, extra slippage, and correlated stress.",
          "List shared drivers and test a scenario in which both positions move adversely together.",
          "Recalculate the stressed total from actual hypothetical exit prices; do not assume the initial estimates cap the loss.",
          "Choose and document a measurable exposure control, then state its remaining limitations.",
        ],
      }],
      supplementary: [{
        summary: "Why the case does not use a fixed correlation number",
        paragraphs: [
          "A numeric correlation estimate depends on selected data, time window, instrument definitions, and market conditions. It can change and does not guarantee how two positions behave during a stress event. This case uses shared-driver analysis as a qualitative screening exercise, not a substitute for a validated portfolio model.",
        ],
      }],
      exercise: "Submit a one-page case note: combined planned exposure, one shared driver, one stressed outcome, one control, and one limitation.",
      references: [finraFrequentTradingReference],
    },
    {
      id: "trading-risk-foundations-page-5-en",
      title: "Synthesis, knowledge check, and professional practice",
      editorialStatus: "academic_review_pending",
      paragraphs: [
        "The central lesson is that risk is a structured question about exposure, assumptions, and possible loss, not a prediction of the next price. A position-size formula can translate a hypothetical budget and price distance into units, but its result is only as useful as its instrument specification, execution assumptions, and cost data. Stops and limits are order instructions with different execution properties; neither should be described as a universal guarantee against loss.",
        "Before evaluating a trade, distinguish market movement from leverage, liquidity, transaction costs, account rules, and operational failure. At portfolio level, review whether different positions depend on the same economic driver. At account level, know how cash, borrowing, margin, and settlement affect available resources. For frequent trading, FINRA advises investors to consider their financial goals and risk tolerance, understand trading costs and firm systems, and avoid using essential assets. Regulations, account terms, and protections vary, so learners must verify current information with their own firm and applicable authorities.",
        "A professional note is reproducible: another reader can identify the instrument, inputs, formula, assumptions, source, calculation, and limitations. It separates a base estimate from a stress scenario and records what would invalidate the conclusion. If a relevant input is unknown, the note says so. This habit is valuable even when the final decision is to stop, seek qualified assistance, or decline to place a trade. No educational example here predicts a return or determines an individual's appropriate position size.",
        "For homework, build a blank risk worksheet using a fictional instrument, not an actual account. Include entry and exit assumptions, units, multiplier, costs, leverage or margin terms, shared portfolio drivers, and one gap scenario. Recalculate the outcome when one assumption changes. In a short reflection, identify which values came from a reliable source and which were estimates. Explain what additional evidence would change the analysis. Keep the worksheet private and do not enter sensitive wallet, account, or identity information into a public learning system.",
        "A disciplined review also separates calculation quality from decision quality. A correct quotient cannot validate an unsuitable loss budget, missing contract terms, or an unreliable source. Before relying on the worksheet, check that the quote currency matches the account currency, that the multiplier and settlement rules describe the actual instrument, and that fees include the relevant venue and financing terms. Then ask whether the stress case is plausible for the instrument and whether a second position shares its risk drivers. Record unresolved questions instead of converting them into confident assumptions. These checks make the analysis easier to reproduce and challenge; they do not remove market or operational uncertainty.",
      ],
      learningObjectives: [
        "Explain why a planned loss estimate is not a guaranteed maximum loss.",
        "Use evidence and assumptions to communicate a position-risk calculation.",
        "Identify when an instrument or account requires a more specialized analysis.",
      ],
      exercise: "Homework: prepare the fictional risk worksheet described above and annotate each value as sourced, assumed, or unknown.",
      references: [finraFrequentTradingReference],
    },
  ],
  questions: [
    {
      id: "trading-risk-and-position-sizing-chapter-1-lesson-1-authored-q1",
      type: "multiple-choice",
      prompt: "What does a position-risk estimate represent?",
      options: [
        "A conditional calculation based on stated assumptions",
        "A guarantee that a stop price will be the final fill",
        "A forecast that the market will move in one direction",
        "A replacement for reading contract specifications",
      ],
      answer: "A conditional calculation based on stated assumptions",
      explanation: "The estimate depends on inputs such as entry, exit, multiplier, costs, and execution. Markets can gap or become illiquid, so the estimate is not a guaranteed maximum loss.",
    },
    {
      id: "trading-risk-and-position-sizing-chapter-1-lesson-1-authored-q2",
      type: "multiple-choice",
      prompt: "In the simplified share example, what is the assumed price risk per share for an entry at $25.00 and planned exit at $24.50?",
      options: ["$0.05", "$0.50", "$2.50", "$25.00"],
      answer: "$0.50",
      explanation: "Subtract the planned exit from the entry: $25.00 − $24.50 = $0.50 per share, before costs and slippage.",
    },
    {
      id: "trading-risk-and-position-sizing-chapter-1-lesson-1-authored-q3",
      type: "number",
      prompt: "Using the lesson's hypothetical $50 budget and $0.50 risk per share, how many shares does the simplified calculation produce before costs?",
      answer: 100,
      explanation: "$50 ÷ $0.50 per share = 100 shares. This is arithmetic for the example, not a recommended position size.",
    },
    {
      id: "trading-risk-and-position-sizing-chapter-1-lesson-1-authored-q4",
      type: "true-false",
      prompt: "A stop instruction guarantees that a position will close at the exact trigger price, even during a market gap.",
      answer: false,
      explanation: "A stop is an instruction with execution conditions; a gap or fast market can result in a fill at a different price.",
    },
    {
      id: "trading-risk-and-position-sizing-chapter-1-lesson-1-authored-q5",
      type: "multiple-choice",
      prompt: "Which set of inputs is necessary for the simplified position-sizing relationship taught here?",
      options: [
        "Loss budget, entry, planned exit, and contract multiplier",
        "Course grade, market headline, and account username",
        "Only the last traded price",
        "A return target with no exit assumption",
      ],
      answer: "Loss budget, entry, planned exit, and contract multiplier",
      explanation: "The calculation divides a hypothetical loss budget by the per-unit loss implied by the entry-to-exit distance and multiplier; costs and execution limitations must also be considered.",
    },
    {
      id: "trading-risk-and-position-sizing-chapter-1-lesson-1-authored-q6",
      type: "multiple-choice",
      prompt: "Why can two positions in different securities still create concentrated portfolio risk?",
      options: [
        "They may depend on the same economic or liquidity driver",
        "Different ticker symbols always move in opposite directions",
        "A list of securities automatically removes leverage",
        "Portfolio risk only applies to one instrument",
      ],
      answer: "They may depend on the same economic or liquidity driver",
      explanation: "Different instruments can share exposure to a sector, currency, rate expectation, or market event. Portfolio analysis should identify common drivers rather than infer diversification from labels alone.",
    },
    {
      id: "trading-risk-and-position-sizing-chapter-1-lesson-1-authored-q7",
      type: "true-false",
      prompt: "Transaction costs and slippage can make realized loss differ from a calculation based only on entry and planned exit prices.",
      answer: true,
      explanation: "Fees, spread, financing, and execution at a different price can increase the actual result relative to a price-distance-only estimate.",
    },
    {
      id: "trading-risk-and-position-sizing-chapter-1-lesson-1-authored-q8",
      type: "multiple-choice",
      prompt: "What is the main purpose of a stress scenario in the worked example?",
      options: [
        "To test how the result changes when an assumption becomes less favorable",
        "To guarantee the market will reach the stressed price",
        "To remove all uncertainty from the calculation",
        "To identify a certain profit target",
      ],
      answer: "To test how the result changes when an assumption becomes less favorable",
      explanation: "A stress scenario challenges an input, such as the execution price, to reveal how sensitive the estimate is. It does not predict that the scenario will occur.",
    },
    {
      id: "trading-risk-and-position-sizing-chapter-1-lesson-1-authored-q9",
      type: "multiple-choice",
      prompt: "According to the FINRA source cited in this lesson, which concern is specifically associated with frequent trading on margin?",
      options: [
        "Losses may exceed the amount originally deposited",
        "All orders are guaranteed to execute at the displayed quote",
        "Trading costs are always zero",
        "Margin removes market risk",
      ],
      answer: "Losses may exceed the amount originally deposited",
      explanation: "FINRA's investor guidance warns that margin trading can expose investors to losses greater than the funds initially deposited; account terms and applicable rules must be checked.",
    },
    {
      id: "trading-risk-and-position-sizing-chapter-1-lesson-1-authored-q10",
      type: "multiple-choice",
      prompt: "Which entry makes a risk worksheet most useful for another reviewer?",
      options: [
        "Instrument, inputs, assumptions, costs, source, calculation, and limitations",
        "Only the final quantity",
        "A claim that the strategy is safe",
        "An unverified expected return",
      ],
      answer: "Instrument, inputs, assumptions, costs, source, calculation, and limitations",
      explanation: "A reproducible note exposes the method and uncertainty so another reader can check the reasoning instead of trusting an unsupported conclusion.",
    },
  ],
};

const authoredLessons = new Map(
  [
    authoredMarketFoundationsLesson,
    ...authoredBlockchainFoundationsLessons,
    ...authoredBitcoinLessons,
    ...authoredEthereumLessons,
    ...authoredCeloLessons,
    ...authoredAltcoinLessons,
    ...authoredStablecoinLessons,
    ...authoredTokenStandardLessons,
    ...authoredCryptoExchangeLessons,
    ...authoredCryptoBridgeLessons,
    ...authoredCryptoResearchLessons,
    ...authoredSecurityDefiLessons,
    ...authoredFintechPaymentsLessons,
    ...authoredFraudIncomeLessons,
    ...authoredFinanceAnalysisLessons,
    authoredMarketFoundationsMechanismLesson,
    authoredMarketFoundationsWorkedCaseLesson,
    authoredMarketFoundationsExerciseLesson,
    authoredMarketFoundationsKnowledgeCheckLesson,
    ...authoredMarketParticipantsLessons,
    ...authoredMarketParticipantCaseLessons,
    ...authoredMarketVenueLessons,
    ...authoredMarketVenueCaseLessons,
    ...authoredMarketInstrumentLessons,
    ...authoredMarketInstrumentPracticeLessons,
    ...authoredMarketOrderTypeLessons,
    ...authoredMarketOrderFollowupLessons,
    ...authoredMarketTransactionCostLessons,
    ...authoredMarketLiquidityLessons,
    ...authoredMarketLiquidityCompletionLessons,
    ...authoredMarketPriceDiscoveryLessons,
    ...authoredMarketSettlementLessons,
    ...authoredMarketSessionLessons,
    ...authoredMarketIntegrityLessons,
    ...authoredMarketCaseAnalysisLessons,
    ...authoredTechnicalAnalysisFoundationsLessons,
    ...authoredTechnicalAnalysisCompletionLessons,
    ...authoredTradingPriceActionLessons,
    authoredTradingRiskLesson,
    authoredTradingMarginCallLesson,
    ...authoredTradingRiskTranslations,
    ...authoredTradingRiskCompletionLessons,
    ...authoredTradingPsychologyLessons,
    ...authoredTradingForexLessons,
    ...authoredTradingIndicesCommoditiesLessons,
    ...authoredTradingFundamentalAnalysisLessons,
    ...authoredTradingBacktestingLessons,
    ...authoredTradingProfessionalJournalLessons,
    ...authoredTradingMarginCallTranslations,
    ...authoredPaymentsCardFundamentalsLessons,
    authoredVirtualCardOperationsLesson,
    authoredVirtualCardOperationsHtLesson,
    authoredVirtualCardOperationsEsLesson,
    authoredVirtualCardOperationsFrLesson,
    authoredVirtualCardOperationsPtBrLesson,
    authoredHouseholdBudgetDesignLesson,
    authoredHouseholdCashFlowCalendarLesson,
    authoredHouseholdCashFlowKnowledgeCheckLesson,
    authoredHouseholdCashFlowPracticalExerciseLesson,
    authoredHouseholdCashFlowWorkedApplicationLesson,
    authoredHouseholdExpenseClassificationLesson,
    authoredHouseholdExpenseClassificationPrinciplesLesson,
    authoredHouseholdExpenseClassificationApplicationLesson,
    authoredHouseholdExpenseClassificationExerciseLesson,
    authoredHouseholdExpenseClassificationKnowledgeCheckLesson,
    authoredHouseholdPrioritiesFoundationsLesson,
    authoredHouseholdPrioritiesPrinciplesLesson,
    authoredHouseholdPrioritiesWorkedApplicationLesson,
    authoredHouseholdPrioritiesPracticalExerciseLesson,
    authoredHouseholdPrioritiesKnowledgeCheckLesson,
    authoredHouseholdSavingsFoundationsLesson,
    authoredHouseholdSavingsPrinciplesLesson,
    authoredHouseholdSavingsWorkedApplicationLesson,
    authoredHouseholdExpenseClassificationPrinciplesHtLesson,
    authoredHouseholdExpenseClassificationPrinciplesEsLesson,
    authoredHouseholdExpenseClassificationPrinciplesFrLesson,
    authoredHouseholdExpenseClassificationPrinciplesPtBrLesson,
    authoredHouseholdIncomeCashFlowLesson,
    authoredHouseholdBudgetKnowledgeCheckLesson,
    authoredHouseholdBudgetPrinciplesLesson,
    authoredHouseholdBudgetWorkedApplicationLesson,
    authoredHouseholdBudgetPracticalExerciseLesson,
    authoredHouseholdBudgetDesignHtLesson,
    authoredHouseholdBudgetPracticalExerciseHtLesson,
    authoredHouseholdBudgetKnowledgeCheckHtLesson,
    authoredHouseholdBudgetDesignEsLesson,
    authoredHouseholdBudgetDesignFrLesson,
    authoredHouseholdBudgetDesignPtBrLesson,
    authoredHouseholdSavingsPracticalExerciseLesson,
    authoredHouseholdSavingsKnowledgeCheckLesson,
    authoredHouseholdDebtFoundationsLesson,
    authoredHouseholdDebtPrinciplesLesson,
    authoredHouseholdDebtWorkedApplicationLesson,
    authoredHouseholdDebtPracticalExerciseLesson,
    authoredHouseholdDebtKnowledgeCheckLesson,
    authoredHouseholdPlanningScenariosLesson,
    authoredHouseholdScenarioPrinciplesLesson,
    authoredHouseholdScenarioWorkedApplicationLesson,
    authoredHouseholdScenarioPracticalExerciseLesson,
    authoredHouseholdScenarioKnowledgeCheckLesson,
    authoredHouseholdTrackingFoundationsLesson,
    authoredHouseholdTrackingPrinciplesLesson,
    authoredHouseholdTrackingWorkedApplicationLesson,
    authoredHouseholdTrackingPracticalExerciseLesson,
    authoredHouseholdTrackingKnowledgeCheckLesson,
    authoredHouseholdFairnessFoundationsLesson,
    authoredHouseholdFairnessPrinciplesLesson,
    authoredHouseholdFairnessWorkedApplicationLesson,
    authoredHouseholdFairnessPracticalExerciseLesson,
    authoredHouseholdFairnessKnowledgeCheckLesson,
    authoredHouseholdToolsFoundationsLesson,
    authoredHouseholdToolsWorksheetDesignLesson,
    authoredHouseholdToolsWorkedApplicationLesson,
    authoredHouseholdToolsPracticalExerciseLesson,
    authoredHouseholdToolsKnowledgeCheckLesson,
    authoredHouseholdCaseFoundationsLesson,
    authoredHouseholdCaseAnalysisPrinciplesLesson,
    authoredHouseholdCaseWorkedApplicationLesson,
    authoredHouseholdCasePracticalExerciseLesson,
    authoredHouseholdCaseKnowledgeCheckLesson,
    authoredHouseholdCapstoneFoundationsLesson,
    authoredHouseholdCapstonePrinciplesLesson,
    authoredHouseholdCapstoneApplicationLesson,
    authoredHouseholdCapstoneExerciseLesson,
    authoredHouseholdCapstoneReviewLesson,
    authoredHouseholdBudgetPrinciplesHtLesson,
    authoredHouseholdBudgetPrinciplesEsLesson,
    authoredHouseholdBudgetPrinciplesFrLesson,
    authoredHouseholdBudgetPrinciplesPtBrLesson,
    authoredHouseholdBudgetWorkedApplicationEsLesson,
    authoredHouseholdBudgetWorkedApplicationHtLesson,
  ].map((lesson) => [
    `${lesson.courseId}:${lesson.lessonId}:${lesson.language}`,
    lesson,
  ]),
);

export function getAuthoredLesson(
  courseId: string,
  lessonId: string,
  language: CourseTranslationStatus,
) {
  return authoredLessons.get(`${courseId}:${lessonId}:${language}`);
}
