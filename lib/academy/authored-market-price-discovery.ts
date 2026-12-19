import type { LessonPage, LessonQuestion } from "./lessons.ts";
import { marketFoundationsReferences as references } from "./authored-market-foundations.ts";

type AuthoredMarketLesson = {
  courseId: string;
  lessonId: string;
  language: "en";
  pages: [LessonPage, LessonPage, LessonPage, LessonPage, LessonPage];
  questions: LessonQuestion[];
};

type PageDraft = Pick<LessonPage, "title" | "learningObjectives" | "paragraphs" | "exercise"> & {
  examples?: LessonPage["examples"];
  tables?: LessonPage["tables"];
  definitions?: LessonPage["definitions"];
};

type QuestionDraft = Omit<LessonQuestion, "id">;

const pageExtensions: Record<number, [string, string, string, string, string]> = {
  1: [
    "When reviewing a screen, first record whether a value is a quote, execution, or reference observation; then attach its source and event time. This simple classification prevents a common category error: treating a calculated midpoint as an executable price or a prior trade as a current offer. If two records disagree, inspect their timestamps, conditions, and coverage before deciding that one is wrong. They may describe different events or different scopes. A useful worksheet keeps raw values in separate columns from derived values and interpretations. That separation allows another learner to reproduce the arithmetic while questioning the narrative without altering the underlying observations.",
    "For a practical comparison, prepare a record key consisting of instrument, source, venue scope, session, event type, and timestamp. Use it to decide which records can be compared directly. If a field is missing, mark that limitation rather than infer an unreported value from a neighboring field. A quote may update between screen refreshes, while a trade report can be published after execution. Keeping event time and publication time separate where available makes this distinction visible. The analyst should retain the original value alongside any normalized or rounded value and document the transformation before calculating a spread, midpoint, or return.",
    "Interpretation should proceed from the narrowest reliable statement to the broader hypothesis. First state which records were supplied and what they contain. Next compute the selected measure using the displayed formula. Then identify whether the measure changed and by how much. Only after these steps should a possible mechanism be discussed, and it should be labeled as a hypothesis if the data do not distinguish it. This sequence is useful in classrooms and research teams because reviewers can reproduce a calculation independently of whether they agree with the proposed explanation. It also makes uncertainty specific instead of using vague cautionary language.",
    "A metric selection memo can prevent mismatched conclusions. State the question, selected fields, expected units, observation frequency, and the decision the measure is meant to inform. If the question concerns the cost of crossing a quote, midpoint alone is insufficient; if it concerns visible quantity, a price-only spread cannot answer it. A useful memo also states which related dimensions are deliberately excluded. Such exclusions are not automatically flaws, but they constrain the interpretation. Revisit the memo when the source changes or a new variable is introduced, because a revised field definition may break comparability with earlier results.",
    "A second reviewer should be able to trace every sentence containing a number back to one or more source fields. Provide the timestamps and formula, and distinguish observed values from calculations. If rounding is used, state the precision and retain the unrounded result for checks. If source records are corrected or replaced, preserve the version used and explain the update. These practices matter even in a small hypothetical exercise: they expose hidden assumptions and let a reader check whether a statement about a quote was accidentally written as a statement about a fill or a market-wide condition.",
  ],
  2: [
    "A time-alignment worksheet should specify the clock basis before messages are sorted. Convert all records to a common timezone without overwriting the original timestamps, and note the source's precision. If the timestamp meaning is unknown, record that uncertainty explicitly. A quote stamped at collection time and a trade stamped at execution time cannot safely be sequenced as though both mark the same event. When possible, compare like with like and use a tolerance justified by the source rather than an arbitrary number of milliseconds.",
    "Different feeds may include different eligibility rules or update policies. A vendor can normalize fields, omit certain conditions, or publish records after receiving them from another source. The relevant comparison is therefore not simply whether two screens show the same number. Ask which product each value came from, what it covers, and whether the series has been delayed or corrected. Preserve the product name and documentation version with the data extract. If definitions cannot be confirmed, limit the comparison to the fields whose meaning is established and state that a broader reconciliation was not possible.",
    "Session labels should be explicit in datasets that span a day. A calendar date alone does not distinguish an opening process, a continuous session, a closing process, and observations outside regular hours. A robust record includes a venue or market session identifier, the local timezone, and a normalized timestamp. When a published schedule changes for a holiday or special event, use the actual schedule applicable to the observation. This makes later groupings reproducible and helps prevent an auction message from being compared with a continuous-market quote as if the processes were identical.",
    "A data-quality log can categorize records as included, excluded, corrected, or unresolved. For every exclusion, record a reason tied to the research protocol, such as a missing timestamp or an ineligible condition. Do not remove records only because their prices look unusual; unusual observations may be the very events the study intends to understand. If correction messages exist, apply the source's stated correction convention and preserve an audit trail. The goal is not to force every record into a clean series but to make the treatment of imperfect data transparent.",
    "After alignment, run simple checks before interpreting results: verify that bid does not exceed ask unless the source and condition explain the observation, confirm quantities use the expected units, inspect gaps in time, and compare record counts with the feed specification. A failed check is a prompt to investigate, not an automatic reason to discard a record. If the issue remains unexplained, flag the affected interval and assess whether it changes the conclusion. These diagnostics make data handling part of the evidence rather than an invisible preprocessing step.",
  ],
  3: [
    "An auction indication should be read alongside the exact auction type, venue, publication phase, and field definition. The same label can have different operational meaning across products, so a learner should consult the relevant official specification rather than assume that one market's formula applies elsewhere. Record whether the value is indicative or final, whether constraints such as collars are relevant, and when the next update is scheduled. These details help distinguish a changing pre-event calculation from an executed result and prevent an indicative price from being described as a completed trade.",
    "Pairing and imbalance quantities answer different questions only when their formulas are known. Check the reference price used for pairing, which order classes count, whether any quantity is excluded or conditionally included, and how the side of an imbalance is encoded. If a field is unavailable, do not reverse-engineer it from another quantity unless the specification supports that calculation. Keep original feed labels in the analysis and add plain-language descriptions separately. This preserves a trace back to the source and helps a reviewer spot when a locally invented label has changed the meaning.",
    "An auction timeline should be represented as a sequence of defined states, not as a single timestamp. Entry can open well before the execution, publication may begin later, and order actions may be restricted during a final phase. Different auctions can have distinct schedules. A source may state Eastern Time; convert it carefully when comparing with data stored in another timezone. Capture the effective date of the schedule, because operational times and rules can change. If a timeline is used for research, cite the source and make clear that the schedule describes that venue rather than a universal market convention.",
    "Absolute and relative comparisons should remain distinct when interpreting auction prices. If an auction price differs from the prior close by ten cents, that is an absolute change; the percentage change depends on the selected prior value as denominator. A separate comparison with the last indicative price measures a different interval and may produce a different sign. Show each reference explicitly, use consistent units, and avoid switching benchmarks mid-explanation. If the conclusion changes with the reference, report that sensitivity instead of presenting one value as the only meaningful account. Include the auction type and whether the comparison uses a pre-event indication or completed execution.",
    "An auction result can be described without claiming that the process was fair, efficient, or representative. Those terms require definitions and additional evidence, such as the question being evaluated, the relevant rules, and the data available about eligible interest and execution. A venue's published fields can support a bounded account of its own process, but they do not automatically show all market-wide demand or participant motives. State the scope, identify unavailable records, and keep operational guidance separate from historical description so readers do not mistake an educational example for current instructions.",
  ],
  4: [
    "Begin an event study with an event definition that can be audited. Record the source of the event, the time it became public if known, the time precision, and whether the study treats the event as a point or an interval. An announcement page may show publication time while a vendor records when it received the notice; those fields are not necessarily identical. If precision is limited, avoid a narrow window that pretends to know the exact sequence. Explain the gap and choose a measurement window that the data can support. Save the original event record so later reviewers can verify the timestamp choice.",
    "A benchmark should answer a stated question, not simply be the most convenient price series. A prior close can describe change since the last session boundary; a pre-event midpoint can describe a shorter intraday comparison; a market index can contextualize broad movement. These comparisons are not substitutes for one another. Align their time intervals, units, and adjustment conventions, and explain why the reference is relevant. If several defensible benchmarks exist, report sensitivity rather than selecting whichever one produces the most dramatic result. Record each benchmark's source and any adjustment method. Use the same timestamp convention for outcome and benchmark, and explain how nonsynchronous observations are handled.",
    "A useful design separates sample inclusion from observed outcome. Define instrument eligibility, event eligibility, and data-completeness rules before examining the response. Then report how many records or events each rule removes and whether excluded cases differ in observable ways. Events with missing data or unusual trading conditions should not disappear without explanation, because their exclusion can change the population being studied. If the sample is small, present the count and treat estimates as descriptive evidence rather than implying that a large number of message rows makes the study broadly representative. Distinguish the number of events from the number of individual records.",
    "When many metrics or windows are examined, the report should show which were planned as primary and which were exploratory. A collection of significant-looking results can arise from repeated searches even when no stable effect exists. Prespecify a small set of outcomes, retain all planned results, and describe adjustments or limitations where appropriate. Robustness checks should test reasonable alternatives tied to the research question, not search endlessly for a preferred answer. If the finding depends on one particular benchmark or interval, state that dependence clearly in the summary. Preserve a table of all planned outcomes, including results that do not support the initial hypothesis.",
    "Before writing a conclusion, classify it as descriptive, associational, or causal. A descriptive statement summarizes observed values; an associational statement describes a relationship under a design; a causal statement claims an effect relative to a counterfactual. A before-and-after chart usually supports the first category unless additional assumptions and design features justify more. This classification should guide verbs in the title and abstract. Calling a result “caused by” when the method only establishes a sequence is an interpretation error, not merely a wording preference.",
  ],
  5: [
    "A counterfactual question asks what Harbor Tools' quote measures would have been without the announcement, but the supplied case has no direct observation of that alternative. A comparison security might help contextualize broad market movement, yet it would need to be selected and justified. It might share industry exposure or differ in liquidity and trading hours. The case does not provide such a comparison, so the learner should not report an announcement effect. Instead, identify the missing design element and propose how a future study could examine it.",
    "The numerical result can be checked independently. The midpoint changes by five cents because $41.29 minus $41.24 equals $0.05; the absolute spread changes by two cents because $0.10 minus $0.08 equals $0.02. These calculations are not the same as comparing the later midpoint with the reported trade. The trade has a separate time and record type. Keep a worksheet with one row per calculation and the exact inputs, so a reviewer can identify any accidental mixing of quote and trade values. Use unrounded inputs for calculations and apply rounding only when presenting the result; record the chosen precision so separate reviewers arrive at the same displayed figures.",
    "A sensitivity plan could specify additional quote observations before and after the announcement, a broad market benchmark, and a consistent sampling interval. It should define how missing periods, stale values, and corrections are treated. If a security-specific halt or other market event occurs, the protocol should say whether it is part of the outcome or an exclusion. The supplied case does not include these additional values; learners should describe the plan but must not invent results or imply that the checks have been completed.",
    "Data requests should be minimized to what the research question needs. A market-structure analysis may require order and trade event fields but not customer names or account identifiers. Ask for de-identified or aggregated data where those fields are sufficient, follow applicable licensing and privacy controls, and limit retention to the permitted purpose. If granular records are restricted, revise the question to fit available lawful data. Research value does not justify requesting irrelevant sensitive information. Keep access limited to authorized analysts and follow the provider's stated terms for storage, transfer, and deletion. State how long the records are needed and who is accountable for secure handling.",
    "Peer review should check both arithmetic and language. One reviewer can recompute spreads and midpoints; another can assess whether the conclusion uses causal verbs unsupported by the design. Reviewers should also verify that all figures remain labeled hypothetical and that no paragraph implies the fictional company or data are real. This two-part review catches errors that a numerical check alone misses. Record corrections and keep the final conclusion linked to the exact scenario inputs. A final audit should compare each table cell with the supplied values and confirm that all calculated changes use the same units and direction.",
  ],
};

const courseId = "trading-market-foundations";
const sources = [
  references.nyseMarketData,
  references.nyseAuctions,
  references.nyseTradingInfo,
];

function makeLesson(
  lessonNumber: number,
  pageDrafts: [PageDraft, PageDraft, PageDraft, PageDraft, PageDraft],
  questionDrafts: QuestionDraft[],
): AuthoredMarketLesson {
  const lessonId = `market-foundations-and-structure-chapter-8-lesson-${lessonNumber}`;
  const pages = pageDrafts.map((draft, index) => ({
    ...draft,
    paragraphs: [...draft.paragraphs, pageExtensions[lessonNumber][index]],
    id: `${lessonId}-authored-page-${index + 1}-en`,
    editorialStatus: "research_completed" as const,
    references: sources,
  })) as AuthoredMarketLesson["pages"];

  const questions = questionDrafts.map((question, index) => ({
    ...question,
    id: `${lessonId}-authored-en-q${index + 1}`,
  }));

  return { courseId, lessonId, language: "en", pages, questions };
}

const page = (
  title: string,
  paragraphs: string[],
  exercise: string,
  extras: Pick<PageDraft, "examples" | "tables" | "definitions"> = {},
): PageDraft => ({
  title,
  learningObjectives: [
    "Identify the evidence needed to answer the stated market-structure question.",
    "Separate observations, calculations, and interpretations.",
  ],
  paragraphs,
  exercise,
  ...extras,
});

const choice = (
  prompt: string,
  answer: string,
  distractors: [string, string, string],
  explanation: string,
): QuestionDraft => ({
  type: "multiple-choice",
  prompt,
  options: [answer, ...distractors],
  answer,
  explanation,
});

const evidenceLesson = makeLesson(1, [
  page("Separate prices, quotes, and executions", [
    "Market analysis begins by identifying what each record represents. A quote is a displayed or reported buying or selling interest under the rules and scope of its source. A trade record reports an execution that has been disseminated under applicable reporting conventions. A reference price, such as a prior close, is a value selected for comparison. These records are related, but none can silently stand in for another. Write down the observation type before calculating or explaining a price movement.",
    "A bid and an ask describe different sides of a market at a specified time. Their midpoint is an arithmetic summary, not necessarily a price at which an order can execute. A last-trade value records a prior execution and may be older than a current quote. A chart may sample, aggregate, or adjust observations, so its displayed point can depend on the vendor's interval and construction rules. Preserve source, timestamp, instrument identifier, and conditions when comparing records.",
    "The scope of a feed matters. NYSE describes separate products for top-of-book quotes, depth-of-book information, trades, and auction imbalances. A top quote is not a full book; a trade feed is not a list of all unexecuted orders; an auction imbalance message is not a completed transaction. Different products can describe different venues or consolidated coverage. Before saying “the market showed,” specify whether the observation is venue-specific, consolidated, historical, real time, or otherwise bounded.",
    "A price movement is a calculated difference between two chosen observations. It does not by itself identify why the change occurred or who caused it. For example, a comparison between yesterday's close and today's first trade spans an overnight interval and a session transition. It can include new information, changing orders, auction mechanics, and other intervening events. Describe the comparison first; then discuss candidate explanations only if evidence can distinguish them.",
    "Good reporting uses labels that match the measurement. “The displayed ask rose by two cents between the sampled timestamps” is narrower and more reproducible than “investors became bullish.” The first statement identifies a side, a metric, and a time window; the second claims a collective belief that a quote alone cannot establish. When records are incomplete or asynchronous, say so. A precise description of limited evidence is more useful than an unsupported narrative.",
  ], "Choose a hypothetical security and list one quote, one execution, and one reference-price observation you would need to distinguish before describing its price movement.", {
    definitions: [
      { term: "Quote", explanation: "A reported buying or selling interest with a defined instrument, side, time, and source scope." },
      { term: "Execution", explanation: "A completed transaction reported under the applicable market and data conventions." },
      { term: "Reference price", explanation: "A selected price used as a comparison point, such as a prior close or a stated benchmark." },
    ],
    examples: [{
      title: "A midpoint is not a fill",
      illustrative: true,
      steps: [
        "A displayed bid is $24.90 and ask is $25.10 at the same timestamp.",
        "The calculated midpoint is $25.00.",
        "No supplied execution record establishes that a participant traded at $25.00.",
      ],
      conclusion: "The midpoint summarizes two quotes; it does not prove executable access at that price.",
    }],
  }),
  page("Align observations before comparing them", [
    "A comparison is meaningful only when its inputs refer to compatible observations. At minimum, verify the instrument, side, timestamp, session, venue or consolidated scope, and data definition. If one record is a delayed quote and another is a real-time trade, their apparent order may not reflect the sequence in the market. If timestamps use different time zones or precision, normalize them and document the conversion before interpreting the order of events.",
    "Timestamps can mark different events: source creation, vendor receipt, display, order entry, matching, or publication. They may also use different clock synchronization and rounding conventions. A millisecond value is not automatically more accurate than a second-level value if the underlying clocks or event definitions differ. Identify the timestamp field and its meaning. If the source does not disclose that meaning, do not claim a precise lead-lag relationship from the displayed times.",
    "Session boundaries create another comparability problem. Opening and closing auctions, regular continuous trading, and other sessions can have different order types, publication schedules, and execution processes. NYSE publishes venue-specific auction timelines and imbalance details. An auction observation should therefore be labeled as such rather than combined uncritically with an ordinary continuous-market quote. Keep the session and event type in every data row used for a comparison.",
    "Data cleaning decisions can change the result. Stale quotes, canceled or corrected trade records, duplicate messages, out-of-sequence reports, and missing intervals require explicit handling. A sound method states the filter, keeps a count of excluded records, and preserves enough original data to reproduce the analysis. Do not silently drop inconvenient points or interpolate through a gap unless the method calls for it and the resulting estimate is clearly labeled.",
    "A practical alignment table makes these choices visible: source, instrument, side or event, event timestamp, receipt timestamp if available, session, condition, and inclusion status. Analysts should decide the comparison window before looking for a preferred story. If the records cannot be aligned sufficiently, the correct conclusion may be that the proposed sequence cannot be established from the available data. That is a finding about evidence quality, not a failure of arithmetic.",
  ], "Create a six-field checklist for comparing a quote with a trade record, including one field that helps identify session differences.", {
    tables: [{
      title: "Minimum alignment fields",
      headers: ["Field", "Why it matters"],
      rows: [
        ["Instrument identifier", "Prevents mixing securities or share classes."],
        ["Event and timestamp meaning", "Distinguishes event time from receipt or display time."],
        ["Session and market scope", "Separates venue, consolidated, auction, and continuous observations."],
      ],
    }],
  }),
  page("Distinguish a measured change from an explanation", [
    "A measured change answers a descriptive question: what differed between selected observations? An explanation addresses why the difference occurred. The second requires evidence beyond the arithmetic, because many events can coincide with a price move. A public announcement, order imbalance, broad-market movement, changing depth, or a session transition may be relevant, but temporal proximity alone does not establish that any one of them caused the move.",
    "Begin with a neutral description and preserve its units. If a midpoint changes from $40.10 to $40.18, report an eight-cent increase over the stated interval, then give the calculation and source. Do not convert that result into a percentage, an investor sentiment label, or a causal claim without defining the method and supporting evidence. If you also calculate a percentage change, state the denominator and whether values are adjusted or unadjusted.",
    "An explanatory hypothesis should make a testable prediction. For example, a researcher might ask whether the observed spread widened around a scheduled event, while also checking the matched sample, comparison window, and broader-market conditions. A descriptive pattern can motivate the question but cannot settle it. Research design, alternative explanations, data coverage, and uncertainty determine how strong a conclusion is. Distinguish “consistent with” from “demonstrates.”",
    "The selected benchmark affects the story. A prior close, an intraday midpoint, a volume-weighted average, and an auction price answer different comparison questions. None is automatically the uniquely correct benchmark for every purpose. State why it was chosen and how it relates to the research question. When multiple reasonable choices exist, show a sensitivity check or disclose that the result depends on the chosen reference.",
    "Use a claim ladder: record the observation, calculate the metric, compare it with a defined baseline, evaluate plausible alternatives, and only then state a conclusion at the strength supported by the design. This sequence limits overstatement. It also makes disagreements productive: another analyst can challenge the baseline or assumptions instead of arguing over an unexplained adjective. Keep uncertainty attached to the interpretation rather than hiding it in a footnote.",
  ], "Rewrite “buyers pushed the price up” as a bounded descriptive statement using a fictional quote and a specified time interval.", {
    definitions: [
      { term: "Descriptive finding", explanation: "A statement about what the supplied observations or calculations show, without assigning an unsupported cause." },
      { term: "Causal claim", explanation: "A statement that an event or factor produced an outcome, requiring evidence and a design that addresses alternatives." },
    ],
  }),
  page("Choose metrics that match the question", [
    "Metrics compress observations, so the analyst must explain what the compression preserves and what it discards. A quoted spread uses two prices but may omit displayed size. A midpoint uses both prices but can conceal a widening spread if the quote moves symmetrically. A count of trades measures activity under a data source's reporting rules, not necessarily depth or the ease of completing a specified order. Select metrics because they answer the question, not because they are readily available.",
    "A time series should identify its sampling convention. Last observation, interval open, interval high and low, interval close, and interval average summarize different aspects of the underlying records. Sparse sampling can miss brief changes; frequent sampling can over-weight repeated states or amplify message noise. There is no universally best interval. State the interval, treatment of empty periods, and whether values are observations or derived summaries.",
    "When comparing securities, use consistent units and controls. A two-cent spread may be large relative to a low-priced instrument and small relative to a high-priced one, while a percentage measure has its own denominator choices. Quantity may be expressed in shares, contracts, or notional value; those are not interchangeable. Identify the unit, price scale, instrument terms, and any transformations used, then check whether the comparison remains meaningful.",
    "A composite score can hide trade-offs. Combining spread, depth, and observed completion time into one number requires choices about scaling, weights, missing data, and direction. Unless the score has been validated for its intended use, present the component measures separately and explain any composite as a constructed index rather than an objective market property. Avoid rankings that imply precision unsupported by input quality.",
    "A useful metric note states the formula, inputs, source, time window, filters, and limitations in a compact form. For a spread, it might identify the matched best bid and ask, how crossed or locked records were handled, and whether the result is in absolute or relative units. For depth, it should state the price range and which levels were included. This documentation lets a reader reproduce the result and spot a mismatch between metric and claim.",
  ], "Select two measures for a question about the cost and visible quantity of a hypothetical 300-share buy; state one limitation for each.", {
    examples: [{
      title: "Spread and depth metrics",
      illustrative: true,
      steps: [
        "The matched quote is $19.98 bid and $20.02 ask, for a $0.04 absolute spread.",
        "Visible offers show 80 shares at $20.02 and 150 at $20.05.",
        "The snapshot documents only 230 visible shares across these offers.",
      ],
      conclusion: "The spread and visible quantity are separate metrics; neither guarantees the final execution of a 300-share order.",
    }],
  }),
  page("Report uncertainty and data boundaries", [
    "Every market-data conclusion has a boundary: instruments, venues, sessions, time period, feed coverage, and event types. Name the boundary so the reader does not mistake a sample for the entire market. An exchange feed may provide detailed information for that venue, but it does not necessarily describe every other venue or non-displayed interest. A consolidated product has its own eligible sources and reporting rules. Use the vendor or exchange specification to establish those details.",
    "Uncertainty can arise from measurement, sampling, timing, missingness, and interpretation. Measurement uncertainty concerns whether the field captures the intended concept. Sampling uncertainty concerns which moments or securities are observed. Timing uncertainty concerns event ordering. Interpretation uncertainty concerns explanations consistent with the pattern. Identify which kind is material; the word “uncertain” alone does not help a reader understand what remains unknown.",
    "Do not infer absent activity from an empty display without understanding the feed. A missing message can mean no qualifying event, a gap in collection, an excluded condition, a market state, or an unavailable field. Distinguish true zeros from missing values. If an analysis cannot tell them apart, mark the observation unavailable and avoid treating it as evidence of no orders, no trades, or no interest.",
    "Reproducibility requires preserving the query and transformation history. Record source product and version where available, retrieval time, filters, timezone conversions, corrections, and formula versions. Historical feeds may be revised or product definitions may change. A saved chart image is not a substitute for raw records and method notes when the question requires event-level reconstruction. Keep sensitive or licensed data in accordance with the source's terms and the organization's controls.",
    "Conclude with a statement proportionate to the evidence: “In the sampled venue feed, the displayed ask and visible quantity changed between these timestamps; the records do not establish the cause or market-wide depth.” Such wording is not evasive. It identifies exactly what is observed and what is not. A follow-up can name the additional data needed, such as other venue records, event timestamps, order-level history, or a defined comparison group.",
  ], "Write a two-sentence conclusion for a venue-specific quote sample that has a missing interval and no order-level data.", {
    definitions: [
      { term: "Coverage boundary", explanation: "The instruments, venues, sessions, periods, and event types represented by a dataset." },
      { term: "Missing observation", explanation: "A value not available in the sample; it must not be silently treated as a measured zero." },
    ],
  }),
], [
  choice("What does a midpoint calculated from bid and ask establish?", "An arithmetic summary of the two prices", ["A guaranteed execution price", "The total quantity available", "The cause of a price change"], "A midpoint is derived from quote prices and does not establish an execution or available size."),
  choice("What does a trade record principally represent?", "A reported execution under the source's conventions", ["Every resting order", "A guaranteed current quote", "A complete account of market intent"], "Trade records concern reported executions, not all unexecuted interest."),
  choice("Why align timestamps and event definitions?", "To avoid inferring event order from incomparable records", ["To guarantee causality", "To eliminate all missing data", "To convert a quote into a fill"], "Event timestamps can describe different steps and clocks, so alignment is necessary before sequencing."),
  choice("What can a price difference alone establish?", "The arithmetic difference between selected observations", ["The identity of the cause", "A participant's belief", "A market-wide change in depth"], "The calculation is descriptive; causal interpretation requires more evidence."),
  choice("Why identify a data feed's venue scope?", "To bound which observations the data represent", ["To make the venue's quotes permanent", "To prove hidden interest", "To remove the need for timestamps"], "Venue and coverage scope limit what can be claimed about the market."),
  choice("Which statement is the most defensible from a quote sample?", "The displayed ask rose in the sampled feed over the stated interval", ["Buyers caused a rally", "All venues repriced together", "The security became liquid"], "The bounded statement reports only what the sample directly measures."),
  choice("What should be done with a missing value when zero and missing differ?", "Mark it unavailable unless the source defines it as zero", ["Replace it with zero", "Copy the previous value without a rule", "Discard the entire study silently"], "Missingness should remain distinct from an observed zero."),
  choice("What does a composite liquidity score require?", "Transparent scaling, weights, and validation for its intended use", ["No explanation if it is numeric", "Only the midpoint", "A guarantee that all orders execute"], "A composite is constructed from design choices that should be explained and tested."),
  choice("What makes a market-data analysis reproducible?", "Documenting sources, fields, filters, timestamps, and formulas", ["Saving only a chart image", "Using more decimal places", "Omitting exclusions"], "A reader needs the inputs and transformations to reproduce the analysis."),
  choice("What is the right response if available data cannot establish the sequence?", "State that the sequence cannot be established from those records", ["Assume the most likely order", "Infer the cause from a chart", "Treat missing data as no activity"], "Evidence boundaries should be stated rather than filled by assumption."),
]);

const priceFormationLesson = makeLesson(2, [
  page("Describe competing orders without inventing intent", [
    "In an order-driven setting, submitted instructions can express conditional willingness to trade. A limit buy can specify a maximum price; a limit sell can specify a minimum price. These terms create constraints for that order, not a complete statement of the participant's beliefs or valuation. An order may be entered, modified, routed, canceled, partially executed, or left unfilled. Observing one message does not reveal the participant's full objective or future action.",
    "The interaction of bids and offers contributes to displayed prices as orders become eligible to interact under venue rules. A new order can execute against available interest, rest at a price, or affect visible quantities. The resulting quote is a state reported at a time, not an immutable consensus. Market conditions can change as new instructions arrive or existing ones are changed. Any narrative about “buyers” or “sellers” should be replaced with precisely observed order or trade events unless stronger evidence supports that label.",
    "Marketable orders and resting orders play different roles in a simplified limit-book illustration. A marketable instruction crosses available prices according to its terms and venue processing, whereas a non-marketable limit may wait at its limit price. Real handling can include routing, hidden or reserve quantity, order protections, and venue-specific rules. Treat a simplified book as a teaching model and name what it omits; do not assume that one screen captures every executable interest.",
    "A displayed imbalance between bid and offer quantities may be interesting, but it is not a reliable standalone prediction of the next price. Quantities can change or be canceled, and the sample may exclude undisplayed interest or other venues. The meaning also depends on whether the observation is a continuous quote, an auction field, or a derived aggregation. Describe the imbalance's source and time and avoid converting it into a directional forecast.",
    "A rigorous observation log records each relevant event type and its status. It separates order entry from displayed quote updates and executions, and it preserves corrections or cancellations where available. If only periodic snapshots exist, say that the analysis cannot reconstruct all intervening order events. Such a limitation does not erase the value of the snapshots; it restricts the level of inference they support.",
  ], "For a fictional book with a resting bid and a new marketable sell, list the records needed to determine whether any execution occurred without claiming participant intent.", {
    definitions: [
      { term: "Resting order", explanation: "An order currently displayed or held as eligible interest under its terms and the venue's rules." },
      { term: "Marketable order", explanation: "An order whose terms make it eligible to interact with available opposite-side prices, subject to applicable rules and conditions." },
    ],
  }),
  page("Connect information arrival to observable market response", [
    "Price discovery is a process through which market participants incorporate information into their willingness to trade and the prices at which they will do so. It is not a single feed field or a claim that every observed price is correct. New information can be public, private, anticipated, or unrelated to fundamental value, and different participants can interpret it differently. A quote or trade shows an outcome of interaction, not the information set or reasoning of every participant.",
    "Researchers often study a sequence around a defined event: the event time, pre-event observations, post-event prices or quotes, and a comparison baseline. The sequence can show that a measured variable changed after the event, but timing alone does not prove the event caused the change. Other news, broad market movements, trading conditions, and measurement artifacts can coincide. A causal analysis needs a design that addresses those alternatives, not simply a before-and-after chart.",
    "Publicly available information can be reflected in prices at different speeds and through different venues, but a study must define what “reflected” means. It might examine a return, spread, depth, trade rate, or another specified measure. Each measure captures a different dimension and can move in different directions. An event followed by a narrower spread does not automatically imply a more accurate price or improved execution for every order size.",
    "An event study should predefine its event window, outcome measure, benchmark, and exclusion rules. It should also consider whether the timestamp is precise enough for the expected response and whether the data include the relevant venues and sessions. If the event time is only known to a broad interval, a claim about a second-by-second reaction may be unjustified. Report sensitivity to reasonable alternative windows when conclusions depend on these choices.",
    "Use neutral language that distinguishes evidence from mechanism. “The median quoted spread increased in the selected window” is a measured result. “Participants demanded more compensation for risk” is a possible interpretation that needs supporting evidence. A study can present the interpretation as a hypothesis, explain what evidence supports it, and identify alternatives. Price discovery analysis is stronger when it makes its measurement and its uncertainty equally visible.",
  ], "Define one observable outcome and one alternative explanation for a hypothetical price response following a public company announcement.", {
    examples: [{
      title: "A bounded event comparison",
      illustrative: true,
      steps: [
        "Specify a fictional announcement time of 10:00:00 and a five-minute window.",
        "Measure matched midpoint changes and quoted spreads in the same source scope.",
        "Compare with a stated baseline while noting concurrent market-wide movement.",
      ],
      conclusion: "This setup measures a defined pattern but does not by itself identify a causal mechanism.",
    }],
  }),
  page("Interpret order-book changes as conditional evidence", [
    "A book snapshot is a partial view of eligible interest according to a specific data product. Top-of-book fields show the best reported prices and quantities within the product's scope; depth products can expose additional levels. Neither should be described as a complete picture of all potential buying or selling interest unless the specification supports that conclusion. Hidden, conditional, routed, or off-venue activity may not appear in the same records.",
    "Changes in displayed size can be associated with new interest, execution, cancellation, replacement, or a change in data coverage. A snapshot comparison may show that the size differs but may not identify which event occurred between observations. Event-level messages and their definitions are needed to reconstruct a sequence. If only snapshots are available, report a net displayed change and state that the underlying events cannot be separated.",
    "The price level matters when summarizing depth. Summing quantities across several levels creates a measure that depends on the chosen price band, side, and reference. A symmetric band around the midpoint differs from a fixed number of ticks from the best quote. Bid-side and ask-side totals should remain separate when they answer different questions. Do not combine quantities simply because they share a unit.",
    "Displayed orders are conditional and can change before interaction. Therefore, a displayed quantity at a price is evidence of reported interest at the observation time, not a promise that a future order can trade that amount there. This is especially important when comparing a brief quote sample with an executed order. To evaluate an actual outcome, use order and execution records with accepted quantity, price limits, route, fills, and final status where available.",
    "A careful analysis labels the book measure, source, timestamp, level convention, and aggregation rule. It also describes whether the data are venue-specific, consolidated, real-time, or historical. NYSE's product descriptions distinguish top-of-book from depth-of-book feeds, illustrating why these labels matter. A number without its data definition can appear comparable while representing a different scope or construction.",
  ], "Given two book snapshots at different times, describe one conclusion the net displayed-size change supports and one event-level question it cannot answer.", {
    tables: [{
      title: "Snapshot versus event evidence",
      headers: ["Data form", "Supports", "Does not establish alone"],
      rows: [
        ["Top-of-book snapshot", "Best reported prices and sizes in its scope", "All price levels or a later fill"],
        ["Depth snapshot", "Reported quantities across included levels", "Whether each order persisted or executed"],
        ["Order-event history", "Events represented by its fields and coverage", "Intent or unobserved activity outside the feed"],
      ],
    }],
  }),
  page("Compare competing price explanations", [
    "Several mechanisms can produce similar observed price changes. New information may alter willingness to trade; a large order may consume displayed interest; a quote may be withdrawn; a venue or session transition may change available data; or a broad market move may affect many instruments. A single price series often cannot distinguish these mechanisms. List plausible alternatives before choosing one, then ask what additional observation would discriminate among them.",
    "A comparison group can help contextualize an event, but it must be selected carefully. Related instruments may share exposure to the same event, while an apparently unrelated instrument may differ in liquidity, trading hours, or data quality. Define the reason for the comparison and test sensitivity to alternatives. The presence of a comparison does not automatically make a design causal; the assumptions still need explanation.",
    "Cross-venue comparisons require synchronized definitions and appropriate coverage. One venue's quote can update before another because of routing, publication, processing, or actual market activity. Differences can be artifacts of timing and feed scope rather than evidence of one venue leading price discovery. A study should state the timestamp model, latency limitations, eligibility rules, and whether it observes direct feeds, consolidated data, or vendor-normalized records.",
    "An imbalance statistic can be informative about a particular process when its definition and time are known. NYSE publishes auction-related information such as paired quantity and imbalance fields for specified auction contexts. These fields should be interpreted using the venue's definitions and timelines. A published imbalance is not a guarantee of the final auction outcome, a prediction of a later continuous-market price, or evidence of participant motivation.",
    "A disciplined explanation separates observation, mechanism, and confidence. For example: “The displayed ask quantity declined in the venue sample; the available snapshots do not distinguish executions from cancellations. A broader demand shift is possible but untested.” This is more rigorous than assigning a single cause from incomplete data. It also sets a useful next step: acquire event-level records, broader coverage, or a comparison series aligned to the same clock.",
  ], "List three competing explanations for a hypothetical decline in displayed ask size and identify a data field that would help distinguish them.", {
    examples: [{
      title: "Competing explanations for a smaller displayed offer",
      illustrative: true,
      steps: [
        "Two snapshots show 600 shares at the best offer, then 250 shares.",
        "Possible explanations include executions, cancellations, or repricing to another level.",
        "Event-level messages and reported trades could help separate those possibilities.",
      ],
      conclusion: "The snapshots establish a net change, not which underlying event caused it.",
    }],
  }),
  page("State what a price-discovery study can conclude", [
    "A study's conclusion should match the population and period actually observed. If the sample covers one security and one venue for twenty minutes, do not generalize to all venues, all participants, or long-run price efficiency. If the study uses only quotes, do not claim that investors executed at those prices. If it uses trades, do not infer unexecuted interest. Scope belongs in the conclusion itself, not only in the methods appendix.",
    "Statistical precision and economic importance are separate. A small measured change may be estimated precisely yet matter little for a stated decision; a larger change may be uncertain because the sample is thin. Explain units and uncertainty in a way that permits a reader to judge both. Avoid implying that statistical significance establishes causality, practical value, or a universal pattern.",
    "Historical data enable reconstruction and comparison, but product definitions and data quality remain relevant. NYSE describes historical products as records of its real-time products and specified consolidated feeds. Analysts still need to understand fields, corrections, coverage, timestamps, and licensing terms. A historical dataset is not automatically complete for every research question, and a backtest based on it is not a guarantee of future outcomes.",
    "Keep calculations auditable. Preserve raw inputs, note transformations, state formulas, and report any exclusions. For a benchmark-relative price change, provide the initial and final observations, benchmark, and window. For a quote measure, provide the bid and ask used and their matching rule. A clear appendix or table can show the evidence without making the main narrative unreadable.",
    "The final conclusion can include three parts: the bounded observation, the strongest supported interpretation, and the unresolved limitation. For example, state that a sampled quote metric changed during a specified interval, that the pattern is consistent with several possible mechanisms, and that available data cannot identify which mechanism dominated. Such a conclusion is useful because it directs further inquiry without pretending that market data reveal more than they do.",
  ], "Write a three-part conclusion for a hypothetical event study: observation, cautious interpretation, and unresolved limitation.", {
    definitions: [
      { term: "Benchmark", explanation: "A stated comparison value or series chosen to answer a defined analytical question." },
      { term: "Event window", explanation: "The time interval selected around an event for measuring specified outcomes." },
    ],
  }),
], [
  choice("What can an order message reveal most directly?", "The order terms and status represented by the message", ["The participant's full beliefs", "Every future action", "The market's final value"], "Order fields describe the instruction and status included in the record, not full intent."),
  choice("Why is a displayed imbalance not a universal price forecast?", "Its meaning depends on its source, definition, and market process", ["It always measures hidden orders", "It guarantees the final price", "It describes all venues permanently"], "An imbalance is a scoped observation, not a guarantee or universal forecast."),
  choice("What can two snapshots showing less displayed size establish?", "A net displayed-size change between sampled observations", ["Whether the difference came from cancellation or execution", "Participant motivation", "A future fill price"], "Snapshots may not contain the event history needed to distinguish underlying causes."),
  choice("What is needed to support a causal event claim?", "A research design addressing plausible alternative explanations", ["A price chart alone", "More decimal places", "A post-event quote only"], "Temporal order alone does not establish causation."),
  choice("What is an appropriate use of a comparison group?", "Contextualize a defined outcome while explaining selection assumptions", ["Guarantee causality", "Replace timestamp alignment", "Prove participant intent"], "Comparison groups can help, but design assumptions still matter."),
  choice("Which statement is most appropriately bounded?", "The measured spread widened in the sampled feed during the defined window", ["Investors rejected the security", "All venues repriced identically", "The price became correct"], "The bounded statement reports the actual measure and scope."),
  choice("Why keep bid-side and ask-side depth separate?", "They represent different sides and can answer different questions", ["They have different currencies", "They always move in opposite directions", "They guarantee execution"], "Separate side reporting preserves the meaning of the underlying quantities."),
  choice("What is required to infer whether a smaller book resulted from trades?", "Relevant event or execution records with adequate coverage", ["Only a later screenshot", "A midpoint calculation", "An issuer filing"], "Snapshots alone may not identify the events between them."),
  choice("What does historical feed availability guarantee?", "Only that a historical product is offered as described by its specification", ["Complete coverage of every market event", "Future performance", "Causal identification"], "Historical availability does not eliminate scope or methodological limits."),
  choice("What should a conclusion report when several mechanisms remain plausible?", "The observation, cautious interpretation, and unresolved limitation", ["One selected cause as fact", "No result at all", "A guaranteed prediction"], "A proportionate conclusion makes evidence and uncertainty explicit."),
]);

const auctionLesson = makeLesson(3, [
  page("Distinguish continuous trading from an auction", [
    "Continuous trading and auctions are different matching contexts. In a simplified continuous book, eligible incoming interest may interact with resting interest as it arrives, subject to the venue's rules. An auction collects eligible orders and applies a specified process to determine an execution outcome at a point in the process. The exact eligible order types, timing, priority, collars, and publication rules are venue-specific. Do not use a generic textbook description as a substitute for the applicable rule set.",
    "An opening or closing auction can bring together orders accumulated around a session boundary. The venue may publish indicative information before the event, but publication does not mean the final auction has occurred. The published value is an interim measure calculated according to the venue's definitions and can change as eligible interest changes. A participant must distinguish indicative values from final execution records.",
    "NYSE's public auction material describes separate timelines and information for different auction types and markets. The details include event times, order entry or cancellation cutoffs, imbalance publication, and freeze periods. These operational specifics can change and should be checked in current official materials when used for a real procedure. For an educational comparison, state the venue and version or access date rather than presenting one venue's process as universal.",
    "An auction price is not necessarily the same as the last continuous-market trade or a quote midpoint. It results from the auction's eligible interest and the venue's process. Comparing the values can be analytically useful, but the analyst must label each event and account for time. A difference between them does not by itself prove a mispricing or an error; it reflects observations from distinct contexts.",
    "A precise description names the event, venue, security, relevant time, and data field. “The indicative match price at 9:20” is not equivalent to “the opening price.” “The auction executed at the reported price” is a claim about a final event record and should be supported by that record. If only the pre-event feed is available, report only the pre-event information and avoid describing a completed outcome.",
  ], "Create a two-column comparison of a continuous-market quote and an auction indication, identifying what each observation does not establish.", {
    definitions: [
      { term: "Continuous trading", explanation: "A market process in which eligible orders can interact over an ongoing session under venue rules." },
      { term: "Auction indication", explanation: "A pre-execution information field calculated for an auction under a venue's published definitions." },
    ],
  }),
  page("Read indicative match prices and imbalance fields", [
    "An indicative match price is an auction-related field, not a guaranteed execution price. Its calculation depends on eligible orders, reference values, collars, and market-specific rules. The value can update as orders arrive or are changed, and it can be constrained by the venue's process. Read the field definition alongside the timestamp and auction type before interpreting it. If a product labels the value differently, do not assume its formula matches another venue's field.",
    "An imbalance field describes a specified difference or quantity under the venue's calculation. A paired quantity may describe shares matched at a reference or indicative price, while an imbalance may describe remaining eligible interest according to the rules. These values are not interchangeable. A reader should identify the exact field and method, then avoid translating an imbalance into a statement about every buyer or seller in the market.",
    "Publication frequency affects interpretation. A feed that updates once per second can still miss changes between updates, while an event message may represent only the state at a point in time. A displayed feed can have transmission latency or vendor normalization. When the analytical question depends on a rapid order change, periodic indications may not provide enough temporal resolution. The limitation should be stated rather than obscured by a smooth chart.",
    "Auction information can help participants and researchers understand the stated auction process, but it does not reveal all possible future interest or guarantee an execution. A price can change before the event, orders can be added or removed subject to cutoff rules, and venue-specific constraints apply. Avoid describing an indication as “the price the market will open at” unless the event has actually completed and the record supports that claim.",
    "A useful auction record includes the field name, auction type, venue, publication time, reference-price definition, paired quantity, imbalance quantity, collar or constraint where relevant, and final status. Not every product exposes all these items. Missing fields should remain missing, not be inferred from a related metric. The source's technical specification determines what can be calculated and how precisely it can be interpreted.",
  ], "Using a fictional auction feed, distinguish a paired quantity from an imbalance quantity and state why neither alone guarantees a final fill.", {
    tables: [{
      title: "Auction fields require their own definitions",
      headers: ["Field label", "Question to check", "Caution"],
      rows: [
        ["Indicative price", "Which orders and constraints enter the calculation?", "It may change before execution."],
        ["Paired quantity", "At which reference or indicative price is pairing measured?", "It is not the same as total eligible quantity."],
        ["Imbalance quantity", "Which eligible orders are counted and on which side?", "It is not a universal directional forecast."],
      ],
    }],
  }),
  page("Analyze opening and closing auction timelines", [
    "Auction timelines contain operational phases rather than one instant. Order-entry periods, imbalance publication, cutoff times, freezes, and execution times can differ by market and auction type. NYSE publishes timelines in Eastern Time for its auction processes, including specified order restrictions near execution. These details are venue-specific. Use current official rules and materials for any operational decision; an educational example is not an instruction to submit or cancel an order.",
    "A cutoff can restrict a particular order type or action without stopping every order-related process. A freeze period can change what new instructions or cancellations are accepted. The exact meaning depends on the venue, auction, and rule. Do not generalize from one security or market to another. Record which restriction applies, the effective time zone, and whether the material is a current rule or a descriptive overview.",
    "Opening and closing processes may serve different informational and operational purposes. An opening event can establish a starting execution after a period in which overnight information has accumulated. A closing event can concentrate eligible interest at a session boundary and produce a widely used closing observation. These general functions do not imply that every market has the same process, or that every close is set by an auction.",
    "When studying a timeline, align each feed message to the correct phase. A pre-freeze imbalance and a post-freeze state are not equivalent, and a message received after the event may describe an earlier event time. Normalize the timezone and verify daylight-saving conventions. If the source provides only publication time, do not relabel it as the underlying calculation or order event time.",
    "A timeline table can prevent a common analytic error: treating all values from one calendar date as if they were generated under the same conditions. Label pre-market, auction, continuous session, and post-session observations separately. If a price series crosses a session boundary, call out the change of process. This makes later comparisons transparent and helps readers evaluate whether a benchmark is appropriate.",
  ], "Draft a generic timeline template with columns for phase, local time, allowed data field, and source; avoid inserting venue rules not verified for the chosen auction.", {
    examples: [{
      title: "A generic auction sequence",
      illustrative: true,
      steps: [
        "Eligible interest is accepted during a defined entry phase.",
        "The venue publishes one or more pre-event fields under its schedule.",
        "A rule-defined cutoff or freeze precedes the final auction process.",
        "A completed execution is recorded separately from all indications.",
      ],
      conclusion: "The sequence must be populated from the relevant venue's current materials.",
    }],
  }),
  page("Evaluate auction price and reference choices", [
    "The auction's final price, a pre-auction indicative price, the prior close, and the continuous-market midpoint are different reference points. Choosing among them depends on the question. Measuring an auction price change from the previous close describes a close-to-auction difference; comparing it with the last eligible indication measures a different interval. State the reference and the time relation so readers can understand what the calculation captures.",
    "A simple price difference is final value minus reference value. A percentage change divides that difference by a stated base, usually the reference value, but the convention must be disclosed. Do not compare percentage changes across instruments without considering price scale, corporate actions, and the meaning of the base. For any calculation, show the selected values and units, not only a rounded result.",
    "An auction outcome can be studied with additional measures such as volume, paired quantity, or imbalance, if the data product defines them and the research question calls for them. These measures add context but do not automatically explain why the price was selected. A large paired quantity might describe participation under the auction rules; it does not identify participant identity or intention without suitable records.",
    "Reference choices can change conclusions. A price may be above the previous close but below the final pre-auction indication, depending on values and timing. That is not contradictory; it reflects two different comparisons. Analysts should avoid cherry-picking the reference that best supports a preferred narrative. Predefine the primary measure and, when reasonable, show secondary benchmarks as sensitivity checks.",
    "Keep absolute and relative measures distinct. A five-cent change has one absolute size, while its relative size depends on the starting price. Volume-normalized and volatility-adjusted measures require further assumptions. Name each formula and the fields needed to calculate it. If a reference is unavailable or stale, mark the comparison unavailable rather than substituting an unannounced alternative.",
  ], "For a fictional $32.40 previous close and $32.55 auction price, calculate the absolute change and explain why it does not identify a cause.", {
    examples: [{
      title: "Auction-to-reference calculation",
      illustrative: true,
      steps: [
        "Previous close: $32.40; completed auction price: $32.55.",
        "Absolute change: $32.55 - $32.40 = $0.15.",
        "Relative change, if requested: $0.15 / $32.40, with the denominator stated.",
      ],
      conclusion: "The arithmetic compares two selected observations; it does not explain the price formation.",
    }],
  }),
  page("Bound conclusions about auction outcomes", [
    "An auction outcome is a result under a particular venue's process and eligible interest. A single outcome does not establish how the same security would have traded under a different venue, order set, or market state. Counterfactual claims require a research design and suitable comparative evidence. Avoid treating a final price as proof that the auction was fair, efficient, or representative without defining those concepts and examining relevant evidence.",
    "Auction data can be incomplete for a research question. A feed might publish indicative prices and imbalance fields but not participant-level orders, all order modifications, or every event needed to reconstruct priority. Without those records, an analyst can study the supplied fields but should not claim a complete audit of allocation or process. Identify what the source includes, what it omits, and any restrictions on use.",
    "Market-wide interpretations require broad and comparable coverage. One exchange's auction data can describe that exchange's reported process; it cannot alone prove that all trading interest across all venues was represented. If consolidating across venues, understand whether events are comparable, whether instruments and timestamps align, and whether relevant fields share definitions. More data do not automatically mean better evidence if their scopes conflict.",
    "Operational details may change. Published auction timelines, eligible order types, collars, and message fields can be revised. A reproducible study records the source version or access date and avoids hard-coding current timings into a general lesson. For current trading actions, use official current materials and qualified guidance rather than relying on a static educational passage.",
    "A responsible conclusion distinguishes three states: an indication observed before the event, an execution confirmed after the event, and an interpretation about the process. It may say, “The source published an indicative match field during the stated phase; the available record does not establish the final auction result.” Or, if the execution is recorded, it can report the price and quantity while noting that causality and representativeness are separate questions.",
  ], "Write one sentence describing a pre-auction indication and a second sentence describing what additional record would be needed to confirm the final outcome.", {
    definitions: [
      { term: "Indicative observation", explanation: "A pre-event data point published for an auction, distinct from a completed execution." },
      { term: "Final auction outcome", explanation: "The completed result recorded after the venue's auction process has executed." },
    ],
  }),
], [
  choice("What is an auction indication?", "A pre-execution field calculated under venue definitions", ["A guaranteed final execution price", "A complete market-wide order list", "A prior close"], "An indication is preliminary auction information, not a completed execution."),
  choice("Why check the venue and auction type?", "Eligibility, timing, and field rules can differ", ["All auctions have identical rules", "Venue never affects data", "The price then becomes guaranteed"], "Auction details are specific to the venue and process."),
  choice("What does an imbalance field mean?", "A quantity defined by the particular feed's calculation", ["A universal prediction of price direction", "All hidden interest", "The final trade price"], "Interpretation requires the source's exact definition and scope."),
  choice("What must distinguish an indication from an outcome?", "Whether the auction has executed and a final record exists", ["Whether a chart is colored red", "The previous close alone", "A midpoint formula"], "Pre-auction fields and executed results are different events."),
  choice("Why normalize auction timestamps?", "To align phases and observations across time conventions", ["To prove causality", "To infer participant intent", "To remove venue rules"], "Time zone and event phase matter when sequencing observations."),
  choice("Which reference should be used for an auction price change?", "A reference chosen and disclosed for the research question", ["Always the last quote", "Always the previous close", "Any value that supports the conclusion"], "The correct reference depends on the question and must be stated."),
  choice("What does a paired quantity alone establish?", "A quantity under the source's stated pairing definition", ["Participant identity", "Guaranteed allocation to an order", "Market-wide demand"], "Pairing fields are defined measurements, not identities or guarantees."),
  choice("Can one venue's auction feed prove all market-wide interest?", "No; its coverage boundary must be respected", ["Yes, always", "Only if the midpoint is stable", "Only after rounding"], "A venue-specific feed does not automatically represent every venue."),
  choice("What should an analyst do if only pre-auction fields are available?", "Report the indication and state that the final result is unconfirmed", ["Infer the final execution", "Call the indication the official close", "Assume all orders filled"], "The conclusion should match the event records available."),
  choice("Why record source dates and versions?", "Auction definitions and operational details may change", ["To guarantee performance", "To eliminate all uncertainty", "To replace official materials"], "Versioning supports reproducibility when source rules change."),
]);

const eventStudyLesson = makeLesson(4, [
  page("Define the event and the question before measuring", [
    "An event study starts with a clearly defined event and a question that can be answered with observable variables. “Did price discovery improve?” is too broad until improvement, the comparison, and the market scope are defined. A narrower question might examine whether a specified quote metric changed in a stated window around an event. The definition should be made before selecting data to avoid choosing outcomes that merely fit a narrative.",
    "Record the event source, publication time, effective time if different, and time-zone convention. A public announcement can be disseminated through several channels, while a market-data feed uses its own timestamps. If the event time is uncertain, represent it as an interval rather than a falsely precise point. The event window should reflect the available timing precision and the mechanism being studied.",
    "Specify the instrument universe and eligibility rules. Include how you handle multiple share classes, trading halts, corporate actions, thinly traded instruments, and missing records. The population determines what the result can generalize to. If the sample is selected after viewing outcomes, report that selection and treat conclusions as exploratory rather than confirmatory.",
    "Choose outcomes that correspond to the hypothesis. Returns measure price changes under a defined formula; spreads measure quote separation; depth measures quantities under a stated aggregation; trade activity measures records under a particular data source. These measures can tell different stories. Do not combine them into “market quality” without defining a framework and explaining how each component contributes.",
    "A study protocol can fit on one page: question, event definition, sample, time window, source, outcome, baseline, filters, and limitations. This short plan prevents later ambiguity and creates a record for review. If the question changes after data inspection, label the revised analysis and explain why. Transparency about exploratory work is preferable to presenting a discovered pattern as if it were planned in advance.",
  ], "Draft an event-study protocol for one hypothetical company announcement, naming one event timestamp, one outcome, and one sample boundary.", {
    definitions: [
      { term: "Event window", explanation: "A prespecified interval around a defined event for measuring selected outcomes." },
      { term: "Outcome measure", explanation: "A variable calculated from observations to answer the study's stated question." },
    ],
  }),
  page("Select a benchmark and comparison window", [
    "A benchmark provides a reference against which an outcome is interpreted. It might be the same instrument before an event, a broad market series, a matched comparison group, or a defined prior value. Each choice answers a different question and rests on assumptions. A previous close, for instance, offers a convenient reference but may be separated from the event by many hours and other information.",
    "A comparison window should be selected with respect to the event and data frequency. A one-minute window can capture a rapid quote response but may be sensitive to timestamp errors. A daily window may smooth short-lived effects and include many unrelated events. The analysis should justify the interval and, where useful, report results across several reasonable windows rather than rely on one arbitrary choice.",
    "A benchmark should be measured on compatible terms. Confirm instrument units, time zones, adjustment methods, data source, and session coverage. A market index that includes a different trading calendar or delayed observations may not align with the sample. If a benchmark is constructed, document its constituents and weights. If an index is used, name it and explain why it is relevant.",
    "Relative performance is a comparison, not a causal identification strategy by itself. Subtracting a broad-market return from a security return can contextualize movement, but it does not automatically remove all confounding factors. The security may have industry-specific news, different volatility, or different session behavior. Explain assumptions and avoid claims stronger than the design supports.",
    "Benchmark sensitivity is informative. Calculate whether the core descriptive result changes when using a nearby event window or a plausible alternative baseline. If conclusions reverse under small changes, report that fragility. If they remain similar, that is evidence of robustness to those particular choices, not proof that every alternative explanation has been eliminated.",
  ], "Choose two plausible benchmarks for a fictional event and explain what question each answers differently.", {
    examples: [{
      title: "Two baselines, two comparisons",
      illustrative: true,
      steps: [
        "Compare an event-window price to the immediately preceding midpoint.",
        "Separately compare the same window with a broad-market return.",
        "Report each formula and the distinct interpretation it supports.",
      ],
      conclusion: "A benchmark contextualizes the outcome but does not alone identify causation.",
    }],
  }),
  page("Handle confounding events and selection", [
    "A confounder is a factor associated with both the event exposure and the measured outcome that can complicate interpretation. In market data, concurrent announcements, broad market moves, changes in trading status, and scheduled economic releases may occur within the same window. A careful study searches for relevant concurrent events and states how they are handled. Not every possible factor can be observed, so residual uncertainty remains.",
    "Selection rules affect conclusions. Filtering to instruments with complete data may overrepresent active securities; excluding halted or thinly traded observations can remove precisely the conditions of interest. Define exclusions before calculating primary results, report how many observations are affected, and compare included and excluded groups when feasible. Do not hide exclusions that materially alter the sample.",
    "Repeated events create dependence. Several events for one issuer or trading day may not be independent observations. A large number of rows does not necessarily mean a large number of independent cases. Statistical methods should account for clustering or repeated measurements where appropriate, and the report should make the unit of analysis explicit. For descriptive exercises, even a simple event count and sample design help prevent overclaiming.",
    "A comparison group can be affected by the same event or by spillovers, making it a poor control. Conversely, an apparently clean comparison may differ systematically in size, liquidity, sector, or trading hours. State the selection criteria and inspect comparability before interpreting differences. Matching on observed features may help, but it does not eliminate unobserved differences automatically.",
    "The most honest report distinguishes measured checks from unresolved threats. It can say which concurrent events were reviewed, which records were unavailable, and how sensitive results were to exclusions. Avoid claiming “no confounding” merely because none was noticed. The goal is to make the reasoning inspectable and proportionate, not to imply that observational data offer experimental control.",
  ], "For a fictional sample with a halt and a concurrent sector announcement, state how you would report both without silently dropping either.", {
    tables: [{
      title: "Common design threats",
      headers: ["Threat", "Possible response", "Remaining caution"],
      rows: [
        ["Concurrent news", "Record timing and test stated windows", "Unobserved events may remain."],
        ["Missing or halted periods", "Report counts and apply prespecified rules", "Exclusions can change the population."],
        ["Non-comparable controls", "Check observable features and disclose selection", "Unobserved differences may persist."],
      ],
    }],
  }),
  page("Report estimates, uncertainty, and robustness", [
    "An estimate summarizes data under a method; uncertainty describes how much confidence the evidence supports. A point estimate alone can hide a small sample, noisy measurements, or sensitivity to assumptions. Report the sample size, summary statistic, units, and a suitable uncertainty measure when the design supports one. Do not use a confidence interval as a substitute for discussing data quality or identification.",
    "Statistical significance is not the same as economic importance. A tiny difference may be statistically detectable in a large sample, while a potentially meaningful difference may be imprecise in a small one. State the effect size and its units, then explain practical relevance cautiously. Avoid presenting a threshold crossing as proof of mechanism, safety, quality, or a profitable opportunity.",
    "Robustness checks ask whether a result persists under reasonable methodological alternatives. Examples include nearby event windows, alternate benchmarks, or a stated sample filter. These checks should be chosen for a reason, not searched without limit until a preferred result appears. Report the set of checks and distinguish confirmatory from exploratory work. A result robust to three specified choices is not necessarily robust to every possible design.",
    "Multiple outcomes increase the chance of finding at least one striking pattern by chance. If many metrics or windows are examined, disclose the number and whether adjustments or a prespecified primary outcome were used. A narrative focused only on the most favorable result can mislead readers even when each calculation is correct. A compact results table helps show the full set of planned outcomes.",
    "Use plain-language uncertainty that names its source: few events, incomplete venue coverage, imprecise timestamps, or a design unable to separate concurrent causes. State whether the result is descriptive, associational, or intended as causal. The label should follow the method. If the design does not establish causation, say so directly and explain what additional data or design would be needed.",
  ], "Write a results sentence that includes a point estimate, sample size, unit, and one stated limitation without asserting causality.", {
    examples: [{
      title: "A bounded result statement",
      illustrative: true,
      steps: [
        "Suppose the median quoted spread rises by $0.01 across 24 sampled events.",
        "State the measure, sample size, and observation window.",
        "Note that venue coverage is limited and the result is descriptive.",
      ],
      conclusion: "Effect size, sample, and limitation should appear together in the report.",
    }],
  }),
  page("Separate descriptive evidence from causal inference", [
    "A descriptive event analysis reports what the chosen observations did around the event. An associational analysis estimates how variables moved together under a defined design. A causal analysis asks what would have happened without the event and requires assumptions or a design that makes a counterfactual credible. These categories are not interchangeable. A before-and-after comparison is often descriptive unless additional identification logic is supplied.",
    "A causal claim should specify the treatment or event, outcome, population, counterfactual, and assumptions. Researchers may use comparison groups, natural experiments, or other methods, but each has requirements and failure modes. A method name alone does not establish validity. Explain why the design supports the claimed contrast and what evidence would challenge its assumptions. A reader should be able to identify which observations estimate the treated outcome and which information supports the unobserved alternative; if that contrast is unclear, the causal interpretation needs more work.",
    "Market events are often anticipated or selectively timed. If participants expect an announcement, some price adjustment may occur before the formal timestamp. If the event itself responds to market conditions, timing may not be independent of the outcome. These possibilities complicate simple causal stories. Include pre-event patterns and event-timing evidence where relevant, while avoiding a claim that all anticipation has been measured. A quiet pre-event series does not prove that no one anticipated the event, especially when sampling is sparse or the relevant information was not observed.",
    "A strong causal interpretation can still be bounded. It applies to a defined population, period, treatment, and outcome under stated assumptions; it does not automatically generalize to every venue or later regime. External validity should be considered separately from internal identification. A result may be credible for one market setting yet uncertain elsewhere. Report the institutional context, data coverage, and time period so another researcher can judge whether the findings reasonably transfer to a different instrument or market structure.",
    "When the design is descriptive, that can still be valuable. It documents a pattern, identifies data limitations, and motivates a stronger follow-up. Say “the observed measure changed after the event” rather than “the event caused the change” unless the design supports the causal verb. This language protects readers from mistaking sequence for mechanism and gives future research a clear path. The distinction should appear in titles, abstracts, charts, and summaries as well as in detailed methods; otherwise a cautious analysis can be overstated when condensed.",
  ], "Classify three hypothetical statements as descriptive, associational, or causal, and rewrite any overclaim to match its evidence.", {
    definitions: [
      { term: "Descriptive analysis", explanation: "A summary of observed values under a stated sample and method." },
      { term: "Causal inference", explanation: "An estimate of an event's effect relative to a credible counterfactual under explicit assumptions." },
    ],
  }),
], [
  choice("What should be specified before examining outcomes?", "The event definition, sample, window, and primary measure", ["Only the most favorable benchmark", "The desired conclusion", "A causal story"], "Prespecification reduces ambiguity and selective analysis."),
  choice("What does a benchmark do?", "Provides a defined comparison for an analytical question", ["Guarantees causal identification", "Removes every confounder", "Ensures future predictability"], "A benchmark is a comparison reference, not a causal design by itself."),
  choice("How should a concurrent event be treated?", "Document it and apply stated design rules", ["Ignore it if inconvenient", "Call it the cause without testing", "Delete related observations silently"], "Concurrent events can affect interpretation and should be made transparent."),
  choice("What does statistical significance establish?", "Evidence relative to a specified statistical model and threshold", ["Economic importance", "Causality", "A profitable strategy"], "Significance does not alone establish practical importance or cause."),
  choice("Why disclose sample size and exclusions?", "They define evidence coverage and possible selection effects", ["They prove the benchmark is correct", "They remove all bias", "They make the result permanent"], "Readers need to understand which observations support the result."),
  choice("What is a robustness check for?", "Sensitivity to reasonable stated methodological alternatives", ["Finding any method that supports the preferred result", "Avoiding disclosure", "Guaranteeing causality"], "Checks test stability under selected alternatives and should be reported."),
  choice("When is before-and-after evidence generally descriptive?", "When no credible design identifies a counterfactual", ["Whenever timestamps exist", "When a chart is smooth", "When the sample is large"], "Sequence alone does not establish what would have happened otherwise."),
  choice("Why distinguish exploratory from confirmatory analysis?", "They differ in whether hypotheses and choices were set before results", ["Exploratory work is always invalid", "Confirmatory work guarantees truth", "The terms refer to data frequency"], "Transparency about analysis timing helps calibrate evidence."),
  choice("What does a point estimate omit by itself?", "Sample context and uncertainty", ["Its own numerical value", "The unit if shown", "The formula if stated"], "An estimate needs context, precision, and limitations."),
  choice("What is appropriate if the design cannot establish a cause?", "Report the observed pattern and state the causal limitation", ["Use causal language anyway", "Hide the event window", "Infer motive from a quote"], "Claims should match what the design identifies."),
]);

const integratedCaseLesson = makeLesson(5, [
  page("Set up the fictional Harbor Tools investigation", [
    "This integrated case uses fictional company Harbor Tools and entirely invented market observations. It is a methods exercise, not a description of a real security or venue. The question is whether a public product announcement coincided with changes in selected price and quote measures. The word “coincided” is intentional: the case does not assume the announcement caused any observed movement. Keep that boundary visible throughout the analysis.",
    "The supplied scenario states that the announcement was publicly released at 10:00 Eastern Time. A fictional vendor provides a venue-specific top-of-book snapshot at 9:59:30 and another at 10:02:00, plus a reported trade at 10:01:10. The case does not provide direct order messages, other venue feeds, or proof of clock synchronization. The data are deliberately limited so the learner must separate calculation from inference.",
    "At 9:59:30 the snapshot shows a $41.20 bid for 300 shares and a $41.28 ask for 200 shares. At 10:02:00 it shows a $41.24 bid for 250 shares and a $41.34 ask for 150 shares. The reported trade is 500 shares at $41.30. These hypothetical values let learners calculate spreads and midpoints, but they do not establish that the trade interacted with the displayed quote or that all records share identical event timing.",
    "The first task is to verify the question and fields. Is the outcome the absolute spread, midpoint, bid, ask, visible size, or trade price? Does “coincided with a change” refer to the two snapshots or to a more complete interval? What is the feed's coverage? What timestamp does each record use? The case lacks enough specification to answer all of these operationally, so conclusions must be explicitly conditional on the supplied description.",
    "A good case log lists observations without narrative: quote sides and sizes at each snapshot, the trade size and price, the announcement time, source scope, and missing records. It then identifies calculations and limitations separately. This structure prevents a common error: turning a small set of numbers into a confident story about investor sentiment, order flow, or causality.",
  ], "Create an observation table for Harbor Tools with one row per supplied record and columns for event, time, field, value, and scope limitation.", {
    tables: [{
      title: "Harbor Tools supplied observations",
      headers: ["Time (ET)", "Observation", "Supplied value"],
      rows: [
        ["9:59:30", "Bid / ask and displayed sizes", "$41.20 x 300 / $41.28 x 200"],
        ["10:00:00", "Fictional announcement", "Public product announcement"],
        ["10:01:10", "Reported trade", "500 shares at $41.30"],
        ["10:02:00", "Bid / ask and displayed sizes", "$41.24 x 250 / $41.34 x 150"],
      ],
    }],
  }),
  page("Calculate the stated quote measures", [
    "The first displayed absolute spread is ask minus bid: $41.28 - $41.20 = $0.08 per share. Its midpoint is the average of the two prices: ($41.28 + $41.20) / 2 = $41.24. These are arithmetic summaries of the supplied quote. They do not state the quantity executable at midpoint or prove that either displayed size remained available after the snapshot.",
    "The second displayed absolute spread is $41.34 - $41.24 = $0.10. Its midpoint is ($41.34 + $41.24) / 2 = $41.29. The absolute spread widened by two cents between the two supplied snapshots, while the midpoint rose by five cents. The calculation is reproducible from the provided values, but the snapshots leave a gap in which quote events and executions may have occurred.",
    "Displayed bid size changed from 300 to 250 shares, a net decrease of 50 in the sampled snapshots. Displayed ask size changed from 200 to 150 shares, also a net decrease of 50. These net differences do not reveal whether interest executed, was canceled, was replaced, or moved to another price. Without event messages, describe the changes as snapshot differences rather than as order-flow causes.",
    "The reported trade price of $41.30 is one cent above the second midpoint and two cents below the second ask. This comparison is only arithmetic if the record times, quote condition, venue scope, and trade reporting semantics align. The trade at 10:01:10 precedes the 10:02 snapshot as supplied, but the case provides no receipt-time fields or route information. Do not assume it interacted with the later displayed quote.",
    "Present a calculation table with formulas, not only rounded conclusions. Keep the first and second snapshot values separate and state units. If adding a relative spread or percentage move, define the denominator. The case's most robust result is limited: the displayed quote values differ between the two stated sample times. The data do not describe every intervening event or all market venues.",
  ], "Verify the two spreads and midpoints, then state why the reported trade cannot be treated as proof of a fill at either snapshot quote.", {
    examples: [{
      title: "Harbor Tools quote calculations",
      illustrative: true,
      steps: [
        "9:59:30 spread: $41.28 - $41.20 = $0.08; midpoint = $41.24.",
        "10:02:00 spread: $41.34 - $41.24 = $0.10; midpoint = $41.29.",
        "The supplied midpoint rises $0.05 and the spread widens $0.02.",
      ],
      conclusion: "These comparisons describe two snapshots and do not reconstruct the intervening order or execution sequence.",
    }],
  }),
  page("Evaluate what the announcement sequence can show", [
    "The stated announcement time falls between the two quote snapshots, and the reported trade also falls between them. The case therefore supports a time ordering under its fictional timestamps: one snapshot precedes the announcement; the trade follows it; the later snapshot follows both. It does not establish whether the announcement caused the trade or quote changes. Other information, market-wide changes, and unobserved order events could also matter.",
    "A descriptive event statement could say: “In the supplied Harbor Tools venue snapshots, the quoted spread increased from eight to ten cents and the midpoint increased from $41.24 to $41.29 between 9:59:30 and 10:02 Eastern Time.” This sentence identifies measures, values, and window. It does not claim that the product announcement produced the changes or that the venue observations represent the whole market.",
    "A causal interpretation would require more than this small before-and-after comparison. A researcher could collect broader venue data, event-level order and trade records, a longer pre-event period, a relevant comparison group, and information about concurrent news. Even then, the method would need to address anticipation, selection, timing, and other confounders. The added records would improve analysis but would not automatically prove causality.",
    "The sample is sparse: only two quote snapshots bracket the event. It can miss a temporary spread widening or narrowing, a sequence of quote revisions, or multiple trades. The measured difference could depend on the exact sample times. A sensitivity analysis might compare additional prespecified windows, but the case supplies no further observations. Do not fabricate values to fill the gap; state which data are missing.",
    "This exercise demonstrates a useful progression: calculate first, describe second, hypothesize third, and identify what evidence could discriminate among hypotheses. A hypothesis can guide further data collection, but it is not a result. The learner should distinguish what the given inputs establish from what a richer design might test, and should not present a proposed follow-up as if it had already been performed.",
  ], "Write one descriptive finding and one untested causal hypothesis for the Harbor Tools case; label them clearly.", {
    definitions: [
      { term: "Temporal sequence", explanation: "The ordering of supplied events by their stated timestamps, subject to timestamp definitions and quality." },
      { term: "Causal hypothesis", explanation: "A proposed explanation that requires further evidence and a design addressing plausible alternatives." },
    ],
  }),
  page("Design the next data request", [
    "A useful data request is driven by the unresolved question. To distinguish quote changes from executions or cancellations, request relevant event-level messages with event type, price, quantity, order status, and timestamps, subject to access and privacy rules. To broaden market scope, request comparable feeds for additional venues or a consolidated source. To assess the announcement timeline, obtain an authoritative publication record and clarify the event timestamp.",
    "Request technical definitions as well as records. Ask what each timestamp measures, what clocks and time zones are used, how late or corrected messages are represented, whether sizes are displayed or include reserve interest, and what venue or market coverage applies. Without definitions, adding more rows can create false precision. Preserve both the source's original fields and any normalized values used in analysis.",
    "A follow-up should prespecify its outcomes and windows. It might examine quoted spread and midpoint around the event, while separately tracking depth and trades. It should choose a comparison baseline, define treatment of missing intervals and corrections, and state how concurrent announcements or market-wide movement will be considered. If the goal is descriptive, say so; if causal, explain the proposed counterfactual and assumptions.",
    "The request should be proportionate. Do not ask for personally identifying customer data when aggregated or de-identified records answer the question. Follow licensing, privacy, retention, and access controls for market data. A research purpose does not remove contractual limits. If the provider cannot supply requested fields, document the gap and adjust the research question rather than silently substituting unrelated data.",
    "A complete data request has a deliverable and acceptance criteria: source and coverage, field dictionary, interval, timestamps, conditions, correction policy, permitted use, and expected file format. It also identifies how missing values and duplicates are represented. This specificity helps the analyst determine whether the returned material can support the planned calculation before spending time interpreting it.",
  ], "Write a concise request for the additional fields needed to distinguish executions, cancellations, and quote changes, including one scope and one privacy constraint.", {
    tables: [{
      title: "Follow-up evidence request",
      headers: ["Question", "Potential data", "Definition to confirm"],
      rows: [
        ["What changed between snapshots?", "Order and quote event messages", "Event types, clocks, corrections"],
        ["Was the pattern market-wide?", "Comparable additional venue or consolidated data", "Coverage and eligibility"],
        ["Did an execution occur at the shown price?", "Trade and order linkage if available", "Reporting, matching, and time semantics"],
      ],
    }],
  }),
  page("Present a bounded integrated conclusion", [
    "A final case report should separate its question, method, results, and limitations. The question asks whether specified quote measures changed between two supplied snapshots around a fictional announcement. The method calculates spread and midpoint from each matched bid and ask. The result states the values and differences. The limitation notes sparse sampling, venue-specific coverage, missing event-level messages, and the absence of a causal design.",
    "The report can state that the sampled spread increased from $0.08 to $0.10 and the midpoint increased from $41.24 to $41.29. It can also report that the displayed sizes fell by 50 shares on each side between the snapshots. Every number should be traceable to a supplied field and formula. The report should not call the trade a fill against either quote unless the records establish the interaction and timing.",
    "A careful interpretation may say the observed pattern is consistent with several possible market responses around the announcement, but the evidence cannot identify which mechanism produced it. It should avoid unsupported language such as “the announcement caused buyers to rush in” or “the market validated the news.” Those phrases imply intent and causality not contained in the fictional sample.",
    "The conclusion should explain what would change confidence: denser event-level observations, clearer timestamp semantics, broader venue coverage, a longer comparison period, and a defensible comparison design. It should not promise that any one additional field will resolve every uncertainty. Further evidence can address particular gaps while leaving others, such as unobserved confounders, unresolved.",
    "A disciplined report is useful even when it cannot answer the strongest causal question. It provides verified arithmetic, clarifies the data boundary, and specifies a reproducible next step. It also protects readers from mistaking an illustrative exercise for investment advice or a real security analysis. All Harbor Tools values are hypothetical and should remain labeled as such wherever they are reused.",
  ], "Prepare a four-part conclusion: question, measured results, limitation, and the next data needed; keep the fictional status explicit.", {
    examples: [{
      title: "Harbor Tools conclusion structure",
      illustrative: true,
      steps: [
        "Question: how did selected quote measures differ across two supplied timestamps?",
        "Result: spread rose by $0.02 and midpoint by $0.05 in the hypothetical venue sample.",
        "Limit: sparse snapshots cannot establish the cause or market-wide conditions.",
        "Next step: request aligned event messages and broader, documented coverage.",
      ],
      conclusion: "The report is descriptive, bounded, and explicit that the case is fictional.",
    }],
  }),
], [
  choice("What is the first Harbor Tools spread?", "$0.08", ["$0.05", "$0.10", "$0.01"], "The first ask of $41.28 minus bid of $41.20 is $0.08."),
  choice("What is the second snapshot midpoint?", "$41.29", ["$41.24", "$41.30", "$41.34"], "The average of $41.24 bid and $41.34 ask is $41.29."),
  choice("What does the two-snapshot spread comparison show?", "The sampled spread increased by $0.02", ["The announcement caused wider spreads", "All venues widened", "The trade executed at the ask"], "The arithmetic shows a two-cent increase between supplied snapshots, not its cause."),
  choice("What do the size snapshots establish?", "A 50-share net decrease on each displayed side in the supplied observations", ["Cancellations caused both changes", "Every displayed order executed", "Market-wide depth fell by 100 shares"], "The sample supports net differences, not the underlying events or wider market coverage."),
  choice("Why not link the 10:01:10 trade to the later quote automatically?", "The case lacks order linkage and full timing semantics", ["The price is always invalid", "The trade occurred before the announcement", "Quotes cannot be compared"], "The provided data do not establish interaction or complete event timing."),
  choice("What is a defensible descriptive conclusion?", "The sampled spread and midpoint differed between the stated timestamps", ["The announcement caused a rally", "Investors agreed with the announcement", "Every venue changed"], "This conclusion reports the supplied measurements without unsupported cause."),
  choice("What additional data could distinguish execution from cancellation?", "Relevant event-level order and trade messages", ["A company biography", "A chart image alone", "The prior close only"], "Event-level records can help separate types of changes if their fields and coverage suffice."),
  choice("What does the case say about Harbor Tools?", "All company and market values are fictional", ["It reports a real listed company", "It is a trading recommendation", "It guarantees an outcome"], "The scenario explicitly uses invented values for a methods exercise."),
  choice("Why request a field dictionary?", "To understand event, timestamp, size, and coverage definitions", ["To make sparse data complete", "To identify investor motives", "To guarantee a causal result"], "Definitions are needed to interpret the returned data correctly."),
  choice("How should the final conclusion be classified?", "Descriptive and bounded by the supplied sample", ["Causal proof", "A market-wide forecast", "An investment recommendation"], "The case lacks the scope and design needed for causal or market-wide conclusions."),
]);

export const authoredMarketPriceDiscoveryLessons: AuthoredMarketLesson[] = [
  evidenceLesson,
  priceFormationLesson,
  auctionLesson,
  eventStudyLesson,
  integratedCaseLesson,
];
