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

const courseId = "trading-market-foundations";
const sources = [
  references.finraBestExecution,
  references.finraManipulativeDevices,
  references.finraBonaFideQuotations,
  references.finraSupervision,
  references.finraComplaintProgram,
];

const applicationNotes: Record<number, [string, string, string, string, string]> = {
  1: [
    "A useful integrity review starts by defining the market, instrument, venue, time period, and rule set. FINRA's rules apply to its members and associated persons within their scope; they are not a universal code for every asset or jurisdiction. A pattern observed in one market should not be labeled a violation of a rule written for another. Record which source supports each proposition, and identify any jurisdictional question that remains unresolved instead of silently extending a rule beyond its stated reach.",
    "Keep the quality of a transaction separate from the truth of a claim about it. A trade can be real but still raise a question about how an order was handled; a public quote can appear unusual without proving that it was fictitious. A reliable report describes the record first, then identifies the rule or concern that may be relevant. It should not substitute strong adjectives for missing data. This separation helps customers, compliance personnel, and regulators evaluate the same facts without inheriting an unsupported conclusion.",
    "A practical vocabulary also distinguishes market quality from a particular participant's conduct. A wide spread may reflect thin interest, news, or fragmented data; the observation alone does not establish intent. A rapid price move can result from many orders and changing information. Integrity controls seek to preserve genuine transactions and quotations and to supervise regulated activity, but a classroom example cannot determine whether a real person violated a rule. The correct outcome may be a carefully scoped question and a request for appropriate records.",
    "For an auditable investigation, store the original record and a separate normalized copy. Preserve the source name, retrieval time, security identifier, venue if available, displayed timezone, and any conversion performed. Do not overwrite an original timestamp with a guessed correction. If two feeds disagree, retain both observations and note their coverage and clock precision. This is not a finding of misconduct; it is a reproducible way to decide whether the apparent discrepancy is a data issue, an ordinary market event, or a matter that merits qualified review.",
    "A conclusion should be proportional to its evidence. “The supplied report shows an order was canceled” is a factual statement if the report is authentic. “The cancellation was intended to deceive” is a much stronger claim that may require order-level context, participant identity, intent evidence, and applicable rule analysis. FINRA Rules 2020 and 5210 address manipulative or deceptive devices and bona fide transactions and quotations, but neither a learner nor a single screenshot can decide every legal element. Clearly mark a concern as an allegation or open question until competent review establishes more.",
  ],
  2: [
    "Best execution is not determined by checking only whether a customer's fill is better or worse than a single displayed quote. FINRA Rule 5310 calls for reasonable diligence to ascertain the best market and obtain a price as favorable as possible under prevailing conditions. The rule lists factors such as market character, transaction size and type, markets checked, quote accessibility, and order terms. These factors make the assessment contextual. A comparison should match the security, side, size, order instruction, and moment when the order was handled.",
    "Execution quality has more than one dimension. The supplementary material to Rule 5310 identifies price improvement and disimprovement, limit-order execution likelihood, speed, size, transaction costs, customer needs and expectations, and internalization or payment-for-order-flow arrangements as factors for regular and rigorous review. A low price alone does not show whether a limit order would have executed elsewhere, whether the displayed interest was accessible, or what costs applied. State which dimensions the records actually permit you to compare.",
    "A conflict is a condition that may affect judgment; it is not, by itself, proof that a customer received an unfair result. Routing relationships, internalization, or payments connected with order flow can be relevant because Rule 5310 expressly includes these arrangements in execution-quality reviews. The rule also says a firm cannot transfer its best-execution obligation. A careful explanation identifies the possible incentive, then asks what review and comparison controls apply. It does not presume that a payment necessarily changed a particular fill.",
    "Customer records can support questions but may not reveal the firm's complete market comparison. A confirmation may show price, quantity, time, and capacity, while a routing disclosure or execution-quality report may describe other aspects. Ask the firm to explain the specific order and the relevant handling records; preserve its response. A general report for a security class is not the same as a reconstruction of one order, and neither should be described as proof without matching the time, order terms, and available market data.",
    "Do not turn this material into an instruction to select a broker or route an order in a particular way. Rule 5310 describes obligations for FINRA members, not a guarantee of the best conceivable price on every transaction. Market conditions, displayed interest, order limits, and execution probability all matter. If a customer believes an order was mishandled, the sound first step is to understand the actual instruction and transaction record and request a firm explanation. The applicable rules and a complete factual review—not a course example—determine whether conduct complied.",
  ],
  3: [
    "FINRA Rule 2020 prohibits a member from effecting a transaction in, or inducing a purchase or sale of, a security through a manipulative, deceptive, or other fraudulent device. Rule 5210 requires a member that publishes or circulates a transaction or quote to have a reasonable basis to believe the transaction or bid or offer is bona fide. These rules describe obligations and boundaries; they do not let an outside observer infer intent from a price chart alone. Apply the rule text only to facts and entities within its scope.",
    "The disruptive-quoting provision in Rule 5210 describes frequent patterns involving displayed orders on one side, a change in supply and demand, execution of contra-side orders, and subsequent cancellation of displayed orders; it also describes another specified pattern involving an inside-market order and a contra-side execution. The sequence and recurrence matter. A single canceled order is common in electronic markets and is not, without more, proof of deception. A pattern should be checked against the exact rule language and complete order context.",
    "The same rule distinguishes unintentional self-trades from problematic patterns. Its supplementary material says self-trades without a change in beneficial ownership are generally bona fide when unintentional, while firms must have controls designed to review and prevent certain repeated patterns arising from a single algorithm or related trading desks. A print that appears to match the same firm is therefore not enough to conclude that a transaction was fictitious. The beneficial ownership, order origins, trading strategy, recurrence, and applicable controls all affect the analysis.",
    "Online promotion creates a separate evidence problem. A post may be false, misleading, exaggerated, or simply mistaken; its author, timing, position, sponsorship, and audience can matter. A price rise following a widely shared claim establishes sequence, not necessarily manipulation or causation. Preserve the original content and its publication context where lawfully available, distinguish quotations from executions, and avoid republishing an unverified claim in a way that could amplify it.",
    "A learner's role is to notice a specific discrepancy and report it through an appropriate process, not to decide a stranger's intent, coordinate a counter-trade, or confront a suspected participant. Market data can omit hidden interest, venue activity, cancellations, and participant identity. Even an apparently compelling snapshot may lack the information needed for a reliable conclusion. Use restrained language such as “the supplied records appear inconsistent” and name the additional evidence needed for a qualified review.",
  ],
  4: [
    "FINRA Rule 3110 requires member firms to establish and maintain a supervisory system reasonably designed to achieve compliance with applicable securities laws, regulations, and FINRA rules. It calls for written procedures and responsibilities, and includes reviews of securities-business communications and customer complaints. This is a firm obligation, not a promise that every alert will identify every issue or that a customer can inspect the firm's internal surveillance. Explain the boundary between the firm's required controls and the evidence visible to an outside learner.",
    "Evidence should be preserved without alteration. Keep the original account confirmation, order ticket, status messages, statement, firm correspondence, and the exact public quote or notice under review. Note when each item was received and from where; keep calculations in a separate worksheet with the inputs and formula. Avoid collecting another person's private account or identity data. If a record contains sensitive personal information, share it only through the appropriate secure channel and only when necessary.",
    "A clear complaint describes what happened in chronological order, identifies the transaction or communication, and states what remains unexplained. FINRA's complaint program advises customers to contact the firm first and, if unsatisfied, to contact a branch manager or compliance department; it recommends written complaints for losses or unauthorized transactions and retaining copies. FINRA says it investigates complaints against brokerage firms and employees and may refer matters outside its jurisdiction. It does not promise a particular outcome, recovery, or timeline.",
    "The appropriate path depends on the issue and jurisdiction. A customer with an account-specific concern should use the firm's official contact and preserve case numbers and replies. A general market-conduct concern may require a regulator or venue that has authority over the product and location. Avoid publishing personal account details or accusing named people on social media. If there is a safety or immediate threat, use appropriate local emergency channels rather than treating a securities complaint form as an emergency service.",
    "A short, neutral report is often more useful than a long theory. State the date and timezone, security and venue if known, order instruction and status, observed price or quote, and the exact discrepancy. Separate firsthand records from secondhand posts. Identify the source's coverage limits and what you do not know. Do not claim that a rule was broken, promise an investigation, or seek a private remedy through an unauthorized party. Let the official process determine jurisdiction and next steps.",
  ],
  5: [
    "The fictional Riverbend Tools case includes an account holder's 200-share buy limit order with a $25.10 maximum price. The supplied snapshot shows a $25.00 bid and $25.04 ask before the order; a confirmation later shows 150 shares executed at $25.08 and 50 shares canceled. The case does not supply all venues, the firm's order-routing record, the order's precise arrival time, or the market data available to the firm. Treat every value and record as hypothetical and do not infer that the partial fill was improper.",
    "The case also includes a public routing disclosure noting that the firm may receive compensation from some venues and a screenshot of displayed orders that were later canceled. These details raise questions worth separating: how the firm assessed execution quality, whether a possible conflict was managed, and whether the displayed-order pattern satisfies any rule description. The disclosure alone does not establish that compensation affected this order. A screenshot alone does not establish frequent conduct, intent, or who controlled the orders.",
    "A disciplined review first checks the accepted order terms and status history, then obtains the execution confirmation and any available explanation from the firm. It compares price, time, size, and order conditions with relevant accessible market information, while recognizing that a public quote may not reflect every available opportunity. The question is not simply whether $25.08 is above the earlier ask; the quote might be stale or inaccessible, and the exact order arrival time and market state are not supplied.",
    "If the customer remains concerned, the case supports a written request to the firm describing the order, requesting an explanation of the partial execution and cancellation, and asking how the applicable routing and execution-quality review relates to the order. The firm may provide some information and not all internal data. The customer should retain the request and response. If the response does not resolve an account complaint, FINRA's complaint program describes a route for submitting it; that process does not guarantee compensation.",
    "The final case note should classify each statement as an observed fictional record, calculation, applicable rule description, or unresolved question. It can say the order was partially filled at the recorded price and later had an unfilled remainder canceled, if those facts are assumed from the supplied records. It cannot say the broker violated best execution, the venue payment caused the fill, or the canceled displayed orders manipulated the market. Those conclusions require evidence and review beyond this scenario.",
  ],
};

const evidenceNotes: Record<number, [string, string, string, string, string]> = {
  1: [
    "For every claim, ask whether the source is authoritative for that exact point. A FINRA rule page establishes the current text of the rule, while an investor's screenshot might establish what appeared on that person's screen at one moment. Neither source proves every detail of a disputed transaction. Cite rule text for the standard and transaction records for the event. When these sources point in different directions, preserve both and explain which question each can answer.",
    "Quotes should be treated as time-bounded observations. A bid and offer may be updated, canceled, or displayed only for a particular size. The source may be consolidated or venue-specific and may use a delayed feed. Label the quote condition and avoid calling it the “market price” without explaining what that phrase means in the analysis. This distinction helps prevent a valid but limited quote from being misused as evidence of a guaranteed execution opportunity.",
    "The scope of a rule includes who is regulated and what conduct it covers. FINRA's Rules 2020 and 5210 address members and certain conduct involving securities transactions, quotations, and publications. A learner studying a different product or platform should verify its governing rules instead of assuming these provisions apply. Jurisdiction can also determine which complaint process is available. If either the entity or instrument is uncertain, make that uncertainty explicit in the report.",
    "A useful review does not treat an alternative explanation as exoneration. It treats alternatives as hypotheses that need testing. For example, a feed mismatch could explain an apparent impossible sequence, while a genuine order pattern may remain unexplained after synchronization. List what evidence would distinguish the possibilities and whether it is available publicly or only through a firm or authority. This approach supports measured concern without either dismissing an issue or declaring a violation prematurely.",
    "The final record should be reproducible by someone who did not see the original screen. Include source names, event dates, time zone, security identifiers, venue scope, and calculations. Retain the source material and state how it was normalized. A reader should be able to separate direct observations from assumptions and see where a rule became relevant. If later information corrects a timestamp or adds a missing venue, update the analysis transparently and preserve the original version.",
  ],
  2: [
    "A firm that performs a best-execution review considers prevailing conditions at the time the order is handled. A quote captured several minutes earlier may help describe the context but is not automatically the relevant benchmark. Record the order receipt timestamp and synchronize it with the quote source if available. If synchronization is not possible, call the comparison approximate. Avoid claiming a better accessible market based on a snapshot whose availability and size are unknown.",
    "For a limit order, execution probability is part of the comparison because a better displayed price may not fill the customer's quantity. For a market order, execution certainty can come with price uncertainty. Transaction costs and speed can change the total assessment. These trade-offs do not mean that any result is acceptable; they explain why the rule names multiple factors and why the member must make a reasonable, documented assessment under the specific conditions.",
    "Regular and rigorous review is a firm obligation, not a customer's task. FINRA Rule 5310 describes a minimum quarterly cadence where the member does not conduct an order-by-order review and identifies comparison factors. A customer can ask what happened to a particular order or consult public disclosures, but does not have enough information to audit a firm's entire routing system from one transaction. Keep the requested individual explanation separate from a broad evaluation of the firm's processes.",
    "A disclosed arrangement should be considered alongside execution-quality evidence. Rule 5310 specifically names internalization and payment-for-order-flow arrangements as factors in the review. The analysis asks whether the routing and execution choices produce customer-favorable terms under prevailing conditions, considering multiple dimensions. The presence of compensation is neither an automatic violation nor a guarantee that the arrangement is harmless in every case. The firm's review and the specific facts matter.",
    "When comparing a fill to a benchmark, document whether values are gross or net of fees, whether they use the same currency, and whether the same order quantity is represented. A partial fill should not be compared as if the entire intended order executed. If a route offers a price improvement for a small slice and leaves the rest unfilled, report both quantities and statuses. This prevents a favorable single number from concealing the remainder's outcome or costs.",
  ],
  3: [
    "The exact words in FINRA Rule 5210 matter. Its disruptive activity provision describes a frequent pattern and lists specific order and execution facts. A label used in online discussion may refer to a broader or different concept. Begin with the rule rather than a headline, then map each verified event to an element. If important facts are missing, state that the comparison is incomplete. Do not silently substitute a generalized description for the current rule language.",
    "Order records need to show event order and status accurately. An order can be entered, modified, partially executed, and canceled in ways that a one-frame screenshot cannot reveal. Record each event time, side, price, quantity, and venue when available. A timestamp with no timezone may not align with another feed. A complete sequence can confirm, contradict, or fail to resolve an apparent pattern; the analyst should remain open to all three outcomes.",
    "Self-trades require care because the public report may not reveal whether beneficial ownership changed or whether an interaction was unintentional. Rule 5210's supplementary material addresses controls for a pattern or practice involving related algorithms or trading desks. That internal context usually is not visible to a retail observer. A public execution print can be preserved as a signal, but conclusions about firm controls or order origins require authorized records and review.",
    "Online securities promotion can travel across reposts, copied screenshots, and edited messages. Preserve the original URL and timestamp if possible, and distinguish the author's words from a later person's paraphrase. Check claims against primary issuer or regulator records. Do not repost a rumor as a warning without a clear, reliable basis, because amplification can spread the same unverified claim. If a report is needed, use an official channel and include the source context.",
    "A market-conduct referral should not contain a conclusion stronger than its records. It can say that a pattern appears to match certain features of a rule description and that specific order-level facts are absent. It should not name a person as responsible without reliable evidence. Restrained language improves credibility and protects people from unsupported public allegations while still allowing an authorized reviewer to assess the concern.",
  ],
  4: [
    "A firm's supervisory system may involve written procedures, personnel responsibilities, communication review, customer complaint handling, and inspections. A customer cannot infer whether each of these controls operated from the outcome of one transaction. If a concern is repeated across orders, retain a precise set of examples and ask the firm to address the pattern. Avoid demanding confidential internal records that the customer is not entitled to access; the regulator may decide what internal materials are needed.",
    "Evidence copies should be complete enough to preserve relevant context but limited enough to protect privacy. Store unaltered original files securely. If a copy must hide irrelevant account numbers or personal details, make the redaction obvious and preserve an untouched original for the official process. Do not send passwords, authentication codes, wallet keys, or full login credentials in a complaint. No legitimate regulator or broker needs a customer to publish credentials in an open forum.",
    "A written complaint is easier to document when it identifies a transaction, gives a chronology, and attaches relevant records. Save the original submission, delivery confirmation, case number, and the firm's response. If the firm asks for clarification, answer the question with relevant facts. Do not alter earlier statements without noting the correction; a transparent update helps a reviewer understand how the record developed and avoids confusion about conflicting versions.",
    "FINRA's complaint program is specific to complaints against brokerage firms and their employees within its authority. The guidance says FINRA may forward an out-of-scope complaint to another regulator, which can add time. Before submitting sensitive information, verify the official site, the organization named in the issue, and whether the channel covers that firm or product. A channel suggestion from an unsolicited message should be independently checked, especially if the sender requests payment or credentials.",
    "A report should preserve uncertainty about what a regulator will do. Filing does not itself establish that a violation occurred, guarantee that a matter will be investigated, or ensure compensation. The complaint process gathers information and determines whether the matter fits the organization's authority. The user can keep records and seek qualified advice where needed, while avoiding anyone who claims guaranteed recovery or demands an advance fee to access a regulator.",
  ],
  5: [
    "The quote snapshot and execution confirmation have different evidentiary roles. The snapshot provides a bid and ask under its own source conditions; the confirmation reports the customer's actual fills and remainder status. The $0.04 spread and $0.04 comparison to the earlier ask are arithmetic from those fields. They do not show whether the quote was accessible at order receipt, whether it represented 200 shares, or whether the market had changed before the order arrived.",
    "The case's incomplete screenshot should not be treated as an order-level audit. It may show some displayed activity but not the full venue or participant context. A reviewer would need enough records to establish the pattern described by the applicable rule, including recurrence and relevant executions. Since the case intentionally omits those fields, a learner should not invent them. Mark the gap as a limit of the exercise and describe the record that could answer it.",
    "The correct request about the customer's remainder focuses on the account order and its status history. It can ask when the remaining quantity was canceled, which instruction or event caused the cancellation, and what confirmation applies. It should not presume that the screenshot explains the order. The customer's order record and the public quote sequence are separate sources unless a verified link connects them.",
    "A routing disclosure can be relevant background, but it does not identify a destination or determine the quality of an individual execution. Rule 5310 makes the arrangement part of a broader review that also considers price, fill likelihood, speed, size, costs, and customer expectations. In the case, those comparison inputs are absent. The accurate conclusion is that execution quality cannot be determined from the supplied data, not that the disclosure proves a conflict was mishandled.",
    "The case's next step is a safe, proportionate request, not public accusation or retaliation. Preserve the fictional order record, ask the firm for an explanation, and follow the official complaint process if an account complaint remains unresolved. A real case would also require confirming the source, firm, jurisdiction, and any privacy obligations. None of the case's invented values should be used as evidence about an actual issuer, broker, or market participant.",
  ],
};

function makeLesson(
  lessonNumber: number,
  pageDrafts: [PageDraft, PageDraft, PageDraft, PageDraft, PageDraft],
  questionDrafts: QuestionDraft[],
): AuthoredMarketLesson {
  const lessonId = `market-foundations-and-structure-chapter-11-lesson-${lessonNumber}`;
  const pages = pageDrafts.map((draft, index) => ({
    ...draft,
    paragraphs: [
      ...draft.paragraphs,
      applicationNotes[lessonNumber][index],
      evidenceNotes[lessonNumber][index],
    ],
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
    "Describe the applicable market-integrity rule or execution-quality concept without overstating its scope.",
    "Separate observations, potential concerns, and conclusions that require further evidence.",
  ],
  paragraphs,
  exercise,
  ...extras,
});

const choice = (
  prompt: string,
  answer: string,
  firstDistractor: string,
  secondDistractor: string,
  thirdDistractor: string,
  explanation: string,
): QuestionDraft => ({
  type: "multiple-choice",
  prompt,
  options: [answer, firstDistractor, secondDistractor, thirdDistractor],
  answer,
  explanation,
});

const integrityFoundationsLesson = makeLesson(1, [
  page("Define market integrity and its evidence boundaries", [
    "Market integrity describes conditions that support genuine transactions, reliable quotations, fair handling, and compliance with applicable rules. It is not a claim that every participant has the same information or that prices never move sharply. A market can be volatile and still have bona fide activity; a calm price chart does not prove that all conduct was proper. The term is useful only when the analyst identifies which process is in question: quoting, order handling, execution, disclosure, supervision, or reporting.",
    "Rules apply within defined legal and organizational scopes. FINRA's Rule 2020 prohibits its members from effecting a securities transaction or inducing a purchase or sale through a manipulative, deceptive, or fraudulent device. Other rules govern the publication of transactions and quotations, supervision, and customer execution. These examples apply to FINRA members under their governing framework; they should not be casually generalized to every asset, venue, or country. Scope and jurisdiction are part of the evidence, not a footnote.",
    "Observed activity and an interpretation of that activity are different things. A data record might show that an order was entered, changed, canceled, or executed. It does not necessarily reveal the trader's purpose, the complete market state, or whether the behavior violated a rule. A price jump, a large spread, or an unusual cancellation can justify a question, but none alone proves deception. Analysts should state exactly what the source records and identify the additional facts needed for a stronger claim.",
    "A disciplined integrity review names its source and method. Record the security, date, time zone, venue when known, order or event type, and source coverage. Preserve original records before normalizing values. If an event appears suspicious, describe the sequence and uncertainty neutrally. A qualified compliance or regulatory review may have access to order-level information that a public chart does not provide. The educational aim is to recognize evidence limits and route a well-formed question, not to investigate or accuse individuals.",
  ], "For a fictional price spike followed by a quote cancellation, write one directly observable fact, one cautious question, and one conclusion the evidence cannot establish.", {
    definitions: [
      { term: "Market integrity", explanation: "The reliability of market processes such as genuine quoting, fair order handling, and compliance with applicable rules." },
      { term: "Observation", explanation: "A statement directly supported by a record, distinct from an interpretation of motive or rule compliance." },
    ],
    examples: [{
      title: "From chart to evidence question",
      illustrative: true,
      steps: [
        "A public chart shows a sharp price move in a thinly traded fictional security.",
        "A separate screenshot appears to show a displayed order that was later canceled.",
        "The analyst records both sources and their timestamps without assuming they cover the same venue.",
      ],
      conclusion: "The records may justify a scoped question but do not alone prove manipulation or intent.",
    }],
  }),
  page("Distinguish bona fide quotes and transactions", [
    "A quotation is an expression of buying or selling interest under defined terms; a transaction is a completed purchase or sale. A displayed bid does not guarantee that a buyer will transact with every order at that price, and an offer does not prove that a seller remains available when a later order arrives. Quotes can change, differ by venue, and represent limited size. A report should identify whether a value is a bid, offer, midpoint, last trade, or an estimate.",
    "FINRA Rule 5210 addresses publications or communications that purport to report a security transaction or quote. It requires the member to believe a reported transaction was bona fide or a quoted bid or offer represents a bona fide bid or offer. Its supplementary material also addresses fictitious or manipulative quotations. This rule helps explain why the authenticity and context of a record matter; it does not make every feed error or stale display a deliberate deception.",
    "A quotation should be read with its source, timestamp, size, venue, and condition. A delayed feed can display an old value after the market has moved. A consolidated display may omit information present in a different data product. An order can be canceled because the participant's interest changed, because a strategy updated, or for many other reasons. Without the full sequence and relevant context, the reason for a change should be recorded as unknown rather than invented.",
    "The same care applies to a reported execution. A genuine trade confirms that a specific quantity exchanged at the reported terms, subject to the record's accuracy and reporting conventions. It does not establish that the transaction was the best available outcome, that other participants had equal access, or that a later price should have been predicted. Keep transaction authenticity, execution quality, and market interpretation as separate questions because they require different records and rules.",
  ], "Classify each item as quote, execution, or interpretation: a $12.10 bid for 100 shares, a reported 40-share sale at $12.12, and a claim that the seller intended to mislead.", {
    tables: [{
      title: "Market record or inference?",
      headers: ["Item", "What it can establish", "What it does not establish alone"],
      rows: [
        ["Bid or offer", "Displayed interest at a source-defined time and size", "A later fill or continuing availability"],
        ["Trade report", "A reported execution under its stated conditions", "Best execution or the trader's motive"],
        ["Chart commentary", "An analyst's interpretation", "An independently verified market fact"],
      ],
    }],
  }),
  page("Read the scope of rules against deceptive conduct", [
    "FINRA Rule 2020 states that a FINRA member may not effect a transaction in, or induce the purchase or sale of, a security by a manipulative, deceptive, or other fraudulent device or contrivance. It is a broad prohibition expressed in rule language, not a checklist that an outside observer can apply from one screenshot. A real assessment depends on the conduct, evidence, responsible entities, relevant law, and full context. Do not convert an educational summary into a legal finding.",
    "Rule 5210 complements that prohibition by addressing publications of transactions and quotations and by describing particular manipulative or disruptive patterns in its supplementary material. The rules have different functions: one prohibits manipulative or deceptive devices; the other addresses genuine reporting and quotations, self-trades, and defined disruptive quoting patterns. A claim should name the rule provision that might be relevant and then identify which facts are established, missing, or disputed.",
    "Market rules are not universal descriptions of every venue. A foreign exchange, a digital-asset platform, a private offering, and a U.S. FINRA-member broker can operate under different statutes, regulators, and contractual procedures. Even two securities may be governed by distinct market arrangements. Before citing a U.S. self-regulatory rule, identify the security and organization within its scope. If the venue or jurisdiction is unknown, make that a research question rather than silently assuming the familiar U.S. framework.",
    "A careful analyst avoids diagnosing intent from outcomes alone. A participant may cancel an order because the market changed, because the order was no longer desired, or for another legitimate reason; a repeated sequence of orders and executions may raise different questions. Context, frequency, order origin, timing, and how the activity affected other participants can matter. The rule text and a complete record belong together. Neither an isolated event nor a classroom pattern is a substitute for authorized review.",
  ], "Given a fictional case involving a FINRA member's quote publication, identify the rule source to consult and list two facts still needed before drawing a conclusion.", {
    definitions: [
      { term: "Rule scope", explanation: "The persons, products, conduct, jurisdiction, and circumstances to which a particular rule applies." },
      { term: "Deceptive device", explanation: "Conduct described by applicable law or rules as manipulative, deceptive, or fraudulent; it cannot be inferred solely from an unusual price move." },
    ],
  }),
  page("Separate market conditions from possible misconduct", [
    "A wide spread, low volume, or rapid price movement may be ordinary features of a thin or volatile market. They can also coexist with conduct that deserves review. The observed condition does not identify its cause. Compare like data: same security, relevant time, venue coverage, quote size, and order type. If the source covers only one venue, do not describe its record as a complete picture of the market.",
    "Data quality can create apparent anomalies. Clocks may differ, a feed may be delayed, a symbol may be mapped incorrectly, or a quote may lack a condition code. Before interpreting a sequence, check whether the records are synchronized and whether they refer to the same instrument and market. Document the normalization method and keep the original values. A corrected dataset should not erase the fact that sources disagreed.",
    "Market participants can have different information and incentives while still acting within the rules. A conflict of interest is a reason to examine controls and disclosure, not proof that a transaction was unfair. Likewise, a firm-level routing relationship cannot establish the cause of one customer's fill without order-specific evidence. Describe potential conflict, the applicable control, and the missing records separately so that concern does not become an unsupported allegation.",
    "A useful report separates fact, calculation, inference, and request. Facts come from identified records; calculations show their formula; inferences state their assumptions; requests name the missing information. For example, “the confirmation lists 150 shares at $25.08” is a record-based statement, while “the firm ignored a better market” needs more evidence. This format helps another reviewer reproduce the analysis and decide whether the next step is a data correction, customer question, or regulatory referral.",
  ], "Rewrite the claim “the market was manipulated because the price jumped” as a neutral, evidence-bounded description with a specific follow-up question.", {
    examples: [{
      title: "Evidence-bounded rewrite",
      illustrative: true,
      steps: [
        "Replace the unsupported conclusion with the timestamped price change observed in the named data source.",
        "State the source's venue and quote or trade coverage.",
        "Ask whether synchronized order and execution records support further review.",
      ],
      conclusion: "A neutral description preserves the concern while avoiding an unsupported finding.",
    }],
  }),
  page("Build a reproducible integrity review", [
    "A reproducible review begins with a defined question. “Was this order handled as described?” is more answerable than “Is the market rigged?” Specify the instrument, relevant order or communication, date range, jurisdiction, and expected record. Then identify the rule or process that informs the question. A precise scope prevents unrelated market movements and online commentary from being mixed into one theory.",
    "Make a chronology using original event times and explicit time zones. Separate order entry, modification, cancellation, execution, reporting, and customer notification. Record whether a timestamp is an event time, receipt time, or display time. If two sources cannot be aligned, show the uncertainty rather than choosing whichever sequence supports a preferred interpretation. Keep source links or copies with retrieval dates so the analysis can be checked later.",
    "Maintain an evidence table with a claim, supporting record, limitations, and next verification step. A firm confirmation may support quantity and execution price but omit competing-market data. A public quote may show displayed interest but not order identity or hidden interest. A rule page states a standard but does not prove that a particular party complied. Putting these distinctions side by side makes gaps visible and reduces the temptation to fill them with assumptions.",
    "The review's output can be a short finding such as “the record is insufficient to evaluate routing quality; request the accepted order and handling explanation.” That is a useful outcome, not a failure. The aim is to describe what can be verified and what would be necessary for a stronger conclusion. If the matter concerns a customer's actual account, use the firm's official process and, where appropriate, a regulator's complaint route rather than attempting to obtain private records informally.",
  ], "Create a four-row evidence table for a fictional order: claim, source record, limitation, and next verification step.", {
    tables: [{
      title: "Evidence review worksheet",
      headers: ["Question", "Record to preserve", "Limitation to note"],
      rows: [
        ["What order was accepted?", "Order ticket and status history", "May not show every external market"],
        ["What execution occurred?", "Trade confirmation", "May not show routing comparison"],
        ["What standard applies?", "Current official rule text", "Does not decide the facts"],
      ],
    }],
  }),
], [
  choice("What does an unusual price move establish by itself?", "That the observed price changed in the source", "That a rule was violated", "That a participant intended deception", "That all venues showed the same price", "A price move is an observation; intent and rule compliance require more evidence."),
  choice("What does FINRA Rule 2020 prohibit for its members?", "Using a manipulative, deceptive, or fraudulent device in a securities transaction or inducement", "Every canceled limit order", "All price volatility", "Every customer loss", "Rule 2020 addresses manipulative, deceptive, or fraudulent devices, not ordinary market outcomes."),
  choice("What information helps interpret a displayed quote?", "Source, time, size, venue, and condition", "Only the latest chart value", "The issuer's logo", "A social-media reaction count", "Quote context is necessary to understand what interest was displayed and when."),
  choice("What does a reported trade prove most directly?", "A reported execution under the record's stated conditions", "The best possible execution", "The participant's intent", "A future price", "An execution record supports transaction details but not broader conclusions by itself."),
  choice("Why identify jurisdiction and rule scope?", "Rules apply within defined legal and organizational boundaries", "All market rules are identical", "It removes the need to inspect records", "It proves a concern is valid", "The relevant rule depends on the persons, product, conduct, and jurisdiction."),
  choice("What is the best treatment of an unsynchronized timestamp?", "Preserve both values and document the uncertainty", "Delete the inconvenient record", "Assume one feed is correct", "Infer intent from the gap", "Preserving conflicting source times allows a reproducible review."),
  choice("Does a firm-level routing relationship prove it caused one customer's fill?", "No; order-specific records are still needed", "Yes, in every case", "Only if the customer lost money", "Only if a quote changed", "A general relationship can be relevant but does not establish an individual order's handling."),
  choice("What should a report distinguish?", "Facts, calculations, inferences, and requests", "Only conclusions", "Only screenshots", "Names and accusations", "Separating types of statements clarifies their evidentiary basis."),
  choice("Who can make a formal rule-compliance determination?", "An authorized reviewer applying the rule to complete evidence", "Any chart reader", "A social-media poll", "A single quote", "A complete review requires authority and context beyond an isolated observation."),
  choice("Which is a useful integrity question?", "What records would verify how this identified order was handled?", "Is every market participant dishonest?", "Will this stock rise tomorrow?", "Can a screenshot prove motive?", "A scoped question identifies evidence that can actually be checked."),
]);

const executionQualityLesson = makeLesson(2, [
  page("Explain the best-execution obligation", [
    "FINRA Rule 5310 requires a member handling a customer transaction to use reasonable diligence to ascertain the best market and seek a price as favorable as possible under prevailing market conditions. This is an obligation on the member, not a guarantee that every order receives the best price that can be imagined after the fact. The assessment depends on the actual market and order conditions at the time, and the rule identifies several factors that can be relevant.",
    "Those factors include the character of the market, such as price, volatility, and relative liquidity; transaction size and type; number of markets checked; quote accessibility; and terms communicated in the order. This list explains why price comparison must be properly matched. A market order, a limit order, a small order, and a large order can face different trade-offs. An inaccessible or stale quote may not represent an available execution opportunity.",
    "The rule's best-execution duty applies when a member acts as agent and when it executes as principal. It also prohibits inserting a third party in a manner inconsistent with the obligation. A firm cannot simply pass the responsibility to another broker. The rule's text and supplementary material describe review duties for order routing arrangements, including internalization. The detailed analysis is a regulated firm's responsibility; customers can ask questions but cannot reconstruct every control from a public quote alone.",
    "A fair evaluation states the order terms, market snapshot, execution time, and relevant costs. It then asks which markets were reasonably accessible and what outcome was possible for that order type and size. If records are missing, the conclusion should be limited. “The fill differs from the earlier ask” is not equivalent to “the broker failed to seek best execution.” A documented explanation and order-specific context are needed before reaching that stronger conclusion.",
  ], "List the order characteristics and market facts needed before evaluating best execution for a fictional 500-share limit order.", {
    definitions: [
      { term: "Best execution", explanation: "A FINRA-member obligation to use reasonable diligence to seek the most favorable terms available under prevailing conditions, assessed with relevant factors." },
      { term: "Accessibility", explanation: "Whether a quotation or market was practically available for the relevant order and circumstances." },
    ],
    examples: [{
      title: "Order terms change the comparison",
      illustrative: true,
      steps: [
        "A customer specifies a limit price and quantity.",
        "A displayed quote exists at another venue, but its timestamp and accessible size are unknown.",
        "The reviewer requests synchronized market data and order-handling records before comparing outcomes.",
      ],
      conclusion: "An apparent price difference does not decide the best-execution question without order context.",
    }],
  }),
  page("Compare execution quality across relevant dimensions", [
    "An execution review is broader than comparing a fill with the last displayed quote. Rule 5310's supplementary material identifies price improvement and disimprovement, the likelihood of limit-order execution, speed, execution size, transaction costs, and customer needs and expectations. A market may offer a nominally better price but a lower chance of filling the full order, or a slower execution that matters for the customer's instruction. The relevant comparison depends on the order and market.",
    "Price improvement compares the execution with prevailing best quotations when the order is received by the market, while price disimprovement describes a worse execution relative to those quotations. The time reference matters: a quote from before the order arrived may not represent the market when the order became executable. Use a synchronized benchmark and record the source and feed scope. Do not compare a later execution to a quote that had already changed as if both values were simultaneous.",
    "Size affects the comparison. A small displayed bid or offer may not support a larger order without moving through available interest. A partial fill and an unfilled balance can have different implications from a full execution. Spread, fees, and other transaction costs should also be stated separately. When comparing two routes, identify whether both could handle the same order quantity and terms rather than assuming a best displayed price was available for the entire order.",
    "Speed and fill probability can matter alongside price, particularly for a limit order or a time-sensitive instruction. A route with a high fill probability at a slightly different price may not be directly comparable with a venue showing a better price but little accessible size. The member's rule obligation is fact-specific and does not erase the customer's stated order limit. A complete review documents why chosen dimensions matter and what the available data can support.",
  ], "For a fictional fill, design a comparison with columns for price, time, size, order type, costs, and execution probability.", {
    tables: [{
      title: "Execution-quality dimensions",
      headers: ["Dimension", "Question", "Evidence example"],
      rows: [
        ["Price", "Was there improvement or disimprovement at receipt?", "Synchronized quote and execution"],
        ["Size and fill", "How much could the order execute?", "Displayed depth and filled quantity"],
        ["Speed and cost", "How quickly and at what total cost?", "Timestamps and fee records"],
      ],
    }],
  }),
  page("Understand routing relationships and conflicts", [
    "An order can be routed to an exchange, another broker, or an internalized execution process, depending on the firm and order. The existence of a routing relationship may create questions about incentives and controls. FINRA Rule 5310 expressly includes internalization and payment-for-order-flow arrangements among factors for a member's regular and rigorous execution-quality review. That is a reason to examine the relevant review and comparisons; it is not proof that a particular relationship caused a poor execution.",
    "The rule says firms using routing arrangements or internalizing order flow must review execution quality regularly and rigorously when they do not conduct an order-by-order review. The supplementary material calls for at least quarterly review and describes comparisons among markets, including price improvement, disimprovement, limit-order likelihood, speed, size, costs, customer expectations, and payment or internalization arrangements. The firm remains responsible for its obligation; routing to another party does not transfer it.",
    "Disclosure and performance are distinct issues. A disclosure can help a customer understand that a relationship exists, but it does not establish the quality of an individual fill. Conversely, an individual fill that appears favorable does not by itself prove the firm's broader review is adequate. Evaluate each question against its own evidence: relevant disclosures, applicable order records, and appropriate execution-quality analysis. Avoid treating the presence of a conflict as proof of misconduct or as a substitute for reviewing controls.",
    "A practical customer inquiry identifies a specific order and asks the firm to explain its handling, the status of any unfilled quantity, and what records are available. For a broader concern, the firm's routing disclosures or public execution reports may provide useful context, but they can summarize a category rather than an individual order. Keep the date, security, side, quantity, instruction, and confirmation together so a response can address the same transaction.",
  ], "A public disclosure notes that an executing firm may receive order-flow compensation. Write two evidence-based questions that do not assume the arrangement caused a specific fill.", {
    examples: [{
      title: "Conflict is a review factor, not a verdict",
      illustrative: true,
      steps: [
        "A firm discloses an arrangement related to routed orders.",
        "A customer questions a particular execution.",
        "The firm compares execution quality under its applicable review and explains the order-specific record.",
      ],
      conclusion: "A disclosed relationship should be evaluated with controls and execution data, not treated as proof of a bad outcome.",
    }],
  }),
  page("Distinguish agent and principal handling", [
    "A broker can act as agent for a customer or execute a transaction as principal, depending on the order and arrangement. Capacity describes the firm's role in the transaction; it does not by itself prove that execution was favorable or unfavorable. Rule 5310 expressly states that its obligations apply in both capacities. A customer reviewing a confirmation should note the stated capacity and ask for an explanation if it is unclear.",
    "Interpositioning describes placing a third party between the firm and the best market in a manner inconsistent with the rule's best-execution obligation. A route may involve another broker for an acceptable reason, but the rule places the burden on the member to show acceptable circumstances when it cannot execute directly and uses another means to obtain an advantageous execution. A customer cannot decide from a chain of venue names alone whether the arrangement was justified.",
    "A route path should be described in the order it occurred, with each participant's known role and the time of each handoff. A confirmation may show the executing broker but omit an intermediate routing step. If a record is incomplete, label the missing segment rather than assuming the order traveled directly. The rule's standards concern the member's diligence and customer outcome, not simply the number of firms in a route.",
    "Execution concerns should remain separate from commissions, markups, or markdowns. Rule 5310 notes that best execution obligations are distinct from the reasonableness of commission rates and markups or markdowns, which are governed by a different rule. A total-cost review can consider explicit charges alongside price and routing, but it should not collapse separate regulatory questions into one conclusion. Identify the issue and consult the specific rule and account record that address it.",
  ], "Draw a fictional three-step order route and mark which facts identify the firm's capacity, execution venue, and any missing handoff.", {
    definitions: [
      { term: "Agency capacity", explanation: "A transaction role in which the broker acts on behalf of a customer; best-execution obligations still apply." },
      { term: "Principal capacity", explanation: "A transaction role in which the firm trades for its own account; FINRA Rule 5310 states its obligations also apply in this capacity." },
    ],
  }),
  page("Ask an order-specific execution question", [
    "An order-specific review starts with the customer's actual instruction: security, side, quantity, order type, limit or stop conditions, time-in-force, and any routing direction. It then uses the accepted order confirmation, status changes, executions, cancellations, and timestamps. If the instruction was changed, keep both the original and updated records. The review should not substitute a remembered screen price for the exact order state at the time.",
    "Next, identify the question the records can answer. A trade confirmation can verify reported quantity and price; it may not show competing venues or available depth. A firm's explanation may describe route selection but may not disclose every proprietary control. A public execution report may summarize a security or order category, not one transaction. Explicitly state which evidence is absent and ask for the relevant explanation without implying that one document must answer every question.",
    "A clear inquiry is factual and narrow: “My order for 200 shares was accepted at this time with this limit; the confirmation shows this partial fill and cancellation. Please explain the order status and handling.” If the concern relates to an execution-quality or routing arrangement, identify that as a separate question. Keep copies of the communication and the firm's response. For a complaint that remains unresolved, FINRA's complaint-program page describes a process for complaints against member firms and employees.",
    "A customer inquiry is not a formal legal analysis. It can reveal a data correction, an order-type misunderstanding, a firm-specific policy, or an issue that needs escalation. Avoid promising that a complaint will recover money or lead to discipline. FINRA notes that it may refer a matter outside its jurisdiction to another regulator, which can affect timing. The appropriate outcome depends on the facts, authority, and applicable process.",
  ], "Draft a neutral three-sentence inquiry using a fictional security, an order identifier, a specific execution question, and a request for the relevant status explanation.", {
    examples: [{
      title: "A focused written question",
      illustrative: true,
      steps: [
        "Identify the order date, security, terms, and confirmation reference.",
        "State the observed fill or cancellation without assigning motive.",
        "Ask the firm to explain handling and identify what supporting record it can provide.",
      ],
      conclusion: "Specific facts make an inquiry easier to review and answer.",
    }],
  }),
], [
  choice("What does FINRA Rule 5310 require?", "Reasonable diligence to seek the best market and favorable terms under prevailing conditions", "A guaranteed price on every order", "A fill for every limit order", "A fixed route for all securities", "The rule establishes a contextual diligence obligation, not an absolute price guarantee."),
  choice("Which factor is named in Rule 5310?", "Order size and type", "Issuer advertising budget", "Customer's social-media following", "Next day's closing price", "The character of the market, order size and type, markets checked, and other factors are relevant."),
  choice("What is price disimprovement measured against in the rule's review factors?", "Best quotations prevailing when the order is received by the market", "A quote from any date", "The customer's hoped-for price", "The next regular-session close", "The rule describes comparing execution quality with quotes prevailing at order receipt."),
  choice("Does payment for order flow automatically prove a poor execution?", "No; the arrangement is a review factor, not proof about an individual fill", "Yes, in every instance", "Only for limit orders", "Only when disclosed", "The rule includes arrangements among review factors, but order-specific quality requires evidence."),
  choice("Can a firm transfer its best-execution obligation to a routing partner?", "No", "Yes, always", "Only for principal trades", "Only for small orders", "FINRA Rule 5310 states the firm cannot transfer the obligation."),
  choice("What does a trade confirmation establish most directly?", "Reported execution details such as price and quantity", "Every market checked by the firm", "The firm's entire surveillance system", "That a better venue did not exist", "A confirmation is useful but may not show all routing or comparison data."),
  choice("Why is a synchronized quote important?", "It helps compare the market at the relevant order-receipt time", "It guarantees the quote was accessible", "It reveals participant intent", "It eliminates all costs", "Best-execution comparisons must account for the relevant time and market conditions."),
  choice("Do FINRA best-execution obligations apply only when the member acts as agent?", "No; the rule also applies when the member executes as principal", "Yes", "Only for bonds", "Only for market orders", "The rule states that the obligations apply in agency and principal transactions."),
  choice("What is the best first step for an unclear account-specific fill?", "Ask the firm about the identified order and preserve its response", "Accuse a named trader online", "Assume the price was manipulated", "Delete the order record", "A factual order-specific inquiry can clarify the record and create a useful trail."),
  choice("What does a general execution report necessarily tell you about one order?", "Nothing necessarily; it may summarize a category rather than that order", "It proves the individual fill was best", "It identifies intent", "It guarantees a refund", "Category-level reporting and order-specific reconstruction are distinct."),
]);

const manipulativeConductLesson = makeLesson(3, [
  page("Recognize the boundary between unusual and manipulative conduct", [
    "Market data often contain activity that looks unusual when viewed without context. Orders can be modified or canceled as prices change; spreads can widen when liquidity falls; and trades can execute rapidly after news. These observations can matter, but unusual is not synonymous with illegal. FINRA Rule 2020 prohibits FINRA members from using manipulative, deceptive, or fraudulent devices in securities transactions or inducements. A legal conclusion requires complete facts and the applicable rule analysis.",
    "A useful first distinction is between a genuine expression of interest and a communication or transaction designed to mislead. Rule 5210 addresses the publication of trades and quotations and requires a reasonable belief that they are bona fide. Its supplementary material sets out additional prohibitions and defined patterns. The rule text should be consulted directly; popular descriptions such as “spoofing” or “pump and dump” can oversimplify the conduct and legal elements.",
    "Manipulative behavior is often assessed through a sequence and context, not a single candle or trade. Relevant evidence may include the order's entry, price, size, modifications, cancellations, executions on the opposite side, recurrence, and effects on market conditions. A public chart usually lacks participant identity and order-level history. If those details are unavailable, a learner can flag the limitation and describe what records would be required without asserting who acted or why.",
    "Market integrity does not require the public to diagnose every anomaly. A reasonable response is to preserve the available public record, record source and time, and send a clear question to the appropriate firm or authority if the issue concerns an actual account or market event. Avoid trying to provoke, mirror, or expose a suspected participant. Such actions can create new risks and contaminate evidence. Leave investigative determinations to parties with authority and access to complete records.",
  ], "For a fictional unusual quote, write two explanations consistent with the observation and name the additional order data needed to distinguish them.", {
    definitions: [
      { term: "Market manipulation", explanation: "Conduct that meets applicable legal or regulatory standards for manipulative or deceptive activity; a price anomaly alone is not enough." },
      { term: "Order-level record", explanation: "A record of an order's entry, changes, status, execution, or cancellation, with time and market context." },
    ],
    examples: [{
      title: "Unusual activity is a question, not a verdict",
      illustrative: true,
      steps: [
        "A thinly traded fictional security shows several rapid quote changes.",
        "A public chart does not identify order owners or venues.",
        "The analyst records the pattern and requests a complete, synchronized order sequence for authorized review.",
      ],
      conclusion: "The visible pattern is not enough to determine motive or rule compliance.",
    }],
  }),
  page("Apply FINRA's disruptive-quoting pattern carefully", [
    "FINRA Rule 5210 supplementary material .03 describes disruptive quoting and trading patterns that include displayed limit orders on one side of the market, a resulting change in supply and demand, contra-side orders that execute, and cancellation of the displayed orders afterward. The rule also describes a second pattern involving an order that narrows the spread followed by an opposite-side execution against another participant who joined the new inside market. These are structured patterns, not a shortcut for labeling any cancellation improper.",
    "The supplementary material characterizes the relevant behavior as a frequent pattern in which the listed facts are present. That emphasis on recurrence and sequence matters. One order cancellation may occur because a participant revises its view or because market conditions changed. Even multiple cancellations, viewed without executions, timing, and related order information, do not establish all facts in the described pattern. A reviewer needs the complete sequence and the rule's exact terms.",
    "Venue scope can also matter. The rule says the described disruptive activity can occur on one venue or across multiple venues. A single venue's public book may therefore show only part of the relevant sequence. A chart or quote feed can omit hidden interest, order ownership, and linked orders elsewhere. If evidence covers only one source, describe that limitation and avoid claiming that the complete pattern is or is not present.",
    "For a careful analysis, make a timeline with order side, price, size, event time, cancellation status, and any subsequent contra-side execution. Keep the source and venue for each item. Mark fields that are unavailable rather than filling them from assumptions. Then compare the record with the rule's pattern language, while recognizing that determining whether the facts meet the rule is an authorized compliance or legal task. The exercise is to understand what evidence the rule points toward, not to make a charge.",
  ], "A fictional sequence shows displayed buy orders, later sell executions, then cancellations. List which rule-described facts are present and which remain unverified.", {
    tables: [{
      title: "Pattern facts to verify",
      headers: ["Rule-related element", "Evidence question"],
      rows: [
        ["Displayed orders", "What side, price, size, venue, and entry time?"],
        ["Contra-side execution", "Did an opposite-side order execute, and when?"],
        ["Cancellation and frequency", "Were displayed orders canceled after the execution as part of a frequent pattern?"],
      ],
    }],
  }),
  page("Distinguish self-trades from a prohibited pattern", [
    "A self-trade occurs when orders associated with the same firm interact without changing beneficial ownership. FINRA Rule 5210 supplementary material .02 says unintentional self-trades generally are bona fide, while requiring member firms to maintain policies and procedures reasonably designed to review and prevent a pattern or practice of self-trades from a single algorithm or related trading desks. This distinction prevents a learner from treating every matching transaction as intentional deception.",
    "A trade print may not reveal beneficial ownership or the algorithms that generated each order. Two sides can match for reasons that require internal firm records to understand. The rule's focus includes whether a pattern or practice exists and how orders originate. A public time-and-sales report can trigger a question, but cannot usually answer those internal questions. Preserve the print and identify the exact security, venue, date, and trade conditions.",
    "FINRA Rule 5210 also contains provisions on disruptive quoting and trading activity, which are separate from the self-trade material. A self-trade question concerns whether orders without change in beneficial ownership interacted and whether firm controls address recurring patterns. A disruptive-quoting question involves the specified order sequence and opposite-side executions. Keeping these pathways separate helps the reviewer identify the correct records and avoids collapsing different conduct into one vague accusation.",
    "A reliable summary avoids categorical terms unsupported by evidence. Instead of “the firm traded with itself to rig the market,” a bounded statement might say “the feed reports two executions with matching timestamps; ownership and order origins are not shown.” That statement identifies a verifiable concern and the missing information. It can be escalated through a proper channel without accusing a particular person or assuming that a record is complete.",
  ], "Rewrite “these matching prints prove a wash trade” as an evidence-bounded note that distinguishes the public print from unknown beneficial ownership and order origin.", {
    definitions: [
      { term: "Self-trade", explanation: "An interaction of orders from the same firm without a change in beneficial ownership, as addressed by FINRA Rule 5210 supplementary material." },
      { term: "Beneficial ownership", explanation: "The underlying ownership interest relevant to determining whether a transaction changed who economically owns the security." },
    ],
  }),
  page("Evaluate promotional claims and market rumors", [
    "A promotional message can affect how people interpret a security, but a post's popularity does not establish that its claims are accurate. Check whether a statement identifies a source, date, issuer filing, or verifiable event. Separate facts about the company from opinions, forecasts, and claims about a guaranteed return. If the message omits uncertainty or presents an unsupported result as certain, record exactly what it says and where it appeared rather than repeating it as established information.",
    "The timing of a post and a price change can be relevant context, but sequence alone does not prove causation. Other information, orders, market conditions, and data coverage may contribute. Likewise, an author who has a position or financial relationship may have an incentive that readers should consider, but that information alone does not prove a legal violation. The evidence should identify the author, any disclosed relationship, the content, publication time, and verifiable source claims.",
    "FINRA Rule 2020 addresses manipulative, deceptive, or fraudulent devices by members; Rule 5210 addresses bona fide transaction and quote publications and specified trading patterns. Those rule texts are narrower and more precise than casual accusations made online. Do not treat every optimistic post as a market-manipulation finding. If a post appears to promote a security using claims that cannot be verified, a safe educational response is to pause, check primary sources, and avoid amplifying the statement.",
    "Avoid directing learners to coordinate buying, short selling, or public pressure against a named person or company. Such action is not evidence collection and can expose people to financial, legal, or privacy risks. Preserve the post and source lawfully if it is relevant to an actual complaint, and report concerns through an appropriate official channel. A market professional or regulator can consider jurisdiction and evidence; a classroom checklist cannot resolve the status of a real promotion.",
  ], "Choose one fictional online claim about an issuer. Separate verifiable facts, opinions, missing disclosures, and a source that could confirm or refute it.", {
    examples: [{
      title: "Claim checking without amplification",
      illustrative: true,
      steps: [
        "A fictional post says an issuer has a guaranteed acquisition.",
        "The learner searches official issuer disclosures and finds no supplied confirmation.",
        "The learner records the claim as unverified rather than repeating it as fact.",
      ],
      conclusion: "A missing confirmation is a reason to preserve uncertainty, not to invent an explanation.",
    }],
  }),
  page("Build a careful conduct assessment", [
    "An initial conduct assessment should list facts before labels. Identify the security, venue, time range, source, order or communication, and the exact sequence observed. Then state which official rule or guidance is relevant. This approach supports a focused comparison with the rule without deciding in advance that the activity was a violation. If the source is a public chart, say so; if order-level or ownership data are missing, identify that gap clearly.",
    "Test alternate explanations that fit the same observations. A canceled order could reflect a changed market view, a risk limit, an order-management adjustment, or another cause. A price rise after a post could reflect several information and order-flow sources. Considering alternatives does not dismiss a concern; it prevents premature certainty and shows what evidence would discriminate among explanations. A strong report can state why the sequence remains worthy of review.",
    "Do not infer intent from a single action. Rule 5210's specified disruptive pattern includes multiple elements and a frequent pattern; Rule 2020 prohibits a manipulative or deceptive device within its scope. The applicable standards require more than a label such as “spoof,” “wash,” or “pump.” Preserve exact words and data, distinguish facts from interpretation, and avoid making a legal determination outside the role and evidence available.",
    "A final assessment can end in one of several reasonable states: the record is consistent with the stated ordinary explanation; the record is incomplete; the record raises a concrete concern for authorized review; or a data quality issue needs correction. It should not present uncertainty as certainty or promise a regulatory outcome. The process is complete when the evidence and limits are clearly documented and routed appropriately, not when a dramatic conclusion has been written.",
  ], "Use a fictional timeline to draft a four-part note: observed facts, alternate explanations, missing evidence, and a safe next step.", {
    tables: [{
      title: "Four-part assessment",
      headers: ["Section", "Prompt"],
      rows: [
        ["Observed facts", "What does the source directly show?"],
        ["Alternatives", "What other explanations fit the same record?"],
        ["Missing evidence", "What would be needed to distinguish them?"],
        ["Next step", "Which authorized source or channel can review it?"],
      ],
    }],
  }),
], [
  choice("What does FINRA Rule 5210 supplementary material .03 describe?", "Specified disruptive quoting and trading patterns with multiple elements", "Any single canceled order", "Any price decline", "Every self-trade", "The provision describes defined patterns and requires attention to the sequence and frequency."),
  choice("Does one canceled displayed order prove manipulation?", "No; the rule-related pattern and context require more evidence", "Yes, always", "Only when the spread is narrow", "Only after market close", "A cancellation alone does not establish the complete rule-described pattern or intent."),
  choice("What does Rule 5210 .02 say about unintentional self-trades?", "They generally are bona fide, with firm controls addressing certain patterns", "They are always illegal", "They prove beneficial ownership changed", "They require a public accusation", "The rule distinguishes unintentional interactions from patterns firms must review and prevent."),
  choice("What information may be missing from a public trade print?", "Beneficial ownership and order origin", "The reported price", "The report's displayed time", "The security identifier in every feed", "Public prints generally do not expose all internal order and ownership details."),
  choice("What does a price rise after an online post establish alone?", "A sequence between two observations", "That the post caused the rise", "That the author violated a rule", "That the claim was true", "Temporal order alone does not establish causation or legal responsibility."),
  choice("How should an unverified promotional claim be treated?", "As unverified until supported by reliable evidence", "As fact if widely shared", "As a guaranteed return", "As proof of manipulation", "Popularity does not establish accuracy."),
  choice("Why preserve exact timestamps and source names?", "To make the sequence and coverage reproducible", "To prove intent automatically", "To avoid checking jurisdiction", "To guarantee a complaint result", "Source and time details let a reviewer evaluate the record's context."),
  choice("Which is the strongest evidence-bounded statement?", "The feed shows a displayed order later canceled; order ownership is unknown", "The trader manipulated the market", "The chart proves a scheme", "All participants were deceived", "The first statement distinguishes the direct observation from missing information."),
  choice("Can a learner determine intent from a price chart alone?", "No; a chart lacks important order-level and contextual evidence", "Yes, from a large move", "Yes, if a post was popular", "Only on a low-volume day", "Price charts alone rarely establish intent or complete rule elements."),
  choice("What is a safe purpose of a conduct assessment?", "Document facts and route a specific concern for appropriate review", "Coordinate trades against a target", "Confront a suspected trader", "Publish private account data", "A bounded report avoids unsafe investigation and unsupported public accusations."),
]);

const supervisionAndReportingLesson = makeLesson(4, [
  page("Understand a firm's supervisory responsibility", [
    "FINRA Rule 3110 requires a member firm to establish and maintain a supervisory system reasonably designed to achieve compliance with applicable securities laws, regulations, and FINRA rules. It calls for written supervisory procedures, defined responsibilities, and a system appropriate to the firm's business. This requirement concerns the firm's control environment. It does not mean that no violation can occur or that a customer can see every internal procedure.",
    "The rule's provisions include reviews of securities-business communications and written procedures for identifying and handling customer complaints. It also addresses inspections and supervisory responsibilities. These controls are intended to support compliance and oversight, but they operate within a firm's scope, personnel, and systems. A customer who has a question about an account should still use the firm's official service or compliance channels rather than assume that an internal review has already resolved it.",
    "Supervision is different from execution quality. Rule 3110 concerns the firm's supervisory system; Rule 5310 concerns best execution for customer orders. A routing issue may raise both questions, but each requires different evidence. One asks whether the customer order was handled under the execution obligation; another asks whether the firm had appropriate supervisory processes. Do not assume that a single order outcome proves the status of firm-wide supervision.",
    "A public-facing report can describe observable facts and request an explanation, but it generally cannot audit a firm's internal control design. Internal procedures, alerts, review logs, and supervisory decisions may be available only to the firm or regulators. A learner should not attempt to obtain restricted records by impersonation, unauthorized access, or pressure. Use the proper customer complaint channel and let an authorized regulator determine whether a broader supervisory review is appropriate.",
  ], "Match three fictional concerns to the right question: order handling, firm supervision, or public data quality.", {
    definitions: [
      { term: "Supervisory system", explanation: "A firm's system and written procedures for overseeing activity and achieving compliance with applicable requirements." },
      { term: "Customer complaint", explanation: "A customer's written or electronic statement of a problem that the firm must capture, acknowledge, and respond to under relevant procedures." },
    ],
    examples: [{
      title: "Separate a trade question from a control question",
      illustrative: true,
      steps: [
        "A customer reports a partial fill that is not explained by the confirmation.",
        "The firm reviews the order record and responds through its complaint procedure.",
        "A concern about repeated supervisory failures is documented separately for qualified review.",
      ],
      conclusion: "An order-level question and a firm-level supervision question are related but distinct.",
    }],
  }),
  page("Preserve records and protect account information", [
    "For an account-specific question, preserve the order ticket, accepted-order confirmation, status history, execution confirmation, statement, and related firm messages. Keep the original files unchanged and make working copies for annotations. Record when each item was received and what account or transaction it concerns. If the document has no timezone or order identifier, note the omission rather than supplying a guess.",
    "Public market records can supplement an account file, but they may not match the customer's exact feed or route. Save the URL, access time, symbol, venue, and displayed time. If a screenshot is the only evidence, retain its original file and explain how it was captured. Do not crop away context in the only copy. A second annotated image can help explain a question while the original preserves the source view.",
    "Privacy matters during evidence handling. Account statements and confirmations can contain names, addresses, balances, and identifiers. Share only information needed to resolve the issue, use the firm's or regulator's secure official submission process, and do not post account documents publicly. Remove unrelated personal information from copies where appropriate, while retaining unaltered originals in a secure place.",
    "A timeline can connect records without making a conclusion. List order receipt, modification, route or venue event if known, execution, cancellation, notification, and any later communication. Use one explicit timezone and preserve the original displayed time. Mark uncertain sequencing and data gaps. This makes it easier for a firm or regulator to locate the relevant record while avoiding the false impression that a missing timestamp was verified.",
  ], "Create a secure evidence checklist for a fictional order complaint, naming what to preserve and what sensitive details not to publish.", {
    tables: [{
      title: "Records and safe handling",
      headers: ["Record", "Preserve", "Protect"],
      rows: [
        ["Order confirmation", "Order terms, ID, accepted time", "Name, account number, address"],
        ["Firm response", "Date, case number, explanation", "Private contact details"],
        ["Public market source", "URL, source time, symbol", "Do not include unrelated account data"],
      ],
    }],
  }),
  page("Use a clear firm complaint process", [
    "FINRA's complaint-program guidance tells customers to contact their firm before filing a complaint with FINRA. If the broker's response is unsatisfactory, it recommends contacting the branch manager or compliance department. The page advises customers who lost money or experienced an unauthorized transaction to complain in writing and retain copies of the letter and related correspondence. This is procedural guidance for the cited FINRA process, not a guarantee about the result.",
    "A written complaint should explain the issue in chronological order, identify the account transaction or communication, and say what resolution or explanation is being requested. Include only relevant records and keep copies. Avoid speculation about motive or statements that cannot be supported. A concise, factual submission can be easier to evaluate than a long narrative that mixes unrelated concerns and unverified online claims.",
    "FINRA says it investigates complaints against brokerage firms and their employees and may refer a complaint to the appropriate regulator if it is outside FINRA's jurisdiction. The page notes that such a referral may delay the process. This makes the product, firm, and jurisdiction important. A FINRA complaint channel should not be represented as the universal route for every investment, asset, or country.",
    "Keep complaint handling separate from personal investment decisions. A complaint is a way to ask for review of a past event, not advice about whether to buy, sell, or recover losses through another trade. Do not pay an unsolicited “recovery agent” to retrieve funds or give them account credentials. Use the contact information on the official firm or regulator website and verify the address independently before sending sensitive material.",
  ], "Draft a short fictional complaint opening with the transaction date, order reference, issue, and requested explanation; omit accusations and unnecessary personal data.", {
    examples: [{
      title: "A neutral complaint summary",
      illustrative: true,
      steps: [
        "Identify the date and order reference.",
        "State what the confirmation shows and what remains unclear.",
        "Request a written explanation and retain a copy.",
      ],
      conclusion: "A neutral record helps the firm identify the transaction without predetermining the result.",
    }],
  }),
  page("Escalate without attempting an unauthorized investigation", [
    "Escalation should match the concern. A question about a customer's accepted order begins with the firm that handled it. A complaint about a FINRA member firm or registered person may fit FINRA's complaint program. A different security, product, or jurisdiction may require another regulator or venue. If the scope is uncertain, consult official regulator guidance rather than selecting a channel based on a social-media recommendation.",
    "Do not access another person's account, impersonate a customer, solicit confidential order records, or attempt to identify a trader through unauthorized means. These actions can violate privacy or law and can damage a legitimate review. Do not confront a suspected participant or coordinate retaliation. Preserve only records you lawfully possess and submit them through a secure official process when appropriate.",
    "A complaint submission should not promise an investigation, a sanction, or return of funds. FINRA's page describes its authority to investigate complaints against member firms and employees and its ability to refer matters outside its jurisdiction. The receiving authority evaluates whether and how to proceed. A customer should keep records and use official channels while avoiding anyone who claims guaranteed recovery for an advance fee.",
    "If there is an immediate physical threat or identity theft, use the appropriate local safety or identity-protection resources in addition to any securities complaint. A market integrity issue is not an emergency service. Keep the report limited to verified facts, preserve relevant documentation, and do not share passwords, private keys, or full account credentials with anyone claiming to investigate a trading concern.",
  ], "For a fictional concern involving an unrelated online trading platform, identify what you should verify before choosing a regulator and list two actions to avoid.", {
    definitions: [
      { term: "Jurisdiction", explanation: "The authority of a regulator or other body over a person, firm, product, location, or conduct." },
      { term: "Secure reporting channel", explanation: "An official submission method intended to transmit relevant information without publicly exposing private records." },
    ],
  }),
  page("Write a concise, evidence-based report", [
    "A useful report begins with a one-sentence issue statement, followed by a chronology and a list of supporting records. Identify the instrument, order reference, date, times and timezones, firm contact history, and the specific discrepancy. Include calculations only with the inputs and method. Distinguish what you directly observed from what another person told you or posted online.",
    "Name the rule or process only when it is relevant and within the known scope. For example, a question about whether a FINRA member used reasonable diligence for an order may point to Rule 5310; a concern about firm supervisory procedures may relate to Rule 3110. Cite the official source and describe the question, but do not state that the rule was violated unless an authorized determination has been made.",
    "A report should include uncertainty. Say when a venue is unknown, an order receipt time is missing, a screenshot cannot be authenticated, or public data cover only one feed. State what additional record would help: an accepted-order history, a routing explanation, or a complete official notice. A clearly identified gap is more useful than a confident guess because it tells the reviewer exactly what remains to be checked.",
    "Before sending, check for accidental disclosure of unrelated personal information, account numbers, credentials, or another person's private data. Use official contact details located independently. Keep a copy and any submission confirmation. Do not pay a third party who promises a guaranteed regulatory result. A report's goal is accurate review, not online exposure or retaliation against a named person.",
  ], "Review a fictional complaint draft and mark each sentence as firsthand fact, calculation, secondhand statement, or unresolved inference.", {
    tables: [{
      title: "Report-quality check",
      headers: ["Check", "Good practice"],
      rows: [
        ["Specificity", "Name the order, date, instrument, and question"],
        ["Evidence", "Attach relevant records and preserve originals"],
        ["Boundaries", "Label uncertainty and protect private information"],
      ],
    }],
  }),
], [
  choice("What does FINRA Rule 3110 require of member firms?", "A supervisory system reasonably designed to achieve compliance", "A guarantee that no violation occurs", "A customer-facing order-routing screen", "A refund for every complaint", "The rule requires a designed supervisory system, not a guarantee of perfect outcomes."),
  choice("What does FINRA's complaint guidance recommend before filing?", "Contact the firm first", "Post the account statement publicly", "Confront the trader", "Pay a recovery company", "The official page tells customers to contact the firm first."),
  choice("What should be preserved for an account-specific order question?", "Order ticket, status history, confirmations, and firm messages", "Only a social-media comment", "A recreated timeline without sources", "Another person's credentials", "Original account and communication records support a reproducible review."),
  choice("Why should account documents not be posted publicly?", "They may contain sensitive personal and financial information", "They are never evidence", "The data becomes more accurate online", "Public posts guarantee a response", "Private data should be shared only when necessary through appropriate secure channels."),
  choice("Can Rule 3110 and Rule 5310 be treated as the same obligation?", "No; supervision and best execution address distinct questions", "Yes, they are identical", "Only for market orders", "Only for small firms", "Rule 3110 concerns supervision; Rule 5310 concerns best execution."),
  choice("What might FINRA do with a complaint outside its jurisdiction?", "Refer it to an appropriate regulator", "Guarantee recovery", "Publish account data", "Declare liability automatically", "FINRA's complaint page says it may refer matters outside its jurisdiction."),
  choice("What is a good complaint style?", "Chronological, specific, and supported by records", "Accusatory and speculative", "Anonymous social-media allegations", "A claim with no transaction details", "A factual, organized complaint is easier to evaluate."),
  choice("What should a learner do with an uncertain timestamp?", "Preserve the original and identify the uncertainty", "Invent a timezone", "Delete the record", "Choose the time that supports a theory", "Uncertainty should be visible rather than silently resolved."),
  choice("Which is an unsafe escalation method?", "Trying to access another person's account", "Using the official firm complaint channel", "Keeping a copy of the report", "Verifying regulator jurisdiction", "Unauthorized access can violate privacy and compromise a review."),
  choice("What should never be promised about a complaint?", "A guaranteed investigation, sanction, or recovery", "That a copy should be retained", "That facts should be organized", "That jurisdiction matters", "Official processes evaluate matters and do not guarantee a particular outcome."),
]);

const integratedIntegrityCaseLesson = makeLesson(5, [
  page("Read the fictional Riverbend Tools order record", [
    "This case is fictional and uses invented names, amounts, and timestamps. Riverbend Tools is a hypothetical listed company. A customer enters a limit order to buy 200 shares at no more than $25.10. A supplied quote snapshot lists a $25.00 bid and $25.04 ask before the order, and a later confirmation reports 150 shares executed at $25.08 with a 50-share remainder canceled. The snapshot time, venue coverage, exact order-receipt time, and reason for cancellation are not supplied.",
    "The first task is to distinguish records from calculations. The quote spread is $0.04, calculated as ask minus bid. The confirmation's reported execution price is $0.04 above that earlier ask, but the timing and accessibility of the quote at order receipt are unknown. This arithmetic does not establish that the customer could have executed 200 shares at $25.04. A quote may change, be inaccessible, or represent limited size; the supplied record does not resolve those conditions.",
    "A public routing disclosure says the firm may receive compensation from some venues. FINRA Rule 5310 includes internalization and payment-for-order-flow arrangements among execution-quality review factors, but the disclosure does not show which route this order took or whether the arrangement affected it. The customer can ask the firm to explain the order's handling and partial cancellation. The firm-level disclosure and the order-specific confirmation should be treated as separate evidence.",
    "A second screenshot shows displayed orders in Riverbend Tools that were canceled later, but it does not identify the participants, venue, opposite-side executions, or whether the pattern recurred. Rule 5210 describes specific disruptive patterns and a frequent-pattern condition. The screenshot may justify an evidence question, but it does not establish the rule elements, intent, or connection to the customer's fill.",
  ], "Calculate the displayed spread and price difference, then list three missing facts that prevent a best-execution conclusion.", {
    examples: [{
      title: "Separate arithmetic from conclusion",
      illustrative: true,
      steps: [
        "Spread: $25.04 ask minus $25.00 bid = $0.04.",
        "Difference from earlier ask: $25.08 execution minus $25.04 ask = $0.04.",
        "Record unknown timing, accessible size, venue coverage, and route.",
      ],
      conclusion: "The calculations describe the supplied values; they do not establish an execution violation.",
    }],
  }),
  page("Identify which evidence answers each question", [
    "The order confirmation can establish the reported fill and remaining quantity, subject to the authenticity and completeness of the record. The original order ticket and status history would help establish what terms were accepted and when the order changed. Synchronized quote or trade data could help compare market conditions at the relevant time. A routing explanation could identify the path taken, while broader execution-quality materials address the firm's review arrangements.",
    "Each record has limits. The public quote snapshot may not reflect every venue or the order's exact arrival. The customer confirmation may omit internal routing details. A routing disclosure may describe a general relationship without identifying an individual order. A screenshot of cancellations may omit the subsequent trades and whether the behavior occurred frequently. A well-formed request should match the missing record to the question rather than ask one document to prove everything.",
    "The case has at least three distinct questions: what happened to the remaining 50 shares; whether the firm used reasonable diligence for this order; and whether the displayed-order sequence warrants market-conduct review. The first is a customer order-status question, the second is a best-execution question under the relevant scope, and the third requires complete order sequence and context. Keeping them separate makes it easier to route each issue to an appropriate reviewer.",
    "Do not treat the price difference as a complete quality measure. It is calculated from a quote snapshot whose exact timing and size are unknown. Likewise, do not treat a disclosed routing relationship as evidence of causation. A reviewer may need to compare multiple markets, order terms, accessible interest, fees, and probability of execution. If those data cannot be obtained, the correct conclusion is that execution quality cannot yet be assessed from the supplied material.",
  ], "Create a three-column evidence map: the case question, the record that could answer it, and why the supplied records are insufficient.", {
    tables: [{
      title: "Question-to-evidence map",
      headers: ["Question", "Useful record", "Current gap"],
      rows: [
        ["Why did 50 shares remain?", "Accepted order and status history", "Cancellation reason and status sequence missing"],
        ["How was the order routed?", "Order-handling or routing explanation", "Venue path and arrival time missing"],
        ["Does the quote pattern match a rule?", "Complete order-level sequence", "Identity, recurrence, executions, and venues missing"],
      ],
    }],
  }),
  page("Prepare a neutral request to the firm", [
    "A neutral request begins with the order identifier, transaction date, security, side, quantity, instruction, and reported fill. It states the discrepancy without assigning motive: the supplied snapshot shows one ask, while the confirmation shows a later execution at another price and a canceled remainder. It asks the firm to explain the accepted terms, order status changes, partial execution, and cancellation. The message should be concise enough for the firm to identify the relevant records.",
    "If the customer asks about execution quality, the question can request the firm's explanation of how it handled the order under its procedures and what supporting records are available. A general statement about routing compensation should not be framed as proof that the relationship changed this fill. If the customer wants to understand the disclosure, ask what it covers and how the firm reviews execution quality. Keep the order-specific question distinct from a broader policy question.",
    "Include only relevant attachments and protect private information. Retain the original confirmation, ticket, and correspondence; redact unrelated account details in copies where appropriate. Use the firm's official contact details, independently verified. Do not send passwords, full login credentials, or unrelated identity documents in a general market question. Record the submission date, case number, and response, and keep the communication in a secure location.",
    "If the firm's response leaves a customer complaint unresolved, FINRA's official complaint program describes how to submit complaints concerning brokerage firms and employees. The guidance recommends contacting the firm first and keeping copies of written correspondence. It also notes that matters outside FINRA's jurisdiction may be referred elsewhere. The process does not guarantee a finding, recovery, or timeframe, and the case should not be presented as a prediction of what a real complaint would produce.",
  ], "Write the first paragraph of a fictional firm inquiry that asks about the 50-share cancellation and execution handling without alleging misconduct.", {
    examples: [{
      title: "Request focused on the missing remainder",
      illustrative: true,
      steps: [
        "Identify the order and quote the confirmation's 150-share fill and 50-share cancellation.",
        "Ask when and why the remainder's status changed.",
        "Ask which order-handling record can clarify the sequence.",
      ],
      conclusion: "The request seeks a record-based explanation and does not assume wrongdoing.",
    }],
  }),
  page("Assess the public quote pattern without overclaiming", [
    "The screenshot's displayed orders and later cancellations may resemble only a portion of one pattern described by FINRA Rule 5210. The supplied data do not show whether the displayed orders were on one side, whether supply or demand changed, whether contra-side orders executed, or whether the same behavior formed a frequent pattern. It also does not identify the participant or reveal activity across other venues. These gaps prevent a comparison with the complete rule description.",
    "The screenshot may also be a display artifact or may not capture the full market state. Verify its source, capture time, security symbol, venue, and any quote conditions. Seek original data from an authorized source if the matter merits review. Do not attempt to unmask a participant or obtain private records. The learner's role is to preserve the material and identify the missing facts, not to conduct an independent investigation.",
    "The public routing disclosure and the screenshot concern different questions. The disclosure relates to a possible relationship considered in execution-quality reviews. The screenshot may concern displayed-order behavior. Neither one proves the cause of the customer's partial fill. A careful report can refer to each independently and explain that no supplied record links them. Avoid constructing a single causal narrative simply because the events involve the same security.",
    "A bounded note might say: “The supplied screenshot shows displayed orders that appear later canceled, but it does not include participant identity, a complete event sequence, contra-side executions, or recurrence. The records are insufficient to determine whether the activity matches a rule-defined pattern. Separately, the firm's public disclosure raises an execution-quality question that requires order-specific routing information.” This is specific, neutral, and clear about what remains unknown.",
  ], "Write a two-sentence assessment of the screenshot, naming one fact it shows and three rule-related elements it does not establish.", {
    tables: [{
      title: "What the screenshot does and does not show",
      headers: ["Available", "Not established"],
      rows: [
        ["Some displayed orders and later cancellations", "Order owner, recurrence, contra-side execution, or intent"],
        ["A capture from a stated source and time, if verified", "Complete venue coverage or relation to the customer order"],
      ],
    }],
  }),
  page("Close the case with facts, limits, and next steps", [
    "The case supports a few bounded statements: the hypothetical confirmation reports 150 shares executed at $25.08 and a 50-share remainder canceled; the supplied earlier quote lists a $25.00 bid and $25.04 ask; the firm has a general disclosure about possible venue compensation; and a screenshot shows displayed orders later canceled. The calculated spread and price difference can be stated with their inputs. All are fictional assumptions, not facts about a real issuer or broker.",
    "The case does not establish that the firm violated Rule 5310, that the disclosed relationship caused the execution, that the quote remained accessible at the relevant time, or that the screenshot meets Rule 5210's defined pattern. It does not reveal who entered the displayed orders or why the remaining quantity was canceled. These are not minor details: they are necessary to connect the observations to a specific obligation or conclusion.",
    "The appropriate next steps are limited and practical: preserve the customer's original order and confirmation; request an order-status and handling explanation from the firm; retain the firm's response; and, if a complaint remains unresolved, consult FINRA's official complaint-program process and verify jurisdiction. A market-conduct concern should be described neutrally with the source and missing records. Do not publicize names or private account data, trade in response to the screenshot, or promise a regulatory result.",
    "A high-quality case conclusion does not need to decide wrongdoing. It should identify which facts are assumed in the exercise, show the calculations, distinguish the order-handling question from the public conduct concern, and list what evidence would support further review. That conclusion is complete because it accurately represents the record. If later verified evidence changes the facts, update the analysis and retain the prior version rather than rewriting the history silently.",
  ], "Write a five-sentence case conclusion that includes the reported fill, the calculated spread, the execution-quality uncertainty, the screenshot limitation, and a safe next step.", {
    examples: [{
      title: "Model evidence-bounded conclusion",
      illustrative: true,
      steps: [
        "Report the hypothetical fill and cancellation from the confirmation.",
        "Show the spread arithmetic from the supplied quote.",
        "Explain why the available data cannot determine best execution.",
        "State which elements are missing from the screenshot.",
        "Recommend a neutral firm inquiry and proper official escalation if unresolved.",
      ],
      conclusion: "Separate questions and explicit limits prevent unsupported accusations.",
    }],
  }),
], [
  choice("What is the spread in the fictional quote?", "$0.04", "$0.08", "$0.10", "$25.04", "The spread is the $25.04 ask minus the $25.00 bid, or $0.04."),
  choice("How many shares does the fictional confirmation report executed?", "150 shares", "50 shares", "200 shares", "250 shares", "The supplied confirmation reports 150 shares executed and 50 canceled."),
  choice("What does the earlier quote establish about execution availability at order receipt?", "Nothing certain because its exact timing and accessibility are unknown", "That 200 shares were available at $25.04", "That the firm violated a rule", "That the quote persisted unchanged", "The scenario does not synchronize the quote with order receipt or prove accessible size."),
  choice("Does the routing disclosure prove it caused the customer's fill?", "No; order-specific routing evidence is missing", "Yes, automatically", "Only because the order was partial", "Only if the price moved", "A general disclosure does not establish the route or cause for an individual order."),
  choice("What is missing from the screenshot for a Rule 5210 pattern assessment?", "Complete sequence, recurrence, and contra-side executions", "The company name only", "The prior day's close only", "The customer's address", "The rule-described pattern requires facts not shown in the screenshot."),
  choice("Which question should go to the firm first?", "Why did the 50-share remainder show as canceled?", "Who should be accused online?", "What will tomorrow's price be?", "How can the screenshot owner be unmasked?", "The firm can explain the customer's own order status and handling."),
  choice("What does the order confirmation most directly support?", "The reported fill and canceled quantity", "All routes the broker considered", "The reason for every quote cancellation", "A legal finding", "The confirmation supports reported transaction details, not every broader question."),
  choice("What is the strongest supported conclusion about the screenshot?", "It shows some displayed orders later canceled, with important context missing", "It proves a manipulation scheme", "It proves best execution failed", "It establishes who entered the orders", "The screenshot is incomplete and does not show identity, recurrence, or all pattern elements."),
  choice("What should the customer do with sensitive order records?", "Submit relevant copies through an official secure channel and retain originals", "Post them publicly", "Send passwords with the complaint", "Give them to an unsolicited recovery agent", "Secure handling protects private data while preserving records."),
  choice("What is the appropriate case outcome from the supplied evidence?", "Document facts, limits, and a neutral next step", "Declare a violation", "Guarantee recovery", "Trade based on the screenshot", "The records support bounded analysis, not a formal misconduct finding."),
]);

export const authoredMarketIntegrityLessons: AuthoredMarketLesson[] = [
  integrityFoundationsLesson,
  executionQualityLesson,
  manipulativeConductLesson,
  supervisionAndReportingLesson,
  integratedIntegrityCaseLesson,
];
