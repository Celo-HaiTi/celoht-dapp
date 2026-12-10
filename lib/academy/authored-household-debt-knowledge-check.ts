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
