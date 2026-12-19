import type { LessonPage, LessonQuestion } from "./lessons.ts";

const references = {
  debtLog: {
    id: "cfpb-debt-log-2018",
    title: "Debt log",
    publisher: "Consumer Financial Protection Bureau",
    url: "https://files.consumerfinance.gov/f/documents/cfpb_your-money-your-goals_debt_log_tool_2018-11_ADA.pdf",
    accessedAt: "2026-12-10",
  },
  creditTerms: {
    id: "cfpb-credit-card-key-terms-2026",
    title: "Credit cards key terms",
    publisher: "Consumer Financial Protection Bureau",
    url: "https://www.consumerfinance.gov/consumer-tools/credit-cards/answers/key-terms/",
    accessedAt: "2026-12-10",
    publishedAt: "2026-11-25",
  },
  debtCollection: {
    id: "cfpb-debt-collection-2026",
    title: "Debt collection",
    publisher: "Consumer Financial Protection Bureau",
    url: "https://www.consumerfinance.gov/consumer-tools/debt-collection/",
    accessedAt: "2026-12-10",
    publishedAt: "2026-09-25",
  },
};

const lessonId = "household-budget-design-chapter-6-lesson-5";

const pages: LessonPage[] = [
  {
    id: "",
    title: "Review the evidence before interpreting a balance",
    editorialStatus: "research_completed",
    learningObjectives: [
      "Distinguish a reported balance from a payment due and a final payoff amount.",
      "Use source and date fields to assess what a debt record supports.",
      "Identify an unresolved account claim without treating it as confirmed or false.",
    ],
    paragraphs: [
      "This knowledge check reviews the chapter's debt-recording principles. A balance is an amount reported for a particular account and date; it is not automatically the next payment due, original principal, or a final payoff quote. A debt log helps organize account information, but it does not independently verify the amount or establish legal status.",
      "For every fictional account, identify the account label, source document, statement date, reported balance, minimum or scheduled payment, due date, and any unknown rate or fee. If a number came from an unverified message, keep the claim and its source separate from confirmed statement data. Do not silently fill missing fields with estimates.",
      "The CFPB's debt log is designed as an educational recordkeeping tool. Learners should use fictional account labels in class and remove private identifiers from shared material. If a real document raises a legal or account dispute, the right response depends on current local rules and facts; this exercise does not set a deadline or decide the claim.",
      "A reviewer should ask what the recorded balance means before using it. It may be a statement balance, current balance, principal estimate, or amount claimed by a third party. The source date and account terms determine how to interpret it. A payoff figure may include charges through a particular date, while a minimum payment covers a billing period; these are not interchangeable. The learner should keep the source's exact label where possible and avoid translating it into a more certain category without evidence. If the record does not establish a field, mark it unknown and list the document or authorized confirmation needed next.",
      "Practice by annotating a fictional statement row with three parts: the value as printed, the date and source, and the limited claim it supports. Then add a separate “not established” note for any field the record does not show. This prevents a learner from treating a statement balance as a payoff amount or a claim message as verified ownership. When a new record arrives, compare its period and account label with the old one before replacing data. A recordkeeping tool makes information easier to examine, but the source remains responsible for what the value means.",
    ],
    definitions: [
      { term: "Reported balance", explanation: "An amount shown for a specific account and date; its meaning depends on the account and source." },
      { term: "Unverified claim", explanation: "Information that has not yet been supported by a reliable account document or confirmed source." },
      { term: "Provenance", explanation: "The source and date that show where a recorded value came from." },
    ],
    exercise: "For a fictional account, label one value as reported, one as unknown, and one as a claim requiring verification.",
    references: [references.debtLog, references.debtCollection],
  },
  {
    id: "",
    title: "Check payment capacity, minimums, and timing",
    editorialStatus: "research_completed",
    learningObjectives: [
      "Recalculate a payment remainder from supplied values.",
      "Explain why due dates and income timing belong in the plan.",
      "Separate a modeled shortfall from an agreed change to account terms.",
    ],
    paragraphs: [
      "A debt budget begins with a defined period and a stated amount available after essential household expenses. It then lists the verified or supplied minimums for that same period. Subtracting the minimums shows whether there is an extra amount or a gap under the assumptions. The result is a planning check, not a guarantee that every listed figure is current or affordable.",
      "A calendar adds timing information that a monthly sum does not show. For example, income may arrive after an early due date, or several obligations may fall before a later deposit. Record expected income, essential bills, account due dates, and the date each amount was checked. Confirm payment posting timelines and account terms with the relevant institution.",
      "If the modeled capacity is below the supplied minimums, label the difference as a shortfall and identify what evidence or authorized contact is needed next. Do not relabel an unpaid minimum as an optional extra, and do not assume a provider has agreed to a new arrangement. Record a request separately from a confirmed response.",
      "Timing checks should include both the due date and the expected date that funds become available. A monthly capacity figure can be enough for a simple total but insufficient for a calendar if deposits and obligations occur on different days. Confirm whether a stated date is a statement date, due date, or payment-posting date. If the course case does not say, preserve the uncertainty. A shortfall is a result under the modeled dates, not evidence that a specific payment will fail or that a provider will make an exception. Use a written confirmation before updating the baseline to reflect an agreed account change.",
      "For example, if the capacity is $220 and stated minimums are $240, the worksheet shows a $20 modeled gap for that period. It does not show that the same gap will recur, that another resource exists, or that a provider has agreed to a different amount. Mark the period, values, and source date. Then identify which record or authorized response could change the analysis. Keep “requested,” “received,” and “confirmed” as separate statuses in the log. This is especially important when dates are close together, because a planned payment and a posted payment are not the same event.",
    ],
    formulas: [{
      expression: "Scenario remainder = available amount − supplied minimum payments",
      explanation: "The remainder is positive only if the stated capacity covers the supplied minimums; it does not predict later costs.",
      variables: [
        { symbol: "available amount", meaning: "The amount set aside for debt in the defined scenario period." },
        { symbol: "supplied minimum payments", meaning: "The listed minimums for accounts in that same period." },
      ],
      workedCalculation: "$250 available − $240 in supplied minimums = $10 before any extra payment.",
    }],
    exercise: "Calculate the remainder when $220 is available and the supplied minimums total $240. Write one next step that verifies the account terms without assuming a provider's response.",
    references: [references.debtLog],
  },
  {
    id: "",
    title: "Compare repayment choices without claiming unsupported savings",
    editorialStatus: "research_completed",
    learningObjectives: [
      "Explain what a one-period allocation comparison demonstrates.",
      "Identify evidence needed to compare borrowing costs over time.",
      "Assess a promotional transfer by its full terms rather than its headline rate.",
    ],
    paragraphs: [
      "When two scenarios use the same total payment and assume no interest or fees, their combined balance falls by the same amount in that single period. The account-level balances differ because the extra amount was assigned differently. That comparison can demonstrate allocation, but it cannot establish which plan costs less over time.",
      "A long-run cost estimate needs current rate information for each balance, fees, payment posting rules, new-charge assumptions, and the time horizon. Credit-card terms may include different APRs for different transaction types. The CFPB explains that APR compares borrowing costs and that balance transfers may involve fees and limited promotional periods.",
      "A transfer or consolidation offer should be treated as an option to evaluate, not as debt elimination. Check the fee, promotional end date, rate afterward, payment requirements, and account agreement. If any fact is missing, label the comparison incomplete or use a clearly described scenario range instead of inventing a number.",
      "A fair comparison also uses a common horizon and consistent assumptions. If one option is shown for one month and another for a year, their balances are not directly comparable without explaining the different periods. Include new charges or state that none are assumed. Treat a promotional transfer fee once, and do not assume a lower headline rate applies to every balance. A calculator is only as reliable as its inputs and its match to the account terms. If an issuer tool is used, note the date and assumptions and compare them with the current agreement. The result remains a model rather than a guaranteed payoff amount.",
      "The learner should be able to explain why each input matters. Rate and balance determine the interest estimate; payment date affects how long an amount is outstanding; fees may add a cost independent of the rate; and new purchases can change the balance during the model. If the chosen tool cannot represent a feature of the agreement, disclose that limitation rather than treating its output as exact. A one-period comparison can still be useful for allocation practice, provided the learner does not use it to claim lifetime savings. The expected level of precision should match the quality and detail of the evidence.",
    ],
    tables: [{
      title: "Evidence for a cost comparison",
      headers: ["Evidence", "Check", "Why it matters"],
      rows: [
        ["APR by balance type", "Current statement or agreement", "Rates can differ across balances"],
        ["Fees", "Fee schedule and offer terms", "Fees affect total borrowing cost"],
        ["Promotional period", "Start and end dates, rate afterward", "Terms may change after the offer"],
        ["Payment assumptions", "New charges, payment date, allocation", "These affect projected balances"],
      ],
    }],
    exercise: "State why a no-interest, one-month example cannot prove a long-run cost advantage. List three inputs needed for a more complete scenario.",
    references: [references.creditTerms, references.debtLog],
  },
  {
    id: "",
    title: "Apply the chapter method to an unverified contact",
    editorialStatus: "research_completed",
    learningObjectives: [
      "Separate an unverified collection claim from confirmed account records.",
      "Write neutral verification questions and preserve a dated record.",
      "Apply privacy and jurisdiction limits to a classroom response.",
    ],
    paragraphs: [
      "A fictional household receives a message claiming that it owes $560, but the message does not identify a confirmed creditor or include an account statement. The learner should mark the amount as claimed, list the unanswered identity and amount questions, and preserve the date and source. The learner should not label the claim valid or invalid based only on the message.",
      "CFPB debt-collection materials explain how U.S. consumers can learn about a debt and identify a collector. Those pages are U.S.-specific general information, not a statement of Haitian law or any other jurisdiction's rules. A real person should check current official local guidance and qualified help where needed. This knowledge check does not calculate a dispute deadline or offer legal advice.",
      "Use verified contact information before sharing personal details or paying a claimant. Never provide passwords, recovery phrases, one-time codes, or unnecessary identifiers to an unverified contact. Keep evidence secure, redact it for class, and record a verification result only when supported by a reliable source.",
      "The correct academic response to an unresolved message is to preserve its status as a claim, identify what evidence is missing, and choose a safe verification channel. Do not infer that a debt is valid because a message contains a precise amount, and do not infer invalidity because the case file lacks a statement. CFPB debt-collection materials describe U.S. processes and are not a substitute for current local law elsewhere. A learner handling a real matter should check official information for the relevant jurisdiction and obtain qualified assistance when needed. The classroom answer is a bounded documentation step, not an instruction to pay, ignore, or dispute a real obligation.",
      "A safe note can record the contact date, channel, claimed amount, organization name as presented, and the precise details still missing. It should not include authentication codes or personal credentials. If a response is obtained, record how its source was verified and whether it answered each question. Keep an unanswered item open rather than closing the queue because a message sounds authoritative. This method protects the learner from confusing confidence of presentation with evidence quality and gives a reviewer a traceable path to assess the exercise without deciding the underlying legal issue.",
    ],
    examples: [{
      title: "Illustrative verification note",
      illustrative: true,
      steps: [
        "Record the received date, channel, and claimed amount as $560.",
        "Mark collector identity, creditor, account match, and amount basis as unknown.",
        "Find an official contact route independently before sharing information.",
        "Record the question asked and any response, keeping the original claim separate.",
        "Check current local procedures before drawing a conclusion or taking a legal step.",
      ],
      conclusion: "The note documents verification work; it does not decide the claim's validity.",
    }],
    exercise: "Write a four-line verification note for the fictional $560 message. Label what is claimed, unknown, and independently confirmed.",
    references: [references.debtCollection, references.debtLog],
  },
  {
    id: "",
    title: "Reflect on evidence, limits, and next review",
    editorialStatus: "research_completed",
    learningObjectives: [
      "Summarize a household debt analysis with transparent assumptions.",
      "Identify when a worksheet is not enough to support a conclusion.",
      "Choose a review trigger based on changed account or household evidence.",
    ],
    paragraphs: [
      "A complete chapter response distinguishes verified account facts, supplied scenario assumptions, unknown terms, and the household's planning decision. It includes a dated balance and payment calendar, identifies any capacity gap, compares options only to the extent supported by evidence, and records the next verification step. Another learner should be able to reproduce the arithmetic without seeing private identifiers.",
      "A worksheet cannot establish that an account is legally enforceable, predict a creditor's decision, guarantee a payoff amount, or determine that a household should prioritize debt over every other need. Account agreements, official records, current local rules, and household conditions may change. The CFPB's tools are aids to recordkeeping and general understanding, not a substitute for those sources.",
      "Set a review trigger such as a new statement, a changed income date, a newly confirmed fee, a verified offer, or an official response. Record the date and source of each change. If no new evidence arrives, keep the unknown visible instead of turning it into a guessed fact. Reflection is complete when the learner can explain both what the calculation supports and what it cannot support.",
      "A final answer should distinguish a verified correction from an assumption change. If a new statement updates a balance, cite its date and recalculate affected scenarios. If the learner merely tests a different payment amount, retain the original value and label the alternative hypothetical. The two types of update must not be merged in one unlabeled result. Review should also check that the source supports the claim, that the privacy boundaries were respected, and that no certification or legal conclusion is implied. This makes the knowledge check a test of evidence discipline as well as arithmetic and leaves a clear next step when the case is incomplete.",
      "For a brief self-check, explain what would cause the memo to be revised: a new account statement, an amended due date, a confirmed rate, changed household capacity, or an official response to the unresolved claim. If no such evidence arrives, the existing unknown remains unknown. The reader should be able to distinguish the date when a fact was checked from the date when the next review is due. This habit supports responsible follow-up and prevents a once-accurate scenario from being reused as current information after terms or circumstances change.",
    ],
    exercise: "Submit a final reflection with one supported conclusion, one unresolved fact, one privacy safeguard, and a dated review trigger.",
    references: [references.debtLog, references.creditTerms, references.debtCollection],
  },
];

const questions: Omit<LessonQuestion, "id">[] = [
  {
    type: "multiple-choice",
    prompt: "What does a reported balance represent?",
    options: [
      "Always the next payment due",
      "An amount reported for an account and a particular date",
      "A guaranteed final payoff amount",
      "Proof that a claimed debt is legally enforceable",
    ],
    answer: "An amount reported for an account and a particular date",
    explanation: "A balance is tied to an account and date and may differ from amounts due or payoff figures.",
  },
  {
    type: "number",
    prompt: "If $250 is available and supplied minimum payments total $240, what remains in the scenario?",
    answer: 10,
    explanation: "$250 − $240 = $10 before extra payments or unlisted amounts.",
  },
  {
    type: "number",
    prompt: "If available capacity is $220 and supplied minimum payments are $240, what is the modeled gap?",
    answer: 20,
    explanation: "$240 − $220 = $20.",
  },
  {
    type: "true-false",
    prompt: "A monthly payment total can reveal every timing problem without a due-date calendar.",
    answer: false,
    explanation: "Income and due dates can fall at different times, creating a cash-flow gap despite a sufficient monthly total.",
  },
  {
    type: "multiple-choice",
    prompt: "What does a no-interest, one-period allocation comparison establish?",
    options: [
      "Which plan has the lowest long-run cost",
      "A modeled allocation of the same payment under stated assumptions",
      "That no fees apply to real accounts",
      "That a balance transfer is always beneficial",
    ],
    answer: "A modeled allocation of the same payment under stated assumptions",
    explanation: "It illustrates where payments go in that period, not long-run cost or real account outcomes.",
  },
  {
    type: "multiple-choice",
    prompt: "Which set of evidence is needed for a more complete borrowing-cost comparison?",
    options: [
      "APR, fees, payment allocation, and time horizon",
      "Account color and payment-card design",
      "Only the starting balance",
      "A verbal estimate from an unverified caller",
    ],
    answer: "APR, fees, payment allocation, and time horizon",
    explanation: "Cost projections depend on rates, charges, posting assumptions, and the period modeled.",
  },
  {
    type: "multiple-choice",
    prompt: "How should the fictional $560 collection message be recorded?",
    options: [
      "As a confirmed balance",
      "As definitely invalid",
      "As a claim with unresolved identity and amount questions",
      "As a reason to share account credentials",
    ],
    answer: "As a claim with unresolved identity and amount questions",
    explanation: "The supplied message is not enough to confirm the account, amount, or legal status.",
  },
  {
    type: "true-false",
    prompt: "CFPB guidance for U.S. consumers automatically states the law in Haiti.",
    answer: false,
    explanation: "The lesson explicitly distinguishes U.S. consumer information from rules in other jurisdictions.",
  },
  {
    type: "multiple-choice",
    prompt: "Which is an appropriate review trigger?",
    options: [
      "A new statement or confirmed account term",
      "A guess about next year's rate",
      "A message that has not been verified",
      "A deleted record with no source",
    ],
    answer: "A new statement or confirmed account term",
    explanation: "A review trigger should be tied to a dated change or reliable new evidence.",
  },
  {
    type: "short-answer",
    prompt: "Name the record detail that identifies where a value came from and when it was checked.",
    answer: "source and date",
    explanation: "The source and date provide provenance so another reviewer can trace the recorded value.",
  },
];

export const authoredHouseholdDebtKnowledgeCheckLesson = {
  courseId: "financial-literacy-household-budget-design",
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
