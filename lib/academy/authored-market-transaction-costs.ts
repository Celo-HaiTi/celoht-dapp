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
const costSources = [
  references.orderTypes,
  references.nyseMarketData,
  references.nyseTradingInfo,
];

function makePage(
  lessonId: string,
  number: number,
  title: string,
  objectives: string[],
  paragraphs: string[],
  exercise: string,
  sources = costSources,
  extras: Pick<LessonPage, "examples" | "tables" | "definitions"> = {},
): LessonPage {
  return {
    id: `${lessonId}-authored-page-${number}-en`,
    title,
    editorialStatus: "research_completed",
    learningObjectives: objectives,
    paragraphs,
    exercise,
    references: sources,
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

const practiceId = "market-foundations-and-structure-chapter-6-lesson-4";
const practicePages: LessonPage[] = [
  makePage(
    practiceId,
    1,
    "Define an execution-cost question before choosing a metric",
    [
      "Separate the research question from a preferred outcome.",
      "Identify the order, market, time, and participant scope.",
      "Choose measures only after their purpose is clear.",
    ],
    [
      "An execution-cost analysis begins by stating what it is meant to measure. A question about explicit charges differs from one about the price paid relative to a market benchmark, and both differ from a question about total implementation cost. The term “cost” is not self-defining. Write a one-sentence research question before selecting data or calculating a result. For example, ask how a hypothetical buy's execution price compared with a contemporaneous midpoint, excluding commissions and other charges.",
      "The scope should specify instrument, side, quantity, order type, time interval, market session, and the entity or route being studied. If two orders differ on these dimensions, a simple comparison may reflect different conditions rather than different execution quality. State whether the sample includes submitted, accepted, filled, and unfilled orders. A study of completed fills alone cannot describe outcomes for orders that did not execute, and excluding those orders can change the interpretation.",
      "Metrics answer narrower questions than broad phrases suggest. A quoted spread describes the distance between displayed bid and ask under a particular source and timestamp. An execution-to-benchmark difference compares a fill with a selected reference. A commission or fee is an explicit charge when supported by a transaction record or applicable schedule. A combined amount is meaningful only if its included components, units, and calculation are named.",
      "The available data also set a boundary. NYSE describes separate products for top-of-book quotes, depth of book, trades, auction imbalances, and historical tick-by-tick records. Those are different observations, and access to one does not mean the others are present. A broker confirmation can establish an order-linked fill or charge, while market data can contextualize a benchmark. Map every claim to a source that can support it.",
      "Avoid deciding in advance that a particular route, venue, or order type is best. A cost study can describe outcomes under a method; a causal or legal conclusion requires additional design, evidence, and standards. Record assumptions before calculation and mark missing fields instead of substituting typical values. A well-scoped question may yield a limited answer, but it prevents a polished spreadsheet from converting incomplete observations into a stronger claim than the records justify.",
      "A practical scope statement also identifies the intended audience and decision. A classroom exercise can use stipulated values to teach arithmetic; an operational review needs authenticated records; and a regulatory analysis needs the relevant jurisdiction and standard. These uses should not be blended. Label fictional inputs at the point where they appear, preserve source dates, and state whether conclusions are descriptive, comparative, or causal. This makes later review more efficient because the reader knows what evidence threshold applies.",
    ],
    "Write one research question and list its instrument, side, order size, session, time interval, cost definition, and excluded components.",
    costSources,
    {
      definitions: [
        { term: "Explicit charge", explanation: "A separately stated commission, fee, or tax supported by a transaction-specific or applicable source." },
        { term: "Benchmark-relative measure", explanation: "A comparison between an execution and a named reference price under a stated time and sign convention." },
      ],
    },
  ),
  makePage(
    practiceId,
    2,
    "Match benchmarks to the order and timestamp",
    [
      "Distinguish a quote benchmark from an execution price.",
      "Explain how benchmark timing changes the question.",
      "Preserve market-data source and session conditions.",
    ],
    [
      "A benchmark is a comparison reference, not a price promise. A midpoint is calculated from a matched bid and ask; an arrival price is a reference observed when an order reaches a defined point in the process; a decision price is tied to when an investment decision is made. Each can answer a different question. The analyst must name the reference, timestamp rule, source, and formula before inspecting results.",
      "For example, comparing a buy fill with the midpoint at order receipt can describe its difference from the displayed two-sided market at that time. Comparing it with a midpoint at execution describes a different moment, after market conditions may have changed. Neither choice is automatically correct for every study. If the timestamp is delayed, the quote is stale, or the security identifiers do not match, the calculated difference may not measure the intended relationship.",
      "Order side matters. A buyer's execution above a chosen reference is a higher price relative to that reference; a seller's execution below it is likewise lower. Some formal measures encode direction with a sign multiplier, while a classroom comparison can state the direction in words. Do not mix conventions across observations. Write the formula and define what a positive and negative result mean before aggregating multiple buys and sells.",
      "Market session and quote scope are also part of benchmark matching. NYSE's trading information distinguishes pre-opening, early, core, late, and other product-specific sessions. A quote in one session should not silently be treated as equivalent to a quote in another. Exchange-specific hours and eligibility can vary by security and market. For a real comparison, retain the applicable calendar and source definitions rather than relying on a generic clock time.",
      "A useful audit record stores the raw bid, ask, sizes, feed or venue, timestamp and time zone, order receipt and execution events, benchmark formula, and any transformations. Keep the original values beside derived fields so another analyst can reproduce the selection. If more than one defensible benchmark exists, report a clearly labeled sensitivity analysis instead of choosing whichever produces a preferred result after the fact.",
      "Do not replace an unavailable event time with the nearest convenient quote unless the method explicitly allows it. A quote five seconds before receipt and one at receipt may represent different market conditions, especially around fast price changes. If a source only supplies minute bars, explain that the benchmark is interval-based rather than an exact arrival observation. Time precision should match the question and the granularity of the data.",
    ],
    "For a hypothetical buy fill at $24.06, compare it with a $24.00 arrival midpoint and a $24.03 execution-time midpoint; state what each comparison can establish.",
    costSources,
    {
      tables: [{
        title: "Benchmark selection record",
        headers: ["Reference", "Time rule", "Question answered", "Limitation"],
        rows: [
          ["Arrival midpoint", "Matched quote at order receipt", "Difference from displayed market at arrival", "Not necessarily an executable price"],
          ["Execution midpoint", "Matched quote at fill time", "Difference from displayed market at execution", "May not reflect conditions when decision was made"],
          ["Decision reference", "Defined decision timestamp", "Difference from a pre-specified decision point", "Requires reliable decision-time records"],
        ],
      }],
    },
  ),
  makePage(
    practiceId,
    3,
    "Calculate a side-aware price difference",
    [
      "Calculate an illustrative buy-side benchmark difference.",
      "Keep per-share and order-level units separate.",
      "Avoid extending arithmetic into a broader verdict.",
    ],
    [
      "Use a fictional security and a single hypothetical buy fill: 80 shares at $24.06. The matched arrival quote is $23.98 bid and $24.02 ask, so its midpoint is ($23.98 + $24.02) ÷ 2 = $24.00. Under the stated classroom convention, execution minus arrival midpoint is $24.06 − $24.00 = $0.06 per share. This reports a price difference relative to a reference, not a guaranteed alternative execution.",
      "Multiply the per-share difference by the confirmed executed quantity: $0.06 × 80 = $4.80. Label the result “benchmark-relative price amount” and identify it as a hypothetical buy-side comparison. If only 50 shares had filled, the corresponding calculation would use 50, while the unfilled 30 shares would remain unpriced in the execution record. Do not apply a fill's price difference to an unexecuted remainder.",
      "An alternative sign convention could subtract execution from benchmark, producing negative six cents per share and negative $4.80 for the same buy. The underlying comparison has not changed; only the sign convention has. A report should define its rule at the start and apply it consistently. When combining buys and sells, preserve order side and quantity so positive and negative values do not cancel in a way that hides their meanings.",
      "The calculation assumes that the quote is a valid, simultaneous two-sided observation for the correct instrument and time, and that the stated fill is reliable. It does not establish that the midpoint was available for 80 shares, that another route would have achieved it, or that the fill was unreasonable. Further conclusions require a defined standard, suitable market data, and the relevant order and routing evidence.",
      "The case deliberately excludes commissions, exchange fees, taxes, price impact beyond the selected reference, and later price movement. Those items must be added only if the question includes them and reliable data exist. If an exercise asks for a full cost figure but provides only the fill and quote, show the supported $4.80 comparison and list the missing inputs. Never turn an unknown component into zero just to complete a total.",
      "When aggregating several fills, calculate the difference at the fill level using the correct benchmark time and executed shares, then show how the order-level total was derived. Do not multiply a rounded average difference by the requested order size if some shares never executed. If benchmarks vary by fill, preserve those rows rather than forcing them into one reference. This detail makes partial-fill arithmetic auditable and avoids assigning a price outcome to unfilled quantity.",
    ],
    "Recalculate the per-share and order-level comparison for the hypothetical buy and explain why the 20 unfilled shares receive no price-difference amount.",
    costSources,
    {
      examples: [{
        title: "A buy fill relative to arrival midpoint",
        illustrative: true,
        steps: [
          "Arrival midpoint = ($23.98 + $24.02) ÷ 2 = $24.00.",
          "Per-share difference = $24.06 execution − $24.00 benchmark = $0.06.",
          "Order-level amount = $0.06 × 80 executed shares = $4.80.",
        ],
        conclusion: "This is a stipulated benchmark comparison before fees, not an all-in cost or execution-quality finding.",
      }],
    },
  ),
  makePage(
    practiceId,
    4,
    "Separate quoted, explicit, and other cost components",
    [
      "Keep spread, benchmark differences, and charges distinct.",
      "Prevent duplicate counting when combining components.",
      "Name unavailable costs without treating them as zero.",
    ],
    [
      "A quoted spread is ask minus bid for a matched quote. It describes displayed separation at a particular time and scope; it is not automatically a fee paid by a specific customer. A benchmark-relative price amount compares an execution with a reference. A commission or exchange charge is an explicit amount when a reliable record supports it. These measures relate to transaction conditions but answer different questions and should occupy separate rows in an analysis.",
      "Combining components requires care to avoid double counting. If an execution metric already includes a price difference relative to a benchmark, do not add the entire quoted spread again without explaining the analytical reason. A quoted spread may be reported as market context, while an execution difference may be part of a cost estimate; adding both as if they were independent customer charges can misstate the result. Define each term and its role before summing.",
      "A hypothetical table might list a $4.80 buy-side benchmark difference, a stipulated $1.20 commission, and unknown exchange or regulatory charges. The sum of the two known items is $6.00 for those components only. It is not necessarily the total transaction cost. If the question concerns explicit charges alone, the $4.80 price comparison should not be included as a fee. The intended measure determines what belongs in the total.",
      "Source records should be matched to the transaction date and account conditions. A public fee schedule may describe a general tariff but not a negotiated account arrangement. A confirmation may show customer charges but may not contain the market benchmark needed for a price comparison. NYSE data products distinguish top-of-book, depth, trades, and auction information; select the data that fit the claim instead of treating a single feed as a complete cost ledger.",
      "A transparent report labels included, excluded, and unknown items and gives the source, unit, and formula for each. If a cost component is unavailable, state that it was not calculated. If a subtotal includes only two categories, call it a two-component subtotal. This approach supports correction when better evidence arrives and prevents a precise-looking number from being misread as a complete account charge or a universal comparison.",
      "A useful review asks whether a third party could independently recreate every row, whether the same category has been counted twice, and whether the title accurately describes the total. If changing one assumption alters the result, state that sensitivity. When components come from different systems, retain the account, market, and date match. A clear table is not only presentation; it is a control against arithmetic and classification errors.",
    ],
    "Build a three-row table for the hypothetical $4.80 benchmark difference, $1.20 commission, and unknown charges; label the supported subtotal precisely.",
    costSources,
  ),
  makePage(
    practiceId,
    5,
    "Build a reproducible cost comparison",
    [
      "Document inputs and methods for another reviewer.",
      "Separate a descriptive result from a causal claim.",
      "Use a bounded conclusion and targeted evidence request.",
    ],
    [
      "A reproducible comparison begins with a versioned data record. Preserve the instrument identifier, order side and type, accepted quantity, executed quantity, fill prices, order events, fee evidence, quote source, timestamps, and market session. Include the data extraction date and any time-zone normalization. Never overwrite raw observations with rounded values. Keep transformations and assumptions in separate fields so a reviewer can trace every reported figure to an input.",
      "Apply the same definitions to every order in a sample. If one observation uses an arrival midpoint and another uses a daily close, the resulting averages are not directly comparable. State how partial fills are weighted, how canceled or unfilled orders are treated, and how missing quotes are handled. Report sample size and the period studied. A mean without dispersion or sample context can conceal outliers, changing market regimes, or selection effects.",
      "Descriptive comparisons do not by themselves establish causation. A lower benchmark difference for one group may be associated with instrument mix, order size, volatility, time of day, order type, or other factors. A claim that a particular broker or venue caused an outcome needs a research design that addresses those differences and a standard that fits the question. State what the observed data show before offering any interpretation.",
      "The conclusion should mirror the method. A bounded statement might say that, for the supplied hypothetical 80-share buy, the stipulated fill was six cents per share above the arrival midpoint, or $4.80 across executed shares, before fees. It should then note that the case omits actual alternative quotes, routing messages, and all other charges. This wording is useful without claiming a best execution result or full cost.",
      "End with a targeted request. If the benchmark timestamp is uncertain, request order-receipt events; if fees are missing, request the transaction-specific charge record; if depth is relevant, obtain an appropriate order-book source and its field definitions. Do not ask for “more market data” without specifying the needed fields and interval. A good comparison is reproducible, limited to its evidence, and explicit about what would change its conclusion.",
      "The memo should preserve enough context for future updates: the extraction date, source version, applicable market session, and any later corrections. If a fee schedule or venue definition changes, the revised analysis should say which version was used. Keep the raw record separate from the analyst's conclusion so another reviewer can rerun the calculation without treating prose as source data. These habits are useful even when the exercise is purely hypothetical.",
    ],
    "Draft a short cost-comparison note containing the question, formula, result, two exclusions, one limitation, and the exact next data request.",
    costSources,
  ),
];

const practiceQuestions: Omit<LessonQuestion, "id">[] = [
  {
    type: "multiple-choice",
    prompt: "What should an execution-cost analysis define first?",
    options: ["The research question and cost scope", "The desired conclusion", "The largest reported fee", "A broker ranking"],
    answer: "The research question and cost scope",
    explanation: "The question determines which records, benchmark, and cost components are relevant.",
  },
  {
    type: "multiple-choice",
    prompt: "What does a midpoint represent?",
    options: ["An arithmetic reference from a matched bid and ask", "A guaranteed execution price", "A customer fee", "The total depth of every venue"],
    answer: "An arithmetic reference from a matched bid and ask",
    explanation: "A midpoint is calculated from the quote and is not necessarily executable.",
  },
  {
    type: "multiple-choice",
    prompt: "A hypothetical buy fills at $24.06 against a $24.00 arrival midpoint. What is execution minus benchmark?",
    options: ["+$0.06 per share", "-$0.06 per share", "$0.00", "$48.06 per share"],
    answer: "+$0.06 per share",
    explanation: "$24.06 − $24.00 equals positive $0.06 per share under the stated formula.",
  },
  {
    type: "multiple-choice",
    prompt: "For an 80-share confirmed fill with a $0.06 difference per share, what is the order-level amount?",
    options: ["$4.80", "$0.06", "$80.06", "$480"],
    answer: "$4.80",
    explanation: "$0.06 multiplied by 80 executed shares equals $4.80.",
  },
  {
    type: "multiple-choice",
    prompt: "Should an execution price be assigned to an unfilled remainder?",
    options: ["No; it remains unexecuted unless later evidence shows a fill", "Yes, use the displayed midpoint", "Yes, use the final quote", "Yes, use the filled shares' average"],
    answer: "No; it remains unexecuted unless later evidence shows a fill",
    explanation: "A benchmark difference applies to confirmed executed quantity, not an unfilled balance.",
  },
  {
    type: "multiple-choice",
    prompt: "What changes if the analyst reverses the subtraction formula?",
    options: ["The sign changes and the convention must be disclosed", "The underlying prices change", "The fee becomes zero", "The order quantity doubles"],
    answer: "The sign changes and the convention must be disclosed",
    explanation: "Benchmark minus execution reverses the sign relative to execution minus benchmark.",
  },
  {
    type: "multiple-choice",
    prompt: "How should an unknown fee be represented?",
    options: ["As unknown or not calculated, not as zero", "As a typical fee", "As the quoted spread", "As the midpoint"],
    answer: "As unknown or not calculated, not as zero",
    explanation: "Missing evidence does not establish that no charge was incurred.",
  },
  {
    type: "multiple-choice",
    prompt: "What is a quoted spread?",
    options: ["Ask minus bid for a matched quote", "The total amount charged to a customer", "A guaranteed execution price", "The sum of every market fee"],
    answer: "Ask minus bid for a matched quote",
    explanation: "The quoted spread describes displayed price separation at a specific time and scope.",
  },
  {
    type: "multiple-choice",
    prompt: "Does a lower observed benchmark difference alone prove a venue caused better execution?",
    options: ["No; order mix and market conditions may differ", "Yes, in all samples", "Yes, if the sample has two orders", "No, because benchmarks cannot be calculated"],
    answer: "No; order mix and market conditions may differ",
    explanation: "Causal claims require a suitable design and attention to confounding factors.",
  },
  {
    type: "multiple-choice",
    prompt: "What makes a cost comparison reproducible?",
    options: ["Preserved inputs, timestamps, formulas, and assumptions", "A rounded final number only", "A broker's marketing label", "A quote without a source"],
    answer: "Preserved inputs, timestamps, formulas, and assumptions",
    explanation: "A reviewer needs the underlying evidence and method to recreate the result.",
  },
];

const checkId = "market-foundations-and-structure-chapter-6-lesson-5";
const checkPages: LessonPage[] = [
  makePage(
    checkId,
    1,
    "Classify quoted, benchmark, and explicit cost measures",
    [
      "Match each measure to the evidence it describes.",
      "Distinguish a market observation from a customer charge.",
      "Use accurate labels for partial totals.",
    ],
    [
      "A quoted spread is computed from a matched ask and bid and describes displayed price separation at a particular time and source scope. It is not automatically a fee paid by a customer. A benchmark-relative price amount compares an execution with a selected reference such as an arrival midpoint. An explicit charge is a commission, fee, or tax established by suitable transaction evidence. These terms should not be used interchangeably, even when they are discussed together in one report.",
      "A benchmark-relative amount depends on which reference was selected, when it was observed, and how the formula handles order side. A buyer's execution above a chosen midpoint is a positive difference under an execution-minus-benchmark convention. A reversed formula produces the opposite sign. Neither result alone shows whether the midpoint was available for the full size or whether another route would have produced a different execution.",
      "Explicit charges require their own source. A statement or confirmation may record a fee for a particular transaction; a public schedule can describe standard charges but may not establish the terms of a specific account. If the record omits a fee, classify it as unknown rather than assuming it is zero. Keep charges separate from price comparisons so a subtotal does not appear to be a broker invoice.",
      "A partial subtotal must identify its components. If a hypothetical analysis adds a $4.80 benchmark-relative amount and a $1.20 stipulated commission, call the result a $6.00 subtotal of those two inputs. Do not call it all-in cost when exchange charges, taxes, market impact, or the choice of benchmark remain unresolved. The label should make the scope visible without requiring the reader to infer it from a footnote.",
      "Before interpreting any reported figure, inspect its units and denominator. Per-share values, order-level dollars, basis points, and percentages of notional answer different questions. A percentage requires a defined denominator and rounding rule. A sample average requires a clear weighting method and treatment of partial fills. A technically correct figure can still mislead if the label hides its units, population, or excluded items.",
      "For example, a per-share amount should not be compared directly with a fixed dollar commission without stating the quantity that converts one into the other. Likewise, a percentage of notional is not the same as a percentage of benchmark value if those bases differ. Put the formula beside the answer and check that units cancel as intended. A dimensional check often catches an error before a result is interpreted.",
    ],
    "Classify five supplied items as quoted measure, benchmark comparison, explicit charge, derived subtotal, or unknown, and state what evidence supports each.",
    costSources,
    {
      definitions: [
        { term: "Quoted spread", explanation: "The ask minus the bid for a matched two-sided quote, in its stated market and time scope." },
        { term: "Partial subtotal", explanation: "A sum of identified components that excludes any unmeasured or unsupported cost categories." },
      ],
    },
  ),
  makePage(
    checkId,
    2,
    "Align side, size, and timing before comparing orders",
    [
      "Use compatible observations for benchmark arithmetic.",
      "Account for order side and executed quantity.",
      "Avoid comparing unlike orders as if they were matched.",
    ],
    [
      "Suppose a fictional buy order executes 40 shares at $17.12. A quote at order receipt is $17.08 bid and $17.10 ask, giving a $17.09 midpoint. Under execution minus midpoint, the difference is positive $0.03 per share and $1.20 across the 40 confirmed shares. This calculation is meaningful only if the quote and fill refer to the same instrument and the stated time rule is applied consistently.",
      "If a sell order is included, do not apply the buy-side narrative without considering direction. A sell execution below a selected reference is lower than that reference. A signed metric may encode that result with a particular convention; a verbal report should explain the side and sign plainly. When combining orders, retain side labels and executed quantity rather than allowing a pooled mean to conceal whether positive amounts refer to buys or sells.",
      "Order size also matters. A 40-share fill cannot be compared directly with a 4,000-share order using only the top quote, because the larger order may interact with multiple price levels or remain partly unfilled. NYSE market-data products distinguish top-of-book from depth-of-book data, illustrating why the top quote alone is not a full size-specific market record. State the source and available depth when the research question depends on quantity.",
      "Timing mismatches can create false comparisons. A midpoint at decision time, order receipt, and execution time may differ, and these references answer different questions. Preserve the exact timestamp, time zone, market session, and source. If a feed is delayed or an order clock cannot be aligned, mark the comparison as provisional. Do not silently pair a stale quote with a later fill because both prices look plausible.",
      "A matched comparison should control or stratify for instrument, side, size, order type, session, and time period wherever possible. If the groups cannot be matched, disclose the differences and avoid causal language. A descriptive result can still be useful, but a difference may reflect volatility, liquidity, order selection, or the mix of securities rather than a provider's handling. Explain what the data support and what the design cannot establish.",
      "A comparison table can make mismatches visible by placing relevant attributes in columns before the outcome measure. Mark unmatched cases instead of silently excluding them, then disclose the exclusion rule and resulting sample size. If a group has only a few observations, do not imply that its average represents a stable population pattern. A sound comparison reports both the calculation and the design limits that determine how far interpretation can go.",
    ],
    "Calculate the $0.03 buy-side difference and $1.20 order amount, then name four attributes needed to compare it with another order.",
    costSources,
    {
      examples: [{
        title: "Respect side, quantity, and benchmark",
        illustrative: true,
        steps: [
          "Matched arrival midpoint = ($17.08 + $17.10) ÷ 2 = $17.09.",
          "Buy difference = $17.12 − $17.09 = +$0.03 per executed share.",
          "For 40 confirmed shares, the amount is $0.03 × 40 = $1.20.",
        ],
        conclusion: "The calculation excludes unfilled shares, explicit charges, and all other benchmark limitations.",
      }],
    },
  ),
  makePage(
    checkId,
    3,
    "Identify incomplete samples and measurement limits",
    [
      "Recognize how missing orders can alter a sample.",
      "Separate volume from size-specific liquidity evidence.",
      "Report uncertainty in averages and distributions.",
    ],
    [
      "A dataset containing only completed orders omits orders that expired, were canceled, rejected, or remained open. Those outcomes may matter to the research question, especially when comparing time to execution or unfilled quantity. Report how many orders entered the sample and how many were excluded for each reason. If inclusion depends on a later fill, state the selection rule and explain why it limits conclusions about all submitted orders.",
      "Aggregate trading volume is not the same as liquidity available to a particular order. High volume can be spread across time, prices, venues, or many small trades; it does not guarantee that a large order could execute immediately near the displayed quote. Low volume alone also does not determine the cost of a specific trade. Use data with appropriate size, depth, timing, and order conditions instead of treating a single activity total as a complete liquidity measure.",
      "A mean can hide variation. Report sample size and, where useful, a median, range, or percentile alongside an average. Explain whether partial fills are weighted by shares or by order. Show how missing quotes, extreme values, and corrections are handled. These decisions can materially affect results. A summary should describe the observed distribution, not just offer one polished number that may conceal distinct order and market conditions.",
      "Data can be inconsistent in scope. One feed may be venue-specific while another is consolidated; one record may provide top-of-book only, while another includes multiple depth levels. Different clocks can make snapshots appear simultaneous when they are not. Preserve original definitions and avoid manufacturing a continuous sequence from sparse records. If scopes do not match, report the datasets separately or explain the conversion method and its limits.",
      "Uncertainty should be visible rather than buried in generic caveats. State which observations are absent, how their absence changes the analysis, and what would be needed to resolve it. If the data lack rejected orders, do not conclude that every submitted order was eligible. If no depth is supplied, do not state that the full size was available at the top price. An explicit limitation is more accurate than extrapolating beyond the sample.",
      "Missingness may also be systematic. If only accepted orders appear in an export, rejected instructions may be excluded by design; if only fills appear, unfilled orders may be absent. Ask how the data were produced and which event statuses are represented. Without that context, a seemingly complete file may describe a selected subset. Record the selection process before interpreting rates or comparing different providers' datasets.",
    ],
    "Write a sampling note for a dataset that includes only filled orders and lacks depth records; state two conclusions it cannot support.",
  ),
  makePage(
    checkId,
    4,
    "Detect double counting and unsupported total-cost claims",
    [
      "Keep benchmark effects separate from explicit charges.",
      "Review whether each component overlaps another measure.",
      "Use a defined all-in scope only when evidence supports it.",
    ],
    [
      "A common error is adding every available number together because each is related to trading. A quoted spread is market context, an execution-to-benchmark difference is a price comparison, and a commission is a charge. They may overlap conceptually or serve different roles. Before summing, describe why each component belongs in the chosen measure and confirm that the same price effect has not already been captured inside another calculation.",
      "An overlap check should trace each component back to its formula. If a benchmark is already constructed from the bid and ask, adding the full quoted spread as an extra cost may double count part of the price relationship. This is not a universal prohibition: a study may report both measures for different purposes. The analyst must explain their relationship and avoid presenting parallel descriptions as independent charges.",
      "A defensible cost table names each row, its source, formula, unit, and status. Mark values as observed, stipulated, derived, or unknown. A hypothetical $1.20 commission added to a $4.80 reference-relative amount yields a $6.00 two-component subtotal, not necessarily total cost. If the measure intentionally excludes taxes or other fees, list them. If a purported charge comes only from a general schedule, do not present it as a confirmed account-specific amount.",
      "A total-cost claim needs a declared definition and data for every included component. “All-in” may require more than explicit commissions, depending on the research question and method. Market impact, price movement, taxes, exchange fees, and a later offsetting trade may be included in some analyses and excluded in others. State the intended horizon and whether costs are gross, net, per share, per order, or normalized by notional.",
      "A denominator can also create a misleading percentage. Dividing a subtotal by gross notional yields a ratio for those chosen components, not a universal fee rate. Report both the numerator and denominator and preserve the original dollar values. Avoid comparing a partial subtotal for one order with a complete cost measure for another. Use a consistent formula or clearly separate categories that are not comparable.",
      "When evidence is incomplete, report what can be calculated and leave the rest unresolved. Do not infer a missing amount from another customer, a generic fee page, or a typical market convention. Request the transaction confirmation, account-specific schedule, market data, or order history appropriate to the missing component. This method protects readers from treating a partial estimate as a settled charge or a final judgment about execution quality.",
    ],
    "Audit a proposed total made from a spread, a benchmark difference, and a commission; identify possible overlap and the source needed for each component.",
  ),
  makePage(
    checkId,
    5,
    "Write an evidence-bounded cost conclusion",
    [
      "State the metric and calculation without overclaiming.",
      "Identify material exclusions and source limitations.",
      "Name the next evidence needed to answer the question.",
    ],
    [
      "A well-formed conclusion starts with the scope: the instrument, side, quantity, order period, data source, and metric. It gives the formula and units before interpreting the result. For example, “For 40 stipulated buy shares, execution minus the matched arrival midpoint was three cents per share, or $1.20 across executed quantity.” This sentence is precise because it names the direction, denominator, and benchmark instead of using an undefined label such as “bad fill.”",
      "The next sentence should distinguish the calculation from a broader conclusion. The stated difference does not show that the midpoint was executable for the order, that an alternative route was available, or that a rule was violated. It does not include fees unless the analysis explicitly adds supported charge records. A benchmark can help compare a fill with a defined market observation, but it does not answer every question about quality, fairness, or causation.",
      "List exclusions that materially limit interpretation. These may include unfilled shares, missing depth, delayed quotes, account-specific fees, market impact, or a benchmark timestamp that cannot be verified. Name the source gap and explain its effect. Avoid an undifferentiated disclaimer that says “results may vary”; a useful limitation tells the reader which conclusion is unsupported and what information would be required.",
      "Use targeted next steps. Request order event history when receipt time is uncertain, depth or trade data when size interaction matters, and transaction-specific records when charges are in question. NYSE's data-product descriptions distinguish feeds and historical products, so cite the actual product and field definition used. A request should be narrow enough that the custodian can identify the record and the analyst can later test whether it resolves the stated gap.",
      "An evidence-bounded result remains valuable even when incomplete. It reports what is known, what was calculated, what was assumed, and what remains unknown. It also avoids turning an educational exercise into a personalized recommendation or legal assessment. Before publication, verify arithmetic, sign, units, sample inclusion, and source dates. A second reviewer should be able to reproduce the result and see exactly where its interpretation must stop.",
      "The final check is not merely whether the number is mathematically correct; it is whether the label and conclusion match the evidence. Verify that every amount is tied to executed quantity, every benchmark has a time rule, and every charge has an applicable source. If a claim cannot be reproduced from the cited records, narrow it or mark it unresolved. This standard protects the educational material from teaching confident but unsupported conclusions.",
    ],
    "Draft a three-sentence conclusion that includes the metric, result, two limits, and one specific evidence request.",
  ),
];

const checkQuestions: Omit<LessonQuestion, "id">[] = [
  {
    type: "multiple-choice",
    prompt: "What does a quoted spread measure?",
    options: ["Ask minus bid for a matched quote", "A confirmed customer commission", "The total cost of every trade", "The full quantity all venues can execute"],
    answer: "Ask minus bid for a matched quote",
    explanation: "The quoted spread describes displayed price separation at a particular time and scope.",
  },
  {
    type: "multiple-choice",
    prompt: "What is required to interpret a benchmark-relative amount?",
    options: ["A named reference, timing rule, side, and formula", "A market prediction", "A fee schedule only", "A security's daily volume only"],
    answer: "A named reference, timing rule, side, and formula",
    explanation: "Benchmark and sign conventions determine what the calculated difference means.",
  },
  {
    type: "multiple-choice",
    prompt: "A buy fill is $17.12 and its arrival midpoint is $17.09. Under execution minus benchmark, what is the difference?",
    options: ["+$0.03 per share", "-$0.03 per share", "$0", "$34.21 per share"],
    answer: "+$0.03 per share",
    explanation: "$17.12 minus $17.09 equals positive $0.03 under the stated formula.",
  },
  {
    type: "multiple-choice",
    prompt: "For 40 confirmed shares with a $0.03 difference per share, what is the order-level amount?",
    options: ["$1.20", "$0.03", "$40.03", "$120"],
    answer: "$1.20",
    explanation: "The per-share difference multiplied by executed quantity is $1.20.",
  },
  {
    type: "multiple-choice",
    prompt: "Does high aggregate volume guarantee that a large order can execute near the top quote?",
    options: ["No; volume does not establish size-specific depth or timing", "Yes, for every order", "Yes, if the market is open", "No, because volume is never useful"],
    answer: "No; volume does not establish size-specific depth or timing",
    explanation: "Volume is an activity measure and does not by itself show available depth for a particular order.",
  },
  {
    type: "multiple-choice",
    prompt: "How should an unavailable fee be handled?",
    options: ["Mark it unknown or not calculated", "Treat it as zero", "Replace it with a typical fee", "Count the spread as the fee"],
    answer: "Mark it unknown or not calculated",
    explanation: "Missing records do not establish that no charge was incurred.",
  },
  {
    type: "multiple-choice",
    prompt: "What must be checked before combining a spread and a benchmark difference?",
    options: ["Whether they overlap or serve distinct stated purposes", "Whether they have the same number of decimal places", "Whether the order has a ticker", "Whether both values are positive"],
    answer: "Whether they overlap or serve distinct stated purposes",
    explanation: "Adding related metrics without defining their roles can double count price effects.",
  },
  {
    type: "multiple-choice",
    prompt: "What can a sample containing only filled orders fail to describe?",
    options: ["Outcomes for unfilled, rejected, or canceled orders", "The prices of its recorded fills", "The number of included records", "Its chosen calculation"],
    answer: "Outcomes for unfilled, rejected, or canceled orders",
    explanation: "A fill-only sample excludes other submitted-order outcomes and may be selected.",
  },
  {
    type: "multiple-choice",
    prompt: "What does a partial subtotal need to disclose?",
    options: ["Included components and excluded or unknown items", "Only its rounded final value", "A guarantee that all costs are included", "The issuer's market capitalization"],
    answer: "Included components and excluded or unknown items",
    explanation: "The label and scope prevent a subtotal from being misread as an all-in measure.",
  },
  {
    type: "multiple-choice",
    prompt: "What supports a customer-specific explicit charge claim?",
    options: ["A transaction-specific record or applicable account source", "A quote midpoint", "A general market article", "An unrelated customer's bill"],
    answer: "A transaction-specific record or applicable account source",
    explanation: "Charge claims require evidence applicable to the transaction and account.",
  },
];

export const authoredMarketTransactionCostLessons: AuthoredMarketLesson[] = [
  {
    courseId,
    lessonId: practiceId,
    language: "en",
    pages: practicePages as AuthoredMarketLesson["pages"],
    questions: makeQuestions(practiceId, practiceQuestions),
  },
  {
    courseId,
    lessonId: checkId,
    language: "en",
    pages: checkPages as AuthoredMarketLesson["pages"],
    questions: makeQuestions(checkId, checkQuestions),
  },
];
