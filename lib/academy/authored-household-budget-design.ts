import type { LessonPage, LessonQuestion } from "./lessons.ts";

const references = {
  cfpbToolkit: {
    id: "cfpb-your-money-your-goals-toolkit",
    title: "Your Money, Your Goals toolkit",
    publisher: "Consumer Financial Protection Bureau",
    url: "https://www.consumerfinance.gov/consumer-tools/educator-tools/your-money-your-goals/toolkit/",
    accessedAt: "2026-12-10",
  },
  cfpbSpendingTracker: {
    id: "cfpb-spending-tracker",
    title: "Spending tracker",
    publisher: "Consumer Financial Protection Bureau",
    url: "https://files.consumerfinance.gov/f/documents/cfpb_your-money-your-goals_spending_tracker_2018-11_ADA.pdf",
    accessedAt: "2026-12-10",
  },
  cfpbCashFlowBudget: {
    id: "cfpb-creating-cash-flow-budget",
    title: "Creating a cash flow budget",
    publisher: "Consumer Financial Protection Bureau",
    url: "https://files.consumerfinance.gov/f/documents/cfpb_your-money-your-goals_cash_flow_budget_tool_2018-11_ADA.pdf",
    accessedAt: "2026-12-10",
  },
  fdicMoneySmart: {
    id: "fdic-money-smart",
    title: "Money Smart",
    publisher: "Federal Deposit Insurance Corporation",
    url: "https://www.fdic.gov/consumer-resource-center/money-smart",
    accessedAt: "2026-12-10",
  },
};

const lessonId = "household-budget-design-chapter-1-lesson-1";

const pages: LessonPage[] = [
  {
    id: "",
    title: "A household budget is a decision plan, not a judgment",
    editorialStatus: "research_completed",
    learningObjectives: [
      "Define a household budget and distinguish it from a record of past transactions.",
      "Identify the income, bills, flexible spending, periodic costs, and goals a usable plan may contain.",
      "State the assumptions and limits behind a budget estimate without treating it as a universal rule.",
    ],
    paragraphs: [
      "A household budget is a time-bound plan for comparing expected available income with expected uses of money. It can help a household decide which bills are due, how much to reserve for costs that do not arrive every month, and whether a stated goal is feasible under the information currently available. A budget is not a score of a person’s character and it does not make income predictable. It is a working decision document that should be revised when evidence changes.",
      "Keep a plan distinct from a transaction record. A bank statement, receipt, cash notebook, or spending-tracker entry describes what has already happened; a budget describes what the household expects and intends to do next. Comparing the two can reveal a timing gap, an underestimated cost, or a change in income. The CFPB’s Your Money, Your Goals toolkit includes tools for tracking income and bills, making spending decisions, and creating a cash-flow budget. Those tools support a planning process; they do not prescribe one allocation that fits every household.",
      "A practical plan may list take-home income, essential bills, flexible costs, debt payments, savings or other goals, and occasional expenses such as school supplies, annual fees, or repairs. The categories are working labels, not moral labels: food can be necessary while its amount remains adjustable; a fixed bill can still be renegotiated; and a cost described as optional may matter to a household’s wellbeing. Record the purpose and due date as well as the amount when those details affect a decision.",
      "The first question is what period the plan covers. A monthly budget is convenient for monthly bills, but it can hide weekly pay cycles or a bill due before the next paycheck. A cash-flow calendar adds dates and opening balances. Neither view replaces the other: a period total tests whether expected income covers expected outflows, while the calendar tests whether money is available on the dates payments are due. Household members may also keep separate, shared, or mixed accounts; the plan should represent the arrangement they actually use.",
      "The examples in this lesson use dollars only to make arithmetic visible. They are illustrative, not recommendations, eligibility rules, or forecasts. Income tax, public benefits, payroll deductions, consumer protections, banking access, and common payment schedules vary by country and by individual circumstances. Use local official guidance for those details. If information is incomplete, label estimates as estimates and show what would change the conclusion rather than filling gaps with invented precision.",
    ],
    definitions: [
      { term: "Household budget", explanation: "A dated plan that compares expected available income with planned bills, spending, reserves, and goals for a stated period." },
      { term: "Transaction record", explanation: "Evidence of a past payment or deposit, such as a receipt or account entry; it is not itself a forecast of future cash." },
      { term: "Cash flow", explanation: "The timing and amount of money entering and leaving a household over time." },
    ],
    tables: [{
      title: "Separate the planning questions",
      headers: ["View", "Question answered", "Typical evidence"],
      rows: [
        ["Period budget", "Do expected inflows cover expected uses over the chosen period?", "Pay records, bills, estimates, planned reserves"],
        ["Cash-flow calendar", "Will money be available on each due date?", "Payment dates, deposit dates, opening balance"],
        ["Transaction record", "What actually came in or went out?", "Receipts, statements, cash log, payment confirmations"],
      ],
    }],
    exercise: "Choose a fictional household. Write the budget period, list four categories it should consider, and name one record that could verify each expected amount. Mark estimates separately from observed facts.",
    references: [references.cfpbToolkit, references.cfpbCashFlowBudget, references.fdicMoneySmart],
  },
  {
    id: "",
    title: "Build the plan from usable income and real obligations",
    editorialStatus: "research_completed",
    learningObjectives: [
      "Distinguish take-home income from gross pay and explain why the distinction matters for cash planning.",
      "Classify regular, variable, and periodic costs while recording uncertainty.",
      "Use records and a spending tracker to improve estimates without assuming every household has the same documents.",
    ],
    paragraphs: [
      "Start with the amount and timing of money that can actually be used for household spending. For an employee, gross pay is the amount before deductions; take-home pay is the amount received after deductions such as taxes or benefit contributions. If a budget uses gross pay while bills must be paid from take-home pay, it overstates available cash. Self-employment, benefits, remittances, shared income, and cash earnings require different evidence and timing. Use the records available to the household and state what they do not show.",
      "For variable income, separate a reliable base from uncertain amounts. A recent deposit history may help estimate a range, but a short history is not proof that the next month will match it. A conservative scenario can test whether fixed bills are still payable if variable income is lower. Do not silently convert a best month into guaranteed monthly income. If the household wants a single planning value, record the method and review it against actual deposits.",
      "Classify costs by how and when they occur. Regular bills recur on a known schedule; flexible costs vary with use or choice; periodic costs arrive less often, such as annual insurance, seasonal school expenses, or maintenance. These labels help estimate timing, but they are not fixed economic definitions. A cost can be both necessary and variable. For each item, note amount, due date, payment method, and whether the value is observed, quoted, or estimated.",
      "A spending tracker can make estimates more evidence-based. Record the date, amount, and a useful description, then group transactions only as specifically as needed for a decision. A cash purchase may need a written entry; a digital statement may omit context such as which household member or purpose a charge relates to. Do not collect account credentials, full card numbers, or unnecessary personal details in a shared worksheet. The CFPB provides a Spending tracker as one optional tool; a household can use an accessible local equivalent.",
      "Convert a known periodic cost into a planning amount only with the underlying period stated. If an annual fee is $1,440, dividing by 12 gives $120 per month as an average reserve target. That does not change the fee’s due date and does not mean $120 is already saved. The household must decide where the reserve is kept, whether funds are available, and how to adjust if the actual bill changes. If the due date is near and no reserve exists, the monthly average alone does not solve the immediate cash need.",
    ],
    definitions: [
      { term: "Gross income", explanation: "Income before deductions that reduce the amount received; its meaning depends on the pay or income arrangement." },
      { term: "Take-home income", explanation: "Money received after relevant deductions and available for the household’s cash plan." },
      { term: "Periodic cost", explanation: "A cost that occurs less often than the budget period; its amount and due date should be estimated separately." },
    ],
    formulas: [{
      expression: "Monthly planning amount for a regular annual cost = estimated annual cost ÷ 12",
      explanation: "This spreads an annual estimate across twelve monthly planning periods; it does not prove that the reserve has been saved or that the due date is monthly.",
      variables: [
        { symbol: "annual cost", meaning: "The expected total for a named twelve-month period, based on a bill, quote, or clearly labeled estimate." },
        { symbol: "12", meaning: "The number of months used for this illustrative average; another budget period requires a different conversion." },
      ],
      workedCalculation: "An illustrative $1,440 annual fee averages $120 per month for planning. Verify the actual amount and due date before relying on the estimate.",
    }],
    tables: [{
      title: "Classify without hiding uncertainty",
      headers: ["Item", "Useful label", "Record to check"],
      rows: [
        ["Net paycheck", "Regular inflow", "Recent pay statement or deposit record"],
        ["Seasonal self-employment deposit", "Variable inflow", "Deposit history and next expected payment date"],
        ["Monthly electricity bill", "Regular but amount may vary", "Recent bills and due date"],
        ["Annual school or insurance cost", "Periodic cost", "Prior bill, current quote, or official fee notice"],
      ],
    }],
    exercise: "For a fictional household, classify one regular inflow, one variable inflow, one recurring bill, and one periodic cost. For each, record the source, timing, and uncertainty.",
    references: [references.cfpbToolkit, references.cfpbSpendingTracker],
  },
  {
    id: "",
    title: "Worked example: a monthly surplus can still hide a timing gap",
    editorialStatus: "research_completed",
    learningObjectives: [
      "Calculate a period balance from stated inflows and outflows.",
      "Reconcile a monthly budget with a dated cash-flow sequence.",
      "Explain why a positive period balance is not a guarantee that every payment will clear on time.",
    ],
    paragraphs: [
      "Consider a fictional household with $2,500 in expected take-home pay during a month and $160 of variable income that has already been received. The month’s listed inflows are therefore $2,660. The household estimates total planned outflows at $2,620, including regular bills, flexible spending, and a $120 monthly reserve for an annual cost. The period arithmetic is $2,660 − $2,620 = $40 remaining. This is a narrow estimated margin, not proof that the household has a $40 safety cushion.",
      "Now add dates. Assume the opening available balance is $1,100. Rent of $900 is due on day 1, leaving $200. A paycheck of $1,250 arrives on day 5, bringing the balance to $1,450. Utilities and $300 of groceries cost $460 on day 7, leaving $990. The variable $160 deposit arrives on day 12, bringing the balance to $1,150; the second $1,250 paycheck arrives on day 15, bringing it to $2,400. The remaining planned costs total $1,260 and are due on day 18, leaving $1,140. The ending balance is $40 higher than the opening balance, consistent with the monthly totals.",
      "The timing sequence matters. If the day-5 paycheck were delayed, the household could face a short-term shortfall after rent even though the full-month budget shows a positive balance. A payment date, deposit date, or opening balance different from the assumptions changes the result. A cash-flow budget therefore records opening money, dated inflows, and dated outflows in order; it should not treat an expected deposit as received before it arrives.",
      "This calculation also separates an observed fact from a plan. The $160 variable income is described as received in this example. The other paycheck amounts and due dates are assumptions for the exercise. In a real budget, pay stubs, bills, and account records would help confirm the amounts and dates, subject to privacy and access. If an amount is unknown, show a lower-income or delayed-payment scenario instead of treating the estimate as certain.",
      "The example does not recommend using a particular balance, reserve amount, or payment strategy. It shows a method: total the period, then test the sequence. A household may choose a different budget period, pay cycle, category structure, or tracking method. If obligations exceed expected available income or dates do not align, the calculation identifies a question for planning; it does not establish which bill should be skipped or what financial product should be used.",
    ],
    formulas: [{
      expression: "Period balance = opening balance + dated inflows − dated outflows",
      explanation: "Apply entries in date order to check short-term cash availability; a period-end total alone can conceal a temporary negative balance.",
      variables: [
        { symbol: "opening balance", meaning: "Money actually available at the start of the chosen planning period." },
        { symbol: "dated inflows", meaning: "Deposits or other receipts entered on the date they are expected or confirmed, with that status noted." },
        { symbol: "dated outflows", meaning: "Payments recorded on their expected due or transaction dates." },
      ],
      workedCalculation: "The example ends at $1,140 from a $1,100 opening balance: $1,100 + $2,660 inflows − $2,620 outflows = $1,140.",
    }],
    examples: [{
      title: "Illustrative monthly plan and cash-flow check",
      illustrative: true,
      steps: [
        "List take-home pay of $2,500 and received variable income of $160: total inflows are $2,660.",
        "Add planned outflows of $2,620, including the $120 monthly average for an annual cost.",
        "Calculate the period balance: $2,660 − $2,620 = $40.",
        "Apply the dated entries to the $1,100 opening balance; the final balance is $1,140.",
        "Change a deposit date or amount and recalculate before calling the plan workable.",
      ],
      conclusion: "The period total and the dated cash sequence agree under the stated assumptions; neither guarantees future income or payment timing.",
    }],
    exercise: "Change the day-5 paycheck in the example to $1,000 and recalculate the balance after each dated event. Identify whether the period-end total or an earlier date first reveals a problem.",
    references: [references.cfpbCashFlowBudget, references.cfpbToolkit],
  },
  {
    id: "",
    title: "Review trade-offs, uncertainty, and common budgeting errors",
    editorialStatus: "research_completed",
    learningObjectives: [
      "Identify common errors caused by mixing estimates, averages, and confirmed transactions.",
      "Use a lower-income or higher-cost scenario to test a plan without presenting it as a forecast.",
      "Protect household privacy while keeping enough evidence to review the plan.",
    ],
    paragraphs: [
      "A common error is to count the same money twice—for example, listing a paycheck as income and also treating a credit-card limit as cash available. Borrowing creates a repayment obligation; it is not earned income. Another error is to subtract a periodic cost as a monthly bill and again as a separate annual bill. Label each amount and period so the same obligation appears once in the period total, while its reserve and due date remain visible in the cash-flow plan.",
      "Averages are useful summaries but can hide variation. Dividing an annual cost by twelve helps compare it with monthly income, but the actual payment may be due in one month. Averaging variable earnings can help construct a scenario, but the amount may not arrive when expected. Keep a baseline, a lower-income or delayed-payment case, and the evidence behind each. A scenario answers “what if these assumptions occur?”; it is not a prediction that they will occur.",
      "Budget categories also reflect choices and local context. Rules such as fixed percentage allocations are not universal requirements and may not fit irregular income, high housing costs, caregiving, debt, or local prices. Avoid calling necessary costs wasteful or assuming a household can reduce a bill without a practical alternative. The purpose is to make trade-offs explicit, identify constraints, and decide what information or support is needed.",
      "Privacy and access matter. Not every household has online banking, stable records, a private device, or accounts in one person’s name. A paper log, cash envelope record, or verbal review can be workable if the household chooses it. Do not request passwords, full card details, account numbers, immigration data, or sensitive identifiers for a classroom exercise. If shared records are used, agree who can see them and remove details that are not necessary for the decision.",
      "When the figures do not balance, first verify the arithmetic and period. Then identify which inputs are confirmed, estimated, or missing. A practical next step may be to update a bill amount, move a planning period to match income dates, discuss a due date with a provider, or consult a qualified local service. This lesson does not prescribe which obligation to delay, recommend borrowing, or determine eligibility for benefits. Local rules and consequences differ; use official local information before making a consequential decision.",
    ],
    definitions: [
      { term: "Scenario", explanation: "A conditional calculation showing what a plan would look like if stated assumptions held; it is not a forecast." },
      { term: "Reserve", explanation: "Money intentionally set aside for a named future use; a budget entry alone does not establish that funds are available." },
      { term: "Available balance", explanation: "Money that can actually be used at a given time, subject to pending transactions, holds, account access, and provider rules." },
    ],
    tables: [{
      title: "Common error and a safer check",
      headers: ["Risk of error", "Why it misleads", "Review step"],
      rows: [
        ["Counting a credit limit as income", "It adds borrowed funds without showing repayment", "List borrowing separately with its terms and payment obligation"],
        ["Using a monthly average as a due-date amount", "The bill may arrive in one larger payment", "Record the actual due date and test the balance before it"],
        ["Treating uncertain income as guaranteed", "A shortfall can appear before the deposit arrives", "Label the estimate and test a lower or delayed case"],
        ["Saving more account data than needed", "It increases privacy and security exposure", "Use minimal, masked, or fictional records in exercises"],
      ],
    }],
    examples: [{
      title: "Illustrative review of an annual-cost reserve",
      illustrative: true,
      steps: [
        "A household records an estimated $1,440 annual fee and a $120 monthly planning amount.",
        "The annual bill is due in one payment, so the monthly average does not establish that $1,440 is currently available.",
        "Check the actual due date, amount, and saved balance before describing the reserve as funded.",
      ],
      conclusion: "A planning allowance and money already set aside are different facts.",
    }],
    exercise: "Review the worked example and write two assumptions that could fail. For each, state the evidence you would check and one calculation you would update.",
    references: [references.cfpbToolkit, references.cfpbCashFlowBudget, references.fdicMoneySmart],
  },
  {
    id: "",
    title: "Apply the method: build, check, and explain a budget",
    editorialStatus: "research_completed",
    learningObjectives: [
      "Prepare a small budget and dated cash-flow check using fictional figures.",
      "Explain a result with its evidence, assumptions, and limitations.",
      "Answer knowledge questions and identify what would change the conclusion.",
    ],
    paragraphs: [
      "Use the following method for a fictional household or a scenario supplied by an instructor. First choose a planning period and opening available balance. Next list expected take-home inflows with dates and confidence levels. Add bills, flexible expenses, debt payments, and periodic-cost reserves, showing both amount and due date. Reconcile category totals, then apply dated entries in order. If a value is uncertain, make a clearly labeled alternative scenario rather than silently selecting the most favorable amount.",
      "Interpret the result in two parts. The period balance indicates whether planned inflows cover the listed outflows under the assumptions. The lowest dated balance indicates when the plan has the least room for variation. Neither figure tells the household what it must value or guarantees that a future deposit clears. A plan may need a change, additional information, or help from a trusted local financial counselor. Do not treat a negative balance as a moral failure.",
      "Use records proportionately. A pay statement can support a take-home estimate; recent bills can support amounts and due dates; a spending tracker can help identify patterns that a person wants to review. A receipt may establish one purchase but not a recurring monthly amount. When sources conflict, record the discrepancy and seek the current authoritative bill or account record. Keep the exercise fictional and minimize any personal details.",
      "The CFPB toolkit provides separate resources for tracking income and bills, spending, and cash flow, while the FDIC Money Smart program offers financial education resources. Their materials are educational aids, not a substitute for local legal, tax, benefits, or individualized financial advice. This course uses them as source material for planning concepts; it does not claim that a US worksheet automatically applies to every country or household.",
      "Before presenting a conclusion, write one sentence each for the observed facts, assumptions, calculation, and limitation. Example: “The fictional bills total $2,620 and listed inflows total $2,660, leaving $40 for the month; this assumes both paychecks arrive on the stated dates, and a delay could create a short-term gap.” This form separates arithmetic from certainty and tells a reader exactly what new evidence could change the analysis.",
    ],
    definitions: [
      { term: "Observed fact", explanation: "A value supported by an identified record or direct observation, with its date and scope made clear." },
      { term: "Assumption", explanation: "A value or condition used in a calculation that has not been confirmed for the scenario." },
      { term: "Limitation", explanation: "A known boundary on what the available evidence or method can support." },
    ],
    tables: [{
      title: "A reviewable budget note",
      headers: ["Part", "What to write", "Example"],
      rows: [
        ["Fact", "What a record confirms", "The exercise lists $2,500 take-home pay and $160 received variable income"],
        ["Assumption", "What is expected but not confirmed", "Both scheduled paychecks arrive on the stated dates"],
        ["Calculation", "The method and result", "$2,660 inflows − $2,620 planned outflows = $40"],
        ["Limitation", "What could change the result", "A delayed deposit or higher bill changes the dated balance"],
      ],
    }],
    exercise: "Create a fictional one-month budget with at least three inflows, five outflows, and one periodic cost. Calculate the period balance, identify the lowest dated balance, and write the facts, assumptions, and limitation. Do not use real account credentials or personal identifiers.",
    references: [references.cfpbToolkit, references.cfpbSpendingTracker, references.cfpbCashFlowBudget, references.fdicMoneySmart],
  },
];

const questions: Omit<LessonQuestion, "id">[] = [
  {
    type: "multiple-choice",
    prompt: "What best describes a household budget?",
    options: [
      "A dated plan comparing expected available income with planned uses of money",
      "A complete record of every past transaction",
      "A guarantee that income and bills will not change",
      "A universal percentage rule for every household",
    ],
    answer: "A dated plan comparing expected available income with planned uses of money",
    explanation: "A budget is a forward-looking working plan. Records show past activity, and the plan must be revised when evidence changes.",
  },
  {
    type: "multiple-choice",
    prompt: "Why should a cash budget generally use take-home pay rather than gross pay?",
    options: [
      "Take-home pay is closer to the amount received and available for household cash planning",
      "Gross pay is always a household debt",
      "Take-home pay guarantees the next deposit date",
      "Gross pay includes only flexible spending",
    ],
    answer: "Take-home pay is closer to the amount received and available for household cash planning",
    explanation: "Deductions reduce gross pay before it is received. The household should still confirm its own income and deposit timing.",
  },
  {
    type: "number",
    prompt: "In the worked example, listed monthly inflows are $2,660 and planned outflows are $2,620. What is the period balance?",
    answer: 40,
    explanation: "$2,660 − $2,620 = $40 remaining under the stated assumptions; it is not a guaranteed safety cushion.",
  },
  {
    type: "multiple-choice",
    prompt: "A $1,440 annual cost is divided by 12 for monthly planning. What does the resulting $120 mean?",
    options: [
      "An average monthly planning amount, not proof that $120 has been saved",
      "A bill that is necessarily due every month",
      "A guaranteed reduction in the annual cost",
      "A confirmed account balance",
    ],
    answer: "An average monthly planning amount, not proof that $120 has been saved",
    explanation: "The division spreads the estimate over twelve planning periods. The actual due date, bill, and available reserve must be checked separately.",
  },
  {
    type: "true-false",
    prompt: "A positive monthly budget balance proves that every bill can be paid on its due date.",
    answer: false,
    explanation: "The monthly total can be positive while a bill is due before income arrives. Dated cash-flow analysis checks that timing risk.",
  },
  {
    type: "multiple-choice",
    prompt: "Which entry should not be treated as earned household income?",
    options: [
      "A credit-card limit",
      "A confirmed take-home paycheck",
      "A received benefit payment",
      "A confirmed cash deposit",
    ],
    answer: "A credit-card limit",
    explanation: "A credit limit is borrowing capacity, not income; any borrowing creates an obligation with terms that should be considered separately.",
  },
  {
    type: "multiple-choice",
    prompt: "A household has variable income and a bill due before its next expected deposit. What is a sound planning step?",
    options: [
      "Label income uncertainty and test a lower or delayed-deposit scenario",
      "Assume the best historical month will repeat",
      "Count the credit limit as a deposit",
      "Ignore the bill date because the month-end total is positive",
    ],
    answer: "Label income uncertainty and test a lower or delayed-deposit scenario",
    explanation: "A scenario makes assumptions explicit and reveals how the dated balance changes without presenting the scenario as a forecast.",
  },
  {
    type: "short-answer",
    prompt: "Name one record that can support an expected bill amount and one detail it may not establish.",
    answer: "A recent bill can support the amount; it may not establish that the next bill will be identical.",
    explanation: "A record has a defined date and scope. Estimates should be updated if the price, use, or due date changes.",
  },
  {
    type: "multiple-choice",
    prompt: "Which statement correctly distinguishes an observed fact from an assumption?",
    options: [
      "A fact is supported by identified evidence; an assumption is used but not yet confirmed",
      "A fact is always a forecast; an assumption is always a receipt",
      "They are interchangeable whenever the arithmetic is correct",
      "An assumption needs no label if it is plausible",
    ],
    answer: "A fact is supported by identified evidence; an assumption is used but not yet confirmed",
    explanation: "Labeling the evidence status lets another reader assess uncertainty and see what new information could change the conclusion.",
  },
  {
    type: "true-false",
    prompt: "Every household should use the same fixed percentage allocation for housing, savings, and other expenses.",
    answer: false,
    explanation: "Household income, costs, responsibilities, location, and goals differ. Percentage rules are not universal requirements or substitutes for a dated plan.",
  },
];

export const authoredHouseholdBudgetDesignLesson = {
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
