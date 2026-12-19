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

const lessonId = "household-budget-design-chapter-6-lesson-3";

const pages: LessonPage[] = [
  {
    id: "",
    title: "Establish a fictional household baseline",
    editorialStatus: "research_completed",
    learningObjectives: [
      "Separate essential household costs from the amount available for debt payments.",
      "Record fictional balances and minimum payments with clear assumptions.",
      "Distinguish observed account information from classroom scenario inputs.",
    ],
    paragraphs: [
      "This worked application uses a fictional household and is not an individualized repayment recommendation. The household has reviewed its monthly cash-flow worksheet and sets aside essential costs before estimating that $250 is available for all debt payments during this one-month exercise. That amount is an assumption, not a guarantee of future income or capacity. If a necessary bill, income amount, or account term changes, the calculation must be reviewed.",
      "The fictional debt log lists Account A with a $600 balance and a $30 minimum, Account B with a $1,200 balance and a $40 minimum, and Account C with a $2,400 balance and a $60 minimum. The stated minimums total $130. The remaining $120 of the $250 budget is an extra payment that can be allocated after the required amounts are accounted for. The scenario assumes no new borrowing, fees, or interest posting during the single modeled period.",
      "The Consumer Financial Protection Bureau's debt log is a useful structure for organizing information, but a worksheet is not a statement and does not verify a debt. In a real analysis, the learner would record each account's source, statement date, due date, payment terms, and rate. For this fictional case, the amounts are deliberately supplied as inputs so the learner can focus on comparing allocations and identifying what the simple model leaves out.",
      "Keep a reconciliation line between the household budget and the debt table. The $250 is the total amount available for all three debts in this one modeled month; it is not $250 for each account. The three minimums consume $130 of that amount, leaving $120 for an optional allocation. If a necessary bill is omitted from the earlier household cash-flow plan, the available amount may need to be reconsidered before comparing options. The table helps organize supplied facts, but it does not establish that the amounts are current or that the household can repeat this payment next month. Use the statement date and next review date to make those limits visible.",
    ],
    tables: [{
      title: "Fictional account snapshot",
      headers: ["Account", "Opening balance", "Minimum payment", "Rate information"],
      rows: [
        ["A", "$600", "$30", "Not supplied"],
        ["B", "$1,200", "$40", "Not supplied"],
        ["C", "$2,400", "$60", "Not supplied"],
        ["Total", "$4,200", "$130", "Must be verified for a real comparison"],
      ],
    }],
    exercise: "Before allocating the extra amount, verify the sum of minimum payments and identify the account data missing from the snapshot.",
    references: [references.debtLog],
  },
  {
    id: "",
    title: "Compare two first-month allocations",
    editorialStatus: "research_completed",
    learningObjectives: [
      "Calculate first-month balances for two different extra-payment allocations.",
      "Keep total payment capacity constant when comparing options.",
      "Explain what a no-interest example can and cannot demonstrate.",
    ],
    paragraphs: [
      "In Allocation 1, all three stated minimums are paid and the extra $120 goes to Account A, the smallest balance. Under the exercise's no-interest and no-fee assumption, Account A receives $150, Account B receives $40, and Account C receives $60. The modeled ending balances are therefore $450, $1,160, and $2,340, respectively.",
      "In Allocation 2, the minimums are still paid, but the extra $120 goes to Account C. Account A receives $30, Account B receives $40, and Account C receives $180. The modeled ending balances become $570, $1,160, and $2,220. Both allocations pay $250 and reduce the combined $4,200 by $250 to $3,950 under the same simplified assumptions.",
      "This one-period comparison shows where the extra payment went; it does not calculate the long-run interest cost or prove that either allocation is better. The account rates were not supplied, and actual interest can depend on balance, daily calculation, fees, payment posting, and promotional terms. The CFPB explains that APR is a standardized borrowing-cost measure and that card terms may include different rates and fees. A real comparison needs current account statements and agreements.",
      "The comparison also depends on the assumption that each payment is credited to the intended account before the modeled ending balance is measured. In practice, learners should check statement cut-off dates, payment processing, any pending transactions, and whether new charges are included. A schedule that shifts a payment across a statement date can show a different reported balance even when the amount sent is unchanged. For this classroom model, leave those mechanics outside the calculation and state that exclusion. A reader can then distinguish a simplified one-period arithmetic example from an account-specific payoff estimate and knows what terms to verify before extending the model.",
    ],
    formulas: [{
      expression: "Modeled ending balance = opening balance − payment, when interest and fees are assumed to be zero",
      explanation: "This arithmetic is limited to the one-period fictional case and must not be used as a payoff quote.",
      variables: [
        { symbol: "opening balance", meaning: "The balance supplied for the start of the modeled period." },
        { symbol: "payment", meaning: "The amount assumed to post to that account in the exercise." },
      ],
      workedCalculation: "Account A in Allocation 1: $600 − ($30 minimum + $120 extra) = $450.",
    }],
    examples: [{
      title: "Reproduce the two allocations",
      illustrative: true,
      steps: [
        "Sum minimums: $30 + $40 + $60 = $130.",
        "Subtract from $250 available: $250 − $130 = $120 extra.",
        "Apply the extra to A: modeled balances are $450, $1,160, and $2,340.",
        "Apply the extra to C instead: modeled balances are $570, $1,160, and $2,220.",
        "Check each case: total modeled debt falls from $4,200 to $3,950.",
      ],
      conclusion: "Equal total payments do not reveal interest savings when the rates and account terms are unknown.",
    }],
    exercise: "Recalculate the ending balances if only $200 is available, preserving the three stated minimums and allocating the remaining extra to Account A in one case and Account C in another.",
    references: [references.creditTerms, references.debtLog],
  },
  {
    id: "",
    title: "Add rate evidence before estimating borrowing cost",
    editorialStatus: "research_completed",
    learningObjectives: [
      "Explain why balance size alone cannot identify the lowest-cost repayment order.",
      "Identify rate, fee, and promotional information required for a useful comparison.",
      "Treat a transfer offer as a conditional option with documented costs and timing.",
    ],
    paragraphs: [
      "To estimate borrowing cost, the learner needs the applicable rate for each balance, the calculation method, payment timing, fees, and any promotional conditions. A card may have different APRs for purchases, transfers, or cash advances. A rate can change under specified terms, and the cardholder agreement explains fees and other conditions. A single headline APR may therefore be insufficient to model every balance.",
      "A balance transfer may move a balance to another card, but it can involve a fee and a promotional rate that lasts only for a stated period. The CFPB's credit-card key terms describes these features. A comparison should record the fee, promotional end date, rate after the offer, payment requirements, and whether the household has a verified offer. It should not assume the transfer is approved or that moving a balance eliminates it.",
      "If rates are known and terms are comparable, a learner can calculate a scenario using a transparent method or a verified issuer calculator. If important facts are missing, the honest result is a range, an incomplete estimate, or a request for current documentation. Do not invent a rate to make one allocation appear superior. This lesson does not prescribe a universal 'smallest balance' or 'highest rate' method; cash-flow constraints, account terms, and learner priorities differ.",
      "Rate evidence should be stored with a date and balance type. A stated APR for purchases may not apply to a cash advance or transferred balance, and an introductory offer may have an end date. A comparison should therefore specify which rate is applied to which balance and how long the scenario runs. If a fee is charged at the start, include it once and explain whether it increases the balance or is paid separately. If the agreement does not clarify payment allocation, leave the projected cost unresolved. A transparent missing-input list is more useful than a precise-looking result built from a headline rate alone.",
    ],
    tables: [{
      title: "Evidence needed before a cost comparison",
      headers: ["Information", "Why it matters", "Possible source"],
      rows: [
        ["APR by balance type", "Different balances may have different rates", "Current statement and agreement"],
        ["Fees", "Fees affect total cost and transfer value", "Fee schedule and offer terms"],
        ["Promotional period", "Rate and due dates may change later", "Current written offer"],
        ["Payment allocation", "A payment may not apply as assumed", "Agreement and issuer disclosure"],
      ],
    }],
    exercise: "Draft a verification checklist for a fictional balance-transfer offer. List at least four terms that must be checked before comparing it with existing balances.",
    references: [references.creditTerms],
  },
  {
    id: "",
    title: "Stress-test the available payment amount",
    editorialStatus: "research_completed",
    learningObjectives: [
      "Recalculate extra payment capacity after a household income or cost shock.",
      "Separate a changed extra payment from the documented minimums.",
      "State why provider changes and payment arrangements must be confirmed.",
    ],
    paragraphs: [
      "Return to the fictional baseline: $250 is available for debt payments, including $130 in stated minimums and $120 extra. Now suppose an essential cost rises by $80 and the household's available amount falls to $170. Under the exercise assumptions, $130 remains assigned to the minimums and only $40 remains as an extra payment. This calculation does not establish that the minimums are affordable or that the stated terms are current.",
      "A second scenario assumes an income interruption reduces the available amount to $100, below the $130 total of stated minimums. The case now has an $30 gap against the supplied minimums. A learner should flag the mismatch, review essential costs and current account information, and contact the relevant authorized provider to ask what options may exist. The learner must not assume a provider will change a due date, reduce a payment, or waive a fee.",
      "The scenario log should capture the changed input, date, resulting payment capacity, and next verification step. It should not conceal an unpaid amount by labelling it an extra-payment reduction. CFPB debt-collection guidance recommends identifying the contact and learning about the debt; real communication and legal rights depend on the facts and applicable rules. Preserve records and use official channels rather than disclosing sensitive credentials to an unverified caller.",
      "When the available amount is below the supplied minimums, the worksheet should distinguish the arithmetic gap from any action taken. It can show that $100 of modeled capacity is $30 below $130 of stated minimums, but it cannot say whether a payment arrangement exists or what consequences apply. The learner should mark the account information's date, identify an authorized contact method, and log any request and written response. Until a change is confirmed, keep the old terms and the new scenario in separate columns. This lets a peer reviewer see which figure is contractual, which is hypothetical, and what remains pending.",
    ],
    examples: [{
      title: "Household shock calculation",
      illustrative: true,
      steps: [
        "Baseline capacity is $250; supplied minimums total $130; extra is $120.",
        "An $80 essential-cost increase lowers capacity to $170.",
        "With minimums unchanged at $130, the modeled extra falls to $40.",
        "If capacity falls to $100, compare it with $130 in stated minimums and flag an $30 shortfall.",
        "Verify account terms and possible options with authorized sources before acting.",
      ],
      conclusion: "A worksheet identifies a shortfall; it does not resolve account terms or guarantee a provider response.",
    }],
    exercise: "Create a third shock scenario of your own using fictional numbers. Show capacity, stated minimums, the gap or extra amount, and one next verification step.",
    references: [references.debtCollection, references.debtLog],
  },
  {
    id: "",
    title: "Present a defensible comparison and knowledge check",
    editorialStatus: "research_completed",
    learningObjectives: [
      "Summarize repayment options without claiming unsupported savings.",
      "Distinguish account evidence, scenario assumptions, and the household's decision.",
      "List the limitations and review triggers in a written comparison.",
    ],
    paragraphs: [
      "A defensible comparison names the purpose, date, available payment amount, verified minimums, balances, rates, and fees. It shows the arithmetic for each option and makes clear which figures are classroom assumptions. If the scenario omits interest or fees, label the calculation as a one-period illustration. Do not describe a result as the cheapest plan without a substantiated cost comparison over a stated horizon.",
      "The final note should also identify essential obligations that are outside the debt allocation, any shortfall, and the source of each account value. It should state what remains unknown, such as a rate, a payment-allocation rule, a promotional end date, or whether a collector's identity has been confirmed. Use fictional information in classroom work and redact personal identifiers from any materials.",
      "The Consumer Financial Protection Bureau's debt log, credit-card key terms, and debt-collection information provide educational references for recordkeeping and general questions. They do not replace a current contract, account statement, local law, or qualified advice. A decision should have a review trigger, such as receipt of a new statement or a change in income, rather than being treated as permanent. The goal is a transparent comparison another learner can reproduce—not a universal repayment prescription.",
      "Before sharing the comparison, check that the combined ending balance reconciles with the opening total and the total payment under the stated no-interest assumption. Check that the selected allocation changes only the intended account and that every minimum is still represented. Then separate three conclusions: what the arithmetic shows, what account evidence is missing, and what the household would need to decide. If any of the rates, payment dates, or essential costs changes, recalculate and date the new version. This review trigger prevents an old classroom scenario from being mistaken for current account guidance.",
      "A second reviewer can reproduce the totals without seeing any personal account records. Ask them to verify the opening sum of $4,200, the $250 total payment, and the $3,950 modeled ending sum under the no-interest assumption. Then ask which statement or agreement detail would be needed to estimate a real cost over time. If the reviewer cannot trace the assumptions, revise the note rather than treating the answer as self-evident. This final check tests the calculation and its boundaries; it does not choose a repayment method for a real household or establish that a provider will apply a payment exactly as the simplified case assumes.",
    ],
    exercise: "Write a short comparison of Allocation 1 and Allocation 2. Include the same payment total, assumptions, missing rate evidence, the shock result, and a review trigger.",
    references: [references.debtLog, references.creditTerms, references.debtCollection],
  },
];

const questions: Omit<LessonQuestion, "id">[] = [
  {
    type: "multiple-choice",
    prompt: "What is the fictional household's extra payment after minimums?",
    options: ["$30", "$120", "$130", "$250"],
    answer: "$120",
    explanation: "The $250 total capacity minus $130 in stated minimums leaves $120.",
  },
  {
    type: "number",
    prompt: "What is the total of the three stated minimum payments?",
    answer: 130,
    explanation: "$30 + $40 + $60 = $130.",
  },
  {
    type: "number",
    prompt: "In Allocation 1, Account A starts at $600 and receives $150 with no interest or fees. What is its modeled ending balance?",
    answer: 450,
    explanation: "$600 minus $150 equals $450 under the stated simplified assumption.",
  },
  {
    type: "number",
    prompt: "What is the combined modeled balance after either allocation pays $250 with no interest or fees?",
    answer: 3950,
    explanation: "$4,200 − $250 = $3,950 in this one-period model.",
  },
  {
    type: "multiple-choice",
    prompt: "Why does the one-month example not identify the lower long-run borrowing cost?",
    options: [
      "The total payment is different in each case",
      "The account rates and other relevant terms were not supplied",
      "Minimum payments cannot be recorded",
      "A balance never changes after payment",
    ],
    answer: "The account rates and other relevant terms were not supplied",
    explanation: "Interest rates, fees, payment timing, and other terms are needed to estimate borrowing cost.",
  },
  {
    type: "multiple-choice",
    prompt: "What should be checked for a balance-transfer offer?",
    options: [
      "Only the advertised introductory rate",
      "Fee, promotional end date, rate after the offer, and payment terms",
      "Whether the transfer erases the original obligation",
      "Only the new card's color and design",
    ],
    answer: "Fee, promotional end date, rate after the offer, and payment terms",
    explanation: "A transfer can involve fees and limited promotional terms; moving a balance does not eliminate it.",
  },
  {
    type: "number",
    prompt: "If capacity falls to $170 and stated minimums total $130, how much remains for an extra payment?",
    answer: 40,
    explanation: "$170 − $130 = $40, assuming the supplied minimums and capacity are accurate.",
  },
  {
    type: "number",
    prompt: "If capacity is $100 and stated minimums total $130, what is the modeled shortfall?",
    answer: 30,
    explanation: "$130 − $100 = $30 shortfall against the supplied minimums.",
  },
  {
    type: "true-false",
    prompt: "A worksheet proves that a provider will approve a changed payment arrangement.",
    answer: false,
    explanation: "A worksheet documents a scenario; any account change must be confirmed with the authorized provider.",
  },
  {
    type: "short-answer",
    prompt: "Name one item of evidence needed to compare long-run borrowing cost.",
    answer: "APR",
    explanation: "Valid examples include APR by balance type, fees, payment allocation, promotional period, or current agreement terms.",
  },
];

export const authoredHouseholdDebtWorkedApplicationLesson = {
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
