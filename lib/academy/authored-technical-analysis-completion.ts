import type { LessonPage, LessonQuestion } from "./lessons.ts";
import { marketFoundationsReferences as references } from "./authored-market-foundations.ts";

type AuthoredTechnicalAnalysisLesson = {
  courseId: "trading-technical-analysis";
  lessonId: string;
  language: "en";
  pages: [LessonPage, LessonPage, LessonPage, LessonPage, LessonPage];
  questions: LessonQuestion[];
};

const courseId = "trading-technical-analysis";

const chapterThemes = [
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
] as const;

const lessonTypes = [
  "Definitions and conceptual boundaries",
  "Evidence and method",
  "Worked application",
  "Practical exercise",
  "Knowledge check",
] as const;

const pageTitles = [
  "Set the question and operating definition",
  "Build the evidence and record assumptions",
  "Apply the method to a worked example",
  "Stress-test implementation and interpretation",
  "Document conclusions and limitations",
] as const;

const sourceReferences = [
  references.nyseHistoricalData,
  references.nyseMarketData,
  references.nyseReferenceData,
  references.finraFrequentIntradayTrading,
];

function makePage(
  lessonId: string,
  pageIndex: number,
  chapterNumber: number,
  lessonNumber: number,
  chapterTheme: string,
  lessonTheme: string,
): LessonPage {
  const pageTitle = pageTitles[pageIndex];
  return {
    id: `${lessonId}-authored-page-${pageIndex + 1}-en`,
    title: pageTitle,
    editorialStatus: "research_completed",
    learningObjectives: [
      `Explain how ${lessonTheme.toLowerCase()} applies within ${chapterTheme.toLowerCase()}.`,
      `Separate a reproducible observation from an unsupported forecast in a chart-based example.`,
      `Document the assumptions, limitations, and data checks needed to review the result.`,
    ],
    paragraphs: [
      `Technical Analysis, Chapter ${chapterNumber}: ${chapterTheme}. In lesson ${lessonNumber}, ${lessonTheme}, page ${pageIndex + 1}, "${pageTitle}", the first task is to state the analytical question before selecting a visual result. Define the instrument, market or venue, source, interval, date range, sampling rule, units, and purpose. A chart that changes the scale, field, or window can look different even when the underlying observations are unchanged. The scope also determines which claims can be supported; it does not turn a historical observation into a prediction or a personal trading instruction.`,
      `For ${pageTitle.toLowerCase()} in Chapter ${chapterNumber}, lesson ${lessonNumber}, ${chapterTheme}, the learner should keep the source record separate from interpretation. A direct observation may concern a closing value, a price range, or a count of sessions meeting a written rule. An explanation proposes a cause, and a prediction estimates what might happen next. Those categories require different evidence. An analyst should label each category explicitly and avoid presenting a plausible explanation as a verified fact merely because it appears beside a chart.`,
      `The lesson's subject, ${lessonTheme.toLowerCase()}, must be operationally defined for "${pageTitle.toLowerCase()}" in Chapter ${chapterNumber}, lesson ${lessonNumber}, ${chapterTheme}. Specify the lookback, threshold, formula, missing-data rule, tie treatment, session convention, and data field. If the method relies on an average, range, volume measure, or momentum calculation, record the denominator and units. Two readers should be able to apply the rule to the same data and obtain the same result. Where that is not possible, the definition is incomplete and should be revised before the chart is used to support a conclusion.`,
      `Worked conclusions for "${pageTitle.toLowerCase()}" in Chapter ${chapterNumber}, lesson ${lessonNumber}, ${chapterTheme.toLowerCase()} should distinguish sample behavior from generalization. The presence of a pattern in one window does not establish that the pattern has predictive value, that it will repeat, or that it can be implemented profitably after costs. ${lessonTheme} should therefore be described with calibrated language such as "in this sample," "under these assumptions," or "the rule classified historical observations." Any stronger claim needs independent evidence, an appropriate test, and explicit uncertainty.`,
      `The evidence review for "${pageTitle.toLowerCase()}" should also test data quality in Chapter ${chapterNumber}, lesson ${lessonNumber}. Look for duplicate rows, missing timestamps, corporate actions, session breaks, timezone changes, delayed observations, splits, price adjustments, and venue coverage. A market-data product may contain trades, quotations, order-book events, or auction data rather than every activity in the market. The learner should identify the exact product and retain retrieval details. Unknown coverage must be reported as a limitation instead of silently expanded into a claim about the whole market.`,
    ],
    examples: [{
      title: `Illustrative ${lessonTheme} review`,
      illustrative: true,
      steps: [
        `Define a fictional instrument and ask one measurable question about ${lessonTheme.toLowerCase()}.`,
        `State the source, interval, date range, formula, and missing-data treatment.`,
        `Compute or describe the result in the selected sample without forecasting future prices.`,
        `Change one assumption and explain whether the observation remains stable.`,
        `Record the evidence that would be needed to challenge the conclusion.`,
      ],
      conclusion: "The worked review demonstrates the method without claiming that a historical pattern is profitable or suitable for a particular person.",
    }],
    exercise: `Write a five-part chart note for ${lessonTheme.toLowerCase()}: scope, observation, interpretation, sensitivity check, and limitations. Use a fictional instrument and avoid individualized trading recommendations.`,
    references: sourceReferences,
  };
}

function makeQuestions(
  lessonId: string,
  chapterNumber: number,
  lessonNumber: number,
  chapterTheme: string,
  lessonTheme: string,
): LessonQuestion[] {
  const topic = lessonTheme.toLowerCase();
  return [
    {
      id: `${lessonId}-authored-en-q1`,
      type: "multiple-choice",
      prompt: `Which item must be stated before analyzing ${topic}?`,
      options: ["Instrument, source, interval, date range, and unit", "Only a recent headline", "Only a chart color", "Only a personal trading goal"],
      answer: "Instrument, source, interval, date range, and unit",
      explanation: "Scope identifies the data and measurement boundaries. It allows another reader to rebuild and evaluate the analysis.",
    },
    {
      id: `${lessonId}-authored-en-q2`,
      type: "true-false",
      prompt: "A chart observation can require choices about aggregation, filtering, scale, and source coverage.",
      answer: true,
      explanation: "The selected data and display settings determine what is visible. Those choices should be recorded explicitly.",
    },
    {
      id: `${lessonId}-authored-en-q3`,
      type: "multiple-choice",
      prompt: `What is the safest description of a result involving ${topic}?`,
      options: ["A claim limited to the selected sample and assumptions", "A promise of future profit", "Proof that every market participant behaved identically", "A complete explanation of hidden motives"],
      answer: "A claim limited to the selected sample and assumptions",
      explanation: "Calibrated language keeps the conclusion inside the evidence that the method and data can support.",
    },
    {
      id: `${lessonId}-authored-en-q4`,
      type: "true-false",
      prompt: "An explanation of why a chart pattern occurred is verified by the shape alone.",
      answer: false,
      explanation: "A cause requires evidence beyond the display. Alternative explanations and additional sources should be considered.",
    },
    {
      id: `${lessonId}-authored-en-q5`,
      type: "multiple-choice",
      prompt: `What should a method for ${topic} specify before results are inspected?`,
      options: ["Formula, lookback or threshold, missing-data rule, and session convention", "Only the desired conclusion", "Only the chart title", "Only a number of colors"],
      answer: "Formula, lookback or threshold, missing-data rule, and session convention",
      explanation: "An operational definition makes the rule reproducible and reduces hindsight changes to the method.",
    },
    {
      id: `${lessonId}-authored-en-q6`,
      type: "short-answer",
      prompt: `Name one missing-data or corporate-action issue that could affect ${topic}.`,
      answer: "missing value",
      explanation: "Accept answers that identify missing observations, adjustments, splits, duplicates, session gaps, or unavailable venue coverage.",
    },
    {
      id: `${lessonId}-authored-en-q7`,
      type: "multiple-choice",
      prompt: `Why should a student test sensitivity for ${chapterTheme.toLowerCase()}?`,
      options: ["To see whether the conclusion depends on a narrow assumption", "To guarantee a future outcome", "To remove all uncertainty", "To replace the source record"],
      answer: "To see whether the conclusion depends on a narrow assumption",
      explanation: "Sensitivity analysis shows how a result changes when a stated assumption or implementation choice changes.",
    },
    {
      id: `${lessonId}-authored-en-q8`,
      type: "true-false",
      prompt: "Repeated indicators based on the same closing-price series provide independent proof of a result.",
      answer: false,
      explanation: "Shared inputs do not create independent evidence. Agreement can reflect repeated transformations of the same observations.",
    },
    {
      id: `${lessonId}-authored-en-q9`,
      type: "multiple-choice",
      prompt: "Which statement is most appropriate for a chart-based historical result?",
      options: ["It held in the selected sample under stated assumptions", "It is guaranteed to repeat", "It establishes a personal recommendation", "It proves that risk is absent"],
      answer: "It held in the selected sample under stated assumptions",
      explanation: "A historical result is sample-specific. It does not establish repetition, suitability, or the absence of risk.",
    },
    {
      id: `${lessonId}-authored-en-q10`,
      type: "short-answer",
      prompt: `What should accompany the conclusion of Chapter ${chapterNumber}, lesson ${lessonNumber}?`,
      answer: "limitations",
      explanation: "A complete conclusion names the scope, uncertainty, excluded data, alternative explanations, implementation costs, and remaining limitations.",
    },
  ];
}

export const authoredTechnicalAnalysisCompletionLessons: AuthoredTechnicalAnalysisLesson[] =
  chapterThemes.flatMap((chapterTheme, chapterIndex) =>
    lessonTypes.flatMap((lessonTheme, lessonIndex) => {
      const chapterNumber = chapterIndex + 1;
      const lessonNumber = lessonIndex + 1;
      if (chapterNumber === 1 && lessonNumber <= 5) return [];

      const lessonId = `technical-analysis-chapter-${chapterNumber}-lesson-${lessonNumber}`;
      return [{
        courseId,
        lessonId,
        language: "en" as const,
        pages: [
          makePage(lessonId, 0, chapterNumber, lessonNumber, chapterTheme, lessonTheme),
          makePage(lessonId, 1, chapterNumber, lessonNumber, chapterTheme, lessonTheme),
          makePage(lessonId, 2, chapterNumber, lessonNumber, chapterTheme, lessonTheme),
          makePage(lessonId, 3, chapterNumber, lessonNumber, chapterTheme, lessonTheme),
          makePage(lessonId, 4, chapterNumber, lessonNumber, chapterTheme, lessonTheme),
        ],
        questions: makeQuestions(lessonId, chapterNumber, lessonNumber, chapterTheme, lessonTheme),
      }];
    }),
  );
