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
const venueSources = [
  references.nyseTrading,
  references.nyseTradingInfo,
  references.nyseAuctions,
  references.orderTypes,
  references.finraAbout,
];

function makePage(
  lessonId: string,
  number: number,
  title: string,
  objectives: string[],
  paragraphs: string[],
  exercise: string,
  sources = venueSources,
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

const caseId = "market-foundations-and-structure-chapter-3-lesson-3";
const casePages: LessonPage[] = [
  makePage(
    caseId,
    1,
    "Set up a fictional venue-comparison case",
    [
      "Distinguish a scheduled auction from continuous trading in a stated scenario.",
      "Identify the venue facts that are supplied and those still unknown.",
      "Avoid treating a public schedule as proof of a customer execution.",
    ],
    [
      "Use a wholly fictional company, Seabrook Materials, whose common shares trade during a stated U.S. market day. A fictional investor submits an order to buy 100 shares with a limit price of $31.00. The case note says the order was entered before an opening event, but it does not identify a destination, security eligibility record, or final execution report. A separate public page lists an opening auction for a particular exchange. These details allow a process analysis; they do not prove that the investor's order was routed to or accepted by that auction.",
      "The first task is to label the evidence. The 100-share quantity and $31.00 limit are stated case assumptions. The existence of an opening event is a statement from the venue's public schedule, subject to the page's market scope and date. The order's destination, the security's eligibility, and any resulting fill are unknown. Do not silently combine these facts into a story that the order participated in the auction. A schedule tells when a venue intends to conduct an event; only the relevant order and execution records can establish an individual customer's result.",
      "NYSE's public trading resources list multiple market platforms and provide distinct schedules and auction information. The official auction page describes eligibility and event timelines for the NYSE markets it covers. This makes it a useful primary source for the venue's published process, but not a universal rulebook. Seabrook's fictional order could be routed elsewhere, rejected, queued, or handled in another permitted way. The case must say which path occurred before the learner can make an order-specific conclusion.",
      "The analytical question should therefore be narrow: what evidence would be required to determine whether the 100-share order participated in an opening auction and what quantity, if any, executed? To answer it, the learner needs the exact security identifier, relevant market and date, official eligibility information, order event history, destination or handling records, and transaction confirmation. If the task also asks whether settlement occurred, obtain the post-trade or account record. Different questions require different sources, even when they concern the same order.",
      "A venue-comparison exercise also asks what outcome is being measured. Was the investor seeking execution at the earliest available time, a maximum purchase price, participation in a particular event, or a full 100-share fill? A limit order constrains price but may remain unfilled, as FINRA's investor guidance explains for securities orders. The case does not state the investor's broader objective or any broker instructions beyond the limit. Avoid judging the outcome as good or bad before those conditions and the actual market data are known.",
    ],
    "List the five facts needed to determine whether the Seabrook order entered the opening auction and whether it filled.",
    venueSources,
    {
      examples: [{
        title: "Public schedule versus private order evidence",
        illustrative: true,
        steps: [
          "A public venue page lists an opening auction for a defined market.",
          "The fictional customer order states 100 shares and a $31.00 limit but names no destination.",
          "The case provides no order event history or execution confirmation.",
        ],
        conclusion: "The public schedule cannot establish whether the individual order participated or executed.",
      }],
    },
  ),
  makePage(
    caseId,
    2,
    "Compare the auction event with a later quote",
    [
      "Calculate a quote midpoint without treating it as an executable price.",
      "Separate an auction print from a later continuous-session quote.",
      "Align timestamps, size, and order conditions before comparison.",
    ],
    [
      "The case adds a hypothetical opening-auction print of $30.95 and, several minutes later, a continuous-market quote of $30.90 bid and $31.00 ask. The arithmetic midpoint of the later quote is $30.95: the bid plus ask divided by two. This numerical equality does not prove that the auction and later quote represented the same market state, available size, or executable opportunity. One is an auction result at a specific event time; the other is a later pair of displayed prices with its own source and conditions.",
      "The investor's buy limit at $31.00 could be compatible with the later ask price in the simplified illustration, but that alone does not establish a fill. Quote time, displayed size, order arrival, venue, routing, and priority rules matter. A quote may change before an order arrives or represent less than the requested 100 shares. FINRA cautions that displayed prices may differ from actual execution prices as markets move and orders take time. Therefore, a learner cannot infer the 100-share result from the ask alone.",
      "The auction print also cannot be assumed to have been available for the investor's complete order. It may reflect a transaction at a particular size under the venue's process, while the customer order may have been entered elsewhere or may not have met the relevant conditions. To compare the print with the later quote, record the same security identifier, venue, local time and time zone, price units, and quantity context. Without those fields, the comparison is arithmetic only and must not be presented as an execution-quality finding.",
      "A benchmark should answer a specific question. If the question is what the published opening price was, consult the official auction result. If it is what the market displayed when the broker received the limit, obtain time-aligned quote data. If it is what the customer actually paid, inspect the execution confirmation. If it is whether the trade completed, inspect the relevant settlement or position record. These sources can differ without contradicting one another because they describe different stages and events.",
      "The case includes no customer execution confirmation, no quote size, no order destination, and no record showing that the investor's order was eligible for the auction. A careful conclusion can state the midpoint and identify the missing fields, but it cannot say the investor bought at $30.95 or $31.00. The learner should distinguish calculations derived from supplied numbers from historical observations and order-specific facts. This separation is especially important when a price happens to match across two different records.",
    ],
    "Calculate the later quote midpoint and explain why it does not prove a 100-share execution at that price.",
    [references.nyseAuctions, references.orderTypes],
    {
      tables: [{
        title: "Illustrative price observations",
        headers: ["Observation", "Time context", "What it supports"],
        rows: [
          ["$30.95 auction print", "Opening event", "A reported auction price at that event, subject to source details"],
          ["$30.90 bid / $31.00 ask", "Several minutes later", "A later two-sided quote under its stated size and time"],
          ["$30.95 midpoint", "Calculated from later quote", "Arithmetic reference, not a guaranteed execution"],
        ],
      }],
    },
  ),
  makePage(
    caseId,
    3,
    "Reconstruct the order path and venue evidence",
    [
      "Trace order receipt, handling, venue interaction, and reported fill separately.",
      "Identify which participant records can establish each stage.",
      "Avoid inferring a venue route from a general market calendar.",
    ],
    [
      "Reconstruct the fictional order path as a sequence of questions rather than a presumed chain. When did the broker receive the instruction? Was the order accepted with its limit and quantity intact? Was it routed to a destination, handled internally, or otherwise processed under the applicable arrangements? Did a venue report a fill? Was the remaining quantity canceled, left open, or expired? The case does not answer these questions. Each answer requires a record tied to the same security, customer order, and time period.",
      "The broker's order event history can establish the recorded instruction and subsequent status changes. Routing or handling records may identify where the order was sent, subject to the broker's disclosures and applicable rules. A venue's own event or execution record can support activity at that system. A customer confirmation reports fills; a later account or settlement record can clarify completion and position. A public auction schedule identifies the expected process, not the route or result for Seabrook's customer. Do not use a general source to fill a transaction-specific evidence gap.",
      "If a fill occurred at $31.00, a simple 100-share gross purchase amount would be $3,100 only if all 100 shares executed at that price. A partial fill of 40 shares at $31.00 would instead represent $1,240 before costs, leaving 60 shares to investigate. These calculations are useful checks, not facts about the case. The order's actual quantity, fill prices, and any fees must be verified before an analyst reports an amount as paid.",
      "Venue participation may involve event-specific order types, cutoffs, eligibility, or restrictions. NYSE's official materials provide timelines and eligibility information for its own markets, and they may change over time. Do not assume that a pre-open order is eligible merely because it was submitted before the event. Compare the order's type and timestamp with the venue rules for the correct symbol and date. If the case does not identify the venue, say that the applicable auction rules cannot yet be selected.",
      "A complete reconstruction should preserve negative outcomes too. An order may be rejected, receive no fill, or fill only part of its quantity; none of those results is equivalent to a missing record. Look for an explicit event code or status from the relevant system. If records are absent, state that the event is not established by available evidence. This distinction prevents a learner from mislabeling a lack of proof as proof of rejection, cancellation, or misconduct.",
    ],
    "Create a six-step timeline and list one record that could verify each step for the fictional order.",
    venueSources,
  ),
  makePage(
    caseId,
    4,
    "Evaluate the limits of auction and quote data",
    [
      "Distinguish schedule, imbalance, quote, print, and customer execution data.",
      "Identify the source scope and time precision of each observation.",
      "State limitations before drawing a venue-quality conclusion.",
    ],
    [
      "Market data are produced for different purposes. A schedule describes when an event is planned; an eligibility list describes which securities may participate; an imbalance message reports a snapshot under a stated method; a quote reports displayed interest; and a trade print reports a transaction. A customer execution confirmation connects a result to an order. These data types should not be substituted for one another. NYSE publishes schedules, auction resources, and market data information for its own systems, while FINRA provides investor explanations of order types and operates certain reporting facilities.",
      "Each record has a time resolution and scope. A page may state times in Eastern Time, while an account system uses UTC or local time. A message captured only to the minute cannot establish an event ordering that depends on seconds. A quote without displayed size cannot establish how many shares were available. An auction result without customer identifiers cannot establish whether Seabrook participated. Capture the original timestamp, zone, venue, security identifier, size, and status before aligning records.",
      "A venue model can be compared on its stated features, but a single customer outcome cannot prove the model's overall quality. A fill at the opening price might result from a specific order and eligibility; a different fill later could reflect market changes. A public auction process can be transparent about its published rules while still leaving an individual order's handling unknown. To evaluate broader performance, define a sample, time period, order population, benchmark, and outcome measure. An anecdotal case is not enough for a market-wide conclusion.",
      "Potential comparisons include fill rate, price improvement relative to a defined benchmark, displayed depth, transaction costs, or time to execution. Each measure has limitations. Fill rate depends on order type and price; price improvement requires a suitable benchmark; displayed depth can change; cost estimates must include relevant fees; and time-to-execution depends on the customer's instruction. The researcher should choose a measure that matches the question and disclose omitted data. Avoid claiming that one venue is categorically superior based on an unmatched sample.",
      "For Seabrook, the supported facts are limited to the fictional order terms, the assumed auction print, and the later quote. The case does not supply order-level routing, quote size, eligibility, execution, or settlement evidence. A valid conclusion can calculate the later midpoint and explain how the source types differ. It cannot characterize the broker's routing, confirm customer participation, or rank the venue's performance. A limitation is an important result because it defines what the next evidence request must contain.",
    ],
    "Classify each supplied item as schedule, quote, print, order, execution, or settlement evidence; identify what each cannot establish alone.",
    [references.nyseTradingInfo, references.nyseAuctions, references.orderTypes],
  ),
  makePage(
    caseId,
    5,
    "Write a bounded venue-comparison conclusion",
    [
      "Summarize the case using only supported facts and calculations.",
      "Name the evidence needed to determine route, fill, and completion.",
      "Avoid asserting a best price or improper handling without a standard.",
    ],
    [
      "A defensible conclusion might state that the fictional investor submitted a 100-share buy limit at $31.00 before a scheduled opening event. The venue's public page lists an auction for specified markets, and the case supplies a separate $30.95 auction print and a later $30.90/$31.00 quote. The later quote midpoint is $30.95 by arithmetic. These observations do not establish that the investor's order reached the named venue, participated in the event, or executed. The conclusion should separate the exercise assumptions from the source facts.",
      "The next evidence request should match the unresolved question. Ask the broker for the order ticket, timestamped event history, and routing or handling information; consult the venue's eligibility list and rules for the specific security and date; request any execution confirmation and final order status; and obtain settlement or account-position records if completion is at issue. If comparing execution quality, gather contemporaneous market data with size and conditions. A general market page cannot replace these records.",
      "Do not call the hypothetical price “best” without identifying the standard and available alternatives. A fair comparison could require the contemporaneous national best bid and offer or another relevant benchmark, depending on applicable rules and question. A quote midpoint is not automatically executable, and the auction print is not necessarily available to every order. The sources in this lesson support general concepts and NYSE's published schedules; they do not establish all rules for all markets or decide a real customer complaint.",
      "The final note should preserve unknowns explicitly: order destination, auction eligibility, filled quantity, remainder status, costs, and settlement. It should also state that the case is fictional and not investment advice. A new execution report could change the analysis; a more specific venue record could show whether the symbol was eligible; a final status message could resolve the remainder. Naming what would change the conclusion makes the work transparent and easier for another reviewer to verify.",
      "This case integrates the chapter's central method: identify the venue model, verify its published procedure, align the order and market records, calculate only from stated inputs, and limit the conclusion to what the evidence can support. Auction and continuous observations can coexist without being interchangeable. A careful analyst explains the process rather than treating one screen or price as the whole market. Later chapters can build on this method when studying instruments, order priority, liquidity, costs, and price discovery.",
      "The memo should preserve the difference between the fictional assumptions and the published NYSE information. The company, order, and prices are invented; the venue page supplies only a general description of its own procedures. This boundary lets the learner practice with realistic concepts without implying that an actual investor or issuer experienced the scenario.",
    ],
    "Write a 150–220 word conclusion with two supported observations, one calculation, three unknowns, and the next records to obtain.",
    venueSources,
  ),
];

const caseQuestions: Omit<LessonQuestion, "id">[] = [
  {
    type: "number",
    prompt: "What is the arithmetic midpoint of a $30.90 bid and a $31.00 ask?",
    answer: 30.95,
    explanation: "($30.90 + $31.00) ÷ 2 = $30.95; the midpoint is not necessarily executable.",
  },
  {
    type: "true-false",
    prompt: "A public opening-auction schedule proves the Seabrook order participated in that auction.",
    answer: false,
    explanation: "The schedule describes the venue's event, not the customer's route, eligibility, or execution.",
  },
  {
    type: "multiple-choice",
    prompt: "Which record most directly establishes the customer's actual fill?",
    options: ["An execution confirmation tied to the order", "A public market calendar", "A general venue description", "A later quote midpoint"],
    answer: "An execution confirmation tied to the order",
    explanation: "Order-specific execution evidence is needed to establish an individual customer's fill.",
  },
  {
    type: "number",
    prompt: "If 40 of 100 shares fill at $31.00, what is the gross amount for those shares?",
    answer: 1240,
    explanation: "40 × $31.00 = $1,240 before costs; the remaining quantity requires separate status evidence.",
  },
  {
    type: "true-false",
    prompt: "A quote midpoint equal to an earlier auction print proves the same price was available for the same quantity.",
    answer: false,
    explanation: "The observations differ in time and may differ in size, conditions, and execution availability.",
  },
  {
    type: "multiple-choice",
    prompt: "What is required before comparing an auction result with a later quote?",
    options: [
      "Aligned security, venue, time, size context, units, and market conditions",
      "Only a matching numerical price",
      "The issuer's name",
      "The customer's preferred outcome",
    ],
    answer: "Aligned security, venue, time, size context, units, and market conditions",
    explanation: "Numerical equality alone does not establish comparable trading conditions.",
  },
  {
    type: "short-answer",
    prompt: "Name one record needed to determine whether the order remainder stayed open or was canceled.",
    answer: "The broker's complete order event history or final order-status record.",
    explanation: "The original order and a partial fill do not show the remainder's final status.",
  },
  {
    type: "true-false",
    prompt: "An auction print guarantees that every eligible investor could trade the full order at that price.",
    answer: false,
    explanation: "The print reflects a specific auction outcome and does not guarantee every order's participation or quantity.",
  },
  {
    type: "short-answer",
    prompt: "What is one reason the public venue schedule cannot determine a customer's route?",
    answer: "The schedule describes the venue's event timing, while customer routing must be shown by broker or order-specific records.",
    explanation: "Public event information and private order handling records answer different questions.",
  },
  {
    type: "multiple-choice",
    prompt: "Which conclusion is best supported by the case?",
    options: [
      "The later quote midpoint is $30.95, but the customer's auction participation and execution are unknown",
      "The investor definitely bought all 100 shares at $30.95",
      "The broker violated the venue rules",
      "The order settled at the opening auction",
    ],
    answer: "The later quote midpoint is $30.95, but the customer's auction participation and execution are unknown",
    explanation: "The case supports a calculation and a clear statement of missing order-specific evidence.",
  },
];

const exerciseId = "market-foundations-and-structure-chapter-3-lesson-4";
const exercisePages: LessonPage[] = [
  makePage(
    exerciseId,
    1,
    "Set up a neutral comparison of two market models",
    [
      "Define a comparison question before selecting venue data.",
      "Identify which attributes are published and which require transaction records.",
      "Avoid ranking venues before aligning the evidence.",
    ],
    [
      "This practical exercise compares two fictionalized market descriptions without naming them as actual providers. Model A describes scheduled opening and closing auctions alongside a continuous core session. Model B describes a dealer quoting prices to customers and reporting completed transactions through applicable market arrangements. The descriptions are teaching abstractions; real venues and markets can combine features. The task is not to decide which is better but to identify what data would be needed to compare a stated outcome fairly.",
      "Start by writing one research question, such as: “For comparable 100-share limit orders in the same security and time window, how did fill rate and execution price differ?” This question already requires several conditions: the security, order side, size, price limit, time window, customer instructions, fees, and definition of fill. If the researcher instead asks about published session structure, public venue pages may be sufficient. One source set cannot answer every question, so the data plan follows the question.",
      "NYSE's public pages provide a real example of primary venue documentation: they list multiple market platforms and publish trading information, auction timelines, and eligibility details. FINRA's materials describe broker-dealer roles and general order-type trade-offs. These sources can help define Model A's features and the intermediary layer, but they do not provide a complete dataset for a cross-venue execution study. A comparison must obtain order-level and market data from sources that match its sample and question.",
      "Create a table with columns for model, matching or quotation process, public session information, available order types, data available, fee information, and unknowns. Do not fill every cell from a single marketing page. Distinguish an official rule or schedule from an explanatory statement, a market-data observation, and a participant's own report. If a fact is not available, mark it unknown and record what source might supply it. The table should preserve the limits of each claim.",
      "A neutral comparison avoids loaded language. “Auction-based” does not automatically mean fairer; “dealer-based” does not automatically mean less transparent; and “continuous” does not guarantee liquidity. Each statement requires operational definitions and evidence. The student should describe the features that can be verified and avoid judging market quality until the measure and evidence are set. This reduces confirmation bias and makes a later result more reproducible.",
      "For example, a comparison of execution price could define the benchmark as a time-aligned midpoint, but must also disclose that midpoint is not necessarily executable. A fill-rate study must count orders that received no execution, not just completed orders. A cost study must use the same fee categories for both models. These design choices determine what the resulting statistic means and prevent the analyst from selecting a measure that favors one model after inspecting the data.",
    ],
    "Write a comparison question and list six control variables that would make two venue samples comparable.",
    venueSources,
    {
      examples: [{
        title: "Neutral comparison design",
        illustrative: true,
        steps: [
          "Choose the same security, date range, order side, order size, and limit condition.",
          "Define whether the outcome is fill rate, execution price, cost, or time.",
          "Collect venue, broker, market-data, and fee records appropriate to the selected measure.",
        ],
        conclusion: "A venue ranking is not meaningful until sample conditions and outcome measures are aligned.",
      }],
    },
  ),
  makePage(
    exerciseId,
    2,
    "Collect official session and auction information",
    [
      "Use venue publications to record sessions, event times, and eligibility.",
      "Distinguish scheduled procedures from order-specific outcomes.",
      "Preserve access dates and the exact market scope.",
    ],
    [
      "For Model A, consult the operator's official trading information and auction pages. Record the market name, eligible security group, date, time zone, order-entry period, auction time, and any stated imbalance or freeze periods relevant to the question. NYSE's public pages show why it is necessary to distinguish among multiple markets and product groups. Do not copy one market's opening schedule and treat it as universal for all exchange-listed securities.",
      "The public schedule supports a statement about what the operator publishes for the specified market. It does not show that a particular broker accepted an order, that the order qualified for the event, or that a fill occurred. For those questions, collect order and execution records. If the order entry time falls near a cutoff, use an event history precise enough to determine whether receipt occurred before or after the relevant limit. Minute-level timestamps may not resolve a seconds-level cutoff.",
      "Capture the access date and page version or archived source if the exercise concerns a historical trading day. Current pages can be updated, and holiday calendars or session schedules can change. If a source does not identify a security's eligibility, find the relevant list or rule. If no such evidence is available, mark eligibility unknown. Do not infer it from the issuer's presence on a general exchange site or from a ticker symbol alone.",
      "For Model B, obtain the dealer or intermediary's published service disclosures and any official transaction-reporting rules that apply. A general FINRA description of trade-reporting facilities can identify a broad market-transparency function, but it does not prove that a specific dealer used a particular facility or that all order interest was displayed. The source must be matched to the exact claim. A customer-facing quote and a reported execution are also distinct records.",
      "Add a source-quality column to the table: primary operator page, regulator or SRO guidance, transaction record, or secondary explanation. Note what each page can and cannot prove. This step prevents an official schedule from being used to assert a customer outcome and prevents an educational page from being treated as an order-specific audit trail. The goal is a transparent evidence set, not a large collection of links with no connection to the research question.",
      "A robust log also records when the source was accessed and whether it describes current or historical operations. If a venue page is updated, the newer description may not apply to a past order. Preserve a dated copy or archive when reconstructing history, and note if the original version is unavailable. A precise citation helps another learner identify whether a discrepancy reflects a changed procedure or an incorrect interpretation.",
    ],
    "Prepare a source log for two official pages and state the exact claim each supports and one limitation.",
    [references.nyseTradingInfo, references.nyseAuctions, references.finraAbout],
  ),
  makePage(
    exerciseId,
    3,
    "Compare order and execution records under shared conditions",
    [
      "Select equivalent orders and verify their conditions before comparison.",
      "Calculate execution outcomes only from confirmed fills.",
      "Keep order-routing and venue data distinct.",
    ],
    [
      "Suppose the exercise receives two fictional order records for the same security: a 100-share buy limit at $20.00 routed toward Model A and a 100-share buy limit at $20.00 handled through Model B. Before comparing outcomes, verify that both were entered on the same date, in the same time window, with the same duration, eligibility, account type, and units. If one order was submitted during an auction and the other during continuous trading, that difference is part of the treatment and must be stated rather than ignored.",
      "Record every fill separately: quantity, price, timestamp, destination, and any correction or cancellation. If Model A reports 60 shares at $19.99 and Model B reports 80 shares at $20.00, the confirmed fill quantities are different, but this alone does not prove one model is superior. The remaining 40 or 20 shares may have different final statuses, and costs or market conditions may differ. Confirm that each record reflects the same order and the full observation period before calculating total or average execution amounts.",
      "For a fully executed order, a weighted average price is calculated from the sum of each fill's price multiplied by its quantity, divided by total executed quantity. This arithmetic describes the fills only. It does not reveal the price available for the unfilled quantity or whether the execution met a specified benchmark. Include commissions, fees, rebates, and other costs only when the data are verified and the comparison defines how to treat them. Do not add estimated costs to one model but omit them from the other.",
      "Routing records and venue records answer separate questions. The broker history can show where or how it handled an instruction, subject to the details available; a venue report can show interaction or execution within that system; a customer confirmation can show the customer-facing fill. If a field is missing from one model's records but present in the other, note the resulting measurement limitation. Do not interpret absence of public data as proof that no activity occurred.",
      "A fair comparison also reports sample selection. If the study includes only filled orders, it may exclude unfilled orders and bias fill-rate conclusions. If it includes only one security or a small number of days, results may not generalize. Record exclusions, missing data, order conditions, and time windows. The exercise is designed to teach experimental discipline, not to supply an empirical ranking of actual exchanges or dealer systems.",
      "The student should also distinguish customer-directed order instructions from venue-level conditions. A limit price, time-in-force, or cancellation request can constrain the outcome independently of the market model. If the data do not preserve those instructions, the sample may not contain comparable orders. Do not repair this gap by assuming that every customer wanted immediate execution or submitted identical conditions. Report the limitation and request the original order tickets.",
    ],
    "Calculate a weighted average for two confirmed fills and list the records needed to compare total cost across the two models.",
    [references.orderTypes, references.nyseAuctions, references.registeredProfessionals],
  ),
  makePage(
    exerciseId,
    4,
    "Interpret results without overclaiming",
    [
      "Separate observed results from causal explanations.",
      "Identify confounding factors that could affect a venue comparison.",
      "State conclusions within the sample and source limitations.",
    ],
    [
      "An observed difference in fill rate or average price does not automatically show that the venue model caused the difference. Orders may have arrived at different times, faced different market depth, used different routes, or had different customer constraints. The venue itself may not be the only changing factor. A comparison should identify these potential confounders and either control for them, stratify results, or state that causal attribution is not possible from the available data.",
      "The measure must fit the purpose. Fill rate can matter when completion is the question, but a higher rate may come with a different price; price improvement depends on a valid benchmark; total transaction cost needs complete fee information; and latency requires reliable event timestamps. A single metric cannot summarize every aspect of market quality. Define the trade-off in advance and explain how unfilled orders are treated. Avoid selecting a favorable measure after seeing the results.",
      "If Model A's auction page reports a published event and Model B's transaction data show a dealer execution, those sources do not necessarily provide equivalent detail. The researcher should identify differences in coverage, reporting delay, and data definitions. A comparison is strongest when both sides use compatible records and the same measurement window. If that is not possible, present the data separately and avoid a single ranked conclusion.",
      "Write descriptive findings first: number of orders observed, fills, average price, costs included, time period, and missing records. Then state interpretations as hypotheses rather than facts. For example, “Model A had a higher fill rate in this sample” is different from “Model A guarantees better execution.” The first may be supported by the chosen data; the second is a universal causal claim that the exercise cannot establish.",
      "A responsible report also explains uncertainty and limits. It should mention the small or selected sample, unobserved order flow, incomplete quotes, and the particular U.S. securities context if those apply. The conclusion should not be used as investment advice or as a claim about a real intermediary. If new order records or a broader dataset become available, the comparison can be revised. Documenting what would change the conclusion is a key part of evidence-based analysis.",
      "Interpret apparent differences against the records' collection methods. A delayed transaction report and a real-time venue feed may cover different moments or populations, so comparing their raw totals can be misleading. Record reporting delays, exclusions, and correction rules for both data sets. If the methods cannot be aligned, present separate descriptive results and state plainly that the available sources do not support a direct ranking.",
    ],
    "Write one descriptive finding and one unsupported causal claim from a hypothetical result, then explain the difference.",
    [references.nyseTrading, references.nyseTradingInfo, references.orderTypes],
  ),
  makePage(
    exerciseId,
    5,
    "Submit a reproducible venue-comparison memo",
    [
      "Present the research question, data, method, and limits in a clear memo.",
      "Support each conclusion with the source best suited to the claim.",
      "Identify missing data and next steps without asserting a universal winner.",
    ],
    [
      "A complete memo starts with the comparison question and defines its sample: instrument, dates, order side, size, price conditions, session, and customer constraints. It then identifies Model A and Model B in neutral terms and cites the official sources used to describe their published processes. State whether the study covers an auction, continuous session, dealer quotation, or a combination. If the venue or routing destination is unknown for any order, say so and avoid assigning that observation to a model.",
      "The method section explains how orders were matched, which data fields were used, how partial fills were treated, how costs were calculated, and how missing records were handled. Include formulas and units so another analyst can reproduce each figure. Preserve source access dates and data timestamps. If the sample compares different periods or security eligibility, explain why the comparison remains valid or narrow the conclusion accordingly.",
      "The results section should distinguish schedule facts, quote observations, execution records, calculations, and interpretation. Do not use NYSE's published schedule as proof of a fill, or FINRA's general materials as proof of a particular broker's route. For transaction claims, cite transaction records. For venue rules, cite the venue's own current documentation. For oversight scope, cite the relevant regulator or SRO. This source-role discipline makes the memo more reliable than an unsupported aggregate score.",
      "The limitations section should include any missing quote size, incomplete order history, unknown routing, unverified costs, sample selection, and jurisdictional scope. Explain whether these gaps could change the reported comparison. Avoid saying one model is “best” unless the criteria, sample, and evidence support that exact conclusion. A useful memo may conclude that the available data are insufficient to rank the models and propose what to collect next.",
      "Finish with a concise, bounded conclusion and a reproducibility checklist. Another learner should be able to locate the source pages, identify which orders were included, repeat the calculations, and see what remains uncertain. Do not present an illustrative case as an actual trade or the memo as investment guidance. This exercise develops an analytical workflow that can be reused for later studies of market depth, transaction costs, execution priority, and price discovery.",
      "A quality memo will not always produce a winner. It may show that the official materials describe different mechanisms but that available transaction data are insufficient for a statistical comparison. That is a legitimate finding when the evidence is incomplete. State what additional sample, time-aligned quote data, or order history could change the result, and retain the analysis so it can be revisited rather than overstated.",
    ],
    "Draft a one-page memo outline with research question, sample, measures, source list, findings, limitations, and next evidence request.",
    venueSources,
  ),
];

const exerciseQuestions: Omit<LessonQuestion, "id">[] = [
  {
    type: "multiple-choice",
    prompt: "What should be defined before comparing two venue models?",
    options: [
      "The research question, sample, and outcome measure",
      "Which venue the analyst prefers",
      "A conclusion before collecting data",
      "A slogan for each model",
    ],
    answer: "The research question, sample, and outcome measure",
    explanation: "The question determines which records and controls are needed.",
  },
  {
    type: "true-false",
    prompt: "An official venue schedule proves a particular customer's order executed.",
    answer: false,
    explanation: "A schedule describes a planned market event; order-specific records establish individual outcomes.",
  },
  {
    type: "multiple-choice",
    prompt: "Which set of controls improves comparability between orders?",
    options: [
      "Same security, period, side, size, limit, and customer conditions",
      "Different securities and different times",
      "Only a shared venue name",
      "Only the average price",
    ],
    answer: "Same security, period, side, size, limit, and customer conditions",
    explanation: "Aligned order and market conditions reduce confounding in the comparison.",
  },
  {
    type: "number",
    prompt: "If an order fills 40 shares at $19.90 and 60 shares at $20.00, how many shares were executed?",
    answer: 100,
    explanation: "40 + 60 = 100 shares; prices and costs must still be analyzed separately.",
  },
  {
    type: "true-false",
    prompt: "A higher fill rate in a small hypothetical sample proves a venue model is universally superior.",
    answer: false,
    explanation: "The sample may be limited or confounded and cannot support a universal causal claim.",
  },
  {
    type: "multiple-choice",
    prompt: "Which record best establishes an individual customer's reported fill?",
    options: [
      "An order-specific execution confirmation",
      "A public market-hours calendar",
      "A general venue product page",
      "An investor education glossary",
    ],
    answer: "An order-specific execution confirmation",
    explanation: "Transaction-specific records support the reported customer result.",
  },
  {
    type: "short-answer",
    prompt: "Name one confounding factor in a comparison of an auction order and a dealer execution.",
    answer: "Different arrival times, market depth, order conditions, routes, or customer constraints can confound the comparison.",
    explanation: "A difference cannot be attributed to venue design until relevant conditions are considered.",
  },
  {
    type: "true-false",
    prompt: "A missing routing field proves that no route or venue interaction occurred.",
    answer: false,
    explanation: "Missing data indicate an evidence gap, not proof that the event did not occur.",
  },
  {
    type: "short-answer",
    prompt: "What should a comparison memo do when its records are insufficient to rank two models?",
    answer: "State the limitation, report only supported observations, and specify the next data needed.",
    explanation: "A bounded conclusion is more reliable than an unsupported ranking.",
  },
  {
    type: "multiple-choice",
    prompt: "Which source is best suited to establish a venue's published auction schedule?",
    options: [
      "The venue operator's official current auction information",
      "A customer's remembered price",
      "A generic broker app screenshot",
      "An unrelated security quote",
    ],
    answer: "The venue operator's official current auction information",
    explanation: "The venue's official documentation is the primary source for its published schedule.",
  },
];

const knowledgeId = "market-foundations-and-structure-chapter-3-lesson-5";
const knowledgePages: LessonPage[] = [
  makePage(
    knowledgeId,
    1,
    "Check venue vocabulary and evidence types",
    [
      "Distinguish access, venue, quote, auction, execution, and settlement.",
      "Match each concept to an appropriate evidence source.",
      "Avoid treating a market label as proof of an order outcome.",
    ],
    [
      "A venue is a system where eligible trading interests can interact under its rules. A broker or access service can receive and route an order without being the venue itself. A quote reports displayed interest under stated conditions; an auction is a defined event; an execution report records a fill; and settlement or an account record addresses later completion or position. These terms describe different stages and data types. The learner should use the exact word that matches the record rather than replacing every event with “trade.”",
      "A public venue page can establish published market information, such as a schedule, eligible securities, or auction procedure within its scope. It cannot establish that a customer's order was routed there or executed. A broker's order history can show a recorded instruction and status changes, but may not establish every venue condition. An execution confirmation can show reported fills, while a settlement or custody record answers a later question. A source should be selected based on the claim, not because it is easy to access.",
      "NYSE's public resources demonstrate that one operator may publish information for multiple platforms and instruments. Its auction pages identify schedules and eligibility for the markets covered. FINRA explains certain order types and broker-dealer roles. These are useful sources for general U.S. securities concepts, but they do not prove an individual investor's path or every venue's rule. If a question concerns a different operator, instrument, or country, consult that authority's current materials and state the change in scope.",
      "A common error is to infer execution from a quote, participation from an auction schedule, or settlement from an execution confirmation. Another is to assume a brokerage app is the matching venue because it displays an order status. Correct these errors by asking what the record directly shows, who created it, what time and quantity it covers, and which claim remains unsupported. A clear answer may be “the route is not established” rather than a guess.",
      "The assessment rewards source literacy. A page title, brand, or chart can provide clues, but the method and definitions matter. Preserve dates, time zones, units, and security identifiers. If those details are missing, explain why they matter. The goal is not to memorize every trading system; it is to distinguish records that describe a market structure from records that describe one customer's transaction.",
      "The same vocabulary applies when a source uses different terminology. A provider might call an order “accepted,” “working,” “routed,” or “live,” and another might use a different label. Read the status definitions and do not assume two systems mean precisely the same thing. If a status is ambiguous, quote the term used by the source and request clarification instead of translating it into a stronger claim such as “executed” or “settled.”",
    ],
    "For four evidence items, classify each as venue information, quote, order, execution, or post-trade evidence.",
    venueSources,
    {
      definitions: [
        { term: "Evidence type", explanation: "The category of record, such as schedule, quote, order, execution, or settlement." },
        { term: "Source scope", explanation: "The market, instrument, time, and claim that a source is designed to describe." },
      ],
    },
  ),
  makePage(
    knowledgeId,
    2,
    "Test auction and continuous-market reasoning",
    [
      "Distinguish scheduled events from continuous order interaction.",
      "Interpret price observations without treating them as guarantees.",
      "Identify the data needed to compare event prices.",
    ],
    [
      "A scheduled auction gathers eligible interest for a defined event under a venue's procedure; a continuous session allows eligible interests to interact over time under its rules. Some markets combine both. NYSE publishes schedules, auction timelines, and eligibility information for its own markets, demonstrating that event participation depends on the specific market and instrument. A pre-opening instruction may be queued rather than executed immediately, and not every security or order type is necessarily eligible.",
      "An auction print, later quote, and customer execution answer different questions. A print records a transaction at an event; a quote describes displayed interest at a time; an execution confirmation connects fills to a customer order. A quote midpoint can be calculated from bid and ask, but it is not automatically an available price for a particular quantity. If two observations happen to match numerically, the match does not erase the difference in time, size, and process.",
      "Before interpreting an auction-related order, verify the venue, date, time zone, security eligibility, order type, receipt time, and final status. For a continuous order, verify the quote source, displayed size, arrival time, destination, and every reported fill. If the research compares outcomes, define a matching benchmark and include fees where relevant. These requirements may appear demanding, but without them the analyst cannot distinguish the market mechanism from the broker's handling or the customer's stated instructions.",
      "A halt, delayed opening, session extension, holiday, or time-zone conversion can change the interpretation of a timestamp. A general schedule does not prove that a specific market was open for a particular security at the actual event time. Use current or archived official status information and preserve the original timestamp. If the evidence has only minute-level precision, do not claim a sequence that requires a more precise order of events.",
      "The correct conclusion remains bounded. A learner may state that the official page lists a scheduled event and that a separate record reports a later quote. Without the order history and execution confirmation, the learner cannot claim that the customer participated or filled. If the stage is unknown, name the record that could resolve it. This careful reasoning is more reliable than treating the auction price as a universal benchmark or assuming an order was executed because the market was open.",
      "In a written response, make the time sequence explicit: the venue schedule, the order receipt, the auction event, any later quote, and the final customer record. Do not reorder events based on when they appear in a downloaded file unless the timestamps and time zones are understood. If the order and auction times cannot be aligned, state that the relationship between them is not established by the available data.",
    ],
    "State one conclusion supported by a public auction page and one that requires customer-specific order records.",
    [references.nyseAuctions, references.nyseTradingInfo, references.orderTypes],
  ),
  makePage(
    knowledgeId,
    3,
    "Evaluate a venue comparison",
    [
      "Select a defined outcome measure for comparing market models.",
      "Control for order and market conditions that affect results.",
      "Separate descriptive findings from causal claims.",
    ],
    [
      "A venue comparison must define what “better” means before looking at results. Possible outcomes include fill rate, execution price relative to a benchmark, transaction cost, displayed depth, or time to execution. Each measure answers a different question and has limits. Fill rate depends on order conditions and price; cost analysis needs complete fees; depth can change; and price improvement requires a defensible contemporaneous benchmark. One headline metric cannot summarize every feature of market quality.",
      "The sample should align on the instrument, side, order size, price limit, time window, session, customer constraints, and relevant market conditions. Comparing a closing auction with a dealer quote from another hour introduces time and process differences. Excluding unfilled orders can distort fill-rate results. If one dataset is more complete than another, disclose the mismatch. A careful study may conclude that it cannot rank the models with the available data; that is a valid result, not a failure.",
      "Descriptive and causal statements should be separated. “This sample had a higher observed fill rate” describes the data if the sample and calculation are documented. “This model caused better outcomes for all investors” is a broader claim that requires evidence, controls, and a defined population. A small fictional exercise cannot support such a universal conclusion. Write the sample size, period, selection method, missing data, and assumptions beside any result.",
      "Official venue pages are best suited to published rules, schedules, and market descriptions for that venue. Broker records are needed for customer order handling; confirmations support fills; market-data records support benchmark comparisons; and settlement or account records support completion. FINRA investor education can explain general order behavior but not decide whether a particular order was properly handled. Match each statement to the source with the right scope and authority.",
      "A useful conclusion identifies limitations that could change the result. Missing routing, quote size, fee data, or order status may materially affect a comparison. The learner should state which facts are known, which are calculated, and which are not established. Avoid labels such as “best execution” unless the applicable standard, data, and analysis support them. This knowledge check tests research discipline, not a recommendation to choose one venue or order type.",
      "A useful final check is to ask whether a different valid benchmark could reverse the result. If it could, explain why the current benchmark was selected and whether other measures were tested. Do not present a single measure as comprehensive when the chosen data cover only one part of the trading process. This transparency allows readers to evaluate the method rather than simply accept the conclusion.",
    ],
    "Write one descriptive and one causal statement about a hypothetical venue result. Explain why only one is supported.",
    venueSources,
  ),
  makePage(
    knowledgeId,
    4,
    "Recognize time, eligibility, and source limits",
    [
      "Check time zones and event precision before reconstructing trading activity.",
      "Verify security eligibility under the correct venue and date.",
      "Keep official information within its stated scope.",
    ],
    [
      "Market schedules are tied to a venue, product, and date. NYSE's trading information lists different sessions for different market groups and instruments, and its auction page identifies eligibility and event timelines. These pages are primary sources for the operator's published information, but they do not define every exchange's schedule. A ticker's presence on a general website does not prove that a particular security could participate in a particular event on a particular date.",
      "Timestamps can be reported in Eastern Time, UTC, local device time, or a vendor's own convention. Preserve the original zone and precision before converting. Daylight-saving changes and holidays can create apparent mismatches. If one record is rounded to a minute and another shows seconds, the analyst may not be able to establish which event came first. State that limitation and request a more precise log if event order affects the conclusion.",
      "Eligibility must also be verified. An operator may run several platforms and may restrict specific events to designated securities or order types. The fact that a market held an auction does not prove that the fictional symbol was eligible. Consult the correct security list and current rules. If the source uses a different symbol class, exchange, or date, do not transfer the eligibility conclusion without checking.",
      "A source's authority is claim-specific. The exchange is authoritative about its own published schedule and rules; FINRA explains its own oversight and reporting functions; a broker's transaction records describe customer-order events; and account records describe the recorded position. No source automatically authenticates facts outside its scope. This is why a good report cites the exact page and describes what it can establish rather than merely attaching a familiar organization's name.",
      "When two records conflict, consider whether they describe different clocks, quantities, event types, or versions. Preserve both, note their sources, and seek clarification from the relevant operator or intermediary. Do not select one solely because it agrees with the expected story. A discrepancy may reveal a correction, display delay, or scope mismatch, but those are hypotheses until confirmed. Accurate uncertainty is a core skill in market research.",
      "If a security changes its symbol or share class, use the identifier applicable on the event date rather than matching by company name alone. Corporate actions can also affect units and displayed prices. The exercise does not require the learner to research a real issuer, but it does require awareness that identifiers and records must correspond to the same instrument. A mismatched security can invalidate an otherwise careful timestamp comparison.",
    ],
    "Given two timestamped records with different time zones, list the steps needed before comparing their event order.",
    [references.nyseTradingInfo, references.nyseAuctions, references.finraAbout],
  ),
  makePage(
    knowledgeId,
    5,
    "Synthesize a careful market-structure conclusion",
    [
      "Combine venue description, order data, calculation, and limitations.",
      "Identify the next source needed to resolve an unknown.",
      "Avoid unsupported venue rankings or personal trading advice.",
    ],
    [
      "A complete venue conclusion states the instrument, market, time period, process, and evidence. It distinguishes a published auction schedule from a displayed quote, a customer order, a reported execution, and settlement. It shows calculations with units and assumptions, and it identifies who created each record. If the conclusion concerns a particular customer, it uses transaction-specific evidence rather than relying solely on public market descriptions. If a critical record is unavailable, the conclusion says so clearly.",
      "A short, careful answer might say: “The official page lists an opening auction for the specified market, and the case includes a later two-sided quote. The customer order history and execution confirmation are missing, so participation, fill quantity, and price are not established.” This statement is informative because it describes both what is known and what is not. It does not claim that a broker failed, a venue was superior, or an investor had access to the auction.",
      "The next step depends on the unresolved question. Ask the broker for order acceptance, routing, and event history; consult the venue for eligibility and event rules; retrieve contemporaneous quotes and size for a comparison; and obtain final post-trade records for settlement or account position. If the question concerns regulatory obligations, identify the jurisdiction and activity and consult current official authority. Do not promise that every record is publicly available or that every provider must disclose it without checking the applicable rules.",
      "A market-model ranking requires a well-designed sample, a clear benchmark, consistent inclusion rules, and complete enough data. A fictional example is useful for practicing the method but cannot establish empirical performance. The same venue can produce different results across time, order size, securities, and conditions. A general exchange page or investor guide cannot replace research data. State the scope of any finding and avoid extending it beyond the sample.",
      "The chapter's transferable lesson is to analyze the mechanism and the evidence separately. Learn what the venue publishes, then establish what happened to the specific order, then evaluate the outcome using a defined measure. Do not use a quote as proof of execution or an auction schedule as proof of participation. Do not present a model comparison as a recommendation. A sound conclusion is reproducible, source-aware, and honest about uncertainty.",
      "Before finalizing, check that every claim has an appropriate source, every calculation shows its inputs, every unresolved fact is named, and no market model is described as universally superior. Ask a peer to follow the evidence trail and identify where the conclusion depends on an assumption. If the peer cannot reproduce a result, add the missing data or narrow the claim. This is the standard of clarity expected in the later applied chapters.",
    ],
    "Write a 100–150 word conclusion with one published venue fact, one order-specific unknown, and the next evidence source.",
    venueSources,
    {
      examples: [{
        title: "Bounded conclusion from incomplete records",
        illustrative: true,
        steps: [
          "An official page lists a scheduled auction for a specified market.",
          "A case file contains a later quote but no order history or customer execution record.",
          "The analyst reports the schedule and quote, then identifies the missing order evidence.",
        ],
        conclusion: "Public market information supports process claims, but not a customer-specific participation or fill claim.",
      }],
    },
  ),
];

const knowledgeQuestions: Omit<LessonQuestion, "id">[] = [
  {
    type: "multiple-choice",
    prompt: "What is the main difference between a venue schedule and an execution confirmation?",
    options: [
      "A schedule describes a published event; a confirmation reports an order-specific fill",
      "Both prove that every order executed",
      "A confirmation describes a market calendar",
      "A schedule records settlement for a customer",
    ],
    answer: "A schedule describes a published event; a confirmation reports an order-specific fill",
    explanation: "The sources answer different questions and should not be substituted.",
  },
  {
    type: "true-false",
    prompt: "A matching price between an auction print and later quote proves they were equally executable.",
    answer: false,
    explanation: "The observations can differ in time, size, venue, and trading conditions.",
  },
  {
    type: "multiple-choice",
    prompt: "Which data should be aligned before comparing venue outcomes?",
    options: [
      "Instrument, period, order side and size, conditions, and outcome measure",
      "Only the venue brand",
      "Different orders from different dates",
      "A selected screenshot and desired result",
    ],
    answer: "Instrument, period, order side and size, conditions, and outcome measure",
    explanation: "Aligned samples make a comparison more reproducible and reduce confounding.",
  },
  {
    type: "number",
    prompt: "What is the midpoint of a $30.90 bid and $31.00 ask?",
    answer: 30.95,
    explanation: "($30.90 + $31.00) ÷ 2 = $30.95; the calculation does not prove availability.",
  },
  {
    type: "true-false",
    prompt: "A higher fill rate in one small sample proves that a venue model is universally superior.",
    answer: false,
    explanation: "The sample may be limited, selected, or affected by confounding factors.",
  },
  {
    type: "multiple-choice",
    prompt: "Which records are most relevant to establishing a customer's order route and fill?",
    options: [
      "Broker order history and transaction-specific execution records",
      "A general venue description only",
      "A public trading calendar only",
      "A market midpoint alone",
    ],
    answer: "Broker order history and transaction-specific execution records",
    explanation: "Order-specific records are needed to determine routing and execution for a customer.",
  },
  {
    type: "short-answer",
    prompt: "Why should original time zones be preserved?",
    answer: "Different records may use different time zones or precision, and conversion can change the apparent event order.",
    explanation: "Time provenance is required for accurate reconstruction.",
  },
  {
    type: "true-false",
    prompt: "A missing venue eligibility record proves that a security was ineligible.",
    answer: false,
    explanation: "Missing evidence is an unknown; the correct eligibility source must be checked.",
  },
  {
    type: "short-answer",
    prompt: "What should a learner do when venue data cannot support a ranking?",
    answer: "Report only the supported observations, state the data limitation, and identify what evidence is still needed.",
    explanation: "A bounded conclusion is stronger than an unsupported venue ranking.",
  },
  {
    type: "multiple-choice",
    prompt: "Which statement best reflects the chapter's analytical method?",
    options: [
      "Describe the venue process, verify the specific order, and assess results using a defined measure",
      "Assume every order at an auction receives its price",
      "Use one quote as proof of settlement",
      "Rank venues from their marketing descriptions",
    ],
    answer: "Describe the venue process, verify the specific order, and assess results using a defined measure",
    explanation: "The method separates public market design from individual transaction evidence and outcome analysis.",
  },
];

export const authoredMarketVenueCaseLessons: AuthoredMarketLesson[] = [
  {
    courseId,
    lessonId: caseId,
    language: "en",
    pages: casePages as AuthoredMarketLesson["pages"],
    questions: makeQuestions(caseId, caseQuestions),
  },
  {
    courseId,
    lessonId: exerciseId,
    language: "en",
    pages: exercisePages as AuthoredMarketLesson["pages"],
    questions: makeQuestions(exerciseId, exerciseQuestions),
  },
  {
    courseId,
    lessonId: knowledgeId,
    language: "en",
    pages: knowledgePages as AuthoredMarketLesson["pages"],
    questions: makeQuestions(knowledgeId, knowledgeQuestions),
  },
];
