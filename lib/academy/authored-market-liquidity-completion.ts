import type { LessonPage, LessonQuestion } from "./lessons.ts";
import { marketFoundationsReferences as references } from "./authored-market-foundations.ts";

type AuthoredMarketLesson = {
  courseId: "trading-market-foundations";
  lessonId: string;
  language: "en";
  pages: [LessonPage, LessonPage, LessonPage, LessonPage, LessonPage];
  questions: LessonQuestion[];
};

const courseId = "trading-market-foundations";
const sources = [
  references.nyseMarketData,
  references.nyseHistoricalData,
  references.nyseTradingInfo,
  references.orderTypes,
];

function page(
  lessonId: string,
  number: number,
  title: string,
  objectives: string[],
  paragraphs: string[],
  exercise: string,
  extras: Pick<LessonPage, "examples" | "tables" | "definitions"> = {},
): LessonPage {
  return {
    id: `${lessonId}-authored-page-${number}-en`,
    title,
    editorialStatus: "research_completed",
    learningObjectives: objectives,
    paragraphs,
    supplementary: [{
      summary: `Review questions for ${title}`,
      paragraphs: [
        `Before accepting a result for "${title}," identify the exact page scope and the evidence type used in the lesson. A quote, a trade, a displayed depth level, and an official status notice answer different questions. State the market, instrument, side, quantity, session, source, and timestamp for each observation. If the supplied record does not identify one of those fields, mark it unknown instead of filling the gap with a customary assumption.`,
        `Next, examine whether the page's conclusion follows only from the stated measurements. A calculation can be checked independently, while a causal explanation or prediction requires additional records. Ask whether a different source scope, sampling interval, size, or data-quality rule could change the result. Record the check separately from the result and describe whether it strengthens, weakens, or leaves the conclusion unchanged.`,
        `For review, use the terms consistently: observe when a source is directly reported, derive when arithmetic produces a value, interpret when an explanation is proposed, and unknown when evidence is not supplied. Keep stipulated classroom values separate from market history. This vocabulary makes it possible for another reader to rebuild the example, challenge the assumptions, and distinguish a reproducible observation from a broader claim that the available data cannot support.`,
        `The final review check for "${title}" is whether the language of the result matches the lesson's evidence boundary. A sample-specific statement, a limitation, and a missing-evidence request can coexist without weakening the analysis. If the source scope or interval is narrower than the claim, revise the wording and retain the original records in the appendix.`,
      ],
    }],
    exercise,
    references: sources,
    examples: [{
      title: `Worked review: ${title}`,
      illustrative: true,
      steps: [
        `Identify the instrument, market scope, time, and source used for ${title.toLowerCase()}.`,
        "Record the observation or calculate the result from stated inputs.",
        "Challenge one assumption and describe how the conclusion would change.",
      ],
      conclusion: "The review demonstrates a reproducible method without claiming a future market result.",
    }],
    ...extras,
  };
}

function questions(
  lessonId: string,
  lessonTitle: string,
): LessonQuestion[] {
  return [
    {
      id: `${lessonId}-authored-en-q1`,
      type: "multiple-choice",
      prompt: `Which item must be stated before assessing ${lessonTitle.toLowerCase()}?`,
      options: ["Instrument, side, size, time, source, and market scope", "Only the chart color", "Only the issuer name", "Only the latest headline"],
      answer: "Instrument, side, size, time, source, and market scope",
      explanation: "Liquidity evidence depends on the order and market context. A value without scope cannot describe a market-wide condition.",
    },
    {
      id: `${lessonId}-authored-en-q2`,
      type: "true-false",
      prompt: "A quoted spread and displayed depth describe the same liquidity dimension.",
      answer: false,
      explanation: "Spread measures tightness while depth describes stated quantities at specified price levels.",
    },
    {
      id: `${lessonId}-authored-en-q3`,
      type: "multiple-choice",
      prompt: "What can a top-of-book snapshot establish?",
      options: ["A matched display under the source scope", "A guaranteed fill for every order", "All resting orders at every venue", "A permanent liquidity condition"],
      answer: "A matched display under the source scope",
      explanation: "A top quote can describe a sampled display, not a complete book or guaranteed future execution.",
    },
    {
      id: `${lessonId}-authored-en-q4`,
      type: "true-false",
      prompt: "High trading volume can prove that a particular order will execute at the best quote.",
      answer: false,
      explanation: "Volume summarizes completed activity over a period and does not establish size-specific execution conditions.",
    },
    {
      id: `${lessonId}-authored-en-q5`,
      type: "multiple-choice",
      prompt: "Why should bid and ask quantities be reported separately?",
      options: ["They represent opposite sides and can change differently", "They must always be equal", "A spread is a quantity", "They remove the need for timestamps"],
      answer: "They represent opposite sides and can change differently",
      explanation: "Combining sides can hide imbalances and does not describe a transaction size or execution path.",
    },
    {
      id: `${lessonId}-authored-en-q6`,
      type: "short-answer",
      prompt: "Name one field required to make a liquidity snapshot reproducible.",
      answer: "timestamp",
      explanation: "Accept source, venue, instrument, timestamp, side, size, session, or matching field.",
    },
    {
      id: `${lessonId}-authored-en-q7`,
      type: "multiple-choice",
      prompt: "What is a suitable way to study resiliency?",
      options: ["Use a predeclared event and time series with transparent recovery rules", "Choose the threshold after viewing the outcome", "Use one favorable snapshot as proof", "Assume the first price will return"],
      answer: "Use a predeclared event and time series with transparent recovery rules",
      explanation: "Resiliency requires a comparison window and stated conditions. One snapshot cannot establish recovery over time.",
    },
    {
      id: `${lessonId}-authored-en-q8`,
      type: "true-false",
      prompt: "Sparse samples can miss a rapid widening and narrowing between observations.",
      answer: true,
      explanation: "Sampling frequency limits what a time series can show. Missing intervals should be reported rather than interpolated silently.",
    },
    {
      id: `${lessonId}-authored-en-q9`,
      type: "multiple-choice",
      prompt: "How should missing, stale, or crossed quote observations be handled?",
      options: ["Flag them and apply a disclosed rule", "Silently carry forward a prior quote", "Delete them after seeing the result", "Treat them as completed trades"],
      answer: "Flag them and apply a disclosed rule",
      explanation: "Data-quality rules should be transparent and applied consistently before conclusions are selected.",
    },
    {
      id: `${lessonId}-authored-en-q10`,
      type: "short-answer",
      prompt: "State the safest conclusion about one liquidity snapshot.",
      answer: "it describes the supplied sample",
      explanation: "A bounded conclusion identifies the source, time, instrument, side, size, and limitations of the observed sample.",
    },
  ];
}

const recoveryLessonId = "market-foundations-and-structure-chapter-7-lesson-4";
const recoveryPages: [LessonPage, LessonPage, LessonPage, LessonPage, LessonPage] = [
  page(
    recoveryLessonId,
    1,
    "Define resiliency as an evidence-based time series",
    [
      "Separate event identification from event explanation.",
      "Define baseline and post-event observation periods.",
      "Describe which liquidity dimensions will be measured.",
    ],
    [
      "Resiliency describes how market conditions respond and change after a disturbance or an unusual period. It is not the claim that prices must return to an earlier value or that liquidity is guaranteed to return. A study begins with an event definition, an initial or baseline period, a post-event period, the instrument and market scope, and the sampled fields.",
      "The event could be a hypothetical large order, a volatility interval, an auction, a quote-data update, or a recorded market interruption. The available records may identify the timing but not the cause. Do not convert an unexplained change into a claim about a participant or motive. State whether the event is stipulated, official, or inferred, and record the source for that classification.",
      "Select separate measures for spread, displayed quantity, execution time, or price movement. A spread may recover while depth remains low; depth may return while a midpoint moves. A single combined score can hide those differences. Keep one small table per dimension, with timestamps and source scope, so that an apparent improvement in one field is not treated as recovery across the market.",
      "The baseline should be representative and predeclared. A quiet opening quote or a single pre-event snapshot may not describe ordinary conditions. If a reasonable alternative baseline is available, test sensitivity rather than choosing the baseline that produces the desired conclusion. Document the session, instrument, data feed, and time zone in both periods.",
      "A time series needs consistent sampling. Tick-by-tick observations show more events but require duplicate, timestamp, and feed-coverage checks. Minute samples can miss rapid changes. State the frequency, whether updates are sampled or aggregated, and whether missing observations are excluded or flagged. Sparse sampling should be described as incomplete coverage, not a continuous market path.",
    ],
    "Write a resiliency study plan that names an event, baseline, observation window, three measures, and one data limitation.",
  ),
  page(
    recoveryLessonId,
    2,
    "Predeclare spread and depth recovery rules",
    [
      "Create a rule that can be applied to a time series.",
      "Separate a one-point crossing from persistent recovery.",
      "Avoid outcome-driven threshold changes.",
    ],
    [
      "A usable spread rule states the reference spread, acceptable tolerance, and persistence requirement. For example, a classroom exercise might declare that spread recovery occurs when the spread is within one cent of a four-cent baseline for three consecutive samples. This is an illustrative rule, not a universal standard. It also does not establish cause or future performance.",
      "A depth rule can specify both the price band and fraction of baseline quantity. For example, recovery might require at least 80 percent of baseline displayed quantity within five cents of the midpoint for two consecutive observations. Define which side, venue or feed, and displayed size are included. A top-level quantity rule is narrower than a full depth-of-book rule.",
      "A one-sample return inside the tolerance is not automatically persistent recovery. The rule should distinguish first crossing, consecutive condition, and final observation. If the series ends before the condition is met, write 'not observed in the supplied window.' Do not convert that limited result into 'the market never recovered.'",
      "Two measures can disagree. The spread might remain inside the rule while displayed depth stays below baseline. The report should preserve both classifications. Combining the results with an unexplained weighting rule can make a defensible time series look more certain than the underlying measures support.",
      "Changing the threshold after inspecting the series is hindsight-driven editing. State the predeclared rules, then apply them to the observations. If alternative thresholds are also tested, label them as sensitivity checks and report whether the conclusion changes. This lets another reader distinguish the primary result from exploratory comparisons.",
    ],
    "Create two predeclared recovery rules, one for spread and one for depth, including time and persistence conditions.",
  ),
  page(
    recoveryLessonId,
    3,
    "Separate price movement from liquidity restoration",
    [
      "Keep midpoint and spread movements distinct.",
      "Explain how depth can change without visible top-price movement.",
      "Avoid interpreting a stable price as stable market conditions.",
    ],
    [
      "A midpoint can remain unchanged while bid and ask sizes change or the spread widens. The midpoint is derived from a bid and ask at specified times; it is not necessarily a traded price. It also is not a complete liquidity measure. Reporting midpoint alone can hide a deterioration or improvement in top-of-book conditions.",
      "Conversely, a narrow spread can coexist with low depth and no guarantee for a large order. A depth ladder can show quantity far from the top while the top spread remains tight. The selected order size determines whether those levels are relevant. Keep small- and large-order scenarios separate rather than labeling both as the same liquidity outcome.",
      "Price movement and depth replenishment may occur on different timelines. A later quote may return to a prior midpoint while displayed quantity remains below baseline. Another response may show improved quantity while prices move farther apart. A chart of only the midpoint would omit these differences.",
      "Official and hypothetical status records can identify an interruption, while quote fields may show whether conditions changed. Neither record proves a causal connection without appropriate evidence. Describe the event and the observed series in adjacent sections, and mark the link between them as unknown if the data do not establish it.",
      "A defensible interpretation lists what was observed, the recovery rule, the result, and the evidence that remains missing. It should not claim that the market is stable or that a future order will receive a favorable result simply because a later snapshot resembles the baseline.",
    ],
    "Explain one scenario in which midpoint is unchanged but the supplied spread and depth change.",
  ),
  page(
    recoveryLessonId,
    4,
    "Choose sampling and missing-data methods",
    [
      "Record whether observations are event-based or time-based.",
      "State how missing and stale observations are handled.",
      "Avoid inferring continuous recovery from a sparse sample.",
    ],
    [
      "Time-based sampling measures conditions at fixed intervals; event-based sampling begins at a quote or market event and captures selected updates. These methods answer different questions. A fixed interval can miss a short disturbance, while event updates can create unequal time gaps and require control for venue or feed coverage.",
      "Missing observations should be flagged. A stale quote, crossed quote, delayed feed, or absent depth field may invalidate a derived measure. If the study uses an outlier rule, predeclare how values are identified and whether they are removed or retained. Silent deletion can make the recovery path appear smoother than the source records support.",
      "If timestamps come from different products or venues, align them with a disclosed time convention. Source latency can make two observations look simultaneous or place an event in the wrong sequence. Preserve the original timezone and timestamp when converting them so a reviewer can trace the normalization.",
      "Interpolation can estimate a value between observations, but it should not be represented as a market observation. If the research question needs a continuous path, identify the method and uncertainty. For a snapshot exercise, list only the measured intervals and mark unknown periods as gaps.",
      "When a source changes field definitions or coverage during a study, treat it as a version change, not as ordinary market movement. Preserve the old and new metadata and report whether the comparison is valid across versions.",
    ],
    "Write a sampling and missing-data plan for a 20-minute resiliency study.",
  ),
  page(
    recoveryLessonId,
    5,
    "Write a bounded resiliency conclusion",
    [
      "Report observed measures and predeclared rules.",
      "State the sampling window and source limitations.",
      "Avoid promises about future liquidity.",
    ],
    [
      "A resiliency memo should begin with the instrument, event, baseline, source, sampling interval, and market scope. It should identify the event as stipulated or verified. The time-series table should show spread and depth or other chosen measures rather than only a chart.",
      "The result can state whether each recovery rule was met by the first crossing, consecutive observations, or final observation. It should show the later values and any gaps. If the rule was not met, describe that result in the selected window instead of generalizing to a permanent state.",
      "A causal explanation requires records beyond prices and quantities. An official status notice may establish a halt or auction, but it may not identify why a quote changed. Trade, order, or venue records can strengthen a causal account if they cover the relevant scope.",
      "The conclusion should also note that a historical recovery pattern does not prove future resiliency. Costs, venue conditions, order size, and market state can change. This is an educational observation, not a recommendation to submit a particular order.",
      "A complete appendix should preserve raw observations, formulas, timestamps, missing-data treatment, and any sensitivity tests. That record lets another reader reproduce the result and challenge the baseline or threshold without relying on a chart.",
    ],
    "Draft a short resiliency conclusion that separates observed recovery, uncertain cause, and remaining limits.",
  ),
];

const caseLessonId = "market-foundations-and-structure-chapter-7-lesson-5";
const casePages: [LessonPage, LessonPage, LessonPage, LessonPage, LessonPage] = [
  page(
    caseLessonId,
    1,
    "Set up a liquidity recovery case",
    [
      "Identify stipulated values and derived calculations.",
      "Separate the baseline, stress observation, and later observation.",
      "Record unknown cause and coverage.",
    ],
    [
      "This fictional case supplies three venue-specific top-quote observations for Cedar Works. The 10:00 baseline is $49.98 bid for 500 shares and $50.02 ask for 450 shares. A stipulated 10:01 observation is $49.94 bid for 100 shares and $50.06 ask for 120 shares. At 10:03 the observation is $49.97 bid for 450 shares and $50.03 ask for 400 shares.",
      "The values are invented and do not describe a real security or event. The exercise does not supply an underlying news event, trade record, or depth book. Any explanation of the changes is unknown. The purpose is to calculate and classify snapshot differences without inferring cause or guaranteed execution.",
      "The first spread is $0.04, the second is $0.12, and the third is $0.06. The first top-size measure is 950 shares across both sides, the second is 220 shares, and the third is 850 shares. Each combined result is limited to the supplied top quantities and should not be called market-wide depth.",
      "The case should classify evidence by status: quoted values are stipulated, spread and size totals are calculations, causes are unknown, and further depth or execution is unavailable. This prevents a reader from upgrading a classroom description into a market fact.",
    ],
    "Create a fact/assumption/derived/unknown table before performing any interpretation.",
    {
      tables: [{
        title: "Cedar Works supplied snapshots",
        headers: ["Time", "Bid / size", "Ask / size", "Spread"],
        rows: [
          ["10:00", "$49.98 / 500", "$50.02 / 450", "$0.04"],
          ["10:01", "$49.94 / 100", "$50.06 / 120", "$0.12"],
          ["10:03", "$49.97 / 450", "$50.03 / 400", "$0.06"],
        ],
      }],
      examples: [{ title: "Illustrative case values", illustrative: true, steps: ["Record the raw quote and size.", "Subtract bid from ask.", "Add top quantities only if the exercise explicitly asks for a limited top-size indicator."], conclusion: "Do not interpret the raw values as historical market facts." }],
    },
  ),
  page(
    caseLessonId,
    2,
    "Reconcile spread and size changes",
    [
      "Calculate the three spreads and top-size totals.",
      "Compare changes with the 10:00 baseline.",
      "Keep bid and ask quantities distinct.",
    ],
    [
      "Subtract the bid from the ask at each time. The baseline spread is $0.04, the stressed spread is $0.12, and the later spread is $0.06. Relative to baseline, the stressed quote is eight cents wider and the later quote is two cents wider.",
      "The bid quantity falls from 500 to 100, a decrease of 400 shares. The ask quantity falls from 450 to 120, a decrease of 330 shares. At 10:03 the bid and ask quantities are 450 and 400. The limited top-size totals are therefore 950, 220, and 850 shares.",
      "The 10:03 observation has a narrower spread and more top quantity than 10:01, but it has not reached the baseline 950-share top total or $0.04 spread. A student may describe it as closer to baseline, not as fully recovered.",
      "Percentage language should show its formula. The stressed spread is 200 percent wider than the four-cent baseline; the later spread is 50 percent wider. The 10:01 top-size total is 730 shares below baseline. These calculations describe the scenario and do not imply a full market result.",
    ],
    "Calculate every spread and top-size value, then state which value is closer to baseline.",
  ),
  page(
    caseLessonId,
    3,
    "Apply predeclared recovery tests",
    [
      "Test whether the later spread meets a one-cent tolerance.",
      "Test whether top size returns to 80 percent of baseline.",
      "Report partial results without overstating recovery.",
    ],
    [
      "Suppose the exercise predeclares spread recovery as no more than $0.05. The 10:03 spread is $0.06, so spread recovery is not observed under that rule. It is closer to baseline than $0.12 but outside the stated tolerance.",
      "Suppose the 80-percent depth rule applies to the limited top-size total. Eighty percent of 950 is 760 shares. The 10:03 total is 850, so it meets this illustrated rule, while the 10:01 total of 220 does not. The result applies only to the supplied top-size indicator.",
      "The two rules can disagree. Spread is outside tolerance while top size reaches the chosen quantity threshold. The conclusion should preserve both results rather than call the later snapshot fully liquid or fully recovered.",
      "No cause or future result is established. A 10:03 observation matching the rule is a statement about the case, not proof that future quotes will remain in range or that a different order size can execute.",
    ],
    "Apply the two sample rules and explain why the results may not support one combined recovery label.",
  ),
  page(
    caseLessonId,
    4,
    "State what additional evidence is needed",
    [
      "Identify missing depth and order records.",
      "Explain which questions a venue status notice could answer.",
      "Avoid inventing cause or participant behavior.",
    ],
    [
      "A depth-of-book source could show additional bid and ask levels and whether quantities changed outside the top price. The top-size indicator does not include those levels. An order or fill record could show whether a particular size executed and at what price.",
      "An official status notice could establish whether an event occurred, its scope, or a venue interruption. It could not by itself explain every participant action or confirm a specific customer fill. Preserve the source and exact wording.",
      "The case also lacks continuous timestamps between 10:01 and 10:03. The rule could miss a brief return or a subsequent change. It should be described as a later snapshot test, not a full time-series recovery result.",
      "A source for trade activity could show completed transactions but should not be substituted for displayed depth or execution probability. Each measure answers a different question and should retain its units.",
    ],
    "Prepare a three-row evidence request for depth, status, and order execution.",
  ),
  page(
    caseLessonId,
    5,
    "Write the final case conclusion",
    [
      "Summarize calculations and rule results.",
      "Distinguish descriptive observations from unknown causes.",
      "Keep the conclusion proportional to the evidence.",
    ],
    [
      "The 10:01 stress snapshot widens spread to $0.12 and lowers the limited top-size total to 220 shares. At 10:03 spread is $0.06 and top size is 850 shares. Both measures are closer to 10:00, but neither should be described beyond the stipulated source and time.",
      "Under the example rules, 10:03 spread recovery is not observed because $0.06 exceeds $0.05. The limited top-size measure meets the 760-share threshold. This is a mixed result rather than a single determination that the market fully recovered.",
      "The cause of the changes is unknown; the record does not identify an event, order, or venue action. Missing depth, continuous timestamps, and order-linked execution records limit the analysis.",
      "The final conclusion should say that top-quote tightness and visible quantity moved toward the baseline in the supplied later snapshot under the stated rules. It should not claim that a future order would execute or that the full market is resilient.",
    ],
    "Write a 100-word conclusion containing values, rule outcomes, missing evidence, and no causal or future guarantees.",
  ),
];

export const authoredMarketLiquidityCompletionLessons: AuthoredMarketLesson[] = [
  {
    courseId,
    lessonId: recoveryLessonId,
    language: "en",
    pages: recoveryPages,
    questions: questions(recoveryLessonId, "resiliency"),
  },
  {
    courseId,
    lessonId: caseLessonId,
    language: "en",
    pages: casePages,
    questions: questions(caseLessonId, "the fictional liquidity case"),
  },
];
