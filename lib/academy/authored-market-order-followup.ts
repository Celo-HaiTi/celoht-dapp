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
const orderSources = [references.orderTypes, references.stocks];
const quoteSources = [references.orderTypes, references.nyseTradingInfo, references.nyseTrading];

function makePage(
  lessonId: string,
  number: number,
  title: string,
  objectives: string[],
  paragraphs: string[],
  exercise: string,
  sources = orderSources,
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

const practiceId = "market-foundations-and-structure-chapter-5-lesson-4";
const practicePages: LessonPage[] = [
  makePage(
    practiceId,
    1,
    "Set up an order-choice comparison",
    [
      "Translate an order objective into explicit instruction parameters.",
      "Compare market, limit, and stop conditions without choosing for the learner.",
      "Record what evidence is required to assess an outcome.",
    ],
    [
      "This exercise uses fictional orders in a made-up U.S. equity, Harbor Systems, solely to practice reading instructions. The scenario offers three objectives: attempt an immediate purchase, cap the maximum purchase price, or activate a sale after a trigger condition. These objectives are not recommendations. A learner should identify the exact order parameters for each objective and explain the trade-offs without claiming that one instruction is universally best or appropriate for a real investor.",
      "Build a comparison table with security identifier, side, quantity, order type, limit or stop values, time-in-force, eligible session, broker definition, and final status. Add columns for price boundary, execution uncertainty, and evidence needed. A market order generally prioritizes execution but has no specified price cap; a limit sets a price boundary but may not fill; a stop can activate a different order type after its trigger. The accepted instruction, not the user's general intention, determines which terms need reconstruction.",
      "For the first objective, a market order might be consistent with prioritizing execution, but its final price and quantity remain uncertain. For the second, a buy limit defines the maximum price the buyer accepts, while a sell limit defines a minimum. For the third, distinguish a stop-market from a stop-limit and state what order becomes active after the trigger. FINRA's order-types guidance describes these general mechanics and warns that actual quotes and execution prices can differ.",
      "Do not fill unknown fields with typical values. If the scenario omits duration, do not assume day or good-till-canceled. If it does not name a broker's trigger reference, write “verify firm definition.” If a market quote lacks size, do not claim that the full order could execute at that price. The worksheet should make gaps visible and connect each gap to the record that could answer it, such as a broker disclosure, accepted order ticket, venue rule, or execution report.",
      "The comparison is complete when a reviewer can see what each instruction constrains and what it leaves open. It should not rank the instructions by expected profitability. That would require a defined objective, market data, order conditions, and an evaluation method that this case does not provide. The exercise develops a disciplined process for translating a stated purpose into verifiable fields while preserving uncertainty about price, fill, timing, and firm-specific handling.",
      "A second reviewer should be able to trace every parameter to either the case prompt or an identified firm definition. If the scenario uses an assumed stop trigger, label it as such; if a field comes from a broker disclosure, preserve the disclosure date. This makes the matrix reusable without turning its fictional values into defaults for later cases. The final row should identify what new record would change the comparison, such as a final fill or a different accepted time-in-force.",
    ],
    "Complete a three-order matrix for immediate execution, price protection, and trigger-based activation; identify one unresolved condition for each.",
    orderSources,
    {
      tables: [{
        title: "Order-choice comparison worksheet",
        headers: ["Objective", "Candidate instruction", "Constraint", "Uncertainty to preserve"],
        rows: [
          ["Seek execution", "Market", "No stated price cap", "Final price and quantity"],
          ["Cap purchase price", "Buy limit", "Cannot exceed limit", "Whether any quantity fills"],
          ["Activate after trigger", "Stop or stop-limit", "Trigger and resulting order", "Trigger method and post-trigger outcome"],
        ],
      }],
    },
  ),
  makePage(
    practiceId,
    2,
    "Test price limits against a changing quote",
    [
      "Apply buy and sell limit boundaries to a hypothetical quote.",
      "Distinguish a quote touch from an order fill.",
      "Identify size, priority, and timing evidence.",
    ],
    [
      "Assume a fictional quote begins at $18.40 bid and $18.55 ask, then changes to $18.50 bid and $18.60 ask several seconds later. A buy limit at $18.50 sets a maximum purchase price; a sell limit at $18.50 sets a minimum sale price. The same number has different directional meaning. Write each condition explicitly before deciding whether a displayed quote is compatible with the limit. The quote is still only a snapshot, not an execution confirmation.",
      "At the first snapshot, the $18.55 ask is above the $18.50 buy limit, so the displayed offer does not satisfy the buy's maximum price. The $18.40 bid is below the $18.50 sell limit, so that bid does not meet the seller's minimum. At the second snapshot, the bid reaches $18.50, which may be compatible with a sell limit, but does not prove a fill. The order's active time, available quantity, venue rules, and priority still matter.",
      "A quote can update before an order arrives or while it is being routed. A displayed price does not show the customer's queue position or guarantee that the displayed quantity remains available. If an order seeks 200 shares but the quote displays only 30, the snapshot cannot establish a full execution. A price can also be represented differently across consolidated data and venue-specific feeds. Record the source, timestamp, side, size, and market scope before comparing the quote with an order.",
      "For a meaningful reconstruction, request the accepted order terms and order event history, plus market data aligned to the same security and time window. A final execution record is needed to establish filled quantity and price. If the market briefly touched the limit but the order received no fill, the explanation may depend on priority, available size, routing, or the exact timing; do not select one cause without evidence. The exercise teaches what can be inferred and what remains unknown.",
      "Write the conclusion in conditional language: “At the first quote, the displayed ask was above the buy limit; the later bid equaled the sell limit, but the quote alone does not establish a sale.” This wording is more accurate than “the buy could not execute” or “the sell should have filled” because the complete market and order records are absent. A sound comparison distinguishes price compatibility from actual execution and highlights the data required to decide the latter.",
      "When presenting the two snapshots, retain their order and interval rather than merging them into one quote. A learner may calculate the spread at each moment, but cannot infer that prices evolved smoothly or that every intermediate price was available. If the dataset contains only these two observations, say so. A denser time series and venue-specific data would be needed to study queue behavior or execution probability, and an order confirmation would still be needed to establish an actual customer fill.",
    ],
    "For both snapshots, classify each limit as price-compatible or not, and list why compatibility does not prove execution.",
    orderSources,
    {
      examples: [{
        title: "Quote compatibility is not a fill",
        illustrative: true,
        steps: [
          "A $18.50 buy limit is above the first $18.55 ask, so that displayed offer is not within the limit.",
          "A later $18.50 bid matches a sell limit's minimum price condition.",
          "Neither observation establishes quantity, queue position, or a customer execution.",
        ],
        conclusion: "Price compatibility can be assessed from a quote, but a fill requires order-linked evidence.",
      }],
    },
  ),
  makePage(
    practiceId,
    3,
    "Analyze stop triggers and resulting orders",
    [
      "Distinguish stop activation from subsequent market execution.",
      "Compare stop-market and stop-limit outcomes under a gap.",
      "Name broker and market records needed to assess a trigger.",
    ],
    [
      "The exercise provides a fictional position and two hypothetical sell instructions: a stop-market with a $15.00 trigger and a stop-limit with a $15.00 trigger and $14.80 limit. Under the assumed conventional design, reaching the stop activates a market order; the stop-limit activates a sell limit. The two instructions therefore behave differently after the same trigger. The stop number is not itself a guaranteed sale price, and the limit in the second instruction can prevent a fill if the market falls through it.",
      "Suppose the market gaps from $15.10 to $14.60. A triggered stop-market might execute at available prices below $15.00, depending on order handling and liquidity. The stop-limit with a $14.80 minimum sale price may remain unfilled while bids are below that level. The case does not specify whether a trigger occurred under the broker's reference, how much quantity was available, or whether the market was in an eligible session. Treat both outcomes as possible scenarios, not a reconstruction of a real trade.",
      "Draw the state transition explicitly: order accepted, trigger condition observed, resulting order activated, execution or no execution, and remaining quantity. For each arrow, identify the evidence. A chart may show a price movement but not prove the broker's trigger reference; an order log may show activation but not explain whether a fill was available; an execution report can show filled quantity but may not show the whole market context. Avoid collapsing these stages into “the stop sold the shares.”",
      "A robust case review needs the original accepted terms, the broker's trigger definition, eligible trading session, timestamped market data, and order-event records. It also needs the final status and any corrections. If a stop-limit remains open after triggering, determine whether it expired, was canceled, or remained active. If the order was replaced, check whether priority changed. These details belong to the broker and applicable venue's procedures, so verify their current definitions rather than relying on a generic label.",
      "The learner should report the trade-off rather than prescribe a choice. A stop-market tends to seek execution after activation but can execute away from the stop; a stop-limit adds a price boundary but may remain unfilled. Neither eliminates price gaps, operational issues, or market risk. FINRA's educational material describes these general points and advises investors to understand firm procedures. The exercise does not determine which instruction is suitable for any actual investor or security.",
      "Use a separate column for trigger status and fill status. The trigger may be recorded as reached while the resulting order remains open, partially filled, rejected, or canceled. A single status called “stopped” may hide these distinctions. Ask the broker which event that status represents and retain the underlying event code. The comparison should show conditional branches rather than assert one path, because the case does not supply enough detail to select a real outcome.",
    ],
    "Create a trigger-to-final-status diagram for each instruction and mark the evidence needed at every transition.",
    orderSources,
  ),
  makePage(
    practiceId,
    4,
    "Reconcile a partial fill and final status",
    [
      "Balance accepted quantity against fills and remaining quantity.",
      "Distinguish cancellation request, acknowledgement, and expiration.",
      "Use event records rather than interface labels alone.",
    ],
    [
      "Use a fictional 150-share limit order with two reported fills: 45 shares at $18.42 and 30 shares at $18.40. The cumulative executed amount is 75 shares, leaving 75 if the original accepted quantity remains valid and no correction applies. Gross consideration is 45 multiplied by $18.42 plus 30 multiplied by $18.40, which equals $828.90 plus $552.00, or $1,380.90 before costs. This calculation describes only the stated fills, not the full requested amount.",
      "The remaining 75 shares require a final status. They may stay open, expire under time-in-force, be canceled after a request and acknowledgement, or be affected by a replacement. A cancellation request alone does not prove the order was removed before any later fill. If a replacement changed the limit, quantity, or duration, preserve both versions and identify the effective terms at each event. Reconcile all fills, corrections, and status changes before describing the order as complete.",
      "A quantity ledger can make errors visible. Begin with 150 accepted shares; subtract 45 and then 30 confirmed shares; record the remaining amount as 75 pending until a final event establishes otherwise. If another fill later executes 20 shares, update both cumulative filled quantity and remaining quantity. If an execution is corrected or busted, reflect that adjustment rather than leaving the first report unchanged. Every number should trace to an order-linked event and share the same instrument identity.",
      "Time-in-force affects the final status. A day order generally expires at the close of its defined session if unexecuted, but the firm and product conditions should be checked. A good-till-canceled instruction may remain active subject to firm limitations. Holidays, early closes, halts, and session settings can alter the timeline. Record the original time condition and the broker's final event code. Do not infer expiration from a blank screen or an order disappearing from a customer interface.",
      "The exercise is complete when accepted amount equals executed amount plus the documented remainder or canceled/expired quantity, accounting for corrections. If the total does not balance, list the missing event and request it. Avoid using vague language such as “mostly filled,” which hides the quantity and remaining status. The report should show the 75 shares confirmed, $1,380.90 gross amount, and an unresolved status for the remainder until a final record is available.",
      "Show the arithmetic at both the fill and order levels. The first fill is $828.90, the second is $552.00, and their sum is $1,380.90. The executed quantity is 75 shares; the remaining quantity is 75. These figures are distinct: a dollar subtotal cannot replace the share reconciliation, and neither establishes fees or final order status. Keeping both measures visible helps prevent a correct notional calculation from being mistaken for completion of the full order.",
    ],
    "Complete the quantity and gross-amount reconciliation, then list two possible final statuses for the remaining shares.",
    orderSources,
    {
      tables: [{
        title: "Fictional 150-share order ledger",
        headers: ["Event", "Shares filled", "Remaining", "Gross amount"],
        rows: [
          ["Accepted", "0", "150", "$0"],
          ["Fill 1 at $18.42", "45", "105", "$828.90"],
          ["Fill 2 at $18.40", "30", "75", "$552.00"],
          ["Cumulative", "75", "75 to verify", "$1,380.90"],
        ],
      }],
    },
  ),
  makePage(
    practiceId,
    5,
    "Submit an order-analysis memo",
    [
      "Report instruction terms, evidence, and calculations in a bounded memo.",
      "Distinguish general order mechanics from customer-specific facts.",
      "Make the result reproducible without issuing a recommendation.",
    ],
    [
      "The memo begins with the research question, instrument identity, jurisdiction, and observation period. It summarizes each accepted order with side, quantity, type, price or trigger, time-in-force, and eligible session. If the case is fictional, say so prominently. If a real case lacks a security identifier or accepted ticket, label the analysis provisional. A precise scope prevents a general discussion of market and limit orders from being mistaken for a review of a particular customer transaction.",
      "The evidence section maps claims to records. A customer ticket supports the submitted instruction; broker events support acceptance and later status; market data contextualize quotes and trigger conditions; venue rules describe matching; and order-linked confirmations establish fills. A general FINRA page supports broad order-type explanations but cannot prove a particular execution. Identify missing records and state how each absence limits the conclusion. Do not fill evidence gaps with market conventions or interface labels.",
      "The calculation section shows formulas and units. For the partial-fill case, list each price multiplied by its confirmed quantity, add the amounts, and report $1,380.90 gross before costs. Report 75 shares executed and 75 unresolved only if no additional event exists in the supplied record. Avoid calculating a customer average price from a quote or including unfilled quantity. If costs are requested, include only fee data supplied by a reliable source and define the components.",
      "The analysis section explains price and execution trade-offs conditionally. A market order generally seeks execution without a specified price cap; a limit constrains an acceptable price but may not fill; a stop activates another order after a condition; and a stop-limit can remain unexecuted after activation. State that broker procedures, venue rules, and market conditions may affect the exact behavior. Do not declare one type universally best or imply that a stop eliminates loss risk.",
      "Close with established facts, calculations, unknowns, and next evidence requests. A reviewer should be able to reproduce the arithmetic and see why a quote did not prove a fill. If a final status is missing, say that the remaining quantity is unresolved. The memo is a learning artifact, not personalized investment advice or a legal conclusion. Its quality comes from precision, source fit, transparent assumptions, and an honest boundary around what the data can establish.",
      "Use an appendix or compact evidence table when the event sequence is too detailed for the main paragraph. List the order identifier, event time, source, quantity, price, and resulting remainder for each row. Flag any time-zone conversion and correction. A reader can then inspect the chronology rather than relying on a narrative that omits an intermediate replacement or cancellation. The report remains concise while its underlying analysis stays reproducible.",
    ],
    "Draft a one-page order memo with the instruction, event timeline, calculation, three limitations, and next records requested.",
    orderSources,
  ),
];

const practiceQuestions: Omit<LessonQuestion, "id">[] = [
  {
    type: "multiple-choice",
    prompt: "What should an order comparison begin with?",
    options: ["The objective and complete instruction parameters", "A prediction of the security's next price", "A ranking of broker brands", "A final position balance alone"],
    answer: "The objective and complete instruction parameters",
    explanation: "Order terms and the question determine what evidence and comparisons are relevant.",
  },
  {
    type: "multiple-choice",
    prompt: "Does a quote at a limit price prove the order filled?",
    options: ["No; size, timing, priority, and order records still matter", "Yes, every touching quote fills every order", "Yes, if the order is good-till-canceled", "No, because limits cannot execute"],
    answer: "No; size, timing, priority, and order records still matter",
    explanation: "A quote is a snapshot and does not establish a customer-specific execution.",
  },
  {
    type: "multiple-choice",
    prompt: "What does a conventional stop-market order do after its trigger?",
    options: ["Activates a market order under its stated design", "Guarantees a fill at the trigger", "Becomes a limit order automatically", "Cancels every related order"],
    answer: "Activates a market order under its stated design",
    explanation: "The trigger initiates handling; it does not guarantee execution at the stop price.",
  },
  {
    type: "multiple-choice",
    prompt: "What is a possible stop-limit result after a gap below its sell limit?",
    options: ["The order may remain unfilled", "It must execute at the stop", "It becomes a guaranteed sale", "The limit is removed automatically"],
    answer: "The order may remain unfilled",
    explanation: "The post-trigger limit can prevent execution when available prices are below it.",
  },
  {
    type: "multiple-choice",
    prompt: "What is the gross amount for 45 shares at $18.42?",
    options: ["$828.90", "$829.00", "$18.42", "$1,380.90"],
    answer: "$828.90",
    explanation: "45 multiplied by $18.42 equals $828.90 before costs.",
  },
  {
    type: "multiple-choice",
    prompt: "After fills of 45 and 30 shares from a 150-share order, how many shares remain?",
    options: ["75", "45", "105", "150"],
    answer: "75",
    explanation: "150 minus 45 minus 30 leaves 75 shares whose final status must be verified.",
  },
  {
    type: "multiple-choice",
    prompt: "Which records best establish final order status?",
    options: ["Broker order events and final acknowledgements", "A quote snapshot", "A general investor article", "An issuer profile"],
    answer: "Broker order events and final acknowledgements",
    explanation: "Order-specific records establish whether a remainder stayed open, expired, or was canceled.",
  },
  {
    type: "multiple-choice",
    prompt: "Why should a memo distinguish fictional assumptions from sourced facts?",
    options: [
      "So readers do not mistake teaching inputs for real market evidence",
      "So calculations can omit units",
      "So assumptions become contract terms",
      "So a hypothetical quote proves execution",
    ],
    answer: "So readers do not mistake teaching inputs for real market evidence",
    explanation: "Clear labels preserve the provenance and limits of each claim.",
  },
  {
    type: "multiple-choice",
    prompt: "What does general FINRA order-type education establish?",
    options: ["Broad mechanics, not a specific customer's fill", "A particular broker's route", "The customer's exact queue position", "The final status of every order"],
    answer: "Broad mechanics, not a specific customer's fill",
    explanation: "Customer-specific outcomes require order-linked transaction evidence.",
  },
  {
    type: "multiple-choice",
    prompt: "What is the best conclusion when the remainder's status is absent?",
    options: [
      "Report the executed quantity and mark the remainder unresolved",
      "Assume it expired",
      "Assume it filled at the limit",
      "Discard the partial-fill records",
    ],
    answer: "Report the executed quantity and mark the remainder unresolved",
    explanation: "A missing final event does not establish a fill, expiration, or cancellation.",
  },
];

const checkId = "market-foundations-and-structure-chapter-5-lesson-5";
const checkPages: LessonPage[] = [
  makePage(
    checkId,
    1,
    "Check market, limit, and stop order definitions",
    [
      "State the principal trade-off of market and limit orders.",
      "Distinguish stop triggers from execution-price conditions.",
      "Use general definitions without overstating guarantees.",
    ],
    [
      "A market order generally prioritizes execution, while a limit order defines a price boundary. A market order does not guarantee a particular execution price or full quantity; a limit does not guarantee a fill. A conventional stop activates another instruction when its trigger condition is met, often a market order. A stop-limit activates a limit instruction that may remain unfilled. These definitions are broad U.S. securities concepts from FINRA investor education, not universal rules for every product or provider.",
      "For a buy limit, the execution price may not exceed the limit; for a sell limit, it may not fall below the limit, if the order executes. This directional distinction is easy to reverse. A quote touching the limit does not prove an execution because size, timing, priority, routing, and the accepted order conditions matter. Use an order-linked fill record to establish a customer result instead of inferring it from a chart or displayed quote.",
      "A stop price is a trigger, not automatically a guaranteed execution price. If it activates a market order, available market prices can differ from the stop, especially during volatility or a gap. A stop-limit adds a price restriction after activation, creating a possibility of no fill. The trigger definition may depend on the brokerage and eligible session. Read the firm's order description before translating a displayed chart price into a claim about a stop event.",
      "Order type and time-in-force are separate parameters. A day limit order has a price boundary and a duration condition; a good-till-canceled limit order has the same general price constraint but may remain active longer subject to firm limits. Market-on-open or market-on-close conditions refer to session events and can have additional eligibility requirements. The order label alone does not reveal the full instruction or its final status.",
      "A precise answer names the order, side, constraint, and uncertainty. Avoid statements such as “a stop sells at the stop price” or “a limit always fills when touched.” If a question concerns a particular security, jurisdiction, broker, or market, identify that scope and consult its current rules. General descriptions explain the mechanism; they do not prove how a specific transaction was handled or what price a customer received.",
      "A useful classification test is to ask whether a sentence describes an instruction, a trigger, a quote, or an execution. “Buy up to $20” describes a price condition; “price reached $20” describes a market observation; “stop activated” describes a broker-defined event; and “100 shares filled” describes an execution result. Each claim needs a different record. This vocabulary check catches errors before they spread into a calculation or summary.",
    ],
    "Write one accurate definition for market, limit, stop, and stop-limit orders, with one limitation for each.",
    orderSources,
    {
      definitions: [
        { term: "Stop trigger", explanation: "A condition that activates an order under its specified broker or market definition." },
        { term: "Price boundary", explanation: "A limit price that constrains the acceptable execution price if a fill occurs." },
      ],
    },
  ),
  makePage(
    checkId,
    2,
    "Assess duration, sessions, and order lifecycle",
    [
      "Separate order duration from price or trigger type.",
      "Explain why replacement and cancellation require event review.",
      "Identify records needed to establish the final status.",
    ],
    [
      "Time-in-force describes how long an order may remain active, subject to the broker's and market's definitions. A day order generally expires at the end of its defined trading day if unexecuted; a good-till-canceled order may remain active but can be subject to firm restrictions or periodic expiration. These conditions do not guarantee execution. The exact eligible session, time zone, holiday schedule, and broker terms must be checked for a real order.",
      "An order can be accepted, partially filled, replaced, canceled, expired, or rejected. A replacement may change its price, quantity, duration, or priority. A cancellation request is not always the same event as an acknowledged cancellation; an execution can occur while a request is pending. Reconstruct the sequence from order IDs, event codes, timestamps, and quantities rather than relying on one status label displayed later.",
      "Partial fills require arithmetic and evidence. If an accepted order is for 200 shares and confirmations show 60 and 35 shares executed, 105 shares are confirmed, with 95 remaining to be classified if no corrections exist. Do not call the order complete until the remainder has a documented status. Reconcile valid fills, corrections, and cancellations, and report whether totals are preliminary or final.",
      "A final status record should be matched to the original instruction and any replacement order. Preserve the broker's raw event text and the plain-language interpretation. If an order is absent from an application, that alone does not establish expiration or cancellation. Request the accepted order history and final acknowledgement. Where a trading session or time zone affects the conclusion, preserve the original timestamps and use the applicable market calendar.",
      "The proper conclusion may be that an order was accepted and partially filled but its remaining quantity cannot be determined from the records supplied. That is more accurate than assuming it expired at the end of a chart or disappeared when a screen refreshed. State the missing evidence and how it would resolve the question. A complete order analysis follows the lifecycle rather than treating order submission as a completed trade.",
      "Duration should be interpreted using the firm's documented session boundaries and any applicable product conditions. An order entered near a close may have a different active interval from one entered during a regular session, and an early close can alter the end time. Preserve the date-specific calendar if expiration is central to the conclusion. Do not equate the wall-clock time on a user's device with the order system's official status without checking the time zone.",
    ],
    "Given a 200-share order with fills of 60 and 35, report confirmed quantity and list three possible unresolved statuses for the remainder.",
  ),
  makePage(
    checkId,
    3,
    "Interpret priority and broker-specific handling",
    [
      "Explain why displayed quotes do not establish queue position.",
      "Qualify general priority descriptions using firm and venue rules.",
      "Match transaction claims to the correct evidence.",
    ],
    [
      "A displayed quote is a market observation, not a complete order book or a customer-specific priority record. It may show only a price and size at a particular moment, and it can change before an order reaches a venue. Hidden, reserve, or other eligible interest can affect the visible picture under the rules that apply. Do not infer that a particular customer was next in line merely because the displayed price matched the limit.",
      "FINRA's order-types page notes that market orders typically receive the highest priority, followed by limit orders, while also advising investors to ask firms about their handling procedures. This is a general description, not a universal venue algorithm. Actual priority can depend on venue rules, price, time, order attributes, allocation methods, and routing. A specific claim about entitlement to a fill requires the correct rulebook and order-level messages.",
      "Brokerage firms may support different order types, sessions, and trigger definitions. A firm might define a stop trigger using a particular market reference or restrict it to certain sessions. A customer-facing label does not guarantee that another broker applies the same method. For a real dispute, obtain the firm's definitions, the accepted order ticket, the trigger record, and time-aligned market data. A generic education page cannot adjudicate whether the firm followed a particular duty.",
      "The source that supports a claim depends on what is being asked. Market data support a statement about displayed prices; venue rules describe priority; broker events describe accepted terms and handling; and execution confirmations support actual fills. A customer statement or account record may show a later position but may not explain every routing event. Use more than one source when necessary and record what each source cannot establish.",
      "A careful answer distinguishes observation, rule, and outcome. “The quote showed an offer at the limit” is an observation; “the venue used this priority rule” requires the rule source; “the customer's order filled” requires transaction evidence. These claims should not be collapsed. If a necessary record is missing, state the gap rather than deriving a customer outcome from a public quote or a general description of order priority.",
      "Priority analysis can also depend on whether an order was displayed, hidden, routed, or eligible for a particular session. These attributes are not always visible in a public quote. Read the correct market's rules and firm disclosures, and obtain order-level messages where available. If those records are unavailable, the conclusion should stop at the general mechanism and explicitly leave the customer's actual queue or allocation unresolved.",
    ],
    "For one hypothetical limit order, write separate claims for displayed price, applicable priority rule, and actual fill; name the source for each.",
    orderSources,
    {
      examples: [{
        title: "Separate quote, priority, and fill",
        illustrative: true,
        steps: [
          "A market feed displays an offer at a customer's buy limit.",
          "Venue rules and order messages are needed to analyze priority.",
          "An order-linked confirmation is needed to establish a customer fill.",
        ],
        conclusion: "The quote alone supports only the displayed-price observation.",
      }],
    },
  ),
  makePage(
    checkId,
    4,
    "Recognize common order-analysis errors",
    [
      "Identify unsupported assumptions about price and execution.",
      "Correct common misunderstandings of stop and limit orders.",
      "State what evidence would change a conclusion.",
    ],
    [
      "One common error is treating the last displayed price as a guaranteed execution price. Quotes can be delayed, markets can move, and a trade can take time to execute. Another error is assuming a limit order must fill when a chart touches its price; the active interval, available quantity, and priority may prevent a fill. Correct the reasoning by separating price compatibility from order-specific execution evidence.",
      "A second error is describing a stop level as a guaranteed exit price. A conventional stop may become a market order after activation and execute at a different price; a stop-limit may protect its price boundary while remaining unfilled. State the trigger and resulting order separately. Verify the brokerage's trigger reference and session conditions before claiming that a specific price movement activated a customer instruction.",
      "A third error is reading “day” or “good-till-canceled” as an execution instruction. Time-in-force concerns duration, not price, side, or guarantee. An order can expire unfilled or remain open without a fill. Similarly, a cancellation request does not automatically prove that a later execution was impossible. Check the original terms, accepted order, cancellation acknowledgement, and final status.",
      "A fourth error is assuming one firm's order label or priority behavior applies everywhere. Products, brokers, venues, and jurisdictions can differ. FINRA's U.S. investor education supports general securities concepts, but the specific firm's disclosures and venue's rules determine operational details. If the instrument or location is outside that scope, consult the relevant authority rather than transferring a familiar rule by analogy.",
      "When reviewing a conclusion, ask what evidence could change it. A confirmed fill could replace an unresolved execution status; an accepted order ticket could correct the assumed order type; a broker trigger definition could change whether a chart movement counts; and venue messages could clarify priority. If the answer does not identify such evidence, it may be relying on an unstated assumption. Good analysis makes its own revision conditions explicit.",
      "Check that the revised statement remains within the source's date and jurisdiction. A rule or product definition can change, and an explanation for one U.S. equity venue may not describe another asset class. Cite the applicable version and date when a conclusion depends on a specific procedure. If no current source is available, mark the operational detail as unverified. This keeps corrections grounded in evidence rather than replacing one assumption with another.",
      "A correction should preserve the original question while narrowing any unsupported claim. For example, change “the limit had to fill” to “the displayed quote reached the limit, but the available records do not establish an execution.” Then identify the order confirmation or event history that would settle the issue. This teaches the learner to repair reasoning with evidence, not merely replace an absolute statement with a different absolute statement.",
    ],
    "Rewrite three inaccurate statements about market, limit, and stop orders as evidence-bounded explanations.",
  ),
  makePage(
    checkId,
    5,
    "Synthesize an evidence-bounded order conclusion",
    [
      "Combine order terms, event history, and market context.",
      "Separate calculations from assumptions and unsupported outcomes.",
      "Avoid universal claims and personalized trading advice.",
    ],
    [
      "A complete order conclusion identifies the instrument, side, quantity, order type, price or trigger conditions, time-in-force, session, and relevant dates. It then reports what the records establish: acceptance, routing or handling, trigger, partial fill, replacement, cancellation, expiration, or final status. If the evidence does not establish a stage, state that explicitly. A final trade record alone may not reconstruct the original instruction or explain why the order was handled in a particular way.",
      "Calculations should be visible and tied to confirmed data. Multiply each executed quantity by its price to obtain gross consideration, add the valid fills, and state whether costs are included. Do not multiply the full requested quantity by a quote and describe it as a customer payment. If a weighted average is used, specify the denominator as executed quantity and include all valid fills. Unfilled shares have no execution price in the record.",
      "General mechanics should be labeled as general. A market order generally prioritizes execution without a fixed price cap; a limit order defines a boundary but may not execute; a stop may activate another order; and a stop-limit can remain unfilled after activation. These concepts help interpret instructions but do not determine the outcome of an individual transaction. Firm procedures, venue rules, and market conditions remain relevant.",
      "The conclusion should identify limitations and targeted next steps. Request the accepted ticket to verify terms, broker event logs to reconstruct handling, market data to assess quote or trigger conditions, venue rules to analyze priority, and execution records to confirm fills. If an applicable legal or regulatory standard is at issue, determine the jurisdiction and activity before assessing compliance. Do not turn an educational exercise into a legal finding or a personal recommendation.",
      "The final standard is reproducibility and scope control. Another learner should be able to follow the evidence, repeat arithmetic, distinguish known facts from scenario assumptions, and see what remains unresolved. Avoid claiming that a particular order type is universally safest or best. A bounded conclusion can still be useful: it explains mechanics, documents the result supported by the evidence, and names what is required to answer the remaining question.",
      "Before sending the memo, confirm that no forecast or personal objective has been smuggled into the evidence summary. An order design can describe a constraint but cannot establish what future price will be available. The analysis should use neutral language, identify the requested decision context only when supplied, and avoid advice. If a reader asks a suitability question, that requires separate facts and standards beyond the market-mechanics exercise.",
    ],
    "Draft a 100–150 word conclusion with one order term, one confirmed event, one calculation, two limitations, and an evidence request.",
  ),
];

const checkQuestions: Omit<LessonQuestion, "id">[] = [
  {
    type: "multiple-choice",
    prompt: "What does a market order generally prioritize?",
    options: ["Execution", "A guaranteed price", "A guaranteed full quantity", "A fixed maturity"],
    answer: "Execution",
    explanation: "Market orders generally prioritize execution but do not guarantee a specific price or full fill.",
  },
  {
    type: "multiple-choice",
    prompt: "What does a limit order provide if it executes?",
    options: ["A price boundary at the limit or better", "A guaranteed fill", "A guaranteed immediate execution", "A specific venue route"],
    answer: "A price boundary at the limit or better",
    explanation: "A limit controls acceptable price, but execution remains uncertain.",
  },
  {
    type: "multiple-choice",
    prompt: "What is the stop price in a conventional stop order?",
    options: ["A trigger condition", "A guaranteed execution price", "The final account value", "The market's closing price"],
    answer: "A trigger condition",
    explanation: "The trigger activates an order; the execution price can differ.",
  },
  {
    type: "multiple-choice",
    prompt: "What does time-in-force describe?",
    options: ["How long an order may remain active", "The order's maximum price", "The customer's queue position", "The security's coupon rate"],
    answer: "How long an order may remain active",
    explanation: "Duration is separate from price and trigger conditions.",
  },
  {
    type: "multiple-choice",
    prompt: "Does a displayed quote prove an order's queue position?",
    options: ["No; the quote may not reveal full interest or priority details", "Yes, it always shows every order", "Yes, if the quote is recent", "No, quotes are execution confirmations"],
    answer: "No; the quote may not reveal full interest or priority details",
    explanation: "A quote is a snapshot and does not by itself establish the customer's place in a queue.",
  },
  {
    type: "multiple-choice",
    prompt: "What is needed to establish a customer's fill?",
    options: ["Order-linked execution evidence", "A general market calendar", "A generic education article", "A quote midpoint"],
    answer: "Order-linked execution evidence",
    explanation: "Customer-specific fill claims require records tied to that order.",
  },
  {
    type: "multiple-choice",
    prompt: "What can a stop-limit order do after it is triggered?",
    options: ["Remain unfilled if the limit condition is not met", "Guarantee execution at the stop price", "Remove its limit automatically", "Settle the position"],
    answer: "Remain unfilled if the limit condition is not met",
    explanation: "The limit boundary can prevent execution after activation.",
  },
  {
    type: "multiple-choice",
    prompt: "What is an appropriate conclusion when the order remainder is undocumented?",
    options: ["The remainder's status is unresolved", "It must have expired", "It must have filled", "The original order was invalid"],
    answer: "The remainder's status is unresolved",
    explanation: "Missing final status does not establish a fill, cancellation, or expiration.",
  },
  {
    type: "multiple-choice",
    prompt: "What does FINRA's general article establish?",
    options: ["General order mechanics, not every broker's specific handling", "Every customer's route", "A guaranteed execution price", "A venue's complete rulebook"],
    answer: "General order mechanics, not every broker's specific handling",
    explanation: "Firm disclosures and venue rules are needed for specific operational behavior.",
  },
  {
    type: "multiple-choice",
    prompt: "Which conclusion is best supported by an incomplete record?",
    options: [
      "State established facts, unresolved events, and the next evidence needed",
      "Assume the most common order behavior",
      "Infer a fill from a matching quote",
      "Declare a broker violation without a standard",
    ],
    answer: "State established facts, unresolved events, and the next evidence needed",
    explanation: "Evidence-bounded conclusions avoid converting assumptions into facts.",
  },
];

const quoteBasicsId = "market-foundations-and-structure-chapter-6-lesson-1";
const quoteBasicsPages: LessonPage[] = [
  makePage(
    quoteBasicsId,
    1,
    "Define bid, ask, and quoted market",
    [
      "Distinguish bid and ask from a last-traded price.",
      "Identify the side of a market relevant to a hypothetical transaction.",
      "Recognize quote timestamp and source limitations.",
    ],
    [
      "A bid is a displayed price at which a market participant is willing to buy under stated conditions; an ask, or offer, is a displayed price at which a participant is willing to sell. The terms describe opposite sides of potential interest, not a completed transaction. A last-traded price reports a past trade and may differ from the current bid or ask. FINRA's order education notes that the price shown to an investor can differ from the eventual execution price as quotes change and trades take time.",
      "For a hypothetical market quote of $31.10 bid and $31.20 ask, a buyer looking to transact immediately would generally examine the ask side, while a seller would generally examine the bid side. This is a simplified interpretation, not a guarantee of execution at those prices. The displayed quantity, order size, market movement, venue, and routing may affect the result. A quote must be read with its conditions and cannot be treated as a firm price for every order.",
      "A quote is time-sensitive. It can update rapidly, become stale, or be reported with a delay depending on the source and product. Record the security identifier, date, time and time zone, quote side, size, venue or feed, and any source status. If two records use different clocks or scopes, align them before comparing. A price without timestamp or size may be useful for illustration but is insufficient for a precise execution-quality conclusion.",
      "A quote may be consolidated across venues or specific to one market. The scope determines what it can establish. An exchange page can describe its own market information; a broker display may present data under its own arrangement; and an execution report describes an actual fill. Do not assume that a single display contains every available interest or that it identifies the exact counterparty. Ask which market and data product produced the quote before making a claim about what was available.",
      "The right vocabulary preserves evidence boundaries. “The feed displayed an ask of $31.20 at 10:03” is a quote observation if the source and timestamp support it. “The customer bought at $31.20” requires a customer-specific execution record. “The stock's value was $31.20” is broader and can be misleading because a quote is not a complete valuation. State exactly what the quote shows, for which instrument, side, size, and time.",
      "A beginner can practice by annotating each observation with its verb: displayed, calculated, or executed. The verb signals the evidence standard. A displayed bid is not a promise from every buyer, and an executed trade is not necessarily still available to the next participant. This distinction also matters when teaching price charts, where the last trade may be plotted without showing the contemporaneous two-sided quote. Keep the underlying measure visible whenever drawing a conclusion.",
    ],
    "Using a hypothetical $31.10 bid and $31.20 ask, write separate observations for a buyer and seller and list the missing execution evidence.",
    quoteSources,
    {
      definitions: [
        { term: "Bid", explanation: "A quoted buying interest under stated market and size conditions." },
        { term: "Ask", explanation: "A quoted selling interest under stated market and size conditions." },
        { term: "Last trade", explanation: "A reported past transaction, not necessarily a current executable quote." },
      ],
    },
  ),
  makePage(
    quoteBasicsId,
    2,
    "Calculate spread and midpoint",
    [
      "Calculate the bid-ask spread from a two-sided quote.",
      "Calculate a midpoint without implying it is executable.",
      "State units and quote context for derived values.",
    ],
    [
      "The quoted spread is the ask minus the bid when both observations refer to the same instrument, time, market scope, and quote convention. With a $31.10 bid and $31.20 ask, the absolute spread is $0.10 per share. The arithmetic is simple, but the source match is essential. Comparing a bid from one time with an ask from another can create a synthetic spread that never existed as a simultaneous market quote.",
      "The midpoint is the average of the bid and ask: ($31.10 + $31.20) divided by two equals $31.15. It is an arithmetic reference, not automatically an available price. An order may execute at the ask, bid, another price, or not at all, depending on side, quantity, timing, and market rules. Do not describe the midpoint as the price every buyer or seller can obtain.",
      "Spread may be reported in dollars, cents, or basis points relative to a chosen reference price. If a percentage spread is calculated, state the denominator and formula. For example, an absolute $0.10 spread divided by a $31.15 midpoint is approximately 0.321 percent. Another convention might use a different denominator. Without stating the method, two percentages can look inconsistent while using different calculations.",
      "A narrow quoted spread does not prove low total trading cost. It may reflect a brief snapshot, small displayed size, a particular venue, or conditions that change before an order arrives. A large order may consume multiple price levels or face other costs. Conversely, a wide spread can be an indicator of a larger gap between displayed buying and selling interest at that moment, but it does not alone identify the cause or predict future liquidity.",
      "Every calculation should preserve source and time fields. Keep the original bid and ask, computed spread, midpoint, units, and rounding. If either side is missing, crossed, stale, or from a different scope, do not silently produce a normal spread. Explain the anomaly and seek a valid matched quote. Derived values inherit the limitations of their inputs; more decimal places cannot correct bad timestamps or mismatched instruments.",
      "For classroom work, write the formula before substituting the values: spread equals ask minus bid, and midpoint equals bid plus ask divided by two. This avoids accidentally reversing the spread or averaging only one side. Retain the cents-per-share unit, and round only after the calculation. A spreadsheet can automate arithmetic, but it cannot decide whether the two observations are simultaneous or whether the source is suitable for the comparison.",
    ],
    "Calculate the absolute spread, midpoint, and percentage spread using midpoint as denominator for a $31.10/$31.20 quote.",
    quoteSources,
    {
      examples: [{
        title: "Spread and midpoint arithmetic",
        illustrative: true,
        steps: [
          "Bid = $31.10; ask = $31.20; absolute spread = $0.10 per share.",
          "Midpoint = ($31.10 + $31.20) ÷ 2 = $31.15.",
          "Spread percentage using midpoint = $0.10 ÷ $31.15 ≈ 0.321%.",
        ],
        conclusion: "These are calculations from one hypothetical matched quote, not execution prices.",
      }],
    },
  ),
  makePage(
    quoteBasicsId,
    3,
    "Read quoted size and market depth carefully",
    [
      "Distinguish a displayed quote from total market depth.",
      "Explain why size matters to execution analysis.",
      "Avoid treating a quote as a guarantee for a larger order.",
    ],
    [
      "A quote can include a displayed quantity, such as 20 shares offered at $31.20. That size is relevant to the specific observation, but it does not necessarily reveal all interest in the market or guarantee the amount remains available when an order arrives. A 200-share buy should not be assumed to execute entirely at a 20-share offer. Additional depth may exist at other prices, and quote updates can change before interaction.",
      "Market depth describes available buying and selling interest at multiple prices under a defined data source and scope. A depth display can help an analyst understand the visible supply or demand at a moment, but it is not a permanent inventory. Orders may be added, canceled, executed, or hidden according to system rules. Depth from one venue does not automatically represent all markets. Record the source, levels, sizes, and timestamp before drawing a comparison.",
      "If a buyer submits a market order larger than the displayed ask size, the execution may involve multiple prices or locations depending on the routing and available interest. The average execution price then depends on every fill quantity and price, not just the top-of-book quote. If the order is a limit, the price constraint still applies, but quantity may remain unfilled. The market display alone cannot establish what happened to the specific customer order.",
      "Liquidity is not identical to quoted size. A single displayed amount can change quickly, while a larger market may have additional interest not visible in the snapshot. Conversely, a large displayed quote may disappear before execution. Analysis should separate quoted depth, executed volume, and the ability to trade a target quantity with limited price impact. These are related concepts but require distinct observations and measurement windows.",
      "When comparing quotes across times or venues, align the security identifier, side, price, size, time zone, and market scope. Note whether the data are real-time or delayed and whether the quote is firm under the source's definitions. If a source lacks size, state that limitation. Avoid saying “the market had 200 shares available” when the evidence only shows 20 at one venue or one displayed level.",
      "Consider two separate questions: what size was displayed at the best price, and what quantity could have been executed under the conditions of a particular order? The first is a market-data observation; the second requires order and market interaction evidence. A book snapshot can help form a hypothesis, but it does not show subsequent cancellations or routing. This separation prevents a depth illustration from being presented as a guarantee about a hypothetical or real large order.",
    ],
    "A 20-share offer is displayed at $31.20 while a hypothetical 200-share buy is considered; list what can and cannot be inferred.",
    quoteSources,
  ),
  makePage(
    quoteBasicsId,
    4,
    "Compare quote snapshots without inventing a trend",
    [
      "Align timestamps and quote definitions before comparison.",
      "Distinguish observed changes from explanations or predictions.",
      "Preserve missing data and measurement limitations.",
    ],
    [
      "Suppose one record at 10:00 shows $31.10 bid and $31.20 ask, while another at 10:05 shows $31.05 bid and $31.25 ask. If both are from the same security, market scope, and reliable time source, the displayed spread widened from $0.10 to $0.20. That is a descriptive comparison of two snapshots. It does not by itself explain why the quotes changed or establish what happened between those times.",
      "A trend claim requires more than two points and a defined method. Quote sampling frequency, missing intervals, venue coverage, and time-zone handling can materially affect the apparent pattern. A feed may update only when a value changes or may be delayed. Do not draw a continuous path between snapshots unless the underlying data support it. A wide spread at two points does not establish that the spread remained wide throughout the five minutes.",
      "Possible explanations for spread changes include shifts in buying or selling interest, volatility, information, displayed size, venue conditions, or data quality. The snapshots alone may not distinguish among those causes. State the observation first, then identify explanations as hypotheses that require additional evidence. Avoid attributing a spread change to a specific event or participant unless a reliable source supports that claim.",
      "The same care applies to midpoint changes. A $31.15 midpoint at 10:00 and $31.15 at 10:05 can coexist with different bid and ask quotes; equal midpoints do not mean the market was unchanged. Likewise, a changed midpoint does not establish a transaction at the new midpoint. Preserve each bid and ask separately, then calculate derived values using the same stated convention.",
      "A reproducible quote study records the sampling rule, source, timestamp convention, instrument identifier, displayed sizes, handling of missing observations, and formula for spread. It also states whether the analysis is descriptive or causal. If quote scope differs between feeds, report them separately rather than forcing a direct comparison. The learner should be able to reproduce the observed change without being asked to accept an unsupported story about its cause.",
      "A simple table can keep the comparison honest: one row per timestamp, with separate columns for bid, ask, sizes, calculated spread, and midpoint. Mark unavailable observations rather than carrying a previous value forward unless the method explicitly allows it. If the assignment asks why the spread changed, answer that the two observations alone cannot identify a cause, then propose which additional market or event data would test possible explanations.",
      "When the two timestamps are five minutes apart, the change in spread is a difference between observations, not a measure of every intervening moment. If the purpose is to study persistence, sample more frequently and disclose any feed gaps. If the purpose is a simple arithmetic exercise, keep the scope limited to the two snapshots. Making that distinction explicit avoids teaching learners that sparse data are a continuous record.",
    ],
    "Calculate both spreads and midpoints for the two snapshots, then write one supported observation and one unproven explanation.",
    quoteSources,
  ),
  makePage(
    quoteBasicsId,
    5,
    "Report quote evidence with appropriate limits",
    [
      "Document quote source, side, size, and timestamp.",
      "Separate arithmetic benchmarks from executable prices.",
      "Use source-matched language in a market report.",
    ],
    [
      "A report should preserve the bid and ask rather than presenting only a midpoint. Include the instrument identifier, observation date, time zone, source or venue, displayed size, and any delay or condition. If the source does not provide a field, state that it is unavailable. These details allow a reviewer to determine whether two observations can be compared and prevent a rounded number from losing important context.",
      "A midpoint can serve as a benchmark in a defined analysis, but it should be labeled as calculated from a bid and ask. It is not necessarily a price at which an order could execute. A buyer may consider the ask side and a seller the bid side for immediate displayed interest, while actual results depend on size, timing, routing, and market movement. Any claim about a customer's execution requires order-linked evidence.",
      "A spread is a snapshot-derived measure of quoted separation, not a complete measure of transaction cost or market quality. Total cost may include price movement, fees, commissions, taxes, and market impact, depending on the purpose and method. A narrow spread can coexist with low displayed depth or execution costs elsewhere. Define the measure before comparing securities, venues, or time periods, and do not call the spread “the cost” without qualification.",
      "Source authority is claim-specific. FINRA investor education provides general context about quotes and order execution; an exchange's official information describes its own market; a market-data source provides observations under its definitions; and a broker confirmation records a customer's fill. These sources complement one another but are not interchangeable. Identify what each one directly supports and what it cannot establish.",
      "A careful conclusion may say, “The matched hypothetical quote had a $0.10 absolute spread and a $31.15 midpoint; the midpoint is a calculation and no customer execution is provided.” This is specific and bounded. It avoids claiming that $31.15 was available to every order or that the spread explains all costs. If more is needed, request time-aligned depth, trade, fee, and order records that match the research question.",
      "Before publishing a chart or table, label whether prices are per share and whether the quote is consolidated or venue-specific. State the rounding rule so a displayed one-cent spread is not confused with an underlying value rounded from a smaller increment. Keep source notes adjacent to the graphic because readers often separate figures from surrounding prose. A clear caption should mention that the midpoint is derived, not a quoted side or confirmed execution.",
    ],
    "Write a two-sentence quote report that includes source context, spread, midpoint, and one limitation.",
  ),
];

const quotesId = "market-foundations-and-structure-chapter-6-lesson-2";
const quoteMechanicsPages: LessonPage[] = [
  makePage(
    quotesId,
    1,
    "Relate spread to displayed buying and selling interest",
    [
      "Interpret the difference between bid and ask as a quoted spread.",
      "Describe what a spread does and does not reveal.",
      "Keep quote observations tied to a specific time and scope.",
    ],
    [
      "The bid-ask spread is the difference between the ask and bid in a matched two-sided quote. If a hypothetical market displays $42.30 bid and $42.50 ask, the absolute spread is $0.20 per share. This difference summarizes the separation between displayed buying and selling prices at that moment. It does not state why the gap exists, guarantee a trade at either price, or describe every source of transaction cost.",
      "The spread can be influenced by available interest, volatility, competition, order size, venue design, and the data source's scope. A wider spread may indicate a larger displayed gap, but it is not by itself a complete measure of liquidity or risk. A narrower spread can still be associated with limited displayed size or rapid quote changes. Identify the observation and avoid assigning a single cause without additional evidence.",
      "A market buy and a market sell interact with opposite sides of the displayed quote in a simplified top-of-book illustration. The buyer may look to the ask and the seller to the bid, but an order's actual route and fill can differ. If quantity exceeds displayed size, the average execution may include additional prices. Limit orders add price constraints and may remain unfilled. The spread should therefore be analyzed together with size, timing, order type, and execution records.",
      "Quoted spreads can be compared only when the input definitions are aligned. Verify that bid and ask refer to the same security, time, venue scope, and feed convention. A bid from one source paired with an ask from another may create a synthetic spread. If one side is missing or stale, do not calculate a normal two-sided value. Document the mismatch and request suitable data.",
      "For an empirical study, specify how quotes are sampled and summarized. The minimum, average, median, or end-of-period spread answer different questions and can respond differently to outliers. Include the observation window, sampling frequency, treatment of locked or crossed quotes, and whether the spread is absolute or relative. Without a stated method, a single spread statistic is difficult to interpret or reproduce.",
      "A crossed or locked quote deserves a documented rule rather than a silent correction. It may reflect a transient market state, feed timing mismatch, or a data issue. Preserve the raw observation, flag the condition, and apply a predeclared inclusion method. Removing only inconvenient data after seeing the results can bias the statistic. When quoting a simple educational example, explicitly assume a valid matched quote so learners can focus on the intended arithmetic.",
    ],
    "For a hypothetical $42.30/$42.50 quote, compute the spread and state four conditions needed before comparing it with another observation.",
    quoteSources,
  ),
  makePage(
    quotesId,
    2,
    "Distinguish spread, midpoint, and price improvement",
    [
      "Compute midpoint and spread consistently.",
      "Define a benchmark before making a price-improvement statement.",
      "Avoid treating a midpoint comparison as a guaranteed outcome.",
    ],
    [
      "The midpoint of a two-sided quote is the average of bid and ask. For a $42.30 bid and $42.50 ask, it is $42.40. A comparison of an execution price with this midpoint may be used as one analytical benchmark, but only if timestamps, quote conditions, side, and size are compatible. A midpoint is not automatically executable and may not be the only appropriate benchmark for a research question.",
      "For a buy, an execution below a defined benchmark could be described as a lower price relative to that benchmark; for a sell, an execution above it could be described as a higher price. These directions do not establish that a broker provided “best execution” or that a result was favorable under every objective. Define the metric, time alignment, quantity, and cost treatment before naming price improvement. A comparison must account for the exact order and relevant market data.",
      "Suppose a fictional buy executes at $42.38 while the recorded midpoint is $42.40. The difference is two cents per share before considering fees and market context. That arithmetic says only that the fill price was two cents below the chosen midpoint reference. It does not establish the quantity available at that midpoint, how long the quote persisted, or what alternative executions were possible. State the benchmark and its limitations beside the result.",
      "Quote timing is especially important. A midpoint measured at order receipt can differ from one measured at execution or from an average over the order's lifetime. Each benchmark answers a different question. A delayed or asynchronous feed can make an apparent improvement or shortfall inaccurate. Preserve the original timestamp, time zone, source, quote side, and displayed size, and document the matching rule used to select the benchmark.",
      "The report should avoid treating midpoint shortfall as the entirety of transaction cost. Fees, commissions, taxes, market impact, and subsequent price movement may be relevant depending on the analysis. Conversely, a comparison may intentionally measure only a narrow component. Name it accurately: “price difference versus the contemporaneous midpoint” is clearer than “total cost” unless all required components are included and supported.",
      "Use consistent side conventions for multiple orders. For buys, execution minus benchmark is positive when the buyer pays more than the reference; for sells, an execution below the reference may be adverse under an appropriately defined convention. A report should define how each direction is signed instead of using one phrase ambiguously. If a benchmark is not suitable for a given order, exclude or separately classify that observation according to the stated research protocol.",
    ],
    "Compute the two-cent difference in the fictional buy and name three benchmark limitations.",
    quoteSources,
    {
      examples: [{
        title: "Execution price versus midpoint",
        illustrative: true,
        steps: [
          "A matched hypothetical quote has a $42.30 bid and $42.50 ask.",
          "Its midpoint is $42.40; a fictional buy fill is $42.38.",
          "The fill is $0.02 below this chosen reference before fees and other cost components.",
        ],
        conclusion: "The difference is benchmark-relative arithmetic, not a complete cost or execution-quality verdict.",
      }],
    },
  ),
  makePage(
    quotesId,
    3,
    "Identify components of transaction cost",
    [
      "Separate explicit charges from price-based effects.",
      "Define cost components before calculating a comparison.",
      "Avoid presenting incomplete inputs as total cost.",
    ],
    [
      "Transaction cost is a research concept whose definition depends on the question. Explicit charges can include commissions, exchange or regulatory fees, and taxes where applicable. Price-based components can include the difference between an execution and a chosen benchmark, as well as market impact measured under a stated method. These categories should not be combined casually. A broker's fee schedule supports fee claims, while market data and order records support price-based calculations.",
      "A simple example begins with a buy of 100 shares at $42.38 and a benchmark midpoint of $42.40. The benchmark-relative price difference is $0.02 per share, or $2 across 100 shares, if the same benchmark is relevant to all shares. If a commission is $1 in a fictional case, adding it produces $3 across the two included components. This still omits taxes, other fees, market impact beyond the selected benchmark, and any later sale.",
      "Costs can be measured per share, per order, as a percentage of notional value, or relative to a benchmark. These are different units and should be labeled. Dividing $3 by the $4,238 gross purchase amount yields approximately 0.071 percent for the two assumed components, but the ratio is only as complete as its inputs. Keep unit conversions visible and round consistently. Do not compare one order's all-in cost with another order's commission alone.",
      "A benchmark-relative cost depends on the benchmark choice and time. Midpoint, arrival price, decision price, or another reference can produce different results. A study should select the benchmark before analyzing outcomes and explain why it matches the research objective. If the price data are delayed, missing size, or not aligned to order receipt, the calculated shortfall may not represent the intended measure. State the limitation and avoid claiming causal execution quality.",
      "An all-in claim requires a defined set of components and reliable records for each. If the exercise provides only a quote and fill, calculate only the price difference you can support. If it provides a fee schedule and confirmed charges, include those separately. Missing cost data should remain missing, not become zero. A clear cost table identifies included items, excluded items, sources, units, and assumptions so the reader knows exactly what the total represents.",
      "A useful audit check is to reconcile every reported charge to a source and every price effect to a benchmark formula. Avoid counting the same effect twice, such as including a commission in a broker-provided net price and adding it again as a separate fee. Document whether amounts are per share, per order, or aggregated across fills. When fee treatment is uncertain, report a subtotal and disclose that the reconciliation is incomplete.",
    ],
    "Create a cost table for a fictional 100-share purchase that separates benchmark difference, commission, unknown fees, and excluded later-sale costs.",
    quoteSources,
  ),
  makePage(
    quotesId,
    4,
    "Compare transaction costs across orders fairly",
    [
      "Align order attributes and market conditions before comparison.",
      "Use consistent benchmarks and cost definitions.",
      "Identify selection and measurement limitations.",
    ],
    [
      "A fair comparison requires similar instruments, order sides, quantities, price conditions, time windows, and customer objectives. Comparing a 10-share limit order in a quiet session with a 10,000-share market order during volatility does not isolate a venue or broker effect. If orders cannot be matched, stratify or state the mismatch. The same cost formula must apply to each observation, and all values should use consistent units and source conventions.",
      "Order completion matters. If the analysis includes only filled orders, it may omit unfilled orders that represent an important cost or outcome. A limit order can have lower benchmark-relative price cost on its fills while leaving some quantity unexecuted. A market order may fill more quickly but expose the buyer to price movement. Compare fill rate, quantity, time, and price together when the research question requires multiple dimensions.",
      "Benchmark selection can create apparent differences. A midpoint at order entry differs from a midpoint at execution, and an arrival benchmark differs from a decision-time reference. Select a method based on the question and apply it consistently. Record the benchmark source, time alignment, quote size, and treatment of partial fills. Avoid switching benchmarks after seeing the results, as that can make a comparison favor one order or venue.",
      "Explicit fees should be verified from actual charges or a dated schedule applicable to the account and transaction. A public fee page may omit negotiated arrangements or account-specific pricing. Taxes depend on jurisdiction and investor circumstances. If the data are unavailable, exclude them transparently and do not label the remaining calculation all-in. A methodological limitation is preferable to a precise-looking but unsupported total.",
      "Even a careful sample supports only a bounded conclusion. A higher average spread or benchmark shortfall in one dataset does not prove a provider caused worse outcomes for every investor. Market regime, order selection, timing, security mix, and missing observations can confound results. Report descriptive measures first, then state any interpretation supported by the design. Broader causal claims require a suitable research method and evidence beyond this introductory exercise.",
      "A fair presentation also shows sample size and dispersion, not only an average. Two groups can share a mean while having very different ranges or outliers. Report medians or percentiles when they fit the question, and explain how incomplete fills are handled. These additions do not eliminate confounding, but they make the descriptive comparison more informative and discourage an overly broad conclusion from a small or unrepresentative set of orders.",
    ],
    "Design a two-order comparison with matched conditions and list four controls plus two limitations.",
  ),
  makePage(
    quotesId,
    5,
    "Report spread and cost measures transparently",
    [
      "Show formulas, units, source dates, and included cost categories.",
      "Distinguish descriptive metrics from causal conclusions.",
      "State what additional records could change the analysis.",
    ],
    [
      "A transparent report states the quote source, instrument, observation time, displayed size, and price side. It shows the spread formula, midpoint formula, benchmark convention, and cost components included. If the analysis uses a daily average, describe the sample frequency and treatment of missing or unusual quotes. Another analyst should be able to reproduce the statistic without guessing which bid, ask, or timestamp was selected.",
      "The report should label each result by what it measures. An absolute spread is a quote difference; a relative spread is a normalized quote measure; a midpoint shortfall is an execution-to-benchmark comparison; explicit fees are charges; and an all-in total combines defined components. These measures cannot be substituted without explanation. If the report includes only two components, do not call the result total transaction cost.",
      "Separate observations from interpretation. “The matched quote's spread widened from $0.10 to $0.20” is descriptive if the quote data are aligned. “News caused the spread to widen” requires evidence about causation. Likewise, a lower average cost in one sample does not establish that the route or provider alone caused it. Name confounding factors and limit conclusions to the observed sample.",
      "A limitation can also direct the next data request. Missing quote size calls for depth records; uncertain order timing calls for broker event logs; incomplete fee data calls for account-specific charges; and unclear execution quality calls for an agreed benchmark and matched trade records. Ask for the field that resolves the question rather than requesting “more data” generally. Preserve source access dates and definitions so a future analyst can update the report consistently.",
      "The final conclusion should be concise and bounded. State the measured spread or cost, the formula and period, the important omissions, and what the result does not prove. Do not imply that a midpoint was guaranteed or that every market participant could transact at a displayed size. This reporting method supports later study of liquidity and price formation while keeping the evidence, calculation, and interpretation distinct.",
      "A final quality review asks whether another analyst could reproduce the result with the cited fields and whether the wording matches the evidence. Verify units, date and time zone, matching rule, rounding, sample inclusion, and fee scope. If any item is unavailable, state the limitation rather than masking it with a precise-looking total. This discipline is appropriate for classroom examples and becomes even more important when conclusions may affect a real financial decision.",
    ],
    "Write a concise market-data note with one spread result, one cost result, the formula, two exclusions, and one next evidence request.",
  ),
];

const caseId = "market-foundations-and-structure-chapter-6-lesson-3";
const quoteCasePages: LessonPage[] = [
  makePage(
    caseId,
    1,
    "Set up the fictional quote and execution case",
    [
      "Separate quote observations from confirmed executions.",
      "Identify the benchmark and order details supplied by the case.",
      "Mark all illustrative data and omitted cost components.",
    ],
    [
      "This worked case uses a fictional security, Cedar Works, and invented prices for classroom arithmetic only. At a stated hypothetical timestamp, the quote is $19.90 bid for 200 shares and $20.10 ask for 150 shares. A fictional buyer submits an order for 100 shares and receives a reported fill at $20.08. The case provides no real ticker, venue, broker, fee schedule, or regulatory record. Keep the scenario explicitly hypothetical throughout the analysis.",
      "The absolute quoted spread is $0.20 per share, calculated as $20.10 minus $19.90. The midpoint is $20.00, calculated as the average of the two prices. The ask size shown is 150 shares, greater than the hypothetical 100-share order, but that snapshot does not by itself prove the buyer could execute all shares at $20.10. The case separately stipulates a $20.08 fill; that assumption is the basis for the subsequent benchmark calculation.",
      "For a buy, execution at $20.08 is eight cents above the $20.00 midpoint. Using execution minus benchmark, the difference is positive $0.08 per share; across 100 shares, the benchmark-relative amount is $8 before fees. This sign convention treats a positive difference as a higher purchase price than the reference. State the formula clearly so the direction is not reversed.",
      "The case does not say whether the fill was at one venue, whether prices changed between order arrival and execution, or what explicit fees were charged. It also does not establish that the midpoint was executable or was the right benchmark for the research question. These omissions prevent a complete all-in cost or execution-quality conclusion. The calculations can be correct while the interpretation remains narrow.",
      "Start with an evidence inventory: quote inputs and sizes are fictional observations; the execution is stipulated as a case fact; spread, midpoint, and benchmark difference are derived calculations; commissions and other costs are unknown. This separation is essential. A hypothetical quote is not market history, and a simple benchmark difference is not a recommendation or a universal judgment about a broker or venue.",
      "The worksheet should have four categories rather than one undifferentiated notes field. Record each supplied input as a case assumption, each formula output as a derived value, each omitted field as unknown, and each interpretation as a conclusion with a stated scope. For example, the ask size exceeds the order quantity in the snapshot, but that does not convert the quote into proof of execution. This organization lets a reader challenge an assumption without confusing it with observed evidence.",
    ],
    "Create a fact/assumption/calculation/unknown table before using any price as a benchmark.",
    quoteSources,
    {
      examples: [{
        title: "Build a benchmark from a hypothetical quote",
        illustrative: true,
        steps: [
          "Bid $19.90, ask $20.10; spread = $0.20 and midpoint = $20.00.",
          "The stipulated 100-share buy fill is $20.08, eight cents above midpoint.",
          "The benchmark-relative amount is $8 adverse for the buy before fees.",
        ],
        conclusion: "The result is a hypothetical midpoint comparison, not a complete cost or execution-quality verdict.",
      }],
    },
  ),
  makePage(
    caseId,
    2,
    "Calculate the quoted spread and midpoint",
    [
      "Recalculate quote measures from the supplied two-sided prices.",
      "Check size and time conditions before interpretation.",
      "Explain the limits of midpoint as a benchmark.",
    ],
    [
      "The Cedar Works quote has a $19.90 bid and $20.10 ask. Subtracting gives an absolute spread of $0.20 per share. Adding the two sides and dividing by two gives a $20.00 midpoint. Retain the source values beside each calculation and state that both refer to the same hypothetical timestamp. If the bid and ask were taken from different moments or systems, the result might not describe a quote that ever existed simultaneously.",
      "The displayed sizes differ: 200 shares bid and 150 offered. The hypothetical 100-share order is smaller than the displayed ask size, but size alone does not prove that the entire amount was accessible or executed. The order arrival time, price updates, route, priority, and venue conditions matter. Here, the case stipulates a later fill, so use that as an exercise input while keeping it separate from the quote data.",
      "The $20 midpoint is a useful arithmetic reference, but not a promise that a buyer or seller could transact there. The buyer's actual stated fill of $20.08 is above it; the seller's possible result cannot be inferred from this buyer fill. A midpoint comparison is directional and order-side sensitive. The analyst should state the reference choice and not label the eight-cent difference a complete cost.",
      "If a percentage spread is needed, divide the $0.20 spread by the stated $20.00 midpoint, producing 1.00 percent. This is a classroom convention, so include the denominator in the report. Other relative-spread conventions may use different references. A percentage without method, source, date, and units is ambiguous and can lead to incorrect comparisons.",
      "A proper quality check confirms the security identifier, timestamp, bid and ask sides, size, and calculation units. If any input is missing, mark the result provisional. The exercise assumes the observations are matched; a real analysis would confirm that assumption from the data provider's definitions. Derived values inherit any source errors, so validating the quote is part of the arithmetic rather than a separate administrative step.",
      "Check the arithmetic independently: $20.10 minus $19.90 is $0.20, while their sum of $40.00 divided by two is $20.00. The relative spread calculation uses $0.20 divided by $20.00, or 0.01, which is 1.00 percent. Keeping the decimal and percentage forms together makes a factor-of-100 error easier to catch. Show the denominator whenever reporting a relative measure.",
      "Treat the specified ask size as context only. Although the case lists 150 shares offered against a hypothetical 100-share order, the quote snapshot does not prove that the interest remained available when the order arrived or that the order was eligible to interact with it. The separate stipulated fill supports the exercise calculation. In a real analysis, match quote and order times and use order-linked records to verify what actually executed.",
    ],
    "Calculate the spread, midpoint, and midpoint-relative percentage spread and state the assumptions behind each.",
    quoteSources,
  ),
  makePage(
    caseId,
    3,
    "Measure the fill against the stated benchmark",
    [
      "Calculate a buy-side difference from a defined midpoint.",
      "Use a consistent sign convention and quantity.",
      "Describe the result without extending it to total cost.",
    ],
    [
      "The case stipulates a 100-share buy fill at $20.08 and a $20.00 midpoint reference. The per-share difference is execution price minus benchmark: $20.08 minus $20.00 equals positive $0.08. Under this sign convention, a positive number means the buyer paid above the benchmark. Multiplying $0.08 by 100 shares gives $8 benchmark-relative amount before explicit fees. State the formula so the sign cannot be misread.",
      "If a different sign convention is chosen, such as benchmark minus execution price, the result would be negative $0.08 per share and negative $8 for the order. The economic comparison is the same, but the interpretation flips with the formula. Reports should define what positive and negative values mean. Mixing conventions across samples can reverse apparent performance differences without any underlying market change.",
      "The $8 amount is not necessarily the buyer's total transaction cost. It excludes any commission, fee, tax, market impact not captured by the benchmark, and later price movement. It also depends on using the $20 midpoint as a relevant benchmark at the correct time. If the quote was stale or did not match the execution interval, the difference may not measure the intended shortfall.",
      "A useful sensitivity check compares alternative valid reference times, such as order receipt and execution, if records allow. These benchmarks answer different questions: the former may describe the market when the decision arrived, while the latter may describe conditions when the fill occurred. Do not choose whichever produces the most favorable result. State the research purpose and apply the chosen method consistently to comparable orders.",
      "The bounded statement is: “Under the hypothetical inputs, the 100-share buy at $20.08 was $0.08 per share, or $8 total, above the $20.00 midpoint reference, before explicit fees and other costs.” It does not establish whether the price was the best available, whether the order could execute at midpoint, or whether a real broker performed properly. Keep the scope of the conclusion aligned with the calculation.",
      "If multiple fills had been supplied, calculate each execution-minus-benchmark amount using the appropriate quantity and then sum the amounts; do not compare a simple average price unless the weighting is explicit. Here, one stipulated fill price applies to all 100 shares, so multiplying the per-share difference by quantity is straightforward. In either case, keep benchmark choice, timestamps, and fee treatment visible. The arithmetic is only as meaningful as the inputs and method.",
      "The comparison also depends on whether the selected midpoint and fill are measured at compatible times. A midpoint recorded well before order arrival may describe a different market state. If the benchmark is defined at arrival, use the relevant arrival timestamp; if it is defined at execution, use the execution time. Report the rule and any clock alignment so another analyst can reproduce the selected reference and assess the result fairly.",
    ],
    "Compute benchmark-relative difference using execution minus midpoint, and explain the sign for a buy order.",
  ),
  makePage(
    caseId,
    4,
    "Add explicit fees without calling them all-in cost",
    [
      "Add a stipulated fee to a benchmark-relative amount.",
      "Separate explicit charges from price-based comparison.",
      "Identify missing inputs for a fuller cost calculation.",
    ],
    [
      "Now add a fictional $1.50 commission for the order. Under the case's chosen midpoint comparison, the benchmark-relative amount is $8.00 and the stated commission is $1.50, so the sum of these two specified components is $9.50. Label it exactly as a two-component illustrative total. It is not automatically the complete transaction cost because the case provides no taxes, exchange fees, regulatory charges, or other account-specific amounts.",
      "The $8 benchmark-relative amount and $1.50 commission have different meanings. The first is a price difference relative to a selected market reference; the second is an explicit charge. Keep them on separate rows even if the exercise asks for a combined subtotal. This makes the total auditable and allows a later reviewer to replace one input without rewriting the other. Avoid presenting a subtotal as an all-in result.",
      "A fee schedule must apply to the particular account, security, and date to support a real charge claim. Public schedules may not include negotiated or account-specific conditions. In this case, $1.50 is stipulated solely for arithmetic. For a real transaction, use the actual confirmation or applicable fee record and identify whether any tax or other charge was included. Do not assume an omitted fee equals zero.",
      "The percentage of gross amount also depends on the denominator. The 100-share fill at $20.08 has gross consideration of $2,008. The $9.50 two-component subtotal divided by $2,008 is about 0.473 percent, under the case assumptions. This ratio still excludes omitted costs and depends on the chosen midpoint comparison. State the numerator, denominator, included components, and rounding convention.",
      "To extend the analysis, request a complete fee breakdown, accurate order and fill timestamps, and market data suitable for the chosen benchmark. If the goal is total implementation cost, define whether later market movement and market impact are included and how. If the goal is explicit charges only, do not add benchmark shortfall. A well-defined measure is more valuable than a larger number labeled “cost” without a method.",
      "A cost schedule should mark each field as supplied, derived, or unavailable. For the hypothetical case, the execution and commission are stated assumptions; the midpoint difference and subtotal are derived; additional charges are unavailable. This prevents a blank fee field from being interpreted as a zero charge. If the intended measure changes, update the component list before calculating again rather than silently broadening the existing subtotal.",
      "Explicit charges and benchmark effects should remain separate even when a question asks for a combined figure. Label the $9.50 as the sum of the $8 reference-relative amount and the stipulated $1.50 commission, not as the amount charged by a broker. The distinction permits a reader to remove or replace a component if the research question changes. It also makes clear that unknown taxes or fees cannot be inferred from the stated commission.",
    ],
    "Calculate the $9.50 two-component subtotal and its percentage of $2,008 gross consideration; list excluded items.",
    quoteSources,
    {
      tables: [{
        title: "Illustrative two-component subtotal",
        headers: ["Component", "Amount", "Evidence status"],
        rows: [
          ["Midpoint-relative buy difference", "$8.00", "Derived from hypothetical execution and midpoint"],
          ["Commission", "$1.50", "Stipulated case input"],
          ["Subtotal", "$9.50", "Excludes unknown fees, taxes, and other cost measures"],
        ],
      }],
    },
  ),
  makePage(
    caseId,
    5,
    "Write a bounded quote-and-cost conclusion",
    [
      "Summarize quote, benchmark, and fee calculations accurately.",
      "Name the evidence limitations that prevent a total-cost claim.",
      "Avoid presenting a fictional case as real market evidence.",
    ],
    [
      "A defensible conclusion states that the hypothetical quote of $19.90 bid and $20.10 ask has a $0.20 absolute spread and a $20.00 midpoint. It then states that the stipulated 100-share buy fill at $20.08 is $0.08 per share above the midpoint, or $8 before explicit charges. The case adds a fictional $1.50 commission, yielding a $9.50 subtotal for those two components only. All inputs are teaching assumptions, not historical market data.",
      "The conclusion should show how each figure was calculated and identify the sign convention. For a buy, execution minus midpoint is positive when the execution is above the benchmark. If reporting the inverse formula, state that the sign reverses. A percentage result should include its denominator and cost scope. Consistent formulas make the result reproducible and prevent an analyst from unintentionally describing the same difference as either a benefit or a cost.",
      "Unknowns include quote firmness, exact order-arrival and execution times, market depth beyond displayed size, actual commission, other fees, taxes, and whether the midpoint is appropriate for the research question. The case does not establish routing, queue position, alternative execution opportunities, or a complete customer transaction. Each unknown limits a different claim. Do not collapse these gaps into a general statement that the broker did well or poorly.",
      "Next evidence should match the question. A transaction confirmation supports the fill and charges; broker event logs establish order timing and handling; time-aligned market data contextualize the quote and benchmark; and venue rules describe applicable market mechanics. If the analysis concerns execution quality, define its standard and cost method before comparing. The course exercise does not adjudicate compliance or recommend a trading strategy.",
      "The final report distinguishes quote measurements, benchmark arithmetic, explicit fees, and omitted costs. It states the fictional status, preserves units, and keeps conclusions within the supplied evidence. A reader can reproduce the $0.20 spread, $20.00 midpoint, $8 benchmark-relative amount, and $9.50 two-component subtotal. Because complete cost and transaction records are absent, it does not claim that $9.50 is the investor's all-in cost.",
      "An editorial review should verify that every number in the conclusion appears in the underlying table and that labels remain consistent from page to page. In this example, $8 is a benchmark-relative price amount, $1.50 is a stipulated explicit commission, and $9.50 is their limited subtotal. The distinction matters because a later reader might otherwise mistake the subtotal for a broker invoice or a complete measure of execution quality.",
    ],
    "Draft a 120–180 word conclusion with the spread, midpoint, benchmark difference, fee subtotal, two omissions, and next records requested.",
  ),
];

const quoteQuestions: Omit<LessonQuestion, "id">[] = [
  {
    type: "multiple-choice",
    prompt: "What is a bid?",
    options: ["A quoted buying interest under stated conditions", "A completed sell transaction", "A guaranteed price for all quantities", "A bond coupon"],
    answer: "A quoted buying interest under stated conditions",
    explanation: "A bid is a quote, not a completed trade or universal price guarantee.",
  },
  {
    type: "multiple-choice",
    prompt: "What is an ask?",
    options: ["A quoted selling interest under stated conditions", "A past transaction only", "A guaranteed purchase price", "A customer position"],
    answer: "A quoted selling interest under stated conditions",
    explanation: "The ask is the offered side of a quote under its stated scope and size.",
  },
  {
    type: "multiple-choice",
    prompt: "What is the spread for a $31.10 bid and $31.20 ask?",
    options: ["$0.10", "$0.20", "$31.15", "$62.30"],
    answer: "$0.10",
    explanation: "$31.20 minus $31.10 equals a $0.10 absolute spread.",
  },
  {
    type: "multiple-choice",
    prompt: "What is the midpoint for a $31.10 bid and $31.20 ask?",
    options: ["$31.15", "$0.10", "$31.20", "$31.30"],
    answer: "$31.15",
    explanation: "($31.10 + $31.20) divided by two equals $31.15.",
  },
  {
    type: "multiple-choice",
    prompt: "What does a midpoint establish?",
    options: ["An arithmetic reference, not necessarily an executable price", "A guaranteed transaction price", "The full market depth", "A customer execution"],
    answer: "An arithmetic reference, not necessarily an executable price",
    explanation: "A midpoint is computed from bid and ask and does not guarantee a fill.",
  },
  {
    type: "multiple-choice",
    prompt: "Why is displayed size relevant?",
    options: ["It describes a quantity in the quote snapshot but may not persist or cover a larger order", "It guarantees all orders will fill", "It defines the security's par value", "It replaces a timestamp"],
    answer: "It describes a quantity in the quote snapshot but may not persist or cover a larger order",
    explanation: "Displayed size is time- and source-specific and is not a permanent availability guarantee.",
  },
  {
    type: "multiple-choice",
    prompt: "What is needed before comparing two quote snapshots?",
    options: ["Matched security, time, source scope, side, and size context", "Only the issuer name", "A shared color scheme", "A later customer balance"],
    answer: "Matched security, time, source scope, side, and size context",
    explanation: "Quote inputs must be comparable before differences are interpreted.",
  },
  {
    type: "multiple-choice",
    prompt: "What does a fill above the midpoint for a buy establish by itself?",
    options: ["A benchmark-relative difference under the stated method", "A complete all-in cost", "That the broker violated a rule", "That the quote was executable for all sizes"],
    answer: "A benchmark-relative difference under the stated method",
    explanation: "Additional sources and a defined standard are needed for broader execution-quality conclusions.",
  },
  {
    type: "multiple-choice",
    prompt: "Which set can contribute to transaction cost depending on the definition?",
    options: ["Benchmark-relative price effect and explicit charges", "Only the issuer's market capitalization", "Only the midpoint", "The order's ticker symbol"],
    answer: "Benchmark-relative price effect and explicit charges",
    explanation: "Cost measures should define included price effects and explicit fees separately.",
  },
  {
    type: "multiple-choice",
    prompt: "What is required before calling a figure an all-in transaction cost?",
    options: ["A defined set of components with reliable data for each", "A quote midpoint alone", "A commission only", "A generic order-types article"],
    answer: "A defined set of components with reliable data for each",
    explanation: "Incomplete components should not be reported as a total cost.",
  },
];

export const authoredMarketOrderFollowupLessons: AuthoredMarketLesson[] = [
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
  {
    courseId,
    lessonId: quoteBasicsId,
    language: "en",
    pages: quoteBasicsPages as AuthoredMarketLesson["pages"],
    questions: makeQuestions(quoteBasicsId, quoteQuestions),
  },
  {
    courseId,
    lessonId: quotesId,
    language: "en",
    pages: quoteMechanicsPages as AuthoredMarketLesson["pages"],
    questions: makeQuestions(quotesId, quoteQuestions),
  },
  {
    courseId,
    lessonId: caseId,
    language: "en",
    pages: quoteCasePages as AuthoredMarketLesson["pages"],
    questions: makeQuestions(caseId, quoteQuestions),
  },
];
