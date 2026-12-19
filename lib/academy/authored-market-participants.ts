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

const participantLessonId = "market-foundations-and-structure-chapter-2-lesson-1";
const participantPages: LessonPage[] = [
  {
    id: `${participantLessonId}-authored-page-1-en`,
    title: "Map the participants before analyzing a market event",
    editorialStatus: "research_completed",
    learningObjectives: [
      "Identify the main participant groups in a securities transaction.",
      "Distinguish a participant's function from the organization that performs it.",
      "Keep a U.S. securities example separate from universal market rules.",
    ],
    paragraphs: [
      "A market transaction is usually an interaction among several parties rather than a direct exchange between two people standing together. An issuer creates or offers a financial claim; an investor may supply capital or transfer an existing claim; a broker can act as an agent; a dealer can trade for its own account; and a venue may provide a system where orders interact. Other institutions can support clearing, settlement, custody, data, and oversight. A single firm may perform more than one function, while a function may be distributed across separate providers. Therefore, a participant map starts with the function and transaction stage, not simply the company names printed on a screen.",
      "The basic questions are: who has the claim, who is providing or receiving cash, who is transmitting or matching an order, who becomes the counterparty, and who records or completes the resulting obligations? The answer can change between primary issuance and secondary trading. In a primary issue, an issuer may receive funds for newly issued securities under stated offering terms. In a later resale, the buyer generally pays the selling holder through the relevant transaction and settlement arrangements. FINRA's investor materials describe stocks as ownership interests and bonds as debt securities, which helps explain why participants can have different rights depending on the instrument.",
      "For this chapter, use U.S. securities as a bounded teaching context. FINRA describes broker-dealer firms and registered professionals within that context; its descriptions should not be assumed to define every country's licensing, venue, or custody arrangements. A foreign exchange, futures contract, privately offered security, bank deposit, or digital asset can involve different institutions and legal relationships. If the instrument, jurisdiction, or transaction stage is unknown, record that uncertainty. A role label such as “broker,” “exchange,” or “custodian” is a starting point for analysis, not proof of what a specific entity did in a specific transaction.",
      "A practical map uses columns for actor, stated function, transaction stage, evidence, and unknowns. One organization can appear twice if it performs two capacities, and an external service provider can enter only after execution. Keep the map tied to the exact instrument and date: participants and processes may change as rules, contracts, or market arrangements change. This prevents a company name in a generic diagram from being mistaken for a verified counterparty in a real order.",
      "The map is descriptive, not an endorsement. Identifying a broker, exchange, clearing institution, or regulator does not by itself establish the quality of its service or the outcome of a transaction. Students should use neutral verbs such as “submitted,” “reported,” “matched,” or “recorded” when those are the documented facts. Reserve evaluative words such as “fair,” “best,” or “compliant” for a separate analysis supported by the relevant standard and evidence.",
    ],
    definitions: [
      { term: "Participant", explanation: "A person or organization performing a function in a financial transaction or market system." },
      { term: "Function", explanation: "A task or responsibility, such as arranging a trade, providing a venue, or recording an asset position." },
      { term: "Transaction stage", explanation: "A step such as issuance, order handling, execution, clearing, settlement, or custody." },
    ],
    exercise: "Choose a hypothetical stock purchase and list the investor, issuer, intermediary, possible venue, and any post-trade provider. Mark roles that cannot be confirmed from the information given.",
    references: [references.stocks, references.bonds, references.registeredProfessionals],
  },
  {
    id: `${participantLessonId}-authored-page-2-en`,
    title: "Distinguish issuers, investors, and holders",
    editorialStatus: "research_completed",
    learningObjectives: [
      "Explain how issuers and investors relate in a primary issue.",
      "Distinguish an issuer's obligation from a holder's market position.",
      "Avoid inferring funding flows from a secondary-market price.",
    ],
    paragraphs: [
      "An issuer is the organization that creates and offers a security under defined terms. A company issuing shares may exchange an ownership claim for capital; an organization issuing bonds borrows under the debt instrument's terms. The issuer's role is tied to the claim and its legal documentation, not simply to the location where the security later trades. Investors may buy at issuance, hold an existing security, or sell it. A person using a brokerage account is a customer of an intermediary as well as a possible beneficial owner of a security, but the account structure determines how the position is recorded and what records are available.",
      "An investor's relationship to a security depends on the instrument. A shareholder may have rights defined by the share class and applicable corporate law, while a bondholder has contractual creditor rights described in the bond documents. Neither label tells us the exact voting, payment, priority, or transfer rights without the security's terms. FINRA's educational material distinguishes common stock, preferred stock, and bonds, and notes that dividends are not guaranteed. The roles of “issuer” and “investor” therefore describe positions in a financing relationship, not a promise that an investment will succeed or that an investor can exit at a preferred price.",
      "Primary and secondary transactions must stay separate. When new securities are sold, investors may provide funds to the issuer under the offering arrangement. When an existing security is resold, the buyer's payment generally goes to the selling holder through the transaction and settlement process; that resale does not automatically become fresh issuer funding. Secondary prices can still affect perceptions or future financing conditions, but that indirect effect is not the same as a direct cash transfer. To verify an issuer's actual proceeds, use relevant offering and closing records, not a secondary quote or an investor's account statement alone.",
      "A holder may appear in account records through an intermediary or nominee arrangement, so the name visible on a statement may not answer every beneficial-ownership or legal-title question. Do not infer the full custody chain from a user interface. The account agreement, security registration method, applicable law, and custodian records determine how rights are held and exercised. This distinction is especially important when comparing a customer's economic exposure with the issuer's formal shareholder or creditor records.",
      "For any cash-flow explanation, name both sides and the instrument. “The investor paid $980” is incomplete unless the statement says whether it was a subscription, a resale, a fee, or another payment. “The company received $50,000” requires evidence of the offering's closing and proceeds, not merely a calculation based on a proposed amount. Attach units, date, and transaction stage to every number so another learner can reproduce the reasoning and see exactly what remains unverified.",
    ],
    examples: [{
      title: "New issue and later resale",
      illustrative: true,
      steps: [
        "Assume a fictional issuer sells 500 new bonds for $100 each in a completed primary transaction: the simplified gross subscription is $50,000.",
        "Later, one holder sells 10 of those existing bonds to another investor for $98 each: the simplified secondary gross amount is $980.",
        "The second amount describes a transfer between holders under the assumptions; it is not automatically added to the issuer's original proceeds.",
      ],
      conclusion: "The arithmetic identifies distinct transaction stages, not verified proceeds or completed settlement in a real offering.",
    }],
    exercise: "Explain who receives the buyer's funds in the primary issue and in the later resale. Name one record needed to verify each cash flow.",
    references: [references.stocks, references.bonds],
  },
  {
    id: `${participantLessonId}-authored-page-3-en`,
    title: "Separate broker, dealer, and advisory capacities",
    editorialStatus: "research_completed",
    learningObjectives: [
      "Distinguish agency brokerage from principal dealing in a simplified securities example.",
      "Recognize that one firm or professional may hold multiple capacities.",
      "Identify records that clarify a firm's role, services, and compensation.",
    ],
    paragraphs: [
      "A broker generally acts as an agent in a securities transaction, arranging or executing a customer's order without becoming the other side solely by virtue of that agency role. A dealer generally buys or sells securities for its own account and may therefore act as principal in a transaction. FINRA explains that broker-dealer firms may buy and sell securities for customers, for their own accounts, or both. These descriptions identify broad capacities; an actual trade confirmation, account agreement, order handling disclosure, and applicable rules are needed to determine what a particular firm did in a particular transaction.",
      "The distinction matters because the intermediary's capacity can affect the relationship, the source of a price, potential conflicts, and the records that should be reviewed. If a firm acts as agent, the analysis asks how it handled the customer's instruction and what execution information is available. If it acts as principal, the firm may be the counterparty and the analysis should identify the price, quantity, capacity, and disclosures associated with that transaction. Do not assume a broker always acts only as agent or that every dealer transaction is improper. The evidence and governing rules determine the relevant duties and whether a concern exists.",
      "Advice is another function and should not be collapsed into order execution. FINRA's material describes registered financial professionals who work for broker-dealers and distinguishes them from investment advisers; it also notes that some professionals or firms may be dually registered. A professional's title alone does not establish which service is being provided in a specific interaction. A customer should examine the relationship summary, service agreement, fee schedule, registration information, and communication in context. Educational explanations are not a substitute for legal advice or a determination of obligations in an individual case.",
      "Compensation and incentives are part of the role analysis because commissions, asset-based charges, transaction spreads, and other payments can differ. The existence of a fee or potential conflict does not automatically prove misconduct, just as a low advertised fee does not establish that the overall service is inexpensive. Compare the written schedule with actual account charges, identify who receives each payment, and ask what service is included. If the relationship changes capacity, such as from agency to principal, record the date and applicable disclosure.",
      "A reliable comparison also separates firm registration from an individual's qualifications. FINRA's educational resource describes registration and licensing requirements for the professionals it covers and directs investors to BrokerCheck for background information within its scope. A search result is a starting point rather than a complete suitability finding, legal conclusion, or guarantee of future conduct. Verify the exact person and legal entity, inspect the current record, and check the relevant state or other regulator when the service extends beyond FINRA's remit.",
    ],
    tables: [{
      title: "Broad participant capacities",
      headers: ["Capacity", "Simplified function", "Evidence to examine"],
      rows: [
        ["Broker", "Acts for a customer in arranging or handling a securities transaction", "Order record, disclosures, execution details"],
        ["Dealer", "Buys or sells securities for its own account", "Trade confirmation, stated capacity, price and quantity"],
        ["Investment adviser", "Provides advisory services under the applicable relationship", "Registration, advisory agreement, Form CRS, fees"],
      ],
    }],
    exercise: "For each row, state one fact that the role label alone cannot prove about a specific customer's transaction.",
    references: [references.registeredProfessionals, references.finraAbout],
  },
  {
    id: `${participantLessonId}-authored-page-4-en`,
    title: "Identify venues, liquidity providers, and post-trade roles",
    editorialStatus: "research_completed",
    learningObjectives: [
      "Distinguish an intermediary from a venue where trading interest interacts.",
      "Describe a market maker's broad role without assuming a guaranteed fill.",
      "Separate execution from clearing, settlement, and custody.",
    ],
    paragraphs: [
      "A trading venue is a system or facility where eligible orders or trading interests can interact under its rules. An investor may access a venue through a broker, so the broker's application, the order-routing service, and the venue should not be treated as the same thing. A dealer or market maker may provide quotations or stand ready to trade under the arrangements and obligations that apply in a particular market. That role can support liquidity, but it does not guarantee that any order will execute, that a quote remains available, or that a chosen quantity can trade at one price. Venue rules and market conditions matter.",
      "FINRA's order-types guidance says a displayed quote may not match the price a customer ultimately receives, because quotes may be delayed, execution takes time, and prices can move quickly. A market order may prioritize execution while leaving price uncertain; a limit order constrains price but can remain unfilled. These trade-offs show why neither a broker nor a venue can be assumed to promise both immediate execution and a precise price. A market participant map should identify who receives the order, where it may be routed, what conditions govern interaction, and what execution report confirms the result.",
      "Post-trade functions are distinct from order handling. Clearing can involve determining or managing obligations arising from trades; settlement is the completion of the relevant exchange of cash and securities under the applicable process; custody concerns safekeeping or recording assets for clients. Providers and legal arrangements vary by product and jurisdiction, and some entities may perform multiple roles. An order ticket does not prove execution, an execution record does not by itself prove settlement, and a displayed position may not reveal the full custody chain. Use the record appropriate to the question rather than inferring every stage from a single screen.",
      "For example, the broker handling a customer's instruction may not be the same institution that clears a trade, settles the cash and security obligations, or maintains the final asset record. The customer may see one consolidated statement even when several firms are involved behind the interface. A consolidated display can be useful but should not be mistaken for a complete infrastructure diagram. Ask which institution holds or records the asset and which document governs the customer's rights if that distinction matters to the analysis.",
      "The same caution applies to liquidity provision. A market maker's quote or trading activity is one possible source of buying or selling interest, not a guarantee that it will take the other side of a particular order. Price, quantity, eligibility, timing, and market conditions may all affect whether interaction occurs. The educational goal is to identify the function and ask what record demonstrates it, not to assume that a named participant must have executed a given transaction.",
    ],
    definitions: [
      { term: "Venue", explanation: "A system or facility where orders or trading interests interact under applicable rules." },
      { term: "Market maker", explanation: "A dealer that may quote or trade in a security under the relevant market arrangements; this role does not guarantee execution at a displayed price." },
      { term: "Custody", explanation: "Safekeeping or recordkeeping of financial assets under a stated account and legal arrangement." },
    ],
    exercise: "Draw the sequence customer → intermediary → possible venue → execution record → post-trade process. Add a different evidence source for each stage.",
    references: [references.orderTypes, references.registeredProfessionals, references.bonds],
  },
  {
    id: `${participantLessonId}-authored-page-5-en`,
    title: "Place regulators and self-regulatory organizations in context",
    editorialStatus: "research_completed",
    learningObjectives: [
      "Distinguish a regulator from a market participant or trading venue.",
      "Describe FINRA's U.S. self-regulatory role with appropriate limits.",
      "Avoid treating oversight as a guarantee against loss or misconduct.",
    ],
    paragraphs: [
      "Regulators and self-regulatory organizations influence how market participants may operate, but they do not normally stand in for the buyer, seller, issuer, broker, or venue in an ordinary customer trade. In its public description, FINRA says it is a self-regulatory organization for member broker-dealers, responsible under federal law for supervising member firms and operating under SEC oversight. FINRA describes functions that include rulemaking and enforcement for members, examinations, market monitoring, and investor education. Those statements describe the U.S. framework and FINRA's stated responsibilities; they are not a complete account of every regulator or every securities law.",
      "Oversight does not make an investment safe, guarantee that every participant complies, prevent every operational failure, or ensure a customer recovers a loss. FINRA's role is not the same as a government agency's role, a stock exchange's function, a broker's customer service, or an issuer's disclosure obligation. The regulator, self-regulatory organization, and market operator may have different authority, membership, responsibilities, and procedures. To understand a complaint or a rule, identify the relevant entity, instrument, jurisdiction, and current official source. Avoid relying on the acronym alone to infer who has authority over a specific product or event.",
      "Use a participant map to test claims carefully. If a customer reports an order problem, the broker's order and execution records may be central; if the issue concerns an issuer's stated terms, offering documents may be relevant; if the question is regulatory jurisdiction, consult the official authority for that instrument and location. FINRA's BrokerCheck can provide background about firms and registered professionals in its scope, but a database entry does not resolve every contractual, suitability, or transaction question. Evidence should be matched to the claim, and missing records should remain explicitly unknown.",
      "Do not treat an oversight organization as a guarantor or as the automatic investigator for every dispute. FINRA states that it supervises member broker-dealers under federal law and SEC oversight, but that statement does not answer which body regulates every product, venue, adviser, or financial service. Identify the entity and its authority from current official material. If several authorities could be relevant, record the uncertainty and seek the source that addresses the specific instrument, conduct, and jurisdiction.",
      "When evaluating a participant claim, use a short checklist: Is the actor correctly identified? Is the stated function supported by a current source? Is the transaction stage clear? Does the evidence relate to the exact customer or security? Are conflicts, compensation, and missing records disclosed? A “no” or “unknown” answer does not prove wrongdoing; it identifies the next research step. This disciplined approach keeps introductory market-structure education distinct from a legal opinion or personal investment recommendation.",
    ],
    exercise: "Write three separate questions: one for a broker, one for an issuer, and one for a regulator. For each, state the record or official source most likely to answer it.",
    references: [references.finraAbout, references.registeredProfessionals],
  },
];

const participantQuestionsDrafts: Omit<LessonQuestion, "id">[] = [
  {
    type: "multiple-choice",
    prompt: "What is the best first step when mapping participants in a market transaction?",
    options: [
      "Identify the function and transaction stage before assigning organizations",
      "Assume every organization on a statement performed the same role",
      "Treat the app as the trading venue",
      "Assume settlement occurred when an order was submitted",
    ],
    answer: "Identify the function and transaction stage before assigning organizations",
    explanation: "The same firm can perform multiple functions, and roles change across issuance, trading, and post-trade stages.",
  },
  {
    type: "multiple-choice",
    prompt: "In a secondary resale of an existing security, who generally receives the buyer's payment through the transaction?",
    options: ["The selling holder", "The original issuer automatically", "The regulator", "The venue in every case"],
    answer: "The selling holder",
    explanation: "A secondary trade transfers an existing claim between holders; it does not automatically provide new funds to the issuer.",
  },
  {
    type: "true-false",
    prompt: "A broker-dealer firm can act for customers and also trade for its own account.",
    answer: true,
    explanation: "FINRA describes broker-dealer firms as potentially acting as broker, dealer, or both, subject to applicable rules.",
  },
  {
    type: "multiple-choice",
    prompt: "What distinguishes a dealer capacity in the simplified explanation?",
    options: [
      "The firm buys or sells securities for its own account",
      "The firm is necessarily a government regulator",
      "The firm guarantees every customer order",
      "The firm always holds customer assets directly",
    ],
    answer: "The firm buys or sells securities for its own account",
    explanation: "A dealer may act as principal; actual capacity in a specific trade requires transaction records and applicable disclosures.",
  },
  {
    type: "true-false",
    prompt: "A market maker role guarantees a customer can execute any quantity at the displayed quote.",
    answer: false,
    explanation: "Quotes and execution depend on size, timing, available interest, venue rules, and market conditions.",
  },
  {
    type: "multiple-choice",
    prompt: "Which distinction is correct?",
    options: [
      "An order is an instruction; execution and settlement are later, distinct stages",
      "An order ticket proves settlement",
      "A quote is proof of ownership",
      "A brokerage app is always the venue",
    ],
    answer: "An order is an instruction; execution and settlement are later, distinct stages",
    explanation: "Each stage requires evidence appropriate to what it claims.",
  },
  {
    type: "multiple-choice",
    prompt: "What does FINRA say about its role in the U.S. framework?",
    options: [
      "It is an SRO for member broker-dealers operating under SEC oversight",
      "It is the issuer of every listed stock",
      "It guarantees investor returns",
      "It acts as the counterparty to ordinary retail trades",
    ],
    answer: "It is an SRO for member broker-dealers operating under SEC oversight",
    explanation: "This is FINRA's stated role; it should not be generalized to all regulators, products, or jurisdictions.",
  },
  {
    type: "short-answer",
    prompt: "Name one record that can help determine whether a broker acted as agent or principal in a specific transaction.",
    answer: "A trade confirmation or transaction record that states capacity, together with the relevant account disclosures.",
    explanation: "A broad role label is not enough; transaction-specific records and governing disclosures establish context.",
  },
  {
    type: "short-answer",
    prompt: "Why should a learner distinguish an execution record from a custody record?",
    answer: "An execution record supports that a trade was reported, while a custody record concerns safekeeping or recording assets; neither alone proves every other stage.",
    explanation: "Different records answer different questions in the transaction lifecycle.",
  },
  {
    type: "multiple-choice",
    prompt: "Which claim is not supported by the fact that a regulator or SRO oversees market participants?",
    options: [
      "Every investment is safe and every loss will be recovered",
      "Some participants may be subject to oversight",
      "Official rules and jurisdiction should be checked",
      "Oversight responsibilities differ among institutions",
    ],
    answer: "Every investment is safe and every loss will be recovered",
    explanation: "Oversight is not a guarantee against loss, misconduct, or operational problems.",
  },
];

const workflowLessonId = "market-foundations-and-structure-chapter-2-lesson-2";
const workflowPages: LessonPage[] = [
  {
    id: `${workflowLessonId}-authored-page-1-en`,
    title: "Trace a primary issue from issuer to investor",
    editorialStatus: "research_completed",
    learningObjectives: [
      "Trace the simplified roles in a primary securities offering.",
      "Separate issuer obligations from intermediary services.",
      "Identify the evidence required to confirm an offering's completion.",
    ],
    paragraphs: [
      "A primary issue begins with an issuer proposing to create or sell securities under specified terms. The issuer is responsible for the claim it offers and for disclosures required by the applicable framework. Investors evaluate and may subscribe to the offered security. Intermediaries can assist with distribution, order collection, or other services, but the exact arrangements depend on the offering documents and jurisdiction. Do not assume that every issue uses an underwriter, that every investor communicates directly with the issuer, or that a displayed offer is proof that securities were allocated or paid for.",
      "A simplified participant chain might read: issuer defines an offering; a broker-dealer or other authorized intermediary communicates the offer and handles customer instructions; an investor submits an expression of interest or subscription; allocation and acceptance occur under the offering terms; funds and securities are delivered through the prescribed process; records confirm the result. Each verb marks a distinct stage. “Interested,” “submitted,” “accepted,” “allocated,” and “settled” are not interchangeable. In an actual offering, contracts and official records determine when obligations arise and which participants are responsible for each step.",
      "FINRA's investor materials explain that broker-dealer firms may buy or sell securities for customers, for their own accounts, or both. That description helps identify possible intermediary capacities, but it does not establish the structure of a particular issue. A learner should request the prospectus or offering document, subscription or order record, allocation notice, confirmation, and relevant cash or settlement records as appropriate. If the materials do not state whether an order was accepted or whether funds arrived, report the status as unknown rather than converting an intention into a completed financing.",
      "An issuer may use specialized service providers for document preparation, distribution, pricing, or other tasks, but a teaching diagram should not assume any provider was engaged without evidence. The contractual documents and closing checklist identify the actual parties and responsibilities. A broker's marketing material may describe an offering, while a final allocation notice or confirmation documents a later state. Record whether each source is preliminary, final, amended, or superseded; otherwise the map may combine statements that were never simultaneously effective.",
      "The source of the investor's funds also matters. A transaction record can identify a subscription amount, but the learner should not infer that the amount cleared or reached the issuer without the applicable payment and closing evidence. If the issue is oversubscribed, partially allocated, withdrawn, or amended, the original instruction may differ from the final position. A complete workflow keeps the original order, acceptance, allocation, cash movement, and final security record as separate facts.",
    ],
    examples: [{
      title: "Illustrative offering workflow",
      illustrative: true,
      steps: [
        "A fictional issuer publishes terms for a new bond issue.",
        "An investor sends an instruction through an intermediary; the instruction is not yet proof of acceptance or allocation.",
        "Offering records and completion evidence are needed to establish the investor's final holding and the issuer's proceeds.",
      ],
      conclusion: "A workflow map distinguishes proposal, instruction, acceptance, and completed delivery without assuming that any stage occurred.",
    }],
    exercise: "Draw the offering stages and attach one document or record to each claim: terms, order, allocation, payment, delivery, and final position.",
    references: [references.bonds, references.registeredProfessionals],
  },
  {
    id: `${workflowLessonId}-authored-page-2-en`,
    title: "Trace a customer order through an intermediary",
    editorialStatus: "research_completed",
    learningObjectives: [
      "Explain what a customer order tells an intermediary to do.",
      "Distinguish order receipt, routing, and execution evidence.",
      "Recognize that available order choices and handling vary by provider.",
    ],
    paragraphs: [
      "In a secondary-market purchase, a customer may instruct a broker to buy a security under stated conditions. The broker receives and records the instruction, applies its procedures, and may route it to one or more eligible destinations or handle it in another permitted manner. The customer's order is not itself a trade; it expresses requested action, size, price conditions, and duration. A complete audit trail records when the broker received the instruction, any changes or cancellations, where it was routed if that information is available, and what execution or non-execution status followed.",
      "The FINRA order-types material explains the basic trade-off between market and limit orders: market orders generally prioritize execution but may receive a different price from the one last seen, while limit orders set a price constraint but may remain unfilled. These descriptions do not promise a specific broker's route or outcome. Different providers can offer different controls, and handling depends on the account, instrument, market, time, and applicable rules. Before inferring what should have happened, compare the account agreement and the broker's published execution disclosures with the timestamped order and execution records.",
      "A customer interface can simplify a complicated process, which makes the underlying stage easy to overlook. A button labeled “buy” might create an order, a quote panel might show data from a particular feed, and a confirmation might report one or more fills. These are separate records and may update at different times. If the app shows a number without explaining its source, units, timestamp, or status, do not treat it as definitive evidence of venue activity, final ownership, or settlement. Ask the intermediary which record controls and what each status means.",
      "The order's time in force and any attached conditions can change what an “open” or “expired” status means. A canceled order may have executed partially before the cancellation was processed, so the fill history must be checked rather than inferred from the final status label alone. Likewise, a rejected order is not the same as an order that was accepted but never matched. Capture each event with its timestamp and preserve amendments, cancellations, and execution details in sequence.",
      "A broker can also provide different services, such as execution-only access, research, or advice, depending on the relationship. Those service descriptions do not establish how a specific order was routed. Review the relevant order-handling disclosure and account terms, then request the order-specific information needed for the question. If the intermediary does not publish or provide a detail, state that it was unavailable; do not assume the route, venue, or counterparty based on a brand name or app design.",
    ],
    tables: [{
      title: "Order lifecycle evidence",
      headers: ["Stage", "Useful evidence", "What it cannot prove alone"],
      rows: [
        ["Instruction received", "Timestamped order ticket and customer terms", "That a venue received or executed it"],
        ["Routing or handling", "Broker records and applicable disclosures", "That the customer received a fill"],
        ["Execution", "Trade confirmation with quantity, price, and time", "That settlement is complete"],
        ["Settlement or position", "Relevant account or post-trade record", "That the transaction was suitable"],
      ],
    }],
    exercise: "For a hypothetical buy-limit instruction that remains open, list what the order proves and two facts it does not establish.",
    references: [references.orderTypes, references.registeredProfessionals],
  },
  {
    id: `${workflowLessonId}-authored-page-3-en`,
    title: "Understand where venue and dealer roles can differ",
    editorialStatus: "research_completed",
    learningObjectives: [
      "Separate routing from matching and principal trading.",
      "Explain why a displayed quote is not a promise of execution.",
      "Name the transaction facts required to investigate a fill.",
    ],
    paragraphs: [
      "A broker's handling function and a venue's matching or trading function are related but not identical. A broker may route a customer order to a destination, while a venue applies its own rules to eligible orders or trading interest. In some arrangements, a dealer may trade as principal rather than merely arranging a customer-to-customer transaction. A market maker may display or communicate quotations under market-specific arrangements. The actual chain can involve more than one destination, and one company may play multiple roles. Therefore, a learner should avoid assuming that the first screen shown to a customer identifies the final execution counterparty or location.",
      "FINRA warns that a quote may not match a customer's eventual execution price because quotes can be delayed, execution takes time, and prices can move rapidly. A quote is a data point with a source and conditions; it does not guarantee available quantity or a lasting price. A market order can execute at multiple prices if available interest changes across its size. A limit order can wait without executing if no contra-side interest meets its conditions. These mechanics explain why the same instrument may have several relevant prices at different times or venues.",
      "To examine a reported fill, collect the security identifier, side, quantity, price, timestamps, order conditions, capacity, venue or execution destination if reported, and any fees or other costs. Compare those facts to contemporaneous market information only when the data are aligned. A last-traded price from earlier in the day cannot automatically serve as the benchmark for a later order. If the available record omits venue or order handling data, mark it unknown and request it from the responsible intermediary. Do not label an execution best, worst, fair, or improper from one isolated number.",
      "A single customer order can receive multiple fills at different prices or destinations. In that case, calculate the weighted average only after confirming every reported quantity and price, and keep the individual fills visible for audit. The average does not reveal the route quality, whether better-priced interest existed, or whether the price was suitable for the customer's objective. It is a summary calculation, not a complete execution-quality assessment. Fees, rebates, order size, timing, and venue conditions can affect a broader comparison.",
      "Market structure may also differ between exchange-listed securities and instruments traded through dealer networks. The existence of multiple systems does not by itself show fragmentation harmed or benefited the customer. A careful analyst first describes the route and available data, then selects the applicable benchmark and standard. If the instrument or market's rules are unfamiliar, consult the venue and regulator's current material before interpreting terms such as displayed, protected, routed, or reported.",
    ],
    definitions: [
      { term: "Routing", explanation: "The process by which an intermediary directs an order or trading instruction toward an eligible destination or handling method." },
      { term: "Execution", explanation: "A reported trade or fill under stated instrument, price, quantity, and time conditions." },
      { term: "Displayed quote", explanation: "Market information that can change and may not represent an executable price or quantity for a particular order." },
    ],
    exercise: "Create a comparison checklist for a customer fill and a market quote. Include at least five fields that must align before drawing a conclusion.",
    references: [references.orderTypes, references.finraAbout],
  },
  {
    id: `${workflowLessonId}-authored-page-4-en`,
    title: "Follow clearing, settlement, and asset records",
    editorialStatus: "research_completed",
    learningObjectives: [
      "Distinguish execution, clearing, settlement, and custody.",
      "Identify why a reported trade and a final account position are different evidence.",
      "Avoid assuming one universal post-trade process.",
    ],
    paragraphs: [
      "After execution, the parties still need to complete the obligations that arise from the trade. Clearing commonly refers to processes that establish, calculate, or manage obligations; settlement concerns the exchange or completion of cash and securities under the governing arrangement. Custody and account recordkeeping concern where assets are safeguarded or how a client's entitlement is recorded. These functions can be performed by different institutions, can involve intermediaries, and can vary by product. The terms should be used precisely: the detailed legal and operational meaning depends on the market's rules and the relevant contract.",
      "An execution confirmation answers a question about a trade that was reported. It does not by itself prove that cash and securities were finally delivered or that a custodian recorded the resulting position correctly. Conversely, an account balance may summarize holdings without describing every routing step or execution detail. A reliable analysis follows the record appropriate to each stage: order ticket, trade confirmation, clearing or settlement status where available, and account or custody statement. If a correction, fail, reversal, or timing discrepancy appears, preserve it rather than treating one screen as conclusive.",
      "This lesson does not prescribe a settlement cycle. Settlement timing and procedures depend on the security, venue, market infrastructure, account arrangement, and current law. Applying a familiar timeframe from one market to a different instrument can produce a false conclusion. The analyst should consult the relevant official source and transaction documents, including any broker notice explaining the status. Keep “executed,” “pending settlement,” “settled,” and “recorded in account” distinct until the evidence supports combining them.",
      "A transaction can also require correction or fail to complete as expected. The proper response is not to erase the earlier event but to retain the chronology: initial execution report, any correction or cancellation, settlement status, and final account record. Different systems may update at different times, and a customer-facing display may temporarily lag. If dates or quantities conflict, note which source produced each value and contact the responsible provider for clarification rather than selecting whichever entry looks conclusive.",
      "Participants' responsibilities are governed by agreements, market rules, and law; a generic description cannot assign liability in a disputed trade. For learning purposes, match each operational question to its likely record owner and then check the source's authority. A broker may explain its customer order and confirmation; a custodian may explain the recorded asset position; an issuer's documents describe the security terms. The learner's role is to trace the evidence accurately, not to infer a legal conclusion from infrastructure vocabulary.",
    ],
    examples: [{
      title: "Separate post-trade stages",
      illustrative: true,
      steps: [
        "A confirmation reports a hypothetical purchase of 12 shares at a stated price.",
        "A later record shows whether the related obligations completed under the applicable process.",
        "An account or custody record shows how the resulting position is recorded for the customer.",
      ],
      conclusion: "Each record supports a different stage; no stage should be inferred solely from the previous one.",
    }],
    exercise: "Match four records to four questions: Was an order submitted? Did it execute? Did settlement complete? Where is the resulting position recorded?",
    references: [references.registeredProfessionals, references.orderTypes],
  },
  {
    id: `${workflowLessonId}-authored-page-5-en`,
    title: "Build a role-aware evidence trail",
    editorialStatus: "research_completed",
    learningObjectives: [
      "Match participant questions to records held by the relevant organization.",
      "Identify missing evidence without inventing transaction details.",
      "Write a bounded conclusion about a multi-party transaction.",
    ],
    paragraphs: [
      "A participant map becomes useful when it is connected to evidence. Ask the issuer for offering terms or issuer disclosures; ask the broker for the customer's order, routing, execution, and capacity records; consult the venue's official information for its rules or market data; and examine relevant post-trade or account records for completion and holdings. These are examples rather than a guarantee that every organization holds or must provide every record. The right source depends on the claim, access rights, contract, and jurisdiction. A record request should be specific about the instrument, account, date, and transaction stage.",
      "Classify each statement as an instruction, quote, execution, settlement event, account record, contractual term, or inference. For example, “the investor entered a buy limit” is supported by an order ticket; “the investor acquired 12 shares” requires evidence of the fill and relevant post-trade records; “the issuer received funds” requires primary-offering evidence rather than a secondary market quote. When a record does not show what happened, write “not established by the available evidence.” This formulation is not evasive: it accurately identifies the boundary of the investigation and prevents a plausible story from being mistaken for a verified fact.",
      "A good conclusion names the actors and limits. It might say that a fictional investor submitted a limit order through a broker, a confirmation reported a partial fill at a stated time, and the available records do not show the remainder's status or final settlement. It should not assert that a venue rejected an order, that a dealer was the counterparty, or that securities arrived in custody unless evidence supports those claims. FINRA's investor guidance helps learners identify U.S. broker-dealer roles, but it does not reveal the confidential records of a specific firm or decide a disputed transaction.",
      "For a useful evidence request, make each item answer a defined question. Request the original order and event history to confirm the instruction; the execution report to confirm fills; routing or handling information to identify the intermediary's process; and the relevant post-trade record to establish completion or the position. Ask for the security identifier and timestamps so documents can be matched. A broad request for “all trading information” may be less useful than a precise list tied to the disputed stage.",
      "When a source is educational rather than transaction-specific, cite it for the general concept only. FINRA's public explanation can support a bounded description of broker-dealer roles or order types; it cannot prove that a named firm handled a particular customer order in a certain way. Keep citations beside the claims they support and label fictional assumptions clearly. This practice makes the conclusion reproducible and helps another reviewer see which facts still depend on private or official transaction records.",
    ],
    exercise: "Write a 120–180 word conclusion from an invented order record. Include the confirmed role, the confirmed stage, one unknown, and the next record needed.",
    references: [references.registeredProfessionals, references.finraAbout, references.orderTypes],
  },
];

const workflowQuestionsDrafts: Omit<LessonQuestion, "id">[] = [
  {
    type: "multiple-choice",
    prompt: "What does a primary-issue workflow need before a learner can claim an investor received an allocation?",
    options: [
      "Offering and allocation evidence under the applicable terms",
      "A public quote for a different security",
      "A submitted expression of interest alone",
      "A regulator's general investor guide",
    ],
    answer: "Offering and allocation evidence under the applicable terms",
    explanation: "Interest or an instruction does not prove acceptance, allocation, payment, or delivery.",
  },
  {
    type: "true-false",
    prompt: "A customer's order is already an executed trade when it is submitted.",
    answer: false,
    explanation: "An order is an instruction; execution requires a later fill or trade record.",
  },
  {
    type: "multiple-choice",
    prompt: "Which statement correctly describes a limit order?",
    options: [
      "It constrains the price if it executes but may remain unfilled",
      "It guarantees an immediate execution",
      "It guarantees settlement on a particular date in every market",
      "It establishes the issuer's net proceeds",
    ],
    answer: "It constrains the price if it executes but may remain unfilled",
    explanation: "FINRA explains the price-control and non-execution trade-off for limit orders.",
  },
  {
    type: "short-answer",
    prompt: "Name two facts needed before comparing a customer fill with a displayed quote.",
    answer: "The instrument, timestamps, quantity, units, order conditions, venue, or market context should align.",
    explanation: "A comparison based on mismatched times or quantities may not describe the market available for the order.",
  },
  {
    type: "true-false",
    prompt: "A market quote guarantees a particular execution price and quantity.",
    answer: false,
    explanation: "Quotes can change and may not represent available interest for the customer's full order.",
  },
  {
    type: "multiple-choice",
    prompt: "Which record most directly addresses whether a reported trade completed post-trade obligations?",
    options: [
      "A relevant settlement-status record",
      "The original order ticket",
      "A general stock definition",
      "A stale midpoint calculation",
    ],
    answer: "A relevant settlement-status record",
    explanation: "An order ticket describes an instruction, not completion of later obligations.",
  },
  {
    type: "multiple-choice",
    prompt: "Which sequence keeps core stages in the right order?",
    options: [
      "Instruction, possible routing or handling, execution, then post-trade completion and account recording",
      "Settlement, instruction, quote, then issuer creation",
      "Custody, quote, allocation, then order submission",
      "Execution, issuer disclosure, then customer instruction",
    ],
    answer: "Instruction, possible routing or handling, execution, then post-trade completion and account recording",
    explanation: "The exact process varies, but these stages should not be collapsed into one event.",
  },
  {
    type: "true-false",
    prompt: "An execution confirmation by itself proves the issuer received new funds.",
    answer: false,
    explanation: "A secondary execution typically transfers an existing claim between holders; primary funding requires separate evidence.",
  },
  {
    type: "short-answer",
    prompt: "What is a careful way to report a transaction fact that the available records do not establish?",
    answer: "State that it is not established by the available evidence and name the record needed to resolve it.",
    explanation: "Explicitly recording an unknown is more accurate than filling a gap with an assumption.",
  },
  {
    type: "multiple-choice",
    prompt: "Why should settlement-cycle assumptions be checked for each market?",
    options: [
      "Timing and procedures can vary by instrument, jurisdiction, market infrastructure, and current rules",
      "Every security settles identically worldwide",
      "Settlement is determined by the app's display",
      "A trade confirmation sets a universal timeframe",
    ],
    answer: "Timing and procedures can vary by instrument, jurisdiction, market infrastructure, and current rules",
    explanation: "The lesson intentionally avoids prescribing one universal settlement schedule.",
  },
];

const makeQuestions = (
  lessonId: string,
  drafts: Omit<LessonQuestion, "id">[],
): LessonQuestion[] => drafts.map((question, index) => ({
  ...question,
  id: `${lessonId}-authored-en-q${index + 1}`,
}));

export const authoredMarketParticipantsLessons: AuthoredMarketLesson[] = [
  {
    courseId,
    lessonId: participantLessonId,
    language: "en",
    pages: participantPages as AuthoredMarketLesson["pages"],
    questions: makeQuestions(participantLessonId, participantQuestionsDrafts),
  },
  {
    courseId,
    lessonId: workflowLessonId,
    language: "en",
    pages: workflowPages as AuthoredMarketLesson["pages"],
    questions: makeQuestions(workflowLessonId, workflowQuestionsDrafts),
  },
];
