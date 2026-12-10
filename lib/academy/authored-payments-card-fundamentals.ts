import type { LessonPage, LessonQuestion } from "./lessons.ts";

type AuthoredCardLesson = {
  courseId: string;
  lessonId: string;
  language: "en";
  pages: [LessonPage, LessonPage, LessonPage, LessonPage, LessonPage];
  questions: LessonQuestion[];
};

const euInterchangeReference = {
  id: "eu-regulation-2015-751",
  title: "Regulation (EU) 2015/751 on interchange fees for card-based payment transactions",
  publisher: "European Parliament and Council of the European Union",
  url: "https://eur-lex.europa.eu/eli/reg/2015/751/oj/eng",
  accessedAt: "2026-12-10",
  publishedAt: "2015-04-29",
};

const federalReserveReference = {
  id: "federal-reserve-regulation-ii",
  title: "Regulation II (Debit Card Interchange Fees and Routing)",
  publisher: "Board of Governors of the Federal Reserve System",
  url: "https://www.federalreserve.gov/paymentsystems/regii-about.htm",
  accessedAt: "2026-12-10",
  publishedAt: "2024-05-17",
};

const pciDssReference = {
  id: "pci-dss-overview",
  title: "PCI Data Security Standard (PCI DSS)",
  publisher: "PCI Security Standards Council",
  url: "https://www.pcisecuritystandards.org/standards/pci-dss/",
  accessedAt: "2026-12-10",
};

const emvTokenReference = {
  id: "emv-payment-tokenisation",
  title: "EMV Payment Tokenisation",
  publisher: "EMVCo",
  url: "https://www.emvco.com/emv-technologies/payment-tokenisation/",
  accessedAt: "2026-12-10",
};

const definitionsPage = (
  title: string,
  paragraphs: string[],
  definitions: LessonPage["definitions"],
  exercise: string,
  references: LessonPage["references"],
  additionalParagraph = "",
): LessonPage => ({
  id: "",
  title,
  editorialStatus: "research_completed",
  paragraphs: additionalParagraph ? [...paragraphs, additionalParagraph] : paragraphs,
  learningObjectives: [
    "Define the principal payment-system roles using the cited regulatory and standards sources.",
    "Distinguish a general operating model from rules that apply only to a named jurisdiction or product.",
    "Use evidence and explicit assumptions when analyzing a payment scenario.",
  ],
  definitions,
  exercise,
  references,
});

const questionsFor = (items: Omit<LessonQuestion, "id">[], lessonId: string) =>
  items.map((item, index) => ({
    ...item,
    id: `${lessonId}-authored-en-q${index + 1}`,
  }));

function authoredLesson(
  lessonId: string,
  pages: LessonPage[],
  questions: Omit<LessonQuestion, "id">[],
): AuthoredCardLesson {
  return {
    courseId: "payments-card-fundamentals",
    lessonId,
    language: "en",
    pages: pages.map((page, index) => ({
      ...page,
      id: `${lessonId}-authored-page-${index + 1}-en`,
    })) as AuthoredCardLesson["pages"],
    questions: questionsFor(questions, lessonId),
  };
}

const rolesLessonId = "card-networks-and-issuing-fundamentals-chapter-1-lesson-1";
const credentialsLessonId = "card-networks-and-issuing-fundamentals-chapter-1-lesson-2";
const lifecycleLessonId = "card-networks-and-issuing-fundamentals-chapter-1-lesson-3";
const routingLessonId = "card-networks-and-issuing-fundamentals-chapter-1-lesson-4";

export const authoredPaymentsCardFundamentalsLessons: AuthoredCardLesson[] = [
  authoredLesson(rolesLessonId, [
    definitionsPage(
      "Card payments as a multi-party system",
      [
        "A payment card is not a direct transfer from a customer’s account to a merchant’s account. It is an instrument used within a set of agreements, message exchanges, records, and settlement arrangements. The European Union’s interchange-fee regulation defines card schemes, issuing, acquiring, payment-card transactions, and processing activities for its legal scope. PCI Security Standards Council materials identify merchants, processors, acquirers, issuers, and service providers among the entities that may handle or affect card-account data.",
        "A widely used four-party model names the cardholder, merchant, issuer, and acquirer; a payment network or scheme supplies rules and connectivity between participating institutions. Processors may provide technical services for one or more participants. The label “four-party” is a teaching model, not a guarantee that only four organizations touch a transaction. A real purchase can involve gateways, processors, token-service providers, fraud vendors, and settlement institutions.",
        "The issuer provides the card account or payment credential to the cardholder and makes account-level decisions within its responsibilities. The acquirer supports the merchant’s acceptance relationship and routes transaction information through contracted channels. A scheme or network coordinates rules and message interoperability for its participants; it does not necessarily hold the customer’s deposit or itself extend credit. These roles can be delivered by affiliated entities or outsourced providers, so a brand name alone does not establish legal responsibility.",
        "The model matters because a declined authorization, a delayed payout, a disputed purchase, and a compromised credential may involve different actors and records. An analyst should identify the event first, then ask which participant created the relevant record and which contract or rule governs it. Do not infer that the institution visible to the cardholder is the only party responsible for processing or settlement.",
      ],
      [
        { term: "Issuer", explanation: "The institution that issues a card or associated payment credential and maintains the cardholder-side account relationship under applicable arrangements." },
        { term: "Acquirer", explanation: "The institution that provides or supports a merchant’s card-acceptance relationship and submits transactions through contracted processing channels." },
        { term: "Payment-card scheme", explanation: "A set of rules, standards, and participation arrangements that enables card transactions between members; legal definitions vary by jurisdiction." },
      ],
      "Draw the participants in a purchase you know. For each arrow, label whether it represents a payment message, a contractual relationship, data handling, or movement of funds. Mark any party whose exact role you cannot verify.",
      [euInterchangeReference, pciDssReference],
    ),
    {
      id: "",
      title: "Participants, contracts, and accountability",
      editorialStatus: "research_completed",
      learningObjectives: [
        "Map the issuer, acquirer, merchant, cardholder, scheme, and service-provider roles.",
        "Separate the flow of transaction messages from the flow of funds.",
        "Identify which operational facts require confirmation from a participant agreement.",
      ],
      paragraphs: [
        "The cardholder initiates a purchase using a physical card, digital wallet, or another credential supported by the acceptance environment. The merchant accepts the payment method and submits transaction data through its acquiring or payment-service arrangement. An issuer evaluates the request against account, authorization, security, and risk conditions. A network or scheme provides a common framework for eligible participants to exchange messages and apply operating rules. These functions are related, but they are not interchangeable.",
        "A processor is a service provider that performs technical functions such as formatting, routing, message handling, or record delivery for a participant. “Processor” does not always identify one specific legal or operational role: a merchant processor and an issuer processor can sit on different sides of a transaction. A payment gateway can collect and transmit checkout data, but its presence does not prove that it is the acquirer, issuer, or settlement institution.",
        "PCI DSS is a security standard for entities that store, process, or transmit cardholder data or could affect the security of the cardholder-data environment. PCI SSC lists merchants, processors, acquirers, issuers, and service providers as examples of relevant entities. This scope helps explain why data-security responsibility can cross organizational boundaries. It does not replace a contract, determine every party’s legal liability, or describe every country’s consumer-protection rules.",
        "In operational reviews, draw two diagrams instead of one. The first traces authorization and clearing messages; the second traces settlement obligations and eventual merchant funding. A provider may participate in one path but not the other. The distinction prevents a common error: treating a successful network response as proof that the merchant has received final funds.",
      ],
      definitions: [
        { term: "Processor", explanation: "A provider performing defined technical or operational payment functions; its exact responsibilities depend on its service and contract." },
        { term: "Payment gateway", explanation: "A service that can collect and transmit checkout or transaction information; the term alone does not establish acquiring or settlement responsibility." },
        { term: "Cardholder-data environment", explanation: "Systems and processes within the scope defined by the applicable PCI DSS assessment; scope must be determined for the actual environment." },
      ],
      tables: [{
        title: "Role map for a typical purchase",
        headers: ["Participant", "Typical function", "Evidence to verify"],
        rows: [
          ["Cardholder", "Presents a credential and initiates a purchase", "Receipt, account notice, and cardholder agreement"],
          ["Merchant", "Accepts the payment and submits transaction details", "Checkout record and merchant agreement"],
          ["Acquirer", "Supports acceptance and transaction submission", "Acquiring contract and settlement statement"],
          ["Issuer", "Makes account-side authorization decisions", "Issuer account record and authorization response"],
          ["Scheme / network", "Defines participation rules and message connectivity", "Current scheme rules and routing configuration"],
        ],
      }],
      exercise: "Choose an online purchase. List the merchant-facing provider, acquiring institution, card issuer, scheme, and any gateway only when the evidence identifies them. Leave unknown roles explicitly marked “unverified.”",
      references: [euInterchangeReference, pciDssReference],
    },
    {
      id: "",
      title: "Worked example: tracing a purchase without confusing flows",
      editorialStatus: "research_completed",
      learningObjectives: [
        "Trace a simplified purchase from credential presentation through authorization response.",
        "Distinguish message routing from settlement and merchant payout.",
        "State what a receipt or authorization response does not prove.",
      ],
      paragraphs: [
        "Assume a customer presents a card at a merchant for a hypothetical purchase of 80 currency units. The merchant’s terminal or checkout service creates a transaction request and sends it through its contracted acceptance route. An acquiring-side service and network route the request to the issuer or an issuer-side processor. The issuer evaluates the request and returns an approval or decline response through the route. This is a simplified illustration; message formats, routing, risk controls, and participant topology depend on the product and current scheme rules.",
        "An approval means that the issuer has returned an authorization decision under the conditions and data available at that time. It is not, by itself, proof that the merchant has completed clearing, that settlement has occurred, or that a payout has reached the merchant’s bank. A later reversal, cancellation, clearing adjustment, dispute, or operational error may change the state. A receipt is useful evidence of a checkout event, but it does not independently establish final settlement.",
        "The customer-facing transaction amount and the amount eventually funded to a merchant can differ because of refunds, adjustments, fees, currency conversion, aggregation, or settlement timing. Those details depend on product rules and contracts. An analyst should not attempt to reconstruct them from a single authorization line. Instead, compare the transaction identifier, merchant record, acquiring statement, clearing record, settlement report, and bank credit, observing each source’s time zone and event date.",
        "For this example, the correct conclusion is limited: the cardholder attempted an 80-unit purchase and the issuer approved the authorization request. Without later records, the analyst cannot conclude that the transaction was captured, cleared, settled, paid to the merchant, or immune from dispute. This distinction supports accurate customer communication and prevents premature reconciliation.",
      ],
      formulas: [{
        expression: "Authorization approval ≠ clearing completion ≠ settlement ≠ merchant bank funding",
        explanation: "The symbols express distinct operational states, not a universal timing guarantee. Confirm state transitions and definitions with the actual processor, scheme, acquirer, and settlement records.",
      }],
      examples: [{
        title: "Follow an 80-unit purchase across records",
        illustrative: true,
        steps: [
          "Record the checkout time, merchant reference, amount, and currency.",
          "Match the authorization request and response; record the response status and identifiers.",
          "Locate the later clearing record and identify any amount or status change.",
          "Match settlement reporting to the acquirer’s merchant-funding statement and bank credit.",
        ],
        conclusion: "Each record supports a different claim. Do not label authorization as final settlement.",
      }],
      exercise: "Create a four-row evidence ledger for checkout, authorization, clearing, and merchant funding. For each stage list the record needed and one unresolved question.",
      references: [euInterchangeReference, federalReserveReference],
    },
    {
      id: "",
      title: "Case study: locating responsibility for a delayed payout",
      editorialStatus: "research_completed",
      learningObjectives: [
        "Separate a customer authorization issue from a merchant-funding delay.",
        "Use evidence to narrow which participant should investigate an exception.",
        "Avoid attributing fault without the relevant transaction and settlement records.",
      ],
      paragraphs: [
        "Illustrative case: a small merchant sees an approved card payment in its checkout dashboard, but the expected bank credit is absent the next morning. The merchant assumes that the card network withheld the money. That claim is not yet supported. The dashboard may show an authorization, a captured sale, an aggregate batch, or a status supplied by a processor. The first task is to identify exactly which event the label “approved” represents.",
        "The merchant records the purchase date, amount, currency, transaction reference, terminal or channel, and the dashboard’s status definition. It then checks whether the transaction was submitted for clearing and whether a settlement batch includes it. If the batch is present, the merchant compares the acquirer’s payout schedule, fees, reserves, refunds, and bank details. If the transaction is absent from clearing, the merchant’s acceptance provider can investigate submission or capture. If settlement is recorded but the bank credit is missing, the acquirer and receiving bank can trace the transfer using their references.",
        "The investigation should preserve the sequence and avoid duplicate resubmission. Submitting a second charge to “fix” a missing payout can create a duplicate customer transaction. The merchant should not ask for full card credentials by ordinary email or share sensitive authentication data in support tickets. PCI DSS scope and specific controls must be determined for the environment; this lesson does not replace the applicable standard, an assessment, or the merchant’s acquirer instructions.",
        "A sound finding separates confirmed facts from hypotheses: “authorization approved at 14:02 UTC” is a fact if the record supports it; “network failed to pay us” is a hypothesis until the clearing, settlement, acquiring, and bank evidence is reviewed. Escalate through verified support channels and use the exact identifiers requested by the responsible provider. Do not publish cardholder data or conduct an unsafe independent investigation.",
      ],
      examples: [{
        title: "Evidence-led escalation",
        illustrative: true,
        steps: [
          "Confirm whether the dashboard status is authorization, capture, batch submission, or payout.",
          "Match the transaction identifier to clearing and settlement reports.",
          "Compare the acquirer’s payout statement with bank credits and documented deductions.",
          "Escalate only the unresolved gap to the participant that owns the next record.",
        ],
        conclusion: "A delayed bank credit cannot be attributed to a scheme from an authorization screen alone.",
      }],
      tables: [{
        title: "Exception-routing guide",
        headers: ["Missing evidence", "Likely investigation owner", "Next safe question"],
        rows: [
          ["Capture or clearing submission", "Merchant platform, gateway, or acquirer", "Was the approved transaction submitted and accepted for clearing?"],
          ["Settlement batch reference", "Acquirer or settlement provider", "Which settlement cycle and reference contain the transaction?"],
          ["Merchant payout details", "Acquirer and receiving bank", "Was funding initiated, adjusted, held, or rejected?"],
        ],
      }],
      exercise: "Write a neutral support escalation using only a transaction reference, amount, currency, timestamps, and status records. Exclude full card numbers and secret authentication data.",
      references: [pciDssReference, euInterchangeReference],
    },
    definitionsPage(
      "Synthesis, decision checklist, and knowledge assessment",
      [
        "A card payment is a coordinated process rather than a single transfer performed by one branded company. The cardholder and merchant interact through acceptance services; issuer and acquiring-side institutions participate under their agreements; a scheme or network provides rules and connectivity; processors and other service providers perform contracted functions. Exact role boundaries and legal duties vary by jurisdiction, product, and participant agreement.",
        "Keep the message flow separate from the funds flow. An authorization response reports an account-side decision under specified conditions. Clearing records a transaction for subsequent processing under the applicable arrangements. Settlement discharges obligations among participants according to those arrangements, while merchant funding is a separate payout event. A status shown in one system cannot prove every later stage.",
        "For an operational question, name the event, identify the record owner, preserve identifiers, compare timestamps and amounts, and state what evidence is missing. Use agreements and official rules rather than assumptions about which institution owns a task. Security questions require the relevant PCI DSS scope and current controls; jurisdiction-specific questions require current local law and qualified advice.",
        "The cited EU interchange regulation and U.S. Regulation II have distinct legal scopes. They do not create a single global card rulebook. PCI DSS is an industry security standard, not a universal payment law. A professional analysis says where a rule applies, distinguishes it from a network contract, and avoids presenting an illustrative flow as a guaranteed timeline or legal conclusion.",
      ],
      [
        { term: "Authorization", explanation: "A decision message for a requested transaction; an approval alone does not prove later clearing, settlement, payout, or immunity from dispute." },
        { term: "Clearing", explanation: "A later transaction-processing stage in which transaction details are submitted and exchanged under the applicable scheme and participant arrangements." },
        { term: "Settlement", explanation: "The discharge of payment obligations between relevant participants under the applicable settlement arrangement; it is distinct from merchant payout." },
      ],
      "Homework: map one card transaction using a sequence diagram and an evidence table. Cite one official rule or standard, mark jurisdiction and product scope, and list three conclusions that cannot be drawn from an authorization approval alone.",
      [euInterchangeReference, federalReserveReference, pciDssReference],
      "A reviewer can test the map by asking whether each arrow represents data, a decision, a legal relationship, or funds. If one arrow carries several meanings, split it into separate steps and identify the system that records each event. This makes later disputes and settlement investigations easier to reproduce.",
    ),
  ], [
    { type: "multiple-choice", prompt: "Which statement best describes the four-party card model?", options: ["It is a teaching model for cardholder, merchant, issuer, and acquirer, while other providers may also participate.", "Exactly four legal entities always handle every card payment.", "The network always holds the cardholder’s deposit.", "The acquirer always issues the card."], answer: "It is a teaching model for cardholder, merchant, issuer, and acquirer, while other providers may also participate.", explanation: "The four-party model names common roles; processors, gateways, token providers, and settlement services may add participants." },
    { type: "multiple-choice", prompt: "What is the issuer’s typical role in a card purchase?", options: ["Maintain the cardholder-side account and evaluate authorization requests", "Operate every merchant terminal", "Guarantee that the merchant receives funds immediately", "Set every local consumer-protection law"], answer: "Maintain the cardholder-side account and evaluate authorization requests", explanation: "The issuer makes account-side decisions within its responsibilities; it does not control every merchant, legal, or settlement function." },
    { type: "multiple-choice", prompt: "Why should message flow and funds flow be mapped separately?", options: ["A provider can handle messages without being the participant that settles or funds the merchant.", "They are always identical and simultaneous.", "Only the cardholder sends payment messages.", "Settlement never involves institutions."], answer: "A provider can handle messages without being the participant that settles or funds the merchant.", explanation: "Processing and routing are service functions; settlement and merchant payout follow separate arrangements and records." },
    { type: "true-false", prompt: "An authorization approval by itself proves that a merchant has received final funds.", answer: false, explanation: "Authorization, clearing, settlement, and merchant funding are distinct states; later records are needed to establish subsequent events." },
    { type: "multiple-choice", prompt: "Which source establishes PCI DSS as a baseline for entities that store, process, or transmit card-account data?", options: ["PCI Security Standards Council", "The merchant’s checkout receipt", "A social-media post", "A generic bank statement"], answer: "PCI Security Standards Council", explanation: "PCI SSC describes PCI DSS scope and intended audiences; the actual environment still needs a proper scope determination." },
    { type: "multiple-choice", prompt: "Which participant most directly supports the merchant’s card-acceptance relationship?", options: ["Acquirer", "Cardholder", "Issuer only", "Token requester"], answer: "Acquirer", explanation: "The acquirer supports the merchant acceptance relationship and transaction submission under the relevant agreement." },
    { type: "multiple-choice", prompt: "A merchant sees “approved” but has no bank credit. What should it check first?", options: ["What event the dashboard label represents and whether clearing, settlement, and payout records exist", "Whether to charge the customer again immediately", "Whether the network withheld funds, assumed without evidence", "Whether to email the full card number to support"], answer: "What event the dashboard label represents and whether clearing, settlement, and payout records exist", explanation: "The label may refer only to authorization; match transaction, clearing, settlement, acquirer, and bank evidence before assigning a cause." },
    { type: "true-false", prompt: "A payment gateway is necessarily the issuer or the settlement institution.", answer: false, explanation: "A gateway can collect and transmit checkout information; its name alone does not establish issuing or settlement responsibilities." },
    { type: "multiple-choice", prompt: "Which evidence best supports a claim that merchant funds were paid?", options: ["The relevant acquirer payout record matched to a bank credit", "An authorization approval alone", "A terminal screen with no transaction reference", "A card network logo"], answer: "The relevant acquirer payout record matched to a bank credit", explanation: "A bank credit and matching payout record address merchant funding more directly than an authorization or brand display." },
    { type: "short-answer", prompt: "Name two records needed to distinguish an approved authorization from completed merchant funding.", answer: "clearing record and bank credit", explanation: "A clearing record supports the later transaction stage; a bank credit or matched acquiring payout supports merchant funding. Other appropriate records may also be used if their event definitions are clear." },
  ]),
  authoredLesson(credentialsLessonId, [
    definitionsPage(
      "Card credentials and the data they represent",
      [
        "A payment card credential is a set of data and controls that enables a payment request to be associated with an account or payment token. In a traditional card transaction, the primary account number (PAN) identifies the payment account within relevant processing arrangements. Other data may identify expiration, transaction channel, or authentication context. A credential is not the same thing as available funds, a final payment, or proof that the person presenting it is authorized.",
        "The PCI Security Standards Council describes PCI DSS as a baseline of technical and operational requirements intended to protect payment-account data. Its stated audience includes entities that store, process, or transmit cardholder data or sensitive authentication data, and entities that can affect the security of the cardholder-data environment. This makes data-flow mapping important: a merchant may rely on a provider, but outsourcing functions does not automatically remove every security obligation.",
        "EMVCo payment tokenization replaces a PAN with a distinct EMV Payment Token, and the token can be constrained to a merchant, device, or payment scenario. That constraint can reduce the usefulness of exposed token data, but it does not eliminate account takeover, compromised devices, malicious checkout pages, or provider-side risks. Tokenization is a specific data-substitution and lifecycle system; it should not be used as a synonym for encryption, hashing, or every proprietary token format.",
        "A careful analyst asks what credential type was used, which environment handled it, what scope the provider claims, and how the credential is provisioned, suspended, replaced, and retired. Never request or reproduce full account credentials or sensitive authentication data in ordinary notes. Use authorized test values and official provider instructions for demonstrations.",
      ],
      [
        { term: "Primary account number (PAN)", explanation: "The card account identifier used within payment arrangements; handling and protection requirements depend on the actual data and environment." },
        { term: "EMV Payment Token", explanation: "An alternative value replacing a PAN in supported transactions and potentially restricted to a merchant, device, or payment scenario." },
        { term: "Sensitive authentication data", explanation: "A category of payment data subject to specific PCI DSS controls; exact handling must follow the current standard and environment assessment." },
      ],
      "Draw a data-flow map for an online checkout without including real card data. Mark where a PAN, a payment token, or no account credential is present, and identify every provider that stores, processes, or transmits it.",
      [pciDssReference, emvTokenReference],
    ),
    {
      id: "",
      title: "Credential lifecycle: provision, use, suspend, replace",
      editorialStatus: "research_completed",
      learningObjectives: [
        "Describe card-credential lifecycle stages without confusing a physical card with an account.",
        "Explain why replacement, suspension, and revocation may affect different credential forms.",
        "Identify lifecycle evidence needed to investigate an unexpected payment attempt.",
      ],
      paragraphs: [
        "A credential lifecycle begins before a purchase. An issuer or authorized provider provisions a card credential and associates it with an account and rules. The cardholder may activate it, use it for a transaction, lock or suspend it, report loss, or receive a replacement. A digital wallet may also hold a device-bound payment token whose lifecycle is managed through different parties. The visible card, PAN, account, wallet token, and merchant-stored reference are related objects, not interchangeable identifiers.",
        "Suspending a physical card may prevent certain new transactions, but treatment of network tokens, recurring transactions, offline approvals, or already authorized transactions depends on issuer controls, product rules, and the transaction state. Replacing a card may change the PAN while an account remains open; a token service may update or suspend a token through its own lifecycle. Never assume one status field reflects every credential in circulation.",
        "A defensible lifecycle record distinguishes the account reference from the credential reference, records the event and effective time, and identifies the system that made the change. It avoids putting full PANs or sensitive authentication data into general incident notes. Where the system exposes only masked values or token references, preserve those approved identifiers and follow the issuer’s or service provider’s handling instructions.",
        "For support and investigation, ask narrowly: Was this credential provisioned? Which credential type was used? Was it active at the event time? Was the request authorized, reversed, or merely attempted? Which party owns the token or card status? The answer should come from authoritative issuer or token-service records, not from inference based on a plastic card’s appearance.",
      ],
      definitions: [
        { term: "Provisioning", explanation: "The authorized creation or delivery of a credential or payment token and its association with an account or supported use." },
        { term: "Suspension", explanation: "A state change intended to restrict some future uses; the actual effect depends on provider controls and transaction state." },
        { term: "Credential reference", explanation: "An approved identifier used to distinguish a credential or token in records without exposing secret payment data." },
      ],
      examples: [{
        title: "Lost card with a device token",
        illustrative: true,
        steps: [
          "Record the cardholder’s report time using a verified support process.",
          "Ask the issuer to identify the card and any active wallet tokens through approved masked references.",
          "Compare each attempted transaction’s credential type and authorization timestamp with the status-change records.",
          "Use the issuer’s instructions for replacement, token suspension, and dispute handling.",
        ],
        conclusion: "A replacement card does not, by itself, prove that all associated digital credentials were changed or disabled.",
      }],
      exercise: "Create a lifecycle timeline with separate rows for account, physical card, and wallet token. Add one verified status source and one unknown for each.",
      references: [emvTokenReference, pciDssReference],
    },
    {
      id: "",
      title: "Tokenization, domain controls, and limitations",
      editorialStatus: "research_completed",
      learningObjectives: [
        "Explain what EMV payment tokenization changes and what it does not change.",
        "Relate token-domain restrictions to a bounded payment use case.",
        "Identify residual risks that require controls beyond tokenization.",
      ],
      paragraphs: [
        "EMVCo describes payment tokenization as replacing a primary account number with an EMV Payment Token for supported payment activity. The token can be constrained to a particular merchant, device, or payment scenario. A token service provider participates in token issuance and associated lifecycle functions. EMVCo’s framework is designed to work with the existing payment ecosystem, but a token is not automatically safe merely because it is not the underlying PAN.",
        "A domain restriction limits where or how a token is intended to be used. For example, a device-oriented token may be provisioned for a wallet on a particular device; a merchant-oriented token may be limited to a merchant relationship. These are conceptual examples: actual domains, cryptographic data, assurance, and authorization checks are defined by applicable specifications and participants. A merchant must not invent its own interpretation of token data.",
        "Tokenization differs from encryption. Encryption transforms data so authorized parties can recover it with a key; tokenization substitutes a value whose mapping is managed by a token system. Hashing is generally designed to produce a one-way digest, not a routable payment credential. Implementations may combine these techniques, but the terms describe different properties. Review the system’s actual architecture and approved documentation rather than rely on a product label.",
        "The security benefit is bounded. A token may reduce the value of exposed PAN data, yet attackers can still exploit weak authentication, compromised accounts, malware, social engineering, insecure merchant systems, or token provisioning weaknesses. PCI DSS still applies according to the entity’s actual data and environment scope. Tokenization is one control in a broader security and fraud-management design.",
      ],
      formulas: [{
        expression: "PAN exposure reduction ≠ elimination of payment risk",
        explanation: "Tokenization can constrain the usefulness of exposed account data, but other identity, device, merchant, service-provider, and transaction risks remain.",
      }],
      tables: [{
        title: "Data-protection terms are not interchangeable",
        headers: ["Mechanism", "Core idea", "Question for a reviewer"],
        rows: [
          ["Tokenization", "Substitute a managed token for a PAN in supported use", "What system issues, maps, constrains, and revokes the token?"],
          ["Encryption", "Transform data so authorized key holders can recover it", "Where are keys managed and which systems can decrypt?"],
          ["Hashing", "Produce a digest designed for verification, often one-way", "Is a digest actually suitable for the payment function claimed?"],
        ],
      }],
      exercise: "For an EMV tokenized-wallet flow, list the PAN, token, token service provider, device or merchant domain, and residual risks. Use official documentation for any implementation-specific claim.",
      references: [emvTokenReference, pciDssReference],
      supplementary: [{
        summary: "Reviewing a tokenization claim",
        paragraphs: [
          "Ask the provider which specification version and token program it implements, which party controls token provisioning, and what event revokes or suspends the token. Confirm whether the payment path actually uses the token rather than assuming that a wallet icon means a token was submitted. These details are implementation-specific and should be checked against approved technical evidence.",
        ],
      }],
    },
    {
      id: "",
      title: "Case laboratory: recurring payment after credential replacement",
      editorialStatus: "research_completed",
      learningObjectives: [
        "Investigate a recurring-payment anomaly without assuming how credentials were updated.",
        "Separate a merchant reference from a PAN or network token.",
        "Apply privacy-preserving evidence collection.",
      ],
      paragraphs: [
        "Illustrative case: a customer replaces a compromised physical card, but a subscription payment later receives an authorization response. The customer concludes that the merchant must have retained the old card number. That explanation is possible but not established. The transaction could involve a network token, an account-updater service, a merchant-stored credential, a previously authorized transaction, or another arrangement. The responsible parties and allowed updates depend on the product and contracts.",
        "The investigator begins with a masked issuer record and transaction reference. The issuer identifies whether the request used the replaced PAN, a token, or another credential indicator in its systems. The merchant and acquirer confirm the credential-on-file or recurring-payment indicators and the submission path. The token provider, if relevant, confirms token state and lifecycle events through an approved process. The analyst records only what each authoritative source says and its timestamp.",
        "The customer can be directed to the issuer’s official dispute and card-control channel; the lesson does not decide the legal result or promise a refund. The merchant should review its documented consent and recurring-payment process, but must not be sent sensitive authentication data by insecure email. PCI DSS scope and privacy duties depend on the actual environment and jurisdiction. Do not attempt to probe a live card number or impersonate the customer.",
        "The final case note separates confirmed evidence from hypotheses, such as: replacement date, masked credential identifier, token status source, transaction date, recurring indicator, authorization result, and dispute reference. It states whether the old PAN was actually present in the new request. If the records cannot answer that question, the conclusion remains unresolved and the case is escalated to the relevant issuer, acquirer, or token provider.",
      ],
      examples: [{
        title: "Evidence table for a post-replacement transaction",
        illustrative: true,
        steps: [
          "Issuer: confirm the credential form and masked reference used in the request.",
          "Merchant/acquirer: verify stored-credential and recurring indicators and the submitted transaction reference.",
          "Token provider: if a token is involved, verify lifecycle status through its authorized channel.",
          "Customer: use issuer-approved card controls and dispute procedures; do not share secrets with investigators.",
        ],
        conclusion: "A post-replacement authorization does not by itself prove that the merchant used the old PAN.",
      }],
      exercise: "Write a privacy-preserving incident summary with four confirmed facts, three hypotheses, and the next responsible party for each unresolved item.",
      references: [emvTokenReference, pciDssReference],
      supplementary: [{
        summary: "Check the event boundary",
        paragraphs: [
          "Ask whether the record describes an attempted authorization, an approval, a capture, or a later clearing event. A status may refer to a different stage than the customer-facing label suggests. Recording that boundary prevents an investigator from treating a token-status update as proof that an earlier transaction used the same credential.",
        ],
      }],
    },
    definitionsPage(
      "Credential assessment, glossary, and knowledge check",
      [
        "Payment credentials connect a transaction request to an account or tokenized payment arrangement. A PAN, a wallet token, a merchant reference, a physical card, and the underlying account are distinct objects. Their lifecycle events may be controlled by different institutions. Reviewers should identify the credential form and source record before drawing conclusions about card replacement, authorization, or compromise.",
        "PCI DSS provides a baseline for protecting card-account data within the applicable environment; PCI SSC identifies entities across the acceptance and issuing chain as potential participants in that scope. EMVCo payment tokenization substitutes an EMV Payment Token for a PAN and can restrict token use to a domain. These controls have different purposes and neither eliminates every fraud or operational risk.",
        "A strong investigation uses masked or approved references, timestamps, transaction identifiers, and authoritative issuer, merchant, acquirer, and token-service records. It avoids exposing full card data or secret authentication data in general notes. It also distinguishes a tokenization specification from a particular product’s behavior and verifies the current provider documentation before making implementation claims.",
        "Use this lesson as a conceptual foundation, not as a substitute for the current PCI DSS, EMVCo specifications, issuer terms, network rules, or local law. When an incident involves live credentials, follow the institution’s security, privacy, and dispute procedures. Never conduct a test against a real customer card without explicit authorization and an approved environment.",
      ],
      [
        { term: "Domain restriction", explanation: "A limit on the merchant, device, or payment scenario in which a payment token is intended to be used." },
        { term: "Token service provider", explanation: "A service role involved in managing payment-token issuance or lifecycle under applicable tokenization arrangements." },
        { term: "Residual risk", explanation: "Risk that remains after a control is applied, such as account takeover, device compromise, weak authentication, or provider failure." },
      ],
      "Homework: produce a one-page credential lifecycle and data-flow diagram for a wallet purchase. Use only masked identifiers, cite PCI SSC and EMVCo, and list residual risks that tokenization does not address.",
      [emvTokenReference, pciDssReference],
      "A strong diagram distinguishes the consumer-facing card art from the credential sent in the transaction. It also shows which provider can provision, suspend, or replace each credential, and labels what evidence confirms the transition. If a data store or lifecycle owner is unknown, record that uncertainty rather than assuming the merchant, issuer, or wallet provider controls it.",
    ),
  ], [
    { type: "multiple-choice", prompt: "What does EMV payment tokenization do in the described model?", options: ["Replaces a PAN with an EMV Payment Token that may be constrained to a use domain", "Guarantees every transaction is legitimate", "Deletes the cardholder’s underlying account", "Makes PCI DSS irrelevant"], answer: "Replaces a PAN with an EMV Payment Token that may be constrained to a use domain", explanation: "EMVCo describes replacement of the PAN with a token, potentially restricted to a merchant, device, or scenario; risk controls remain necessary." },
    { type: "multiple-choice", prompt: "Which statement best distinguishes tokenization from encryption?", options: ["Tokenization substitutes a managed value; encryption transforms data for recovery by authorized key holders.", "They are identical terms for every payment system.", "Encryption never uses keys.", "A token is always a one-way hash."], answer: "Tokenization substitutes a managed value; encryption transforms data for recovery by authorized key holders.", explanation: "The mechanisms have different properties and purposes; implementations may use both, but the terms are not interchangeable." },
    { type: "true-false", prompt: "Replacing a physical card necessarily proves that every related wallet token has been revoked.", answer: false, explanation: "Physical-card and token lifecycles may be managed separately; verify token status with the responsible issuer or token provider." },
    { type: "multiple-choice", prompt: "Which organization publishes PCI DSS?", options: ["PCI Security Standards Council", "European Central Bank only", "The cardholder’s merchant", "A single card issuer"], answer: "PCI Security Standards Council", explanation: "PCI SSC develops and publishes the PCI DSS standard; actual scope depends on the system and environment." },
    { type: "multiple-choice", prompt: "What is the safest identifier for a general incident note?", options: ["An approved masked or token reference", "Full PAN plus sensitive authentication data", "A photograph of both sides of the card", "A password sent by email"], answer: "An approved masked or token reference", explanation: "Use authorized references and follow data-handling rules; do not expose credentials or secret authentication data in ordinary notes." },
    { type: "multiple-choice", prompt: "Why can an authorization appear after a physical card is replaced?", options: ["Several credential and transaction-lifecycle explanations are possible and must be verified.", "It always proves the merchant stole the old PAN.", "It proves tokenization failed.", "It can only be a bank error."], answer: "Several credential and transaction-lifecycle explanations are possible and must be verified.", explanation: "A token, account updater, stored credential, or earlier transaction state may be involved; source records are needed." },
    { type: "multiple-choice", prompt: "Which data-flow question helps determine PCI DSS relevance?", options: ["Which entities store, process, transmit, or can affect the cardholder-data environment?", "Which brand logo is largest?", "How many pages are in the receipt?", "Does the merchant have a social-media account?"], answer: "Which entities store, process, transmit, or can affect the cardholder-data environment?", explanation: "PCI DSS scope focuses on data handling and systems that can affect the cardholder-data environment." },
    { type: "true-false", prompt: "A tokenized credential eliminates account takeover and compromised-device risks.", answer: false, explanation: "Tokenization can reduce the value of exposed PAN data, but identity, device, authentication, and provider risks remain." },
    { type: "multiple-choice", prompt: "Who should confirm the lifecycle state of an issuer-managed payment credential?", options: ["The issuer or authorized provider using its authoritative records", "An unrelated online forum", "A merchant guessing from a masked card", "A student using a live test charge"], answer: "The issuer or authorized provider using its authoritative records", explanation: "Lifecycle state should be verified by the party that owns or manages the credential, using approved support channels." },
    { type: "short-answer", prompt: "Name one protection goal of a domain-restricted payment token.", answer: "limit where the token can be used", explanation: "A token may be constrained to a merchant, device, or payment scenario, reducing the usefulness of exposure outside that domain." },
  ]),
  authoredLesson(lifecycleLessonId, [
    definitionsPage(
      "Authorization is a decision, not settlement",
      [
        "Authorization is the stage in which a transaction request is evaluated and a response is returned through the relevant processing path. The response may approve, decline, or request another action according to the product, issuer, risk controls, and network rules. An approval should be interpreted narrowly: it reflects a decision on the request as submitted at that moment, not a promise that every later process will complete.",
        "A merchant may then complete or capture the transaction, submit transaction data for clearing, and receive funds through settlement and payout arrangements. The lifecycle is not always a simple linear sequence. A transaction can be reversed, adjusted, partially captured, delayed, disputed, or excluded from a batch. Product-specific and network-specific rules determine timing and permitted actions; this lesson presents a conceptual model only.",
        "The European Union’s interchange-fee regulation defines categories and processing roles within its legal scope. The U.S. Federal Reserve’s Regulation II addresses debit-card interchange standards and routing restrictions in its own scope. Neither source creates one universal sequence for all cards, countries, products, or merchants. A reviewer must consult applicable scheme rules, acquirer instructions, issuer information, and local regulation for a real operation.",
        "Operational systems should record stable transaction identifiers and state transitions rather than overwrite an earlier status. “Authorized,” “captured,” “cleared,” “settled,” and “funded” answer different questions. If a dashboard compresses these states into a single label, obtain its data dictionary and trace the underlying records before making a customer-facing or financial conclusion.",
      ],
      [
        { term: "Authorization", explanation: "An issuer-side decision on a transaction request, returned through the applicable payment route; approval does not prove settlement." },
        { term: "Capture", explanation: "A merchant-side or processor-side submission that indicates a transaction is being completed for later processing, subject to the applicable rules." },
        { term: "Reversal", explanation: "A message or record that cancels or reduces a prior transaction state under the relevant procedures; it is not necessarily the same as a refund." },
      ],
      "Inspect a hypothetical payment event log. Label which entries are authorization, capture, reversal, clearing, settlement, or payout, and identify any status that lacks a source definition.",
      [euInterchangeReference, federalReserveReference],
      "A useful timeline keeps both event time and record-ingestion time. A late-arriving message can make a dashboard appear to move backward even when the underlying transaction did not. Preserve the source sequence and ask the provider how it handles duplicate messages, retries, and out-of-order events before interpreting a status change.",
    ),
    {
      id: "",
      title: "From request to response: the authorization path",
      editorialStatus: "research_completed",
      learningObjectives: [
        "Trace a simplified authorization request and response.",
        "Identify why an approval is conditional and time-bound.",
        "Use transaction references to connect system logs without exposing credentials.",
      ],
      paragraphs: [
        "At checkout, a terminal, gateway, or merchant system prepares an authorization request using the data allowed for that channel. The request travels through the merchant’s contracted acceptance route, which may involve an acquirer, processor, network, and issuer processor before reaching the issuer’s authorization system. The issuer evaluates the request using the data and controls available. The response returns through the route to the merchant’s system.",
        "The response status is not a valuation of the merchant’s service and is not a general statement that the cardholder has sufficient funds for every future transaction. A later change in account state, risk decision, network issue, expiry, merchant completion, or processing error may affect what happens next. An approval can also create a temporary hold or affect available balance according to the issuer’s product and local law; the exact treatment must be verified with the issuer.",
        "Transaction identifiers help connect records across systems, but they may differ or be transformed at each service boundary. A trace should preserve the original merchant reference, network reference where supplied, acquirer reference, timestamps, amount, currency, and response. Use masked account references. Avoid logging full PAN or sensitive authentication data in general-purpose telemetry unless an approved, scoped process permits it.",
        "When a transaction is declined, do not infer a single cause from a generic response code. The issuer may decline for account, security, limit, or risk reasons, while a communication failure may leave the merchant without a final response. The merchant should follow its approved retry and customer-support rules; repeated requests can create confusing outcomes. Only the issuer or responsible processor can interpret its own response semantics authoritatively.",
      ],
      examples: [{
        title: "Reconstructing a single authorization",
        illustrative: true,
        steps: [
          "Start with merchant order ID, local time, amount, currency, and masked credential reference.",
          "Find the authorization request and response using the merchant or acquirer reference.",
          "Compare response status, timestamps, and any network reference across system boundaries.",
          "Do not call the transaction settled unless separate clearing and settlement records support that state.",
        ],
        conclusion: "A reproducible authorization trace explains what request received what response, not whether all later stages completed.",
      }],
      exercise: "Create a sample log schema that supports tracing a request while excluding full PAN and sensitive authentication data. Explain one correlation failure that can occur when IDs are regenerated.",
      references: [euInterchangeReference, pciDssReference],
      supplementary: [{
        summary: "Interpreting a timeout",
        paragraphs: [
          "A lost response is not equivalent to a decline or approval. The merchant must follow its acquirer’s idempotency, inquiry, and retry procedure so a network delay does not create an unintended second transaction. Log the attempt identifier and final authoritative status; do not make a new charge merely because the checkout page timed out.",
        ],
      }],
    },
    {
      id: "",
      title: "Capture, clearing, and settlement states",
      editorialStatus: "research_completed",
      learningObjectives: [
        "Distinguish capture from clearing and settlement.",
        "Explain how adjustments and reversals can change a transaction’s path.",
        "Name evidence needed to substantiate each state.",
      ],
      paragraphs: [
        "Capture generally records the merchant’s instruction to complete an authorized purchase for processing. Some acceptance models combine authorization and completion; others separate them. A merchant may capture a different amount after a permitted tip, partial shipment, or adjustment, subject to its contract and network rules. These examples do not grant permission to alter an amount arbitrarily; the merchant must follow applicable disclosure, consent, and scheme requirements.",
        "Clearing exchanges transaction details and financial information among participants for subsequent settlement. A clearing record may include fees, adjustments, or other transaction fields that were not visible in the original authorization display. Settlement is the discharge of obligations among relevant participants through their settlement arrangements. Merchant funding is later or separately described in the acquirer’s payout record and may be net of agreed deductions.",
        "Reversal and refund are not synonyms. A reversal may cancel or reduce an authorization or a transaction state before or during downstream processing. A refund is a new transaction or credit event linked to a prior purchase under the applicable process. If a customer sees a pending amount disappear, that does not necessarily mean a refund has posted; if a refund is initiated, it may not appear in the same cycle as the original purchase.",
        "A strong operations dashboard stores event history and event-time definitions. It does not replace “approved” with “paid” merely because the request succeeded. The record should identify source system, event type, amount and currency, reference IDs, effective time, processing time, and any correction. Where terms vary across vendors, maintain a mapping rather than assume that two systems use “settled” identically.",
      ],
      tables: [{
        title: "State and evidence distinctions",
        headers: ["State", "What it supports", "What it does not prove alone"],
        rows: [
          ["Authorized", "A request received an approval response", "Clearing, settlement, merchant payout"],
          ["Captured", "The merchant submitted completion data", "Acceptance into a final settlement cycle"],
          ["Cleared", "Transaction details entered a clearing process", "Bank credit to the merchant"],
          ["Settled", "Participant obligations were discharged under the arrangement", "That a merchant’s own bank posted funds"],
          ["Funded", "A payout record or bank credit supports merchant receipt", "That the original purchase cannot be disputed"],
        ],
      }],
      exercise: "For a hypothetical partial shipment, list which event states may exist before the first parcel ships and after the second capture. State which details require confirmation from the acquirer.",
      references: [euInterchangeReference, federalReserveReference],
      supplementary: [{
        summary: "Event time versus posting time",
        paragraphs: [
          "Customer-facing banking applications can display pending and posted entries on a schedule different from a merchant’s batch processing. A reconciliation should keep the transaction’s effective date, the participant’s processing date, and the customer-visible posting date in separate fields. Mixing those dates can create a false duplicate or a mistaken claim that a refund failed.",
        ],
      }],
    },
    {
      id: "",
      title: "Case laboratory: duplicate authorization and a missing capture",
      editorialStatus: "research_completed",
      learningObjectives: [
        "Analyze two authorization records without assuming two settled charges.",
        "Determine whether capture and clearing evidence exists for each reference.",
        "Escalate unresolved duplicates using safe and traceable records.",
      ],
      paragraphs: [
        "Illustrative case: a customer sees two pending card entries for one online order. The merchant dashboard shows one order, and support proposes issuing a refund immediately. First determine whether the entries are two approved authorizations, one authorization plus a retry, or two captured transactions. Pending display, merchant order ID, authorization identifiers, and posted clearing records answer different questions.",
        "The analyst matches each authorization to its response and records amount, currency, timestamps, and references. Next, the acquirer or processor confirms which records were captured and submitted for clearing. If only one authorization was captured and the other was reversed or expired according to the issuer’s rules, a refund may not be the correct operation. If two transactions cleared, the merchant follows its established duplicate-charge refund and dispute process.",
        "Do not ask the customer to share a full card number, security code, or one-time authentication code. Use the issuer’s official channel for account-side status. Merchant support should use approved masked identifiers and not promise a release date that it cannot control. Pending-transaction display and release timing depend on issuer and local rules; the support response should explain the evidence available rather than invent a universal duration.",
        "The case ends with one of three evidence-based outcomes: duplicate authorization only, duplicate captured/cleared transactions, or unresolved because a record is missing. Each outcome has a different next owner. The objective is not to force a fast conclusion but to prevent a duplicate charge or refund from creating a second accounting exception.",
      ],
      examples: [{
        title: "Three-branch decision path",
        illustrative: true,
        steps: [
          "Two authorizations, one capture: ask the issuer/acquirer for reversal or expiry status before refunding.",
          "Two captured and cleared records: follow the merchant’s documented duplicate-payment refund process.",
          "Missing or conflicting records: preserve both references and escalate to the party that owns the missing record.",
        ],
        conclusion: "Two pending entries are evidence of two displayed events, not conclusive proof of two settled purchases.",
      }],
      exercise: "Write a customer-safe response for the unresolved branch. Include what is confirmed, what record is being checked, and which party owns the next update.",
      references: [euInterchangeReference, federalReserveReference],
      supplementary: [{
        summary: "Avoiding a compensating error",
        paragraphs: [
          "Before issuing a refund or retry, confirm that the original transaction state permits that action and that the operation will reference the correct sale. A premature compensating transaction can create a second balance change and make the audit trail harder to interpret. Keep the case open with a clear owner when authoritative records have not yet arrived.",
        ],
      }],
    },
    definitionsPage(
      "Lifecycle review, operational controls, and assessment",
      [
        "Authorization, capture, clearing, settlement, and merchant funding represent distinct events in the card-payment lifecycle. The details are shaped by card product, merchant configuration, scheme rules, acquirer procedures, issuer controls, and jurisdiction. A simplified sequence helps learners reason about the events, but it cannot replace the implementation documentation for a real production system.",
        "Preserve each event as a separate record with its source, identifier, amount, currency, event time, processing time, and status definition. Link records through approved references and keep sensitive account data out of ordinary logs. When systems disagree, the responsible participant should explain its status semantics and provide the relevant evidence.",
        "In an exception, determine whether the question concerns an authorization decision, capture submission, clearing entry, inter-participant settlement, or merchant payout. Identify the record owner for that stage before escalating. Avoid duplicate charging, premature refunds, or guarantees about pending-entry release. Customer communication should use verified facts and the institution’s official process.",
        "The cited sources establish scoped legal and security context, not a global operating timetable. Regulation II applies to specified U.S. debit-card interchange and routing matters; the EU interchange regulation applies in its own legal scope; PCI DSS addresses payment-account-data security. Current scheme rules and local requirements may add or differ from these examples.",
      ],
      [
        { term: "Capture", explanation: "A completion submission that may follow authorization and may be combined with it in some acceptance configurations." },
        { term: "Clearing", explanation: "The exchange and processing of transaction details used to determine obligations for a later settlement process." },
        { term: "Merchant funding", explanation: "The payout or bank-credit event for a merchant, supported by acquirer payout and receiving-bank records." },
      ],
      "Homework: review a fictional event log and classify every row as authorization, reversal, capture, clearing, settlement, refund, or payout. Explain any row that cannot be classified from the evidence.",
      [euInterchangeReference, federalReserveReference],
      "An assessment-ready answer identifies the record that would falsify its current interpretation. For example, an apparent duplicate authorization may be disproved by a single cleared transaction plus a reversal record. A claim of merchant funding needs the acquirer payout and receiving-bank evidence. State this test alongside the conclusion so another learner can reproduce the review. Keep a compact evidence matrix with columns for claim, source owner, record identifier, event time, and confidence. This makes gaps visible: a merchant order proves an order exists, but not that an issuer approved it; an acquirer payout proves a payout instruction, but a matched bank credit better supports receipt. The matrix also helps route each follow-up to the participant able to answer it. When evaluating a disputed conclusion, separate the primary evidence from an explanatory assumption. A processor’s event record can establish what its system received, while the issuer record may be needed to establish an account-side response. Naming that boundary makes the answer appropriately precise.",
    ),
  ], [
    { type: "multiple-choice", prompt: "What does an authorization approval establish most directly?", options: ["The request received an approval decision under the data and controls available at that time", "The merchant has final funds in its bank", "The customer cannot dispute the purchase", "The clearing batch has completed"], answer: "The request received an approval decision under the data and controls available at that time", explanation: "Approval is an authorization result, not evidence that clearing, settlement, payout, or dispute rights are complete." },
    { type: "multiple-choice", prompt: "Which sequence is the most useful simplified model for analyzing card transaction states?", options: ["Authorization, capture, clearing, settlement, merchant funding", "Merchant funding, authorization, checkout, card issuance", "Clearing, card issuance, authorization, checkout", "Settlement, merchant order, credential provisioning"], answer: "Authorization, capture, clearing, settlement, merchant funding", explanation: "The model distinguishes common events; actual systems may combine, omit, delay, or modify stages under product rules." },
    { type: "true-false", prompt: "A reversal and a refund are interchangeable names for the same event.", answer: false, explanation: "A reversal can cancel or reduce an earlier state; a refund is a credit event processed under the applicable transaction procedure." },
    { type: "multiple-choice", prompt: "What should an analyst verify when two pending entries appear for one order?", options: ["Whether each reference was authorized, captured, cleared, or reversed", "Only the merchant’s logo", "Whether to charge again", "Whether the customer will waive dispute rights"], answer: "Whether each reference was authorized, captured, cleared, or reversed", explanation: "Event and clearing records distinguish duplicate authorizations from duplicate completed charges." },
    { type: "multiple-choice", prompt: "Which record most directly supports a merchant-funding claim?", options: ["An acquirer payout record matched to the receiving-bank credit", "An authorization response", "An online cart screenshot", "A card’s expiry date"], answer: "An acquirer payout record matched to the receiving-bank credit", explanation: "The payout and bank records address merchant funding; authorization or checkout records do not establish bank credit." },
    { type: "multiple-choice", prompt: "Why can a captured amount differ from the original authorization in a permitted flow?", options: ["Some merchant procedures allow adjustments such as partial completion, subject to applicable rules", "The merchant can change any amount without limits", "Capture always removes consumer rights", "The issuer has no role in the transaction"], answer: "Some merchant procedures allow adjustments such as partial completion, subject to applicable rules", explanation: "Certain flows support adjustments, but permission and limits come from the applicable product, contract, and scheme rules." },
    { type: "true-false", prompt: "A merchant dashboard’s label “paid” proves the underlying bank payout without a source definition.", answer: false, explanation: "Status labels vary by system; verify event definitions and match payout evidence to bank records." },
    { type: "multiple-choice", prompt: "What is a safe approach to transaction tracing?", options: ["Use approved masked references, timestamps, amounts, and source records", "Store full card credentials in general application logs", "Ask a customer to email a security code", "Replace old states rather than preserve event history"], answer: "Use approved masked references, timestamps, amounts, and source records", explanation: "Traceability should preserve evidence while minimizing sensitive data exposure and retaining distinct state history." },
    { type: "multiple-choice", prompt: "Who should interpret an issuer-specific decline response?", options: ["The issuer or its authorized processor", "Any merchant employee by guessing", "A cardholder from the network logo", "An unrelated settlement bank"], answer: "The issuer or its authorized processor", explanation: "The issuer owns the account-side decision and its response semantics; other parties should not invent the decline reason." },
    { type: "short-answer", prompt: "Name one state that occurs after authorization but before merchant funding in the simplified model.", answer: "capture", explanation: "Capture, clearing, and settlement may occur between authorization and merchant funding, depending on the flow." },
  ]),
  authoredLesson(routingLessonId, [
    definitionsPage(
      "Interchange, merchant pricing, and who pays whom",
      [
        "Card acceptance creates several economic relationships. A merchant typically pays a merchant-service price under its acquiring contract. The acquiring arrangement can include interchange paid to an issuer, scheme or network fees, processor charges, and acquirer margin. The exact components and allocation vary by contract, card product, country, transaction channel, and pricing model; a single “card fee” on a statement may combine multiple items.",
        "Interchange is not identical to the merchant discount or total processing cost. The EU interchange-fee regulation defines interchange fees for card-based transactions and establishes rules in its jurisdiction. U.S. Regulation II establishes standards for certain debit-card interchange fees and rules concerning debit routing. These are separate legal frameworks with different product coverage and exceptions. Neither should be presented as a worldwide rate schedule.",
        "A useful cost analysis begins with a transaction record and a fee statement that identifies the rate basis, fixed components, currency, card type, channel, and any adjustments. Compare equivalent transactions and dates. Do not attribute every fee to the card network or assume interchange is the only cost. If the acquiring contract uses blended pricing, the statement may not expose each underlying component; ask the acquirer what each line represents.",
        "For an illustrative calculation, suppose a contract’s hypothetical fee is 1.2% plus 0.10 currency units on a 50-unit purchase. The percentage portion is 0.60, and the fixed component is 0.10, for 0.70 total before any other charges. These invented values explain arithmetic only; they are not a market quote, legal cap, or recommendation.",
      ],
      [
        { term: "Interchange fee", explanation: "A transfer or fee between relevant participants as defined by applicable card arrangements and law; statutory treatment varies by jurisdiction and transaction type." },
        { term: "Merchant service charge", explanation: "The price charged to a merchant for acceptance services under its acquirer or payment-service contract." },
        { term: "Blended pricing", explanation: "A merchant pricing presentation that combines multiple cost components into one rate or grouped charge." },
      ],
      "Take a hypothetical merchant statement and separate the amount charged to the merchant from any disclosed interchange, scheme, processing, and acquirer components. Label unknown components rather than assigning them by guess.",
      [euInterchangeReference, federalReserveReference],
      "A fee taxonomy should define the payer, recipient, calculation base, and event date for each line. These attributes help distinguish a transaction-level fee from a monthly service charge or an adjustment. If a statement uses a new label, ask the acquirer for its contractual definition and effective date rather than mapping it to a familiar fee by name alone.",
    ),
    {
      id: "",
      title: "Routing choices and jurisdictional limits",
      editorialStatus: "research_completed",
      learningObjectives: [
        "Explain why debit routing may involve more than one enabled network.",
        "Summarize the scope of U.S. Regulation II without generalizing it globally.",
        "Identify evidence needed to verify a merchant routing claim.",
      ],
      paragraphs: [
        "Routing is the selection of a processing path for an eligible transaction. It can affect the network used, transaction handling, fees, availability, and risk controls. The relevant choices depend on card type, account configuration, merchant capabilities, network participation, transaction channel, and legal requirements. Credit and debit products should not be treated as subject to identical routing rules.",
        "The Federal Reserve’s summary of Regulation II states that the rule prohibits issuers and networks from restricting the number of networks over which covered debit transactions may be processed to fewer than two unaffiliated networks, and prohibits restrictions on a merchant’s ability to direct routing over enabled networks. The rule has a specific U.S. debit-card scope and includes exemptions and enforcement arrangements. It does not establish a universal requirement for every country, card product, or payment channel.",
        "The European Union’s interchange regulation includes rules concerning card schemes and processing, but its legal definitions and scope differ from U.S. Regulation II. A cross-border merchant must identify the transaction’s location, card type, participants, and relevant legal regime before asserting that a routing option is required or permitted. Network operating rules and contracts can add technical conditions beyond a statute’s high-level summary.",
        "To investigate a routing complaint, compare the merchant’s enabled network configuration, transaction type, terminal or online route, network identifiers, acquirer statement, and the current applicable rule. Capture the effective date of each rule and distinguish a merchant’s technical capability from its legal right or contractual entitlement. Ask the acquirer or network for authoritative configuration evidence rather than infer route selection from a printed card logo.",
      ],
      definitions: [
        { term: "Routing", explanation: "Selection of a processing network or path for an eligible payment transaction under system configuration, contracts, and applicable law." },
        { term: "Unaffiliated networks", explanation: "Networks that meet the applicable legal test for independence; affiliation and eligibility must be determined under the relevant jurisdiction’s rules." },
        { term: "Routing restriction", explanation: "A technical, contractual, or legal limitation affecting which permitted network can process a transaction." },
      ],
      exercise: "Write a routing review checklist that captures country, debit/credit type, channel, enabled networks, acquirer configuration, transaction route evidence, and the law’s effective date.",
      references: [federalReserveReference, euInterchangeReference],
      supplementary: [{
        summary: "Eligibility before comparison",
        paragraphs: [
          "A network may be technically connected but not available for a particular transaction type or merchant configuration. Before comparing routing cost or performance, establish the eligible route set for each sample. Otherwise the analysis compares options that the merchant could not actually choose and may misstate both the legal question and operational trade-off.",
        ],
      }],
    },
    {
      id: "",
      title: "Worked calculation: compare costs without inventing a rate",
      editorialStatus: "research_completed",
      learningObjectives: [
        "Calculate a hypothetical percentage-plus-fixed merchant fee.",
        "Compare fee scenarios while holding transaction amount and assumptions constant.",
        "Separate educational assumptions from official rates and contract terms.",
      ],
      paragraphs: [
        "Assume a fictional acquirer contract charges 1.2% of transaction value plus 0.10 currency units for each settled transaction. For a 50-unit purchase, the percentage component is 50 × 0.012 = 0.60. Add 0.10 for a total of 0.70, or 1.4% of the purchase amount. This is an invented arithmetic example and does not describe any network’s fee, legal ceiling, merchant quote, or typical price.",
        "Now compare a 200-unit purchase under the same hypothetical contract. The percentage component is 2.40; with the fixed 0.10 fee, the total is 2.50, equal to 1.25% of the amount. The fixed component has a larger proportional effect on a small transaction. This illustrates why two merchant statements should be compared only after accounting for transaction size, fixed charges, channel, and any separate monthly or exception fees.",
        "A second scenario has a hypothetical 1.0% rate plus 0.20 fixed charge. At 50 units, that is 0.50 + 0.20 = 0.70; the total matches the first scenario for this specific amount but does not imply the contracts are equivalent at other amounts. At 200 units, the second is 2.00 + 0.20 = 2.20, compared with 2.50 in the first. A single observed transaction therefore cannot establish which pricing model is cheaper overall.",
        "A careful analyst labels each assumption, calculates the same set of transactions under each contract, and includes refunds, chargebacks, cross-border items, currency conversion, minimums, and taxes only when the statement and agreement support them. Regulatory interchange standards are not the same as a merchant’s complete processing price. Use current official rules and the signed contract to interpret actual obligations.",
      ],
      formulas: [{
        expression: "Illustrative transaction fee = (transaction amount × hypothetical percentage rate) + hypothetical fixed fee",
        explanation: "This arithmetic is for comparing fictional contract inputs only; do not treat it as an official network rate or legal interchange formula.",
        variables: [
          { symbol: "transaction amount", meaning: "The assumed amount used in the example, in one currency." },
          { symbol: "hypothetical percentage rate", meaning: "An invented decimal rate used only to demonstrate arithmetic." },
          { symbol: "hypothetical fixed fee", meaning: "An invented per-transaction amount; actual contracts may include other components." },
        ],
        workedCalculation: "At 50 units, 1.2% × 50 + 0.10 = 0.60 + 0.10 = 0.70 units.",
      }],
      tables: [{
        title: "Fictional pricing comparison",
        headers: ["Amount", "Scenario A", "Scenario B", "Interpretation"],
        rows: [
          ["50", "1.2% + 0.10 = 0.70", "1.0% + 0.20 = 0.70", "Equal at this one amount"],
          ["200", "1.2% + 0.10 = 2.50", "1.0% + 0.20 = 2.20", "Scenario B is lower under these assumptions"],
        ],
      }],
      exercise: "Calculate both fictional fee scenarios for 100 and 500 units. Show each component, state that rates are assumptions, and explain why the result does not identify a real network price.",
      references: [euInterchangeReference, federalReserveReference],
    },
    {
      id: "",
      title: "Case laboratory: test a debit-routing claim",
      editorialStatus: "research_completed",
      learningObjectives: [
        "Evaluate a routing claim using transaction and configuration evidence.",
        "Separate statutory scope from scheme and acquirer contract requirements.",
        "Document uncertainty when the transaction type or network eligibility is unknown.",
      ],
      paragraphs: [
        "Illustrative case: a U.S. merchant says its processor forced all eligible debit transactions onto one network. The merchant asks whether Regulation II was violated. The available evidence is an acquirer statement showing one network label for two sample sales. That evidence is insufficient by itself: the sales may differ in card type, channel, enabled network, transaction eligibility, or configuration, and the label may identify a processor rather than the selected network.",
        "The reviewer first confirms that the products were debit transactions within the rule’s scope, records the merchant location and effective date, and obtains the terminal or checkout channel. It asks which unaffiliated networks the issuer enabled for those transactions, which routes the merchant could select, and what the acquirer’s current configuration allowed. The reviewer then compares transaction-level route records with the processor’s terminology and the rule’s exact text.",
        "If the merchant could direct a transaction over another enabled network but its configuration disabled the option, the facts differ from a case where only one eligible network was enabled or the transaction fell outside the relevant provision. The legal analysis may also require official interpretations and qualified counsel. The educational checklist helps organize evidence; it does not decide legal liability or assert that a violation occurred.",
        "The case note separates three layers: verified statutory scope, verified technical configuration, and unresolved contractual or legal interpretation. It records source links, dates, and the exact sample transactions. The merchant should raise an issue through verified acquirer channels and preserve statements and configuration records. It should not alter production routing without understanding authorization, fraud, settlement, and contractual consequences.",
      ],
      examples: [{
        title: "Evidence needed before reaching a routing conclusion",
        illustrative: true,
        steps: [
          "Verify the transaction was a covered debit transaction and identify its country and channel.",
          "Obtain the issuer-enabled network options and the merchant’s effective routing configuration.",
          "Match transaction-level network identifiers to the acquirer’s label definitions.",
          "Compare the facts with current Regulation II text and escalate legal interpretation to qualified counsel.",
        ],
        conclusion: "A single statement label cannot establish a routing violation without scope and configuration evidence.",
      }],
      tables: [{
        title: "Fact, inference, and unresolved issue",
        headers: ["Category", "Example statement"],
        rows: [
          ["Fact", "The acquirer statement shows a network label for a dated transaction."],
          ["Inference", "The merchant suspects only one route was available."],
          ["Unresolved", "Which unaffiliated networks were enabled and what route choices the merchant could exercise."],
        ],
      }],
      exercise: "Prepare a one-page case memo with facts, inferences, missing evidence, jurisdiction, applicable source, and a safe next step. Do not state a legal conclusion unsupported by the records.",
      references: [federalReserveReference, euInterchangeReference],
    },
    definitionsPage(
      "Synthesis, governance, and knowledge assessment",
      [
        "Merchant pricing, interchange, scheme fees, processing charges, and acquirer margin are related but distinct. A statement may bundle components, while statutory rules can regulate only particular fees, participants, products, or transaction types. A sound comparison uses the signed merchant agreement and current official law, not an assumed universal rate or a single transaction sample.",
        "Routing is a choice constrained by eligibility, technical configuration, scheme rules, contract terms, and law. Regulation II’s summary addresses covered U.S. debit transactions and establishes specific requirements concerning unaffiliated networks and merchant routing. The EU interchange regulation has a different jurisdiction and scope. Neither may be generalized to all card payments globally.",
        "For a cost calculation, state the amount, rate, fixed charge, currency, date, and exclusions. For a routing review, establish jurisdiction and product type before collecting network and configuration evidence. For both, separate documented facts from hypotheses and preserve the source version used. Hypothetical classroom rates are arithmetic inputs, not commercial advice or real network pricing.",
        "The professional outcome is not always a definitive answer. When a contract is opaque, a transaction’s eligibility is unclear, or legal scope is uncertain, document the gap and request official information from the acquirer, network, regulator, or qualified counsel. This is more reliable than inventing a fee breakdown or declaring a rule violation from incomplete records.",
      ],
      [
        { term: "Interchange standard", explanation: "A jurisdiction-specific legal rule that may set conditions or limits for covered interchange fees; scope and exceptions must be read from the current rule." },
        { term: "Network routing", explanation: "The selected processing path for a transaction among eligible configured networks, subject to applicable rules and participant contracts." },
        { term: "Effective date", explanation: "The date a rule or configuration applies; it must be matched to the transaction and jurisdiction under review." },
      ],
      "Homework: compare two fictional merchant contracts using 20 transactions of different amounts. Then write a routing memo for a hypothetical U.S. debit transaction and list the evidence needed before stating that a legal rule applies.",
      [euInterchangeReference, federalReserveReference],
      "For a professional review, retain the exact statement version, contract schedule, and legal text used. Fee schedules and rules may change, and a later version cannot automatically explain an earlier transaction. Record the date range of the sample, currency conversions, excluded items, and any unresolved bundled charges so the conclusion can be replicated.",
    ),
  ], [
    { type: "multiple-choice", prompt: "Which statement best describes interchange and merchant-service pricing?", options: ["Interchange can be one component of the merchant’s broader acceptance cost.", "Interchange is always the merchant’s full processing price.", "All card fees are paid directly to one network.", "Every country has the same interchange law."], answer: "Interchange can be one component of the merchant’s broader acceptance cost.", explanation: "Merchant pricing can include interchange, scheme, processing, acquirer, and other contract components; the exact structure varies." },
    { type: "number", prompt: "Using the fictional Scenario A, what is the fee on 50 units at 1.2% plus 0.10?", answer: 0.7, explanation: "50 × 0.012 = 0.60; adding 0.10 gives 0.70 units. These are hypothetical inputs, not a real rate." },
    { type: "multiple-choice", prompt: "What does the Federal Reserve summary say Regulation II addresses?", options: ["Certain U.S. debit-card interchange-fee standards and routing restrictions", "Every credit and debit transaction worldwide", "Merchant taxes in all countries", "A universal card-network settlement timetable"], answer: "Certain U.S. debit-card interchange-fee standards and routing restrictions", explanation: "Regulation II has a defined U.S. debit-card scope and should not be generalized to every product or jurisdiction." },
    { type: "true-false", prompt: "A merchant statement showing one network label for two transactions proves a Regulation II violation.", answer: false, explanation: "Transaction eligibility, enabled networks, routing configuration, and terminology must be verified before reaching a legal conclusion." },
    { type: "multiple-choice", prompt: "Why compare more than one transaction amount when reviewing percentage-plus-fixed pricing?", options: ["The fixed component changes the effective percentage as transaction size changes.", "The percentage fee disappears on large transactions.", "A single transaction reveals every monthly fee.", "Amounts do not affect total cost."], answer: "The fixed component changes the effective percentage as transaction size changes.", explanation: "A fixed amount is proportionally larger on smaller payments, so comparisons should use a representative transaction set." },
    { type: "multiple-choice", prompt: "What must be established before applying a routing rule?", options: ["Jurisdiction, product type, transaction eligibility, and effective date", "Only the card brand logo", "The cardholder’s preferred color", "A global fee percentage"], answer: "Jurisdiction, product type, transaction eligibility, and effective date", explanation: "Rules have scopes and exceptions; facts must match the applicable provision before analysis." },
    { type: "multiple-choice", prompt: "Which evidence is useful for a routing investigation?", options: ["Enabled-network configuration and transaction-level route identifiers", "Only a merchant’s unsupported suspicion", "An unrelated monthly sales total", "The cardholder’s password"], answer: "Enabled-network configuration and transaction-level route identifiers", explanation: "Configuration and transaction evidence can identify what options were enabled and which route was actually used." },
    { type: "true-false", prompt: "A fictional classroom fee calculation is evidence of a real network’s current price.", answer: false, explanation: "Hypothetical rates demonstrate arithmetic only; actual charges require the contract and current official documentation." },
    { type: "multiple-choice", prompt: "If a merchant statement bundles several costs, what is the sound next step?", options: ["Request a component explanation from the acquirer and compare it with the signed contract", "Assign every charge to interchange", "Assume all fees are network fees", "Publish a guessed breakdown"], answer: "Request a component explanation from the acquirer and compare it with the signed contract", explanation: "The contract and acquirer’s definitions provide evidence; a bundled label does not reveal the underlying allocation." },
    { type: "short-answer", prompt: "Name one fact that must be verified before concluding Regulation II applies to a transaction.", answer: "whether it is a covered debit transaction", explanation: "Product type and transaction eligibility are necessary scope checks, along with jurisdiction, date, and applicable exceptions." },
  ]),
];
