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

const orderId = "market-foundations-and-structure-chapter-5-lesson-1";
const orderPages: LessonPage[] = [
  makePage(
    orderId,
    1,
    "Define an order as an instruction with conditions",
    [
      "Distinguish a customer order from a quote, trade, and position.",
      "Identify the main parameters that define an order instruction.",
      "Explain why order handling depends on broker and venue procedures.",
    ],
    [
      "An order is an instruction to buy or sell a specified security under stated conditions. It is not the same as a quote, which reports displayed interest; a trade, which records an execution; or a position, which reflects holdings recorded after transactions and processing. The order's parameters shape what the intermediary is authorized to do and what result may occur. A single status label such as “open” or “filled” should be interpreted using the broker's own definitions and the order's event history.",
      "A useful order record identifies the security, side, quantity, order type, price conditions, time-in-force, submission time, account context, and any additional conditions. The order may also specify a stop trigger, display instruction, session eligibility, or other qualifier. These fields are not interchangeable. A buy instruction and a sell instruction respond differently to the same limit price, while a trigger-based order has a condition that must be met before another order becomes active.",
      "FINRA's investor education describes market, limit, and stop orders as common categories and explains that each balances price and execution considerations differently. This is general U.S. securities education, not a universal rule for every asset or jurisdiction. Firms may offer different order types and apply specific handling procedures. Before describing a real order, consult the brokerage's definitions and disclosures, the applicable market rules, and the complete event record rather than assuming a term has identical behavior everywhere.",
      "Order type expresses a constraint or priority, not a prediction. A market order generally seeks prompt execution but does not cap the final price. A limit order sets a maximum purchase price or minimum sale price but may remain unfilled. A stop instruction uses a trigger that can activate another order, often a market order, but the trigger does not guarantee execution at the stop price. These properties describe trade-offs; they do not establish which choice is appropriate for a particular person.",
      "The analysis begins by asking what the user intended and what was actually submitted. Compare the instruction shown to the customer with the broker's accepted order record, including timestamps and later changes. If a customer intended a limit order but the record says market, the discrepancy matters. If the order was changed or canceled, reconstruct the sequence. Do not infer the original instruction from a final trade confirmation alone, because that record may omit earlier order states.",
      "Order attributes should be read together. A 100-share buy limit with a day duration is not equivalent to a 100-share market order good until canceled; the first has both a price boundary and a session-limited lifetime, while the second has a different execution objective and duration. Partial fills, restrictions, and firm procedures can further alter the lifecycle. Record the full set of fields before interpreting one label as if it described the whole instruction.",
    ],
    "Create a checklist of order fields needed to reconstruct a hypothetical buy order from submission through final status.",
    orderSources,
    {
      definitions: [
        { term: "Order", explanation: "An instruction to buy or sell a specified instrument under defined conditions." },
        { term: "Order parameter", explanation: "A field such as side, quantity, price, type, or time-in-force that constrains handling." },
        { term: "Time-in-force", explanation: "An instruction defining how long an order may remain active, subject to the broker and market rules." },
      ],
    },
  ),
  makePage(
    orderId,
    2,
    "Compare market and limit instructions",
    [
      "Explain the execution-price trade-off of a market order.",
      "Apply buy-limit and sell-limit price boundaries correctly.",
      "Distinguish execution probability from price protection.",
    ],
    [
      "A market order generally prioritizes execution over a specified price restriction. During normal market conditions it may execute at or near available bid or ask prices, but a fast-moving market, delayed quote, large order, thin liquidity, or after-hours transition can produce a different price. FINRA emphasizes that the price shown when an order is submitted may not match the execution price. A market instruction therefore does not promise a particular price, full quantity, or favorable outcome.",
      "A limit order establishes a price boundary. A buy limit may execute only at the limit price or lower; a sell limit may execute only at the limit price or higher. That constraint can protect against an execution beyond the stated limit, but it does not ensure a fill. If the market never reaches the limit while the order remains active, the order may expire or stay unexecuted. Even if the market touches the price, other interest, size, priority, and routing conditions can affect whether all or any quantity executes.",
      "Consider a hypothetical quote of $24.80 bid and $25.00 ask. A market buy for 100 shares has no stated maximum purchase price and could execute at available offers, potentially across more than one price level. A buy limit at $24.90 cannot execute above $24.90, but the displayed $25.00 ask does not meet that price. The order might wait for conditions to change, receive no fill, or be handled under the broker's procedures. The quote alone does not establish a later result.",
      "Price boundaries should be read with direction. A $24.90 buy limit is a maximum the buyer will pay per share; a $24.90 sell limit is a minimum the seller will accept. A common error is to assume that the same number means the same constraint for both sides. Another is to believe that a limit order executes as soon as the market touches its price. The order's priority and available quantity matter, and the quote may represent only a snapshot.",
      "A useful comparison table records the objective, price certainty, execution uncertainty, and evidence needed. For a market order, investigate actual fills, price levels, and timing. For a limit order, investigate the limit, market conditions, queue or handling information where available, and final status. FINRA's general guidance explains the basic trade-off, while a broker's order history and the relevant venue data are needed for a specific event. Neither order type eliminates all market risk.",
      "A numerical comparison also needs consistent units and quantities. A quote in dollars per share should not be compared directly with a total order value. If an order fills at several prices, calculate total consideration by multiplying each fill price by its executed quantity and adding the results. Only after the fills are verified can an average price be computed. The initial bid and ask do not reveal this execution path, so keep the quote and transaction evidence separate.",
    ],
    "For both a buy and a sell, write the allowable execution boundary for a $24.90 limit and state what remains uncertain.",
    orderSources,
    {
      tables: [{
        title: "Illustrative market and limit comparison",
        headers: ["Instruction", "Primary constraint", "What it does not guarantee"],
        rows: [
          ["Market order", "Execution is generally prioritized", "A specific price or full quantity"],
          ["Buy limit at $24.90", "Price cannot exceed $24.90", "That a seller will transact at or below the limit"],
          ["Sell limit at $24.90", "Price cannot fall below $24.90", "That a buyer will transact at or above the limit"],
        ],
      }],
    },
  ),
  makePage(
    orderId,
    3,
    "Understand stop and stop-limit behavior",
    [
      "Describe what happens when a stop price is reached.",
      "Distinguish a stop-market order from a stop-limit order.",
      "Identify trigger and execution uncertainties.",
    ],
    [
      "A stop order becomes active when its specified trigger condition is reached. FINRA explains that a conventional stop order then becomes a market order, which seeks execution at the current market price. The stop price is therefore a trigger, not necessarily the price at which the resulting trade occurs. If markets move rapidly or reopen at a gap, execution may occur materially away from the stop. The exact trigger method and handling details should be checked with the brokerage and applicable market documentation.",
      "A stop-limit order uses a trigger to activate a limit order. After the trigger, the resulting order must satisfy the stated limit-price condition, so it may not execute if the market moves beyond that boundary. This structure combines a trigger with a price constraint; it does not guarantee both execution and a chosen price. The stop level and limit level are separate parameters and their direction must be understood for a buy or sell instruction.",
      "Suppose a fictional security is trading near $30 and a sell stop is set at $27. If the trigger condition occurs, a market sell instruction may be activated, but the eventual execution price could be below $27 if available prices move quickly. A stop-limit with a $27 trigger and $26.50 limit can instead activate a sell limit with a minimum $26.50 price, but if the market falls through that level the order could remain unfilled. Neither example predicts a market path.",
      "Trigger definitions can differ. A broker may specify whether the trigger uses a last sale, quotation, or another condition, and whether it applies during regular or extended sessions. A chart displaying a price does not prove that the broker's trigger criterion was met. For a disputed event, obtain the order terms, broker trigger definition, timestamped market data, and order-event history. Without those records, do not claim that a displayed price necessarily activated the order.",
      "Stop and stop-limit instructions can also interact with gaps, halts, low liquidity, and opening conditions. A stop may trigger on a short-lived move depending on its stated method; a stop-limit can remain open after triggering; and a market order can execute at a price different from the stop. These outcomes can be surprising if a user treats the stop as a guaranteed exit price. Explain both the trigger condition and the resulting order type whenever describing the potential behavior.",
      "For a sell stop, the trigger condition is usually framed around a decline to or below the selected level, while a buy stop commonly activates after a rise to or above its specified level. Exact mechanics still depend on the accepted order definition. A trailing stop changes its trigger reference as the market moves under a stated formula, but it does not eliminate gaps or execution uncertainty. Check how the brokerage calculates and updates any trailing amount before interpreting a record.",
    ],
    "Draw a state diagram for a sell stop and a sell stop-limit, showing the trigger event and what can happen afterward.",
    orderSources,
    {
      examples: [{
        title: "Trigger price is not an execution-price guarantee",
        illustrative: true,
        steps: [
          "A fictional sell stop has a trigger at $27; the market gaps to $25.80 before execution.",
          "The stop activates a market order under the assumed broker definition.",
          "The eventual execution price depends on available market conditions, not the stop number alone.",
        ],
        conclusion: "The trigger activates handling; it does not promise a fill at $27.",
      }],
    },
  ),
  makePage(
    orderId,
    4,
    "Add duration and session conditions",
    [
      "Distinguish an order's price type from its duration.",
      "Explain common day and good-till-canceled instructions.",
      "Verify session and broker-specific eligibility.",
    ],
    [
      "Order type and time-in-force answer different questions. Market, limit, and stop describe price or trigger behavior; duration describes how long an order may remain active. FINRA identifies common time mandates such as day orders, which generally expire at the end of the trading day if unexecuted, and good-till-canceled orders, which may remain active until executed or canceled subject to firm limits. A market-on-open or market-on-close instruction relates to a specified session event and may have separate eligibility requirements.",
      "An order's time condition can change its outcome even when its price terms remain the same. A limit order that does not execute during one session may expire if marked day, while a longer-duration instruction may remain active. A good-till-canceled order can still be subject to brokerage restrictions, periodic expiration, corporate actions, or cancellation. Do not assume that “GTC” means the order stays active indefinitely or that it remains valid after every security event.",
      "Session eligibility also matters. An order entered outside regular hours may be queued, rejected, or eligible for an extended session depending on the broker, security, and order type. Extended-hours liquidity and displayed prices can differ from regular trading, and a market order may face different conditions when the next session opens. The broker's documentation should define accepted order types, sessions, and time conditions. A generic market calendar does not establish that a customer's specific order was eligible.",
      "Reconstruct an order's lifecycle with explicit timestamps: entry, acceptance, routing, partial fill, replacement, cancellation, expiration, or completion. A single status captured later may not show what was active at an earlier time. If an order was replaced, determine whether the original was canceled and a new instruction created. These distinctions affect priority and the interpretation of execution records. Use the broker's event log and customer communications rather than inferring the history from a final position.",
      "A complete worksheet therefore includes both the order's substantive terms and its temporal conditions. Record security, side, quantity, type, limit or stop values, duration, eligible session, broker rules, and final status. If the order is still open, say that execution has not yet been established. If the duration or session definition is missing, name it as an uncertainty. The objective is to understand what the instruction authorized, not to predict whether it will fill.",
      "A session boundary can require extra care in a historical review. The broker's clock, venue's clock, and customer's device may use different time zones or precision. Holidays and early closes can also change the applicable end time. Preserve original timestamps and verify the schedule that applied on the order date. Do not assume that a 4 p.m. cutoff applies to every instrument, venue, or extended-hours service without checking its official description.",
    ],
    "Compare a hypothetical day limit order with a good-till-canceled limit order and list the records needed to establish expiration.",
    orderSources,
  ),
  makePage(
    orderId,
    5,
    "Choose evidence that can establish order behavior",
    [
      "Match order claims to broker, venue, and market records.",
      "Separate order acceptance, routing, triggering, and execution.",
      "State the limits of general investor education.",
    ],
    [
      "Different records establish different parts of an order's lifecycle. The customer ticket records the submitted instruction; a broker acceptance record can show the terms the firm accepted; routing events can describe handling or destinations; market data can establish observations relevant to a trigger; and execution confirmations can describe fills. An account statement may later show a position. No one record necessarily proves every stage. Identify the event of interest and request the data that directly addresses it.",
      "A quote reaching a stop level does not automatically prove that a particular order triggered. The trigger may use a broker-defined reference, the security may have been outside the eligible session, or the timestamp and source may not align. Similarly, a limit price appearing in a quote does not prove that the order filled; available size and priority matter. Use complete timestamps, source definitions, security identifiers, and order history before making a transaction-specific conclusion.",
      "Broker procedures matter because order types and handling can vary. FINRA advises investors to ask firms about order availability, costs, and handling procedures, particularly under volatile conditions. This general guidance signals that labels should be checked against the actual firm's disclosures. It does not decide whether a broker complied with a specific obligation or whether an order received a particular execution. A real review may require firm records, venue data, and the rules applicable to that market and date.",
      "A source table can map each claim to its best evidence. “What price did the market display?” requires time-aligned quote data; “what instruction was accepted?” requires the broker's accepted ticket; “did the customer receive a fill?” requires an execution confirmation or equivalent order-linked record; and “why did a stop activate?” requires trigger definitions, market data, and event history. If the records are unavailable, record the gap rather than replacing it with a generic explanation.",
      "A careful conclusion distinguishes general mechanics from a specific outcome. It may say that a stop-market order can execute away from its trigger under volatile conditions, based on the stated order design. It should not say that a named customer's stop executed at a particular price without the order and fill records. Keep the jurisdiction and instrument in view: FINRA's page concerns securities investor education, and rules for options, futures, foreign securities, or digital assets may differ.",
      "When presenting an unresolved event, state whether the gap is missing, inaccessible, or ambiguous. A missing broker log is different from a log that records a rejected instruction, and neither should be transformed into an assumed fill. Identify who could supply the record and what fields are needed: order identifier, event code, timestamp, quantity, price, route, or final status. This makes the next research step concrete and prevents an evidence limitation from being mistaken for a market outcome.",
    ],
    "Create a claim-to-record map for order submission, broker acceptance, stop triggering, fill, and final position.",
  ),
];

const orderQuestions: Omit<LessonQuestion, "id">[] = [
  {
    type: "multiple-choice",
    prompt: "What is an order?",
    options: [
      "An instruction to buy or sell an instrument under defined conditions",
      "A market quote",
      "A completed trade by definition",
      "A record of a settled account position",
    ],
    answer: "An instruction to buy or sell an instrument under defined conditions",
    explanation: "An order is an instruction; quote, execution, and position are distinct records or events.",
  },
  {
    type: "multiple-choice",
    prompt: "What does a market order generally prioritize?",
    options: ["Execution", "A guaranteed price", "A guaranteed full quantity", "A specified maturity"],
    answer: "Execution",
    explanation: "Market orders generally prioritize execution but do not guarantee a particular price or full fill.",
  },
  {
    type: "multiple-choice",
    prompt: "What is the price boundary for a buy limit?",
    options: ["At or below its limit price", "At or above its limit price", "Exactly at the stop price", "At any available price"],
    answer: "At or below its limit price",
    explanation: "A buy limit cannot execute above its stated maximum price, though it may not fill.",
  },
  {
    type: "multiple-choice",
    prompt: "What is the price boundary for a sell limit?",
    options: ["At or above its limit price", "At or below its limit price", "Only at the previous close", "At any available price"],
    answer: "At or above its limit price",
    explanation: "A sell limit sets a minimum acceptable price, but execution is not guaranteed.",
  },
  {
    type: "multiple-choice",
    prompt: "In a conventional stop order, what commonly happens after the trigger?",
    options: ["It becomes a market order", "It guarantees execution at the stop price", "It changes the security's contract", "It settles the position immediately"],
    answer: "It becomes a market order",
    explanation: "FINRA describes a conventional stop as triggering a market order; the resulting execution price can differ.",
  },
  {
    type: "multiple-choice",
    prompt: "What is the main trade-off of a stop-limit order?",
    options: [
      "It adds a limit price but may remain unfilled after triggering",
      "It guarantees both execution and price",
      "It removes all volatility risk",
      "It becomes a market order with no limit",
    ],
    answer: "It adds a limit price but may remain unfilled after triggering",
    explanation: "The post-trigger limit constrains price but can prevent execution.",
  },
  {
    type: "multiple-choice",
    prompt: "What does a day time-in-force generally indicate?",
    options: [
      "An unexecuted order generally expires at the end of that trading day",
      "The order is guaranteed to execute that day",
      "The order remains active forever",
      "The order can trade only at the opening auction",
    ],
    answer: "An unexecuted order generally expires at the end of that trading day",
    explanation: "A day instruction limits duration; it does not guarantee a fill.",
  },
  {
    type: "multiple-choice",
    prompt: "Why should a broker's trigger definition be checked?",
    options: [
      "The triggering reference and session conditions can depend on firm procedures",
      "All brokers use every order type identically",
      "A chart always proves the trigger occurred",
      "A trigger definition sets the issuer's coupon",
    ],
    answer: "The triggering reference and session conditions can depend on firm procedures",
    explanation: "Specific handling definitions should be verified with the broker and applicable market rules.",
  },
  {
    type: "multiple-choice",
    prompt: "What can a limit order guarantee if executed?",
    options: [
      "It will execute at its limit or better under the stated price condition",
      "It will execute in full",
      "It will execute immediately",
      "It will receive a better price than the market",
    ],
    answer: "It will execute at its limit or better under the stated price condition",
    explanation: "A limit controls the acceptable price but does not guarantee any execution.",
  },
  {
    type: "multiple-choice",
    prompt: "Which record best supports a claim about a customer's actual fill?",
    options: ["Order-linked execution confirmation", "A general market calendar", "A generic order-types article", "An issuer's annual report"],
    answer: "Order-linked execution confirmation",
    explanation: "An order-linked execution record supports the customer-specific fill claim.",
  },
];

const mechanicsId = "market-foundations-and-structure-chapter-5-lesson-2";
const mechanicsPages: LessonPage[] = [
  makePage(
    mechanicsId,
    1,
    "Trace an order from receipt through execution",
    [
      "Model order handling as a sequence of separately evidenced events.",
      "Distinguish receipt, acceptance, routing, and execution.",
      "Preserve time and quantity in the event timeline.",
    ],
    [
      "An order's lifecycle is a sequence, not a single button press. A customer submits an instruction; the broker may validate or reject it; accepted terms may be routed or handled under firm procedures; a venue or counterparty may interact with it; and a fill or other final status may be reported. The actual sequence varies by order type, market, and service. Each stage needs its own evidence, and a final execution report should not be used to infer every earlier event.",
      "Receipt and acceptance can differ. A broker may receive an instruction but reject it because of a missing field, account restriction, market condition, or unsupported order type. A customer interface may show that a request was sent, while a firm record shows whether it was accepted and with what terms. Preserve the accepted order ID and timestamps so later routing or fills can be tied to the correct instruction. If the record does not show acceptance, do not assume the order became active.",
      "Routing describes how an accepted instruction is directed or otherwise handled, but routing is not itself execution. An order can be routed and receive no fill, be partially executed, or be canceled. Some firms may handle orders through arrangements that differ from a simple direct route. The analyst should use the broker's disclosures and transaction records to describe the actual handling rather than inferring a venue from a brand, app, or market-data screen.",
      "A fill can be partial. If 40 of 100 shares execute, the remaining 60 may stay open, be canceled, expire, or be handled another way according to the order's terms and events. A cumulative filled quantity should be reconciled against every execution and correction. Confirm whether the record reports gross quantity, corrected trades, or canceled fills. Without that reconciliation, it is easy to overstate the completed amount or mistake an interim status for a final result.",
      "Build a timeline with order ID, event type, source, timestamp and time zone, quantity, price, status, and remaining amount. Sort events only after converting time zones with care and retaining the originals. If one record is precise to seconds and another only to minutes, do not claim a precise order of events that the data cannot resolve. A transparent timeline helps distinguish a process gap from a missing record and supports a reproducible review.",
      "Use event codes carefully. A broker's shorthand may distinguish accepted, routed, pending, partial, replaced, and canceled states, but the codebook determines what each label means. Preserve the original value alongside any plain-language interpretation. If a status is undocumented, ask the firm rather than translating it into “executed” or “settled.” This practice allows a reviewer to see both the raw evidence and the analyst's explanation without confusing the two.",
    ],
    "Create an event timeline for a fictional 100-share order with submission, acceptance, partial fill, cancellation, and final status.",
  ),
  makePage(
    mechanicsId,
    2,
    "Understand price and execution priority limits",
    [
      "Explain why order priority depends on applicable rules and conditions.",
      "Separate displayed price from queue position and fill probability.",
      "Use qualified statements about market and limit order handling.",
    ],
    [
      "Execution priority can depend on venue rules, order attributes, arrival time, price, participant status, and other conditions. A visible price level does not reveal the full queue or guarantee that a specific order is next. A quote may represent only part of available interest and can change before an order arrives. Therefore, observing an order at the same price as a displayed quote is not enough to conclude that it should have executed.",
      "FINRA's general order-types page notes that market orders typically receive the highest priority, followed by limit orders, and also advises investors to ask firms about their handling procedures. The word “typically” matters: a broad educational statement is not a universal execution algorithm for every market or order. The exact outcome depends on the security, venue, firm practices, order terms, and applicable rules. When analyzing a particular transaction, obtain the relevant venue and broker documentation rather than treating a general ranking as dispositive.",
      "Price-time priority is one possible matching principle, but it does not describe every market or every order. A venue may apply allocation rules, auction logic, pro-rata methods, display requirements, or other conditions. Different order types can have different eligibility and priority treatment. Do not claim a customer was entitled to the next fill without the rulebook and order-level data. A market model must be identified before its matching claims can be assessed.",
      "Displayed size also matters. If a quote shows an offer for 20 shares and a customer order seeks 100, that observation cannot establish an immediate fill for the entire amount. The available size may change, hidden or reserve interest may exist under venue rules, and later prices may differ. The exact data fields and visibility depend on the source. Record the displayed quantity and time, and avoid using “liquidity” as if it were a permanent guarantee.",
      "A fair analysis separates three questions: what price was displayed, what priority rule applied, and what quantity actually executed. Market-data records may address the first; venue rules and order-event logs address the second; confirmations establish customer fills. If one question lacks evidence, keep it unresolved rather than using another record as a proxy. This separation is especially important when users compare execution prices or investigate whether a broker or venue treated an order as expected.",
      "Order priority should also be analyzed at the correct market level. A consolidated quote may summarize eligible displayed prices across systems, while a particular venue applies its own queue or allocation method. An order may route to more than one destination, and displayed interest may change while routing occurs. Do not infer the destination's queue from a consolidated screen. Obtain the specific venue messages and firm's routing records if the research question depends on those details.",
    ],
    "Explain why a 100-share limit order cannot be assumed to fill merely because a displayed quote briefly touched its price.",
    orderSources,
    {
      examples: [{
        title: "Displayed size is not a full-order guarantee",
        illustrative: true,
        steps: [
          "A fictional offer displays 20 shares at $25.00.",
          "A 100-share buy limit at $25.00 is submitted, but the quote may change and other conditions apply.",
          "The displayed observation alone does not show the customer's total fill or queue position.",
        ],
        conclusion: "Market data, venue rules, and order records are needed to determine the actual result.",
      }],
    },
  ),
  makePage(
    mechanicsId,
    3,
    "Evaluate partial fills, replacements, and cancellations",
    [
      "Reconcile executed and remaining quantities across order events.",
      "Distinguish a replacement from an unchanged active order.",
      "Identify evidence needed to establish cancellation or expiration.",
    ],
    [
      "An order can receive multiple fills at different times or prices. For a 100-share order with fills of 30 shares and 25 shares, the cumulative executed quantity is 55, leaving 45 if the order remains active and no correction applies. A weighted average execution price would require the price and quantity of every valid fill. Do not calculate from a single fill or assume the unfilled balance later executed. Confirm corrections, busts, and final status before summarizing.",
      "A replacement may alter quantity, limit price, duration, or another parameter. Depending on the broker and venue, the replacement can cancel the earlier version and submit a new order with different priority. A screen that shows the latest instruction may not reveal the original order's history. Preserve each version, its order ID, timestamp, and change. Do not assume an order retains its original queue position after a material modification; check the applicable firm and venue rules.",
      "Cancellation is a request and may not instantly remove an order already eligible for execution. A fill can occur while a cancellation is pending, and the final record may show a cancellation response, a partial execution, or a race between events. The customer interface can lag behind the market system. To reconstruct the result, obtain the cancellation request, acknowledgement, execution reports, and broker event timeline with compatible timestamps. Avoid describing a cancel request as proof that no later fill occurred.",
      "Expiration depends on time-in-force and broker definitions. A day order generally expires at the end of its trading day if unexecuted, but the precise session, time zone, and handling should be verified. A longer-duration instruction can be subject to firm limits or additional events. An exchange holiday, halt, or corporate action can complicate the timeline. Check the original order terms and firm disclosures instead of assuming that an order disappeared at a convenient calendar boundary.",
      "A reconciliation table should show original quantity, each valid execution, corrected or canceled events, remaining quantity, replacement activity, and final state. The arithmetic should balance: accepted quantity equals executed quantity plus the documented remainder or canceled/expired quantity, subject to amendments and corrections. If it does not balance, identify the missing event rather than forcing the totals to match. This discipline supports accurate customer reporting and prevents a partial fill from being described as a completed order.",
      "If a fill is later corrected or canceled, preserve both the original and adjustment events. The final net executed quantity may differ from the first report, and the customer's position may reflect a later correction. A reviewer should be able to trace the change rather than see only a final number with no explanation. Include the event source and timestamp for each adjustment, and make clear whether the reconciliation is preliminary or final.",
    ],
    "Reconcile a fictional 100-share order with fills of 30 and 25 shares, then show two possible final statuses for the remaining 45.",
    orderSources,
    {
      tables: [{
        title: "Illustrative order-quantity reconciliation",
        headers: ["Event", "Executed quantity", "Remaining quantity"],
        rows: [
          ["Accepted order", "0", "100"],
          ["First fill", "30", "70"],
          ["Second fill", "25", "45"],
          ["Final status to verify", "45 or less if later filled", "Could remain, expire, or be canceled"],
        ],
      }],
    },
  ),
  makePage(
    mechanicsId,
    4,
    "Interpret order types across venues cautiously",
    [
      "Recognize that order-type labels may not imply identical handling.",
      "Check broker and venue definitions for triggers and session access.",
      "Avoid transferring one market's rules to another instrument.",
    ],
    [
      "The same familiar order label can operate within different firm and venue systems. A broker may not support every order type for every security, and an exchange or alternative system may impose eligibility or handling rules. Trigger conditions, time-in-force limits, and extended-session access can differ. Ask what the firm's term means in the exact product context. A generic description introduces the concept but cannot replace current operational documentation.",
      "A stop trigger can rely on a defined market reference, and its behavior during extended hours or a halt may depend on firm settings. A chart's displayed high or low may not match that trigger reference. For a real dispute, obtain the stop instruction, trigger methodology, market data source, and timestamps. Do not infer activation from a chart without verifying that the instrument, session, and measurement convention match the broker's criteria.",
      "Order routing and matching also depend on instrument and jurisdiction. U.S. equity investor education from FINRA does not establish how a futures contract, foreign exchange pair, option, cryptocurrency, or security in another country will behave. These products can have different contract rules, triggers, venues, protections, and trading hours. Before transferring a concept, identify the governing market and consult its current official rules and the intermediary's disclosures.",
      "A terminology crosswalk can make differences explicit. Record the order name used by the customer, the broker's definition, the venue's accepted instruction, and the resulting system status. Note if the same word has different meanings across two providers. If a field is unsupported, leave it unresolved and request clarification. This is more reliable than translating one provider's labels into another's without evidence.",
      "Comparisons should be limited to the facts collected. It may be reasonable to say that both systems support a type called a limit order, but that does not prove identical duration, routing, priority, or execution outcomes. Explain what is common and what remains provider-specific. Careful scope reduces errors in both education and transaction analysis and prevents a general market convention from being mistaken for a universal guarantee.",
      "A course comparison can use the same hypothetical order across two systems to expose which parameters differ, but it should not imply identical order books or liquidity. Hold the security, side, quantity, and time constant where possible; then document each provider's supported instructions, trigger references, duration limits, and routing descriptions. If a rule is unavailable, state that the comparison is incomplete. An honest unknown is preferable to a false equivalence created by matching labels.",
    ],
    "Choose two fictional brokers and draft a terminology crosswalk for market, limit, stop, and day-order instructions.",
  ),
  makePage(
    mechanicsId,
    5,
    "Write an evidence-based order-handling conclusion",
    [
      "Combine order terms, event records, and market evidence appropriately.",
      "Separate general mechanics from customer-specific conclusions.",
      "State missing records and avoid unsupported performance judgments.",
    ],
    [
      "An order-handling conclusion should begin with the exact instrument, instruction, quantity, price or trigger terms, time-in-force, and relevant session. It should then describe each event established by the order record: receipt, acceptance, route or handling, trigger, fill, replacement, cancellation, or expiration. If one stage is missing, state that it is not established. Do not use a customer-facing screen or a public market page as a substitute for the underlying event history.",
      "Market data can provide context but must be aligned with the order. Include timestamps, time zones, quote side, displayed size, and source definitions. A price touching a limit does not prove a fill; a market reaching a stop reference does not prove that the broker's trigger criterion was met. The appropriate conclusion may be that the data are insufficient to determine queue position or trigger status. Identify which record would resolve the question.",
      "A general description can explain expected mechanics: a market order generally prioritizes execution without a guaranteed price; a limit sets a price boundary without a guaranteed fill; a stop may trigger a market order; and a stop-limit can remain unfilled after activation. These statements come from FINRA's investor education and are qualified general concepts. They do not prove how a named broker handled a specific instruction or whether a particular customer received a fill.",
      "Avoid judgments such as “the broker failed” or “the order should have executed” unless the applicable rule, records, and analysis support that claim. A fair review may require firm disclosures, venue rules, order messages, market data, execution reports, and any relevant regulatory standard. The course teaches a method for organizing evidence, not a legal determination or an investment recommendation. State the jurisdiction and product scope before making a rule-based assessment.",
      "A concise final report distinguishes verified facts, calculations, general mechanics, and unresolved questions. It identifies the best next source for each gap and preserves the records used. If a partial fill occurred, report both executed and remaining quantities. If the order expired, cite the duration and status record. If evidence cannot establish what happened, say so plainly. A transparent limit is more credible than a definitive conclusion built from incomplete or mismatched records.",
      "Before finalizing, check that the conclusion does not conflate general best practices with a legal finding. An order-type article explains common behavior; a specific compliance or execution-quality claim requires the applicable standard and transaction-level evidence. Keep the report's scope limited to the instrument, jurisdiction, broker, venue, and dates actually studied. This makes the conclusion useful for subsequent research without suggesting that it resolves questions outside the evidence set.",
    ],
    "Draft a conclusion for a hypothetical order case that separates two established facts, one general rule, one unknown, and the record needed next.",
  ),
];

const mechanicsQuestions: Omit<LessonQuestion, "id">[] = [
  {
    type: "multiple-choice",
    prompt: "Which sequence best describes a possible order lifecycle?",
    options: [
      "Submission, acceptance or rejection, handling, execution or other final status",
      "Quote, settlement, issuer filing, maturity",
      "Execution, then original instruction",
      "Market calendar, dividend, order entry",
    ],
    answer: "Submission, acceptance or rejection, handling, execution or other final status",
    explanation: "Order events occur in stages and require separate evidence.",
  },
  {
    type: "multiple-choice",
    prompt: "What does routing establish by itself?",
    options: [
      "That handling or destination activity occurred, not necessarily a fill",
      "That the full order executed",
      "That the customer received the best possible price",
      "That settlement is complete",
    ],
    answer: "That handling or destination activity occurred, not necessarily a fill",
    explanation: "A routed order can remain unfilled, be partially filled, or receive another final status.",
  },
  {
    type: "multiple-choice",
    prompt: "A 100-share order receives valid fills of 30 and 25 shares. What quantity is filled?",
    options: ["55 shares", "45 shares", "70 shares", "100 shares"],
    answer: "55 shares",
    explanation: "30 plus 25 equals 55; the remaining 45 requires a separate status.",
  },
  {
    type: "multiple-choice",
    prompt: "What can happen after a material order replacement?",
    options: [
      "Priority may change under broker or venue rules",
      "The original queue position is always preserved",
      "The order is guaranteed to fill",
      "The security identifier changes automatically",
    ],
    answer: "Priority may change under broker or venue rules",
    explanation: "Replacement effects depend on the applicable handling and venue rules.",
  },
  {
    type: "multiple-choice",
    prompt: "Does a cancellation request alone prove that no later fill occurred?",
    options: [
      "No; an execution can occur while cancellation is pending",
      "Yes, every request instantly removes the order",
      "Yes, it proves a full cancellation",
      "No, because order records never show fills",
    ],
    answer: "No; an execution can occur while cancellation is pending",
    explanation: "The cancellation response and execution records are needed to establish the final result.",
  },
  {
    type: "multiple-choice",
    prompt: "Why can a visible quote fail to establish queue position?",
    options: [
      "It may not show all interest, order timing, or venue priority details",
      "Quotes always show every order",
      "A quote is the same as an execution confirmation",
      "Displayed size determines the customer's account balance",
    ],
    answer: "It may not show all interest, order timing, or venue priority details",
    explanation: "Quotes are snapshots and do not necessarily reveal full queue or order-specific outcomes.",
  },
  {
    type: "multiple-choice",
    prompt: "What should be checked before interpreting a stop trigger?",
    options: [
      "Broker trigger definition, eligible session, market data, and timestamps",
      "Only the security's annual report",
      "Only the order's original quantity",
      "The venue's holiday calendar alone",
    ],
    answer: "Broker trigger definition, eligible session, market data, and timestamps",
    explanation: "Trigger behavior depends on defined references and matching time/session evidence.",
  },
  {
    type: "multiple-choice",
    prompt: "What is a useful order-quantity reconciliation?",
    options: [
      "Accepted amount reconciled against fills and documented remaining or canceled quantity",
      "Only the original requested amount",
      "A comparison between two unrelated quotes",
      "A list of market hours",
    ],
    answer: "Accepted amount reconciled against fills and documented remaining or canceled quantity",
    explanation: "A reconciliation checks whether the order's quantity and final status are accounted for.",
  },
  {
    type: "multiple-choice",
    prompt: "What does FINRA's general order-types article establish about one customer's execution?",
    options: [
      "It explains general concepts but does not prove that customer's specific handling or fill",
      "It proves every order received the same price",
      "It substitutes for a customer order record",
      "It guarantees a stop executes at its trigger",
    ],
    answer: "It explains general concepts but does not prove that customer's specific handling or fill",
    explanation: "General education supports broad mechanics; transaction records support customer-specific claims.",
  },
  {
    type: "multiple-choice",
    prompt: "If event records are incomplete, what is the best conclusion?",
    options: [
      "State what is established and identify the missing record",
      "Assume the broker followed the expected sequence",
      "Infer a fill from a displayed quote",
      "Treat a cancel request as the final result",
    ],
    answer: "State what is established and identify the missing record",
    explanation: "A bounded conclusion avoids substituting assumptions for evidence.",
  },
];

const caseId = "market-foundations-and-structure-chapter-5-lesson-3";
const casePages: LessonPage[] = [
  makePage(
    caseId,
    1,
    "Define the fictional order scenario",
    [
      "Separate fictional quotes and orders from verified market facts.",
      "Identify the price and execution constraints in each instruction.",
      "State what the scenario cannot establish.",
    ],
    [
      "This worked case uses a fictional company, Seabrook Tools, and invented prices solely to practice order analysis. A displayed hypothetical quote is $24.80 bid and $25.00 ask. One investor submits a market buy for 100 shares; a second submits a buy limit at $24.90; a third holds shares and describes a sell stop with a $22.00 trigger. The case provides no real security identifier, broker contract, venue rule, or actual transaction record. These values must not be presented as historical market data.",
      "The market order has no specified maximum purchase price in this case. It generally seeks execution, but its final price and quantity depend on available interest and handling. The buy limit sets a maximum price of $24.90, so the displayed $25.00 ask does not meet that boundary at the snapshot. The limit order may remain unfilled unless market conditions and priority permit execution at or below its price. The case does not establish later price movement or queue position.",
      "The sell stop uses a trigger price rather than a guaranteed sale price. Under the assumed conventional stop-market design, reaching the trigger activates a market order, which may execute at a different price. If a stop-limit were used instead, it would activate a limit instruction whose price boundary could prevent execution. The case does not specify the broker's trigger reference, session eligibility, or order duration. Those omissions are intentional; identify them rather than guessing.",
      "Before calculations, label each piece of information as a fictional quote, hypothetical order instruction, general order-type rule, or missing transaction evidence. The $24.80 bid and $25.00 ask describe only the assumed snapshot. They do not prove that either buyer obtained those prices. The later stop scenario can illustrate a trigger, but without timestamps and trigger definitions it cannot establish a real broker event. Each claim should retain its source category through the analysis.",
      "The research question is limited: what price constraints and execution uncertainties follow from the three stated instructions? It is not whether any person should choose one order type or whether Seabrook's stock will move. FINRA's educational material provides general U.S. securities definitions; it does not verify this fictional company's shares. A clear answer can compare mechanisms while expressly declining to forecast returns or prescribe a trading decision.",
      "The fictional quote has a midpoint of $24.90 by arithmetic, but that midpoint is not automatically an executable price for either buyer. The bid plus ask divided by two produces a reference value only for the stated snapshot. It does not show quote size, priority, or what price was available when an order arrived. If a learner includes the midpoint in a report, label the calculation and explain why it cannot substitute for a customer fill.",
    ],
    "Create a scenario inventory listing the three orders, their constraints, and facts that remain unknown.",
    orderSources,
    {
      examples: [{
        title: "Compare three fictional instructions",
        illustrative: true,
        steps: [
          "The market buy seeks execution but has no stated maximum price.",
          "The $24.90 buy limit cannot execute above its limit and may not fill against the $25.00 ask.",
          "The $22.00 sell stop is a trigger; under the assumed design it activates a market order.",
        ],
        conclusion: "The orders differ in price constraints and activation conditions; none guarantees a favorable outcome.",
      }],
    },
  ),
  makePage(
    caseId,
    2,
    "Analyze the market and limit buy outcomes",
    [
      "Calculate an illustrative purchase amount without implying a fill.",
      "Compare market-order uncertainty with a buy-limit boundary.",
      "Identify size and timing data needed for an actual execution claim.",
    ],
    [
      "If all 100 shares in the hypothetical market buy happened to execute at $25.00, the gross amount before costs would be $2,500. That is a conditional calculation, not a stated outcome. The market order is not capped at the displayed ask, and the quote can change before or during execution. If the order consumes multiple price levels, total consideration depends on the quantity and price of each fill. The exercise supplies no such execution report.",
      "The buy limit at $24.90 cannot execute above $24.90 under its stated price condition. At the initial snapshot, the ask is $25.00, so the displayed offer is above the maximum the buyer specified. The order could wait, expire, or receive some execution if eligible offers later meet its limit. A later quote at $24.90 or lower would still not prove the full 100 shares executed because size, priority, routing, and timing remain relevant.",
      "A fill report should identify each quantity and price. If 40 shares execute at $24.88 and 60 shares remain open, the completed gross amount for the fill is $995.20, not the total requested amount multiplied by the limit. The remaining 60 shares need a final status. This arithmetic is useful only after the quantities and prices are confirmed. Do not describe a hypothetical limit as a completed purchase or infer ownership from an order-submission screen.",
      "The comparison also depends on the investor's instruction and market conditions. A market order can trade quickly at multiple prices; a limit order constrains price but may not trade. These are general features, not a ranking. The case does not define whether the orders were accepted in regular hours, whether the quote was executable for the requested size, or what transaction costs apply. State those uncertainties beside any calculated amount.",
      "To verify an actual purchase, request the accepted order record, timestamped route or handling history, each execution report, corrections if any, and final status. To study the contemporaneous market, obtain source-defined bid, ask, and displayed size at matching timestamps. A public quote may help contextualize execution but cannot replace the customer-specific confirmation. Keep all values labeled as fictional until real source records establish otherwise.",
      "A limit-price result also depends on the order's active interval. If the order was entered after the quote snapshot or expired before the market reached its limit, that snapshot cannot establish a possible fill. If the order was active, queue conditions and available size still matter. The case supplies none of those details, so the correct conclusion is conditional. This is a useful distinction between the price rule of the order and the actual sequence of market events.",
    ],
    "Calculate the conditional gross amount for 100 shares at $25.00 and for a confirmed 40-share fill at $24.88; explain why neither follows from the initial quote alone.",
  ),
  makePage(
    caseId,
    3,
    "Compare stop-market and stop-limit scenarios",
    [
      "Model trigger activation separately from the execution price.",
      "Explain how a limit after a stop can leave quantity unfilled.",
      "Avoid treating a stop level as a guaranteed exit price.",
    ],
    [
      "Assume solely for illustration that a sell stop has a trigger of $22.00 and uses the broker's stated trigger reference. If that condition is reached, the assumed conventional stop becomes a market sell. If the market is moving quickly and available bids are $21.70, $21.50, or lower, fills may occur at those prices depending on available quantity and order handling. The trigger tells the system when to activate; it does not cap the loss or promise a sale at $22.00.",
      "Now compare a fictional stop-limit with the same $22.00 trigger and a $21.75 sell limit. After activation, the resulting sell limit may execute only at $21.75 or higher. If the market gaps to $21.50 and does not return to $21.75 while the order remains active, the order may not fill. The price boundary is preserved, but execution is uncertain. This is the central trade-off: a stop-market prioritizes execution after trigger, while stop-limit adds a constraint that can leave the position open.",
      "A scenario table should distinguish trigger observation, activation time, resulting order type, available prices, fill quantity, and remaining position. Do not jump from “price touched $22.00” to “shares sold at $22.00.” The trigger might not use the chart's displayed price, the order might not be eligible in that session, and a gap may change available prices. Each transition requires evidence if the question concerns a real account rather than a teaching scenario.",
      "Short-lived volatility can create outcomes that differ from the user's mental model. A trigger may activate during a rapid move; a market order may execute at a worse price; a stop-limit may remain unfilled; and a subsequent recovery may occur after the order event. A chart viewed later cannot show whether the customer's order was accepted, triggered, or executed. Preserve the broker's event history and the precise market data reference used for trigger evaluation.",
      "The case does not recommend using a stop or stop-limit. It teaches how their stated conditions alter possible outcomes. FINRA's page says investors should understand order risks and ask firms about handling. For a real instruction, confirm broker definitions, eligible sessions, trigger method, costs, and cancellation rules. The learner's conclusion should remain conditional and avoid implying that a stop reliably prevents loss or that a stop-limit guarantees a sale.",
      "The figures $21.70, $21.50, and $22.00 are scenario values rather than predictions. A sensitivity table could show several possible available-price paths, but it should not assign likelihoods without a supported model. The purpose is to demonstrate that a trigger and an execution price are separate events. If actual data later become available, replace the assumptions with sourced observations and retain the original hypothetical version for comparison.",
    ],
    "Draw separate event trees for a $22.00 sell stop-market and a $22.00/$21.75 sell stop-limit under a gap to $21.50.",
    orderSources,
    {
      tables: [{
        title: "Hypothetical stop-order comparison",
        headers: ["Feature", "Stop-market", "Stop-limit"],
        rows: [
          ["Trigger", "$22.00 under assumed broker rule", "$22.00 under assumed broker rule"],
          ["After trigger", "Market sell", "Sell limit at $21.75"],
          ["Possible risk", "Execution price may be below trigger", "May remain unfilled below the limit"],
        ],
      }],
    },
  ),
  makePage(
    caseId,
    4,
    "Reconstruct order status and partial execution",
    [
      "Reconcile a fictional order's filled and remaining shares.",
      "Identify how duration and cancellation affect final status.",
      "Separate requested quantity from completed quantity.",
    ],
    [
      "Extend the case with a hypothetical broker record showing a 100-share buy limit and a first fill of 40 shares at $24.88. The executed gross amount is 40 multiplied by $24.88, or $995.20 before costs. The remaining quantity is 60 shares at that moment, unless another event changed the order. This record would support only the stated partial fill if it is an authentic order-linked confirmation; it would not establish a full 100-share purchase.",
      "Suppose the order is marked day. If the remaining quantity is still active at the end of its defined session, the firm may expire it under the applicable terms. If the customer submits a cancellation request, check for both the request and its response. A fill can occur before cancellation is acknowledged. If the order is replaced with a different limit, record the new terms and determine whether the earlier order was canceled and whether priority changed.",
      "A reconciliation table begins with accepted quantity, subtracts valid fills, and accounts for the final remainder as open, canceled, expired, rejected, or otherwise resolved. Corrections and busts should be reflected according to the system record. If the values do not balance, the proper response is to request missing events, not to assume the remaining quantity disappeared. An account position may later provide context but does not alone reconstruct the earlier order lifecycle.",
      "Time fields need consistent interpretation. The customer device may display local time, while the broker, venue, and market feed record Eastern Time or UTC. Convert time zones while preserving original values and note the precision. If the market quote is rounded to a minute but the execution uses seconds, do not assert which event happened first unless the evidence supports that ordering. Accurate sequence matters when explaining partial fills or cancel requests.",
      "The final case report should identify exactly what is known: the order terms, the confirmed 40-share fill, the computed amount, and the unverified status of the other 60 shares. It should then name the records needed to close the gap, such as final order status, subsequent execution reports, or cancellation acknowledgement. This is more precise than saying the order “mostly filled” or assuming that the remaining quantity was canceled when the session ended.",
      "A final status may itself have a firm-specific meaning. “Canceled” might refer to a user request, a broker acknowledgment, or a venue response; use the status definition and event sequence to determine which. Likewise, an “expired” status should be matched to the time-in-force and applicable session. Capture any remaining quantity in the report. Precise labels prevent a partial order history from being compressed into an inaccurate statement about what the investor owns.",
    ],
    "Complete a quantity reconciliation for the 40-share fill and list records needed to classify the remaining 60 shares.",
  ),
  makePage(
    caseId,
    5,
    "Write a bounded order-case conclusion",
    [
      "Combine order mechanics, arithmetic, and evidence limitations.",
      "Avoid asserting an execution not established by the case records.",
      "Name the next evidence needed for a customer-specific answer.",
    ],
    [
      "A defensible conclusion states that the scenario supplies a fictional $24.80 bid and $25.00 ask, then distinguishes the market buy, the $24.90 buy limit, and the $22.00 sell stop. It may calculate $2,500 as the conditional gross amount for 100 shares at $25.00, but must label that as an assumption. If the separate hypothetical 40-share fill at $24.88 is used, $995.20 is the gross amount for that reported quantity before costs. These amounts represent different cases.",
      "The conclusion should explain that the market order lacks a stated maximum price, the buy limit cannot execute above $24.90, and the sell stop's trigger does not guarantee a fill at $22.00. A stop-limit could remain unfilled after activation. These are general mechanics described in FINRA's investor education and are conditioned on the exact order terms and firm procedures. The case does not establish any real market event or investment outcome.",
      "Unknowns include whether the hypothetical orders were accepted, whether quote size was sufficient, what route or handling occurred, whether the stop reference was met, the broker's trigger definition, and the final status of any remainder. The evidence needed depends on the question: order ticket and accepted terms for instructions; market and trigger data for price observations; execution confirmations for fills; and final order history for remaining quantity or expiration.",
      "Avoid claims that one order type is universally safer, superior, or appropriate. The trade-off depends on the user's objective, instrument, market conditions, broker rules, and applicable jurisdiction. A limit can constrain price but leave an order unfilled; a market order can prioritize execution without a price cap; a stop can activate an order under its trigger condition. These concepts do not constitute personal financial advice or a guarantee of results.",
      "The final paragraph should separate established case inputs, derived calculations, general order mechanics, and unknown events. Include units and assumptions, preserve the fictional status, and name the next record needed. If no order-linked evidence exists, state that a customer-specific execution is not established. This method allows a reader to learn the mechanics without confusing a hypothetical scenario with an actual trade or overstating what a quote or generic article can prove.",
      "Use neutral language in the conclusion. Describe the order constraints and evidence available rather than calling an outcome “good,” “bad,” or “best” without a benchmark. If a price comparison is requested, define the benchmark, time, size, and costs. If the evidence is insufficient, say which missing observation prevents the comparison. A bounded finding still teaches the order mechanism while avoiding an unsupported performance claim or personalized trading recommendation.",
    ],
    "Draft a 120–180 word conclusion with two stated case inputs, one calculation, one general mechanic, two unknowns, and a next evidence request.",
  ),
];

const caseQuestions: Omit<LessonQuestion, "id">[] = [
  {
    type: "multiple-choice",
    prompt: "What is the initial hypothetical spread in the Seabrook quote?",
    options: ["$0.20", "$0.10", "$0.80", "$24.80"],
    answer: "$0.20",
    explanation: "$25.00 ask minus $24.80 bid equals a $0.20 spread.",
  },
  {
    type: "multiple-choice",
    prompt: "Can the $24.90 buy limit execute against the initial $25.00 ask at that price?",
    options: [
      "No, because the ask is above the buy limit",
      "Yes, because every limit order executes immediately",
      "Yes, because the bid is $24.80",
      "No, because it is a sell order",
    ],
    answer: "No, because the ask is above the buy limit",
    explanation: "A buy limit cannot execute above its maximum price; this snapshot does not meet the limit.",
  },
  {
    type: "multiple-choice",
    prompt: "What is the conditional gross amount for 100 shares at $25.00?",
    options: ["$2,500", "$250", "$25,000", "$995.20"],
    answer: "$2,500",
    explanation: "100 multiplied by $25.00 equals $2,500 before costs, conditional on that fill.",
  },
  {
    type: "multiple-choice",
    prompt: "What is the gross amount for a confirmed 40-share fill at $24.88?",
    options: ["$995.20", "$2,488", "$40", "$994.00"],
    answer: "$995.20",
    explanation: "40 multiplied by $24.88 equals $995.20 before costs.",
  },
  {
    type: "multiple-choice",
    prompt: "What does the $22.00 sell-stop level represent in the assumed case?",
    options: [
      "A trigger that activates an order, not a guaranteed sale price",
      "A guaranteed execution price",
      "The bond's par value",
      "A price limit for every order",
    ],
    answer: "A trigger that activates an order, not a guaranteed sale price",
    explanation: "A stop trigger can activate a market order whose execution price may differ.",
  },
  {
    type: "multiple-choice",
    prompt: "What is a possible result of a stop-limit after a gap below its sell limit?",
    options: [
      "It can remain unfilled",
      "It must execute at the stop price",
      "It converts to a guaranteed market sale",
      "It changes into a dividend",
    ],
    answer: "It can remain unfilled",
    explanation: "The limit boundary can prevent execution after activation.",
  },
  {
    type: "multiple-choice",
    prompt: "What can the initial bid and ask establish?",
    options: [
      "A hypothetical quote snapshot, not a later customer fill",
      "That the 100-share order executed",
      "The final status of a day order",
      "That the stop triggered",
    ],
    answer: "A hypothetical quote snapshot, not a later customer fill",
    explanation: "The case's quote is an assumed observation and contains no customer-specific execution record.",
  },
  {
    type: "multiple-choice",
    prompt: "After a 40-share fill of a 100-share order, what quantity remains to be resolved?",
    options: ["60 shares", "40 shares", "100 shares", "140 shares"],
    answer: "60 shares",
    explanation: "100 requested minus 40 executed leaves 60 shares with a status still to verify.",
  },
  {
    type: "multiple-choice",
    prompt: "Which evidence best confirms the customer's 40-share fill?",
    options: ["An order-linked execution confirmation", "The initial market quote", "A general order-types article", "The issuer's annual report"],
    answer: "An order-linked execution confirmation",
    explanation: "A customer-specific execution record supports the reported fill.",
  },
  {
    type: "multiple-choice",
    prompt: "What is the best description of this worked scenario?",
    options: [
      "A fictional teaching case that illustrates order mechanics",
      "A verified historical trade",
      "A recommendation to use a stop order",
      "Proof that a broker followed a particular route",
    ],
    answer: "A fictional teaching case that illustrates order mechanics",
    explanation: "All prices and events are explicitly hypothetical and do not establish real trading activity.",
  },
];

export const authoredMarketOrderTypeLessons: AuthoredMarketLesson[] = [
  {
    courseId,
    lessonId: orderId,
    language: "en",
    pages: orderPages as AuthoredMarketLesson["pages"],
    questions: makeQuestions(orderId, orderQuestions),
  },
  {
    courseId,
    lessonId: mechanicsId,
    language: "en",
    pages: mechanicsPages as AuthoredMarketLesson["pages"],
    questions: makeQuestions(mechanicsId, mechanicsQuestions),
  },
  {
    courseId,
    lessonId: caseId,
    language: "en",
    pages: casePages as AuthoredMarketLesson["pages"],
    questions: makeQuestions(caseId, caseQuestions),
  },
];
