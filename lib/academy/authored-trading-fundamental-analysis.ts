import type { LessonPage, LessonQuestion } from "./lessons.ts";
import { marketFoundationsReferences as refs } from "./authored-market-foundations.ts";

type Lesson = { courseId: "trading-fundamental-analysis"; lessonId: string; language: "en"; pages: [LessonPage, LessonPage, LessonPage, LessonPage, LessonPage]; questions: LessonQuestion[] };
const courseId = "trading-fundamental-analysis";
const themes = [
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
] as const;
const lessonTypes = ["Foundations", "Evidence and method", "Worked application", "Practical exercise", "Knowledge check"] as const;
const titles = ["Set the analytical question", "Build the evidence chain", "Apply the analysis", "Stress-test the interpretation", "Document revisions and limits"] as const;

function page(lessonId: string, chapter: number, lesson: number, theme: string, kind: string, index: number): LessonPage {
  return {
    id: `${lessonId}-authored-page-${index + 1}-en`,
    title: titles[index],
    editorialStatus: "research_completed",
    learningObjectives: [
      `Explain ${theme.toLowerCase()} using a defined horizon, source, geography, and measure.`,
      "Separate recorded data, model estimates, market expectations, and causal interpretations.",
      "Compare base and alternative scenarios without turning them into forecasts or recommendations.",
    ],
    paragraphs: [
      `Chapter ${chapter}, ${theme}. Lesson ${lesson}, ${kind}, "${titles[index]}" begins with a measurable question rather than a market prediction. State the instrument or economy, country or region, time horizon, valuation date, base currency, source publication, and version of the information. An economic release is a dated observation under a revision process. A forecast, consensus estimate, accounting value, and market price answer different questions and should not be collapsed into one undifferentiated "fundamental signal."`,
      `For ${theme.toLowerCase()}, the evidence hierarchy should show what was observed and what was inferred. Official statistics, audited disclosures, market data, and contemporaneous expectations have different construction rules and update schedules. A revision changes the historic record or the interpreted trend, and a release date differs from the period it covers. A company explanation can be relevant but is not independent verification of a fact. Claims of causation require a model or study that can distinguish timing, shared factors, and alternative explanations.`,
      `The worked application uses explicit inputs and a reproducible calculation or scenario. Identify sample dates, seasonal adjustment, currency conversion, inflation treatment, earnings basis, denominator, valuation range, and any missing observation. For a fictional company or economy, label all assumptions and do not use invented audited figures or consensus values as fact. Compare at least one alternative scenario so the conclusion is not conditional on a single input remaining exact.`,
      `Stress testing changes one documented assumption and records whether the result remains stable. Vary growth, inflation, policy, discount rate, margin, earnings revision, exchange rate, or horizon. Check stale vintages, pre-announcement estimates, hindsight, and the market's prior expectations. A positive surprise is measured relative to a stated expectation; it is not automatically good news for every asset or sector. Cross-market effects can differ by balance sheet, duration, currency, mandate, and leverage.`,
      `The conclusion for Chapter ${chapter}, lesson ${lesson} should describe the supported observation, uncertainty range, revision status, evidence gaps, and scenarios. ${theme} can inform a structured comparison, but it does not establish a future return or suitability for an individual. Avoid describing an interpretation as "the market" when only one source or one participant subset was observed. State what new data would revise the conclusion and which data remain unavailable.`,
    ],
    examples: [{ title: `Illustrative ${theme} analysis`, illustrative: true, steps: [
      "Write one measurable question and define its horizon.",
      "Record contemporaneous source, period, units, and revision status.",
      "Calculate or compare a base and alternative scenario.",
      "Identify a shared driver or competing explanation.",
      "Write a conclusion that names unknowns and revision triggers.",
    ], conclusion: "The exercise separates evidence, estimation, and interpretation without converting a scenario into a forecast." }],
    exercise: `Create a five-part fundamental-analysis note: question, evidence, calculation or scenario, sensitivity, and revision triggers. Use fictional or clearly labeled public-example values.`,
    references: [refs.nyseHistoricalData, refs.nyseMarketData, refs.nyseReferenceData, refs.finraFrequentIntradayTrading],
  };
}

function questions(lessonId: string, chapter: number, lesson: number, theme: string): LessonQuestion[] {
  return [
    { id: `${lessonId}-q1`, type: "multiple-choice", prompt: `What should be fixed before analyzing ${theme.toLowerCase()}?`, options: ["Question, horizon, geography, currency, source, and data version", "Only a headline", "Only a ticker", "Only a desired forecast"], answer: "Question, horizon, geography, currency, source, and data version", explanation: "Fundamental claims depend on the economic, accounting, and time boundaries used." },
    { id: `${lessonId}-q2`, type: "true-false", prompt: "A consensus estimate is the same as an audited result.", answer: false, explanation: "Consensus is a set of expectations; an audited or official result is a reported observation under separate rules." },
    { id: `${lessonId}-q3`, type: "multiple-choice", prompt: "Which result should receive the widest uncertainty range?", options: ["A scenario with several unresolved assumptions", "A directly observed accounting total", "A fixed date and unit conversion", "A cited release already verified"], answer: "A scenario with several unresolved assumptions", explanation: "Uncertainty should reflect model dependencies rather than the form or confidence of the presentation." },
    { id: `${lessonId}-q4`, type: "true-false", prompt: "A market surprise is measured against a stated expectation baseline.", answer: true, explanation: "The surprise is the difference between the observation and the chosen baseline or expectation set." },
    { id: `${lessonId}-q5`, type: "multiple-choice", prompt: "What can a revision change?", options: ["The historical value, trend, or interpretation of a release", "Only the release's color", "Only the title", "Only future policy"], answer: "The historical value, trend, or interpretation of a release", explanation: "Official revisions can change the data used in subsequent trend and scenario analysis." },
    { id: `${lessonId}-q6`, type: "short-answer", prompt: "Name one source category that should be distinct from market consensus.", answer: "audited financial report", explanation: "Accept official statistics, audited report, primary disclosure, or verified market transaction data." },
    { id: `${lessonId}-q7`, type: "multiple-choice", prompt: "Why can a positive earnings surprise affect sectors differently?", options: ["Exposure, balance sheets, expectations, and transmission channels differ", "Every sector has identical exposure", "Surprises always benefit all assets", "No market participants use expectations"], answer: "Exposure, balance sheets, expectations, and transmission channels differ", explanation: "The same news can have different effects because sectors and firms have different sensitivities." },
    { id: `${lessonId}-q8`, type: "true-false", prompt: "Hindsight knowledge should be included in a contemporaneous forecast test.", answer: false, explanation: "Hindsight can inflate evidence by using information that was unavailable when the decision was made." },
    { id: `${lessonId}-q9`, type: "multiple-choice", prompt: `What should Chapter ${chapter}, lesson ${lesson} conclude?`, options: ["The evidence-supported result, uncertainties, and revision triggers", "A certain future price", "A personalized trade", "A guaranteed economic outcome"], answer: "The evidence-supported result, uncertainties, and revision triggers", explanation: "A complete conclusion shows support, uncertainty, and the evidence that could change the claim." },
    { id: `${lessonId}-q10`, type: "short-answer", prompt: "Name one input that can change a valuation scenario.", answer: "discount rate", explanation: "Accept discount rate, cash flow, margin, growth, terminal value, or currency." },
  ];
}

export const authoredTradingFundamentalAnalysisLessons: Lesson[] =
  themes.flatMap((theme, chapterIndex) => lessonTypes.flatMap((kind, lessonIndex) => {
    const chapter = chapterIndex + 1; const lesson = lessonIndex + 1;
    const lessonId = `fundamental-market-analysis-chapter-${chapter}-lesson-${lesson}`;
    return [{ courseId, lessonId, language: "en" as const, pages: [
      page(lessonId, chapter, lesson, theme, kind, 0), page(lessonId, chapter, lesson, theme, kind, 1),
      page(lessonId, chapter, lesson, theme, kind, 2), page(lessonId, chapter, lesson, theme, kind, 3),
      page(lessonId, chapter, lesson, theme, kind, 4),
    ], questions: questions(lessonId, chapter, lesson, theme) }];
  }));
