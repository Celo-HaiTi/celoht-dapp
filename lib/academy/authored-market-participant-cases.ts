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
const finraReferences = [
  references.stocks,
  references.orderTypes,
  references.registeredProfessionals,
  references.finraAbout,
];

function makePage(
  lessonId: string,
  number: number,
  title: string,
  learningObjectives: string[],
  paragraphs: string[],
  exercise: string,
  pageReferences = finraReferences,
  extras: Pick<LessonPage, "examples" | "tables" | "definitions"> = {},
): LessonPage {
  return {
    id: `${lessonId}-authored-page-${number}-en`,
    title,
    editorialStatus: "research_completed",
    learningObjectives,
    paragraphs,
    exercise,
    references: pageReferences,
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

const caseLessonId = "market-foundations-and-structure-chapter-2-lesson-3";
const casePages: LessonPage[] = [
  makePage(
    caseLessonId,
    1,
    "Set up a fictional issue and identify each role",
    [
      "Separate the issuer, investor, and intermediary in a primary transaction.",
      "Distinguish stated case assumptions from verified transaction records.",
      "Identify the documents needed to confirm a participant's capacity.",
    ],
    [
      "Consider a fictional company, Harbor Instruments, that proposes to issue 1,000 common shares at $20 per share. For this exercise, the case states that a distribution firm called Summit Securities collects investor orders and that all shares are allocated and paid for at the stated price. These are assumptions written into the case, not claims about a real company or firm. The issuer creates the shares and undertakes the obligations attached to them; investors provide funds in exchange for the shares; the distribution firm performs only the specific tasks assigned in the scenario's offering documents.",
      "The basic gross subscription arithmetic is 1,000 shares multiplied by $20, or $20,000, if all shares are sold at that price and the assumed transaction completes. This figure is not net proceeds, because the case does not state any underwriting discount, professional expense, tax, or other deduction. It also does not establish that the issuer actually received the money. In a real offering, the final prospectus or offering materials, closing statement, allocation records, and payment evidence would be needed to confirm terms and amounts.",
      "Now label what each participant does rather than infer a role from a brand or job title. The issuer issues the claim; the investor subscribes; the intermediary handles distribution or orders if its agreement says so. A regulator or self-regulatory organization may set or enforce rules but does not become the buyer simply by overseeing the market. A venue may not be involved in the allocation in the same way it is involved in a later secondary trade. The case is useful because it forces the learner to map each action to evidence and to keep proposed, accepted, allocated, and completed states separate.",
      "A robust map also notes which parties are directly named and which are only implied by the process. A buyer and seller are implied by an executed secondary trade, but the case does not name their legal identities. A transfer agent or custodian might appear in an actual share issue, yet this exercise supplies no information about one. Do not add a familiar institution just to make the diagram look complete. Write “not specified” and add a question for the source that could verify the missing role. This is a research habit, not a claim that the transaction could operate without required services.",
      "A second reader should be able to reproduce the map without relying on the author's assumptions. Attach each actor to a specific verb from the case, such as “proposes,” “collects,” “subscribes,” or “oversees.” If the verb is not supplied, do not replace it with a stronger one. For example, “collects orders” does not necessarily mean “underwrites the issue” or “guarantees allocation.” This careful use of language is important because similar organizations may provide very different services under separate contracts.",
    ],
    "Create a role table for Harbor Instruments, an investor, Summit Securities, and any oversight body. Mark each role as assumed, documented, or unknown.",
    [references.stocks, references.registeredProfessionals, references.finraAbout],
    {
      examples: [{
        title: "Primary issue role map",
        illustrative: true,
        steps: [
          "The fictional issuer offers 1,000 new shares at $20 each.",
          "The scenario assigns order collection to a distribution firm and purchases to investors.",
          "The gross amount is $20,000 only under the assumptions that all shares are allocated, paid for, and sold at $20.",
        ],
        conclusion: "The arithmetic does not verify actual net proceeds, legal capacity, or closing.",
      }],
    },
  ),
  makePage(
    caseLessonId,
    2,
    "Reconcile primary cash flows and intermediary capacity",
    [
      "Calculate an issue's gross amount and apply stated cost assumptions.",
      "Distinguish a broker acting for a customer from a dealer trading as principal.",
      "Explain why a role label does not prove a specific firm's capacity.",
    ],
    [
      "Suppose the case adds a hypothetical distribution fee of 2 percent of the $20,000 gross subscription. Two percent of $20,000 is $400, leaving $19,600 under the exercise's simplified net calculation. The result is valid only if the fee is actually charged on that base and no other costs or adjustments apply. A learner should call this “case-estimated net after the stated fee,” not Harbor's verified proceeds. A real closing statement and governing agreement would determine the actual fee and cash delivered.",
      "Summit Securities is described as collecting orders, but that wording alone does not establish whether the firm acted as a broker, underwriter, placement agent, dealer, or another type of intermediary. FINRA explains that broker-dealer firms may transact for customers, for their own accounts, or both. The firm's capacity in a particular transaction depends on its agreements, disclosures, confirmations, and applicable law. Do not select a capacity merely because it seems typical or because the firm's name includes “Securities.”",
      "A broker acting as agent and a dealer acting as principal are different simplified roles. Agency brokerage generally arranges or handles a customer's transaction; principal dealing means the firm may be the other side for its own account. These descriptions do not by themselves determine the duties, fairness, or legality of a real transaction. If a firm performed both roles in a broader relationship, analyze each event separately and identify what was disclosed. The case should state the relevant capacity explicitly or leave it unknown.",
      "The hypothetical 800-share variation illustrates why the basis of a fee matters. If 800 shares at $20 are allocated, the gross is $16,000; two percent of that stated base is $320, leaving $15,680 before any other deductions. If the fee were charged on a different base, used a minimum, or were shared among providers, the arithmetic would change. In practice, the signed agreement and final account records—not a classroom percentage—determine the amounts. Always label the rate, base, units, and time period so another reader can reproduce the calculation.",
      "The intermediary can also be involved in more than one stage, which makes the capacity question especially important. A firm might distribute a new issue, maintain a customer account, and later handle a customer's resale order. The firm name may be the same while its task and compensation differ. Analyze the primary allocation and later resale as separate events, check the relevant disclosure for each, and do not assume that a role established for one transaction automatically applies to another.",
    ],
    "Recalculate the hypothetical gross and after-fee amounts if 800 shares are allocated at $20 and the 2 percent fee applies to that amount. State the assumptions.",
    [references.registeredProfessionals, references.bonds],
    {
      tables: [{
        title: "Illustrative primary-issue calculations",
        headers: ["Assumed shares allocated", "Price", "Gross amount", "2% case fee", "Case remainder"],
        rows: [
          ["1,000", "$20", "$20,000", "$400", "$19,600"],
          ["800", "$20", "$16,000", "$320", "$15,680"],
        ],
      }],
    },
  ),
  makePage(
    caseLessonId,
    3,
    "Analyze a later secondary-market order",
    [
      "Identify the buyer and seller in a resale of existing shares.",
      "Apply a sell-limit condition to a hypothetical quote.",
      "Separate the broker's handling function from the venue's role.",
    ],
    [
      "Several weeks later in the fictional case, one investor seeks to sell 40 existing Harbor shares. A separate investor is willing to buy some shares, and the first investor submits a sell-limit order at $21.10. This is now a secondary-market event: it concerns shares already issued, and the sale proceeds belong to the selling holder under the transaction arrangements rather than automatically going to Harbor. The company remains the issuer of the shares, but it is not necessarily a party to the buyer-seller exchange.",
      "Assume the broker receives the order and reports a 25-share partial execution at $21.10. The case arithmetic for that fill is 25 multiplied by $21.10, or $527.50 gross before fees. The remaining 15 shares are not accounted for by this record. They could remain open, be canceled, expire, or have another status, but the case does not say. An analyst must not multiply all 40 shares by the fill price and call the result completed proceeds unless a second record confirms the rest.",
      "The order record identifies the instruction, while the execution report describes the reported fill. The broker may route or otherwise handle the instruction; a venue or dealer may be involved in the market interaction under the assumed process. The case does not specify which venue or the firm's capacity, so those details remain unknown. FINRA's order-types guidance explains that a limit order constrains price but may not execute. That educational source supports the concept, not a claim about Harbor's actual order or Summit's real handling.",
      "If a separate report later showed the remaining 15 shares executed at $21.05, the second gross amount would be $315.75 and the combined gross from both assumed fills would be $843.25 before costs. That hypothetical follow-up still would not prove when each fill occurred, whether the same venue handled both, whether charges applied, or whether settlement completed. It demonstrates why records should preserve individual fills instead of replacing them with a single quantity and average. The average can be calculated only after the quantities, prices, and corrections are confirmed.",
      "For the initial 25-share fill, the report should be checked for a unique security identifier and a time precise enough to align with relevant market data. A company name alone may be ambiguous when share classes exist or when corporate actions change identifiers. Confirm whether the reported price is per share and whether the record includes a commission or other charge separately. These checks do not determine whether an execution was good, but they prevent arithmetic and comparison errors before that question is considered.",
    ],
    "Calculate gross proceeds for the 25-share partial fill and list two different possible statuses for the remaining 15 shares that require separate evidence.",
    [references.orderTypes, references.registeredProfessionals],
    {
      examples: [{
        title: "Partial secondary fill",
        illustrative: true,
        steps: [
          "The seller submits a 40-share limit order at $21.10.",
          "The assumed execution report shows 25 shares filled at $21.10: 25 × $21.10 = $527.50 gross.",
          "The report does not determine the status of the other 15 shares.",
        ],
        conclusion: "The executed quantity, open remainder, costs, and settlement must be checked separately.",
      }],
    },
  ),
  makePage(
    caseLessonId,
    4,
    "Follow the order through evidence and post-trade records",
    [
      "Match participant questions to the record that can answer them.",
      "Distinguish execution, settlement, and account-position evidence.",
      "Identify the unknowns in a fictional multi-party transaction.",
    ],
    [
      "A complete participant analysis asks different organizations for different records. Harbor's offering documents can describe the share terms; Summit's customer order history can show the investor's instruction and changes; the execution report can support the 25-share fill; and an account or custody statement can show how the resulting position is recorded. If the scenario involves a venue, its rules or market data may help explain how eligible orders interacted, but the case supplies no venue identifier. None of these documents should be substituted for another just because they are all associated with one security.",
      "After execution, clearing and settlement processes address the obligations created by the trade, while custody or account records address asset safekeeping and recording. The exact institutions and rules depend on the security and jurisdiction. This lesson does not assume a particular settlement cycle or service provider. A trade confirmation supports the reported execution; it does not, by itself, prove that all resulting obligations completed or that the remaining 15 shares sold. A final account display may summarize a position without showing every routing or matching detail.",
      "Record inconsistencies in sequence rather than choosing whichever screen looks most conclusive. If an order history says 40 shares were submitted, a confirmation says 25 were executed, and the statement later shows a different quantity, note each source and timestamp and ask the responsible provider to reconcile them. Do not infer fraud, error, or final ownership from a partial snapshot. A careful conclusion can state exactly what the evidence supports and what follow-up is necessary to identify the remaining order, costs, settlement status, or final position.",
      "A useful evidence log records the document name, issuing organization, account or security identifier, relevant date, and exact field used. It should also indicate whether the document is preliminary, corrected, or final. This provenance makes it possible to distinguish a genuine contradiction from two records that describe different moments. If a provider's statement is summarized or copied into a spreadsheet, preserve a link to the original record and avoid silently changing units. The purpose is to let another reviewer repeat the reasoning, not to create a more authoritative-looking substitute.",
      "When asking a provider for clarification, state the discrepancy neutrally: identify the order quantity, reported fill, later statement quantity, and timestamps, then ask what the records mean. Avoid accusing a firm before establishing whether the difference reflects partial execution, settlement timing, a correction, or a display delay. Keep copies of the original records and note the response date. This is a general evidence-management exercise, not legal advice about complaint deadlines or required retention rules.",
    ],
    "Prepare a four-row evidence plan for offering terms, original order, execution, and account position. Name the likely record source and the claim it can support.",
    [references.orderTypes, references.registeredProfessionals, references.finraAbout],
  ),
  makePage(
    caseLessonId,
    5,
    "Write a bounded conclusion from the participant map",
    [
      "Summarize the fictional case without turning assumptions into facts.",
      "Distinguish direct issuer financing from a secondary resale.",
      "Name the evidence needed to resolve outstanding questions.",
    ],
    [
      "A defensible case summary might say: under the exercise assumptions, Harbor's proposed issue of 1,000 shares at $20 implies $20,000 gross; if the stipulated 2 percent fee applies and no other adjustments exist, the simplified remainder is $19,600. Later, the assumed execution report for 25 existing shares at $21.10 implies $527.50 gross for the selling investor. These are separate calculations from separate stages. The secondary fill does not add proceeds to the original issuer calculation, and neither calculation verifies a real-world event.",
      "The summary should also identify unknowns. The case does not provide final offering documents, a closing statement, Summit's capacity or full agreement, the venue, the remaining order status, transaction costs on the resale, or evidence that settlement completed. These omissions do not automatically indicate a problem; they set the boundary for the conclusion. If a reader asks whether the seller received $844 for all 40 shares, the available partial-fill record is insufficient. The answer should request evidence for the other 15 shares and any additional costs.",
      "Finally, cite sources according to what they actually support. FINRA's public descriptions can explain U.S. broker-dealer roles, stock concepts, and order-type trade-offs. They do not authenticate the fictional company, prove an allocation, expose a particular intermediary's routing, or determine a customer's legal rights. A strong answer keeps the case assumptions, arithmetic, reported transaction facts, and inferences in separate sentences. This approach makes the reasoning auditable and avoids converting a teaching scenario into financial advice or a claim about an actual issuer.",
      "Before finalizing the note, check that every amount has a unit and a stage: $20,000 is a conditional primary gross amount; $19,600 is conditional after the assumed fee; $527.50 is a reported secondary partial-fill gross. Do not total them as if they were all cash received by the same party. Harbor, Summit, the selling holder, and any buyer occupy different positions in the flow. A reader should be able to trace each number back to its input and see which document would be needed to convert an assumption into a verified event.",
      "Finally, make the scope visible at the start of the note: the case is fictional, the example uses U.S. securities vocabulary, and the calculations depend on stated assumptions. If the note is reused in another jurisdiction or product context, review the concepts and rules rather than copying the terminology automatically. An academically useful case note should explain its boundaries as clearly as its conclusion. That protects readers from mistaking a simplified example for a complete account of a real offering or customer dispute.",
    ],
    "Write a 150–220 word case conclusion that includes the gross calculations, one confirmed role, two unknowns, and the records needed to resolve them.",
    [references.stocks, references.orderTypes, references.registeredProfessionals],
  ),
];

const caseQuestions: Omit<LessonQuestion, "id">[] = [
  {
    type: "number",
    prompt: "What is the gross amount for 1,000 newly issued shares at $20 each?",
    answer: 20000,
    explanation: "1,000 × $20 = $20,000, assuming all shares are allocated and paid for at that price.",
  },
  {
    type: "number",
    prompt: "Under the case's 2% fee assumption, what is the remainder after a $400 fee on $20,000 gross?",
    answer: 19600,
    explanation: "$20,000 − $400 = $19,600 under the stated simplified assumptions, not verified net proceeds.",
  },
  {
    type: "multiple-choice",
    prompt: "Who generally receives the proceeds from a secondary sale of existing shares?",
    options: ["The selling holder", "The issuer automatically", "The regulator", "The original distributor in every case"],
    answer: "The selling holder",
    explanation: "A secondary trade transfers an existing security between holders; it does not automatically fund the issuer.",
  },
  {
    type: "number",
    prompt: "What is the gross amount of a 25-share fill at $21.10 per share?",
    answer: 527.5,
    explanation: "25 × $21.10 = $527.50 gross before any costs.",
  },
  {
    type: "true-false",
    prompt: "A 25-share partial fill proves that all 40 shares in the sell order were executed.",
    answer: false,
    explanation: "The record supports only the reported 25-share fill; the remaining quantity needs separate status evidence.",
  },
  {
    type: "multiple-choice",
    prompt: "Which record most directly supports the reported quantity and price of an execution?",
    options: ["The execution report or trade confirmation", "The issuer's general stock description", "A proposed offering announcement", "A regulator's mission statement"],
    answer: "The execution report or trade confirmation",
    explanation: "A transaction-specific execution record supports the reported fill; other records answer different questions.",
  },
  {
    type: "true-false",
    prompt: "A generic firm name containing “Securities” proves that the firm acted as a broker in the case.",
    answer: false,
    explanation: "Capacity must be established from the transaction, agreements, disclosures, and applicable rules.",
  },
  {
    type: "multiple-choice",
    prompt: "What does the case's $19,600 after-fee calculation represent?",
    options: [
      "A conditional result under the 2% fee assumption, before any omitted adjustments",
      "Verified cash received by Harbor",
      "The proceeds from the later secondary trade",
      "A guaranteed investor return",
    ],
    answer: "A conditional result under the 2% fee assumption, before any omitted adjustments",
    explanation: "The exercise supplies a simplified fee assumption but no real closing or complete cost evidence.",
  },
  {
    type: "short-answer",
    prompt: "Name one document that could clarify Summit's capacity in the primary issue.",
    answer: "The offering documents, distribution agreement, customer disclosures, or transaction confirmation could clarify the stated capacity.",
    explanation: "A firm's role should be established from transaction-specific agreements and disclosures, not its name alone.",
  },
  {
    type: "short-answer",
    prompt: "Why is the actual settlement status unknown in this case?",
    answer: "The case provides an assumed partial execution but no settlement or final account record.",
    explanation: "Execution and settlement are different stages and require different evidence.",
  },
];

const exerciseLessonId = "market-foundations-and-structure-chapter-2-lesson-4";
const exercisePages: LessonPage[] = [
  makePage(
    exerciseLessonId,
    1,
    "Define the case question and inventory the actors",
    [
      "Frame a market-participant question before collecting evidence.",
      "Identify the issuer, investor, intermediary, and possible service providers.",
      "Separate confirmed case facts from assumptions and open questions.",
    ],
    [
      "This practical exercise uses a wholly fictional case. Cedar Workshop plans to issue 600 shares at $15 each. A firm called Meridian Brokerage is described in a short case note as receiving one investor's order. Later, a second note reports that the investor attempted to sell 30 existing shares with a sell limit of $16.20, and a third note says 18 shares were filled at that price. The case contains no actual customer, market, issuer, or firm records. Treat these statements as exercise inputs rather than claims about real securities activity.",
      "Before calculating or evaluating anything, write the question you need to answer. “Who participated?” is broader than “Who received the investor's order?” or “What evidence proves settlement?” Then list each actor named in the notes and the function the case explicitly assigns. Cedar is the issuer in the proposed primary issue; Meridian received an order in the secondary scenario; the investor submitted or held the shares; a buyer must exist for any reported sale. A venue, dealer, clearing institution, custodian, or regulator may be relevant, but the case has not yet identified which specific organization performed those roles.",
      "Mark each entry as stated fact, calculation, inference, or unknown. Do not treat the company's future issue as complete because it is described as a plan. Do not assume Meridian acted as agent or principal because it is called a brokerage firm. Do not infer that the unfilled 12 shares remain open, were canceled, or settled. This classification keeps the research task narrow and helps prevent an attractive story from replacing missing evidence.",
      "For this exercise, use a confidence label only when you can explain its basis. “Stated in the case” means the exercise supplies the detail; it does not mean that detail has been independently verified in a real transaction. “Calculated” means arithmetic follows from named inputs. “Inferred” means a conclusion is drawn from several facts and should be defended. “Unknown” means the evidence does not answer the question. Keep these categories in separate columns, because merging a stated assumption with an independently verified fact is a common source of false certainty.",
      "One way to test the actor inventory is to remove a named firm and ask whether the process still describes a function or only a brand. “Order was received” describes a recorded event; “the order was routed to an exchange” adds a destination that the case never stated. If a classmate adds that detail, ask which source supports it. The objective is not to make the case sound realistic by filling gaps; it is to identify exactly what additional evidence would make a more detailed account possible.",
    ],
    "Complete an actor inventory with columns for name, stated function, transaction stage, evidence provided, and unknowns.",
    [references.stocks, references.registeredProfessionals],
    {
      examples: [{
        title: "Exercise actor inventory",
        illustrative: true,
        steps: [
          "Cedar Workshop is identified as the proposed issuer.",
          "Meridian Brokerage is identified only as receiving an investor order.",
          "The venue, counterparty capacity, settlement provider, and remaining-order status are not supplied.",
        ],
        conclusion: "Record the named role and leave unspecified functions unknown until evidence is provided.",
      }],
    },
  ),
  makePage(
    exerciseLessonId,
    2,
    "Trace the primary-issue amount and verify assumptions",
    [
      "Calculate gross primary subscription under the case conditions.",
      "Identify the distinction between an announced issue and completed funding.",
      "Specify evidence for allocation, costs, and funds received.",
    ],
    [
      "The first calculation is 600 proposed shares multiplied by $15 per share, which equals $9,000 gross if every share is allocated, sold at that price, and paid for. That “if” clause is essential. The case says Cedar plans to issue shares; it does not provide a final offering document, subscription record, allocation notice, closing statement, or proof of cash receipt. Therefore, the only supported numeric result is a hypothetical gross amount based on the stated plan. Do not report that Cedar actually raised $9,000.",
      "If a later document states that only 450 shares were allocated at $15, the conditional gross amount for those shares is $6,750. If a hypothetical 1.5 percent fee applies to that amount, the fee would be $101.25 and the simplified remainder would be $6,648.75 before any other charges. These extra figures are calculation practice, not additions to the original case facts. A learner must label them as “if” scenarios and avoid presenting assumed charges as actual transaction costs.",
      "To verify the primary transaction, request documents that address the relevant stage: current offering terms for price and quantity; order or subscription records for investor instructions; allocation records for acceptance; closing and cash records for completion and issuer proceeds. The entity that prepared or distributed documents may differ from the legal issuer or the party receiving funds. Read the actual roles and signature blocks. A press statement or product page can provide context, but it may not establish final amounts, deductions, or settlement.",
      "Use the alternative 450-share calculation as a check on the model: 450 × $15 is $6,750; 1.5 percent of $6,750 is $101.25; the simplified remainder is $6,648.75. These figures are internally consistent only if the stated allocation and fee basis are correct. A real offering may contain minimum charges, other expenses, revised terms, or tax treatment not represented here. The evidence plan should therefore request the final version of the relevant agreement and statement, not rely on an early estimate. Label all three amounts as exercise calculations until records confirm them.",
      "Keep calculations in a separate worksheet from the evidence log. The worksheet should show the input, formula, unit, result, and assumption for each row; the evidence log should show the source and status of each input. A numeric answer can be correct while its interpretation is unsupported. For example, $9,000 is valid multiplication but not proof that Cedar closed an issue or retained that amount. This separation helps reviewers distinguish arithmetic mistakes from evidence gaps and makes revisions easier if a later record changes the inputs.",
    ],
    "Show the $9,000 arithmetic and list three records needed to establish whether Cedar actually received proceeds.",
    [references.stocks, references.registeredProfessionals],
    {
      tables: [{
        title: "Calculation versus verification",
        headers: ["Question", "Exercise result", "Evidence still needed"],
        rows: [
          ["600 shares at $15", "$9,000 conditional gross", "Final allocation and closing evidence"],
          ["450 shares at $15", "$6,750 conditional gross", "Record that only 450 were accepted and paid"],
          ["1.5% of $6,750", "$101.25 assumed fee", "Agreement and actual fee statement"],
        ],
      }],
    },
  ),
  makePage(
    exerciseLessonId,
    3,
    "Analyze the partial secondary execution",
    [
      "Calculate the reported fill without counting the unexecuted remainder.",
      "Identify the price condition of the sell-limit instruction.",
      "Request evidence for the order's remaining status and counterparty.",
    ],
    [
      "The case reports that 18 shares were filled at $16.20. The gross amount of that reported partial execution is 18 multiplied by $16.20, or $291.60 before costs. The original sell order was for 30 shares, so 12 shares are not covered by the reported fill. The case does not provide the order's current status, whether a second execution occurred, whether the order was canceled or expired, or whether the reported trade settled. The correct record should preserve those as unknown rather than calculating all 30 shares as sold.",
      "A sell-limit instruction specifies a minimum sale price if an execution occurs, under the order's terms. It does not ensure the market will provide a buyer at that price or that the full quantity will execute. FINRA's order-types guidance describes this price-versus-execution trade-off for securities orders. The case supplies a reported fill at the limit, but does not explain where the order interacted, who was the counterparty, how the broker handled it, or whether additional fees applied. None of those details should be invented.",
      "For review, request the complete order-event history, execution confirmation, security identifier, timestamps, quantity and price for each fill, and the final remainder status. If the question concerns settlement, obtain the applicable post-trade or account-position evidence as well. If the question concerns execution quality, gather aligned market data and order conditions instead of comparing the fill with a different time's quote. The evidence request should match the question; a single partial-fill message cannot answer every issue.",
      "The sell limit at $16.20 also provides a way to test language. It is accurate to say the reported 18-share fill occurred at the stated limit in this fictional case. It is not accurate to say the whole order was “sold at $16.20” unless the remaining 12 shares are documented. Nor does an execution at a limit price establish that this was the best available result; that would require a defined comparison standard and time-aligned market data. Be exact about the event before judging its quality.",
      "If the order history showed that the remaining 12 shares were canceled before any additional fill, the final sold quantity would remain 18; if it showed another execution, the total would change. Both possibilities are compatible with the original exercise note. The correct answer therefore asks for the final event sequence rather than choosing a likely outcome. In practical work, cancellation requests and confirmations can have their own timing, so the exact event record matters when reconstructing the final order state.",
    ],
    "Calculate the 18-share gross amount. Then list the exact missing quantity and two possible records that could determine its status.",
    [references.orderTypes, references.registeredProfessionals],
    {
      examples: [{
        title: "Partial-fill arithmetic",
        illustrative: true,
        steps: [
          "Submitted quantity: 30 shares.",
          "Reported filled quantity: 18 shares at $16.20.",
          "Gross reported fill: 18 × $16.20 = $291.60; unaccounted quantity: 30 − 18 = 12 shares.",
        ],
        conclusion: "The arithmetic establishes neither the final status of 12 shares nor settlement.",
      }],
    },
  ),
  makePage(
    exerciseLessonId,
    4,
    "Match investigation questions to participant records",
    [
      "Choose a record source suited to a question about each transaction stage.",
      "Distinguish transaction evidence from general investor education.",
      "Avoid declaring wrongdoing when facts are incomplete.",
    ],
    [
      "A practical evidence plan begins with the claim. To ask whether Cedar offered 600 shares at $15, examine offering terms. To ask whether the investor's instruction reached Meridian, examine the order ticket and event history. To ask whether 18 shares executed at $16.20, examine the transaction confirmation and any correction notices. To ask whether the remaining 12 shares were canceled or remained open, examine the final order status. To ask whether the investor's account reflects the completed position, consult the relevant account or custody record. These sources are not interchangeable.",
      "General education sources help define a broker, order type, or securities instrument. They do not establish what Cedar, Meridian, or the fictional investor actually did. A case note may report facts for exercise purposes, but outside a fictional problem a learner should check whether a record is primary, current, complete, and attributable to the relevant account or security. If sources conflict, capture the dates and definitions used. Do not assume one document is wrong without understanding whether it describes a different stage or was later superseded.",
      "The exercise asks for evidence analysis, not a verdict. A missing venue name or remaining-order record is an information gap, not proof of improper handling. If a participant's role is ambiguous, ask for the governing agreement or disclosure. If a number is inconsistent, request the underlying calculation and source data. If a legal duty is at issue, consult the authoritative regulator or qualified professional for the applicable jurisdiction. Keep conclusions proportional to the evidence and avoid personal investment advice.",
      "When evaluating the answer matrix, check whether each source is capable of supporting the stated conclusion. An offering document can describe terms but may not prove that the investor's cash cleared. A broker's order history can show recorded instructions but may not establish final custody. A general FINRA page can explain a market concept but cannot confirm what Meridian did. A final account statement can show a position but may not explain how the broker routed the order. The matrix is complete only when it records both what a source can support and what remains beyond its scope.",
      "The exercise can be graded with four criteria: accurate role labels, reproducible arithmetic, evidence matched to the question, and explicit limits. A polished conclusion that omits an unknown should not receive full credit merely because it reads confidently. Conversely, a learner who identifies that a record is missing has made progress if they explain what can still be concluded and what would resolve the gap. This approach rewards disciplined research rather than guessing the intended narrative.",
    ],
    "Build an evidence matrix with five questions from this case. For each, identify the likely source and one claim the source cannot prove alone.",
    [references.finraAbout, references.registeredProfessionals, references.orderTypes],
  ),
  makePage(
    exerciseLessonId,
    5,
    "Write a concise participant-aware case note",
    [
      "Report the supported calculations and label the assumptions.",
      "State open questions without implying an unverified outcome.",
      "Identify the next evidence source for each unresolved point.",
    ],
    [
      "A concise case note should name the proposed issuer, investor, and intermediary, then state what is documented about each. It can calculate $9,000 conditional gross for the proposed 600 shares at $15, but must say the case does not establish completion or actual issuer proceeds. It can calculate $291.60 gross for the reported 18-share fill at $16.20, but must not claim all 30 shares were sold. The arithmetic is helpful only when the transaction stage and quantity are visible beside it.",
      "The note should avoid unsupported role assignments. Meridian's description as a brokerage firm does not establish whether it acted as broker, dealer, placement agent, or in another capacity for each event. No specific venue or clearing provider is named. The 12-share remainder, fees, settlement status, and final account position are also unknown. A precise note lists these gaps rather than filling them with industry convention. If further records become available, update the analysis while preserving the original and revised status.",
      "Finish with a prioritized request: obtain final offering and closing records to verify the proposed issue; obtain Meridian's complete order and execution history to resolve the partial fill and remainder; obtain account or post-trade evidence to establish settlement and recorded holdings. If any requested document cannot be accessed, say so. This method produces a useful audit trail without claiming that the scenario is a real investment, a recommendation, or proof of misconduct.",
      "A concise note can be checked sentence by sentence. Underline each factual statement and identify its source; circle each calculation and write the formula; mark each inference and state why it follows; bracket each unknown and name the next record. Remove words such as “guaranteed,” “best,” or “violated” unless a suitable standard and evidence support them. This review method makes the report easier to audit and helps the writer correct hidden assumptions before sharing the conclusion.",
      "A final quality check should also ensure the note does not disclose private account details unnecessarily. In real work, use approved procedures for handling customer information and share only what the recipient needs. The fictional classroom case contains no personal data, but the evidence habits transfer to settings where records are confidential. Privacy, accuracy, and clear role identification are complementary parts of responsible market analysis rather than separate afterthoughts.",
      "Keep a copy of the final note with its sources and version date so later reviewers can see which facts were available at the time. If new records arrive, add a dated revision instead of silently overwriting the earlier conclusion. This is especially helpful when the order history or account record is corrected after an initial report.",
    ],
    "Write a 120–180 word case note containing one primary calculation, one execution calculation, three unknowns, and a targeted evidence request.",
    [references.stocks, references.registeredProfessionals, references.orderTypes],
  ),
];

const exerciseQuestions: Omit<LessonQuestion, "id">[] = [
  {
    type: "number",
    prompt: "What is the conditional gross amount for 600 shares at $15 each?",
    answer: 9000,
    explanation: "600 × $15 = $9,000, assuming all shares are allocated and paid for at that price.",
  },
  {
    type: "number",
    prompt: "What is the gross amount for 18 shares filled at $16.20 each?",
    answer: 291.6,
    explanation: "18 × $16.20 = $291.60 before any costs.",
  },
  {
    type: "number",
    prompt: "How many shares of the 30-share sell order are not covered by the reported 18-share fill?",
    answer: 12,
    explanation: "30 submitted minus 18 reported filled equals 12 shares whose status is not provided.",
  },
  {
    type: "true-false",
    prompt: "The planned primary issue proves Cedar actually received $9,000.",
    answer: false,
    explanation: "The case lacks final allocation, closing, and cash evidence; $9,000 is conditional gross arithmetic.",
  },
  {
    type: "multiple-choice",
    prompt: "What does a sell-limit order specify?",
    options: [
      "A minimum acceptable sale price if an execution occurs",
      "A guaranteed buyer for the full quantity",
      "The issuer's net proceeds",
      "The final settlement status",
    ],
    answer: "A minimum acceptable sale price if an execution occurs",
    explanation: "The price condition does not guarantee that any or all of the order will execute.",
  },
  {
    type: "multiple-choice",
    prompt: "Which record is most relevant to determining the remaining 12-share order status?",
    options: [
      "The broker's complete order-event history or final order-status record",
      "The issuer's stock definition",
      "A general regulatory mission statement",
      "The original planned issue amount",
    ],
    answer: "The broker's complete order-event history or final order-status record",
    explanation: "The order history can show whether the remainder stayed open, was canceled, expired, or otherwise changed.",
  },
  {
    type: "true-false",
    prompt: "A missing venue identifier proves the broker mishandled the order.",
    answer: false,
    explanation: "A missing record is an information gap; it does not by itself establish misconduct.",
  },
  {
    type: "multiple-choice",
    prompt: "Which source can establish the actual terms and closing of a primary issue most directly?",
    options: [
      "Final offering and closing records",
      "A secondary quote",
      "A generic order-types guide",
      "A user interface button",
    ],
    answer: "Final offering and closing records",
    explanation: "Primary issue terms and completion require transaction-specific offering and closing evidence.",
  },
  {
    type: "short-answer",
    prompt: "Why should Meridian's exact capacity remain unknown in the case?",
    answer: "The case only says it received the order and provides no agreement, disclosure, confirmation, or record establishing its capacity.",
    explanation: "A firm description alone does not prove whether it acted as agent, principal, placement agent, or another capacity.",
  },
  {
    type: "short-answer",
    prompt: "What should a learner do when a record does not resolve a transaction stage?",
    answer: "State that the stage is not established, identify the missing evidence, and request the relevant transaction-specific record.",
    explanation: "A bounded conclusion is more reliable than inventing the missing event.",
  },
];

const knowledgeLessonId = "market-foundations-and-structure-chapter-2-lesson-5";
const knowledgePages: LessonPage[] = [
  makePage(
    knowledgeLessonId,
    1,
    "Test role distinctions without relying on titles",
    [
      "Classify issuer, investor, intermediary, venue, and oversight functions.",
      "Use transaction evidence rather than titles to determine a participant's role.",
      "Recognize when one firm can perform multiple capacities.",
    ],
    [
      "A participant-role assessment begins with the action and the stage. An issuer creates or offers the financial claim; an investor acquires or transfers an interest; a broker may act for customers; a dealer may trade for its own account; and a venue provides a system where trading interests can interact. A clearing, settlement, or custody provider can support later processes, while regulators and self-regulatory organizations oversee defined parts of the market. These are broad teaching descriptions, not legal determinations for every product or jurisdiction.",
      "Names and titles are weak substitutes for evidence. A firm branded as a brokerage may provide several services, and a professional may be registered in more than one capacity. A “market” label on an app does not prove that the app itself matched an order. The same corporate group may operate different businesses under different agreements. For a real event, inspect the account documents, transaction confirmation, order record, disclosure, official registration record, and applicable rules. If the case omits these, a careful answer reports the role as unknown.",
      "FINRA's public information identifies its supervisory responsibilities for member broker-dealers and explains the roles of registered financial professionals in its U.S. framework. Those sources are appropriate for general definitions within that scope; they do not prove a specific firm's capacity or behavior. The assessment rewards a distinction between a sourced definition and a transaction-specific fact. Avoid broad claims like “all brokers do X” or “the regulator guarantees Y”; specify the role, source, jurisdiction, and evidence.",
      "For example, “FINRA describes its supervision of member broker-dealers” is a statement about FINRA's published role, while “this particular trade complied with every applicable rule” is a transaction-specific legal conclusion. The latter requires facts about the firm, customer, instrument, order, jurisdiction, and governing standard. A database entry may confirm that a professional appears in a registration record at a given time, but it does not by itself establish the advice given or the merits of a customer's position. Keep the scope of each answer visible.",
      "Check the date of the source as well as its publisher. Rules, registrations, products, and firm relationships can change, so a saved page or old search result may not describe the current situation. For an educational definition, a stable official page may be sufficient; for a current transaction or legal question, consult current primary material and the responsible authority. The assessment does not ask learners to provide legal advice. It asks them to recognize when a general definition no longer answers the question being asked.",
    ],
    "Classify four fictional actors by function and note one fact that remains unknown for each.",
    [references.registeredProfessionals, references.finraAbout],
    {
      definitions: [
        { term: "Capacity", explanation: "The role in which an organization or professional acts in a particular service or transaction." },
        { term: "Evidence boundary", explanation: "The limit on what a source or record can support about a claim." },
      ],
    },
  ),
  makePage(
    knowledgeLessonId,
    2,
    "Check funding flows and market-stage logic",
    [
      "Distinguish primary issuer funding from secondary holder-to-holder transfers.",
      "Identify the transaction stage associated with a number.",
      "Reject unsupported claims about proceeds or ownership.",
    ],
    [
      "A numerical answer is incomplete if it does not identify the transaction stage. New securities sold in a completed primary offering can provide funds to an issuer under the offering terms. A later sale of an existing security generally transfers cash from buyer to selling holder through the transaction and settlement arrangements. That resale may affect market observations or future financing conditions, but it is not automatically new issuer proceeds. To make a direct funding claim, identify the issue, price, quantity, completion evidence, and deductions.",
      "Consider a fictional issue of 400 shares at $25. Its conditional gross amount is $10,000 if all shares are sold at that price and payment completes. A later resale of 12 existing shares at $24.50 implies $294 gross for that assumed transaction. The first figure concerns the proposed or completed issue; the second concerns a secondary transfer. Neither amount proves net proceeds, settlement, tax consequences, or the future value of the security. Calculations must keep units and assumptions visible.",
      "A common assessment error is to multiply a submitted order's entire quantity by a price after only a partial fill is reported. Another is to apply a secondary price to the primary issue without evidence that the issuer accepted that price. A third is to call gross proceeds “net” without listing costs. Correct the reasoning by returning to the record: what quantity and price were executed, which party paid, and which stage is documented? If any answer is missing, do not use a more complete-sounding label.",
      "Try a sensitivity check without changing the original case: if only 350 of the 400 shares were allocated at $25, the conditional gross amount would be $8,750 rather than $10,000. If the 12-share resale were reported at a different price, its gross value would also change. The exercise makes clear that a calculation is only as stable as its quantity and price inputs. Do not update an original record with a hypothetical alternative; label the scenario explicitly and keep it separate from the case's stated facts.",
      "For a written response, identify whether your number is a face amount, order value, gross executed value, fee, or estimated remainder. These labels prevent a reviewer from mistaking one measure for another. Show the unit beside each figure and retain adequate decimal precision until the applicable rounding convention is known. When the contract or record does not state the convention, say what convention the exercise uses. Numerical clarity is part of participant analysis because cash flows connect roles across each stage.",
    ],
    "Explain why a proposed $10,000 issue calculation and a $294 resale calculation do not describe the same cash flow.",
    [references.stocks, references.bonds],
  ),
  makePage(
    knowledgeLessonId,
    3,
    "Evaluate order handling and execution claims",
    [
      "Distinguish an instruction, quote, execution, and settlement record.",
      "Apply the price and execution trade-off of a limit order.",
      "Identify aligned data needed for an execution comparison.",
    ],
    [
      "An order is a customer's instruction with a side, security, quantity, price conditions, and duration. A quote is market information under stated conditions. An execution report records a fill or trade. Settlement and account records address later completion and position recording. These stages are connected but distinct. A broker's receipt of an instruction does not prove a venue received it; a quote does not prove an execution; a reported fill does not necessarily establish final settlement. For each claim, use the relevant transaction-specific record.",
      "FINRA's order-types explanation describes the basic market-versus-limit trade-off: a market order may prioritize execution while leaving price uncertain, whereas a limit order sets a price constraint but may remain unfilled. An order can fill only partially, at multiple prices, or not at all. The correct analysis records each fill's instrument identifier, quantity, price, timestamp, and status. A single average price can summarize arithmetic but does not by itself establish execution quality, available alternatives, or suitability.",
      "Before comparing a fill to a quote, align the data. Use the same instrument, time window, side, quantity context, units, venue or market information, and order conditions. A stale midpoint is not necessarily an executable benchmark. A reported difference can motivate a question but does not alone prove poor handling. If a source lacks timestamps or size, state the limitation and request the full record. This check is about evidence quality, not choosing a market strategy or making a recommendation.",
      "If an order receives several fills, preserve the individual records and verify whether any correction or cancellation changed them. A weighted average can be calculated by summing price times quantity for each confirmed fill and dividing by total confirmed quantity. That summary does not show the price available for an unexecuted remainder and does not establish whether the outcome met a legal or contractual standard. A numerical average is a descriptive tool, not a verdict. The analyst should state its inputs and the question it is intended to answer.",
      "A benchmark must also match the order's side and size. The best displayed bid is relevant to a possible sale and the best displayed ask to a possible purchase, but neither proves execution for the whole order. If a dataset reports aggregated trades without order conditions, it may not answer why one customer received a particular fill. Document data limitations before drawing comparisons. This lesson tests method and vocabulary; it does not instruct a learner to choose a market order, limit order, or trading venue.",
    ],
    "List five fields that should align before comparing a customer execution to a market quote.",
    [references.orderTypes, references.registeredProfessionals],
    {
      examples: [{
        title: "Test a quote-to-fill comparison",
        illustrative: true,
        steps: [
          "A report states a fill for a named security, side, quantity, price, and timestamp.",
          "A quote record is checked for the same instrument, time, side, size context, and units.",
          "Any missing field is recorded before drawing a conclusion about execution quality.",
        ],
        conclusion: "Aligned records can support a bounded comparison, but do not alone prove suitability or misconduct.",
      }],
    },
  ),
  makePage(
    knowledgeLessonId,
    4,
    "Assess oversight and jurisdiction carefully",
    [
      "Describe what oversight can and cannot establish.",
      "Keep FINRA's stated U.S. role within its applicable scope.",
      "Select authoritative sources for product- and jurisdiction-specific questions.",
    ],
    [
      "Oversight organizations can write, supervise, examine, monitor, or enforce rules within an assigned scope. They are not necessarily counterparties to customer trades and do not guarantee that every investment is safe, every participant complies, or every loss will be recovered. FINRA describes itself as a self-regulatory organization for member broker-dealers operating under SEC oversight and lists functions related to member supervision and investor protection. That is a U.S. securities context, not a universal description of all market authorities.",
      "The correct regulator or rule set can depend on the product, activity, customer, location, and the entity involved. A stock transaction, a futures contract, an insurance product, and a bank deposit can be governed by different frameworks. Do not apply a familiar acronym to an unfamiliar product without checking an official source. If several authorities appear relevant, describe the uncertainty and seek current jurisdiction-specific guidance. A general investor education page can explain a concept but may not determine legal rights in an individual dispute.",
      "A database or registration search is useful evidence of recorded status within the database's scope and date. It does not provide a complete assessment of a professional's future conduct, the suitability of an investment, or the outcome of a complaint. Confirm the person's identity and legal entity, read the record, and understand what it covers. Keep the date of access and any limitations visible. The knowledge check rewards accurate scope more than confident but overbroad statements.",
      "When a question crosses borders or product categories, first identify the legal entity and service rather than assuming a single regulator covers the entire relationship. A brokerage group may provide securities services through one entity and other financial products through another. Official registration records and disclosures can help distinguish these relationships, but an introductory course cannot resolve every jurisdictional question. Ask which rule applies to the specific activity and confirm it from the authority with current responsibility. If that cannot be determined, report that limitation rather than guessing.",
      "A jurisdiction check should record the date, product classification, location of the provider, location of the customer, and the activity under review. Those facts can affect which authority and rules are relevant. Do not conclude that a service is regulated or unregulated simply because one search tool returns a result or no result. Check the search tool's stated coverage and follow its guidance to other authorities when appropriate. The lesson's source is a U.S. example and should be labeled that way in any answer.",
    ],
    "Write one claim that a general FINRA page supports and one transaction-specific claim it cannot establish.",
    [references.finraAbout, references.registeredProfessionals],
  ),
  makePage(
    knowledgeLessonId,
    5,
    "Synthesize a participant-aware conclusion",
    [
      "Combine role, stage, source, and uncertainty in a short conclusion.",
      "Name the next record needed to resolve an open participant question.",
      "Avoid investment recommendations or unsupported legal conclusions.",
    ],
    [
      "A strong conclusion uses precise verbs and bounded claims: an investor submitted an instruction; a broker record reports a partial fill; a later account statement records a position; the available evidence does not establish the remainder's status. It names the source and date for each fact and separates calculation from observation. It does not claim that a venue rejected an order, a dealer took the other side, or a regulator approved the transaction unless the evidence and authority support that statement. Unknowns should remain visible.",
      "The next research step should be tied to the unresolved question. Ask the broker for the complete order-event history if the concern is routing or the unfilled balance; consult the offering documents if the concern is primary terms; check relevant post-trade or account records if the concern is settlement or custody; and consult the official authority if the issue is jurisdiction or a rule. Access rights and record availability vary, so phrase requests carefully and avoid promising what an organization must disclose without verifying the applicable framework.",
      "The chapter's central skill is not memorizing organization names; it is mapping who did what, at which stage, under what capacity, and according to which record. FINRA's investor materials support several U.S. securities definitions and explain some intermediary roles. They do not replace primary documents or account-specific evidence. A complete answer shows its assumptions, arithmetic, source scope, and unresolved questions. It should educate and invite verification, not recommend a trade or claim that a fictional scenario predicts a real outcome.",
      "Before submitting a reflection, verify that the role distinction is accurate, the fact is traceable, the unknown is genuinely unresolved, and the requested record could answer it. A useful answer does not need to name every institution in a real market; it needs to avoid inventing institutions that the case does not identify. Use precise, neutral language and cite the source close to the statement it supports. These habits make the knowledge check transferable to later chapters on venues, instruments, order priority, liquidity, clearing, and market integrity.",
      "The final reflection should also say what would change your conclusion. If a complete order history showed another fill, update the executed quantity; if closing records documented different offering terms, recalculate the primary amount; if the official rules established a different jurisdiction, revise the scope. A conclusion that states its revision conditions is easier to audit and less likely to overstate certainty. It demonstrates that a market-participant map is a working analytical tool, not a fixed story built from incomplete evidence.",
    ],
    "Write a 100–150 word reflection that names one role distinction, one supported fact, one remaining unknown, and the record needed next.",
    [references.stocks, references.orderTypes, references.registeredProfessionals, references.finraAbout],
  ),
];

const knowledgeQuestions: Omit<LessonQuestion, "id">[] = [
  {
    type: "multiple-choice",
    prompt: "What is the most reliable way to identify a firm's capacity in a specific transaction?",
    options: [
      "Review transaction records, agreements, disclosures, and applicable rules",
      "Infer it from the firm's name",
      "Assume it matches the firm's most common public service",
      "Use the issuer's stock ticker",
    ],
    answer: "Review transaction records, agreements, disclosures, and applicable rules",
    explanation: "A broad firm description does not establish its role in a particular event.",
  },
  {
    type: "number",
    prompt: "What is the conditional gross amount for 400 shares at $25 each?",
    answer: 10000,
    explanation: "400 × $25 = $10,000, assuming all shares are sold and paid for at that price.",
  },
  {
    type: "number",
    prompt: "What is the gross resale amount for 12 existing shares at $24.50 each?",
    answer: 294,
    explanation: "12 × $24.50 = $294 before any transaction costs.",
  },
  {
    type: "true-false",
    prompt: "A secondary sale of existing shares automatically adds its proceeds to the issuer's original financing.",
    answer: false,
    explanation: "A secondary transaction generally transfers an existing claim between holders.",
  },
  {
    type: "multiple-choice",
    prompt: "Which description of a limit order is most accurate?",
    options: [
      "It constrains price if executed but can remain unfilled",
      "It guarantees execution and settlement",
      "It determines a security's intrinsic value",
      "It proves a quote was available for every order size",
    ],
    answer: "It constrains price if executed but can remain unfilled",
    explanation: "Price control and execution certainty are distinct; a limit order may not fill.",
  },
  {
    type: "short-answer",
    prompt: "Name three fields needed to compare an execution with a quote.",
    answer: "Instrument identity, timestamps, quantity or size, units, side, venue, or order conditions should align.",
    explanation: "A reliable comparison needs matching context and cannot rely on one isolated price.",
  },
  {
    type: "true-false",
    prompt: "FINRA oversight guarantees that every security is safe and every investor loss will be recovered.",
    answer: false,
    explanation: "Oversight has a defined scope and does not guarantee investment outcomes or eliminate losses.",
  },
  {
    type: "multiple-choice",
    prompt: "Which record is most relevant to whether a trade settled?",
    options: [
      "A relevant settlement or final account record",
      "An order instruction alone",
      "A general market definition",
      "A preliminary offering announcement",
    ],
    answer: "A relevant settlement or final account record",
    explanation: "An instruction or quote does not establish completion of post-trade obligations.",
  },
  {
    type: "short-answer",
    prompt: "How should an analyst report an unknown transaction detail?",
    answer: "State that the available evidence does not establish it and identify the record needed to verify it.",
    explanation: "Explicit uncertainty is more accurate than filling a gap with an assumption.",
  },
  {
    type: "multiple-choice",
    prompt: "What is the chapter's central analytical method?",
    options: [
      "Map who did what, at which stage, under which capacity, and according to which evidence",
      "Assume every firm performs every role",
      "Treat a quote as proof of ownership",
      "Use one jurisdiction's process as a universal rule",
    ],
    answer: "Map who did what, at which stage, under which capacity, and according to which evidence",
    explanation: "A role-aware evidence map distinguishes participants, transaction stages, and known limits.",
  },
];

export const authoredMarketParticipantCaseLessons: AuthoredMarketLesson[] = [
  {
    courseId,
    lessonId: caseLessonId,
    language: "en",
    pages: casePages as AuthoredMarketLesson["pages"],
    questions: makeQuestions(caseLessonId, caseQuestions),
  },
  {
    courseId,
    lessonId: exerciseLessonId,
    language: "en",
    pages: exercisePages as AuthoredMarketLesson["pages"],
    questions: makeQuestions(exerciseLessonId, exerciseQuestions),
  },
  {
    courseId,
    lessonId: knowledgeLessonId,
    language: "en",
    pages: knowledgePages as AuthoredMarketLesson["pages"],
    questions: makeQuestions(knowledgeLessonId, knowledgeQuestions),
  },
];
