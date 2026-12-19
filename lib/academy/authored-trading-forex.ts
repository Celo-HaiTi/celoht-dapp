import type { LessonPage, LessonQuestion } from "./lessons.ts";
import { marketFoundationsReferences as marketReferences } from "./authored-market-foundations.ts";

type AuthoredForexLesson = {
  courseId: "trading-forex";
  lessonId: string;
  language: "en";
  pages: [LessonPage, LessonPage, LessonPage, LessonPage, LessonPage];
  questions: LessonQuestion[];
};

const courseId = "trading-forex";
const chapterThemes = [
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
] as const;

const lessonTypes = ["Foundations", "Market mechanics", "Worked application", "Practical exercise", "Knowledge check"] as const;
const pageTitles = ["Define the FX question", "Build the evidence and terms", "Apply a worked calculation", "Test execution and stress cases", "Document conclusions and limits"] as const;

const bisReference = {
  id: "bis-fx-market-overview",
  title: "Foreign Exchange Markets",
  publisher: "Bank for International Settlements",
  url: "https://www.bis.org/statistics/rpfx25_fx.htm",
  accessedAt: "2026-12-19",
};

const imfReference = {
  id: "imf-exchange-rates",
  title: "Exchange Rate Policies",
  publisher: "International Monetary Fund",
  url: "https://www.imf.org/en/Topics/Exchange-Rate-Policies",
  accessedAt: "2026-12-19",
};

function makePage(lessonId: string, chapter: number, lesson: number, theme: string, lessonType: string, pageIndex: number): LessonPage {
  const title = pageTitles[pageIndex];
  return {
    id: `${lessonId}-authored-page-${pageIndex + 1}-en`,
    title,
    editorialStatus: "research_completed",
    learningObjectives: [
      `Explain ${theme.toLowerCase()} using explicit currencies, units, timestamps, and venue terms.`,
      "Separate a quoted rate or account calculation from an executed, settled, or guaranteed result.",
      "Identify counterparty, leverage, liquidity, rollover, and jurisdictional limitations.",
    ],
    paragraphs: [
      `Chapter ${chapter}, ${theme}. Lesson ${lesson}, ${lessonType}, begins with "${title}" by identifying the transaction, base and quote currencies, venue or dealer, trade timestamp, spot or derivative convention, account currency, quantity, and source. A currency pair is not a complete instrument unless the exchange convention and contract terms are recorded. In EUR/USD, EUR is typically the base currency and USD is the quote currency; the exact bid, ask, units, and timing still determine the calculation.`,
      `For ${theme.toLowerCase()}, classify observations separately from calculations and interpretations. A tradable quote is a time-bound bid or ask. A conversion at a mid price is a calculation unless a transaction actually occurred. A pip or point is a venue- and pair-specific unit, while lot size is a contractual quantity. Record the quote precision and ask which party agreed to which quantity and price. An exchange rate may change between the requested order, quote, execution, settlement, and account valuation.`,
      `The worked application for ${lessonType.toLowerCase()} should use a fictional account and a complete formula. State the conversion direction, pip value or contract multiplier, notional value, spread, rollover or financing rule, margin, and currency of any profit or loss. Check that the result uses consistent units; a price movement measured in quote-currency points is not automatically account-currency profit. Where a position crosses a session, holiday, or settlement boundary, name the convention and any unknown required to complete the calculation.`,
      `Stress testing for "${title.toLowerCase()}" should change one term at a time: spread, leverage, fill, slippage, volatility, interest-rate differential, close-out rule, or unavailable liquidity. For over-the-counter retail models, distinguish the customer's relationship with a dealer from anonymous exchange execution. A stop or margin level is not a guaranteed loss boundary. Close-out timing depends on account rules and market conditions. Counterparty protection, custody, and legal recourse vary by provider and jurisdiction.`,
      `The conclusion for Chapter ${chapter}, lesson ${lesson} should specify the data source, timestamp, market convention, settlement assumption, conversion currency, and remaining unknowns. ${theme} can illustrate a hypothetical exposure, but it does not establish a real trade, reliable future exchange rate, or suitability for a particular person. Regulatory protections and taxes should be checked against the actual provider, jurisdiction, and account terms rather than inferred from a general broker category.`,
    ],
    examples: [{
      title: `Illustrative FX review: ${theme}`,
      illustrative: true,
      steps: [
        "Define a fictional currency pair, notional, quote time, and account currency.",
        "State spot, derivative, spread, pip, and rollover assumptions.",
        "Calculate or describe the base result using explicit units.",
        "Change the fill or spread and compare the effect.",
        "Record settlement, counterparty, leverage, and jurisdiction limits.",
      ],
      conclusion: "The worked result is conditional and does not establish a current market quote or a recommended position.",
    }],
    exercise: `Create a five-part FX evidence note: instrument, quote and timestamp, conversion calculation, stress case, and account or counterparty limits.`,
    references: [bisReference, imfReference, marketReferences.nyseMarketData, marketReferences.orderTypes],
  };
}

function makeQuestions(lessonId: string, chapter: number, lesson: number, theme: string): LessonQuestion[] {
  return [
    { id: `${lessonId}-q1`, type: "multiple-choice", prompt: `What must be identified before calculating ${theme.toLowerCase()}?`, options: ["Base and quote currencies, units, timestamp, venue, and account currency", "Only a currency name", "Only a headline", "Only the desired profit"], answer: "Base and quote currencies, units, timestamp, venue, and account currency", explanation: "FX calculations depend on convention, contract size, source, and account units." },
    { id: `${lessonId}-q2`, type: "true-false", prompt: "A mid price is evidence that an order filled at that price.", answer: false, explanation: "A mid price may be a calculation from bid and ask; an execution needs a fill record." },
    { id: `${lessonId}-q3`, type: "multiple-choice", prompt: "Which statement is safest for a hypothetical exchange-rate result?", options: ["It applies only to the stated assumptions and fictional data", "It is guaranteed to repeat", "It proves dealer solvency", "It determines a suitable position"], answer: "It applies only to the stated assumptions and fictional data", explanation: "A hypothetical result remains inside the assumptions and does not establish real execution or suitability." },
    { id: `${lessonId}-q4`, type: "true-false", prompt: "A pip always has the same monetary value for every currency pair and account currency.", answer: false, explanation: "Pip value depends on the pair, quote precision, contract size, and conversion into account currency." },
    { id: `${lessonId}-q5`, type: "multiple-choice", prompt: "What should an execution review record?", options: ["Request, quote, fill, slippage, spread, timestamp, and dealer or venue", "Only the requested symbol", "Only the account password", "Only the strategy name"], answer: "Request, quote, fill, slippage, spread, timestamp, and dealer or venue", explanation: "Execution evidence is needed to distinguish a quote or order instruction from an actual result." },
    { id: `${lessonId}-q6`, type: "short-answer", prompt: "Name one cost or adjustment that can affect a rollover position.", answer: "interest differential", explanation: "Accept overnight financing, swap, interest differential, or account-specific rollover charge." },
    { id: `${lessonId}-q7`, type: "multiple-choice", prompt: "Why can leverage increase loss severity?", options: ["It increases notional exposure relative to account margin", "It removes market risk", "It guarantees a fill", "It fixes the exchange rate"], answer: "It increases notional exposure relative to account margin", explanation: "Leverage changes the amount exposed to market movement and can trigger account close-out." },
    { id: `${lessonId}-q8`, type: "true-false", prompt: "A stop order always closes at the displayed stop price.", answer: false, explanation: "Stops can receive different fills during gaps or fast markets, depending on type and provider." },
    { id: `${lessonId}-q9`, type: "multiple-choice", prompt: `What should accompany conclusions for Chapter ${chapter}, lesson ${lesson}?`, options: ["Settlement, source, conversion, counterparty, leverage, and unknown terms", "Only the expected direction", "A guaranteed rate", "A personalized instruction"], answer: "Settlement, source, conversion, counterparty, leverage, and unknown terms", explanation: "A complete FX conclusion records the market and account conventions that can change the result." },
    { id: `${lessonId}-q10`, type: "short-answer", prompt: "Name one protection that depends on the actual FX provider and jurisdiction.", answer: "segregation", explanation: "Accept custody, segregated funds, investor protection, compensation, or dispute procedure." },
  ];
}

export const authoredTradingForexLessons: AuthoredForexLesson[] =
  chapterThemes.flatMap((theme, chapterIndex) =>
    lessonTypes.flatMap((lessonType, lessonIndex) => {
      const chapter = chapterIndex + 1;
      const lesson = lessonIndex + 1;
      const lessonId = `foreign-exchange-trading-chapter-${chapter}-lesson-${lesson}`;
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
