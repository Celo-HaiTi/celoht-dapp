import type { LessonPage, LessonQuestion } from "./lessons.ts";
import { marketFoundationsReferences as references } from "./authored-market-foundations.ts";

type AuthoredMarketLesson = {
  courseId: string;
  lessonId: string;
  language: "en";
  pages: [LessonPage, LessonPage, LessonPage, LessonPage, LessonPage];
  questions: LessonQuestion[];
};

const courseId = "trading-market-foundations";
const liquiditySources = [
  references.nyseMarketData,
  references.nyseTradingInfo,
  references.orderTypes,
];

function makePage(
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
    exercise,
    references: liquiditySources,
    ...extras,
  };
}

function makeQuestions(
  lessonId: string,
  drafts: Omit<LessonQuestion, "id">[],
): LessonQuestion[] {
  return drafts.map((question, index) => ({
    ...question,
    id: `${lessonId}-authored-en-q${index + 1}`,
  }));
}

const foundationsId = "market-foundations-and-structure-chapter-7-lesson-1";
const foundationsPages: LessonPage[] = [
  makePage(
    foundationsId,
    1,
    "Define liquidity as a set of market conditions",
    [
      "Explain why liquidity is not one permanent market attribute.",
      "Identify dimensions that may be measured in different ways.",
      "Qualify conclusions by instrument, size, and time.",
    ],
    [
      "Liquidity describes how readily a participant can buy or sell a stated quantity under specified conditions, but it is not one fixed number. A market can look active in aggregate while offering limited displayed quantity at a particular price, or show a narrow spread for a small size while a larger order would interact with other levels. Always state the instrument, side, quantity, time, session, and data scope when discussing liquidity.",
      "Analysts commonly examine several related dimensions. Tightness concerns the gap between buying and selling prices, often summarized by a matched quoted spread. Depth concerns the quantity displayed or otherwise available at multiple prices. Immediacy concerns how quickly a trade can be completed under stated conditions. Resiliency describes how observed prices or displayed interest respond and recover after an order or disturbance. These are analytical lenses, not guarantees or universal regulatory measures.",
      "A narrow spread can be informative about displayed top-of-book separation, but it does not prove that a large quantity can trade at those prices. A deep displayed book can show more visible interest, but it can change or be withdrawn, and a particular order may not access every displayed level. A quick fill can establish a time outcome for that order, not permanent liquidity for future orders. Distinguish the metric from the broader concept it represents.",
      "NYSE's market-data description separates top-of-book, depth-of-book, trades, and auction-imbalance feeds. This separation is useful when selecting evidence: a top quote does not itself disclose every depth level, and a trade record does not show all resting interest. Historical products can provide time-stamped observations, but fields, venue coverage, latency, and access conditions still matter. Read the data product's definitions before treating its records as complete market-wide liquidity.",
      "Liquidity can change across sessions, securities, market states, and order sizes. A displayed quote during a regular session is not automatically comparable with an extended-hours observation. A short snapshot may miss a rapid withdrawal or replenishment of interest. State whether a statement is about visible interest at an instant, observed fills over a period, or a more general property of a market. Precision begins by saying exactly which one is intended.",
      "The distinction also prevents misleading labels in dashboards. A narrow spread can be shown as one indicator, but it should not be transformed into a single “liquidity score” without a validated method and an explanation of the weights. If an assignment uses several dimensions, keep each measurement visible. A reader can then see whether price tightness, displayed quantity, completion time, or response over time is driving the conclusion.",
    ],
    "Choose one hypothetical security and define the side, size, session, time interval, and three observable dimensions for a liquidity assessment.",
    {
      definitions: [
        { term: "Tightness", explanation: "A measure of the price gap between buying and selling interest, commonly described using the quoted spread." },
        { term: "Depth", explanation: "Displayed or otherwise measured quantity available at specified prices and within a stated market-data scope." },
        { term: "Resiliency", explanation: "An analytical description of how observed prices or displayed interest respond and recover over a defined period after a disturbance." },
      ],
    },
  ),
  makePage(
    foundationsId,
    2,
    "Distinguish spread tightness from market depth",
    [
      "Calculate an absolute quoted spread from matched inputs.",
      "Explain why a narrow spread does not establish depth.",
      "Keep price levels and displayed quantities separate.",
    ],
    [
      "Tightness can be described with a two-sided quote when its bid and ask refer to the same instrument, time, source, and market scope. If the bid is $50.00 and the ask is $50.04, the absolute quoted spread is $0.04 per share. This calculation says nothing by itself about the size available at either side. Record the displayed quantities and the feed definition alongside the prices.",
      "Depth asks a different question: how much interest is shown at the best prices and at additional levels? Suppose a displayed offer has 50 shares at $50.04 and 900 more shares at higher prices. A 500-share marketable buy cannot be assumed to receive all shares at the best ask. A depth snapshot can describe visible levels, but it does not guarantee they will persist until an order arrives or that a route will interact with all of them.",
      "A narrow spread and low depth can coexist. For example, a market might display a one-cent gap but only a few shares at the best bid and ask. Conversely, a broader top spread can coexist with substantial quantities at the next levels. Which condition matters depends on the research question and proposed order size. Avoid using “liquid” as a synonym for one favorable quote statistic.",
      "Displayed depth is also scoped by source. An exchange-specific feed may show orders on that venue; a consolidated quote may summarize eligible best prices under its reporting rules; neither automatically presents every hidden or conditional interest. NYSE lists depth-of-book products separately from top-of-book data, illustrating why the analyst must know which feed is being examined. State the venue or consolidated scope and do not claim a complete book unless the data support it.",
      "For an empirical comparison, align instrument, time, session, quote condition, and displayed size. Calculate spread separately from quantities at each price. If using a price band, define its width and reference point before examining results. A depth sum within five or ten cents is not interchangeable with total market depth. Report the exact method, including how missing, locked, crossed, stale, or zero-size observations are handled.",
      "A worked comparison can start with one snapshot and then add levels one at a time. Show the top bid quantity, next bid level, top ask quantity, and next ask level rather than hiding them in a single sum. If the task requires a total inside a band, state whether the bid-side and ask-side amounts are reported separately or combined. This makes the arithmetic transparent and highlights that opposite-side interest has different meaning.",
    ],
    "For a hypothetical $49.98 bid with 300 shares and $50.02 ask with 250 shares, calculate spread and describe what additional fields are needed to assess a 400-share buy.",
    {
      tables: [{
        title: "Two liquidity dimensions",
        headers: ["Observation", "Possible measure", "What it does not establish"],
        rows: [
          ["Bid and ask prices", "Absolute quoted spread", "Quantity available for a larger order"],
          ["Quantities at price levels", "Displayed depth within a stated range", "Persistence or guaranteed execution"],
          ["Order event and fill time", "Observed immediacy for that order", "Future liquidity for other participants"],
        ],
      }],
      examples: [{
        title: "Spread and displayed quantity answer different questions",
        illustrative: true,
        steps: [
          "Bid $49.98 and ask $50.02 produce a $0.04 quoted spread.",
          "A displayed ask size of 250 shares is below a hypothetical 400-share buy.",
          "The snapshot does not establish the price or fill of the other 150 shares.",
        ],
        conclusion: "Tightness can be calculated from prices, while size-specific execution needs additional evidence.",
      }],
    },
  ),
  makePage(
    foundationsId,
    3,
    "Relate immediacy to order size and execution conditions",
    [
      "Define immediacy for a stated order and observation period.",
      "Separate fill time from fill price and quantity.",
      "Recognize unfilled quantity as part of the outcome.",
    ],
    [
      "Immediacy concerns how quickly an order or specified quantity can be executed under defined conditions. It is not simply the number of trades in a day. A study may measure time from acceptance to first fill, time to complete a target quantity, or the fraction filled within a stated window. These measures differ. State which event starts the clock, which event ends it, how partial fills count, and whether rejected or canceled orders are included.",
      "A quick first fill does not prove that the entire requested amount executed quickly. A 1,000-share order may receive a 10-share fill immediately and then wait for the rest. Report first-fill time, total-fill time, completed quantity, and remaining status separately when relevant. If the order expires or is canceled, that outcome should not disappear from a sample designed to assess submitted-order immediacy.",
      "Speed and price are distinct. A market instruction may prioritize execution but expose the order to changing prices; a limit instruction can restrict acceptable prices yet remain unfilled while waiting. FINRA's general order-types guidance emphasizes this trade-off. The correct interpretation depends on the accepted order, market state, and firm procedures. A fill-time statistic alone cannot determine whether a price was acceptable or whether the order met the participant's objective.",
      "Size and routing affect interpretation. A small order may complete at the top quote while a larger one consumes additional depth or interacts with multiple venues. The reported time can also include broker handling, route latency, market matching, and customer-side conditions depending on the event definition. Without a clearly specified clock and event record, a precise number of milliseconds can create false confidence rather than useful evidence.",
      "A disciplined report treats immediacy as an observed order outcome. It identifies the sample, starts and stops the clock consistently, preserves partial quantities, and notes excluded orders. It does not claim that a single order proves general market speed. If a data source does not include accepted-order timestamps or final status, state that the measure cannot be calculated reliably. Request the missing events instead of substituting a screen refresh or chart interval.",
      "For example, “time to first fill” and “time to complete” should be recorded as separate variables. In the 500-share illustration, a 120-share partial fill at one minute establishes only that some shares executed by then. If the remaining 380 shares stay open, completion time is not yet observed. A report that counts the first print as a full completion would misstate both the quantity and the participant's actual outcome.",
    ],
    "Design an immediacy measure for a 500-share limit order that fills 120 shares in one minute and remains open; specify the endpoint and how you would report the remainder.",
  ),
  makePage(
    foundationsId,
    4,
    "Describe resiliency without assuming full recovery",
    [
      "Define an observation window around a market disturbance.",
      "Track prices and depth as separate time series.",
      "Avoid declaring recovery from one favorable snapshot.",
    ],
    [
      "Resiliency is an analytical description of how market observations respond after activity or a disturbance. A study might inspect how spreads, displayed quantities, or prices change after a hypothetical large order, volatility event, or interruption. The term does not mean that prices must return to a prior value or that all liquidity will reappear. Define the initial state, event, observation window, sampled fields, and criteria before evaluating whether conditions recovered.",
      "Track several measures separately. A spread may narrow while displayed depth remains low; depth may return while the midpoint has moved; trade activity may rise while quote conditions remain unstable. A single metric cannot summarize every aspect of a market response. Use time-aligned bid, ask, sizes, trades, and session information where available. If an event's cause is unknown, describe it as an observed change rather than attributing it to a specific participant or news item.",
      "A recovery rule must be operational. For example, an exercise may define a reference spread of four cents and ask whether a later observation returns within one cent of that value. Another may compare depth within a fixed price band. These are study choices, not universal thresholds. State the tolerance and persistence requirement; one snapshot within a range does not establish stable recovery over an interval.",
      "Sparse sampling can miss the path. Measurements one minute apart do not reveal whether the spread moved sharply between observations or whether depth was repeatedly withdrawn and replenished. If the research question concerns the response time, use an appropriate event-level or high-frequency source and document its coverage. NYSE's data products describe historical tick-by-tick and live market data, but the analyst must still confirm which venues and fields the selected product includes.",
      "The conclusion should distinguish observed return toward a reference from complete restoration. It may say, “The spread was wider one minute after the event and narrower at the later sample; the available snapshots do not establish continuous recovery or the cause.” Such wording is appropriately bounded. It neither assumes that the initial state was ideal nor treats an illustrative threshold as a promise about future market behavior.",
      "A resiliency assessment should also note whether the initial reference is representative. A quiet opening quote, an auction boundary, or an unusually wide pre-event spread may not be a suitable baseline for every question. Select the comparison period and rule before reviewing the post-event path, then report how alternate reasonable baselines affect the result. Sensitivity checks can reveal that “recovery” depends more on the reference choice than on the observed market response.",
    ],
    "Write a predeclared rule for spread recovery and a separate rule for depth recovery, including a time window and persistence condition.",
  ),
  makePage(
    foundationsId,
    5,
    "Combine liquidity dimensions into a bounded assessment",
    [
      "Report multiple measures without collapsing them into one score.",
      "Align market data with the question and data scope.",
      "State the limitations of snapshots and proxies.",
    ],
    [
      "A useful assessment presents each chosen dimension with its own measure. Report the quoted spread and timestamp for tightness, quantity at defined price levels for displayed depth, a specified order-event interval for immediacy, and a stated time path for resiliency. If the assignment does not include a dimension, say so. Do not convert unlike values into an unexplained composite score that suggests greater certainty than the input records provide.",
      "Use compatible data. NYSE describes feeds for top-of-book quotes, depth, trades, and auction imbalances, as well as historical products. The product and venue scope determine which observations are available. A top quote is not full depth; a trade record is not a resting order; an auction imbalance is not a continuous-session queue. Define the market, instrument, time zone, session, and source before comparing values.",
      "A snapshot is a time-bound observation. It can show conditions at a sampled instant but may miss intermediate quote changes, cancellations, hidden interest, or trading elsewhere. A daily volume figure aggregates activity over a period but does not show whether a particular order could trade immediately near the displayed price. Treat proxies as proxies and explain their limitations in the same section as the result.",
      "The assessment should also account for the order being studied. Side, size, type, duration, and participation constraints influence how market conditions relate to an outcome. A 100-share limit order and a large market order face different questions. Do not compare them as if they were interchangeable. If sample differences remain, stratify by relevant attributes or explicitly limit the conclusion to a descriptive observation.",
      "A final summary can be concise while remaining multidimensional: state which measure was observed, its source and interval, the quantity and session, and what the result cannot show. Name any missing data that would change the interpretation. This method helps a learner reason about liquidity without treating it as permanent, universal, or guaranteed for a future trade. It also provides a reproducible bridge to later study of price discovery and market interruptions.",
      "If the assessment combines more than one indicator, explain the reason and avoid implying that a favorable value in one dimension cancels a concern in another. A tight spread does not erase low depth, and a short observed completion time does not establish a good price. Keep the decision criterion tied to the question rather than inventing a universal ranking. These safeguards make a multi-measure conclusion more informative and less likely to overstate certainty.",
    ],
    "Prepare a four-row assessment with one measure for tightness, depth, immediacy, and resiliency; mark unavailable evidence explicitly.",
  ),
];

const foundationsQuestions: Omit<LessonQuestion, "id">[] = [
  {
    type: "multiple-choice",
    prompt: "Why is liquidity not a single permanent number?",
    options: ["It depends on instrument, size, side, time, session, and data scope", "It is always identical across venues", "Only daily volume defines it", "It never changes during trading"],
    answer: "It depends on instrument, size, side, time, session, and data scope",
    explanation: "Liquidity conditions vary with the order and market context being measured.",
  },
  {
    type: "multiple-choice",
    prompt: "Which measure most directly describes tightness?",
    options: ["A matched bid-ask spread", "A customer account balance", "A bond coupon", "An issuer's annual revenue"],
    answer: "A matched bid-ask spread",
    explanation: "Tightness is commonly summarized by the price gap between bid and ask.",
  },
  {
    type: "multiple-choice",
    prompt: "What does depth describe?",
    options: ["Quantity at specified price levels and data scope", "The number of course pages", "A guaranteed execution amount", "The time zone of a broker"],
    answer: "Quantity at specified price levels and data scope",
    explanation: "Depth concerns measured quantity across prices, not a promise that it will persist.",
  },
  {
    type: "multiple-choice",
    prompt: "What does a quick first fill establish?",
    options: ["That some quantity filled quickly under the recorded conditions", "That the whole order filled", "That the price was optimal", "That future orders will be immediate"],
    answer: "That some quantity filled quickly under the recorded conditions",
    explanation: "First-fill time does not establish completed quantity or price quality.",
  },
  {
    type: "multiple-choice",
    prompt: "What should an immediacy measure specify?",
    options: ["Start event, end event, sample, and partial-fill handling", "Only the ticker symbol", "Only the last price", "A future price target"],
    answer: "Start event, end event, sample, and partial-fill handling",
    explanation: "The clock and outcome rules must be defined to interpret elapsed time.",
  },
  {
    type: "multiple-choice",
    prompt: "What does resiliency analysis examine?",
    options: ["How selected observations respond over a defined interval", "Whether a market always returns to an old price", "A guarantee of replenished depth", "Only the issuer's credit rating"],
    answer: "How selected observations respond over a defined interval",
    explanation: "Resiliency is measured from time-series observations and does not guarantee recovery.",
  },
  {
    type: "multiple-choice",
    prompt: "Can a narrow spread prove substantial depth for a large order?",
    options: ["No; spread and depth are distinct dimensions", "Yes, in all venues", "Yes, if the quote is recent", "No, because spreads cannot be measured"],
    answer: "No; spread and depth are distinct dimensions",
    explanation: "A top-of-book gap does not disclose quantity across price levels.",
  },
  {
    type: "multiple-choice",
    prompt: "What does a top-of-book data product alone establish?",
    options: ["Top quote observations under its stated scope", "Every resting order in every venue", "A customer's eventual fill", "Permanent liquidity"],
    answer: "Top quote observations under its stated scope",
    explanation: "Top-of-book data are not equivalent to a complete market-wide depth record.",
  },
  {
    type: "multiple-choice",
    prompt: "Why should session be recorded with a quote?",
    options: ["Market conditions and eligibility may differ across sessions", "It changes the issuer's par value", "It guarantees the quote persists", "It replaces a source citation"],
    answer: "Market conditions and eligibility may differ across sessions",
    explanation: "Quotes from different sessions may not be directly comparable.",
  },
  {
    type: "multiple-choice",
    prompt: "What is the best way to report a missing liquidity dimension?",
    options: ["Mark it unavailable and state what evidence is needed", "Assume it matches the other dimensions", "Set it to zero", "Infer it from an unrelated daily total"],
    answer: "Mark it unavailable and state what evidence is needed",
    explanation: "Unknown data should not be replaced with unsupported estimates.",
  },
];

const measurementId = "market-foundations-and-structure-chapter-7-lesson-2";
const measurementPages: LessonPage[] = [
  makePage(
    measurementId,
    1,
    "Measure top-of-book conditions with matched quotes",
    [
      "Calculate spread and midpoint from compatible bid and ask data.",
      "Record source, size, timestamp, and market scope.",
      "Avoid inferring depth from top-of-book alone.",
    ],
    [
      "A top-of-book observation commonly reports the best displayed bid and ask under a defined source and market scope. For a $31.10 bid and $31.14 ask, the absolute spread is $0.04 and the midpoint is $31.12. Record both prices, any displayed sizes, the timestamp, time zone, instrument identifier, and source. If the bid and ask come from different feeds or times, the calculated spread may not describe a simultaneous market.",
      "Top-of-book measures support a narrow claim about displayed prices at that moment. They do not reveal the entire book, hidden or reserve interest, later cancellations, or the price available for an arbitrary quantity. A quote may change before an order arrives. A midprice is derived arithmetic, not necessarily an executable price. Keep the original inputs and avoid using “available market liquidity” when the evidence is only a best quote.",
      "A study may summarize quoted spreads in absolute dollars or normalize them relative to a stated reference. If calculating a percentage, identify the denominator and formula; for example, $0.04 divided by the $31.12 midpoint is about 0.129 percent. This relative value depends on the convention and rounding. Do not compare a midpoint-relative percentage with a different denominator as if they were the same measure.",
      "Sampling choices shape the result. A snapshot at the start of each minute differs from a time-weighted average of every quote update. Report the observation window, sampling frequency, treatment of stale or missing values, and whether the statistic is a mean, median, minimum, or percentile. A single closing spread cannot represent all intraday conditions unless the question specifically concerns that instant.",
      "Market scope must remain visible. NYSE identifies top-of-book data separately from its depth-of-book and trade products. A venue-specific quote should be labeled as venue-specific; a consolidated observation should retain the provider's definition. If the dataset does not identify whether prices are real-time or delayed, mark that limitation. More decimal places cannot repair a mismatched or stale quote.",
      "A reproducible top-of-book table includes the raw bid, ask, sizes when available, observation time, session, source, and computed spread. If a side is absent, crossed, locked, or stale under the provider's definition, mark it rather than filling it with a previous value. Explain whether unusual observations are excluded or retained. The displayed result should remain traceable to the original record and should not quietly imply a complete two-sided market where one was not observed.",
      "If a study compares securities with very different price levels, it may report both absolute and relative spread, but the relative formula must be explicit. A four-cent spread has different proportional meaning for a ten-dollar security than for a hundred-dollar security. Normalization can aid comparison but does not fix differences in lot size, volatility, session, or market scope. Report the raw spread next to any normalized value so readers can audit the transformation.",
    ],
    "Compute spread and midpoint for a hypothetical $31.10/$31.14 quote and write its source, time, size, and scope limitations.",
    {
      examples: [{
        title: "Matched top-of-book calculation",
        illustrative: true,
        steps: [
          "Bid = $31.10; ask = $31.14.",
          "Spread = $31.14 − $31.10 = $0.04; midpoint = $31.12.",
          "The calculation describes only the matched hypothetical quote.",
        ],
        conclusion: "It does not establish full depth or an execution for a customer order.",
      }],
    },
  ),
  makePage(
    measurementId,
    2,
    "Measure displayed depth within a stated price range",
    [
      "Define the price band and reference used for depth totals.",
      "Keep bid-side and ask-side quantities distinct.",
      "Explain why displayed depth is not guaranteed execution.",
    ],
    [
      "A depth measure should state which price levels and side it includes. An analyst might sum displayed bids at or above a defined price threshold and displayed asks at or below another threshold, or report each level separately. The selected band could be expressed in cents from the midpoint or in another predeclared rule. Do not call a sum “total depth” when it includes only a few levels or one venue.",
      "Suppose the best ask shows 100 shares at $31.14 and the next level shows 250 at $31.15. The visible ask quantity across those two levels is 350 shares, but this remains a snapshot under that feed's scope. It does not establish that the quotes persisted, that a particular order reached the venue, or that every share could be executed at those prices. Report each price and size, not only the aggregate.",
      "Bids and asks represent different sides of potential interest. Combining their quantities into one number can obscure whether buying or selling interest is being described. If a two-sided total is useful for a specific research question, name the calculation and still show both components. The same applies across venues: aggregate depth requires a documented method, consistent timestamps, compatible definitions, and appropriate treatment of duplicate or non-firm observations.",
      "A large displayed amount can be canceled or updated before an order interacts with it. Other interest may be hidden or governed by venue-specific order instructions. Depth information can support analysis of visible market structure, but it is not a standing promise to any participant. Avoid claims that a given size “was available” unless the relevant data and order event establish that conclusion for the specified time and conditions.",
      "For comparisons, preserve security identifier, venue or consolidated scope, timestamp, price level, side, displayed size, and session. If the study uses depth within a ten-cent band, define whether the band is measured from midpoint, best price, or another reference. Predeclare how crossed quotes, missing levels, and stale records are treated. These choices make the result reproducible and prevent an arbitrary band from being selected after outcomes are known.",
      "Depth can be presented as a ladder rather than a single total: one row per price, side, and visible quantity. A ladder shows where size sits and whether a change comes from the best level or farther prices. It also allows another analyst to recompute a different band without requesting the raw feed again. Preserve the timestamp on each level because a snapshot assembled from asynchronous updates may not represent a simultaneous book.",
    ],
    "Create a depth table for two bid levels and two ask levels, specifying a price band and why its sum is not an execution guarantee.",
  ),
  makePage(
    measurementId,
    3,
    "Use activity measures without equating them with liquidity",
    [
      "Distinguish volume, turnover, and displayed depth.",
      "State the period and unit for activity statistics.",
      "Avoid using one proxy as a complete liquidity measure.",
    ],
    [
      "Trading volume counts shares or contracts traded during a defined period; turnover often relates trading activity to an outstanding or circulating amount under a stated convention. These measures describe completed activity, not resting interest available at a particular price. A security can have notable daily volume while activity is concentrated in short bursts or spread across many price levels and venues. State the period, unit, and source for every activity statistic.",
      "Volume does not establish how quickly a new order of a specific side and size could execute. It also does not reveal the spread, displayed depth, unfilled quantity, or price impact for that order. Conversely, a low-volume period can still contain a narrow quote or enough depth for a small trade. Use volume as one contextual measure and pair it with the dimensions that directly address the research question.",
      "A ratio such as turnover requires a denominator and population. Specify whether the denominator is shares outstanding, free float, or another quantity and whether repeated trading is counted. Ratios may be incomparable when conventions, periods, and security classes differ. A high ratio is not automatically proof of resilience or low cost. Preserve the calculation and explain what the numerator and denominator represent.",
      "Trade counts and average trade size have similar limits. Many small executions can create a high number of trades without demonstrating that a large order could be completed near the top quote. A few block trades can raise volume while leaving other times quiet. Report distributions or time-binned activity when relevant, and avoid using daily totals to imply that liquidity was continuous during the session.",
      "A balanced market description might report spread, depth at specified levels, activity over a defined window, and order-linked outcomes if available. Each field should retain its own units and caveats. NYSE's product descriptions distinguish quotes, order-book depth, trades, auctions, and historical data, underscoring that these evidence types are not interchangeable. The analyst should not collapse them into one score unless a validated method supports that transformation.",
      "When activity data are available only by day, do not claim they describe intraday availability at a particular event. If the question concerns a short interval, request time-binned trades or event-level records and disclose any gaps. Similarly, a volume figure from one venue should not be called market-wide activity without support for that coverage. Naming the aggregation level lets readers understand why an activity statistic is context, not a substitute for order-book evidence.",
    ],
    "Explain why a hypothetical 2-million-share daily volume figure cannot prove that a 5,000-share order could execute near the best quote.",
  ),
  makePage(
    measurementId,
    4,
    "Study price and depth recovery over time",
    [
      "Build a time series around a defined observation event.",
      "Measure spread and depth changes separately.",
      "Set recovery rules before examining the result.",
    ],
    [
      "A resiliency study needs an event definition and a consistent observation window. The event could be a hypothetical order, a volatility interval, an auction, or a market interruption, but the study must not assume a cause that the records do not show. Record the pre-event reference, event time, post-event sampling interval, and market scope. Use the same clock and source definitions across the entire series.",
      "Track price separation and displayed depth independently. A spread can return near its earlier value while quantities remain lower; depth can replenish at different prices while the midpoint moves. Decide whether the research question concerns price, displayed size, execution time, or several of these. If multiple dimensions matter, report a small set of separate series instead of an opaque combined liquidity score.",
      "Recovery requires a rule. A classroom method might define the reference spread as four cents and the tolerance as one cent, then ask when observations remain in that range for three consecutive samples. A separate depth rule could require displayed quantity within a specified band to return to a defined fraction of baseline. These thresholds are illustrative choices, not universal market standards. Disclose them before calculating.",
      "Sampling frequency affects what can be seen. Five-minute snapshots may skip a rapid widening and narrowing, while a tick-level record can show more events but also requires careful handling of timestamps, duplicates, and feed coverage. Do not interpolate a continuous path from sparse points without stating the method. If source latency differs across venues, apparent recovery order may be a data artifact.",
      "The result should describe the observed series: how far the measure moved from the baseline, what happened in the chosen interval, and whether the predeclared condition was met. It should not promise that the same pattern will recur or say that the market is permanently resilient. If the series ends before the threshold is met, report recovery as not observed within the window, not as impossible or certain later.",
      "A study can record elapsed time to first threshold crossing and time spent inside the range, but those are separate outcomes. If the measure crosses briefly and then leaves, a one-point crossing is not persistent recovery under a rule requiring consecutive observations. Preserve the full sequence and calculate each outcome from the declared interval. This prevents a selective screenshot from replacing the time-series evidence needed for a dynamic claim.",
      "The researcher should also separate the event window from the comparison window. If the baseline period is unusually calm or occurs in another session, an apparent return may be a consequence of changing reference conditions. Use a matched session where appropriate, justify the baseline, and test whether a reasonable alternative changes the classification. Report the full time span and keep event descriptions factual unless independent records establish a cause.",
    ],
    "Specify a pre-event baseline, post-event sampling interval, spread tolerance, depth rule, and minimum consecutive observations for a hypothetical recovery study.",
  ),
  makePage(
    measurementId,
    5,
    "Document data quality and measurement choices",
    [
      "Record the source product, coverage, and time convention.",
      "Handle missing and anomalous observations transparently.",
      "Make a liquidity analysis reproducible.",
    ],
    [
      "A measurement record should identify the data product, provider, venue coverage, fields, access date, timestamp convention, and whether observations are real-time or delayed. NYSE describes separate products for top-of-book, depth, trades, auction imbalances, and historical market data. The chosen source must match the measure. A top quote can support a spread calculation but cannot supply multiple depth levels if those fields are absent.",
      "Preserve raw observations before cleaning. Flag missing, stale, locked, or crossed quotes and state how the analysis handles each. Do not silently carry forward a previous price or remove an outlier after seeing its effect. If a clock is corrected, document the conversion and original timezone. These decisions can change spread, depth, and apparent recovery, so they are part of the method rather than routine housekeeping.",
      "Data from different venues or feeds may not have synchronized timestamps or identical definitions. Combining them requires a method that handles differences in coverage, price eligibility, and duplicate observations. If that method is unavailable, compare the sources separately. Never describe a venue-specific book as the entire national market, and do not assume that one vendor's consolidated data includes every class of interest.",
      "A reproducible study documents the instrument universe, sample period, market sessions, observation frequency, price bands, summary statistics, and exclusions. Retain code or formulas that transform quotes into spreads, depth totals, or recovery measures. Report sample size and show representative raw rows. A result should be independently checkable without relying on an undocumented spreadsheet or a chart whose inputs cannot be traced.",
      "The final interpretation should be proportional to measurement quality. If a provider's definition is unclear, mark the field provisional and ask for its data dictionary. If historical depth is unavailable, do not infer it from trade volume. If session coverage is incomplete, limit the statement to the observed interval. A transparent limitation preserves trust and identifies the next record needed to strengthen the analysis.",
      "Versioning matters when the source changes its fields, venue coverage, or timestamp treatment. Note the product version or documentation date where available, and retain the extraction timestamp. When a later dataset revises a record, preserve the original and the correction relationship. This audit trail is especially useful for a study of resiliency, where a small timing or coverage difference can change the apparent sequence of widening and recovery.",
      "An accompanying data dictionary should explain whether sizes are shares, contracts, round lots, or another unit, and whether prices are firm, indicative, or delayed under the product's terms. It should also describe aggregation and update behavior. If these definitions cannot be confirmed, document the uncertainty and avoid converting the values into a market-wide statement. A sound measurement begins with knowing what each field represents.",
    ],
    "Write a data-quality checklist with source, coverage, timestamps, missing-data rules, and one limitation for a depth study.",
  ),
];

const measurementQuestions: Omit<LessonQuestion, "id">[] = [
  {
    type: "multiple-choice",
    prompt: "What is the absolute spread for a $31.10 bid and $31.14 ask?",
    options: ["$0.04", "$0.02", "$31.12", "$62.24"],
    answer: "$0.04",
    explanation: "The ask minus the bid is $31.14 − $31.10 = $0.04.",
  },
  {
    type: "multiple-choice",
    prompt: "What does top-of-book data alone show?",
    options: ["Best displayed quote observations under the source scope", "Every depth level at every venue", "A guaranteed customer fill", "All hidden interest"],
    answer: "Best displayed quote observations under the source scope",
    explanation: "Top-of-book data do not establish full depth or all market interest.",
  },
  {
    type: "multiple-choice",
    prompt: "What should a depth total specify?",
    options: ["Side, price band, reference, source, and time", "Only the company name", "A predicted future price", "An annual coupon"],
    answer: "Side, price band, reference, source, and time",
    explanation: "The result depends on the levels and data scope included in the sum.",
  },
  {
    type: "multiple-choice",
    prompt: "What does trading volume directly count?",
    options: ["Completed activity over a stated period", "All unexecuted resting orders", "The amount available at one price now", "A guaranteed fill probability"],
    answer: "Completed activity over a stated period",
    explanation: "Volume is a historical activity measure, not a direct depth measure.",
  },
  {
    type: "multiple-choice",
    prompt: "Does high daily volume prove that a 5,000-share order can execute near the best quote?",
    options: ["No; volume does not show size-specific depth or timing", "Yes, always", "Yes, if the market is listed", "No, because volume is an invalid statistic"],
    answer: "No; volume does not show size-specific depth or timing",
    explanation: "Daily volume aggregates completed trades and cannot guarantee a particular order's execution conditions.",
  },
  {
    type: "multiple-choice",
    prompt: "How should recovery thresholds be selected?",
    options: ["Define them before evaluating the observations", "Choose whichever threshold shows recovery", "Use a different threshold per sample without disclosure", "Assume a full return to the exact baseline"],
    answer: "Define them before evaluating the observations",
    explanation: "Predeclared rules reduce outcome-driven interpretation.",
  },
  {
    type: "multiple-choice",
    prompt: "What does a five-minute snapshot series risk missing?",
    options: ["Changes that occur between the sampled times", "The instrument identifier", "The unit of a quoted spread", "The baseline definition"],
    answer: "Changes that occur between the sampled times",
    explanation: "Sparse sampling cannot reveal the continuous path between observations.",
  },
  {
    type: "multiple-choice",
    prompt: "What should be done with a stale or crossed quote in a study?",
    options: ["Flag it and apply a disclosed rule", "Silently replace it with a typical quote", "Treat it as a customer fill", "Delete it after seeing the results"],
    answer: "Flag it and apply a disclosed rule",
    explanation: "Anomalous data require a transparent predeclared handling method.",
  },
  {
    type: "multiple-choice",
    prompt: "Why are venue-specific and consolidated data not automatically interchangeable?",
    options: ["Their coverage and definitions can differ", "They always use different currencies", "One is always incorrect", "They contain the same orders by definition"],
    answer: "Their coverage and definitions can differ",
    explanation: "Scope and field definitions must be checked before combining or comparing sources.",
  },
  {
    type: "multiple-choice",
    prompt: "Which data source is needed for multiple displayed price levels?",
    options: ["A suitable depth-of-book source", "A last-trade value only", "A daily volume total only", "An issuer biography"],
    answer: "A suitable depth-of-book source",
    explanation: "Multiple price levels require data that actually report depth rather than only top-of-book or trades.",
  },
];

const caseId = "market-foundations-and-structure-chapter-7-lesson-3";
const casePages: LessonPage[] = [
  makePage(
    caseId,
    1,
    "Set up a fictional liquidity observation case",
    [
      "Separate stipulated snapshots from market history.",
      "Define baseline, event interval, and observed measures.",
      "Mark assumptions and missing evidence explicitly.",
    ],
    [
      "This classroom case uses a fictional company, Cedar Works, and invented prices. At 10:00, a hypothetical venue-specific snapshot shows a $49.98 bid for 500 shares and a $50.02 ask for 450 shares. At 10:01, another stipulated snapshot shows $49.94 bid for 100 and $50.06 ask for 120. At 10:03, a third shows $49.97 bid for 450 and $50.03 ask for 400. No real ticker, order, news event, or market record is involved.",
      "The exercise treats 10:00 as the reference observation, 10:01 as a stressed snapshot, and 10:03 as a later observation. That labeling is part of the scenario, not evidence that a specific event caused the changes. The exercise supplies no continuous quote feed, trade tape, participant identity, venue rule, or order event. State these boundaries before calculating and do not describe the figures as historical facts.",
      "The first measure is the absolute spread. At 10:00, $50.02 minus $49.98 equals $0.04. At 10:01, $50.06 minus $49.94 equals $0.12. At 10:03, $50.03 minus $49.97 equals $0.06. The spread widened in the middle snapshot and was narrower later, but remained two cents wider than the reference observation. These are observations at the three stated times only.",
      "The second measure is top-level displayed quantity on both sides, shown separately. At 10:00 the bid and ask total 950 shares; at 10:01 they total 220; at 10:03 they total 850. The sum is a classroom descriptive total, not a standard all-market depth measure. It combines opposing sides and only the top quote. Show each side as well so the aggregate does not hide an imbalance.",
      "The case can illustrate changing tightness and displayed top-level size, but it cannot establish a full depth profile, the quantity an order could execute, the cause of the observations, or continuous recovery. A proper interpretation will retain the timestamp sequence and ask what further data would be needed. Keep “later snapshot” distinct from “recovered market” until a predeclared rule and adequate time series support that characterization.",
      "Record each element's status: the price and size values are stipulated, spreads and totals are calculated, and any explanation of why they changed is unknown. That classification makes the scenario safer to reuse in class because the invented observations cannot be mistaken for an actual quote feed. If the lesson is adapted with new values, recalculate every dependent result and update the stated assumptions rather than copying the old conclusion.",
      "A second reader should be able to confirm the arithmetic without looking at the explanation: subtract bid from ask for each spread and add the two stated top sizes for the limited combined measure. Keep dollars per share separate from share counts. Do not treat the combined share total as money or as depth across all levels. Explicit units make the table easier to inspect and reduce the chance of a plausible but invalid comparison.",
    ],
    "Create a fact/assumption/derived-value/unknown table for the three snapshots before interpreting liquidity.",
    {
      examples: [{
        title: "Three stipulated Cedar Works snapshots",
        illustrative: true,
        steps: [
          "10:00 spread = $0.04; displayed top size = 500 bid and 450 ask.",
          "10:01 spread = $0.12; displayed top size = 100 bid and 120 ask.",
          "10:03 spread = $0.06; displayed top size = 450 bid and 400 ask.",
        ],
        conclusion: "The scenario shows snapshot changes, not their cause or a guaranteed execution outcome.",
      }],
    },
  ),
  makePage(
    caseId,
    2,
    "Calculate tightness and top-level size changes",
    [
      "Recalculate the spread for each stipulated timestamp.",
      "Compare bid and ask size without merging their meanings.",
      "Quantify changes relative to the stated baseline.",
    ],
    [
      "Use the same formula at every timestamp: quoted spread equals ask minus bid. The values are $0.04 at 10:00, $0.12 at 10:01, and $0.06 at 10:03. Relative to the initial four-cent spread, the middle observation is eight cents wider, or three times the initial spread. The later six-cent spread is two cents wider than baseline. These comparisons describe only the supplied snapshots.",
      "Keep sizes on each side. The bid falls from 500 shares at 10:00 to 100 at 10:01, a decrease of 400 shares or 80 percent relative to the initial displayed bid. The ask falls from 450 to 120, a decrease of 330 or about 73.3 percent. At 10:03, the displayed amounts are 450 bid and 400 ask. This is a later observation, not proof that the original orders returned.",
      "If a classroom task sums top-level quantities across sides, it obtains 950, 220, and 850 shares. The middle snapshot is 730 shares lower than baseline, while the later one is 100 shares lower. This aggregate is convenient for arithmetic but can hide side imbalance and does not include additional price levels. Always show the bid and ask values that produced it and label the sum as a limited top-quote indicator.",
      "A percentage change depends on its reference and formula. For example, spread increased by ($0.12 − $0.04) ÷ $0.04 = 200 percent above the baseline spread. It is also accurate to say the later spread is 50 percent wider than the baseline because ($0.06 − $0.04) ÷ $0.04 = 50 percent. State the arithmetic to prevent “three times” and “200 percent higher” from being mistaken for different observations.",
      "These measures do not reveal a cause. The snapshot differences could be associated with changing interest, a data update, market movement, or other conditions, but the case provides no evidence to choose among explanations. A student should report the calculated changes and request time-aligned quote and trade records if a causal account is required. Do not infer that a participant removed orders or that a trade caused the displayed movement.",
      "Check the arithmetic independently before writing the narrative. The best quotes remain centered at $50.00 in all three observations, but the bid and ask move farther apart at 10:01. The top-level quantity total falls from 950 to 220 and later rises to 850. The midpoint alone would miss the spread and displayed-size changes, while the combined size alone could conceal the difference between bid and ask. Show all measures side by side.",
    ],
    "Calculate all three spreads, the 10:01 percentage increase from baseline, and bid/ask size changes; state why those values are not full-book depth.",
    {
      tables: [{
        title: "Cedar Works top-quote calculations",
        headers: ["Time", "Bid / size", "Ask / size", "Spread", "Top sizes combined"],
        rows: [
          ["10:00", "$49.98 / 500", "$50.02 / 450", "$0.04", "950"],
          ["10:01", "$49.94 / 100", "$50.06 / 120", "$0.12", "220"],
          ["10:03", "$49.97 / 450", "$50.03 / 400", "$0.06", "850"],
        ],
      }],
    },
  ),
  makePage(
    caseId,
    3,
    "Explain what the snapshots can and cannot show",
    [
      "Separate visible quote evidence from executable quantity.",
      "Avoid inferring liquidity for a large order from top size.",
      "Name the additional data needed for a transaction claim.",
    ],
    [
      "A top-quote snapshot can support a statement about the displayed best bid, best ask, and their listed quantities at the recorded time, provided the source and instrument match. It cannot alone establish that those quantities remained available when a participant submitted an order. It also cannot show hidden interest, all venues, order priority, route decisions, or a completed fill. Keep the description attached to its timestamp and data scope.",
      "Suppose a hypothetical 700-share buy is considered against the 10:00 ask display of 450 shares. The snapshot does not show that 700 shares could execute at $50.02. It also does not establish that only 450 shares were available market-wide, because other levels or venues may exist. To assess a particular order, obtain suitable depth and order-event records; to establish actual execution, use order-linked fill evidence.",
      "The displayed midpoint stays $50.00 at each supplied time because the bid and ask remain symmetrically placed around it. That arithmetic does not mean market conditions were otherwise stable. Spreads and sizes changed substantially. A flat midpoint can coexist with wider quotes and less displayed size. Report all inputs separately rather than using midpoint stability as shorthand for unchanged liquidity.",
      "The 10:03 values are closer to the 10:00 spread and sizes than the 10:01 values, but the sample does not establish the path between them. The book might have changed repeatedly, or the observations could represent different feed updates. If the research question concerns recovery speed, request a denser time series with reliable clocks and a defined source. Three points are enough for a classroom comparison, not a detailed dynamic reconstruction.",
      "No cause should be attributed without evidence. The case does not identify an event, news item, order, market maker, or venue action. A conclusion such as “liquidity fell because sellers withdrew” would invent a causal mechanism. A supported description is narrower: “At 10:01, the supplied top quote had a wider spread and smaller displayed sizes than at 10:00.” Then state which observations or event records would be required to test possible explanations.",
      "The same caution applies to labels such as “thin,” “deep,” or “resilient.” They should be tied to a defined measure and comparison, not used as a broad quality judgment. The case supports relative differences among its supplied snapshots. It does not supply a market-wide threshold for what counts as good depth or a representative baseline for all securities. A learner should prefer a number and scope to an adjective without an operational definition.",
    ],
    "For a hypothetical 700-share buy at 10:00, write one supported quote statement, one unsupported execution claim, and the records needed to assess the latter.",
  ),
  makePage(
    caseId,
    4,
    "Evaluate partial recovery under a predeclared rule",
    [
      "Define baseline and recovery tolerance before calculating.",
      "Compare the later spread with baseline and stress values.",
      "Avoid equating one later snapshot with full resiliency.",
    ],
    [
      "Use a classroom rule chosen before inspecting the final observation: define spread recovery as returning to within one cent of the 10:00 baseline of $0.04. That would require a spread between $0.03 and $0.05. At 10:01 the spread is $0.12, outside the range; at 10:03 it is $0.06, still one cent above the upper boundary. Under this rule, recovery is not observed at the supplied later snapshot.",
      "A different calculation describes partial movement toward baseline. The excess spread above baseline rises from zero to eight cents at 10:01, then falls to two cents at 10:03. Six of the eight cents of widening have subsided, which is 75 percent of the temporary excess. This does not mean the market is “75 percent recovered” in every sense; it is a defined calculation for one spread measure under the scenario.",
      "Depth needs a separate rule. If the initial top-side sum is 950 shares, a hypothetical threshold of at least 90 percent of that amount would require 855 shares. The 10:03 sum of 850 falls five shares short, while the 10:01 sum is 220. This criterion is intentionally illustrative and a combined two-sided top-size total is not comprehensive depth. A study should normally preserve both sides and specify the selected price band.",
      "One observation cannot demonstrate persistence. Even if a measure met its threshold at 10:03, the case would need a requirement for consecutive samples or a defined duration to support stable recovery. The supplied snapshots are two minutes apart from the stressed point and omit intermediate data. Report “not observed under the stated rule in these samples,” not that recovery did or did not occur at every intervening moment.",
      "A threshold test also depends on measurement precision. If spread is rounded to cents before comparison, a value near the boundary may appear inside or outside the range differently from its raw value. Preserve source precision, apply the rule to the underlying observation, and round only for presentation. If only rounded quotes are provided, disclose that the classification is based on rounded data and may be sensitive to the omitted precision.",
      "The rule is descriptive, not predictive. A later spread or depth value cannot guarantee similar conditions for a future participant, and it does not establish why the values changed. If the purpose is to study resilience, collect a sufficiently dense, well-defined series around the event and test multiple dimensions. If the purpose is this exercise, show the threshold, arithmetic, sample limits, and conclusion together.",
    ],
    "Apply the one-cent spread recovery rule and a 90-percent top-size rule to the case; state why neither yields a universal resiliency verdict.",
    {
      examples: [{
        title: "Apply a stated recovery threshold",
        illustrative: true,
        steps: [
          "Baseline spread = $0.04; one-cent tolerance means $0.03 to $0.05.",
          "At 10:03 spread = $0.06, so the threshold is not met.",
          "Excess widening fell from $0.08 to $0.02, a 75% reduction in that measure.",
        ],
        conclusion: "This is partial movement under an illustrative rule, not a universal recovery rating.",
      }],
    },
  ),
  makePage(
    caseId,
    5,
    "Write an evidence-bounded liquidity case conclusion",
    [
      "Summarize measured changes and assumptions accurately.",
      "State missing records and the claims they limit.",
      "Request data matched to the research question.",
    ],
    [
      "A concise conclusion can say that the fictional top-quote spread widened from $0.04 at 10:00 to $0.12 at 10:01, then narrowed to $0.06 at 10:03. The top-level displayed sizes also declined and later increased in the supplied snapshots. These are stipulated classroom observations. The analysis does not report a real security, a verified venue, or actual customer orders. The scenario's teaching values should never be reused as market history.",
      "Under the predeclared one-cent tolerance, the later spread remains outside the baseline range, so the supplied sample does not meet that particular recovery rule. The reduction from eight cents of excess widening to two cents is a 75-percent decrease in the excess for this spread measure. Neither calculation establishes broad market recovery, the return of all depth, or an available execution for a participant.",
      "Important unknowns include full depth levels, consolidated market coverage, order submissions and fills, quote updates between snapshots, feed latency, and the cause of the changes. The top-size sum is not total market depth and the three observations do not make a continuous time series. Explicitly connecting each missing field to its limitation prevents a simple arithmetic result from becoming an unsupported market-quality finding.",
      "A targeted follow-up would request a time-aligned depth feed with its product definition, trade records for the interval, and order-event data if a participant's experience is the question. If studying recovery, specify the event and obtain observations at a frequency sufficient for the chosen threshold and persistence rule. NYSE provides separate data-product categories for quotes, depth, trades, and historical observations; request only the fields needed for the defined study.",
      "The final report should distinguish facts supplied by the scenario, computed values, assumptions, and unknowns. Another learner should be able to reproduce every spread and threshold result from the table. Avoid claiming that the market was fully liquid, illiquid, or resilient as a permanent condition. The evidence supports a time-bounded comparison of displayed quotes and a conditional threshold result—nothing more.",
      "A complete submission should include the selected recovery rule even if it is not met, as well as a brief note about why the rule was selected. Do not change the tolerance after seeing that $0.06 misses the one-cent range. If a second threshold is explored, label it as a sensitivity check and show both outcomes. This makes the exercise a lesson in transparent measurement rather than a search for a favorable label.",
      "Conclude with a statement of the intended scope, such as “the supplied venue-specific top quotes showed wider spreads and lower top-level sizes at 10:01 than at 10:00.” Then give the threshold result and list what the record cannot establish. Do not imply that the hypothetical order traded, that all venues behaved the same way, or that a later participant would face identical conditions. The conclusion should remain accurate if read without the surrounding classroom prompt.",
    ],
    "Draft a 120-word case conclusion with the three spreads, one recovery-rule result, two limitations, and a targeted data request.",
  ),
];

const caseQuestions: Omit<LessonQuestion, "id">[] = [
  {
    type: "multiple-choice",
    prompt: "What is the 10:00 spread in the Cedar Works case?",
    options: ["$0.04", "$0.08", "$0.12", "$50.00"],
    answer: "$0.04",
    explanation: "$50.02 ask minus $49.98 bid equals a $0.04 spread.",
  },
  {
    type: "multiple-choice",
    prompt: "What is the 10:01 spread?",
    options: ["$0.12", "$0.06", "$0.04", "$0.02"],
    answer: "$0.12",
    explanation: "$50.06 ask minus $49.94 bid equals $0.12.",
  },
  {
    type: "multiple-choice",
    prompt: "What does the 10:03 snapshot show relative to the 10:00 spread?",
    options: ["It is $0.02 wider", "It is $0.02 narrower", "It is unchanged", "It proves complete recovery"],
    answer: "It is $0.02 wider",
    explanation: "$0.06 at 10:03 is two cents wider than the $0.04 baseline.",
  },
  {
    type: "multiple-choice",
    prompt: "Under a one-cent tolerance around a $0.04 baseline, what range meets the spread recovery rule?",
    options: ["$0.03 to $0.05", "$0.04 to $0.12", "$0.00 to $0.01", "$0.05 to $0.12"],
    answer: "$0.03 to $0.05",
    explanation: "A one-cent tolerance on either side of $0.04 creates the stated range.",
  },
  {
    type: "multiple-choice",
    prompt: "Does the 10:03 spread meet that one-cent rule?",
    options: ["No; $0.06 is above the $0.05 limit", "Yes; it equals baseline", "Yes; any narrowing qualifies", "No; because spreads cannot recover"],
    answer: "No; $0.06 is above the $0.05 limit",
    explanation: "The predeclared range ends at $0.05, and the later observation is $0.06.",
  },
  {
    type: "multiple-choice",
    prompt: "What does the top-size sum of 950 shares at 10:00 represent in this exercise?",
    options: ["A limited sum of the displayed best bid and ask sizes", "Total market-wide depth", "A guaranteed fill of 950 shares", "The number of executed trades"],
    answer: "A limited sum of the displayed best bid and ask sizes",
    explanation: "It adds only the stated top-level quantities and is not full depth or a fill guarantee.",
  },
  {
    type: "multiple-choice",
    prompt: "Can the three snapshots establish the cause of the 10:01 widening?",
    options: ["No; no causal event or participant records are supplied", "Yes; lower size proves withdrawals", "Yes; the midpoint is stable", "No; because spread arithmetic is impossible"],
    answer: "No; no causal event or participant records are supplied",
    explanation: "The scenario supplies measurements but no evidence identifying a cause.",
  },
  {
    type: "multiple-choice",
    prompt: "What does a flat midpoint across the three snapshots prove?",
    options: ["Only that the calculated midpoint is unchanged in these inputs", "That liquidity is unchanged", "That all quantities can execute at midpoint", "That no trades occurred"],
    answer: "Only that the calculated midpoint is unchanged in these inputs",
    explanation: "The spread and sizes changed, so a stable midpoint does not establish stable liquidity.",
  },
  {
    type: "multiple-choice",
    prompt: "What data would help assess multiple displayed price levels?",
    options: ["A suitable depth-of-book source", "A midpoint only", "An issuer biography", "A daily close alone"],
    answer: "A suitable depth-of-book source",
    explanation: "Multiple levels require a source that reports the relevant order-book depth.",
  },
  {
    type: "multiple-choice",
    prompt: "How should the later observation be described if it does not meet the stated rule?",
    options: ["Recovery was not observed under that rule in the supplied samples", "The market never recovered", "The market was fully liquid", "The next order is guaranteed to fill"],
    answer: "Recovery was not observed under that rule in the supplied samples",
    explanation: "A bounded statement preserves both the rule and the limited observation window.",
  },
];

export const authoredMarketLiquidityLessons: AuthoredMarketLesson[] = [
  {
    courseId,
    lessonId: foundationsId,
    language: "en",
    pages: foundationsPages as AuthoredMarketLesson["pages"],
    questions: makeQuestions(foundationsId, foundationsQuestions),
  },
  {
    courseId,
    lessonId: measurementId,
    language: "en",
    pages: measurementPages as AuthoredMarketLesson["pages"],
    questions: makeQuestions(measurementId, measurementQuestions),
  },
  {
    courseId,
    lessonId: caseId,
    language: "en",
    pages: casePages as AuthoredMarketLesson["pages"],
    questions: makeQuestions(caseId, caseQuestions),
  },
];
