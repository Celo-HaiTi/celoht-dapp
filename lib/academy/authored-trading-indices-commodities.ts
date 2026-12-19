import type { LessonPage, LessonQuestion } from "./lessons.ts";
import { marketFoundationsReferences as refs } from "./authored-market-foundations.ts";

type Lesson = { courseId: "trading-indices-commodities"; lessonId: string; language: "en"; pages: [LessonPage, LessonPage, LessonPage, LessonPage, LessonPage]; questions: LessonQuestion[] };

const courseId = "trading-indices-commodities";
const themes = [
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
] as const;
const lessonTypes = ["Foundations", "Evidence and method", "Worked application", "Practical exercise", "Knowledge check"] as const;
const titles = ["Define the market question", "Record the evidence", "Apply a worked example", "Stress-test assumptions", "Document the conclusion"] as const;

function page(lessonId: string, chapter: number, lesson: number, theme: string, kind: string, index: number): LessonPage {
  return {
    id: `${lessonId}-authored-page-${index + 1}-en`,
    title: titles[index],
    editorialStatus: "research_completed",
    learningObjectives: [
      `Explain ${theme.toLowerCase()} with explicit units, dates, venues, and contract terms.`,
      "Separate index or commodity observations from calculated proxies and forecasts.",
      "Test the result for weighting, seasonality, delivery, liquidity, and data-coverage limits.",
    ],
    paragraphs: [
      `Chapter ${chapter}, ${theme}. In lesson ${lesson}, ${kind}, "${titles[index]}" begins by defining the market question, instrument, benchmark, data source, timezone, period, and geographic or physical scope. An equity index represents a rules-based basket; the constituent weights do not necessarily describe investability or the value of every listed company in the same way. A commodity may refer to a physical market, a front-month contract, an exchange benchmark, or a managed-product proxy. The exact object must be named before a level, percentage, or spread is interpreted.`,
      `For ${theme.toLowerCase()}, observations, calculations, and interpretations need separate labels. A constituent price or futures settlement is a source observation under a stated convention. An index return is a calculated result with a weighting and rebalance rule. A seasonal tendency is a historical summary that does not establish causation or repetition. A basis, curve, or cross-market relationship is a snapshot that can change when expiry, inventory, financing, transport, or liquidity changes.`,
      `The worked application should use fictional values and show each input. State whether an index is price or total return, how constituents are weighted, whether dividends or corporate actions are included, and whether currency exposure is hedged. For commodity work, identify quality, grade, location, units, storage, delivery, contract month, tick size, and margin or exchange rule. Use the same units throughout. A percentage movement in the front month is not automatically the result for a later contract or the physical commodity.`,
      `Stress testing changes one implementation term and compares the conclusion. Test rebalance timing, missing constituents, a different contract month, season, inventory measure, currency, or benchmark. Check whether the result depends on a thin market, stale data, a proxy, or an unavailable physical delivery market. A stop, hedge, or limit is not a universal guarantee; futures can gap, price, settle, or roll differently from a spot or cash proxy.`,
      `The final record states the sample, assumptions, unknowns, sensitivity checks, and execution or contract limits. ${theme} may support a historical or hypothetical comparison, but it does not establish a forecast, a guaranteed return, or a suitable position. The learner should separate index and commodity market structure from the firm's or investor's personal risk tolerance and from real-world availability of the instrument.`,
    ],
    examples: [{ title: `Illustrative ${theme} review`, illustrative: true, steps: [
      "State the index or commodity benchmark, contract, source, period, and units.",
      "List each weighting, conversion, inventory, or contract assumption.",
      "Calculate or compare the fictional result.",
      "Change one term and record whether the conclusion remains stable.",
      "Name evidence needed for a real-world interpretation.",
    ], conclusion: "The review demonstrates the method without claiming that a benchmark or historical spread will repeat." }],
    exercise: `Write a five-part market note for ${theme.toLowerCase()}: scope, observation, calculation or proxy, sensitivity, and limitations. Use fictional values and disclose missing terms.`,
    references: [refs.nyseHistoricalData, refs.nyseReferenceData, refs.nyseCorporateActions, refs.nyseTradingInfo],
  };
}

function questions(lessonId: string, chapter: number, lesson: number, theme: string): LessonQuestion[] {
  return [
    { id: `${lessonId}-q1`, type: "multiple-choice", prompt: `What must be identified before analyzing ${theme.toLowerCase()}?`, options: ["Instrument, benchmark, units, source, date, and contract or index rules", "Only a recent headline", "Only a chart", "Only a desired return"], answer: "Instrument, benchmark, units, source, date, and contract or index rules", explanation: "The sample boundary and product terms determine what a market value or return represents." },
    { id: `${lessonId}-q2`, type: "true-false", prompt: "An index level is always a direct investable security price.", answer: false, explanation: "An index is a rules-based calculation that may differ from investable products and can exclude costs." },
    { id: `${lessonId}-q3`, type: "multiple-choice", prompt: "Which statement is safest for a commodity futures observation?", options: ["It describes the stated contract and period under its source conventions", "It guarantees physical delivery", "It proves every market participant traded", "It establishes a universal seasonal trend"], answer: "It describes the stated contract and period under its source conventions", explanation: "A futures result is contract-specific and must retain date, month, venue, and source boundaries." },
    { id: `${lessonId}-q4`, type: "true-false", prompt: "A front-month return can differ from a later contract return.", answer: true, explanation: "Contract terms, liquidity, carry, curve shape, and expiry can create differences across maturities." },
    { id: `${lessonId}-q5`, type: "multiple-choice", prompt: "What should a proxy comparison disclose?", options: ["Which exposure, terms, dates, currency, and coverage are shared or omitted", "Only the proxy name", "Only the desired conclusion", "Only the latest level"], answer: "Which exposure, terms, dates, currency, and coverage are shared or omitted", explanation: "A proxy is a substitute with a specific mismatch; the mismatch should be visible." },
    { id: `${lessonId}-q6`, type: "short-answer", prompt: "Name one commodity data issue that can affect a comparison.", answer: "inventory", explanation: "Accept inventory, grade, location, storage, delivery, stale data, or missing adjustments." },
    { id: `${lessonId}-q7`, type: "multiple-choice", prompt: "Why test index weighting sensitivity?", options: ["Because concentration and constituent rules can change the result", "Because all indexes use the same method", "Because weighting never changes", "Because constituents are always equal"], answer: "Because concentration and constituent rules can change the result", explanation: "Price, market-capitalization, equal-weight, and fundamental weighting can produce different exposures." },
    { id: `${lessonId}-q8`, type: "true-false", prompt: "Seasonality alone proves a future commodity movement.", answer: false, explanation: "A seasonal pattern is a historical observation that still requires evidence of stability and can fail." },
    { id: `${lessonId}-q9`, type: "multiple-choice", prompt: `What should accompany Chapter ${chapter}, lesson ${lesson}?`, options: ["Product terms, benchmark scope, data limitations, and sensitivity", "A guaranteed performance claim", "A personalized allocation", "A certainty about expiry"], answer: "Product terms, benchmark scope, data limitations, and sensitivity", explanation: "The conclusion should remain within the available instrument and evidence boundaries." },
    { id: `${lessonId}-q10`, type: "short-answer", prompt: "Name one futures term that may change a roll or settlement result.", answer: "contract month", explanation: "Accept month, tick, margin, delivery, basis, liquidity, or exchange rule." },
  ];
}

export const authoredTradingIndicesCommoditiesLessons: Lesson[] =
  themes.flatMap((theme, chapterIndex) => lessonTypes.flatMap((kind, lessonIndex) => {
    const chapter = chapterIndex + 1;
    const lesson = lessonIndex + 1;
    const lessonId = `indices-and-commodities-chapter-${chapter}-lesson-${lesson}`;
    return [{ courseId, lessonId, language: "en" as const, pages: [
      page(lessonId, chapter, lesson, theme, kind, 0), page(lessonId, chapter, lesson, theme, kind, 1),
      page(lessonId, chapter, lesson, theme, kind, 2), page(lessonId, chapter, lesson, theme, kind, 3),
      page(lessonId, chapter, lesson, theme, kind, 4),
    ], questions: questions(lessonId, chapter, lesson, theme) }];
  }));
