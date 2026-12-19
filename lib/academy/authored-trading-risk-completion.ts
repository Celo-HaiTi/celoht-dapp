import type { LessonPage, LessonQuestion } from "./lessons.ts";

type AuthoredRiskLesson = {
  courseId: "trading-risk-management";
  lessonId: string;
  language: "en";
  pages: [LessonPage, LessonPage, LessonPage, LessonPage, LessonPage];
  questions: LessonQuestion[];
};

const courseId = "trading-risk-management";

const riskReferences = [
  {
    id: "finra-frequent-intraday-trading-risk-course",
    title: "Frequent Intraday Trading: Understanding the Basics",
    publisher: "Financial Industry Regulatory Authority",
    url: "https://www.finra.org/investors/insights/frequent-intraday-trading",
    accessedAt: "2026-12-19",
  },
  {
    id: "finra-margin-calls-risk-course",
    title: "Know What Triggers a Margin Call",
    publisher: "Financial Industry Regulatory Authority",
    url: "https://www.finra.org/investors/insights/margin-calls",
    accessedAt: "2026-12-19",
  },
] as const;

const chapterThemes = [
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
] as const;

const lessonTypes = [
  "foundations",
  "measurement",
  "worked application",
  "practical exercise",
  "knowledge check",
] as const;

const pageTitles = [
  "Define the risk question",
  "Build the evidence and assumptions",
  "Apply a worked risk calculation",
  "Test stress cases and implementation limits",
  "Document conclusions and review controls",
] as const;

function makePage(
  lessonId: string,
  chapterNumber: number,
  lessonNumber: number,
  chapterTheme: string,
  lessonTheme: string,
  pageIndex: number,
): LessonPage {
  const pageTitle = pageTitles[pageIndex];
  return {
    id: `${lessonId}-authored-page-${pageIndex + 1}-en`,
    title: pageTitle,
    editorialStatus: "research_completed",
    learningObjectives: [
      `Explain ${lessonTheme} for ${chapterTheme.toLowerCase()} with an auditable boundary.`,
      "Separate a stated risk estimate from a promise of future loss or safety.",
      "Record assumptions, source data, and controls that another learner can review.",
    ],
    paragraphs: [
      `Chapter ${chapterNumber}, ${chapterTheme}, lesson ${lessonNumber}, ${lessonTheme}: "${pageTitle}" begins by naming the decision, the instrument, account or portfolio context, measurement period, and source of each input. In risk analysis, exposure is the market value or contractual sensitivity that can change; loss is an adverse financial result after price movement, costs, and execution are considered. A numerical estimate is conditional because it depends on assumptions that may fail. The page does not convert a historical or hypothetical result into a personal recommendation.`,
      `For ${lessonTheme}, in ${lessonId}, page "${pageTitle}", separate observed data, calculations, interpretations, and unresolved assumptions. An observation may be a current position quantity or a stated market value. A calculation may use that quantity with a fixed entry-to-exit distance or a margin formula. An interpretation may explain how a shared factor could increase losses, but it is not established by the arithmetic alone. Record those categories beside the result so a reviewer can identify what the evidence actually shows.`,
      `The definition of ${chapterTheme.toLowerCase()} in ${lessonId}, page "${pageTitle}", must state units and scope. State whether quantity means shares, contracts, notional value, account currency, or margin collateral. State whether the time window is one session, one trading day, or a stress interval. State whether costs include commissions, spread, financing, slippage, taxes, or settlement effects. A model with the wrong units or an omitted cost can look precise while answering a different question.`,
      `For ${lessonId}, "${lessonTheme}", page "${pageTitle}" at Chapter ${chapterNumber}, keep primary and secondary risks distinct. Market movement is a different pathway from leverage, liquidity, order execution, account rules, operational failure, and data quality. A stop or limit is an order instruction, not a universal guarantee. Margin availability is not a loss limit. Shared portfolio exposures can compound even when separate ticker symbols appear diversified. The method should identify which pathway is being estimated and which remain outside the estimate.`,
      `The result for "${pageTitle}" in ${lessonId} should include a base estimate and at least one sensitivity check. Change one input, such as exit price, quantity, volatility assumption, cost, or shared driver, and show how the conclusion changes. If an input is unknown, record it as unknown or use an explicitly labeled scenario; do not silently replace it with a convenient value. The final wording should distinguish an observed historical result, an illustrative calculation, and a possible future outcome.`,
    ],
    supplementary: [{
      summary: "Review checklist",
      paragraphs: [
        `Verify the instrument, quantity, currency, multiplier, source, timestamp, and account or portfolio boundary. Confirm that all amounts use the same units and that the formula matches the instrument's contract or the simplified setup being used.`,
        "Check whether the conclusion depends on a fill, liquidity condition, gap, borrowing requirement, or contract term that has not been demonstrated. Record the missing evidence and state how it could change the estimate.",
        "Retain the calculation, source data, and assumptions in a reproducible form. Do not present a control as complete merely because it was stated; identify what it reduces and what it does not control.",
      ],
    }],
    examples: [{
      title: `Worked review: ${lessonTheme}`,
      illustrative: true,
      steps: [
        `Write one measurable question about ${chapterTheme.toLowerCase()} in this lesson.`,
        "List the base inputs and mark unknown or estimated values.",
        "Calculate or describe the base result, then change one input.",
        "Record the control that could reduce the stated exposure and its limitation.",
      ],
      conclusion: "The worked result is conditional and should not be read as a personalized trade, risk tolerance, or guaranteed loss limit.",
    }],
    exercise: `Create a five-part risk note for ${lessonTheme.toLowerCase()}: scope, observation, calculation, stress check, and control. Use fictional values and state all assumptions.`,
    references: [...riskReferences],
  };
}

function makeQuestions(
  lessonId: string,
  chapterNumber: number,
  lessonNumber: number,
  chapterTheme: string,
  lessonTheme: string,
): LessonQuestion[] {
  return [
    {
      id: `${lessonId}-authored-en-q1`,
      type: "multiple-choice",
      prompt: `Which item must be stated before estimating ${lessonTheme.toLowerCase()}?`,
      options: ["Instrument, quantity, units, currency, time window, and data source", "Only a recent market headline", "Only the account password", "Only the desired profit"],
      answer: "Instrument, quantity, units, currency, time window, and data source",
      explanation: "A risk result depends on the data and measurement boundaries used to calculate exposure.",
    },
    {
      id: `${lessonId}-authored-en-q2`,
      type: "true-false",
      prompt: "A calculated risk estimate is guaranteed by a stop or limit order.",
      answer: false,
      explanation: "Stops and limits are order instructions. Gaps, fast markets, slippage, and liquidity can change the actual result.",
    },
    {
      id: `${lessonId}-authored-en-q3`,
      type: "multiple-choice",
      prompt: `Which statement is safest for ${chapterTheme.toLowerCase()}?`,
      options: ["The result applies only to the stated assumptions and sample", "The result guarantees no loss", "The result proves a future market move", "The result determines a suitable position for every person"],
      answer: "The result applies only to the stated assumptions and sample",
      explanation: "A calibrated conclusion keeps the claim inside the available evidence and explicitly notes uncertainty.",
    },
    {
      id: `${lessonId}-authored-en-q4`,
      type: "true-false",
      prompt: "Margin availability can replace a position-size or loss-limit calculation.",
      answer: false,
      explanation: "Borrowing capacity is an account condition, not a determination of whether exposure is appropriate or limited.",
    },
    {
      id: `${lessonId}-authored-en-q5`,
      type: "multiple-choice",
      prompt: `What should a stress test for ${lessonTheme.toLowerCase()} change?`,
      options: ["One documented input and show the dependent result", "A source after observing the desired outcome", "All results into a guaranteed profit", "The conclusion without changing any data"],
      answer: "One documented input and show the dependent result",
      explanation: "A stress test makes an assumption less favorable or different and checks whether the conclusion remains valid.",
    },
    {
      id: `${lessonId}-authored-en-q6`,
      type: "short-answer",
      prompt: "Name one risk pathway not included in a price-distance-only calculation.",
      answer: "slippage",
      explanation: "Accept execution, slippage, spread, financing, margin, liquidity, gaps, or operational failure.",
    },
    {
      id: `${lessonId}-authored-en-q7`,
      type: "multiple-choice",
      prompt: "Why can two positions in separate securities still share concentrated risk?",
      options: ["They may depend on the same sector, currency, rate, or market factor", "Different ticker symbols always remove correlation", "A portfolio total automatically removes leverage", "Concentration only applies to one instrument"],
      answer: "They may depend on the same sector, currency, rate, or market factor",
      explanation: "Portfolio risk depends on common drivers, not only the number of separate positions or symbols.",
    },
    {
      id: `${lessonId}-authored-en-q8`,
      type: "true-false",
      prompt: "A risk control should be observable and reviewable.",
      answer: true,
      explanation: "A measurable control can be checked and paired with a statement of what remains uncontrolled.",
    },
    {
      id: `${lessonId}-authored-en-q9`,
      type: "multiple-choice",
      prompt: `What should accompany the conclusion of Chapter ${chapterNumber}, lesson ${lessonNumber}?`,
      options: ["Its assumptions, uncertainty, missing evidence, and remaining limits", "Only a single expected price", "A promise that the control cannot fail", "A personalized investment command"],
      answer: "Its assumptions, uncertainty, missing evidence, and remaining limits",
      explanation: "A complete conclusion shows the evidence boundary and avoids overstating the model or control.",
    },
    {
      id: `${lessonId}-authored-en-q10`,
      type: "short-answer",
      prompt: "Write one example of an unknown input in a risk estimate.",
      answer: "actual fill",
      explanation: "Accept unknown instrument terms, fill price, multiplier, spread, slippage, margin rule, or data coverage.",
    },
  ];
}

export const authoredTradingRiskCompletionLessons: AuthoredRiskLesson[] =
  chapterThemes.flatMap((chapterTheme, chapterIndex) =>
    lessonTypes.flatMap((lessonTheme, lessonIndex) => {
      const chapterNumber = chapterIndex + 1;
      const lessonNumber = lessonIndex + 1;
      if (chapterNumber === 1 && lessonNumber <= 2) return [];

      const lessonId = `trading-risk-and-position-sizing-chapter-${chapterNumber}-lesson-${lessonNumber}`;
      return [{
        courseId,
        lessonId,
        language: "en" as const,
        pages: [
          makePage(lessonId, chapterNumber, lessonNumber, chapterTheme, lessonTheme, 0),
          makePage(lessonId, chapterNumber, lessonNumber, chapterTheme, lessonTheme, 1),
          makePage(lessonId, chapterNumber, lessonNumber, chapterTheme, lessonTheme, 2),
          makePage(lessonId, chapterNumber, lessonNumber, chapterTheme, lessonTheme, 3),
          makePage(lessonId, chapterNumber, lessonNumber, chapterTheme, lessonTheme, 4),
        ],
        questions: makeQuestions(lessonId, chapterNumber, lessonNumber, chapterTheme, lessonTheme),
      }];
    }),
  );
