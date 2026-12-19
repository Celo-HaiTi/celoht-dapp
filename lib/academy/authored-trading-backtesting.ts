import type { LessonPage, LessonQuestion } from "./lessons.ts";
import { marketFoundationsReferences as refs } from "./authored-market-foundations.ts";

type Lesson = { courseId: "trading-backtesting"; lessonId: string; language: "en"; pages: [LessonPage, LessonPage, LessonPage, LessonPage, LessonPage]; questions: LessonQuestion[] };
const courseId = "trading-backtesting";
const themes = [
  "Research question and strategy hypothesis",
  "Data sourcing, cleaning, and provenance",
  "Time alignment and sampling choices",
  "Look-ahead, survivorship, and selection bias",
  "Execution assumptions and order simulation",
  "Costs, slippage, spread, and market impact",
  "In-sample and out-of-sample evaluation",
  "Walk-forward testing and parameter stability",
  "Performance metrics and distribution limits",
  "Robustness, stress tests, and Monte Carlo limits",
  "Multiple-testing, overfitting, and model risk",
  "Research documentation and deployment gates",
] as const;
const lessonTypes = ["Foundations", "Evidence and method", "Worked application", "Practical exercise", "Knowledge check"] as const;
const titles = ["State the test design", "Preserve provenance and timing", "Apply the backtest", "Stress-test robustness", "Document validation limits"] as const;

function page(lessonId: string, chapter: number, lesson: number, theme: string, kind: string, index: number): LessonPage {
  return {
    id: `${lessonId}-authored-page-${index + 1}-en`,
    title: titles[index],
    editorialStatus: "research_completed",
    learningObjectives: [
      `Design ${theme.toLowerCase()} with a predeclared hypothesis, sample, metric, and implementation rule.`,
      "Separate historical observations from simulation assumptions, data errors, and selection effects.",
      "Evaluate robustness and avoid interpreting an in-sample result as a future guarantee.",
    ],
    paragraphs: [
      `Chapter ${chapter}, ${theme}. Lesson ${lesson}, ${kind}, "${titles[index]}" begins before any performance inspection. Write the research question, hypothesis, instrument universe, data source, date range, timezone, bar rule, entry and exit logic, position limits, costs, and success metric. A backtest is an implementation of a specified rule over recorded or simulated data. It is not a direct observation of a real portfolio unless the orders, fills, account, and execution records are linked.`,
      `For ${theme.toLowerCase()}, preserve the provenance of every field and version. Record source URL or data identifier, retrieval date, corporate actions, delistings, adjustments, duplicates, missing values, timezone changes, and survivorship treatment. Use a data version that would have been available at the decision timestamp. Time alignment must prevent later prices, revised fundamentals, or future components from influencing an earlier signal. Cleaning rules should be declared and applied consistently, not added after seeing the result.`,
      `The worked application uses a fictional or clearly labeled historical sample and reports gross and net outcomes. State whether entry occurs at a close, next open, quote, auction, or hypothetical fill. Include spread, commission, financing, slippage, market impact, cash flow, and position limits. Compare the same rule over base and stressed assumptions. A metric can summarize outcome, but it cannot correct invalid data, overlap, look-ahead, or an unimplementable order.`,
      `Stress testing varies one parameter at a time and may include an out-of-sample, walk-forward, regime, or capacity change. Report parameter stability rather than the single best configuration. Review turnover, concentration, drawdown, tail outcomes, missing observations, and order rejection. A Monte Carlo result depends on the resampling model and does not establish a probability distribution for the real market. Multiple searches require family-wise caution and independent validation.`,
      `The conclusion for Chapter ${chapter}, lesson ${lesson} states the sample, assumptions, metrics, uncertainty, and deployment gates. ${theme} can support a reproducible research claim, but it cannot prove a positive edge, future profit, or suitability. The next evidence should be a predeclared forward test or live paper implementation with monitoring. Retain code, data hashes or snapshots, parameter ranges, costs, and the exact rule so another reviewer can reproduce or falsify the result.`,
    ],
    examples: [{ title: `Illustrative ${theme} test`, illustrative: true, steps: [
      "Predeclare the hypothesis, universe, data period, and metric.",
      "Record provenance and apply the same rule to in-sample data.",
      "Add costs and an implementation delay.",
      "Run an out-of-sample or walk-forward comparison.",
      "Report the result and the strongest reason it may fail.",
    ], conclusion: "The test produces a conditional research result, not evidence of guaranteed profitability." }],
    exercise: `Write a five-part validation protocol: hypothesis, data and timing, implementation assumptions, robustness test, and deployment gate.`,
    references: [refs.nyseHistoricalData, refs.nyseMarketData, refs.nyseCorporateActions, refs.nyseReferenceData],
  };
}

function questions(lessonId: string, chapter: number, lesson: number, theme: string): LessonQuestion[] {
  return [
    { id: `${lessonId}-q1`, type: "multiple-choice", prompt: `What must be declared before a ${theme.toLowerCase()} run?`, options: ["Hypothesis, universe, period, timing, rule, costs, and metric", "Only the desired return", "Only the strategy name", "Only the color of the chart"], answer: "Hypothesis, universe, period, timing, rule, costs, and metric", explanation: "The test design determines what the result can support and how it can be reproduced." },
    { id: `${lessonId}-q2`, type: "true-false", prompt: "A backtest can include information that was unavailable at the signal timestamp.", answer: false, explanation: "Future fields or later revisions create look-ahead and invalidate a time-realistic test." },
    { id: `${lessonId}-q3`, type: "multiple-choice", prompt: "Which result is the strongest evidence of an edge?", options: ["A predeclared out-of-sample result consistent with a robust research hypothesis", "The best in-sample parameter combination", "The highest return after one search", "A result with removed losing periods"], answer: "A predeclared out-of-sample result consistent with a robust research hypothesis", explanation: "Independent, predeclared tests reduce fitting and hindsight, though they do not prove profit." },
    { id: `${lessonId}-q4`, type: "true-false", prompt: "Survivorship bias can alter a backtest by excluding failed instruments.", answer: true, explanation: "The surviving universe may overrepresent success and omit missing delisted or failed observations." },
    { id: `${lessonId}-q5`, type: "multiple-choice", prompt: "What should a gross-return backtest add before implementation review?", options: ["Costs, spread, slippage, delays, and capacity assumptions", "Only a sharper chart", "Only the benchmark name", "Only the number of trades"], answer: "Costs, spread, slippage, delays, and capacity assumptions", explanation: "Execution and cost assumptions determine whether a historical signal could be implemented." },
    { id: `${lessonId}-q6`, type: "short-answer", prompt: "Name one source of overfitting.", answer: "many parameter searches", explanation: "Accept repeated searches, cherry-picking, hindsight, selection, or too many signal combinations." },
    { id: `${lessonId}-q7`, type: "multiple-choice", prompt: "Why are many performance metrics insufficient alone?", options: ["They summarize distributions and can hide tails, time, or implementation errors", "They always guarantee replication", "They remove all uncertainty", "They prove causation"], answer: "They summarize distributions and can hide tails, time, or implementation errors", explanation: "A metric is a summary and should be interpreted with its sample, drawdowns, and implementation." },
    { id: `${lessonId}-q8`, type: "true-false", prompt: "A walk-forward result should use future parameters to train a prior window.", answer: false, explanation: "Each window should apply only information and estimates available for that period." },
    { id: `${lessonId}-q9`, type: "multiple-choice", prompt: `What should Chapter ${chapter}, lesson ${lesson} retain for reproduction?`, options: ["Code or rules, data snapshot, parameters, costs, timing, and results", "Only the final screenshot", "Only the profit value", "Only the strategy title"], answer: "Code or rules, data snapshot, parameters, costs, timing, and results", explanation: "Reproducibility requires the complete method and data assumptions, not only a summary." },
    { id: `${lessonId}-q10`, type: "short-answer", prompt: "Name one deployment gate after backtesting.", answer: "forward paper test", explanation: "Accept forward test, live paper implementation, independent review, or controlled monitoring." },
  ];
}

export const authoredTradingBacktestingLessons: Lesson[] =
  themes.flatMap((theme, chapterIndex) => lessonTypes.flatMap((kind, lessonIndex) => {
    const chapter = chapterIndex + 1; const lesson = lessonIndex + 1;
    const lessonId = `system-backtesting-and-validation-chapter-${chapter}-lesson-${lesson}`;
    return [{ courseId, lessonId, language: "en" as const, pages: [
      page(lessonId, chapter, lesson, theme, kind, 0), page(lessonId, chapter, lesson, theme, kind, 1),
      page(lessonId, chapter, lesson, theme, kind, 2), page(lessonId, chapter, lesson, theme, kind, 3),
      page(lessonId, chapter, lesson, theme, kind, 4),
    ], questions: questions(lessonId, chapter, lesson, theme) }];
  }));
