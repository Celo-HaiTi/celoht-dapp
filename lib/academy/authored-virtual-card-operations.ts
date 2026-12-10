import type { LessonPage, LessonQuestion } from "./lessons.ts";

const virtualCardReferences = {
  stripeVirtualCards: {
    id: "stripe-issuing-virtual-cards",
    title: "Virtual cards with Issuing",
    publisher: "Stripe Documentation",
    url: "https://docs.stripe.com/issuing/cards/virtual",
    accessedAt: "2026-12-10",
  },
  stripeSpendingControls: {
    id: "stripe-issuing-spending-controls",
    title: "Issuing spending controls",
    publisher: "Stripe Documentation",
    url: "https://docs.stripe.com/issuing/controls/spending-controls",
    accessedAt: "2026-12-10",
  },
  stripeDisputes: {
    id: "stripe-issuing-disputes",
    title: "Issuing disputes",
    publisher: "Stripe Documentation",
    url: "https://docs.stripe.com/issuing/purchases/disputes",
    accessedAt: "2026-12-10",
  },
  emvTokenization: {
    id: "emv-payment-tokenisation",
    title: "EMV Payment Tokenisation",
    publisher: "EMVCo",
    url: "https://www.emvco.com/emv-technologies/payment-tokenisation/",
    accessedAt: "2026-12-10",
  },
  pciDss: {
    id: "pci-dss-overview",
    title: "PCI Data Security Standard (PCI DSS)",
    publisher: "PCI Security Standards Council",
    url: "https://www.pcisecuritystandards.org/standards/pci-dss/",
    accessedAt: "2026-12-10",
  },
  euInterchange: {
    id: "eu-regulation-2015-751",
    title: "Regulation (EU) 2015/751 on interchange fees for card-based payment transactions",
    publisher: "European Parliament and Council of the European Union",
    url: "https://eur-lex.europa.eu/eli/reg/2015/751/oj/eng",
    accessedAt: "2026-12-10",
    publishedAt: "2015-04-29",
  },
};

const lessonId = "virtual-card-operations-chapter-1-lesson-1";

const pages: LessonPage[] = [
  {
    id: "",
    title: "A virtual card is a credential, not a separate payment network",
    editorialStatus: "research_completed",
    learningObjectives: [
      "Distinguish a virtual card credential from a card network, issuer, wallet token, and merchant account.",
      "Map the organizations that create, administer, accept, and process a virtual-card transaction.",
      "Identify the record owner before assigning responsibility for a decline, data exposure, or dispute.",
    ],
    paragraphs: [
      "A virtual card is a payment-card credential represented and managed digitally rather than delivered as a physical plastic card. The word “virtual” describes the credential’s form; it does not identify a separate payment rail or guarantee that the transaction is safer. A virtual card can still travel through card acceptance arrangements involving a cardholder or employee, a program or platform, an issuing institution, a processor, a card scheme, the merchant, and the merchant’s acquirer. In some programs one company performs several roles, while in others the roles are distributed across contracted providers.",
      "The issuer provides the card account or payment credential and makes or delegates account-side authorization decisions. A program manager may configure the product, onboard cardholders, assign controls, and provide support, but its actual authority depends on its issuer agreement and technical arrangement. A processor handles defined message, account, or program functions. The card scheme supplies participation rules and network services. The merchant accepts the credential and submits the transaction through an acquiring relationship. The party whose brand appears in an app is not necessarily the issuer, network, custodian, or party that owns every decision.",
      "Virtual card credentials are often used for business purchasing, subscriptions, employee expenses, procurement, or one-time vendor payments. Product controls may include amount limits, merchant-category restrictions, country restrictions, channel restrictions, or cardholder-level budgets. These are configuration features, not universal properties of every virtual card. Stripe’s Issuing documentation, for example, describes virtual cards created through its Issuing service and separate spending controls. That is evidence about one implementation, not a rule that every issuer exposes the same settings or default behavior.",
      "A virtual card number must also be distinguished from an EMV payment token. A virtual card may use a PAN issued for digital use; a tokenized wallet or merchant flow may use an EMV Payment Token that replaces a PAN and can be constrained to a merchant, device, or payment scenario. Other providers use the word “token” for their own references. Ask which exact credential was submitted and what specification or system defines it. PCI DSS scope depends on the data an entity stores, processes, transmits, or can affect, not merely on whether a card is virtual.",
      "When a transaction fails, create a role map before writing a conclusion. The authorization response belongs to the issuer-side decision path; a merchant receipt describes a checkout event; a processor event describes what that system received; and an acquirer payout record concerns merchant funding. These records answer different questions. A sound investigation links them with approved references and timestamps, separates observed facts from assumptions, and escalates the unknown to the participant that owns the next authoritative record.",
    ],
    definitions: [
      { term: "Virtual card", explanation: "A payment-card credential issued for digital use; its controls and lifecycle depend on the issuer and program." },
      { term: "Issuer", explanation: "The institution that issues a card credential and is responsible for issuer-side account and authorization functions under the applicable arrangements." },
      { term: "Program manager", explanation: "A provider that may operate product, onboarding, control, or support functions under a specific issuer/program agreement." },
      { term: "EMV Payment Token", explanation: "A distinct payment value that replaces a PAN in supported transactions and can be limited to a defined use domain." },
    ],
    tables: [{
      title: "Different participants, different evidence",
      headers: ["Role", "Typical responsibility", "Evidence to request"],
      rows: [
        ["Issuer", "Credential and account-side authorization", "Issuer event, authorization response, credential status"],
        ["Program manager", "Program configuration and cardholder operations", "Control policy, configuration history, support record"],
        ["Processor", "Defined technical processing and event delivery", "Processor event IDs, timestamps, delivery status"],
        ["Merchant / acquirer", "Acceptance, capture, clearing, and merchant-side records", "Merchant receipt, capture, clearing, dispute evidence"],
      ],
    }],
    exercise: "Choose a virtual-card purchase scenario. Draw separate message and money-flow paths, label each organization only when supported by a source, and list one record that each role can authoritatively confirm.",
    references: [
      virtualCardReferences.euInterchange,
      virtualCardReferences.stripeVirtualCards,
      virtualCardReferences.pciDss,
      virtualCardReferences.emvTokenization,
    ],
  },
  {
    id: "",
    title: "Credential lifecycle and secure handling",
    editorialStatus: "research_completed",
    learningObjectives: [
      "Trace a virtual card from creation through suspension, replacement, and closure.",
      "Separate account status, card status, and token status.",
      "Reduce exposure of PAN and sensitive authentication data in operations.",
    ],
    paragraphs: [
      "A virtual-card lifecycle commonly includes program enrollment, cardholder association, credential creation, activation or availability, authorization use, suspension or replacement, and closure. The sequence and available controls vary by issuer. Some APIs create a virtual card that is immediately usable; other programs require verification, activation, or a control review first. A cardholder record, a card credential, the underlying account, and any network token should be represented as separate objects in operational design because one status does not necessarily update all the others.",
      "A robust lifecycle records who requested an action, which permission authorized it, when it took effect, and which systems confirmed the change. Use non-sensitive object IDs and approved masked references in ordinary logs. Never treat a card number as a durable customer identifier. A replacement credential may have a different PAN while preserving a business relationship; a wallet token may have a separate provisioning state. Confirm issuer and token-service procedures before assuming that closing one object disables every related credential.",
      "Data access is a control boundary. Stripe recommends limiting retrieval of unredacted virtual-card details to supported, compliant display paths such as its Dashboard or Issuing Elements; its documentation warns that API retrieval or exports need appropriate storage protection and that not every display method is PCI DSS compliant. This illustrates an implementation-specific control pattern. PCI SSC describes PCI DSS as a baseline for entities that store, process, or transmit cardholder data or sensitive authentication data, and those that can affect the security of the cardholder-data environment. A product’s virtual status does not by itself establish an exemption.",
      "EMV payment tokenization is another lifecycle, not a synonym for issuing a virtual card. EMVCo describes replacing a PAN with a distinct token that may be constrained to a merchant, device, or payment scenario. Token provisioning, suspension, and replacement depend on the token program and its participants. A merchant may also use a proprietary vault token that only represents a stored credential within its own system. Investigators should not infer EMV token usage from an app icon, a masked number, or the word “token” in a vendor dashboard.",
      "For an operational runbook, define the source of truth for each state: issuer card status, cardholder status, token status, authorization response, and transaction completion. Record the event time and the time the event reached your system, since delayed or duplicated events can complicate timelines. Restrict access to card data by role, monitor retrieval and configuration changes, and use an approved test environment for training. If a security incident occurs, preserve evidence and follow the organization’s incident and reporting process instead of copying card details into general tickets.",
    ],
    definitions: [
      { term: "Card lifecycle state", explanation: "A provider-defined status such as pending, active, suspended, replaced, or closed; exact semantics require the provider’s documentation." },
      { term: "PAN", explanation: "Primary account number associated with a payment-card account and protected according to the applicable data-security requirements." },
      { term: "Token lifecycle", explanation: "The provisioning, use, suspension, replacement, or deletion of a token by the participants responsible for that token program." },
    ],
    tables: [{
      title: "Do not collapse lifecycle records",
      headers: ["Object", "Example question", "Authoritative evidence"],
      rows: [
        ["Cardholder", "Was this person or employee authorized for the program?", "Approved onboarding and access record"],
        ["Virtual card", "Was this credential active at the authorization time?", "Issuer card record and effective timestamp"],
        ["Payment token", "Was a token submitted, and what was its domain/status?", "Issuer or token-service record"],
        ["Transaction", "Was it authorized, captured, or disputed?", "Issuer, processor, acquirer, and network event records"],
      ],
    }],
    exercise: "Write a lifecycle checklist with one owner and one authoritative status source for cardholder, card, token, and transaction. Identify where a suspension event may arrive late or fail to propagate.",
    references: [
      virtualCardReferences.stripeVirtualCards,
      virtualCardReferences.pciDss,
      virtualCardReferences.emvTokenization,
    ],
  },
  {
    id: "",
    title: "Authorization controls, limits, and worked calculation",
    editorialStatus: "research_completed",
    learningObjectives: [
      "Explain how merchant, geography, channel, and amount controls can narrow card use.",
      "Calculate remaining budget under an explicit hypothetical policy.",
      "Identify limits that a control does not guarantee.",
    ],
    paragraphs: [
      "Virtual-card controls should translate a business purpose into a testable authorization policy. A procurement card for a named supplier may need a supplier or merchant restriction, a defined currency, an amount cap, an expiration date, and an identified owner. An employee expense card may instead use a category allowance, daily or monthly budget, country allowlist, or card-present rule. The least-permissive rule is not automatically best: an overly narrow category code may block legitimate purchases, while a broad cap may allow unintended spend. Select controls from the risk and workflow, then test both expected approvals and expected declines.",
      "Stripe’s Issuing documentation is one concrete example of configurable controls: it describes allowed or blocked merchant categories, countries, merchant identifiers in limited availability, card-presence rules, and spending limits at card or cardholder level. It also notes implementation details such as limits in the card currency, date-based intervals starting at midnight UTC, and best-effort spend aggregation that can lag. These facts are specific to Stripe’s product and must not be copied as universal card-network behavior. For another issuer, use its current API and contract documentation.",
      "Illustrative calculation: an organization sets a hypothetical weekly budget of 300 units for an assigned virtual card. The card has 240 units of confirmed prior spend in the same interval. A new 80-unit authorization would take the total to 320, so a strict limit should reject it if the issuer’s control uses the same interval, currency conversion, and spend definition. The remaining nominal headroom is 300 − 240 = 60 units. The outcome still depends on what the issuer counts, transaction timing, reversals, incremental authorizations, and any delayed aggregation.",
      "Separate authorization controls from later transaction events. An issuer can approve an authorization while a later capture, tip, partial shipment, or clearing adjustment changes the final amount. Stripe notes that additional tips and fees may post later and exceed a spending limit. Therefore, a limit is an authorization-time control, not a promise that final settled spend can never exceed that amount. Monitoring and reconciliation should compare authorized, captured, cleared, and refunded amounts.",
      "A control policy should be reviewable: record the business purpose, owner, limit amount and interval, currency, merchant scope, excluded use cases, effective date, and approval. Define what happens when the policy changes and how existing transactions are evaluated. Do not put secret keys, full PANs, or CVCs into configuration tickets. Test policy changes in a permitted sandbox, observe the authorization event, and confirm the provider’s semantics before deploying. A control that cannot be observed or explained is difficult to audit and may create both fraud exposure and unnecessary declines.",
    ],
    formulas: [{
      expression: "Nominal headroom = interval limit − confirmed spend in that interval",
      explanation: "This arithmetic is valid only when limit and spend share the same currency, interval, and provider-defined aggregation method.",
      variables: [
        { symbol: "L", meaning: "The configured limit for the relevant interval." },
        { symbol: "S", meaning: "Spend the issuer counts against that same limit." },
      ],
      workedCalculation: "For L = 300 units and S = 240 units, nominal headroom is 60 units; an 80-unit authorization would exceed the hypothetical policy by 20 units.",
    }],
    tables: [{
      title: "Control, purpose, and residual risk",
      headers: ["Control", "Useful for", "Does not by itself prevent"],
      rows: [
        ["Amount and interval limit", "Bounding intended program spend", "Late capture adjustment or incorrect aggregation"],
        ["Merchant/category restriction", "Constraining where an authorization is accepted", "Misclassification, compromised account, or policy error"],
        ["Country/channel restriction", "Reducing exposure to unapproved use contexts", "Issuer/provider configuration failure"],
        ["Expiry and suspension", "Limiting the time window for new use", "Already authorized transactions or separate token states"],
      ],
    }],
    exercise: "Using the 300-unit limit and 240-unit confirmed spend, calculate nominal headroom and decide how an 80-unit request should be handled. Then list three provider details you must verify before predicting the actual authorization result.",
    references: [
      virtualCardReferences.stripeSpendingControls,
      virtualCardReferences.stripeVirtualCards,
    ],
  },
  {
    id: "",
    title: "Case laboratory: supplier card compromise and disputed transaction",
    editorialStatus: "research_completed",
    learningObjectives: [
      "Reconstruct a suspected virtual-card misuse event from records owned by different participants.",
      "Distinguish an authorization from a captured transaction eligible for a dispute process.",
      "Preserve evidence without exposing card secrets or asserting an unsupported liability result.",
    ],
    paragraphs: [
      "Illustrative scenario: a company creates a virtual card for a software supplier with a monthly budget. An employee reports an unfamiliar transaction and asks support to “reverse the card payment.” Do not immediately conclude that the credential was stolen or that the transaction can be disputed. First determine whether the record is an authorization, a capture, a refund, or a posted clearing event. A pending authorization and a completed transaction are different evidence, and the available remedies depend on status, issuer rules, network rules, local law, and the program contract.",
      "Preserve the card ID or approved masked reference, cardholder and program identifiers, amount, currency, merchant descriptor, merchant identifier if available, channel, country, timestamps, authorization response, and the control configuration effective at that time. Keep issuer and processor event IDs intact. Do not put a full PAN, CVC, one-time passcode, or secret API key into an ordinary incident ticket. Ask the issuer or program provider which credential form was submitted and whether a token was involved; use their authorized channels for sensitive evidence.",
      "Next, compare the request with the approved purpose and control policy. Was the merchant expected? Did the merchant descriptor differ from the supplier’s trading name? Was a category or country rule active? Did the cardholder or approver change a limit shortly before the event? These are investigation questions, not proof of wrongdoing. Use the configuration audit trail and the relevant issuer authorization record, then match the transaction reference to capture and clearing evidence. If the event is not captured, the dispute path may not yet be available.",
      "Stripe’s Issuing dispute guidance states that an authorization cannot be disputed through that process and that disputes may be filed after the authorization is completed and the acquiring business captures the transaction. It also describes network-specific requirements, evidence deadlines, and possible rejection of invalid or late submissions. Treat this as Stripe’s documented flow, not a universal deadline or legal rule. The responsible issuer or program must provide the applicable dispute process for the card product and jurisdiction.",
      "A defensible case note separates confirmed facts from hypotheses: “Issuer record shows an 82-unit authorization at 14:02 UTC” is a fact if the record supports it; “the supplier account was compromised” remains a hypothesis until evidence supports it. If captured, follow the issuer’s dispute process promptly, attach relevant order, delivery, access, and correspondence records, and avoid altering logs. If only authorized, ask the provider what options exist for reversal, expiry, or card suspension. The final result should say what is known, what remains unverified, who owns the next action, and what evidence would change the conclusion.",
    ],
    examples: [{
      title: "Evidence sequence for an unfamiliar charge",
      illustrative: true,
      steps: [
        "Freeze or restrict the credential through the provider’s approved control, while checking the effect on already authorized transactions.",
        "Match the issuer authorization and response to the processor event using approved identifiers and timestamps.",
        "Determine whether capture and clearing records exist and compare the amount with any refund or adjustment.",
        "If eligible, submit the dispute through the issuer/program’s current process and retain the submission reference.",
      ],
      conclusion: "A suspicious authorization, a captured transaction, and a successful dispute are three different states.",
    }],
    exercise: "Draft an incident summary with three confirmed facts, three hypotheses, the evidence needed to test each hypothesis, and the next responsible party. Do not include full credentials or declare liability.",
    references: [
      virtualCardReferences.stripeDisputes,
      virtualCardReferences.stripeSpendingControls,
      virtualCardReferences.pciDss,
    ],
  },
  {
    id: "",
    title: "Operational review, glossary, and knowledge assessment",
    editorialStatus: "research_completed",
    learningObjectives: [
      "Summarize how virtual-card issuance, controls, authorization, and dispute handling fit together.",
      "Use the source material to test a virtual-card operations conclusion.",
      "Explain why product documentation and jurisdiction-specific rules must be verified.",
    ],
    paragraphs: [
      "A virtual-card program is a governed payment arrangement, not just a screen that displays a number. The operator must know who issues the credential, who controls program configuration, how authorization decisions are made, which processors receive data, and which records prove later capture and funding. A clear responsibility map prevents the common mistake of asking one provider to confirm a fact that only another participant can establish.",
      "The strongest operational controls are specific and observable. Define who may create cards, which business purpose each card supports, its merchant and amount scope, its expiration and replacement rules, and who can suspend it. Maintain an auditable history for policy and access changes. Minimize PAN and sensitive authentication data exposure; use approved display paths, access controls, and incident procedures. Tokenization can reduce the value of exposed PAN data when the relevant token design and domain restrictions apply, but it does not eliminate account takeover, device compromise, weak approvals, merchant fraud, or provider outages.",
      "When reviewing a transaction, state the event before assigning meaning: authorization, capture, clearing, refund, dispute submission, and dispute resolution are distinct. Verify each claim with the record owner and preserve event time, ingestion time, currency, amount, and reference. Limits and merchant controls operate according to issuer-specific definitions; they do not automatically guarantee a maximum final settled amount. Dispute conditions and evidence deadlines vary by network, product, contract, and law.",
      "The cited Stripe materials are product documentation and illustrate one issuing implementation. EMVCo describes the framework and use-domain concept for EMV Payment Tokens. PCI SSC describes the intended audience and baseline purpose of PCI DSS. Regulation (EU) 2015/751 provides statutory definitions and rules within its legal scope. None of these sources alone proves how a different provider has configured a card or which legal duty applies to a particular customer. For production decisions, confirm current issuer/program documentation and obtain qualified compliance or legal guidance where required.",
      "Use the assessment to demonstrate reasoning rather than recall a slogan. A good answer identifies the exact credential and event, cites the record that supports it, names a limitation, and states what evidence could overturn the conclusion. If a provider-specific setting or jurisdictional rule is unknown, mark it unknown and request authoritative documentation. Do not substitute confidence for evidence, and do not present this lesson as individualized financial, legal, or security advice.",
    ],
    definitions: [
      { term: "Authorization", explanation: "An issuer-side decision on a submitted request; approval alone does not establish capture, settlement, or dispute outcome." },
      { term: "Capture", explanation: "A merchant-side or processor-side completion submission that follows or accompanies authorization under the applicable flow." },
      { term: "Control effective time", explanation: "The time at which a policy or credential state is documented as applying; it must be compared with the transaction event time." },
      { term: "Evidence owner", explanation: "The participant whose authoritative record can confirm a particular event or status." },
    ],
    tables: [{
      title: "Final evidence checklist",
      headers: ["Question", "Evidence", "Limit to state"],
      rows: [
        ["Which credential was used?", "Issuer/token-service record", "A masked number alone may not identify token type"],
        ["Was the control active?", "Versioned configuration and effective timestamp", "A current setting may differ from the event-time setting"],
        ["Was it completed?", "Capture/clearing record", "Authorization is not proof of capture"],
        ["Can it be disputed?", "Issuer/program eligibility and current network process", "A provider example is not a universal legal rule"],
      ],
    }],
    exercise: "Select one claim from the case laboratory and write a falsifiable conclusion: cite the supporting record, name one alternative explanation, and state what evidence would invalidate your conclusion.",
    references: [
      virtualCardReferences.stripeVirtualCards,
      virtualCardReferences.stripeSpendingControls,
      virtualCardReferences.stripeDisputes,
      virtualCardReferences.emvTokenization,
      virtualCardReferences.pciDss,
      virtualCardReferences.euInterchange,
    ],
  },
];

const questions: Omit<LessonQuestion, "id">[] = [
  {
    type: "multiple-choice",
    prompt: "What does the term “virtual” establish about a payment card?",
    options: [
      "The credential is represented and managed digitally rather than as a physical plastic card.",
      "The credential uses a separate payment network.",
      "Every transaction is automatically tokenized.",
      "The issuer is not involved in authorization.",
    ],
    answer: "The credential is represented and managed digitally rather than as a physical plastic card.",
    explanation: "Virtual describes the credential’s form. It does not create a new rail or guarantee tokenization or risk-free use.",
  },
  {
    type: "multiple-choice",
    prompt: "Which participant most directly owns the account-side authorization decision?",
    options: ["Issuer", "Merchant", "Cardholder’s employer", "Payment gateway"],
    answer: "Issuer",
    explanation: "The issuer is responsible for issuer-side account and authorization functions, although the exact technical path may include processors.",
  },
  {
    type: "true-false",
    prompt: "Every virtual card is an EMV Payment Token.",
    answer: false,
    explanation: "A virtual card may use a PAN. An EMV Payment Token is a distinct value that replaces a PAN in supported transactions.",
  },
  {
    type: "multiple-choice",
    prompt: "Which evidence best confirms whether a cardholder-level spending policy was active at authorization time?",
    options: [
      "Versioned control configuration with its effective timestamp",
      "A screenshot of today’s settings only",
      "The merchant’s logo",
      "The card’s digital artwork",
    ],
    answer: "Versioned control configuration with its effective timestamp",
    explanation: "The current setting may differ from the policy effective at the event time; use an auditable configuration history.",
  },
  {
    type: "number",
    prompt: "A hypothetical weekly limit is 300 units and confirmed spend in that same interval is 240 units. What is nominal headroom?",
    answer: 60,
    explanation: "300 − 240 = 60 units, assuming the same currency, interval, and provider-defined spend aggregation.",
  },
  {
    type: "multiple-choice",
    prompt: "Why does a 300-unit authorization limit not always guarantee final settled spend stays below 300?",
    options: [
      "Later capture adjustments, tips, fees, or aggregation rules may change the counted amount.",
      "An authorization limit always applies only to physical cards.",
      "Merchant controls are never checked.",
      "Every issuer ignores currency.",
    ],
    answer: "Later capture adjustments, tips, fees, or aggregation rules may change the counted amount.",
    explanation: "Authorization-time controls depend on provider semantics and may not constrain all later transaction adjustments.",
  },
  {
    type: "true-false",
    prompt: "A pending authorization can always be submitted as a transaction dispute.",
    answer: false,
    explanation: "Stripe’s Issuing guidance says an authorization cannot be disputed through its flow; confirm the applicable provider’s process.",
  },
  {
    type: "multiple-choice",
    prompt: "Which statement about PCI DSS is supported by PCI SSC’s overview?",
    options: [
      "It provides a baseline for entities handling card-account data or affecting the cardholder-data environment.",
      "Virtual cards are automatically outside its scope.",
      "It replaces issuer and network operating rules.",
      "It guarantees that no payment fraud can occur.",
    ],
    answer: "It provides a baseline for entities handling card-account data or affecting the cardholder-data environment.",
    explanation: "PCI SSC describes its baseline purpose and audience; scope depends on the actual data environment and assessment.",
  },
  {
    type: "short-answer",
    prompt: "Name two transaction states that must not be treated as synonyms when investigating a virtual-card charge.",
    answer: "authorization and capture",
    explanation: "Authorization records an issuer decision; capture is a later or combined completion submission. Clearing, settlement, refunds, and disputes are also distinct.",
  },
  {
    type: "multiple-choice",
    prompt: "What is the strongest response when the program does not know which participant owns a disputed event record?",
    options: [
      "Record the uncertainty and ask the issuer, processor, acquirer, or token provider that owns the authoritative record.",
      "Guess from the brand shown in the app.",
      "Copy the full card number into a support chat.",
      "Assume the transaction is fraudulent.",
    ],
    answer: "Record the uncertainty and ask the participant that owns the authoritative record.",
    explanation: "A defensible investigation distinguishes confirmed facts from assumptions, minimizes sensitive data, and directs each question to its record owner.",
  },
];

export const authoredVirtualCardOperationsLesson = {
  courseId: "payments-virtual-cards",
  lessonId,
  language: "en" as const,
  pages: pages.map((page, index) => ({
    ...page,
    id: `${lessonId}-authored-page-${index + 1}-en`,
  })) as [LessonPage, LessonPage, LessonPage, LessonPage, LessonPage],
  questions: questions.map((question, index) => ({
    ...question,
    id: `${lessonId}-authored-en-q${index + 1}`,
  })),
};
