import type { LessonPage, LessonQuestion } from "./lessons.ts";

const references = {
  cfpbDebtCollection: {
    id: "cfpb-debt-collection-2026",
    title: "Debt collection",
    publisher: "Consumer Financial Protection Bureau",
    url: "https://www.consumerfinance.gov/consumer-tools/debt-collection/",
    accessedAt: "2026-12-10",
    publishedAt: "2026-09-25",
  },
  cfpbDebtLog: {
    id: "cfpb-debt-log-2018",
    title: "Debt log",
    publisher: "Consumer Financial Protection Bureau",
    url: "https://files.consumerfinance.gov/f/documents/cfpb_your-money-your-goals_debt_log_tool_2018-11_ADA.pdf",
    accessedAt: "2026-12-10",
  },
  cfpbCreditCards: {
    id: "cfpb-credit-card-key-terms-2026",
    title: "Credit cards key terms",
    publisher: "Consumer Financial Protection Bureau",
    url: "https://www.consumerfinance.gov/consumer-tools/credit-cards/answers/key-terms/",
    accessedAt: "2026-12-10",
  },
  cfpbDti: {
    id: "cfpb-dti-calculator-2018",
    title: "Debt-to-income calculator",
    publisher: "Consumer Financial Protection Bureau",
    url: "https://files.consumerfinance.gov/f/documents/cfpb_your-money-your-goals_debt_income_calc_tool_2018-11_ADA.pdf",
    accessedAt: "2026-12-10",
  },
};

const lessonId = "household-budget-design-chapter-6-lesson-2";

const pages: LessonPage[] = [
  {
    id: "",
    title: "Separate debt priority from the debt balance",
    editorialStatus: "research_completed",
    learningObjectives: [
      "Explain why a debt balance and its repayment priority are different questions.",
      "Identify essential household obligations before comparing debt actions.",
      "Describe a repayment decision as a dated and evidence-based process.",
    ],
    paragraphs: [
      "A debt balance describes an amount reported under account terms. Repayment priority describes which due actions the household will address first, on a chosen date, using verified evidence. The same debt can have a large balance and an apparently small urgent concern, or a small balance with a near-term consequence. Priority is therefore not assigned only from the largest or smallest number.",
      "Before comparing debt options, preserve essential household needs and required payments that are separately documented. Housing, food, utilities, transportation, health needs, taxes, and court or contract obligations differ across households and jurisdictions. This lesson does not decide a universal order or tell a learner to abandon essentials. It requires a current household cash-flow view so that a repayment plan does not create an avoidable shortfall.",
      "The CFPB's educational debt log helps record each account, balance, payment, and due date, but it does not prove that the underlying debt is accurate. A priority worksheet should preserve the source, statement date, and unresolved issue. It should also name the reason a payment is urgent: a missed-payment consequence, a verified deadline, or a household planning constraint. It should not infer urgency from a caller's pressure or an unverified message.",
      "A useful priority comparison keeps separate columns for the amount due now, the required minimum, any optional additional payment, and the next date when terms should be checked. These categories answer different questions. A minimum is associated with a current billing period; an extra payment is a household allocation choice; a balance is a reported amount at a particular time. If the source does not establish one of these values, mark it unknown. The learner can then ask whether the statement is current, whether a payment has posted, and whether a late consequence is documented. This avoids turning a single balance or an urgent message into a complete decision rule.",
    ],
    definitions: [
      { term: "Priority", explanation: "A dated decision about which documented obligations receive limited household resources next." },
      { term: "Essential payment", explanation: "A necessary obligation for a household, based on its circumstances and current verified terms." },
      { term: "Repayment plan", explanation: "A conditional schedule that links dated payments to account and household evidence." },
    ],
    exercise: "Create four fictional account rows. For each, record balance, due date, consequence of nonpayment, and what evidence is still needed.",
    references: [references.cfpbDebtLog, references.cfpbDebtCollection],
  },
  {
    id: "",
    title: "Compare minimum, equal, and targeted payment schedules",
    editorialStatus: "research_completed",
    learningObjectives: [
      "Distinguish a minimum-payment schedule from an extra-payment schedule.",
      "Calculate simple repayment scenarios using explicit balances and payment assumptions.",
      "Explain why interest, fees, and payment allocation can change the result.",
    ],
    paragraphs: [
      "A minimum payment is the amount required for a billing period under applicable terms. Paying it on time can satisfy the stated minimum, but it does not establish that the balance is repaid quickly or at the lowest total cost. An equal-payment schedule assigns the same extra amount each period to a named account. A targeted schedule assigns more cash to one account before using the remainder elsewhere.",
      "Consider a fictional household with Account A at $2,400 and Account B at $1,200. It can allocate $300 per month after essential obligations. Under one simple, fictional no-fee case, Account A receives $200 and Account B $100. Both accounts are also assumed to receive no new charges. This arithmetic is a model, not a promise. Actual balances depend on interest, fees, payment posting, grace periods, and the account's allocation rules.",
      "The Consumer Financial Protection Bureau notes that APR, promotional terms, fees, and credit-card key terms can affect card cost and repayment. Before comparing targeted and equal schedules, obtain current statement and agreement details. A plan should state whether interest is included, whether new purchases continue, and whether a payment is posted to the intended balance. It should also distinguish a monthly allocation from the amount already due.",
      "In a classroom comparison, hold the total amount available constant and name which account receives each part. That makes the allocation difference visible without pretending that one schedule is best for every person. The simple balance formula can omit daily interest accrual, payment timing, multiple rate categories, fees, and new transactions. If those details matter, replace the simplified assumption with a current issuer calculation or a model that accurately represents the agreement. Do not compare two schedules using different cost assumptions. Record the date of the terms reviewed, because a promotional rate can expire and a statement can reflect a different cycle. The exercise demonstrates allocation mechanics; it does not estimate an individual's final payoff date unless the necessary terms are verified.",
    ],
    formulas: [
      {
        expression: "Projected remaining balance = opening balance + assumed interest and fees − payment",
        explanation: "This simplified formula applies only when timing and account terms make each input explicit.",
        variables: [
          { symbol: "opening balance", meaning: "Amount reported for the start date." },
          { symbol: "assumed interest", meaning: "A hypothetical or verified amount, not a guarantee." },
          { symbol: "payment", meaning: "The amount expected to post under the stated allocation." },
        ],
        workedCalculation: "If $2,400 is reduced by a $200 payment and no interest or fee is assumed, $2,200 remains in the classroom model.",
      },
    ],
    exercise: "Build one equal-allocation case and one targeted-allocation case for two fictional debts. State every assumption and identify the missing terms that would require verification.",
    references: [references.cfpbCreditCards, references.cfpbDebtLog],
  },
  {
    id: "",
    title: "Use debt-to-income carefully in a household plan",
    editorialStatus: "research_completed",
    learningObjectives: [
      "Calculate a basic debt-to-income ratio from defined inputs.",
      "Identify what a DTI ratio excludes.",
      "Avoid interpreting a ratio as a universal affordability or eligibility standard.",
    ],
    paragraphs: [
      "Debt-to-income, or DTI, is a ratio that compares included recurring debt payments with a stated income measure. A basic classroom formula is monthly included debt payments divided by monthly gross income, multiplied by 100. The CFPB provides a calculator for a defined debt-to-income exercise. An institution may use a different definition of debts or income, so the learner must name its input rules.",
      "Suppose a fictional household has $480 in included monthly debt payments and $3,200 in monthly gross income. The basic ratio is $480 divided by $3,200, or 0.15, which equals 15 percent. It does not automatically include rent, food, utilities, childcare, taxes, irregular expenses, due-date timing, or account changes unless the calculation expressly defines them.",
      "Gross income and take-home income answer different planning questions. Gross income may be used in a formal DTI convention, while household bills are paid from available cash after deductions. Neither a high nor low ratio is a complete affordability judgment by itself. The ratio is reproducible evidence only when the period, debts included, income measure, and exclusions are visible.",
      "A DTI worksheet should identify the numerator and denominator before interpreting a percentage. State whether the payment total includes only recurring contractual debts or other obligations, whether income is monthly and gross, and how irregular or variable amounts are treated. A lender, program, or jurisdiction may define the ratio differently, so a learner should not transfer one calculation into an eligibility claim. For household planning, use a separate cash-flow view that includes essential living costs and due dates. The ratio can support a bounded comparison when inputs are consistent; it cannot tell the learner whether a payment is comfortable, whether an application will be accepted, or whether the household has enough money before a particular bill date.",
    ],
    tables: [{
      title: "Check DTI inputs",
      headers: ["Input", "Fictional value", "Question"],
      rows: [
        ["Included debt payments", "$480", "Which debts and what period are included?"],
        ["Income measure", "$3,200 gross", "Gross or take-home, and for which period?"],
        ["Calculation", "$480 ÷ $3,200 × 100", "Is the formula consistently named?"],
        ["Excluded cash needs", "Rent, utilities, food, taxes", "Are they reviewed through a separate cash-flow plan?"],
      ],
    }],
    examples: [{
      title: "Reproduce and qualify a DTI result",
      illustrative: true,
      steps: [
        "State the included monthly debt total: $480.",
        "State the monthly gross income: $3,200.",
        "Divide and multiply by 100: 15 percent.",
        "List exclusions and the source or convention used.",
        "Use a dated household cash-flow view for the remaining affordability questions.",
      ],
      conclusion: "The result describes the stated formula; it does not establish borrowing suitability or a legal entitlement.",
    }],
    exercise: "Calculate DTI from $525 in debt payments and $3,500 in gross income. Then list four household costs or timing facts that the ratio does not capture.",
    references: [references.cfpbDti, references.cfpbDebtLog],
  },
  {
    id: "",
    title: "Test a repayment plan against income and expense shocks",
    editorialStatus: "research_completed",
    learningObjectives: [
      "Compare a baseline debt schedule with lower-income and higher-cost scenarios.",
      "Explain why a payment change should be documented and dated.",
      "Identify nonpayment and communication risks without giving personal legal advice.",
    ],
    paragraphs: [
      "A repayment plan should be tested before the household commits to it. Begin with a baseline, then vary one input at a time. Suppose the household has $300 available after essential bills for debt payments. In one month, income is $350 lower and essential costs remain unchanged. The available debt-payment amount falls to $50 if no other savings or flexible items change.",
      "The response should be based on current verified account terms. A household can reduce a discretionary extra payment, request information from an authorized provider, or reassess due dates, but it should not assume that a provider will approve a change or that any term is automatically modified. A dated action log should name the account, amount, request, response, and next review date.",
      "Debt collection can create communication pressure, but a creditor or collector has to be distinguished from an unverified contact. CFPB guidance says a collector may need to provide identity and debt information and that learners should verify disputes and communication records. This course cannot determine whether a real debt is valid or provide a local legal deadline. Verify current account records and official guidance before acting.",
      "A shock test should distinguish a temporary arithmetic reduction from an agreed change to an account. If available cash falls, the model can show how much less remains for an optional extra payment under the stated assumptions. It cannot establish that a minimum can safely be skipped, that a due date has moved, or that a creditor has accepted a request. Record each contact attempt and response in a dated log, then verify any agreement in an authoritative written channel. If the scenario involves an unverified collection claim or a legal deadline, use current official guidance for the relevant jurisdiction and seek qualified assistance rather than relying on this teaching example.",
    ],
    tables: [{
      title: "Shock-test a fictional debt plan",
      headers: ["Scenario", "Available for debt", "Required response"],
      rows: [
        ["Baseline", "$300", "Maintain verified due-date payments and one extra-payment assumption"],
        ["Income down $350", "$50", "Contact providers or revise the extra payment only after checking terms"],
        ["Essential cost up $200", "$100", "Recalculate dated bills and preserve verified minimum obligations"],
      ],
    }],
    examples: [{
      title: "Recalculate the fictional payment",
      illustrative: true,
      steps: [
        "Start with $300 available after essential baseline obligations.",
        "Subtract a $350 income reduction: the amount available becomes $50 if essential costs stay unchanged.",
        "If essential costs rise $200 instead, subtract $200 and record the resulting $100 available for debt.",
        "Verify account terms before changing a due date or an extra payment.",
        "Document the review date and unresolved facts.",
      ],
      conclusion: "A shock changes the arithmetic, but it does not authorize a provider to change a term.",
    }],
    exercise: "Create a baseline and two shock scenarios for a fictional household. For each, show the available payment, the assumption that changes, and the evidence needed before action.",
    references: [references.cfpbDebtCollection, references.cfpbDebtLog],
  },
  {
    id: "",
    title: "Document the decision, limits, and knowledge check",
    editorialStatus: "research_completed",
    learningObjectives: [
      "Write a complete debt-priority note that another learner can reproduce.",
      "Separate verified records, assumptions, and decisions.",
      "Recognize legal, privacy, and product-term limitations.",
    ],
    paragraphs: [
      "A professional-quality household debt note should contain the current date, account names or fictional labels, evidence source, due date, opening balance, applicable rate or fee, planned payment, and the assumptions used. It should not copy personal identifiers or imply that a household log proves ownership or accuracy. A simple statement such as 'Account A: $2,400, due June 1' is incomplete without the source and whether June 1 is the next statement due date or a user-chosen review date.",
      "The note should also state what is not known. It can mark an unknown interest method, an unresolved balance, or a collector identity as unresolved rather than filling the gap with an estimate. For real documents, preserve only the fields needed for the exercise and redact account numbers. Protect the dignity and privacy of the household while allowing a reviewer to check the arithmetic.",
      "The CFPB sources used in this lesson provide structured educational tools and general consumer rights information. They do not replace a current account agreement, issuer calculator, local law, tax adviser, legal counsel, or qualified nonprofit counselor. The learner's final answer should summarize the evidence, name the tradeoffs, state the decision status, and identify the next review date. A good answer also says what it cannot conclude.",
      "A reviewer should be able to trace every material sentence to either a source, a clearly labeled assumption, or a calculation. Distinguish an account fact from an educational rule, and distinguish a household's stated goal from a recommendation supplied by the learner. If one input changes, identify which outputs must be recalculated. If an account status remains uncertain, leave the status unresolved and do not write a success-shaped conclusion. A review date is useful because balances, due dates, terms, and household circumstances can change. This discipline makes the note useful for learning and follow-up while preventing it from being mistaken for a verified statement, legal determination, or personalized repayment instruction.",
    ],
    examples: [{
      title: "Debt-priority note checklist",
      illustrative: true,
      steps: [
        "Record source, date, and balance for each fictional account.",
        "Separate payment due from extra planned payment.",
        "Calculate DTI or cash-flow impact with the formula shown.",
        "Add one income or essential-cost shock.",
        "Mark unknown terms, privacy boundaries, and the next verification step.",
      ],
      conclusion: "The note supports review and future action; it does not establish that a real debt or repayment outcome is valid.",
    }],
    exercise: "Write a one-page fictional priority note for two accounts. Include a baseline, one shock, one unresolved fact, and one item that requires verification from the account or official source.",
    references: [references.cfpbDebtCollection, references.cfpbDebtLog, references.cfpbDti],
  },
];

const questions: Omit<LessonQuestion, "id">[] = [
  {
    type: "multiple-choice",
    prompt: "Why can a large debt balance not determine repayment priority by itself?",
    options: [
      "Balances never change",
      "Priority also depends on due dates, consequences, terms, and household evidence",
      "Only the smallest debt has consequences",
      "Debt priority is always decided by APR",
    ],
    answer: "Priority also depends on due dates, consequences, terms, and household evidence",
    explanation: "Priority is a documented decision that combines due timing and other account and household facts.",
  },
  {
    type: "multiple-choice",
    prompt: "What should come before debt priority in a household plan?",
    options: [
      "A verified view of essential obligations and available cash",
      "An internet rumor",
      "The largest account number",
      "A payment a collector requests by phone",
    ],
    answer: "A verified view of essential obligations and available cash",
    explanation: "The plan should understand cash flow and essential needs before assigning limited funds.",
  },
  {
    type: "multiple-choice",
    prompt: "What does a minimum payment establish?",
    options: [
      "The fastest repayment strategy",
      "The account's required amount for the stated period under applicable terms",
      "A guaranteed payoff date",
      "That all new charges will stop",
    ],
    answer: "The account's required amount for the stated period under applicable terms",
    explanation: "A minimum payment does not by itself state total cost or repayment timing.",
  },
  {
    type: "number",
    prompt: "A fictional account has a $2,400 opening balance and a $200 payment with no assumed interest or fees. What balance remains?",
    answer: 2200,
    explanation: "$2,400 minus $200 equals $2,200 under the explicit no-interest, no-fee model.",
  },
  {
    type: "multiple-choice",
    prompt: "What is the basic classroom DTI formula?",
    options: [
      "Monthly income divided by debt payments",
      "Monthly included debt payments divided by monthly gross income, multiplied by 100",
      "Closing balance minus payment",
      "APR divided by debt balance",
    ],
    answer: "Monthly included debt payments divided by monthly gross income, multiplied by 100",
    explanation: "This definition requires the included debts and income measure to be stated.",
  },
  {
    type: "number",
    prompt: "If fictional monthly debt payments are $480 and gross monthly income is $3,200, what is the DTI percentage?",
    answer: 15,
    explanation: "$480 divided by $3,200 equals 0.15, or 15 percent.",
  },
  {
    type: "true-false",
    prompt: "A DTI percentage alone fully determines household repayment capacity.",
    answer: false,
    explanation: "DTI excludes or simplifies several cash-flow facts, so it cannot determine capacity by itself.",
  },
  {
    type: "multiple-choice",
    prompt: "What should a household do after an income shock changes a debt-payment plan?",
    options: [
      "Assume every account will agree to a change",
      "Document the evidence, review account terms, and verify possible options",
      "Ignore all due dates",
      "Hide the change from future reviewers",
    ],
    answer: "Document the evidence, review account terms, and verify possible options",
    explanation: "A safe plan records the changed capacity and confirms current provider and account terms.",
  },
  {
    type: "short-answer",
    prompt: "Name one fact a debt-priority note must mark as unresolved when reliable evidence is unavailable.",
    answer: "interest method",
    explanation: "Possible valid answers include balance, due date, interest method, fee, collector identity, or ownership; unknowns should not be guessed.",
  },
  {
    type: "multiple-choice",
    prompt: "Which statement most accurately describes this lesson's debt guidance?",
    options: [
      "It replaces current account agreements and local law",
      "It proves that a debt is valid",
      "It provides a reproducible planning framework that requires current evidence",
      "It guarantees debt collectors will accept every proposed plan",
    ],
    answer: "It provides a reproducible planning framework that requires current evidence",
    explanation: "The framework teaches documented analysis but does not replace account terms or qualified local advice.",
  },
];

export const authoredHouseholdDebtPrinciplesLesson = {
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
