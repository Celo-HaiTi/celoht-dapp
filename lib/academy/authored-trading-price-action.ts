import type { LessonPage, LessonQuestion } from "./lessons.ts";
import { marketFoundationsReferences as marketReferences } from "./authored-market-foundations.ts";

type AuthoredPriceActionLesson = {
  courseId: "trading-price-action";
  lessonId: string;
  language: "en";
  pages: [LessonPage, LessonPage, LessonPage, LessonPage, LessonPage];
  questions: LessonQuestion[];
};

const courseId = "trading-price-action";
const chapterThemes = [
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
] as const;

const lessonTypes = ["Foundations", "Evidence and method", "Worked application", "Practical exercise", "Knowledge check"] as const;
const pageTitles = [
  "Define the observable event",
  "Separate observation from interpretation",
  "Apply a worked example",
  "Stress-test the rule",
  "Document conclusions and limits",
] as const;

function makePage(lessonId: string, chapter: number, lesson: number, theme: string, lessonType: string, pageIndex: number): LessonPage {
  const title = pageTitles[pageIndex];
  return {
    id: `${lessonId}-authored-page-${pageIndex + 1}-en`,
    title,
    editorialStatus: "research_completed",
    learningObjectives: [
      `Define ${theme.toLowerCase()} with reproducible data and time boundaries.`,
      "Separate a directly observed candle or sequence from an inferred cause or forecast.",
      "Test the result against missing data, costs, selection bias, and invalidation.",
    ],
    paragraphs: [
      `Chapter ${chapter}, ${theme}. Lesson ${lesson}, ${lessonType}, begins with "${title}" and a precise event definition. State the instrument, venue or market, timezone, session, aggregation interval, source, and candle fields used. An open, high, low, close, tick count, or volume observation must not be inferred from a chart image when the underlying values are unavailable. A candle describes a chosen aggregation period; it does not by itself reveal every trade, the participant's motive, or the next market movement.`,
      `For ${theme.toLowerCase()}, distinguish what is present in the data from what the learner adds as interpretation. A local low is an observed minimum under the recorded price series. A "reversal" is a classification requiring a rule for entry, confirmation, and the sampled period. A chart location near a prior level may be described accurately as proximity, while support or resistance is a hypothesis that needs historical and out-of-sample evidence. Label the data window and avoid replacing a missing observation with a visually plausible estimate.`,
      `The worked application should set one predeclared rule and one fixed sample. For ${lessonType.toLowerCase()} in Chapter ${chapter}, record the lookback, pattern conditions, confirmation rule, timestamp convention, missing-bar treatment, and invalidation condition. Classify the historical observations before inspecting every outcome so later chart reading does not silently change the rule. If a pattern appears in only part of the sample, report that sample boundary instead of describing the pattern as typical or universal.`,
      `Stress testing for "${title.toLowerCase()}" changes one implementation choice at a time. Compare a different interval, timezone, session filter, threshold, or missing-data rule. Check whether the result depends on hindsight labels or one unusually large bar. Separate gross behavior from commissions, spread, slippage, financing, taxes, and market-impact assumptions. A rule that is sensitive to a small change remains a candidate hypothesis, not a verified edge or a suitable plan for an unspecified person.`,
      `The conclusion for Chapter ${chapter}, lesson ${lesson} should describe the sample, assumptions, unknowns, and invalidation evidence. It may state that a rule classified a set of fictional bars in one way, but it should not claim that the market will repeat the pattern or that a pattern guarantees profit. Any discussion of execution belongs after the evidence: a historical signal is not evidence of a fill, and a hypothetical signal is not evidence of a real transaction. ${lessonType} should end with what would falsify or weaken the claim.`,
    ],
    examples: [{
      title: `Illustrative ${theme}`,
      illustrative: true,
      steps: [
        "Create a fictional OHLC series and state interval, timezone, and venue coverage.",
        `Write a predeclared rule for ${theme.toLowerCase()} and apply it only inside the stated sample.`,
        "Record observed matches, alternate outcomes, missing bars, and invalidation events.",
        "Change one parameter and compare the classification.",
        "Write a conclusion limited to the fictional observations.",
      ],
      conclusion: "The review demonstrates pattern recognition without promising repetition or assigning a personalized recommendation.",
    }],
    exercise: `Create a five-part price-action note: observation, definition, classification rule, sensitivity check, and limitations. Use fictional OHLC data and avoid claims of future price certainty.`,
    references: [marketReferences.nyseHistoricalData, marketReferences.nyseReferenceData, marketReferences.finraFrequentIntradayTrading],
  };
}

function makeQuestions(lessonId: string, chapter: number, lesson: number, theme: string): LessonQuestion[] {
  return [
    { id: `${lessonId}-q1`, type: "multiple-choice", prompt: `Which item is required before analyzing ${theme.toLowerCase()}?`, options: ["Instrument, interval, source, timezone, session, and aggregation rule", "Only a recent headline", "Only a candle color", "Only a desired profit"], answer: "Instrument, interval, source, timezone, session, and aggregation rule", explanation: "The sample boundary determines what the candle or sequence can represent." },
    { id: `${lessonId}-q2`, type: "true-false", prompt: "A wick proves that every order at the extreme price was filled.", answer: false, explanation: "A wick reports a price range under the source's data and conventions; it does not establish all order activity or fills." },
    { id: `${lessonId}-q3`, type: "multiple-choice", prompt: "Which statement is safest for a historical pattern?", options: ["It classified observations in the stated sample under stated rules", "It will repeat tomorrow", "It proves hidden investor intent", "It guarantees a favorable trade"], answer: "It classified observations in the stated sample under stated rules", explanation: "A calibrated statement stays inside the observed sample and method." },
    { id: `${lessonId}-q4`, type: "true-false", prompt: "Changing the interval can change the apparent pattern.", answer: true, explanation: "Aggregation combines observations into different bars, so the resulting shape and labels can change." },
    { id: `${lessonId}-q5`, type: "multiple-choice", prompt: "What should be declared before inspecting a pattern result?", options: ["Rule, confirmation, invalidation, missing-data treatment, and sample", "Only the chart title", "Only the anticipated outcome", "Only the indicator color"], answer: "Rule, confirmation, invalidation, missing-data treatment, and sample", explanation: "Predeclared conditions make the result reproducible and reduce hindsight changes." },
    { id: `${lessonId}-q6`, type: "short-answer", prompt: "Name one implementation cost that can affect a price-action rule.", answer: "spread", explanation: "Accept spread, commission, slippage, financing, tax, or market impact." },
    { id: `${lessonId}-q7`, type: "multiple-choice", prompt: "Why is a pattern in one chart not independent backtest evidence?", options: ["The observation and test may use the same selected sample", "Candles cannot include volume", "A chart always contains future data", "Only indicators can be tested"], answer: "The observation and test may use the same selected sample", explanation: "A rule discovered after viewing the outcome can be fitted to that sample and needs out-of-sample testing." },
    { id: `${lessonId}-q8`, type: "true-false", prompt: "Missing bars should be silently filled when a pattern rule requires complete data.", answer: false, explanation: "A missing-bar rule should be stated and may exclude the observation instead of inventing an OHLC value." },
    { id: `${lessonId}-q9`, type: "multiple-choice", prompt: `What should accompany conclusions about Chapter ${chapter}, lesson ${lesson}?`, options: ["Scope, assumptions, invalidation, costs, and remaining uncertainty", "A promise of profit", "A personalized allocation", "A claim that all market behavior is explained"], answer: "Scope, assumptions, invalidation, costs, and remaining uncertainty", explanation: "A complete conclusion records the evidence boundary and implementation limits." },
    { id: `${lessonId}-q10`, type: "short-answer", prompt: "Name one item that an OHLC candle does not prove by itself.", answer: "future direction", explanation: "Accept future direction, participant motive, guaranteed fill, or the full transaction history." },
  ];
}

export const authoredTradingPriceActionLessons: AuthoredPriceActionLesson[] =
  chapterThemes.flatMap((theme, chapterIndex) =>
    lessonTypes.flatMap((lessonType, lessonIndex) => {
      const chapter = chapterIndex + 1;
      const lesson = lessonIndex + 1;
      const lessonId = `candlestick-and-price-action-chapter-${chapter}-lesson-${lesson}`;
      return [{
        courseId,
        lessonId,
        language: "en" as const,
        pages: [
          makePage(lessonId, chapter, lesson, theme, lessonType, 0),
          makePage(lessonId, chapter, lesson, theme, lessonType, 1),
          makePage(lessonId, chapter, lesson, theme, lessonType, 2),
          makePage(lessonId, chapter, lesson, theme, lessonType, 3),
          makePage(lessonId, chapter, lesson, theme, lessonType, 4),
        ],
        questions: makeQuestions(lessonId, chapter, lesson, theme),
      }];
    }),
  );
