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

const venueLessonId = "market-foundations-and-structure-chapter-3-lesson-1";
const venuePages: LessonPage[] = [
  makePage(
    venueLessonId,
    1,
    "Define a trading venue and distinguish it from access",
    [
      "Distinguish a trading venue from an intermediary and a user interface.",
      "Identify the venue's role in the interaction of trading interest.",
      "State the instrument and jurisdiction before applying a venue definition.",
    ],
    [
      "A trading venue is a system or facility where eligible orders or other trading interests can interact under stated rules. That definition describes a market function; it does not mean every trade occurs in a physical room or that every screen showing a price is itself a venue. A broker's application may collect a customer's instruction, an intermediary may route or handle that instruction, and a distinct market system may provide the place where eligible interest interacts. These layers can be owned by different organizations or integrated within a service, so identify the actual function before naming the institution.",
      "The term “exchange” often refers to a regulated marketplace with formal rules and listing or trading functions, but the exact legal meaning depends on jurisdiction and product. The NYSE's public trading pages distinguish multiple markets for equities, options, and bonds and provide separate trading resources for those systems. This is a concrete U.S. example of why “the exchange” may not identify one identical mechanism for every instrument. A user should check the specific market's current rules, eligible securities, trading sessions, and data disclosures instead of treating all venues as interchangeable.",
      "A broker is not automatically a venue simply because it accepts a customer's order, and a venue is not automatically the customer's counterparty. A broker may act as agent, a dealer may trade for its own account, and a venue can provide a system where orders interact. FINRA's description of broker-dealer firms shows that firms can perform customer-facing or principal roles. The transaction record and disclosures are needed to determine which capacity applied in a particular trade. A brand name, app screen, or quote panel is not enough to establish the route or counterparty.",
      "Venue definitions also need scope. Exchange-listed stocks, over-the-counter securities, bonds, options, futures, and digital assets can use different structures, data, protections, and oversight. A U.S. securities example cannot establish requirements for an overseas exchange or a non-security product. Write the asset class, jurisdiction, market operator, and date at the top of an analysis. If the instrument or location is missing, say so and avoid applying a familiar exchange rule by analogy. This lesson introduces analytical categories, not a legal classification for a specific product.",
      "A practical vocabulary separates five things: the customer interface that displays or collects information; the broker or dealer that handles the order; the venue or trading system where interests may interact; the execution report that records a fill; and the post-trade institutions that complete or record obligations. One organization might perform multiple roles, but each role must be established separately. This map helps answer whether an order was received, where it could interact, what result was reported, and which records remain necessary. It also prevents the common mistake of treating a single button press as the entire market process.",
    ],
    "Draw a five-layer diagram from customer interface to final position record. Mark which layer is known and which needs transaction-specific evidence.",
    venueSources,
    {
      definitions: [
        { term: "Trading venue", explanation: "A system or facility where eligible orders or trading interests can interact under applicable rules." },
        { term: "Access intermediary", explanation: "A firm or service that receives, routes, or otherwise handles a customer's market instruction." },
        { term: "Market operator", explanation: "An organization responsible for operating a venue or market system under its rules." },
      ],
    },
  ),
  makePage(
    venueLessonId,
    2,
    "Compare exchange, dealer, and alternative-system models",
    [
      "Describe broad exchange, dealer, and alternative-system concepts.",
      "Avoid assuming that each model provides the same transparency or execution.",
      "Use official market descriptions to verify a specific system.",
    ],
    [
      "A simplified exchange model provides a rules-based system for eligible trading interest to interact, potentially through continuous order matching, scheduled auctions, or a combination. A dealer-oriented model can involve firms that quote prices and trade for their own accounts, subject to the applicable rules and market arrangements. Alternative trading systems and other execution systems may organize interaction differently from a registered exchange. The category name alone does not establish order priority, transparency, access, fees, or customer protection; those characteristics must be checked in the specific system's current documentation.",
      "NYSE's public pages list multiple equity, options, and bond markets, trading technology, data products, auctions, and market-status resources. Those materials demonstrate that even one operator can maintain several distinct platforms and instruments. They should not be read as a complete description of every exchange or as a comparative ranking. A learner should first identify the specific symbol, market, and service, then consult that market's rulebook and operating information. A venue's product page may describe its design but does not independently prove how a specific customer order was handled.",
      "A dealer network can support transactions without requiring every participant to submit orders to one central order book. Dealers may communicate quotations and transact as principal, while customers may access them through intermediaries. FINRA describes broker-dealer capacities and operates trade-reporting facilities for securities markets, but a reporting record is not a full view of every order or quote. This distinction matters because a reported transaction price, a dealer quote, and an executable offer for a particular customer quantity can be different kinds of evidence.",
      "Alternative systems can differ in who may access them, how interest is displayed, how matching occurs, and what information is disseminated. Do not equate “alternative” with unregulated, secret, faster, fairer, or cheaper. Those are claims requiring definitions and evidence. If a legal or disclosure question concerns an ATS or another system, consult the current rules and official filings for that system and jurisdiction; the general label cannot answer it. The course uses these categories to teach comparison, not to classify a named system without source material.",
      "A useful comparison table records operator, instrument eligibility, access method, order types, matching or quotation process, trading hours, data availability, fees, oversight, and post-trade arrangements. If a cell is unknown, leave it blank with a source request rather than filling it with assumptions from another venue. This structured comparison makes unlike systems easier to analyze while preserving important differences. It also encourages the learner to compare the actual market rules rather than comparing slogans such as “exchange” or “off-exchange” without context.",
    ],
    "Create a comparison matrix for a rules-based exchange, a dealer market, and an alternative trading system. Leave unsupported attributes marked unknown.",
    venueSources,
  ),
  makePage(
    venueLessonId,
    3,
    "Understand continuous trading and order interaction",
    [
      "Explain a continuous-trading model at an introductory level.",
      "Distinguish a displayed quote from available liquidity for a full order.",
      "Identify data needed to analyze an execution on a venue.",
    ],
    [
      "In a simplified continuous market, eligible buy and sell interest can interact as it arrives, subject to the venue's rules and available orders or quotations. A buyer may state a maximum price through a buy limit; a seller may state a minimum through a sell limit. If compatible interest is available, all or part of an order may execute. If not, the order may remain open, be modified, be canceled, expire, or be routed or handled in another permitted way. The exact sequence depends on the system and order instructions, so a generic diagram should not be treated as a venue rulebook.",
      "A visible bid and ask describe stated market interest under particular conditions, not an unconditional promise that any customer can trade the full size at those prices. Interest can change before an order arrives, and the available quantity may be smaller than the customer's instruction. FINRA's order-types guidance warns that quoted prices may differ from actual execution prices as markets move and orders take time to execute. The analyst should record source, time, size, side, and instrument identifier before drawing a conclusion from a displayed quote.",
      "The idea of priority also requires care. A market can apply price priority, time priority, pro-rata allocation, auction rules, or other methods, and different systems can combine rules. Do not assume the first order submitted always executes first or that the best displayed price is the only factor in a fill. Consult the current venue rulebook and order-type specification for the relevant security. If those details are unavailable, describe only what the record shows and state that priority cannot be determined from the available data.",
      "Consider a hypothetical buy limit for 100 shares at $10.00. If only 40 compatible shares are available under the applicable rules, the order could receive a 40-share fill while the remaining quantity retains a separate status. The displayed price alone does not establish that 100 shares were available, nor that the remaining 60 shares were canceled. To reconstruct the event, examine the order's event history, execution reports, venue data where available, and final status. This illustrative example teaches how quantity and order lifecycle interact; it is not a claim about a named venue's behavior.",
      "Continuous trading can create many observations over a short period, but more messages do not automatically mean more meaningful information for every user. Data may be delayed, filtered, consolidated, or subject to fees and access terms. A last-trade value is a historical execution, not a guaranteed current price. For an execution review, align the order and market data by time, side, size, venue, conditions, and relevant costs. Do not compare a customer fill with a stale midpoint and call the difference proof of improper handling.",
    ],
    "For the 100-share hypothetical, list the records needed to determine the filled quantity, the unfilled quantity's status, and the price available at order arrival.",
    venueSources,
    {
      examples: [{
        title: "Partial interaction in a continuous model",
        illustrative: true,
        steps: [
          "A hypothetical buy limit requests 100 shares at no more than $10.00.",
          "Assume only 40 compatible shares interact with it at that price.",
          "The reported fill may be 40 shares; the remaining 60 need a separate status record.",
        ],
        conclusion: "The scenario illustrates quantity limits and does not specify any real venue's exact priority rules.",
      }],
    },
  ),
  makePage(
    venueLessonId,
    4,
    "Identify dealer and negotiated trading features",
    [
      "Describe how dealer quotations can differ from a central order book.",
      "Keep a quote, trade report, and executable customer price distinct.",
      "Recognize the limits of public transaction data.",
    ],
    [
      "In a dealer-oriented arrangement, a firm may quote a price at which it is willing to buy or sell and may transact for its own account. A customer often reaches the dealer through an intermediary. This differs conceptually from a single central order book showing multiple participants' orders, although real markets may combine dealer activity with electronic systems and reporting facilities. Do not assume every dealer quote is firm for every size or customer, and do not infer a full market price from one dealer's indication without checking its conditions.",
      "A negotiated transaction can involve discussion of price, amount, settlement, and other terms before the parties agree. This can be relevant in markets where instruments trade less frequently or where large size matters. Yet a negotiated price is not automatically private in the legal sense, free from reporting obligations, or representative of what another customer could receive. The applicable framework determines what must be reported and when. A learner should identify whether the number is an indication, quote, executed trade, or reported transaction, and label its source accordingly.",
      "FINRA describes its operation of trade-reporting facilities as part of its market-transparency work. A trade-reporting facility can provide transaction information under specified rules, but a report of completed trades does not necessarily reveal every unexecuted order, all dealer inventory, or the full negotiation. Data may be delayed, incomplete for a particular question, or subject to defined scope. Do not equate transaction transparency with complete visibility into every market participant's intentions or every price available at a moment.",
      "When analyzing a dealer transaction, collect the security identifier, side, quantity, price, timestamp, dealer capacity, quote conditions, customer order instructions, fees, and any reporting status. If the customer asks whether a dealer acted as principal, look for the confirmation and disclosure that record capacity. If the question is whether the quote was available for the full order, ask for the quote size and validity conditions. General descriptions explain the model but cannot prove those transaction-specific facts.",
      "No model is automatically superior in every context. A dealer may provide a counterparty when other interest is limited, while a central order book may display a range of orders when participants choose to expose them. An auction can aggregate interest at a set time. Each design can involve trade-offs in immediacy, price discovery, transparency, fragmentation, and execution certainty. A fair comparison defines the outcome being measured and uses current, aligned data rather than relying on a slogan or one unusual trade.",
    ],
    "Classify each of three hypothetical prices as an indication, quote, or reported execution and state what additional evidence each requires.",
    [references.finraAbout, references.registeredProfessionals, references.orderTypes],
  ),
  makePage(
    venueLessonId,
    5,
    "Compare venues with a reproducible framework",
    [
      "Build a venue comparison from observable and documented attributes.",
      "Separate market design from an individual execution outcome.",
      "Write a bounded conclusion when venue information is incomplete.",
    ],
    [
      "A defensible venue comparison begins with the same instrument, date range, order size, customer conditions, and outcome measure. Possible measures include quoted spread, displayed depth, execution price, fill rate, fees, or time to execution, but each requires appropriate data and a clear definition. Comparing one venue's closing auction with another venue's midday continuous quote would confound time and process. Comparing small orders with large orders can also mislead because available interest and price impact may differ. Define the question before gathering statistics.",
      "NYSE public trading pages illustrate the importance of checking market-specific attributes: the operator lists several equity, options, and bond markets, along with trading sessions, auctions, fees, data resources, and market-status information. These official pages are useful for understanding NYSE's published offerings and calendars. They do not prove that a particular customer's order was routed there or that another venue uses the same rules. For a live analysis, verify the current version and the specific market or symbol involved.",
      "A reproducible comparison should retain source URLs, access dates, data timestamps, inclusion criteria, exclusions, units, and calculation methods. If a venue publishes an auction schedule but not the order-level data needed to test an execution, state that limit. If one dataset includes only completed trades, it cannot alone show unexecuted interest. If a quoted price lacks size or timestamp, it cannot support a precise claim about the order's available execution. Transparency is a property of the specific data and question, not a simple yes-or-no label.",
      "Keep market design conclusions separate from individual customer outcomes. A venue can have a clear published auction process while a particular order receives an unexpected partial fill. A broker may access several destinations, and its route can affect the customer's execution independently of venue design. Conversely, an individual fill does not establish that the overall venue model is defective. Analyze the venue rules, intermediary handling, market conditions, and transaction record as distinct layers before synthesizing them.",
      "A final note might say: “The official NYSE materials document scheduled auctions and multiple market platforms. The fictional order record does not identify a destination, so it cannot establish that the order participated in an NYSE auction. To compare execution outcomes, we need destination and timestamp data, the order's size and conditions, and a matching market benchmark.” This type of conclusion is specific about what the source says and equally clear about what it cannot prove. It avoids turning a market-design overview into a recommendation or legal judgment.",
    ],
    "Write a short venue comparison plan listing the market, instrument, order conditions, data sources, measures, and at least two limitations.",
    venueSources,
  ),
];

const venueQuestions: Omit<LessonQuestion, "id">[] = [
  {
    type: "multiple-choice",
    prompt: "What best distinguishes a trading venue from a customer interface?",
    options: [
      "A venue is where eligible trading interests can interact under rules; an interface may only display or collect information",
      "A venue is always the phone app",
      "An interface guarantees settlement",
      "A venue is the security issuer",
    ],
    answer: "A venue is where eligible trading interests can interact under rules; an interface may only display or collect information",
    explanation: "Access and interaction are distinct functions even when presented in one application.",
  },
  {
    type: "true-false",
    prompt: "One operator can run multiple platforms with different instruments or market features.",
    answer: true,
    explanation: "NYSE's published trading resources list separate markets and platforms for different products.",
  },
  {
    type: "multiple-choice",
    prompt: "What does a market-maker or dealer quote guarantee about a customer's entire order?",
    options: [
      "Nothing by itself; size, conditions, timing, and applicable rules must be checked",
      "Immediate execution of every share",
      "A final custody position",
      "The issuer's proceeds",
    ],
    answer: "Nothing by itself; size, conditions, timing, and applicable rules must be checked",
    explanation: "A quote is not a universal promise of a fill for any quantity or customer.",
  },
  {
    type: "number",
    prompt: "If a 100-share hypothetical order receives a 40-share fill, how many shares remain outside that reported fill?",
    answer: 60,
    explanation: "100 submitted minus 40 reported filled equals 60 shares requiring a separate status.",
  },
  {
    type: "true-false",
    prompt: "A reported trade dataset necessarily reveals every unexecuted order and quote.",
    answer: false,
    explanation: "Trade reports concern reported transactions and do not necessarily reveal all unexecuted interest.",
  },
  {
    type: "multiple-choice",
    prompt: "Which attributes should align in a useful venue comparison?",
    options: [
      "Instrument, time range, order size and conditions, and a defined outcome measure",
      "Only the venue brand",
      "Different securities and different times",
      "A screenshot and a preferred conclusion",
    ],
    answer: "Instrument, time range, order size and conditions, and a defined outcome measure",
    explanation: "Aligned samples and a clear measure are required for a reproducible comparison.",
  },
  {
    type: "short-answer",
    prompt: "Name one way an exchange can differ from a dealer-oriented model.",
    answer: "An exchange can provide a rules-based system for eligible interests to interact, while a dealer may quote and trade for its own account.",
    explanation: "These are broad conceptual distinctions; specific market rules and hybrid designs must be checked.",
  },
  {
    type: "true-false",
    prompt: "A market design category alone proves whether a particular order was routed to that venue.",
    answer: false,
    explanation: "Order-specific routing and execution records are needed to identify a customer's actual destination.",
  },
  {
    type: "short-answer",
    prompt: "What information would help establish whether a quote was available for a particular order size?",
    answer: "The quote's timestamp, size, side, instrument, conditions, and the order's size and arrival time.",
    explanation: "A quote without aligned size and time does not establish availability for the customer's order.",
  },
  {
    type: "multiple-choice",
    prompt: "What is the best conclusion when a venue is not identified in an order record?",
    options: [
      "State that the destination is unknown and request routing or execution information",
      "Assume the most famous exchange handled it",
      "Claim the broker violated a rule",
      "Treat the app as the venue",
    ],
    answer: "State that the destination is unknown and request routing or execution information",
    explanation: "A missing destination is an evidence gap, not proof of a particular route or misconduct.",
  },
];

const auctionLessonId = "market-foundations-and-structure-chapter-3-lesson-2";
const auctionPages: LessonPage[] = [
  makePage(
    auctionLessonId,
    1,
    "Distinguish scheduled auctions from continuous sessions",
    [
      "Define a scheduled auction as a distinct matching event.",
      "Distinguish a pre-opening phase, auction event, and continuous session.",
      "Use a specific venue's official schedule rather than assuming universal hours.",
    ],
    [
      "A scheduled auction is a market event in which eligible orders or interests are gathered and processed at a defined point or within a defined procedure. This differs from a continuous session, where eligible interest can interact as it arrives under the system's rules. Many markets may combine both approaches: a pre-opening period can collect orders, an opening auction can establish an initial transaction, and continuous trading can follow. These are conceptual stages. The exact order types, cutoff times, eligible symbols, and matching rules are venue-specific and can change.",
      "NYSE's official trading information lists pre-opening, core, early, late, and overnight sessions for particular market groups, with opening and closing auctions described for eligible securities. Its auction page gives separate timelines and notes eligibility restrictions across markets. These details show why one should not memorize a single universal “market open” time. A schedule for one venue, security class, or date does not automatically apply to every listed stock, bond, option, or alternative trading system.",
      "The existence of a pre-opening window does not mean orders execute immediately when they are entered. NYSE's published material describes orders being queued until an auction for specified markets and times. A learner should distinguish acceptance for later processing from a completed execution. An order may also be subject to eligibility, price bands, order type, or other venue rules. If the source does not specify how a particular instruction is treated, do not infer the result from the session label alone.",
      "Continuous trading and auctions serve different coordination purposes. A scheduled auction can aggregate interest and produce a single event price under its procedure; a continuous market can respond to new eligible interest throughout a session. Neither design guarantees a fair price, full execution, or low volatility. A large imbalance, rapidly changing orders, or a market interruption may affect outcomes. The analytical task is to identify which mechanism applied at the relevant time and what data can describe its operation.",
      "A correct time analysis records venue, market segment, security eligibility, local time zone, date, session name, and source version. Daylight-saving transitions and market holidays can change how a timestamp should be interpreted. The NYSE calendar and auction pages are primary sources for its published schedule, but they are not a global calendar. If the instrument or venue is unknown, the session itself may remain unknown. Avoid explaining a price change by “the open” until you confirm the relevant market and event.",
    ],
    "Choose a fictional order entered before an opening auction. List what must be verified before saying whether it executed at the open.",
    [references.nyseTradingInfo, references.nyseAuctions],
    {
      definitions: [
        { term: "Auction", explanation: "A defined market event that gathers eligible interest and processes it under a venue's stated procedure." },
        { term: "Continuous session", explanation: "A session in which eligible orders or quotations can interact as they arrive, subject to system rules." },
        { term: "Pre-opening", explanation: "A venue-defined period before an opening event; order entry does not necessarily mean immediate execution." },
      ],
    },
  ),
  makePage(
    auctionLessonId,
    2,
    "Read opening and closing auction information",
    [
      "Identify the schedule and eligibility conditions published for an auction.",
      "Interpret imbalance information as a snapshot rather than a guaranteed outcome.",
      "Distinguish auction inputs from the completed auction result.",
    ],
    [
      "NYSE's auction page publishes timelines for opening and closing events, including order-entry periods and imbalance information for specific market groups. It also identifies which securities are eligible for certain auctions. This is useful primary information for understanding that auction procedures are scheduled and venue-specific. The page should not be generalized to all exchange-listed securities or to a different operator. Always check the current security list and the market's rules before asserting that a symbol could participate.",
      "An imbalance publication summarizes a defined state of eligible interest according to the venue's methodology. It may show that buy or sell interest is not paired at a reference point, but it does not guarantee what the final auction price or execution quantity will be. Participants may enter, modify, or cancel orders subject to cutoffs and restrictions; the market state can therefore change. The precise data fields and calculation method must be read from the venue's official definitions, not guessed from the word “imbalance.”",
      "A scheduled auction differs from an execution record. The schedule shows when a process is intended to occur; eligibility identifies which securities can take part; imbalance data report a snapshot; and the final auction print or confirmation describes a completed outcome. A learner should not infer that an order entered during pre-opening was accepted into the auction or that it matched. Check the order's instructions, venue eligibility, event logs, and execution report. If any record is absent, mark that conclusion unknown.",
      "Opening and closing events can be significant reference points because many orders may interact around a designated time, but the educational point is procedural rather than predictive. A closing auction price does not automatically represent value for every investor or a price available throughout the day. A scheduled event may also be delayed, constrained, or unavailable for a particular symbol. Avoid using the existence of an auction as evidence that all market participants had equal information or access.",
      "For an exercise, create a timeline with four columns: local time, published event, data snapshot, and order evidence. Enter the official schedule first, then add a hypothetical order receipt and final execution only if the case supplies them. This separation reveals whether an apparent mismatch is a time-zone issue, eligibility issue, missing fill, or a different market session. It also prevents a later data point from being retroactively described as the price known when the order was submitted.",
      "When copying a timeline from a public source, preserve the venue's naming and the date the information was retrieved. A published time should not be converted into a claim that every broker accepts the same order type until that event. If the market operator updates its calendar, the current official notice takes priority for the new date; retain the older version only when reconstructing a historical event.",
    ],
    "Using a chosen official auction schedule, distinguish the order-entry period, imbalance publication, execution event, and customer confirmation.",
    [references.nyseAuctions, references.nyseTradingInfo],
    {
      examples: [{
        title: "Auction timeline evidence",
        illustrative: true,
        steps: [
          "An official page lists a pre-open order-entry period and a scheduled auction time for a specific market.",
          "An imbalance message is recorded before the event.",
          "A separate execution record is needed to show whether a particular customer order filled.",
        ],
        conclusion: "Schedule and imbalance data do not establish an individual customer's execution.",
      }],
    },
  ),
  makePage(
    auctionLessonId,
    3,
    "Compare auction and continuous-market evidence",
    [
      "Identify the evidence appropriate to each trading mechanism.",
      "Explain why an auction price and a continuous quote answer different questions.",
      "Avoid treating a single market observation as a universal benchmark.",
    ],
    [
      "An auction result represents a transaction or price under the venue's auction procedure at a specific event time. A continuous-market quote represents displayed buying and selling interest at a particular moment, while a last-trade price represents a completed transaction from some time and size. These observations can differ without contradicting each other because they describe different mechanisms and moments. Before comparing them, state the question: are you measuring the auction outcome, the market available when an order arrived, or the price of a later trade?",
      "A hypothetical opening auction may produce a print at $25.10, while a later continuous quote shows $25.05 bid and $25.15 ask. The arithmetic midpoint of that later quote is $25.10, but its equality to the earlier auction price does not show that the same quantity was available or that the auction price remained executable. Time and market state matter. A learner should not infer that the opening event predicted the later market or that the midpoint was a guaranteed price.",
      "A proper comparison records the symbol, venue, event type, timestamp, quantity, order conditions, and price units. It may also require the quote's displayed size, auction eligibility, imbalance, and any published price collars. The exact fields depend on the venue and research question. If one source lacks size, the analyst cannot state how much could trade there. If a source lacks time, it may not align with the order. The limitation should appear alongside the calculated comparison.",
      "NYSE's official auction materials provide schedules, eligibility details, and imbalance publications for its own markets. Those sources can establish what NYSE publicly specifies, not how another venue's auction works or how a customer's broker routed an order. FINRA's order-types material explains general order trade-offs, but it does not substitute for auction rules. Pair sources by their authority and scope: venue pages for that venue's procedures, transaction records for the customer's outcome, and regulatory resources for relevant oversight definitions.",
      "A comparison should end with a narrow conclusion. For example: “The later quote midpoint equaled the earlier auction print arithmetically, but the times differ and the supplied data do not show size or customer order availability.” This is more informative than claiming that the auction was fair or the execution was optimal. If a stronger statement is required, define a benchmark and gather contemporaneous data that match the order's side, size, and conditions.",
      "The goal is not to force two prices to agree. Explain why they may differ: distinct timestamps, different quantities, different trading mechanisms, or changed market interest. If these factors are not recorded, list them as possible explanations rather than facts. A reader can then see both the observed relationship and the evidence needed to investigate it further.",
    ],
    "Compare one hypothetical auction print with a later two-sided quote. State which conclusions are arithmetic and which require additional data.",
    [references.nyseAuctions, references.orderTypes],
  ),
  makePage(
    auctionLessonId,
    4,
    "Account for session boundaries and market interruptions",
    [
      "Recognize that venue sessions vary by market and eligible instrument.",
      "Identify how halts, delayed openings, and schedule changes affect order status.",
      "Verify current official status before interpreting a timestamp.",
    ],
    [
      "A session label is not enough to determine whether an order could execute. The security must be eligible for that session, the order type must be accepted, and the venue must be open for the relevant activity. NYSE's trading information shows that session schedules differ across market groups and product types; its auction page also distinguishes eligibility across markets. These details are published by the operator and may be updated. Check the specific market and date rather than copying an hour from a different venue.",
      "Market interruptions can include delayed openings, trading halts, volatility pauses, system issues, or holiday closures. The relevant official status source and venue notices explain what happened and which orders were affected. A market-wide clock does not prove that a particular security was trading continuously. A submitted instruction may be queued, canceled, rejected, or subject to special handling under the current rules. The learner needs the order history and the event notice to determine which outcome occurred.",
      "Time zones and timestamps can create false discrepancies. A record may be shown in Eastern Time, UTC, local device time, or a vendor's normalized time. Daylight-saving rules can shift the conversion. Preserve the original timestamp and its zone, then convert only when the source's convention is clear. If a timestamp has only minute precision, do not claim a sequence of events that requires second-level ordering. Explain the precision limits and request a more detailed log if it affects the conclusion.",
      "A venue's public schedule is a general calendar; a real-time status message is a snapshot; and a transaction record is evidence about an individual order. Do not use a calendar to prove a halt, or a market-status page to prove a fill. For a case analysis, pair the expected session with current status and account-specific order data. If a delayed opening means an expected auction occurred later, use the actual event time from the venue's record rather than the scheduled time.",
      "Session extensions can involve different liquidity, participation, and price conditions from core trading. FINRA warns that prices and execution conditions can change, and the NYSE publishes distinct early, core, late, or overnight sessions for some products and platforms. This does not mean every security is available in every session or that the same protections and order types apply. A careful answer checks eligibility and disclosure for the specific instrument and broker, then describes what is known without promising a particular execution.",
    ],
    "Build a timestamp checklist for an order near an opening, closing, or halt. Include at least four sources or fields to verify.",
    [references.nyseTradingInfo, references.nyseAuctions, references.orderTypes],
  ),
  makePage(
    auctionLessonId,
    5,
    "Synthesize an auction-versus-continuous analysis",
    [
      "Choose the right market record for a stated question.",
      "Write a conclusion that separates schedule, quote, execution, and settlement.",
      "State the limits of the venue sources used.",
    ],
    [
      "A full analysis separates four questions: what session was scheduled, what auction or continuous-market data were displayed, what happened to the customer's order, and whether the resulting transaction completed. The official schedule answers the first question. An imbalance or quote feed may answer part of the second. The order and execution history address the third. Settlement and account records address the fourth. No one source should be asked to answer all four. Keeping them separate makes it easier to find the point where a claim exceeds its evidence.",
      "Suppose an investor says a limit order was entered shortly before a closing event and should have received the closing price. To evaluate the statement, verify the date and venue, whether the security was eligible, the order's type and entry time, any cutoff or cancellation rules, the auction result, and the actual fill or rejection record. The existence of a closing auction does not guarantee that each order participates or executes. If the broker handled the order elsewhere or the limit condition was not met, the result may differ, but that cannot be assumed without records.",
      "Avoid using one official NYSE page as evidence about every security or operator. NYSE trading information is authoritative for the stated NYSE schedules and market resources, subject to current updates. FINRA investor education can explain order types and its regulatory mission but cannot confirm the route or status of a specific order. A broker's records are needed for customer-specific handling. If one source is unavailable or incomplete, document the gap rather than deriving a conclusion from a source with a different purpose.",
      "The conclusion should identify the data and the missing fields. A careful statement could note that the public calendar listed an auction at a scheduled time, while the case lacks the customer's final order status, the security's eligibility record, and any execution confirmation. It can say that the supplied evidence does not establish participation or a fill. It should not assert that the broker failed a duty, the auction was unfair, or a specific price was guaranteed. Those stronger claims require an applicable standard and transaction-level evidence.",
      "Use the same method for a continuous session: identify the market and time, obtain the contemporaneous quote and size, check order conditions and destination, inspect all fills, and verify post-trade status. An auction and a continuous quote are not competing versions of one timeless price; they are observations generated under different processes. The analysis becomes useful when it names the process and shows how each record supports the conclusion. This is the foundation for later work on execution priority, liquidity, spreads, and price discovery.",
    ],
    "Write a bounded conclusion from a fictional order near an auction, separating what the public schedule shows from what customer records must establish.",
    [references.nyseAuctions, references.nyseTradingInfo, references.orderTypes],
  ),
];

const auctionQuestions: Omit<LessonQuestion, "id">[] = [
  {
    type: "multiple-choice",
    prompt: "What does an official venue schedule establish most directly?",
    options: [
      "Published session and auction timing for the specified market",
      "That a particular customer order executed",
      "That every security is auction eligible",
      "That a trade settled",
    ],
    answer: "Published session and auction timing for the specified market",
    explanation: "A schedule describes expected events, not an individual order's eligibility or execution.",
  },
  {
    type: "true-false",
    prompt: "Orders entered during a pre-opening period are necessarily executed immediately.",
    answer: false,
    explanation: "Pre-opening entry may queue interest for a later event; the venue rules and order record determine status.",
  },
  {
    type: "multiple-choice",
    prompt: "What does an auction imbalance publication establish?",
    options: [
      "A snapshot under the venue's stated methodology, not a guaranteed final price or customer fill",
      "The final settlement status of every order",
      "That all displayed orders have executed",
      "A universal price available on all venues",
    ],
    answer: "A snapshot under the venue's stated methodology, not a guaranteed final price or customer fill",
    explanation: "Imbalance information is time-specific and does not by itself prove a customer execution.",
  },
  {
    type: "number",
    prompt: "If a later quote is $25.05 bid and $25.15 ask, what is its arithmetic midpoint?",
    answer: 25.1,
    explanation: "($25.05 + $25.15) ÷ 2 = $25.10; this does not establish executable size.",
  },
  {
    type: "true-false",
    prompt: "A closing-auction price is necessarily executable throughout the trading day.",
    answer: false,
    explanation: "An auction print is tied to a specific event and does not guarantee availability at other times.",
  },
  {
    type: "multiple-choice",
    prompt: "Which evidence best answers whether a particular customer order filled?",
    options: [
      "The order event history and execution confirmation",
      "The public holiday calendar",
      "An auction schedule alone",
      "A general explanation of market sessions",
    ],
    answer: "The order event history and execution confirmation",
    explanation: "Transaction-specific records are needed to establish an individual order's status and fills.",
  },
  {
    type: "short-answer",
    prompt: "Name two details to verify before applying a venue's auction schedule to a security.",
    answer: "The specific venue and date, security eligibility, market segment, or time zone.",
    explanation: "Schedules and eligibility vary by market, instrument, and date.",
  },
  {
    type: "true-false",
    prompt: "A market-status page alone proves that a customer's order was canceled during a halt.",
    answer: false,
    explanation: "The status page describes market conditions; the customer's order history is needed for order-specific outcomes.",
  },
  {
    type: "short-answer",
    prompt: "Why should original time zones be preserved when analyzing orders near an auction?",
    answer: "Records may use different time zones or precision, and conversion errors can reverse the event sequence.",
    explanation: "Timestamp provenance and precision are necessary for accurate event reconstruction.",
  },
  {
    type: "multiple-choice",
    prompt: "What is the strongest conclusion when the schedule is available but the order record is missing?",
    options: [
      "The venue published an event time, but the individual order's participation and execution are not established",
      "The customer must have received the auction price",
      "The broker violated the venue rules",
      "The order settled",
    ],
    answer: "The venue published an event time, but the individual order's participation and execution are not established",
    explanation: "A general schedule cannot substitute for order-specific evidence.",
  },
];

export const authoredMarketVenueLessons: AuthoredMarketLesson[] = [
  {
    courseId,
    lessonId: venueLessonId,
    language: "en",
    pages: venuePages as AuthoredMarketLesson["pages"],
    questions: makeQuestions(venueLessonId, venueQuestions),
  },
  {
    courseId,
    lessonId: auctionLessonId,
    language: "en",
    pages: auctionPages as AuthoredMarketLesson["pages"],
    questions: makeQuestions(auctionLessonId, auctionQuestions),
  },
];
