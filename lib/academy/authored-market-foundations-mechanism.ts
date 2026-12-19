import type { LessonPage, LessonQuestion } from "./lessons.ts";
import { marketFoundationsReferences as references } from "./authored-market-foundations.ts";

type AuthoredMarketLesson = {
  courseId: string;
  lessonId: string;
  language: "en";
  pages: [LessonPage, LessonPage, LessonPage, LessonPage, LessonPage];
  questions: LessonQuestion[];
};

const lessonId = "market-foundations-and-structure-chapter-1-lesson-2";

const pages: LessonPage[] = [
  {
    id: `${lessonId}-authored-page-1-en`,
    title: "Trace the stages between market interest and settlement",
    editorialStatus: "research_completed",
    learningObjectives: [
      "Distinguish a trading interest, order, execution, and settlement.",
      "Describe a simplified path from order submission to a recorded trade.",
      "Identify which stages and records are not visible in a price quote.",
    ],
    paragraphs: [
      "A market mechanism is the set of procedures through which interest in buying or selling becomes, in some cases, a transaction. A participant may first express interest through a quote, submit an order with instructions, or negotiate directly with another party. The venue or intermediary applies its rules to receive, route, prioritize, or match the instruction. A match can create an execution record, but execution and final settlement are different events. This sequence gives a useful map for analysis without assuming that every market uses identical systems.",
      "An order specifies something the customer wants a broker or venue to do, such as buy or sell a stated quantity subject to price and time conditions. An order can be accepted, rejected, routed, partially filled, canceled, or left open, depending on the instructions and applicable rules. A submitted instruction is not proof that the requested transaction occurred. FINRA's U.S. securities education explains that different order types trade off execution certainty and price constraints, and that actual execution prices can differ from displayed quotes, especially in volatile conditions.",
      "An execution is a completed agreement for a quantity at a price and time under the venue's or market's rules. A partial execution means only part of the requested quantity traded; the remainder may have a separate status. Trade reporting and account displays may appear after the event, and records can be corrected or updated under applicable processes. Learners should distinguish an order confirmation from an execution confirmation and check what the relevant broker or market record actually says. A screenshot of an order ticket alone cannot establish that the order was filled.",
      "Settlement is the process through which the agreed transfer of securities, cash, or other contractual obligations is completed according to the market's rules. It may occur after the execution date and can involve clearing organizations, custodians, payment systems, or counterparties. The exact cycle, responsibilities, and remedies vary across instruments and jurisdictions. This introductory lesson does not prescribe a universal settlement timeline. Later course chapters examine clearing and settlement directly; for now, treat settlement status as a separate field that requires an authoritative transaction record.",
      "When reconstructing a transaction, write down the stages separately: interest or quote, order submission, routing or matching if known, execution, and settlement. Mark each item as observed, reported, inferred, or unknown. Do not claim that a person owns an instrument merely because an order was entered, or that cash moved because a trade confirmation appeared. FINRA's materials address U.S. securities conventions; an exchange-traded derivative, foreign-exchange contract, private placement, or digital asset can use different legal and technical procedures. The instrument and jurisdiction determine which documentation is relevant.",
    ],
    definitions: [
      { term: "Order", explanation: "An instruction to buy, sell, or otherwise transact under specified quantity, price, time, and other conditions." },
      { term: "Execution", explanation: "A completed trade agreement for a stated quantity at a price and time under applicable market rules." },
      { term: "Settlement", explanation: "Completion of the cash, security, or other obligations created by an execution, under the relevant rules and schedule." },
    ],
    exercise: "Choose a fictional order and create five status fields: quote or interest, order submitted, execution, settlement, and unknown details. Mark what evidence would support each status.",
    references: [references.orderTypes, references.stocks, references.bonds],
  },
  {
    id: `${lessonId}-authored-page-2-en`,
    title: "Read a quote without treating it as a guaranteed trade",
    editorialStatus: "research_completed",
    learningObjectives: [
      "Define bid, ask, quoted spread, and last-traded price.",
      "Calculate a simple spread and midpoint from hypothetical quotes.",
      "Explain why a midpoint or last price may not be executable for a new order.",
    ],
    paragraphs: [
      "A bid is a displayed price at which a buyer is willing to purchase under specified conditions; an ask, sometimes called an offer, is a displayed price at which a seller is willing to sell. In a simple two-sided quote, the ask is usually above the bid. The difference is the quoted spread. These terms describe market information at a particular time and may be subject to size, venue, or display conditions. They do not mean every buyer can sell at the bid or every seller can buy at the ask.",
      "Suppose a fictional security displays a bid of $9.90 and an ask of $10.10. The quoted spread is $0.20 per share. The arithmetic midpoint is $10.00. The midpoint is a calculation between two displayed values, not necessarily a price at which a transaction can be submitted or executed. A marketable buy order might interact with available sell interest near the ask, while a sell order might interact with available buy interest near the bid, but the eventual execution depends on the order, market conditions, and venue rules.",
      "The last-traded price is the price at which the most recent reported transaction occurred, under the stated instrument and market context. It may be older than the current quote or may represent a small quantity. It does not show the current depth available for a new order. A quote may also be delayed, consolidated from several sources, or subject to market-data terms. FINRA warns investors that the quoted price at order time may not exactly match the price paid, particularly in volatile markets. Record the timestamp and source before comparing values.",
      "Size matters. A displayed bid for a small quantity does not prove that the same price is available for a much larger sale. Market depth, hidden or reserve interest, routing, and changes before arrival can affect the outcome; what is visible depends on the market-data feed and market model. Do not interpret one price level as a complete picture of supply and demand. A learner should ask whether the quote is current, which venue or feed it represents, what quantity is shown, and whether it is firm or indicative under the relevant rules.",
      "Quote comparisons also require consistent units and conditions. Check whether prices are per share, per bond's par value, per contract point, or another convention. Bond prices may be quoted as a percentage of face value and can have accrued-interest conventions; derivatives may use multipliers. Comparing the number “10” across two instruments without unit and contract context can be meaningless. This lesson uses ordinary share-price arithmetic only as an illustration. Use official instrument specifications and current market documentation before making a real calculation, and do not treat an arithmetic midpoint as fair value.",
    ],
    formulas: [{
      expression: "Quoted spread = ask − bid; simple midpoint = (ask + bid) ÷ 2",
      explanation: "These calculations summarize a hypothetical two-sided quote; neither the spread nor midpoint guarantees an execution price.",
      variables: [
        { symbol: "ask", meaning: "Displayed offer price under the stated quote conditions." },
        { symbol: "bid", meaning: "Displayed buy price under the stated quote conditions." },
      ],
      workedCalculation: "With a $9.90 bid and $10.10 ask, spread = $0.20 and midpoint = $10.00.",
    }],
    exercise: "For a fictional bid of $24.80 and ask of $25.20, calculate the spread and midpoint. List three facts the quote alone does not establish.",
    references: [references.orderTypes, references.stocks, references.bonds],
  },
  {
    id: `${lessonId}-authored-page-3-en`,
    title: "Compare market and limit order trade-offs",
    editorialStatus: "research_completed",
    learningObjectives: [
      "Explain the basic execution and price characteristics of market and limit orders.",
      "Predict whether a hypothetical limit order is marketable against a stated quote.",
      "Avoid describing an order instruction as a guaranteed fill or loss limit.",
    ],
    paragraphs: [
      "A market order generally prioritizes execution over price control. FINRA explains that it typically executes at or near available bid or ask prices during normal U.S. stock-market hours, but the investor may receive a different price from the one last seen or quoted. The price can move while an order is routed or in a fast market, and a large order may interact with multiple price levels. “Market” therefore describes an instruction type, not a promise of an exact price, complete quantity, or favorable result.",
      "A limit order sets a maximum purchase price or a minimum sale price. A buy limit at $10.00 can execute only at $10.00 or lower; a sell limit at $10.00 can execute only at $10.00 or higher, subject to execution priority and other rules. This gives a price boundary if an execution occurs, but it does not ensure that an order will execute. If the market never reaches the limit while the order remains active, the instruction may expire or stay unfilled. Price control and execution certainty are distinct objectives.",
      "Use a simple fictional quote to test the distinction: bid $9.90, ask $10.10. A buy limit at $10.00 is below the displayed ask, so it is not immediately marketable against that displayed sell quote; it may wait for a seller at $10.00 or less, depending on order handling and changing interest. A buy limit at $10.10 is at the displayed ask, but still does not guarantee a fill because the displayed quantity may be limited, another order may have priority, or the quote may change before the order reaches the venue.",
      "A sell limit behaves symmetrically in price terms: a sell limit at $10.00 is above the displayed bid of $9.90 and is not immediately executable against that bid under the simplified example. A sell limit at $9.90 may interact with the displayed bid, but actual execution depends on available quantity, priority, routing, and whether the quote remains available. A stop order adds another condition: when its trigger is reached, it may become a market order, while a stop-limit may activate a limit order that can remain unfilled. The details depend on brokerage and market rules.",
      "Order type selection is not a forecast and does not determine whether an investment is appropriate. FINRA advises investors to understand brokerage procedures and the risks of order types, particularly in volatile conditions. This lesson does not recommend market or limit orders. Before evaluating a real transaction, read the current order ticket, time-in-force instruction, broker disclosures, and applicable market documentation. Also distinguish the order's intended boundary from realized cost after fees, price movement, partial fills, and settlement. An order can be executed as instructed and still produce a disappointing economic outcome.",
    ],
    tables: [{
      title: "Simplified order comparison",
      headers: ["Instruction", "Primary constraint", "Important limitation"],
      rows: [
        ["Market order", "Prioritizes execution against available interest", "Execution price can differ from the last quote; quantity may fill in parts"],
        ["Buy limit", "Maximum purchase price", "May remain unfilled if sellers are not available at or below the limit"],
        ["Sell limit", "Minimum sale price", "May remain unfilled if buyers are not available at or above the limit"],
      ],
    }],
    exercise: "With a fictional $9.90 bid and $10.10 ask, explain what a buy limit at $10.00 constrains and why it may remain unfilled. Do not claim the order will execute.",
    references: [references.orderTypes],
  },
  {
    id: `${lessonId}-authored-page-4-en`,
    title: "Track the variables needed to interpret an execution",
    editorialStatus: "research_completed",
    learningObjectives: [
      "Identify key fields that make a market observation reproducible.",
      "Separate observable transaction evidence from assumptions about execution quality.",
      "Explain how size, time, venue, and instrument terms can change interpretation.",
    ],
    paragraphs: [
      "A market observation needs more than a price. At minimum, record the instrument identifier and class, side of the transaction, quantity, currency, timestamp and time zone, price units, source or venue, and the status of the information. If describing an order, include its order type, limit or trigger price if any, time-in-force, and whether it was accepted, routed, partially filled, canceled, or executed. A later analysis also needs relevant charges and settlement status. Without these fields, two records that display the same number may describe materially different events.",
      "Time and market session can alter what a quote means. FINRA's stock-order guidance notes that prices can change between the time an order is placed and execution, and that extended-hours trading may behave differently from normal market hours. A quote displayed outside a regular session may be based on different participation and liquidity conditions. Always record the observed time and session rather than treating an old or delayed quote as current. When the source does not identify whether data are real-time, delayed, or indicative, label that uncertainty.",
      "Quantity and order size affect execution. A small order can potentially trade at a displayed level while a larger order consumes that available interest and reaches other prices. A partial fill creates a record for the executed quantity and a separate status for the remainder. Fees, commissions, spread, taxes, and financing or custody charges can affect the economic result even when the quoted price is correct. Some costs are explicit; others appear in the difference between expected and realized execution. Do not infer low total cost from a narrow displayed spread alone.",
      "Venue and instrument terms also matter. The same issuer may have multiple share classes, while a bond's maturity, coupon, seniority, and denomination affect comparison. A quote for one security is not a quote for another, even if the issuer name is similar. A corporate bond may trade over the counter rather than on a central exchange, and a data source may report transactions after they occur. Confirm the exact security identifier, relevant market, and record type. FINRA's investor resources are U.S.-focused; the same data fields may be named or governed differently elsewhere.",
      "The correct conclusion should be proportional to the evidence. A reported fill can establish that a stated quantity traded at a reported price and time, subject to the record's reliability and any correction process. It cannot alone establish that the execution was optimal, fair for every participant, or representative of future liquidity. A quote can help describe displayed interest but cannot prove available depth at every venue. A market analysis becomes reproducible when another reader can trace the source, conditions, and calculation and can distinguish each observed fact from each inference.",
    ],
    tables: [{
      title: "Market-observation record",
      headers: ["Field", "Why it matters"],
      rows: [
        ["Instrument and identifier", "Prevents comparing different claims or share classes"],
        ["Time, time zone, and session", "Shows when the quote or transaction applied"],
        ["Price, currency, units, and quantity", "Makes the arithmetic and scale interpretable"],
        ["Venue or source and record status", "Separates a quote, order, execution, and settlement record"],
        ["Order instructions and costs", "Explains constraints and economic results beyond headline price"],
      ],
    }],
    exercise: "Create a market-observation template with at least six fields. Explain how missing timestamp, quantity, or record status could change your interpretation.",
    references: [references.stocks, references.orderTypes, references.bonds],
  },
  {
    id: `${lessonId}-authored-page-5-en`,
    title: "Build a reproducible mechanism-and-evidence note",
    editorialStatus: "research_completed",
    learningObjectives: [
      "Apply the transaction-stage model to a fictional order.",
      "Separate observed facts, calculated values, inferences, and unknowns.",
      "State the limits of evidence about execution quality and future prices.",
    ],
    paragraphs: [
      "A concise market note can answer four questions: what instrument is involved; what transaction stage is being described; what evidence supports the stated price or status; and what remains unknown? Start with a specific claim such as “a buy order was submitted” or “a trade executed.” Avoid collapsing several stages into the word “bought.” The order ticket, broker status, execution confirmation, transaction report, and settlement record serve different purposes. An evidence note is strongest when it identifies which source supports each claim and when that source was checked.",
      "Consider a fictional security with a displayed bid of $9.90 and ask of $10.10. An investor submits a buy limit at $10.00 for 100 shares. The price condition constrains the buy price to $10.00 or lower, but the order may not execute immediately against the displayed ask. If a later report shows 40 shares filled at $9.98, the execution evidence supports that quantity and price, assuming the report is accurate and current. It does not establish that the remaining 60 shares filled, that the entire order settled, or that $9.98 was the best available price across every venue.",
      "A separate calculation can help but must not outrun the data. The midpoint of the initial quote is ($9.90 + $10.10) ÷ 2 = $10.00, and the quoted spread is $0.20. The reported $9.98 fill is $0.02 below that initial midpoint, but the comparison is meaningful only if the quote and execution are close enough in time and refer to the same instrument, units, and market conditions. Without aligned timestamps and venue information, this comparison may be misleading. A result that looks numerically precise can still rest on mismatched records.",
      "Mark the note's content by evidence type: observed quote, instruction submitted, reported partial execution, calculated spread or midpoint, inference about price movement, and unknown settlement or remaining order status. Do not characterize a price difference as proof of fraud or poor execution without adequate data and a valid comparison method. Conversely, do not claim that an execution was optimal because it fell within a quoted range. Evaluation of execution quality involves relevant market data, order instructions, venue, size, timing, and applicable regulatory standards.",
      "The final reflection should state the jurisdiction and instrument scope and identify one document needed to resolve each unknown. For a U.S. stock example, FINRA's resources explain basic order distinctions and investor risks; they do not establish another broker's exact handling or legal duties in another country. For a bond or other instrument, obtain the appropriate contract and market data. A good note reports what happened under the available evidence, not what the learner hopes happened or predicts will happen next.",
    ],
    examples: [{
      title: "Illustrative partial-fill analysis",
      illustrative: true,
      steps: [
        "Record the initial fictional quote: $9.90 bid and $10.10 ask.",
        "Calculate the $0.20 spread and $10.00 midpoint.",
        "Record the buy limit: 100 shares at no more than $10.00.",
        "If a reliable execution record shows 40 shares at $9.98, report only those 40 shares as filled.",
        "Verify the remaining order status and settlement separately; do not infer them from the partial fill.",
      ],
      conclusion: "The arithmetic summarizes the stated records; it does not establish best execution, complete fulfillment, or future price.",
    }],
    exercise: "Write a five-sentence note for the fictional 40-share partial fill. Include one observed fact, one calculation, one inference labeled as such, two unknowns, and the evidence needed to resolve them.",
    references: [references.orderTypes, references.stocks, references.bonds],
  },
];

const questionDrafts: Omit<LessonQuestion, "id">[] = [
  {
    type: "multiple-choice",
    prompt: "Which sequence best distinguishes the main stages of a securities transaction?",
    options: [
      "Quote or interest, order, execution, settlement",
      "Settlement, quote, order, possible execution",
      "Price, profit, guarantee, order",
      "Venue, prediction, ownership, recommendation",
    ],
    answer: "Quote or interest, order, execution, settlement",
    explanation: "Interest and orders precede a possible execution; settlement completes obligations created by the trade under relevant rules.",
  },
  {
    type: "true-false",
    prompt: "Submitting an order proves that the requested quantity executed.",
    answer: false,
    explanation: "An order may remain open, be rejected or canceled, or execute only partially; execution needs its own record.",
  },
  {
    type: "multiple-choice",
    prompt: "A fictional quote shows a $9.90 bid and a $10.10 ask. What is the quoted spread?",
    options: ["$0.10", "$0.20", "$10.00", "$20.00"],
    answer: "$0.20",
    explanation: "The spread is ask minus bid: $10.10 − $9.90 = $0.20.",
  },
  {
    type: "number",
    prompt: "For a $9.90 bid and $10.10 ask, what is the simple arithmetic midpoint?",
    answer: 10,
    explanation: "($9.90 + $10.10) ÷ 2 = $10.00; this calculated midpoint is not a guaranteed execution price.",
  },
  {
    type: "multiple-choice",
    prompt: "What is the key limitation of a buy limit order?",
    options: [
      "It can execute only at or below its limit, but may remain unfilled",
      "It always executes immediately at the displayed ask",
      "It guarantees the security's value will not fall",
      "It automatically settles before execution",
    ],
    answer: "It can execute only at or below its limit, but may remain unfilled",
    explanation: "A buy limit constrains the price if it executes; it does not guarantee that a seller or fill will be available.",
  },
  {
    type: "multiple-choice",
    prompt: "Which set of fields best supports a reproducible market observation?",
    options: [
      "Instrument, timestamp, currency and units, quantity, source, and transaction status",
      "Issuer name and an untimestamped price",
      "The investor's target price and expected profit",
      "A screenshot with no instrument identifier",
    ],
    answer: "Instrument, timestamp, currency and units, quantity, source, and transaction status",
    explanation: "These fields identify what was observed, when, at what scale, and whether it was a quote, order, execution, or settlement record.",
  },
  {
    type: "true-false",
    prompt: "A midpoint calculated from a bid and ask is necessarily a price at which a new order can execute.",
    answer: false,
    explanation: "The midpoint is arithmetic between displayed values; available interest and market rules determine whether an order can execute.",
  },
  {
    type: "multiple-choice",
    prompt: "What does a reliable record of a 40-share partial fill establish most directly?",
    options: [
      "That all 100 shares in the original order settled",
      "That 40 shares were reported as executed under the record's stated conditions",
      "That the execution was best across every venue",
      "That the remaining 60 shares will execute later",
    ],
    answer: "That 40 shares were reported as executed under the record's stated conditions",
    explanation: "A partial-fill record supports the executed quantity and stated conditions; it does not prove the remainder's status or comparative execution quality.",
  },
  {
    type: "short-answer",
    prompt: "Name one reason a quote alone may not represent the price available for a larger order.",
    answer: "The displayed quantity may be smaller than the order, so additional shares may trade at other prices.",
    explanation: "Order size can consume displayed interest and interact with other price levels; the quote alone does not establish depth for a larger order.",
  },
  {
    type: "short-answer",
    prompt: "What is the difference between execution and settlement?",
    answer: "Execution is the trade agreement; settlement completes the resulting cash or asset obligations.",
    explanation: "They are separate stages, and the settlement schedule and process depend on the instrument and applicable rules.",
  },
];

const questions: LessonQuestion[] = questionDrafts.map((question, index) => ({
  ...question,
  id: `${lessonId}-authored-en-q${index + 1}`,
}));

export const authoredMarketFoundationsMechanismLesson: AuthoredMarketLesson = {
  courseId: "trading-market-foundations",
  lessonId,
  language: "en",
  pages: pages as AuthoredMarketLesson["pages"],
  questions,
};
