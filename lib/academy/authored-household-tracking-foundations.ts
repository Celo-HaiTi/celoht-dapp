import type { LessonPage, LessonQuestion } from "./lessons.ts";

const references = {
  spendingTracker: {
    id: "cfpb-spending-tracker-tool",
    title: "Spending tracker",
    publisher: "Consumer Financial Protection Bureau",
    url: "https://files.consumerfinance.gov/f/documents/cfpb_your-money-your-goals_spending_tracker_2018-11_ADA.pdf",
    accessedAt: "2026-12-10",
  },
  billCalendar: {
    id: "cfpb-bill-calendar-tool",
    title: "Bill calendar",
    publisher: "Consumer Financial Protection Bureau",
    url: "https://files.consumerfinance.gov/f/documents/cfpb_your-money-your-goals_bill_calendar_tool_2018-11_ADA.pdf",
    accessedAt: "2026-12-10",
  },
  cashFlow: {
    id: "cfpb-cash-flow-budget-tool",
    title: "Creating a cash flow budget",
    publisher: "Consumer Financial Protection Bureau",
    url: "https://files.consumerfinance.gov/f/documents/cfpb_your-money-your-goals_cash_flow_budget_tool_2018-11_ADA.pdf",
    accessedAt: "2026-12-10",
  },
  toolkit: {
    id: "cfpb-your-money-your-goals-toolkit",
    title: "Your Money, Your Goals toolkit",
    publisher: "Consumer Financial Protection Bureau",
    url: "https://www.consumerfinance.gov/consumer-tools/educator-tools/your-money-your-goals/toolkit/",
    accessedAt: "2026-12-10",
  },
};

const lessonId = "household-budget-design-chapter-8-lesson-1";

const pages: LessonPage[] = [
  {
    id: "",
    title: "Define tracking and its purpose",
    editorialStatus: "research_completed",
    learningObjectives: [
      "Distinguish a plan from a record of actual transactions.",
      "Explain how a spending tracker can support a later budget review.",
      "State why transaction dates and sources should be recorded.",
    ],
    paragraphs: [
      "A budget records an intention for a defined period; a spending tracker records what actually happened. Comparing the two can show where estimates differed from transactions and which assumptions may need review. The comparison is useful only when the periods, categories, and amounts are defined consistently.",
      "The Consumer Financial Protection Bureau provides a spending tracker, bill calendar, and cash-flow budget tool in its Your Money, Your Goals resources. These tools help organize spending and bills, but a completed worksheet is not automatically a bank statement, proof of payment, or guarantee that every transaction has been captured.",
      "For each recorded item, retain the transaction date, amount, category, payment status, and source. If an entry comes from a receipt, account record, or personal note, distinguish that source from a later estimate. A tracking record should make it possible to review the amount without collecting unnecessary personal information.",
    ],
    definitions: [
      { term: "Planned amount", explanation: "The amount assigned to a category in a budget for a stated period." },
      { term: "Actual transaction", explanation: "A payment or receipt recorded as having occurred, with a source and date." },
      { term: "Variance", explanation: "A difference between a planned value and an actual value under a stated sign convention." },
    ],
    exercise: "Choose three fictional transactions and record date, category, amount, status, and source for each.",
    references: [references.spendingTracker, references.cashFlow],
  },
  {
    id: "",
    title: "Classify transactions and check their status",
    editorialStatus: "research_completed",
    learningObjectives: [
      "Separate posted transactions from pending or estimated amounts.",
      "Use consistent categories when comparing planned and actual spending.",
      "Reconcile a tracking record against an appropriate source.",
    ],
    paragraphs: [
      "A tracking entry should indicate whether the amount is posted, pending, estimated, or otherwise unresolved. A card authorization may differ from the final posted amount, and a pending transfer may not have reached its destination. Do not treat every notification or scheduled payment as a completed transaction.",
      "Use categories that fit the budget's purpose and apply them consistently. If a purchase covers more than one category, record a documented split rather than assigning the full amount to each category. A transfer between a household's own accounts is not necessarily new income or spending; avoid double counting it in a spending comparison.",
      "Reconciliation means comparing the tracker with a relevant statement or receipt over the same period and identifying differences. It does not mean changing a value just to make totals agree. Record unresolved items, duplicate entries, refunds, and timing differences with their source and review status.",
    ],
    tables: [{
      title: "Transaction status fields",
      headers: ["Status", "Meaning in the exercise", "Review action"],
      rows: [
        ["Posted", "Shown as completed by the source record", "Match date, amount, and category"],
        ["Pending", "Not yet final in the available record", "Recheck after posting or settlement"],
        ["Estimated", "Planning figure without a completed transaction", "Keep separate from actual spending"],
        ["Unresolved", "Source, amount, or classification is unclear", "Record the question and follow-up date"],
      ],
    }],
    exercise: "Classify a fictional posted purchase, card authorization, upcoming bill, and internal account transfer. Explain why each should be treated differently.",
    references: [references.spendingTracker, references.billCalendar],
  },
  {
    id: "",
    title: "Calculate category variances with a clear convention",
    editorialStatus: "research_completed",
    learningObjectives: [
      "Calculate an actual-minus-plan variance for spending.",
      "Interpret the sign of a variance in its category context.",
      "Avoid combining unlike categories without checking their meaning.",
    ],
    paragraphs: [
      "For spending, one simple convention is variance equals actual spending minus planned spending. Under that convention, a positive value means actual spending exceeded the plan for that category, while a negative value means it was below the plan. State the convention because another worksheet could define its signs differently.",
      "For example, if the planned grocery amount is $320 and the recorded actual is $365 for the same period, the variance is +$45. This is a description of the category difference. It does not by itself explain why it happened or establish that a purchase was unnecessary; prices, household size, timing, and omitted transactions may matter.",
      "Income variance uses a different interpretation even when the arithmetic is actual minus plan. Actual income of $1,100 against a $1,200 plan gives −$100, meaning recorded income was below the planned amount. Always name the category and convention, and compare the same time period before deciding whether a result should prompt a budget review.",
    ],
    formulas: [{
      expression: "Spending variance = actual spending − planned spending",
      explanation: "Under this convention, a positive amount means the recorded category spending exceeded the plan for the same period.",
      variables: [
        { symbol: "actual spending", meaning: "Comparable posted spending recorded for the defined period." },
        { symbol: "planned spending", meaning: "The budgeted amount for the same category and period." },
      ],
      workedCalculation: "$365 actual groceries − $320 planned groceries = +$45 variance.",
    }],
    exercise: "Calculate spending variances for a fictional $140 planned utility category with $128 actual, and a $320 planned grocery category with $365 actual. Interpret each sign.",
    references: [references.spendingTracker, references.cashFlow],
  },
  {
    id: "",
    title: "Worked example: reconcile two categories",
    editorialStatus: "research_completed",
    learningObjectives: [
      "Reconcile category totals using a consistent period and status.",
      "Explain a net variance without hiding category-level differences.",
      "Identify an unresolved item before changing the next budget.",
    ],
    paragraphs: [
      "Consider a fictional monthly review with groceries planned at $320 and posted spending of $365, and utilities planned at $140 with posted charges of $128. Under the actual-minus-plan convention, groceries have a +$45 variance and utilities have a −$12 variance. If someone adds the two figures, the net is +$33 across these two categories only.",
      "The net value does not erase the category details. The grocery amount exceeded its plan while the utility amount was below its plan. The learner should keep both rows, check that each transaction is posted and belongs to the same month, and note whether any refund, split purchase, or late posting is unresolved.",
      "The next budget review can ask what evidence explains the variance and whether the same category assumptions remain useful. It should not automatically cut or increase a category based on one month. The exercise describes recorded differences and requires further context before making a decision.",
    ],
    tables: [{
      title: "Fictional monthly comparison",
      headers: ["Category", "Planned", "Actual", "Actual minus plan"],
      rows: [
        ["Groceries", "$320", "$365", "+$45"],
        ["Utilities", "$140", "$128", "−$12"],
        ["Two-category total", "$460", "$493", "+$33"],
      ],
    }],
    examples: [{
      title: "Reconcile and interpret the variances",
      illustrative: true,
      steps: [
        "Check that planned and actual amounts cover the same month.",
        "Calculate groceries: $365 − $320 = +$45.",
        "Calculate utilities: $128 − $140 = −$12.",
        "Add only these two category differences: $45 − $12 = +$33.",
        "Keep the category rows visible and mark any pending or unexplained transaction.",
      ],
      conclusion: "The two-category net does not explain the causes or determine a future budget amount.",
    }],
    exercise: "Repeat the calculations and write one verification question for each category before proposing any adjustment.",
    references: [references.spendingTracker, references.cashFlow],
  },
  {
    id: "",
    title: "Use tracking results for a careful review",
    editorialStatus: "research_completed",
    learningObjectives: [
      "Separate a measured difference from its possible explanation.",
      "Choose a documented follow-up before revising a budget assumption.",
      "Protect privacy while maintaining a useful tracking record.",
    ],
    paragraphs: [
      "A variance is evidence of a difference, not a diagnosis. Before changing the plan, check whether actual transactions are complete, whether posted dates match the period, and whether the original estimate used comparable assumptions. A one-period difference may reflect timing or a one-time event rather than a persistent pattern.",
      "A careful review records the observed difference, what is known about its cause, what remains uncertain, and when to review again. If a category is updated, retain the prior planned amount and the reason and date for the change. This lets a later learner distinguish a deliberate revision from a silent edit.",
      "Tracking can expose sensitive information. For classroom work, use fictional labels or aggregate totals and avoid sharing full statements, account numbers, addresses, or credentials. CFPB worksheets are educational aids; they do not prove a transaction is complete or provide individualized financial advice.",
    ],
    exercise: "Write a review note for one fictional variance. Include the source, period, known facts, one unresolved question, and a review trigger.",
    references: [references.spendingTracker, references.toolkit, references.cashFlow],
  },
];

const questions: Omit<LessonQuestion, "id">[] = [
  {
    type: "multiple-choice",
    prompt: "What does a spending tracker record?",
    options: [
      "Only a future plan",
      "Transactions recorded as having occurred, with dates and sources",
      "A guarantee that all costs are listed",
      "A provider's approval to change a payment",
    ],
    answer: "Transactions recorded as having occurred, with dates and sources",
    explanation: "A tracker records actual activity for comparison with a plan, but it does not guarantee completeness.",
  },
  {
    type: "multiple-choice",
    prompt: "How should a pending card authorization be treated?",
    options: [
      "As a final posted transaction in every case",
      "As pending until the final record is available",
      "As a refund",
      "As new household income",
    ],
    answer: "As pending until the final record is available",
    explanation: "An authorization may differ from the final posted amount and should retain its pending status.",
  },
  {
    type: "number",
    prompt: "With $365 actual grocery spending and $320 planned, what is actual-minus-plan variance?",
    answer: 45,
    explanation: "$365 − $320 = +$45.",
  },
  {
    type: "number",
    prompt: "With $128 actual utility spending and $140 planned, what is actual-minus-plan variance?",
    answer: -12,
    explanation: "$128 − $140 = −$12.",
  },
  {
    type: "multiple-choice",
    prompt: "Under the lesson's spending-variance convention, what does a positive result mean?",
    options: [
      "Actual spending exceeded the planned amount",
      "The category is guaranteed to be unnecessary",
      "The planned amount was income",
      "The transaction is unposted",
    ],
    answer: "Actual spending exceeded the planned amount",
    explanation: "A positive actual-minus-plan spending variance indicates spending above plan for that category and period.",
  },
  {
    type: "number",
    prompt: "What is the combined variance for groceries (+$45) and utilities (−$12)?",
    answer: 33,
    explanation: "$45 + (−$12) = +$33 across only those two categories.",
  },
  {
    type: "true-false",
    prompt: "A net variance should replace the individual category results in a review.",
    answer: false,
    explanation: "The combined number can hide which categories were above or below their plans.",
  },
  {
    type: "multiple-choice",
    prompt: "What should happen before a budget assumption is revised?",
    options: [
      "Check transaction status, source, period, and context",
      "Delete the previous planned amount",
      "Assume one month's difference is permanent",
      "Treat every pending transaction as final",
    ],
    answer: "Check transaction status, source, period, and context",
    explanation: "A review needs comparable data and context before a plan is changed.",
  },
  {
    type: "multiple-choice",
    prompt: "What is a privacy-safe classroom tracking practice?",
    options: [
      "Share full account statements",
      "Use fictional labels or aggregate totals",
      "Include passwords for verification",
      "Post account numbers with the variance table",
    ],
    answer: "Use fictional labels or aggregate totals",
    explanation: "Class exercises should protect identifiers and avoid exposing private account details.",
  },
  {
    type: "short-answer",
    prompt: "What amount should be recorded when calculating a variance: the actual transaction or the planned amount?",
    answer: "actual transaction",
    explanation: "The stated convention compares recorded actual spending with the amount planned for the same period.",
  },
];

export const authoredHouseholdTrackingFoundationsLesson = {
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
