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
  cfpbBillCalendar: {
    id: "cfpb-bill-calendar",
    title: "Bill calendar",
    publisher: "Consumer Financial Protection Bureau",
    url: "https://files.consumerfinance.gov/f/documents/cfpb_your-money-your-goals_bill_calendar_tool_2018-11_ADA.pdf",
    accessedAt: "2026-12-10",
  },
  cfpbIncomeBenefitsTracker: {
    id: "cfpb-income-benefits-tracker",
    title: "Income and benefits tracker",
    publisher: "Consumer Financial Protection Bureau",
    url: "https://files.consumerfinance.gov/f/documents/cfpb_your-money-your-goals_income_benefits_tool_2018-11_ADA.pdf",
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

const principlesLessonId = "household-budget-design-chapter-1-lesson-2";

const principlesPages: LessonPage[] = [
  {
    id: "",
    title: "A budget is a constrained decision model",
    editorialStatus: "research_completed",
    learningObjectives: [
      "Explain how a household budget translates limited resources into dated choices.",
      "Distinguish a planning framework from a universal spending rule.",
      "Identify the assumptions and trade-offs that shape an allocation.",
    ],
    paragraphs: [
      "A budget is a model of choices made under constraints. The household has resources that are limited in amount, timing, and certainty, while bills, needs, goals, and preferences compete for them. The budget makes those choices visible so people can discuss priorities before money is committed. It does not create income, remove uncertainty, or determine what a household should value. A sound plan records what is known, labels estimates, and shows which decisions depend on incomplete information.",
      "The first principle is to define the decision period and the resources available within it. For a cash plan, this usually means expected take-home money and an opening balance, not a credit limit or an unconfirmed promise. A longer-term plan may also include expected annual costs, but it should show when those amounts are due. The Consumer Financial Protection Bureau (CFPB) Your Money, Your Goals toolkit organizes separate tools for tracking income and bills, making spending decisions, and creating a cash-flow budget. That separation is useful: a total can balance on paper while the dates still fail.",
      "The second principle is to distinguish a target from evidence. A target states what the household intends to set aside or spend; a receipt, current bill, pay record, or account balance helps establish what happened or is expected. Neither proves that the next period will be identical. A budget should therefore preserve the source, date, and confidence of important figures. If the current utility bill is $140 but usage changes seasonally, the amount is evidence for one period and only an estimate for another.",
      "The third principle is to make trade-offs explicit. Assigning an additional $50 to one purpose means that the same $50 is unavailable for another purpose unless income or resources change. This is opportunity cost: the value of the next-best alternative forgone. The concept does not mean every choice can be reduced to money or that a household must minimize all spending. It helps explain why a plan needs priorities and why one person's preferred category may compete with another member's needs or shared obligations.",
      "Finally, judge a budget by whether its assumptions and arithmetic can be reviewed, not by whether it resembles a popular template. Different households face different housing markets, family responsibilities, health expenses, benefit rules, currencies, and income schedules. The CFPB toolkit is a set of educational aids, not a fixed allocation formula, and its United States materials may not match local institutions elsewhere. Use local official sources for jurisdiction-specific rules. A useful budget remains provisional: it is a decision aid to revise when circumstances or evidence change.",
    ],
    definitions: [
      { term: "Constraint", explanation: "A limit on the amount, timing, certainty, or permitted use of resources available for a decision." },
      { term: "Opportunity cost", explanation: "The next-best alternative given up when limited resources are assigned to a choice." },
      { term: "Allocation", explanation: "A documented decision to assign available resources to a category, bill, reserve, or goal." },
    ],
    tables: [{
      title: "A reviewable planning model",
      headers: ["Question", "Record in the budget", "Why it matters"],
      rows: [
        ["What period is planned?", "Dates and opening balance", "A monthly total can conceal a short-term cash gap."],
        ["What resources are available?", "Amount, source, date, and confidence", "Expected, uncertain, and borrowed money are not interchangeable."],
        ["What competes for the resources?", "Bills, flexible costs, reserves, and goals", "Trade-offs become visible before money is committed."],
      ],
    }],
    exercise: "Choose a fictional planning period. List three resource constraints and three competing uses of money. For each figure, state whether it is observed, confirmed, or estimated.",
    references: [references.cfpbToolkit, references.cfpbCashFlowBudget],
  },
  {
    id: "",
    title: "Priorities are decisions, not universal labels",
    editorialStatus: "research_completed",
    learningObjectives: [
      "Separate due obligations from adjustable spending without judging people.",
      "Compare budget choices by consequence, timing, and household priorities.",
      "Describe how shared decisions and uncertain costs affect allocations.",
    ],
    paragraphs: [
      "A budget needs a way to compare uses of money, but category labels should help analysis rather than rank people. Obligations are commitments with consequences or due dates, such as rent, utilities, a minimum debt payment, or a required fee. Flexible costs can often change in amount or timing, though flexibility does not make them unimportant. Food, transport, caregiving, medicine, and communication can all involve both necessary and adjustable elements. A label such as “want” is not a complete explanation of a cost's role in a real household.",
      "A practical priority review asks four questions: What happens if this payment is late or reduced? When is the decision due? Is the amount supported by a current record? What alternatives are realistically available? These questions are more informative than applying the same fixed ranking to every household. For example, reliable transportation may be essential for one worker to reach a job, while another household can use a lower-cost option. The budget should record the reason and evidence without claiming that the answer is universal.",
      "The CFPB toolkit lists a bill calendar, a spending tracker, and a prioritizing-bills resource alongside tools for getting through the month. These tools suggest a useful analysis sequence: first identify amounts and dates, then distinguish commitments from choices, then examine what can be adjusted. A tracker can reveal patterns, but a pattern is not automatically waste. Before proposing a cut, ask whether the spending supports health, safety, work, caregiving, or a stated goal, and whether a less costly substitute is actually accessible.",
      "Shared household budgets introduce questions of voice, consent, and control. A person who contributes income may not be the only person affected by a decision, and a person who does unpaid care work still has needs that belong in the plan. Discuss who pays which bill, who can access money, and what information can safely be shared. Avoid copying account credentials or sensitive personal data into a lesson worksheet. If coercion, abuse, or immediate safety concerns are involved, a budget exercise is not a substitute for private, qualified support.",
      "Priorities can change when facts change. A household may protect rent and medication in one period, then revisit savings or discretionary targets after a work schedule changes. The point is not to declare some categories permanently virtuous and others irresponsible. It is to make consequences and trade-offs understandable, particularly when the available amount is insufficient for every planned use. Where local law, benefits, debt collection, or creditor remedies affect consequences, consult current local authorities or qualified advisers rather than assuming a United States example applies.",
    ],
    definitions: [
      { term: "Obligation", explanation: "A payment or responsibility with a commitment, consequence, or due date that should be understood before allocating flexible funds." },
      { term: "Flexible cost", explanation: "A cost whose amount, timing, or provider may be adjustable; its importance still depends on the household's circumstances." },
      { term: "Priority review", explanation: "A comparison of consequences, timing, evidence, and realistic alternatives before assigning limited funds." },
    ],
    examples: [{
      title: "Compare two fictional cost changes",
      illustrative: true,
      steps: [
        "A household considers reducing a monthly transport cost by $40.",
        "It checks the current bill, the due date, and whether the lower-cost option is available on the work route.",
        "It identifies the possible effects on work attendance, safety, and other household responsibilities.",
        "It compares those effects with the alternative use for the $40 instead of calling the cost wasteful by default.",
      ],
      conclusion: "The budget records the trade-off and evidence; the household decides which outcome matters most.",
    }],
    exercise: "For a fictional household with three competing bills and one savings goal, write a priority review using consequence, due date, evidence, and available alternatives. Do not rank the people in the scenario.",
    references: [references.cfpbToolkit, references.cfpbSpendingTracker],
  },
  {
    id: "",
    title: "Allocation methods are tools, not commands",
    editorialStatus: "research_completed",
    learningObjectives: [
      "Compare a category-based plan, zero-based allocation, and percentage rule as different tools.",
      "Calculate an allocation and check that every amount is accounted for.",
      "Identify when a template obscures a household's actual constraints.",
    ],
    paragraphs: [
      "An allocation method is a way to organize a decision, not a rule that proves the decision is right. A category-based plan lists expected uses and amounts, then compares them with available resources. A zero-based approach assigns every unit of planned income to a use, including reserves, so the planned remainder is zero; that zero is an accounting result, not a requirement to spend every dollar. A percentage guideline sets target shares for broad categories. Each method can help some people see trade-offs, but each depends on reliable inputs and a period that fits the household's cash flow.",
      "Consider a fictional monthly take-home amount of $3,000. The household lists $1,800 in fixed obligations, $400 in flexible essentials, $200 in minimum debt payments, $100 for a periodic-cost reserve, $200 for a chosen goal, and $300 for remaining flexible uses. The total is $3,000. This is a zero-based allocation in the narrow sense that every planned dollar has a named job. It does not prove that $400 is enough for essentials or that a $100 reserve will cover an annual bill; those amounts need evidence and later review.",
      "A percentage rule can make comparison quick, but it can also produce a misleading target. If housing alone costs 55 percent of take-home income in a local market, a template that expects a smaller share does not make a cheaper home available. If essential costs exceed a suggested percentage, the arithmetic identifies a constraint rather than a personal failure. Conversely, an apparent surplus may depend on omitting irregular costs, debt fees, or support for relatives. Percentages describe proportions; they do not establish affordability, suitability, or local market conditions.",
      "A category plan is often easier to adapt when income varies or obligations do not fit standard labels. A percentage framework may be useful for a first estimate, while a zero-based worksheet can expose an unassigned remainder. A household can combine these techniques, but it should not mix them in a way that hides double-counting. For example, a savings contribution counted as an allocation should not also be treated as money still available for discretionary spending. State whether categories are targets, caps, or observed averages.",
      "Use the method that answers the question being asked. To check whether all planned uses have been considered, list amounts and reconcile the total. To compare proportional burden, calculate category share as category amount divided by available income. To decide whether a plan is feasible, examine both totals and dates, then stress uncertain inputs. None of these methods decides a household's values or replaces financial, tax, legal, or benefits advice. The CFPB toolkit provides worksheets and decision aids; it does not prescribe one universal budget split.",
    ],
    formulas: [{
      expression: "Category share (%) = planned category amount ÷ available income × 100",
      explanation: "This ratio describes the share under stated inputs. It does not say whether the amount is appropriate or affordable.",
      variables: [
        { symbol: "planned category amount", meaning: "The amount assigned to one category for the stated period." },
        { symbol: "available income", meaning: "The take-home resources included in the plan for the same period." },
      ],
      workedCalculation: "$1,800 ÷ $3,000 × 100 = 60% for the fictional obligations category; this describes the example, not a target.",
    }],
    tables: [{
      title: "What each method can and cannot tell you",
      headers: ["Method", "Useful question", "Limitation"],
      rows: [
        ["Category plan", "What uses and amounts are planned?", "A complete-looking list can still use weak estimates."],
        ["Zero-based allocation", "Has every planned unit been assigned once?", "A zero remainder does not prove the amounts are adequate."],
        ["Percentage guideline", "What share does a category represent?", "A target percentage cannot change local prices or obligations."],
      ],
    }],
    exercise: "Use the $3,000 fictional example to calculate the obligations share. Then change take-home income to $2,700 without changing obligations and explain what the new ratio signals and what it cannot decide.",
    references: [references.cfpbToolkit, references.cfpbCashFlowBudget],
  },
  {
    id: "",
    title: "Timing and irregular costs change the plan",
    editorialStatus: "research_completed",
    learningObjectives: [
      "Distinguish a period surplus from money available on a specific date.",
      "Use a dated cash-flow sequence to identify a short-term gap.",
      "Plan for periodic costs without treating an estimate as savings already held.",
    ],
    paragraphs: [
      "A budget total answers whether listed inflows exceed listed outflows over a period. A cash-flow schedule asks when each amount arrives or is due. Both views are needed because money is not available before it arrives. A household can have a positive month-end balance and still face a shortage before payday. The CFPB's cash-flow budget and bill-calendar resources are designed to track timing as well as amounts. Write the opening balance, expected deposits, bill due dates, and planned purchases in date order, then update the sequence when a date or amount changes.",
      "In a fictional example, a household starts the month with $600, expects $2,300 in take-home deposits, and lists $2,100 in outflows. The simple period calculation is $600 + $2,300 − $2,100 = $800 at month end. But suppose $1,000 rent is due on day one and the first $1,200 paycheck arrives on day five. The day-one balance would be negative $400 before considering other costs. The positive month-end result does not solve the day-one gap, and it should not be presented as evidence that every bill can be paid on time.",
      "The schedule also makes uncertainty visible. A deposit may arrive later than expected; a utility amount can change; a benefit may have a renewal condition; or a bill date can move. Mark confirmed dates separately from estimates and test a plausible delay or lower-income case. A credit limit is not an income deposit, and a loan or overdraft may introduce fees and repayment terms. If an example uses borrowing to bridge timing, identify it as a separate financing decision and check the applicable agreement and local consumer rules.",
      "Irregular expenses need deliberate treatment because they recur without appearing every month. Examples include school costs, annual insurance, seasonal utilities, medical expenses, and repairs. A household can estimate a future cost, divide it across planning periods, and record a reserve target. Dividing a $1,200 annual estimate by 12 yields $100 per month as an average planning amount; it does not mean $100 has already been saved or that the bill is exactly $1,200. Track the actual due date, current balance of any reserve, and evidence behind the estimate.",
      "The timing review is especially important when income is seasonal, self-employed, paid weekly, or partly variable. Use a conservative scenario that is clearly labeled, not a forecast disguised as certainty. When a plan shows a gap, possible next steps depend on the household and local options: verify amounts and due dates, ask providers about available arrangements, adjust discretionary timing, or seek qualified help. The lesson does not recommend a particular product or guarantee that a provider will change terms. Its purpose is to show the shortfall early enough for an informed decision.",
    ],
    definitions: [
      { term: "Period balance", explanation: "Opening available resources plus inflows minus planned outflows over a defined period." },
      { term: "Dated cash-flow balance", explanation: "The running amount remaining after applying each expected inflow and outflow in date order." },
      { term: "Periodic-cost reserve", explanation: "An amount deliberately set aside toward a less frequent expense; an estimate is not the same as funds actually held." },
    ],
    examples: [{
      title: "Month-end surplus with an early-month gap",
      illustrative: true,
      steps: [
        "Opening balance: $600; expected deposits: $2,300; planned monthly outflows: $2,100.",
        "Month-end arithmetic: $600 + $2,300 − $2,100 = $800 under the assumptions.",
        "Rent of $1,000 is due on day one, before the first $1,200 deposit on day five.",
        "The day-one balance is $600 − $1,000 = −$400, before other day-one expenses.",
        "Record the timing gap and verify dates; do not treat the month-end surplus as cash available on day one.",
      ],
      conclusion: "A period total and a dated schedule answer different questions and should be checked together.",
    }],
    exercise: "Build a dated sequence for the fictional example. Add a $150 utility bill on day eight and a second $1,100 deposit on day twenty. Identify the lowest running balance and one assumption you would verify.",
    references: [references.cfpbToolkit, references.cfpbCashFlowBudget],
  },
  {
    id: "",
    title: "Review the plan as evidence changes",
    editorialStatus: "research_completed",
    learningObjectives: [
      "Compare planned amounts with observed results without treating variance as failure.",
      "Use a scenario to test how a change affects priorities and cash flow.",
      "Document a practical review cycle and the limits of the conclusion.",
    ],
    paragraphs: [
      "A budget is useful only if it can respond to evidence. At the end of a chosen interval, compare planned and actual amounts by category and date. A variance is the difference between the plan and the observation; it is a prompt to investigate, not a moral verdict. A higher grocery total might reflect prices, household size, a special event, or an earlier estimate that was too low. A lower amount might mean a bill arrived later rather than disappeared. Record the explanation that the available evidence supports and keep unknown causes labeled as unknown.",
      "Review the source of each material change. A current invoice can replace an older estimate; a pay statement can clarify take-home income; a spending tracker can reveal a repeated pattern worth discussing. The CFPB Your Money, Your Goals toolkit includes tools for tracking income and bills, spending, goals, and cash flow. Use those tools as structured prompts, not as proof that every situation is covered. Protect privacy: a learning exercise can use fictional figures, and real worksheets should be stored and shared carefully.",
      "Scenario analysis asks how the plan behaves if one assumption changes. For example, reduce the fictional household's expected deposits by $200 or delay one deposit by seven days, then recalculate both the period balance and the lowest dated balance. Identify which choices change, which obligations remain, and what additional information would be needed. A scenario is not a prediction and should not be chosen only because it produces a reassuring result. Testing a less favorable but plausible case helps expose how much the plan relies on uncertain income or expenses.",
      "A review cycle should be short enough to catch important changes and realistic enough to maintain. A household might check due dates weekly, review category estimates monthly, and revisit annual costs when new bills arrive. The appropriate frequency depends on how volatile the situation is. Assign a specific review date and note who participates, what records are needed, and what would trigger an earlier update, such as a change in work hours or a new recurring bill. The goal is not to monitor every purchase indefinitely; it is to support decisions at a useful level of detail.",
      "Finish by writing a bounded conclusion: what the available records show, what assumptions remain, what arithmetic was used, and what limitation could change the result. If the plan does not balance, state the gap rather than hiding it with unconfirmed income or deleting a necessary cost. Depending on the issue, consult a qualified local financial counselor, public-benefit office, consumer-protection authority, or legal adviser. This educational lesson is not individualized financial, tax, or legal advice, and its US government sources should not be treated as a statement of another country's rules.",
    ],
    tables: [{
      title: "A practical monthly review",
      headers: ["Review step", "Evidence or action", "Record"],
      rows: [
        ["Compare", "Planned amounts against current bills and records", "Amount and date of each variance"],
        ["Explain", "Check whether price, timing, usage, or income changed", "Supported reason or unresolved question"],
        ["Recalculate", "Update the period total and dated balances", "New result and assumptions"],
        ["Decide", "Choose a realistic adjustment or seek qualified help", "Decision, owner, and next review date"],
      ],
    }],
    exercise: "Create a fictional one-month budget, then test a $200 income reduction and a seven-day delay to one deposit. Report the changed period balance, the lowest dated balance, one priority trade-off, and one limitation.",
    references: [references.cfpbToolkit, references.cfpbSpendingTracker, references.cfpbCashFlowBudget, references.fdicMoneySmart],
  },
];

const principlesQuestions: Omit<LessonQuestion, "id">[] = [
  {
    type: "multiple-choice",
    prompt: "What is the main purpose of a household budget as a decision model?",
    options: [
      "Make resource limits, timing, and trade-offs visible",
      "Guarantee that income will arrive as expected",
      "Prove that every household should use the same percentages",
      "Judge whether a person's spending is morally correct",
    ],
    answer: "Make resource limits, timing, and trade-offs visible",
    explanation: "A budget organizes decisions using limited resources and stated assumptions; it does not guarantee outcomes or judge people.",
  },
  {
    type: "true-false",
    prompt: "A credit limit should be counted as take-home income in a household budget.",
    answer: false,
    explanation: "A credit limit is borrowing capacity, not income received; using it creates a separate obligation governed by terms.",
  },
  {
    type: "multiple-choice",
    prompt: "Why should a household record the source and date of an important budget figure?",
    options: [
      "To show whether it is observed, confirmed, or estimated",
      "To make the amount permanently accurate",
      "To avoid revising the budget later",
      "To prove that every estimate is guaranteed",
    ],
    answer: "To show whether it is observed, confirmed, or estimated",
    explanation: "Source and date let a reviewer assess scope and confidence and identify when new evidence may be needed.",
  },
  {
    type: "short-answer",
    prompt: "In budget decisions, what does opportunity cost mean?",
    answer: "The next-best alternative given up when resources are assigned to a choice.",
    explanation: "Because resources are limited, assigning money to one purpose can mean giving up another use; the concept helps make trade-offs explicit.",
  },
  {
    type: "multiple-choice",
    prompt: "A household has a positive month-end balance but rent is due before payday. Which tool best exposes this issue?",
    options: [
      "A dated cash-flow schedule",
      "A credit score estimate",
      "A percentage guideline alone",
      "A list of annual goals without dates",
    ],
    answer: "A dated cash-flow schedule",
    explanation: "A dated sequence shows when money enters and leaves and can reveal a short-term gap hidden by period totals.",
  },
  {
    type: "number",
    prompt: "A fictional household has $3,000 in available monthly income and $1,800 in planned obligations. What percentage share do the obligations represent?",
    answer: 60,
    explanation: "$1,800 ÷ $3,000 × 100 = 60%. This describes the example and is not a universal target.",
  },
  {
    type: "true-false",
    prompt: "A zero remainder in a zero-based budget proves that every category amount is adequate.",
    answer: false,
    explanation: "A zero remainder shows that the planned amounts have been assigned once; it does not validate their accuracy or sufficiency.",
  },
  {
    type: "multiple-choice",
    prompt: "What does dividing a $1,200 annual estimate by 12 produce?",
    options: [
      "A $100 monthly planning average, not proof that the reserve exists",
      "A bill that is necessarily due every month",
      "A guarantee that the annual cost will be $1,200",
      "An account balance of $100",
    ],
    answer: "A $100 monthly planning average, not proof that the reserve exists",
    explanation: "The division spreads an estimate across planning periods; actual savings and the due date must be tracked separately.",
  },
  {
    type: "short-answer",
    prompt: "Name one item to compare during a budget review and explain what a variance means.",
    answer: "Compare planned and actual amounts; a variance is their difference and should be investigated rather than treated as failure.",
    explanation: "A variance may reflect changed prices, timing, usage, or an earlier estimate. The evidence should guide the explanation.",
  },
  {
    type: "multiple-choice",
    prompt: "Which statement about a percentage budget guideline is most accurate?",
    options: [
      "It can describe a category share but cannot override actual obligations or local costs",
      "It guarantees that every household can afford the same housing share",
      "It proves that costs above the target are irresponsible",
      "It removes the need to check payment dates",
    ],
    answer: "It can describe a category share but cannot override actual obligations or local costs",
    explanation: "A percentage is a comparison tool, not a universal affordability rule or substitute for household-specific evidence.",
  },
];

export const authoredHouseholdBudgetPrinciplesLesson = {
  courseId: "financial-literacy-household-budget-design",
  lessonId: principlesLessonId,
  language: "en" as const,
  pages: principlesPages.map((page, index) => ({
    ...page,
    id: `${principlesLessonId}-authored-page-${index + 1}-en`,
  })) as [LessonPage, LessonPage, LessonPage, LessonPage, LessonPage],
  questions: principlesQuestions.map((question, index) => ({
    ...question,
    id: `${principlesLessonId}-authored-en-q${index + 1}`,
  })),
};

const workedApplicationLessonId = "household-budget-design-chapter-1-lesson-3";

const workedApplicationPages: LessonPage[] = [
  {
    id: "",
    title: "Define the case and collect usable inputs",
    editorialStatus: "research_completed",
    learningObjectives: [
      "Set a clear scope for a one-month household budget exercise.",
      "Separate confirmed amounts from estimates and unknowns.",
      "Choose records that support each input without collecting unnecessary personal data.",
    ],
    paragraphs: [
      "This worked application uses a fictional household so the calculations can be checked without exposing anyone's private finances. The household plans for one calendar month, begins with $180 in available cash for the exercise, and expects two confirmed take-home deposits of $1,250 each. These figures are teaching inputs, not an estimate of a typical household, a recommended income, or financial advice. The lesson treats the deposits as confirmed only for the dates stated in the case. In a real budget, a pay record may confirm the net amount while an employer's schedule or deposit history helps establish timing.",
      "Before entering numbers, define what the budget includes. This case records cash expected to be available during the month, listed household expenses, a small reserve for a periodic cost, and a chosen goal contribution. It does not include investment returns, unreceived tax refunds, a credit limit, or unconfirmed gifts. Those items have different levels of certainty and should not be silently treated as spendable income. If an actual household has shared accounts, benefits, cash work, or irregular earnings, it should document the source and uncertainty using a method appropriate to its circumstances.",
      "The CFPB's Your Money, Your Goals toolkit offers separate tools for tracking income and benefits, expenses, bills, and cash flow. That structure is useful for this case: one record may support an expected amount, while another clarifies when the money is available or due. A bank statement can show a deposit that occurred, but it does not by itself guarantee the next deposit. A recent bill can support an amount and due date, but seasonal use or a changed plan can alter the next bill. Each item needs a source and a date.",
      "For the fictional case, the input sheet lists a rent obligation, utility estimates, a phone and internet bill, food, transport, childcare, a minimum debt payment, a periodic-cost reserve, and a goal contribution. Some values are fixed for the example; others are variable estimates based on a fictional recent month. Distinguish the fact that the number is written in the exercise from the assumption that it will repeat. If a number is uncertain, preserve that uncertainty and later test a higher or lower amount. Rounding should be stated rather than hidden.",
      "A good case file also states what it cannot establish. The figures do not reveal whether the household has other obligations, whether a provider will change a due date, or whether local rules create a specific consequence for late payment. The exercise is not a forecast and does not determine the best priorities for a real family. It demonstrates a transparent method: state the period, record the available inputs, label their evidence status, calculate totals, and identify the additional information that could change the result. Keep personal account numbers, credentials, and identifiers out of classroom worksheets.",
    ],
    definitions: [
      { term: "Available opening balance", explanation: "Money treated as accessible at the start of the chosen planning period, subject to the case's stated assumptions." },
      { term: "Confirmed input", explanation: "A value supported for a defined date or event by an identified record; it is not automatically a guarantee about future periods." },
      { term: "Estimate", explanation: "A planning value that remains uncertain and should be labeled, checked, or tested in an alternative scenario." },
    ],
    tables: [{
      title: "Fictional case inputs",
      headers: ["Input", "Amount", "Evidence status in this exercise"],
      rows: [
        ["Opening available balance", "$180", "Given case value"],
        ["Two take-home deposits", "$1,250 each", "Assumed confirmed for stated dates"],
        ["Variable household costs", "Amounts listed on page 3", "Illustrative estimates"],
        ["Other obligations and goals", "Amounts listed on page 3", "Illustrative plan values"],
      ],
    }],
    exercise: "Create a fictional household budget case. Write its planning dates, opening balance, income sources, and at least five costs. Mark each item as observed, confirmed for a date, estimated, or unknown.",
    references: [references.cfpbToolkit],
  },
  {
    id: "",
    title: "Classify costs and preserve their frequency",
    editorialStatus: "research_completed",
    learningObjectives: [
      "Classify the case's costs by flexibility, frequency, and due date.",
      "Avoid treating a monthly estimate as an actual transaction or savings balance.",
      "Identify when average monthly planning and dated cash-flow analysis differ.",
    ],
    paragraphs: [
      "The case's monthly list contains rent of $900, electricity estimated at $110, water estimated at $35, phone and internet at $70, food estimated at $420, transport at $160, childcare at $250, a minimum debt payment of $90, a periodic-cost reserve of $20, and a goal contribution of $50. Classification helps interpret these values: rent and debt have stated commitments, utilities and food may vary, and the final two entries are planned allocations rather than bills already paid. The categories describe the example and should not be copied as a template for a real household.",
      "Record frequency separately from amount. A cost that arrives quarterly or annually should not disappear from a monthly plan simply because the bill is not due this month. One way to make its scale visible is to divide a reasonable annual estimate across planning periods. If a fictional annual fee is estimated at $240, then $240 divided by 12 is $20 per month as an average reserve contribution. That arithmetic does not confirm the bill, prove the money is saved, or establish that a payment date falls evenly throughout the year.",
      "The same care applies to income. A household that receives money weekly or every two weeks may choose to calculate an average monthly figure for long-range planning, but a specific month's cash flow must use actual expected pay dates and amounts. Not every calendar month contains the same number of weekly or biweekly deposits. Do not multiply a paycheck by an assumed number of periods if the result obscures when money arrives. For a dated budget, enter the deposit on the expected date and make an alternate scenario if its amount or timing is uncertain.",
      "The CFPB toolkit includes a spending tracker and a bill calendar among its financial education resources. A tracker can help compare a variable estimate with observed transactions; the calendar keeps due dates visible. For this worked case, the $420 food estimate is split into $200 planned on day ten and $220 on day twenty-four. This is a planning choice, not a claim that the household spends evenly or can control every purchase. Actual costs should be reconciled with receipts, bills, or other records at a level of detail that is useful and respectful of privacy.",
      "Classification does not settle priority. A cost can be essential and still vary; a regular payment may be contractually fixed but its terms may need review; and a goal contribution may matter greatly to the household even though its date is flexible. Avoid labeling a person's choices as wasteful based only on a category name. Instead ask what the amount covers, what evidence supports it, when it is due, and what would happen if it changed. If that answer depends on law, benefits, a creditor agreement, or a provider policy, check current local information rather than assuming this fictional US-dollar case applies.",
    ],
    definitions: [
      { term: "Cost frequency", explanation: "How often a cost occurs or is due, such as weekly, monthly, quarterly, or annually." },
      { term: "Periodic-cost allocation", explanation: "A planning contribution toward a less frequent cost; it is distinct from the current bill and from an actual reserve balance." },
      { term: "Variable estimate", explanation: "A forecast amount for a cost that may change with use, prices, timing, or other conditions." },
    ],
    examples: [{
      title: "Convert an annual estimate for planning",
      illustrative: true,
      steps: [
        "Assume a fictional annual fee estimate of $240.",
        "Divide $240 by 12 months to get an average planning contribution of $20 per month.",
        "Record the expected due date and the current amount actually held, if any.",
        "Update the estimate when a current bill or new information becomes available.",
      ],
      conclusion: "The $20 is a planning amount; it is not proof that the fee is confirmed or the reserve has been accumulated.",
    }],
    exercise: "Select one monthly and one annual fictional cost. Record the evidence, amount, frequency, due date, and what new information could change the estimate.",
    references: [references.cfpbToolkit, references.cfpbSpendingTracker],
  },
  {
    id: "",
    title: "Build and reconcile the one-month plan",
    editorialStatus: "research_completed",
    learningObjectives: [
      "Calculate total expected deposits and planned outflows from the case.",
      "Reconcile category allocations without double-counting reserves or goals.",
      "Explain what a positive period remainder does and does not establish.",
    ],
    paragraphs: [
      "The two take-home deposits in the fictional month total $2,500: $1,250 plus $1,250. The planned monthly outflows are rent $900, electricity $110, water $35, phone and internet $70, food $420, transport $160, childcare $250, minimum debt payment $90, periodic-cost reserve $20, and goal contribution $50. Add them once: $900 + $110 + $35 + $70 + $420 + $160 + $250 + $90 + $20 + $50 = $2,105. The $20 and $50 are included as intentional allocations, even though they are not current bills.",
      "The planned period remainder from income alone is $2,500 minus $2,105, or $395. Add the opening balance of $180 to calculate a simple month-end amount of $575, assuming every listed deposit arrives and every listed outflow is paid exactly as planned. This is not yet a conclusion that the budget works: the timing review on the next page identifies possible dates when the account could fall below zero. A period total is one check, not a substitute for a cash-flow schedule or evidence review.",
      "Reconciliation means comparing the arithmetic and category structure to ensure nothing was omitted, duplicated, or assigned to two incompatible purposes. If the $20 periodic-cost contribution is counted as a planned outflow, do not also count that same $20 as available discretionary money. If the $50 goal contribution is a transfer to savings, clarify whether the destination is included in the opening balance or remains outside the spending account. A transfer between accounts controlled by the same household is not necessarily consumption, but it changes where funds are available. State the boundary used in the exercise.",
      "A useful formula is period remainder equals expected take-home inflows minus planned outflows; estimated ending resources equal opening available balance plus that remainder. The first calculation in this case is $2,500 − $2,105 = $395. The second is $180 + $395 = $575. If an expense is paid from the opening balance, it still belongs in planned outflows for the period. If a deposit is only an estimate, the calculation should show that assumption and may need a lower-income scenario rather than treating the result as certain.",
      "The CFPB's cash-flow budgeting resources support listing income and bills in a structured way, but the worksheet does not validate the amounts supplied by a learner. A calculated result is only as reliable as its inputs and scope. The $395 figure is not a universal savings target, and the $575 is not a guaranteed balance. Before interpreting either number, verify current bills, confirm deposit dates, check whether periodic costs are realistic, and identify any costs intentionally excluded. A reviewer should be able to repeat the calculation from the recorded categories without guessing what the totals contain.",
    ],
    formulas: [{
      expression: "Period remainder = expected take-home inflows − planned outflows",
      explanation: "Use amounts for the same planning period and include each planned allocation once.",
      variables: [
        { symbol: "expected take-home inflows", meaning: "Money expected to become available during the period under stated assumptions." },
        { symbol: "planned outflows", meaning: "Bills, spending, reserve contributions, and goals included in the plan." },
      ],
      workedCalculation: "$2,500 − $2,105 = $395; estimated month-end amount with a $180 opening balance is $180 + $395 = $575.",
    }],
    tables: [{
      title: "Reconciled fictional monthly plan",
      headers: ["Category", "Planned amount"],
      rows: [
        ["Rent", "$900"],
        ["Electricity and water", "$145"],
        ["Phone and internet", "$70"],
        ["Food and transport", "$580"],
        ["Childcare and debt minimum", "$340"],
        ["Periodic-cost reserve and goal", "$70"],
        ["Total planned outflows", "$2,105"],
      ],
    }],
    exercise: "Recalculate the total outflows and the $395 period remainder from the table. Then reduce the second deposit by $100 and report the revised remainder and estimated ending resources.",
    references: [references.cfpbToolkit, references.cfpbCashFlowBudget],
  },
  {
    id: "",
    title: "Test the dated cash-flow sequence",
    editorialStatus: "research_completed",
    learningObjectives: [
      "Calculate a running balance in date order using the fictional case.",
      "Identify the lowest balance and distinguish it from the month-end total.",
      "Describe options as questions to investigate, not guaranteed solutions.",
    ],
    paragraphs: [
      "Now place the same case amounts on a calendar. Start with $180. Rent of $900 is due on day one, leaving a calculated balance of negative $720 before any deposit. The first $1,250 take-home deposit arrives on day five, bringing the running figure to $530. Electricity and water totaling $145 are scheduled for day eight, leaving $385. The first $200 food allocation is scheduled for day ten, leaving $185. Childcare of $250 is due on day twelve, so the sequence reaches negative $65 before the next deposit.",
      "The second $1,250 deposit arrives on day nineteen, bringing the running figure to $1,185. Transport of $160 on day twenty leaves $1,025; the remaining $220 food allocation on day twenty-four leaves $805; the $90 debt minimum on day twenty-five leaves $715; phone and internet of $70 on day twenty-eight leaves $645; and the planned $70 for a periodic-cost reserve and goal leaves $575. The calculated month-end amount matches the period total, but the sequence reveals two earlier negative balances: after rent on day one and after childcare on day twelve.",
      "A negative running figure is a signal that the plan's timing assumptions do not fit the listed opening funds and deposit dates. It is not a prediction that a bank will approve an overdraft or that a payment will be rejected in a particular way. Fees, payment processing, weekends, deposit holds, and account rules are outside this simplified example. In a real situation, verify the current account balance, transaction posting order, payment deadlines, and provider terms. Do not count unconfirmed borrowing as a solution just because the arithmetic needs another source of funds.",
      "The CFPB toolkit's bill-calendar and cash-flow budget resources are designed to help people organize due dates and expected money. In this case, a useful next step is to identify exactly which assumptions create the shortfalls: the opening balance, the rent due date, the day-five deposit, and the childcare due date. A learner might investigate whether amounts or dates can be confirmed, whether a provider offers an arrangement, or whether another household priority can safely change. These are questions, not promises; availability and consequences depend on local providers and agreements.",
      "A sensitivity check can show how large a timing buffer would be needed under the case assumptions. The day-one shortfall is $720, while the day-twelve shortfall is $65 after the first deposit and earlier listed costs. These amounts do not automatically become recommended reserve targets; they are the calculated gap at those dates in this fictional sequence. A delayed deposit would increase the exposure. Write down the scenario, the evidence needed to validate it, and the remaining uncertainty. A budget analysis should report inconvenient results honestly rather than hiding them behind a positive month-end total.",
    ],
    tables: [{
      title: "Running balance from the fictional dates",
      headers: ["Date and item", "Change", "Running balance"],
      rows: [
        ["Opening balance", "$180", "$180"],
        ["Day 1 rent", "−$900", "−$720"],
        ["Day 5 deposit", "+$1,250", "$530"],
        ["Day 8 utilities", "−$145", "$385"],
        ["Day 10 food", "−$200", "$185"],
        ["Day 12 childcare", "−$250", "−$65"],
        ["Day 19 deposit", "+$1,250", "$1,185"],
        ["Remaining listed costs", "−$610", "$575"],
      ],
    }],
    examples: [{
      title: "Read the low-balance points",
      illustrative: true,
      steps: [
        "After day-one rent, the simplified running balance is $180 − $900 = −$720.",
        "After the first deposit and listed costs through day ten, the balance is $185.",
        "After day-twelve childcare, the balance is $185 − $250 = −$65.",
        "The later deposit restores the balance, but does not erase the earlier timing gaps.",
      ],
      conclusion: "A positive period-end number does not make earlier shortfalls disappear.",
    }],
    exercise: "Recreate the running balance through day twelve. Then test a three-day delay to the first deposit and report the new lowest balance, while stating that the delay is a scenario rather than a forecast.",
    references: [references.cfpbToolkit, references.cfpbCashFlowBudget],
  },
  {
    id: "",
    title: "Explain the result and identify the next evidence",
    editorialStatus: "research_completed",
    learningObjectives: [
      "Write a concise budget conclusion that separates facts, assumptions, calculations, and limitations.",
      "Choose the next records needed to refine the fictional plan.",
      "Avoid presenting an educational example as individualized advice.",
    ],
    paragraphs: [
      "A useful budget conclusion has four parts: the stated facts, the assumptions, the calculation, and the limitation. For this case, the facts provided are an opening balance of $180, two expected deposits totaling $2,500, and listed planned outflows of $2,105. The arithmetic produces a $395 period remainder and a $575 estimated month-end amount. The schedule also produces negative running balances after rent on day one and childcare on day twelve. These are results under the example inputs, not guaranteed account outcomes.",
      "The assumptions include that both deposits arrive on the stated dates, all listed costs are complete, the variable estimates are realistic, and the $70 combined reserve and goal allocation is made at the end of the month. A real plan would need the current rent notice, utility bills, childcare due date, current pay information, and any omitted obligations. If the household uses multiple accounts, specify which funds are included and whether a transfer is an expense or an internal allocation. Without those details, the worksheet cannot prove that the household has enough accessible cash on each day.",
      "The next action should follow the uncertainty that matters most. If the deposit date is uncertain, verify the schedule and model a delay. If electricity varies by season, use relevant recent bills and record the time period. If the childcare amount or date has changed, obtain the current statement. If a periodic-cost estimate lacks support, identify the bill date and the amount actually held. Evidence gathering should be proportionate: use the minimum information needed to answer the planning question and avoid recording account credentials or other sensitive identifiers.",
      "Review the plan after actual transactions occur. Compare planned and actual amounts, but do not assume every difference has the same cause. A grocery variance might reflect prices, quantity, or an unusual event; a deposit variance might reflect timing or deductions. Correct the relevant input, recalculate the dated sequence, and note what remains unresolved. The CFPB offers educational worksheets for tracking income, spending, bills, and cash flow; FDIC Money Smart offers financial education resources. These are learning aids, not substitutes for local rules, provider agreements, or individualized professional advice.",
      "The final explanation should be understandable to someone who did not build the worksheet. State the period, include the main calculations, identify the day with the lowest balance, and say which assumptions could change it. Do not describe the negative figures as debt or fees unless the scenario establishes that they occurred. Do not promise that contacting a provider will change a due date or that a particular financial product is appropriate. The purpose of a worked application is to produce a transparent, checkable analysis and a focused list of next questions—not to prescribe how a real household must live.",
    ],
    examples: [{
      title: "A bounded case conclusion",
      illustrative: true,
      steps: [
        "Fact: the exercise begins with $180 and lists $2,500 in deposits and $2,105 in planned outflows.",
        "Calculation: the period remainder is $395 and estimated month-end resources are $575.",
        "Timing result: the dated sequence reaches −$720 after day-one rent and −$65 after day-twelve childcare.",
        "Assumption: deposits arrive on the stated dates and the listed costs are complete.",
        "Limitation: actual account processing, missing obligations, and local payment terms are not established.",
      ],
      conclusion: "The period total is positive, but the stated dates create early shortfalls that require verification and further planning.",
    }],
    exercise: "Write a four-sentence conclusion for the case: one sentence each for facts, assumptions, calculation, and limitation. List two specific records that could reduce uncertainty.",
    references: [references.cfpbToolkit, references.cfpbSpendingTracker, references.cfpbCashFlowBudget, references.fdicMoneySmart],
  },
];

const workedApplicationQuestions: Omit<LessonQuestion, "id">[] = [
  {
    type: "multiple-choice",
    prompt: "Which figure is the fictional case's available opening balance?",
    options: ["$180", "$395", "$575", "$2,105"],
    answer: "$180",
    explanation: "The case states an opening balance of $180. The $395 is the period remainder and $575 is the estimated ending amount under the assumptions.",
  },
  {
    type: "multiple-choice",
    prompt: "How should the fictional $420 food amount be treated in the analysis?",
    options: [
      "As an illustrative estimate to compare with actual evidence",
      "As a guaranteed amount for every month",
      "As income because it appears in the budget",
      "As an annual cost already saved",
    ],
    answer: "As an illustrative estimate to compare with actual evidence",
    explanation: "The case labels food as variable; actual spending and relevant records should be reviewed rather than assuming the estimate repeats exactly.",
  },
  {
    type: "number",
    prompt: "The two fictional take-home deposits are $1,250 each. What is their total?",
    answer: 2500,
    explanation: "$1,250 + $1,250 = $2,500 in expected deposits for the case month.",
  },
  {
    type: "number",
    prompt: "The deposits total $2,500 and planned outflows total $2,105. What is the period remainder?",
    answer: 395,
    explanation: "$2,500 − $2,105 = $395 before adding the $180 opening balance.",
  },
  {
    type: "number",
    prompt: "What is the estimated month-end amount after adding the $180 opening balance to the $395 period remainder?",
    answer: 575,
    explanation: "$180 + $395 = $575, assuming the case inputs and timing all hold.",
  },
  {
    type: "number",
    prompt: "After paying $900 rent from the $180 opening balance on day one, what is the running balance?",
    answer: -720,
    explanation: "$180 − $900 = −$720 in the simplified dated calculation; this is a scenario result, not a claim about actual bank processing.",
  },
  {
    type: "true-false",
    prompt: "The positive $575 estimated month-end amount proves that every bill can be paid on its due date.",
    answer: false,
    explanation: "The dated schedule reaches negative balances before deposits arrive, so a period-end total alone cannot establish that payments are feasible on time.",
  },
  {
    type: "multiple-choice",
    prompt: "What does the $20 monthly allocation for a fictional $240 annual fee represent?",
    options: [
      "An average planning contribution, not proof the reserve exists",
      "A confirmed fee that is due every month",
      "A guaranteed account balance",
      "A reduction in the annual fee",
    ],
    answer: "An average planning contribution, not proof the reserve exists",
    explanation: "$240 divided by 12 equals $20, but the bill, due date, and amount actually held must be verified separately.",
  },
  {
    type: "short-answer",
    prompt: "Name one record that could help verify an expected household deposit and say what it would not guarantee.",
    answer: "A pay statement may support the net amount; it does not guarantee the next deposit date or amount.",
    explanation: "Evidence has a scope and date. A record of past or scheduled pay does not eliminate future uncertainty.",
  },
  {
    type: "multiple-choice",
    prompt: "Which conclusion best describes the fictional case?",
    options: [
      "The period total is positive, but the dated sequence shows early shortfalls that need verification",
      "The household is guaranteed to incur overdraft fees",
      "The $575 ending amount is available before the first deposit",
      "The example proves every household needs the same reserve",
    ],
    answer: "The period total is positive, but the dated sequence shows early shortfalls that need verification",
    explanation: "The calculations support a positive estimated month-end amount and negative interim balances; actual outcomes depend on evidence and account terms.",
  },
];

export const authoredHouseholdBudgetWorkedApplicationLesson = {
  courseId: "financial-literacy-household-budget-design",
  lessonId: workedApplicationLessonId,
  language: "en" as const,
  pages: workedApplicationPages.map((page, index) => ({
    ...page,
    id: `${workedApplicationLessonId}-authored-page-${index + 1}-en`,
  })) as [LessonPage, LessonPage, LessonPage, LessonPage, LessonPage],
  questions: workedApplicationQuestions.map((question, index) => ({
    ...question,
    id: `${workedApplicationLessonId}-authored-en-q${index + 1}`,
  })),
};

const practicalExerciseLessonId = "household-budget-design-chapter-1-lesson-4";

const practicalExercisePages: LessonPage[] = [
  {
    id: "",
    title: "Set up a cash-flow challenge",
    editorialStatus: "research_completed",
    learningObjectives: [
      "Translate a short household scenario into a dated planning exercise.",
      "Identify the specific decision the exercise should help a learner make.",
      "Use fictional data and protect personal information during practice.",
    ],
    paragraphs: [
      "This practical exercise asks learners to diagnose a timing problem without confusing it with a month-end total. Use a fictional household with $250 available at the start of the month. It expects two take-home deposits: $1,100 on day four and $950 on day eighteen. The listed costs are rent of $850 due on day one, electricity of $160 on day six, groceries of $350 split between days eight and twenty-two, childcare of $220 on day fifteen, a debt minimum of $90 on day twenty, transport of $120 on day twenty-two, and phone service of $60 on day twenty-five.",
      "The learning decision is not “Which expense is bad?” It is: “Does this plan have enough money available at each due date under the stated assumptions, and what information or option should be checked next?” This framing keeps the exercise analytical rather than judgmental. A budget may have a positive total and still have a temporary gap; it may also have an apparently manageable calendar but omit costs. Learners should show both the arithmetic and what the arithmetic cannot tell them.",
      "The CFPB's Your Money, Your Goals toolkit offers tools for tracking income and bills and creating a cash-flow budget. For this activity, use the same practical separation: record each amount, date, and evidence status before calculating. Treat the scenario's amounts as fictional facts supplied by the instructor, not as typical costs. In a real case, a pay record, current invoice, and bill calendar could support different parts of the plan, while still leaving uncertainty about later periods or transaction posting.",
      "Set the scope before starting. The exercise covers one month and includes only the listed opening funds, deposits, and costs. It does not include fees, taxes beyond the stated take-home figures, other household obligations, account holds, or special local rules. Learners should not silently add an overdraft, credit card, or unconfirmed income to make the sequence appear balanced. If they propose any such option in discussion, identify it separately and investigate its terms, cost, and risks rather than treating it as available cash.",
      "Use paper values or a classroom worksheet; do not ask learners to disclose their own income, debts, account balances, or family arrangements. If a learner voluntarily connects the example to a personal concern, let them choose what to share and avoid collecting credentials or identifiers. A class exercise cannot establish whether a person qualifies for a benefit, whether a provider must change a due date, or what legal consequence applies. The goal is to practice a repeatable method and prepare better questions for reliable local sources or qualified support.",
    ],
    definitions: [
      { term: "Cash-flow challenge", explanation: "A dated exercise that tests whether expected available funds cover planned uses when each one occurs." },
      { term: "Decision question", explanation: "The specific practical question an analysis is meant to answer, stated before doing calculations." },
      { term: "Scope", explanation: "The period, inputs, and exclusions that define what a budget calculation does and does not cover." },
    ],
    tables: [{
      title: "Fictional practice inputs",
      headers: ["Date", "Event", "Amount"],
      rows: [
        ["Start", "Available opening funds", "$250"],
        ["Day 1", "Rent due", "−$850"],
        ["Day 4", "Take-home deposit", "+$1,100"],
        ["Day 6", "Electricity due", "−$160"],
        ["Day 8 and 22", "Groceries, split evenly", "−$175 each"],
        ["Day 15", "Childcare due", "−$220"],
        ["Day 18", "Take-home deposit", "+$950"],
        ["Day 20, 22, 25", "Debt, transport, phone", "−$90, −$120, −$60"],
      ],
    }],
    exercise: "Before calculating, write the decision question, dates covered, opening amount, income events, listed costs, and three things the scenario does not establish.",
    references: [references.cfpbToolkit, references.cfpbCashFlowBudget],
  },
  {
    id: "",
    title: "Build the baseline and check the arithmetic",
    editorialStatus: "research_completed",
    learningObjectives: [
      "Calculate total expected inflows and planned costs in the scenario.",
      "Construct a date-ordered running balance from the opening amount.",
      "Check that split and recurring costs are counted exactly once.",
    ],
    paragraphs: [
      "Start with the total-period check. The two deposits equal $1,100 plus $950, or $2,050. Planned costs total $1,850: rent $850, electricity $160, groceries $350, childcare $220, debt minimum $90, transport $120, and phone $60. Subtracting planned costs from income gives a positive period remainder of $200. Add the opening $250 to estimate $450 at month end if every listed input is complete and every date and amount holds. That result does not yet answer whether funds are available when rent or childcare comes due.",
      "Now calculate in date order. Begin at $250. On day one, subtract $850 rent and reach negative $600. Add $1,100 on day four to reach $500. Subtract $160 electricity on day six to reach $340. Subtract the first $175 grocery allocation on day eight to reach $165. Subtract $220 childcare on day fifteen to reach negative $55. The second $950 deposit on day eighteen brings the running amount to $895; later costs take the sequence to the same $450 month-end figure.",
      "The baseline contains two negative points, immediately after day-one rent and after day-fifteen childcare. The lowest amount is negative $600 after rent, not because the monthly calculation is wrong but because the timing and opening balance do not line up. In a real account, a negative model figure does not prove that a transaction would be approved, rejected, or charged a fee. The exercise deliberately abstracts from processing order and account terms. Learners must label it a projected gap, then identify evidence needed before describing an actual outcome.",
      "Reconcile the costs before drawing a conclusion. Groceries total $350 because two planned amounts of $175 are included; do not subtract $350 and then subtract both $175 entries again. The debt amount is the stated minimum only, not necessarily the full balance or total cost of borrowing. The two deposits are take-home amounts supplied by the case, so gross income should not be added on top. Transfers to savings or internal accounts would need a clear scope rule to avoid counting the same funds both as an expense and as still available.",
      "The CFPB's cash-flow budget resource provides a structured way to think about amounts and dates, but the person completing a worksheet remains responsible for checking the inputs. A calculation should be reproducible by another reader: show the starting amount, every dated addition and subtraction, and the final balance. If a learner gets a different result, compare the transaction order and check for a missed or duplicated item. This audit trail is more useful than changing numbers until the result looks reassuring.",
    ],
    formulas: [{
      expression: "Running balance on a date = prior running balance + dated inflows − dated outflows",
      explanation: "Apply each event once in chronological order and state assumptions where events share a date.",
      variables: [
        { symbol: "prior running balance", meaning: "The calculated amount remaining immediately before the dated event." },
        { symbol: "dated inflows", meaning: "Funds assumed to become available on that date." },
        { symbol: "dated outflows", meaning: "Planned payments or allocations assigned to that date." },
      ],
      workedCalculation: "Start $250; day-one rent −$850 gives −$600; day-four deposit +$1,100 gives $500.",
    }],
    tables: [{
      title: "Baseline totals",
      headers: ["Calculation", "Result"],
      rows: [
        ["Deposits: $1,100 + $950", "$2,050"],
        ["Costs: $850 + $160 + $350 + $220 + $90 + $120 + $60", "$1,850"],
        ["Period remainder: $2,050 − $1,850", "$200"],
        ["Estimated end: $250 + $200", "$450"],
        ["Lowest dated balance in the baseline", "−$600 after day-one rent"],
      ],
    }],
    exercise: "Calculate the running balance through day fifteen. Show each step and circle the lowest amount; then verify the month-end amount using both the dated sequence and the period-total formula.",
    references: [references.cfpbToolkit, references.cfpbCashFlowBudget],
  },
  {
    id: "",
    title: "Compare scenarios without assuming a solution",
    editorialStatus: "research_completed",
    learningObjectives: [
      "Model a change to the opening funds or the timing of an income event.",
      "Distinguish a scenario result from a promised or predicted outcome.",
      "Compare options by amount, date, evidence, and possible consequences.",
    ],
    paragraphs: [
      "A scenario changes one stated input while keeping the rest of the case visible. First test an additional $600 available at the opening. The starting amount becomes $850; after the $850 rent on day one, the balance is zero rather than negative $600. The remaining baseline events then stay nonnegative, and the month-end estimate becomes $1,050. This is arithmetic, not a recommendation that a household should hold exactly $600 or evidence that the amount is accessible. It shows how sensitive the first gap is to opening funds.",
      "Next test a different case: the first $1,100 deposit arrives on day eight rather than day four. After rent and electricity, the sequence is $250 − $850 − $160, or negative $760, before the deposit arrives. If the deposit is then received and the first $175 grocery amount is paid on day eight, the running result becomes $165. The later childcare payment still produces negative $55 before the second deposit. The delay scenario worsens the lowest balance even though the same total income eventually arrives.",
      "Compare the scenarios using the same measures: lowest dated balance, ending amount, changed assumptions, and any unresolved costs. The opening-funds scenario and delayed-deposit scenario do not predict which event will occur. If two events might happen together, test that combined case separately rather than assuming their effects cancel. A useful stress test is plausible and clearly described; it is not chosen only because it yields an easy answer. Learners should also ask whether the assumed funds would be genuinely available after other obligations.",
      "Potential adjustments should be treated as questions to verify. Could a due date be changed by agreement? Is the deposit schedule current? Is there a safe way to alter the timing of a flexible purchase? Would a reserve be available without risking another essential bill? A provider may or may not offer an arrangement, and a requested date change may carry terms. Borrowing can create fees or repayment obligations and is not equivalent to income. The exercise does not direct learners to select a product or promise that any option will resolve a gap.",
      "The CFPB toolkit includes resources for tracking income, bills, and cash flow, which can help organize the evidence behind these options. Use a source matched to the question: a current pay schedule for deposit timing, an invoice for the due amount, and written provider terms for an agreement. If the relevant rule concerns benefits, debt, housing, or consumer rights, consult current local authorities or qualified advisers. Do not treat a US educational worksheet as a statement of rules in another jurisdiction.",
    ],
    examples: [{
      title: "One-input-at-a-time scenario comparison",
      illustrative: true,
      steps: [
        "Baseline: opening $250; lowest balance −$600 after rent; estimated month end $450.",
        "Opening-funds scenario: add $600; the day-one rent balance becomes zero and the estimated ending amount becomes $1,050.",
        "Deposit-delay scenario: move the first $1,100 deposit from day four to day eight; the lowest balance becomes −$760 after day-six electricity.",
        "Keep all other inputs fixed and label each change as a scenario, not a prediction.",
      ],
      conclusion: "A scenario isolates sensitivity; it does not establish that the changed funds or arrangements will occur.",
    }],
    exercise: "Compare the baseline with either the additional-$600 opening-funds scenario or the delayed-deposit scenario. Report the lowest balance, ending estimate, changed assumption, and one record needed to verify it.",
    references: [references.cfpbToolkit, references.cfpbCashFlowBudget],
  },
  {
    id: "",
    title: "Design a practical action worksheet",
    editorialStatus: "research_completed",
    learningObjectives: [
      "Turn a calculated gap into a short list of verifiable next steps.",
      "Separate immediate timing questions from longer-term cost questions.",
      "Document uncertainty, owner, and review date for each proposed action.",
    ],
    paragraphs: [
      "An action worksheet is not a list of orders for the household; it is a record of questions and decisions. For each gap, note the date, amount, evidence, and what must be confirmed. In the baseline, the first gap is tied to $850 rent due on day one and $250 opening funds. The second occurs when childcare is due on day fifteen after the first deposit and earlier listed costs. These are different timing points. A single month-end adjustment may not address both if it arrives after the earlier due date.",
      "Group possible next steps by the input they address. To verify money available, check the opening balance and any pending transactions. To verify income, check the take-home amount and expected posting date. To verify a bill, review the current notice and due date. To explore whether timing can change, ask the provider what options exist and obtain the terms before relying on them. To revisit a flexible estimate, compare it with recent records and consider the household's needs and constraints. The worksheet should not call an option “available” until it has been confirmed.",
      "Give each action an owner and a review date only when that is appropriate and safe. A household may choose to review its cash-flow calendar weekly, or sooner if income or a due date changes. Do not require one member to disclose private information to the whole class or another household member. If discussion involves coercion, threats, or personal safety concerns, stop the classroom exercise and direct the person toward private qualified support. A financial worksheet cannot resolve abuse or guarantee protection.",
      "Keep an adjustment distinct from a result. “Ask whether the due date can move” is a question; “the due date moved” is a confirmed outcome only after the provider agrees. “Set aside $600” is a possible scenario; it is not evidence that the household currently has $600 available. “Reduce a cost” needs an identified amount and a realistic consequence check, rather than a vague instruction to spend less. This distinction prevents a plan from becoming optimistic through unverified changes.",
      "After new evidence arrives, update the worksheet and recalculate every affected date, not just the month-end total. If the deposit is confirmed three days later, the day-six low point changes; if childcare's date changes, the middle-of-month sequence changes. Preserve the old assumptions so the household can see what changed and why. The CFPB's toolkit provides budgeting and tracking aids for education, while FDIC Money Smart offers financial learning resources; neither substitutes for local rules, provider agreements, or personalized professional advice.",
    ],
    tables: [{
      title: "Action worksheet fields",
      headers: ["Field", "What to record", "Example from the case"],
      rows: [
        ["Gap", "Date and calculated amount", "Day 1; projected −$600 after rent"],
        ["Evidence", "Record that can confirm the input", "Current rent notice and opening account balance"],
        ["Question", "What needs to be checked", "Is the listed deposit date current?"],
        ["Status", "Unverified, confirmed, or unavailable", "Do not mark a due-date change confirmed before agreement"],
        ["Review", "When to update the calculation", "After receiving a current bill or deposit schedule"],
      ],
    }],
    examples: [{
      title: "Turn a gap into a question",
      illustrative: true,
      steps: [
        "Observed case input: $250 is available at the start; rent of $850 is listed for day one.",
        "Calculated result: the simplified balance after rent is −$600.",
        "Evidence to check: the actual opening balance, pending transactions, and current rent notice.",
        "Next question: what confirmed funds or agreed timing, if any, exist before that payment date?",
      ],
      conclusion: "A question becomes an action only after the relevant evidence or agreement is confirmed.",
    }],
    exercise: "Complete one worksheet row for each negative balance in the baseline. For each, name a record to check and phrase a next step as a verifiable question rather than a guaranteed solution.",
    references: [references.cfpbToolkit, references.fdicMoneySmart],
  },
  {
    id: "",
    title: "Present the exercise and check the reasoning",
    editorialStatus: "research_completed",
    learningObjectives: [
      "Present a scenario result with arithmetic and assumptions that another learner can verify.",
      "Use feedback to find omissions or date-order errors without shaming the learner.",
      "Identify what the exercise cannot establish about a real household.",
    ],
    paragraphs: [
      "A clear presentation should fit on one page and let a second person reproduce the main result. Include the planning period, opening balance, dated income and costs, period total, lowest running balance, and estimated ending amount. Add one scenario and list exactly which input changed. For the fictional baseline, a concise report would say that listed inflows total $2,050 and costs total $1,850, leaving $200 before the $250 opening funds. The ending estimate is $450, but the running balance reaches negative $600 after day-one rent.",
      "Peer review should check the method, not judge the person. Ask whether each event appears once, whether the income is take-home, whether the grocery split sums to $350, and whether the opening amount is applied before the first bill. If two payments share a date, state the assumed order or calculate a range if the order is unknown. A correction should identify the line and arithmetic that changed. Avoid comments like “you should have known better”; budgeting errors often come from incomplete records or assumptions, not a character flaw.",
      "A useful conclusion identifies what is known, what remains assumed, what the model calculates, and what evidence is missing. In the case, the stated dates and values produce negative interim balances under the simple sequence. The exercise does not establish actual transaction posting, overdraft approval, account fees, other obligations, provider flexibility, or local law. It therefore cannot say what a real household will experience or which personal adjustment is best. A responsible learner states those limits rather than converting a fictional calculation into advice.",
      "Feedback can also test whether the proposed next step matches the gap. A month-end surplus does not solve day-one timing unless funds arrive or the obligation changes before then. A possible date adjustment should be verified before entering it as fact. A reserve contribution helps only if it can be accumulated and accessed without causing a more serious shortfall elsewhere. If the plan still shows a gap after verification, the next task may be to obtain qualified local help, not to invent an income source or omit an essential cost.",
      "The CFPB and FDIC materials cited in this lesson are US educational resources. Learners elsewhere can still practice the arithmetic and documentation method, but must replace jurisdiction-specific assumptions with reliable local information. The aim of the activity is to leave with a transparent worksheet, a short list of evidence to obtain, and a reasoned description of uncertainty. A good answer need not produce a perfect-looking budget. It should make the limits visible and support a safer, more informed next conversation.",
    ],
    examples: [{
      title: "Peer-review checklist",
      illustrative: true,
      steps: [
        "Can another learner reproduce the period totals from the listed inputs?",
        "Does the date sequence include every deposit and cost exactly once?",
        "Are estimates and unverified possible changes labeled?",
        "Does the conclusion distinguish the month-end amount from the lowest running balance?",
        "Does the learner state what the fictional exercise cannot establish?",
      ],
      conclusion: "The review checks evidence and reasoning, not the household's worth or the learner's character.",
    }],
    exercise: "Present the baseline and one scenario in a short report. Ask a peer to check the arithmetic and list one limitation; revise the report without adding unsupported facts.",
    references: [references.cfpbToolkit, references.fdicMoneySmart],
  },
];

const practicalExerciseQuestions: Omit<LessonQuestion, "id">[] = [
  {
    type: "multiple-choice",
    prompt: "What is the main decision question in the cash-flow challenge?",
    options: [
      "Whether funds cover planned uses on their due dates under stated assumptions",
      "Which household member deserves to spend the most",
      "Whether every cost can be eliminated",
      "Whether a credit limit should be counted as income",
    ],
    answer: "Whether funds cover planned uses on their due dates under stated assumptions",
    explanation: "The exercise tests dated availability and asks which inputs or options need verification; it is not a judgment about people.",
  },
  {
    type: "number",
    prompt: "The fictional deposits are $1,100 and $950. What is the total expected income for the period?",
    answer: 2050,
    explanation: "$1,100 + $950 = $2,050 in stated take-home deposits.",
  },
  {
    type: "number",
    prompt: "The listed fictional costs total $1,850. What is the period remainder after $2,050 in income?",
    answer: 200,
    explanation: "$2,050 − $1,850 = $200 before including the opening balance.",
  },
  {
    type: "number",
    prompt: "After $850 rent is subtracted from the $250 opening funds on day one, what is the running balance?",
    answer: -600,
    explanation: "$250 − $850 = −$600 in the model's simplified sequence.",
  },
  {
    type: "true-false",
    prompt: "A $450 estimated month-end amount proves the household has money available for day-one rent.",
    answer: false,
    explanation: "The date sequence reaches negative $600 after rent; an eventual period remainder does not move later income backward in time.",
  },
  {
    type: "multiple-choice",
    prompt: "What happens in the scenario that adds $600 to the opening funds?",
    options: [
      "The day-one rent balance becomes zero under the unchanged assumptions",
      "The household's income increases by $600 permanently",
      "The bill dates are automatically changed",
      "The scenario proves the household holds this amount",
    ],
    answer: "The day-one rent balance becomes zero under the unchanged assumptions",
    explanation: "Opening funds become $850, and paying $850 rent leaves zero; this is a hypothetical calculation, not evidence that the funds exist.",
  },
  {
    type: "multiple-choice",
    prompt: "If the first $1,100 deposit moves from day four to day eight, what is the lowest dated balance before it arrives?",
    options: ["−$760 after day-six electricity", "−$600 after day-one rent", "$165 after groceries", "$450 at month end"],
    answer: "−$760 after day-six electricity",
    explanation: "$250 − $850 − $160 = −$760 before the delayed deposit.",
  },
  {
    type: "short-answer",
    prompt: "Name one record that could verify a due date and explain why it matters.",
    answer: "A current bill or rent notice can verify the due date; the date determines when the running balance must cover the payment.",
    explanation: "A dated cash-flow calculation depends on when obligations are actually due, not only on their monthly total.",
  },
  {
    type: "true-false",
    prompt: "A possible provider agreement should be entered as confirmed before the provider agrees.",
    answer: false,
    explanation: "A proposed change is only a question or scenario until the provider confirms the terms.",
  },
  {
    type: "multiple-choice",
    prompt: "What is the best peer-review approach for a learner's worksheet?",
    options: [
      "Check the arithmetic, dates, assumptions, and limits without shaming the learner",
      "Rank the household's choices as responsible or irresponsible",
      "Add unconfirmed income to make the ending balance positive",
      "Ignore transaction order when dates are available",
    ],
    answer: "Check the arithmetic, dates, assumptions, and limits without shaming the learner",
    explanation: "Review should make the calculation reproducible and uncertainty visible; it should not judge the person or invent facts.",
  },
];

export const authoredHouseholdBudgetPracticalExerciseLesson = {
  courseId: "financial-literacy-household-budget-design",
  lessonId: practicalExerciseLessonId,
  language: "en" as const,
  pages: practicalExercisePages.map((page, index) => ({
    ...page,
    id: `${practicalExerciseLessonId}-authored-page-${index + 1}-en`,
  })) as [LessonPage, LessonPage, LessonPage, LessonPage, LessonPage],
  questions: practicalExerciseQuestions.map((question, index) => ({
    ...question,
    id: `${practicalExerciseLessonId}-authored-en-q${index + 1}`,
  })),
};

const knowledgeCheckLessonId = "household-budget-design-chapter-1-lesson-5";

const knowledgeCheckPages: LessonPage[] = [
  {
    id: "",
    title: "Read the integrated household case",
    editorialStatus: "research_completed",
    learningObjectives: [
      "Identify the evidence, assumptions, and boundaries in an integrated budget case.",
      "Use one fictional set of data consistently across totals and dates.",
      "Distinguish an assessment scenario from guidance for an actual household.",
    ],
    paragraphs: [
      "This final lesson in the chapter is an integrated knowledge check. Read the case before calculating: a fictional household begins the month with $420 available and expects take-home deposits of $1,450 on day eight and $1,250 on day twenty-two. Listed costs are rent of $1,050 on day one, food of $500 split into $250 on days five and nineteen, transport of $180 split into $90 on days seven and twenty-one, utilities of $180 on day ten, childcare of $300 on day fifteen, a debt minimum of $140 on day twenty-five, an annual-cost reserve contribution of $40 on day twenty-five, and a goal contribution of $100 on day twenty-eight.",
      "Treat the numbers as supplied facts within a fictional exercise, not as typical prices or advice. The lesson does not establish whether the costs are complete, whether the deposits will arrive, whether the household has another account, or what local laws or provider terms apply. It asks learners to show a calculation under explicit assumptions and identify what evidence could change it. If a number seems unusual, do not silently replace it. Record the concern, finish the stated case, and explain which conclusion depends on the disputed value.",
      "The CFPB's Your Money, Your Goals toolkit organizes financial education tools for tracking income, spending, bills, cash flow, savings, and goals. This case deliberately combines those views: it has amounts, dates, variable spending, periodic-cost planning, and a chosen goal. The FDIC's Money Smart program also offers educational resources for learning about money management. These sources support an educational method; they do not certify the fictional values, promise a particular outcome, or replace local financial, tax, benefits, or legal advice.",
      "Before starting, mark the planning period and whether each amount is an inflow, a required payment, a variable estimate, or a voluntary allocation. The two deposits are stated as take-home amounts. Food and transport are split across dates. The $40 annual-cost reserve and $100 goal allocation are planned uses for the exercise, not proof that money has already been saved. The opening $420 is counted only once. If a learner treats savings held in another account differently, they must state the account boundary and apply it consistently.",
      "Do not use personal statements, account screenshots, passwords, or identifiers to complete this knowledge check. If a real household needs a budget, it can replace the fictional inputs with current records in private and use trusted local guidance. The assessment checks whether the learner can read scope, classify inputs, calculate totals, track dates, and explain limits. It does not grade the household's values or determine whether a real person is managing money correctly. A correct answer can include uncertainty when the supplied information does not support certainty.",
    ],
    definitions: [
      { term: "Case fact", explanation: "A value explicitly supplied in the fictional scenario and used as given for the exercise." },
      { term: "Scenario assumption", explanation: "A condition the calculation treats as true, such as a deposit arriving on its stated date." },
      { term: "Account boundary", explanation: "The rule for which balances or accounts are included as available resources in a particular calculation." },
    ],
    tables: [{
      title: "Integrated case facts",
      headers: ["Item", "Amount", "Date or treatment"],
      rows: [
        ["Opening available funds", "$420", "Start of month"],
        ["Take-home deposits", "$1,450 and $1,250", "Days 8 and 22"],
        ["Rent, utilities, childcare, debt", "$1,050, $180, $300, $140", "Days 1, 10, 15, and 25"],
        ["Food and transport", "$500 and $180", "Split across two dates each"],
        ["Annual-cost reserve and goal", "$40 and $100", "Planned allocations"],
      ],
    }],
    exercise: "Underline the case facts, circle the assumptions, and list three things the data do not establish. Do not begin by adding an unlisted source of money.",
    references: [references.cfpbToolkit, references.fdicMoneySmart],
  },
  {
    id: "",
    title: "Calculate the period plan and allocations",
    editorialStatus: "research_completed",
    learningObjectives: [
      "Calculate total take-home inflows and planned uses in the integrated case.",
      "Reconcile a positive period remainder with the opening balance.",
      "Explain why planned reserves and goals are not automatically verified savings.",
    ],
    paragraphs: [
      "First total the two take-home deposits: $1,450 plus $1,250 equals $2,700 for the month. Then total the listed uses: rent $1,050, food $500, transport $180, utilities $180, childcare $300, debt minimum $140, annual-cost reserve $40, and goal contribution $100. Adding each once gives $2,490. The period remainder from income is therefore $2,700 minus $2,490, or $210. These totals use all case inputs, including the two planned allocations; omitting either would change the question being answered.",
      "Add the $420 opening balance to the $210 remainder to get an estimated month-end amount of $630. This arithmetic assumes both deposits arrive at the stated amounts, the cost list is complete, no unlisted transaction occurs, and each planned allocation is treated as an outflow from the account being modeled. It is an estimate within the fictional case, not a forecast of an actual account balance. The date sequence still needs checking because funds at month end cannot be used to pay a bill earlier in the month.",
      "The $40 monthly reserve contribution has a simple annualized planning value of $480 if the same contribution is made for twelve periods and no money is withdrawn. That multiplication does not prove a specific annual fee will be $480, that the household will contribute every month, or that a separate reserve account holds $480. The goal contribution of $100 is also an intended allocation, not evidence that the goal has been achieved. Keep plan amounts distinct from observed balances and payments.",
      "A category review can prevent double counting. Food is $500 total, already split into two $250 entries for the date schedule; it must not be added as $500 and then counted again as two additional $250 costs. The opening balance is a starting resource, not new monthly income. If a savings transfer remains accessible and is within the chosen account boundary, explain whether it is categorized as an internal transfer or as unavailable funds. Use one consistent rule so the same dollar is not both spent and available.",
      "The CFPB toolkit lists resources for spending decisions, tracking income and bills, savings plans, and cash-flow budgets. A learner can use that structure to keep the categories auditable: source amount, date, classification, and whether it is an estimate or a planned allocation. The result should be repeatable by a peer. If another learner obtains a different total, compare the cost list line by line and identify the exact assumption that differs. Do not adjust figures merely to make the answer look more comfortable.",
    ],
    formulas: [{
      expression: "Estimated month-end resources = opening available funds + take-home inflows − planned uses",
      explanation: "This period-total calculation does not show whether each payment can be made on its due date.",
      variables: [
        { symbol: "opening available funds", meaning: "The included balance at the start of the period." },
        { symbol: "take-home inflows", meaning: "The deposits stated as available during the period." },
        { symbol: "planned uses", meaning: "All listed expenses and allocations, counted once." },
      ],
      workedCalculation: "$420 + $2,700 − $2,490 = $630 estimated at month end under the case assumptions.",
    }],
    tables: [{
      title: "Period-total reconciliation",
      headers: ["Calculation", "Amount"],
      rows: [
        ["Deposits: $1,450 + $1,250", "$2,700"],
        ["All planned uses counted once", "$2,490"],
        ["Period remainder: $2,700 − $2,490", "$210"],
        ["Estimated end: $420 + $210", "$630"],
      ],
    }],
    exercise: "Recalculate all planned uses from the case. Show the period remainder and estimated ending amount; then explain why the $40 reserve contribution is not proof of a $480 account balance.",
    references: [references.cfpbToolkit, references.cfpbCashFlowBudget],
  },
  {
    id: "",
    title: "Diagnose dates and test a change",
    editorialStatus: "research_completed",
    learningObjectives: [
      "Find the lowest running balance in the case's dated sequence.",
      "Distinguish a positive period remainder from early-period liquidity.",
      "Test one changed input without representing it as a prediction.",
    ],
    paragraphs: [
      "Start the dated sequence at $420. Rent of $1,050 on day one brings the running amount to negative $630. Food of $250 on day five brings it to negative $880. Transport of $90 on day seven brings it to negative $970. The first $1,450 deposit arrives on day eight, raising the amount to $480. Utilities of $180 on day ten leave $300, and childcare of $300 on day fifteen leaves zero. These interim balances differ from the $630 month-end estimate because the second deposit arrives later.",
      "Continue the case: food of $250 on day nineteen leaves negative $250; transport of $90 on day twenty-one leaves negative $340; the $1,250 deposit on day twenty-two brings the amount to $910. The debt minimum of $140 and annual-cost reserve contribution of $40 on day twenty-five leave $730. The $100 goal contribution on day twenty-eight leaves $630. Under the stated order, the lowest modeled balance is negative $970 after transport on day seven. The date order is an assumption and should be stated if events occur on the same day.",
      "A negative modeled balance indicates a mismatch between the listed starting funds, dates, and uses. It does not prove that a bank will approve a transaction, charge a particular fee, or post events in the order used here. Real account rules, holds, pending transactions, and payment processing are outside the case. The CFPB's bill-calendar and cash-flow tools help organize timing questions, but only current account records and terms can establish what happens in a specific account. Report the calculation as a scenario, not as a claim about a real person's account.",
      "Test one changed input: reduce the day-eight deposit by $100 while leaving all other values unchanged. Total inflows fall from $2,700 to $2,600; planned uses remain $2,490, so the period remainder becomes $110 and the month-end estimate becomes $530. The day-seven low point remains negative $970 because it occurs before the reduced deposit. After the first deposit and day-ten utilities, the balance is $200; day-fifteen childcare then leaves negative $100. The scenario shows both a changed total and a later shortfall, not just one summary number.",
      "Keep each scenario labeled. A lower deposit is not automatically a forecast, and an alternative due date is not a confirmed agreement. If a learner wants to test a date change, preserve the original baseline and record what evidence would establish the new date. If multiple assumptions change together, identify each one so the result remains explainable. A useful stress check asks which conclusion is sensitive to the input; here, a lower deposit changes the ending estimate, while the early rent and day-seven low point require funds before that deposit arrives.",
    ],
    examples: [{
      title: "Baseline and reduced-deposit comparison",
      illustrative: true,
      steps: [
        "Baseline: total deposits $2,700, planned uses $2,490, ending estimate $630.",
        "The running amount reaches −$970 after day-seven transport, before the first deposit.",
        "Reduced-deposit case: first deposit is $100 lower, so total inflows are $2,600.",
        "Revised remainder is $110 and ending estimate is $530; the day-seven low point is unchanged.",
        "After day-fifteen childcare, the reduced-deposit scenario reaches −$100.",
      ],
      conclusion: "Period totals and dated low points respond differently to a changed input.",
    }],
    exercise: "Recreate the running balance through day ten. Then reduce the day-eight deposit by $100 and calculate the revised month-end estimate and day-fifteen balance.",
    references: [references.cfpbToolkit, references.cfpbCashFlowBudget],
  },
  {
    id: "",
    title: "Evaluate choices using evidence and trade-offs",
    editorialStatus: "research_completed",
    learningObjectives: [
      "Compare possible responses to a modeled gap without assuming they are available.",
      "Separate a timing intervention from a change in total costs or income.",
      "Identify the evidence needed before changing the baseline plan.",
    ],
    paragraphs: [
      "The case presents a large early gap and a positive month-end estimate. Do not jump from that result to a single instruction. First identify what can be verified: the opening funds, rent amount and due date, deposit schedule, and whether the listed expenses are complete. A revised plan is only as good as the records behind it. If any amount is wrong, correct it with evidence and recalculate. If all amounts are accurate, the household still needs to consider options that fit its circumstances and local rules.",
      "Possible options address different parts of the model. A confirmed opening reserve changes the starting balance; it does not change income or the rent total. A confirmed due-date arrangement changes timing; it does not necessarily reduce the amount owed. A lower cost changes planned outflows, but the household must consider whether the change is feasible and what it affects. Additional income changes the plan only when its amount and date are sufficiently supported. Borrowing creates a separate obligation and may involve cost; it is not an ordinary income category.",
      "Compare alternatives using the same measurements: lowest dated balance, ending estimate, affected priorities, evidence required, and remaining uncertainty. Suppose a learner proposes shifting the day-one rent date. That change should be modeled only as a hypothetical until the provider confirms the terms. Even if confirmed, the revised sequence must be recalculated through the month to see whether another payment becomes short. A change that solves one date could create a later problem, and a favorable total does not prove the revised plan is suitable.",
      "The CFPB toolkit includes resources for prioritizing bills and improving cash flow, but this lesson does not convert those resources into a universal ranking or promise a creditor or provider will make an accommodation. Choices can depend on household responsibilities, safety, contractual terms, benefits, location, and access to alternatives. Learners should describe consequences and compare realistic options without shaming a household. If a real budget remains infeasible, a qualified local financial counselor or relevant public agency may help explain available resources.",
      "A disciplined recommendation is conditional and bounded: “If the deposit date is verified as day eight, the sequence still reaches negative $970 before that deposit; obtain current rent and account information and compare only confirmed options.” This is stronger than “move a bill” or “spend less,” because it names the calculation and evidence gap without inventing a solution. In real contexts, do not share another person's private financial data or sign them up for a product as part of a class exercise.",
    ],
    tables: [{
      title: "Compare possible responses",
      headers: ["Possible response", "What it changes", "What must be verified"],
      rows: [
        ["Confirm the opening balance", "Starting resource amount", "Current accessible balance and pending activity"],
        ["Ask about a due-date option", "Potential timing of one payment", "Provider agreement and any terms"],
        ["Review a variable estimate", "Possible planned cost amount", "Recent bills, actual need, and feasible alternatives"],
        ["Test a deposit scenario", "Amount or date of an inflow", "Current pay information; scenario remains uncertain"],
      ],
    }],
    examples: [{
      title: "Check a proposed timing change",
      illustrative: true,
      steps: [
        "A learner proposes asking whether the day-one rent date can change.",
        "Record the proposal as unconfirmed and keep the original rent date in the baseline.",
        "If a provider later confirms a new date and terms, create a separate scenario using that evidence.",
        "Recalculate every dated balance to check whether the change moves or creates a shortfall.",
      ],
      conclusion: "A possible adjustment is not an available solution until its terms are verified.",
    }],
    exercise: "Choose two possible responses to the case. For each, state what input it changes, what record or agreement is needed, and whether it affects timing, total cost, or both.",
    references: [references.cfpbToolkit, references.cfpbCashFlowBudget],
  },
  {
    id: "",
    title: "Write the final case conclusion",
    editorialStatus: "research_completed",
    learningObjectives: [
      "Summarize the case with facts, calculation, dated result, and limitation.",
      "Use the assessment rubric to check evidence and arithmetic.",
      "Reflect on what the case teaches without converting it into personal advice.",
    ],
    paragraphs: [
      "A complete answer to this chapter's case can be concise if it includes the essential reasoning. State that the fictional household begins with $420 and lists $2,700 in deposits and $2,490 in planned uses. The period remainder is $210 and the estimated ending amount is $630 under the case assumptions. Then report that the dated balance reaches negative $970 after day-seven transport, before the day-eight deposit. A conclusion that includes only the $630 ending amount misses the most important timing result.",
      "Next identify the assumptions and limits. The calculation assumes the two deposits arrive as listed, all costs are included, dates and amounts are accurate, and no transaction changes the running sequence. The case does not establish actual account processing, fees, provider flexibility, missing household obligations, or local law. The $40 monthly reserve allocation is not the same as a verified savings balance. The $100 goal contribution is also a plan entry, not proof that the goal has been reached. These distinctions keep the conclusion within what the evidence supports.",
      "Use a simple rubric to review your own answer: Are all eight cost categories counted once? Do the inflows total $2,700? Does the period remainder equal $210? Does the dated sequence identify the lowest balance before the first deposit? Is the reduced-deposit scenario labeled as a scenario? Does the response name at least one source or record to verify? A numerical answer without its assumptions may be incomplete even if arithmetic is correct; a thoughtful answer should make its method checkable.",
      "Reflection should focus on the model, not blame. Ask which input most affects the conclusion, which record would be most useful next, and what the period-total view hides. A learner may notice that the opening balance and rent date dominate the early low point, while a later deposit affects the ending estimate. This insight does not dictate a household's choice. It helps frame a conversation about timing and evidence. If the scenario feels stressful, pause the activity and keep it fictional rather than pressing learners to disclose personal circumstances.",
      "The CFPB toolkit and FDIC Money Smart page are educational sources that offer tools and learning resources; they are not a substitute for professional review or current local guidance. ChatGPT can help organize a research question or explain a calculation, but it is not a primary authority and its output should be checked against the cited source. The chapter is complete as a learning exercise only when the learner can reproduce the totals, explain the timing gap, and state what remains unknown. No page is academically reviewed or published solely because an AI-assisted draft passed a word-count check.",
    ],
    examples: [{
      title: "Model final conclusion",
      illustrative: true,
      steps: [
        "Facts: opening funds are $420, deposits are $2,700, and planned uses are $2,490.",
        "Calculation: the period remainder is $210 and estimated month end is $630.",
        "Dated result: the model reaches −$970 after day-seven transport before the first deposit.",
        "Assumptions: dates, amounts, and completeness of the listed costs are taken as stated.",
        "Limitation: real account terms, omitted obligations, and provider arrangements are not established.",
      ],
      conclusion: "The period total is positive, but the stated dates produce a substantial modeled early shortfall requiring verification.",
    }],
    exercise: "Write a five-part conclusion: facts, calculation, lowest dated balance, assumptions, and limitation. Use the rubric to check it, then name one piece of evidence that could change the analysis.",
    references: [references.cfpbToolkit, references.cfpbCashFlowBudget, references.fdicMoneySmart],
  },
];

const knowledgeCheckQuestions: Omit<LessonQuestion, "id">[] = [
  {
    type: "number",
    prompt: "What is the total of the two take-home deposits in the fictional case?",
    answer: 2700,
    explanation: "$1,450 + $1,250 = $2,700 for the stated month.",
  },
  {
    type: "number",
    prompt: "What is the total of all eight listed planned uses?",
    answer: 2490,
    explanation: "$1,050 + $500 + $180 + $180 + $300 + $140 + $40 + $100 = $2,490.",
  },
  {
    type: "number",
    prompt: "What is the period remainder after subtracting $2,490 in planned uses from $2,700 in deposits?",
    answer: 210,
    explanation: "$2,700 − $2,490 = $210 before including the opening balance.",
  },
  {
    type: "number",
    prompt: "What is the estimated month-end amount after adding the $420 opening balance to the $210 remainder?",
    answer: 630,
    explanation: "$420 + $210 = $630 under the case assumptions.",
  },
  {
    type: "number",
    prompt: "After $1,050 rent is subtracted from the $420 opening amount on day one, what is the running balance?",
    answer: -630,
    explanation: "$420 − $1,050 = −$630 in the simplified scenario.",
  },
  {
    type: "number",
    prompt: "After day-seven transport, what is the lowest baseline running balance before the first deposit?",
    answer: -970,
    explanation: "Starting at $420, subtract rent $1,050, food $250, and transport $90: $420 − $1,050 − $250 − $90 = −$970.",
  },
  {
    type: "number",
    prompt: "If the day-eight deposit is $100 lower, what is the revised estimated month-end amount?",
    answer: 530,
    explanation: "The deposit total falls to $2,600; $420 + $2,600 − $2,490 = $530.",
  },
  {
    type: "number",
    prompt: "If $40 is allocated monthly for twelve months with no withdrawals, how much is planned in total?",
    answer: 480,
    explanation: "$40 × 12 = $480 planned, assuming every contribution is made and no funds are withdrawn; it is not proof of an actual balance.",
  },
  {
    type: "true-false",
    prompt: "A positive $630 estimated month-end amount proves the household can cover rent on day one.",
    answer: false,
    explanation: "The dated sequence reaches negative $630 immediately after day-one rent, so the later period total does not establish earlier availability.",
  },
  {
    type: "multiple-choice",
    prompt: "Which final conclusion is best supported by the case?",
    options: [
      "The period total is positive, but the dates show an early modeled shortfall that needs verification",
      "The household is guaranteed to incur a specific bank fee",
      "The $40 reserve is confirmed savings already held",
      "The case proves every household needs the same opening balance",
    ],
    answer: "The period total is positive, but the dates show an early modeled shortfall that needs verification",
    explanation: "That conclusion accurately reports the total and the dated result without claiming unsupported facts or universal advice.",
  },
];

export const authoredHouseholdBudgetKnowledgeCheckLesson = {
  courseId: "financial-literacy-household-budget-design",
  lessonId: knowledgeCheckLessonId,
  language: "en" as const,
  pages: knowledgeCheckPages.map((page, index) => ({
    ...page,
    id: `${knowledgeCheckLessonId}-authored-page-${index + 1}-en`,
  })) as [LessonPage, LessonPage, LessonPage, LessonPage, LessonPage],
  questions: knowledgeCheckQuestions.map((question, index) => ({
    ...question,
    id: `${knowledgeCheckLessonId}-authored-en-q${index + 1}`,
  })),
};

const incomeCashFlowLessonId = "household-budget-design-chapter-2-lesson-1";

const incomeCashFlowPages: LessonPage[] = [
  {
    id: "",
    title: "Income and cash flow answer different questions",
    editorialStatus: "research_completed",
    learningObjectives: [
      "Distinguish income from the timing of cash available to meet costs.",
      "Explain why a monthly income total does not show the date money can be used.",
      "State the boundary and period for a household cash-flow calculation.",
    ],
    paragraphs: [
      "Income describes money or benefits received or expected from identified sources; cash flow describes when money becomes available and when it leaves. These ideas are related but not interchangeable. A household may report a stable monthly income and still face a shortage if rent is due before a deposit arrives. A cash-flow schedule adds dates and a starting balance to the income and cost totals. It can expose a timing mismatch without claiming that the household's overall annual income is inadequate or that a specific account will permit a negative balance.",
      "For a household budget, distinguish gross income from take-home income. Gross pay is before payroll deductions; take-home pay is the amount deposited or paid after those deductions. A cash plan should use the amount that is actually expected to become available, while long-term analysis may need gross amounts for a different question. Do not mix the two in one total. If the household receives cash, benefits, reimbursements, or self-employment revenue, document what counts as accessible funds for the chosen purpose and what costs must be paid before any net amount is available.",
      "The CFPB's Your Money, Your Goals toolkit lists an income and benefits tracker and a cash-flow budget tool as separate resources. That division supports a practical process: record the source and expected amount, then place it on the date it may be available. The tool names do not guarantee that any particular benefit or paycheck is confirmed. A learner should verify eligibility, payment status, deposit timing, and any restrictions from the current official source that applies to the case. A past payment is evidence of a past event, not proof every future payment will match.",
      "Choose the time horizon before adding figures. A week, calendar month, pay cycle, and year answer different questions. A monthly average can help compare annual resources with recurring costs, but it can hide which days have deposits. A pay-period schedule can show timing but may omit an annual bill. For a useful household plan, retain the dates needed for the near-term decision and a longer view for periodic costs. Label any average clearly so it is not mistaken for a deposit that will arrive on a specific day.",
      "A cash-flow calculation also needs an account boundary. Is the plan about all money a household can access, one checking account, or cash designated for one purpose? Are transfers between accounts counted as uses, or only purchases and payments outside the boundary? Either convention can work if it is stated and applied once. If a savings reserve is excluded from daily cash, show it separately rather than silently treating it as available. This scope rule helps prevent double counting and makes a calculated shortfall interpretable.",
    ],
    definitions: [
      { term: "Income", explanation: "Money or benefits received or expected from a stated source during a defined period." },
      { term: "Cash flow", explanation: "The dated movement of accessible funds into and out of a defined household or account boundary." },
      { term: "Take-home pay", explanation: "Pay remaining after deductions and expected to be received, subject to the stated date and evidence." },
    ],
    tables: [{
      title: "Two views of household money",
      headers: ["View", "Main question", "Useful inputs"],
      rows: [
        ["Income total", "How much is expected during this period?", "Source, net amount, period, confidence"],
        ["Cash-flow schedule", "When will funds be available for each use?", "Opening balance, deposit dates, due dates"],
        ["Account boundary", "Which funds are included as available?", "Accounts or cash included, transfers, restrictions"],
      ],
    }],
    exercise: "Choose a fictional planning period and define whether the exercise covers one account or all accessible household funds. List two income sources and state what would verify amount, date, and availability for each.",
    references: [references.cfpbToolkit, references.cfpbIncomeBenefitsTracker, references.cfpbCashFlowBudget],
  },
  {
    id: "",
    title: "Record sources, timing, and confidence",
    editorialStatus: "research_completed",
    learningObjectives: [
      "Classify income entries by source, amount, timing, and confidence.",
      "Distinguish recurring income from one-time or uncertain receipts.",
      "Identify records that can verify an income assumption without overclaiming.",
    ],
    paragraphs: [
      "An income entry should identify its source, expected net amount, date, frequency, and evidence status. “Paycheck” is not enough if the amount varies or the date is uncertain. A current pay statement can show a recent net amount; a schedule or employer notice may support an expected pay date; the actual deposit record confirms what arrived. Each record has a different scope. Keep those distinctions visible instead of combining all figures into one line labeled “monthly income.” The method makes later comparisons more precise without implying certainty where none exists.",
      "Classify income by its pattern. Regular wages may recur on a schedule; variable wages may change with hours or commissions; self-employment receipts can vary and may have related business costs; a benefit or support payment can depend on current eligibility and payment rules; a refund or gift may be one-time. These categories are prompts for verification, not legal determinations. In particular, do not treat gross self-employment receipts as household cash available before relevant operating costs, taxes, or other obligations have been accounted for under the learner's chosen scope.",
      "The CFPB toolkit's income and benefits tracker is a structured educational aid for recording income sources. Its presence does not verify a learner's benefit eligibility or establish local rules. When a payment depends on a public program, consult the current agency responsible for that program and note the relevant date. When a payment depends on a work schedule, check a current employer record or pay history. If the evidence is unavailable, mark the value as an estimate and test an alternative rather than filling the gap with a guessed amount.",
      "Confidence is not the same as desirability. A likely deposit can still be delayed; a high recent payment may not recur; a confirmed gross amount may not equal spendable net funds. A practical worksheet can use labels such as confirmed for a date, recurring but variable, estimated, one-time, or unknown. The labels should reflect the evidence and be updated when new information appears. Do not convert a hopeful estimate into confirmed income just because a budget needs the money to balance. That would make the spreadsheet look complete while hiding its main risk.",
      "Use only information needed for the planning decision. An educational exercise can use fictional amounts and source descriptions without names, account numbers, login details, or full benefit documents. If a real person uses private records, store them securely and share only with appropriate consent. A classroom instructor should not require learners to disclose income or household status. These safeguards matter because financial information can expose people to fraud, coercion, or embarrassment. The budget should help someone understand choices, not create unnecessary collection of sensitive data.",
    ],
    definitions: [
      { term: "Recurring income", explanation: "A source expected to repeat on a pattern, while its amount or timing may still change." },
      { term: "One-time receipt", explanation: "A payment that should not be assumed to recur unless evidence supports another payment." },
      { term: "Evidence status", explanation: "A label showing whether an income amount or date is confirmed, estimated, variable, one-time, or unknown." },
    ],
    examples: [{
      title: "Separate a source from its confidence",
      illustrative: true,
      steps: [
        "A fictional worker received $900 net on the last pay date.",
        "A current schedule lists another pay date, but the next net amount may change with hours.",
        "Record the date as scheduled and the amount as variable until a current record supports a tighter estimate.",
        "Create a lower-income scenario if the near-term decision depends on the uncertain amount.",
      ],
      conclusion: "A source can be recurring while its next amount remains uncertain.",
    }],
    exercise: "For three fictional inflows, record source, net amount, date, frequency, evidence status, and one item that could change the estimate.",
    references: [references.cfpbToolkit, references.cfpbIncomeBenefitsTracker],
  },
  {
    id: "",
    title: "Translate pay frequency without losing dates",
    editorialStatus: "research_completed",
    learningObjectives: [
      "Calculate an annual and average monthly amount from a stated biweekly payment.",
      "Explain why an average monthly figure is not a dated deposit forecast.",
      "Choose a method suited to the cash-flow question being asked.",
    ],
    paragraphs: [
      "Pay frequency affects both totals and timing. Suppose a fictional worker receives $800 net every two weeks. If the schedule truly includes 26 payments in a year, the arithmetic annual total is $800 multiplied by 26, or $20,800. Dividing by 12 gives an average of about $1,733.33 per calendar month. This average is useful for some long-range comparisons, but it does not mean $1,733.33 will arrive each month. A real calendar can have two paydays in many months and three in some months, with different dates.",
      "For a specific month, list the actual expected paydays rather than multiplying the average by one. If the fictional month contains two $800 deposits, expected deposits for that month are $1,600. If another month contains three deposits, its dated total may be $2,400 under the same assumed net amount. The annual total remains tied to the stated 26-payment schedule, while the monthly distribution varies. A cash-flow calendar should show the dates; an annual budget can separately report the average. Keep both views, and label which one is being used.",
      "Weekly pay has a similar issue. If a fictional take-home payment is $500 each week for 52 weeks, the arithmetic annual amount is $26,000 and the average monthly amount is about $2,166.67. Yet most calendar months do not contain exactly 4.333 paydays. A learner who needs to know whether a bill due on the fifth can be paid must use the dated sequence, not the annual average. A learner comparing broad annual resources may use the annual figure, but must state assumptions about paid weeks and interruptions.",
      "Pay frequencies also differ from twice-monthly schedules. “Every two weeks” typically counts 26 periods in a year, while “twice a month” counts 24 scheduled payments. Do not assume one phrase means the other. The actual employer schedule and deposit record matter. The arithmetic illustration does not establish a jurisdictional payroll rule; it shows why the pay pattern needs to be identified. Where a schedule changes because of holidays or employer policy, use the current notice and treat the date as uncertain until confirmed.",
      "A useful choice is to match the calculation to the decision. For month-end affordability, compare the period's expected net inflows with costs in that same period. For a bill-date question, place each expected deposit and bill on a calendar. For an annual goal, calculate annual resources and periodic costs using stated assumptions. When income varies, test a lower or delayed scenario rather than treating a favorable average as guaranteed. The CFPB toolkit contains income tracking and cash-flow resources; those templates help organize the records but do not validate the assumptions supplied by the learner.",
    ],
    formulas: [{
      expression: "Average monthly amount = payment per period × periods per year ÷ 12",
      explanation: "This arithmetic average can support long-range comparison but must not replace actual dates in a near-term cash-flow schedule.",
      variables: [
        { symbol: "payment per period", meaning: "The stated net amount for one pay period in the example." },
        { symbol: "periods per year", meaning: "The stated count of pay periods used in the annual assumption." },
      ],
      workedCalculation: "$800 × 26 ÷ 12 ≈ $1,733.33 average monthly; two actual deposits in a particular month total $1,600.",
    }],
    tables: [{
      title: "Average and dated views",
      headers: ["View", "Example using $800 biweekly net pay", "Use"],
      rows: [
        ["Annual arithmetic", "$800 × 26 = $20,800", "Longer-range comparison under the 26-payment assumption"],
        ["Monthly average", "$20,800 ÷ 12 ≈ $1,733.33", "A labeled average, not a calendar deposit"],
        ["Two-payday month", "$800 × 2 = $1,600", "Actual period total if two deposits are expected"],
        ["Three-payday month", "$800 × 3 = $2,400", "Actual period total if three deposits are expected"],
      ],
    }],
    exercise: "A fictional worker earns $650 net every two weeks under a 26-payment schedule. Calculate the annual arithmetic amount and monthly average; then explain what amount to enter for a particular month with two confirmed paydays.",
    references: [references.cfpbToolkit, references.cfpbIncomeBenefitsTracker, references.cfpbCashFlowBudget],
  },
  {
    id: "",
    title: "Build a dated cash-flow example",
    editorialStatus: "research_completed",
    learningObjectives: [
      "Calculate a dated balance using an opening amount, deposits, and due dates.",
      "Identify the lowest balance even when a period total is positive.",
      "State the assumptions that could change the sequence.",
    ],
    paragraphs: [
      "Use a fictional monthly case: opening available funds are $450; take-home deposits of $800 arrive on days four and eighteen. Planned costs are rent $850 on day one, food $280 split into $140 on days eight and twenty-two, utilities $120 on day ten, transport $90 on day fifteen, phone $60 on day twenty-five, and a debt minimum of $75 on day twenty-seven. The total deposits are $1,600 and total listed costs are $1,475. The period remainder is positive $125, and the estimated ending amount is $575 after adding the opening $450.",
      "Now sequence the events. Start at $450 and subtract rent of $850 on day one to reach negative $400. Add the first $800 deposit on day four to reach $400. Subtract $140 for food on day eight and $120 for utilities on day ten, leaving $140. Subtract transport of $90 on day fifteen, leaving $50. Add the second $800 deposit on day eighteen to reach $850. The second food amount on day twenty-two leaves $710; phone leaves $650; the debt minimum leaves $575. The lowest modeled balance is negative $400 after rent.",
      "The calculations show how an account can have a positive month-end estimate and still be short before payday. They do not predict whether a bank will approve a transaction, charge a fee, or post events in the simplified order shown. Actual account terms, pending activity, payment processing, and omitted costs are outside the example. Describe negative values as modeled gaps, not as verified overdrafts or debts. To understand an actual situation, check the current available balance and account terms, and verify dates with the relevant payer and provider.",
      "The CFPB's cash-flow budget and bill-calendar materials are educational tools for organizing income and bill dates. They can support a learner's process of listing opening funds, inflows, and due amounts, but they do not prove the scenario inputs. In a real budget, a pay record might support the net amount, a deposit history might help review timing, and a current bill might establish the due date. Use the record that addresses the question and note its date. If evidence conflicts, record the discrepancy rather than silently choosing the more convenient figure.",
      "A sensitivity test changes one assumption at a time. If the first $800 deposit arrives on day eight instead of day four, the rent gap remains, and the balance before the deposit may be lower depending on when the first food expense is paid. If the deposit is $100 lower but arrives on day four, the month-end estimate falls by $100 while the day-one gap is unchanged. The distinction helps identify what a change can and cannot address. A later income amount cannot be treated as available before its date.",
    ],
    examples: [{
      title: "Positive month-end, negative early balance",
      illustrative: true,
      steps: [
        "Period check: $1,600 deposits − $1,475 costs = $125 remainder.",
        "Estimated ending amount: $450 opening funds + $125 = $575.",
        "Date check: $450 opening funds − $850 rent on day one = −$400.",
        "Later deposits restore the modeled amount, but do not erase the earlier timing gap.",
      ],
      conclusion: "The period total and lowest dated balance answer different questions.",
    }],
    exercise: "Recreate the running balance through day fifteen. Then reduce the first deposit by $100 and calculate the new balance after day fifteen and the revised month-end estimate.",
    references: [references.cfpbToolkit, references.cfpbIncomeBenefitsTracker, references.cfpbCashFlowBudget],
  },
  {
    id: "",
    title: "Practice, explain, and update the cash-flow plan",
    editorialStatus: "research_completed",
    learningObjectives: [
      "Create a cash-flow worksheet that distinguishes dates, amounts, and evidence status.",
      "Explain what a scenario changes and what remains uncertain.",
      "Use current source material to check income and payment assumptions.",
    ],
    paragraphs: [
      "A useful worksheet has one line per dated event and columns for date, source or purpose, amount, confidence, and running balance. Start with the opening amount, add only funds expected to be available on the stated date, and subtract each planned payment once. Keep a separate list of periodic costs and longer-term goals if they do not occur in the immediate schedule. This structure makes a missing payment or duplicate entry easier to spot. It also lets a reader identify whether an amount is confirmed, estimated, variable, or unknown.",
      "When income varies, avoid presenting a single average as a guarantee. A learner can compare a baseline with a lower-income or delayed-deposit scenario and then ask which expenses or dates are affected. The alternative is a planning test, not a forecast. If a benefit payment is part of the scenario, current agency information may be needed to understand its timing and conditions. If a paycheck is involved, verify the schedule and net amount. Do not count an unreceived tax refund, credit limit, or possible loan as ordinary available income.",
      "A review should compare the plan with observed deposits and payments after they happen. If an amount differs, update the source record and explain whether the change came from timing, a new bill, variable use, or a previous estimate. Do not assume that one unusually high or low month defines the future. If the reason is not known, leave it unresolved and show how the calculation changes under more than one plausible value. This is more transparent than changing the number without a note.",
      "Use ChatGPT as an aid for organizing questions, summarizing a method, or checking arithmetic, not as a primary source for benefit rules or bank terms. Verify factual claims against current official materials such as the CFPB's income tracker and cash-flow tools, the relevant public agency, and the household's own current records. The FDIC's Money Smart program provides financial education resources, but its general purpose does not determine individual eligibility or legal rights. Cite the source used and identify whether it applies to the household's location and question.",
      "The conclusion should state the period, account boundary, total expected inflows, planned outflows, lowest dated balance, ending estimate, and assumptions. For the case above, it would report a $575 estimated ending amount and a negative $400 low after day-one rent. Then it would say that actual dates, account processing, and omitted costs need verification. A responsible cash-flow plan does not promise a solution; it helps the household see timing and prepare the next evidence-based decision. Keep private details secure and seek qualified local help when the issue goes beyond a learning exercise.",
    ],
    tables: [{
      title: "Cash-flow review checklist",
      headers: ["Check", "Question", "Evidence or note"],
      rows: [
        ["Scope", "Which period and balances are included?", "Dates and account boundary"],
        ["Income", "What amount and date are supported?", "Source, net amount, confidence"],
        ["Payments", "What is due and when?", "Current bill or agreement"],
        ["Sequence", "What is the lowest dated balance?", "Running calculation"],
        ["Uncertainty", "What could change the result?", "Alternative scenario and next record"],
      ],
    }],
    exercise: "Build a one-month cash-flow worksheet for a fictional household with two income dates and six dated costs. Report the lowest balance, ending estimate, evidence status for each inflow, and one limitation.",
    references: [references.cfpbToolkit, references.cfpbIncomeBenefitsTracker, references.cfpbCashFlowBudget, references.fdicMoneySmart],
  },
];

const incomeCashFlowQuestions: Omit<LessonQuestion, "id">[] = [
  {
    type: "multiple-choice",
    prompt: "What does a dated cash-flow schedule add to an income total?",
    options: [
      "The timing of inflows and outflows relative to an opening balance",
      "A guarantee that all expected money will arrive",
      "A legal conclusion about every bill",
      "An automatic estimate of gross pay",
    ],
    answer: "The timing of inflows and outflows relative to an opening balance",
    explanation: "Cash flow tracks when money is expected to be available and when it is planned to leave; it does not guarantee future events.",
  },
  {
    type: "multiple-choice",
    prompt: "Which figure is generally the relevant income input for a near-term cash budget?",
    options: [
      "The take-home amount expected to be available",
      "Gross pay before deductions, without adjustment",
      "A credit limit",
      "An unconfirmed possible refund",
    ],
    answer: "The take-home amount expected to be available",
    explanation: "A near-term cash plan focuses on the amount expected to be received, while identifying uncertainty and the expected date.",
  },
  {
    type: "true-false",
    prompt: "A past deposit record proves the next deposit will have the same amount and date.",
    answer: false,
    explanation: "A past record supports a past event. Future amounts and timing should be checked against current schedules and evidence.",
  },
  {
    type: "number",
    prompt: "A fictional worker receives $800 net every two weeks for 26 periods. What is the annual arithmetic total?",
    answer: 20800,
    explanation: "$800 × 26 = $20,800 under the stated 26-payment assumption.",
  },
  {
    type: "multiple-choice",
    prompt: "What is the best use of the $1,733.33 average monthly amount from $800 biweekly pay?",
    options: [
      "A labeled average for long-range comparison, not a promised monthly deposit",
      "The exact deposit expected every calendar month",
      "A replacement for checking pay dates",
      "A guaranteed account balance",
    ],
    answer: "A labeled average for long-range comparison, not a promised monthly deposit",
    explanation: "The annualized average does not show the number or dates of deposits in a particular calendar month.",
  },
  {
    type: "number",
    prompt: "In the dated case, what is the total planned cost amount?",
    answer: 1475,
    explanation: "$850 rent + $280 food + $120 utilities + $90 transport + $60 phone + $75 debt minimum = $1,475.",
  },
  {
    type: "number",
    prompt: "The case has $1,600 in deposits and $1,475 in costs. What is its period remainder?",
    answer: 125,
    explanation: "$1,600 − $1,475 = $125 before including opening funds.",
  },
  {
    type: "number",
    prompt: "With $450 opening funds and a $125 period remainder, what is the estimated ending amount?",
    answer: 575,
    explanation: "$450 + $125 = $575 under the stated inputs.",
  },
  {
    type: "number",
    prompt: "After $850 rent is subtracted from the $450 opening amount on day one, what is the modeled balance?",
    answer: -400,
    explanation: "$450 − $850 = −$400 in the simplified sequence; this is not a statement about actual bank processing.",
  },
  {
    type: "multiple-choice",
    prompt: "Which source should be used to verify a current benefit payment's eligibility and date?",
    options: [
      "The current official agency responsible for that benefit",
      "An AI-generated answer by itself",
      "A credit-card advertisement",
      "A past deposit with no current program information",
    ],
    answer: "The current official agency responsible for that benefit",
    explanation: "Program conditions and dates should be verified with the current authority; AI can help organize research but is not the authority.",
  },
];

export const authoredHouseholdIncomeCashFlowLesson = {
  courseId: "financial-literacy-household-budget-design",
  lessonId: incomeCashFlowLessonId,
  language: "en" as const,
  pages: incomeCashFlowPages.map((page, index) => ({
    ...page,
    id: `${incomeCashFlowLessonId}-authored-page-${index + 1}-en`,
  })) as [LessonPage, LessonPage, LessonPage, LessonPage, LessonPage],
  questions: incomeCashFlowQuestions.map((question, index) => ({
    ...question,
    id: `${incomeCashFlowLessonId}-authored-en-q${index + 1}`,
  })),
};

const cashFlowCalendarLessonId = "household-budget-design-chapter-2-lesson-2";

const cashFlowCalendarPages: LessonPage[] = [
  {
    id: "",
    title: "Model each dated event, not just a monthly total",
    editorialStatus: "research_completed",
    learningObjectives: [
      "Represent household inflows and outflows as dated events within a defined planning boundary.",
      "Explain how a positive period total can coexist with an earlier modeled cash gap.",
      "Distinguish a planning estimate from an account balance or transaction record.",
    ],
    paragraphs: [
      "A cash-flow calendar turns a period budget into an ordered series of events. Each entry has a date or date range, a source or purpose, an amount, and an evidence status. The starting balance is listed before the first event. Expected deposits increase the modeled balance on their expected availability date; planned costs reduce it on the date they are expected to leave the defined boundary. This sequence answers a different question from the monthly total: not only whether listed income exceeds listed costs over the period, but whether resources appear available at each point in time.",
      "Suppose a fictional household starts a month with $300, expects two net deposits of $700 on days five and nineteen, and lists costs totaling $1,250. The period arithmetic is $1,400 in deposits minus $1,250 in costs, leaving $150 before the opening amount. The estimated month-end amount is therefore $450. Those totals do not show whether the day-one rent payment can be covered. If $800 is due on day one, the simple model falls from $300 to negative $500 before the first expected deposit. A later positive ending estimate does not erase the earlier timing gap.",
      "The term “negative modeled balance” describes arithmetic under stated assumptions. It does not prove that a real account will allow a transaction, become overdrawn, charge a fee, or post events in the order shown. Provider processing rules, pending transactions, account restrictions, and payment methods can change what is actually available. A learner should keep the model separate from account records and avoid treating the example as a forecast. When a real decision depends on an account, verify its current available balance and relevant terms directly with the provider.",
      "A useful calendar needs a boundary. It may cover one account, cash held for a purpose, or funds the household has chosen to count as accessible across multiple accounts. State which one it represents. If money is moved between two included accounts, treat the transfer consistently so the same funds are not counted as both an outflow and an inflow in the combined view. If a reserve is excluded from daily spending, keep it outside the running balance and explain why. Different boundaries can be valid, but they produce different interpretations.",
      "The CFPB's Your Money, Your Goals materials include both a bill calendar and a cash-flow budget tool. Their separate formats reinforce the value of recording due dates and arranging money events in sequence. They are educational worksheets, not proof of anyone's income or a promise about payment processing. A learner can use a fictional case to practice the method, then identify which current records would be needed for a real estimate. The essential discipline is to show the period, opening amount, event dates, assumptions, and limitations alongside the final number.",
    ],
    definitions: [
      { term: "Cash-flow event", explanation: "A dated expected inflow or outflow included in a stated household or account model." },
      { term: "Opening balance", explanation: "The amount assumed available at the start of the modeled period, within the defined boundary." },
      { term: "Period total", explanation: "The sum of inflows minus outflows across a period; it does not by itself show the balance on each date." },
    ],
    tables: [{
      title: "What totals and calendars tell you",
      headers: ["View", "Question", "What it cannot establish alone"],
      rows: [
        ["Period arithmetic", "Do listed inflows exceed listed outflows over the whole period?", "Whether funds arrive before each due date"],
        ["Dated running balance", "How does the modeled amount change after each event?", "Actual posting, account permission, or provider fees"],
        ["Account record", "What has the provider recorded or currently made available?", "Whether future estimates will occur as planned"],
      ],
    }],
    exercise: "Using fictional figures, define a one-month boundary, opening amount, two deposit dates, and four cost dates. Calculate both the period remainder and lowest dated modeled balance, then explain why they answer different questions.",
    references: [references.cfpbToolkit, references.cfpbCashFlowBudget, references.cfpbBillCalendar],
  },
  {
    id: "",
    title: "Build a calendar from dated evidence",
    editorialStatus: "research_completed",
    learningObjectives: [
      "Organize expected deposits, bills, and variable costs into chronological order.",
      "Record the source and uncertainty of each date and amount.",
      "Avoid double counting transfers and costs split across multiple dates.",
    ],
    paragraphs: [
      "Begin with the planning period and opening amount, then list each expected inflow and each planned outflow as a separate event. Record the date, amount, description, source or document, and confidence. A pay schedule may support an expected payday; a deposit history can confirm earlier deposits; a current bill or agreement may show an amount and due date. These records answer different questions. Mark a future event as estimated or scheduled when its date or amount is not confirmed, and revise the label when stronger evidence becomes available.",
      "Sort events chronologically and decide how to handle events on the same day. If only the date is known, do not invent an exact order; show the uncertainty or calculate a conservative sequence for learning purposes. A payment date may differ from the date a person initiates a payment, and a deposit expectation may differ from provider-available funds. The exact difference depends on payment systems, institutions, location, and account terms. A simple worksheet should therefore label dates as expected and direct users to verify timing with the payer or provider when it matters.",
      "Variable costs need a clear method too. If a household expects groceries to be purchased across a month, it can enter individual expected shopping dates, use a weekly planning allowance, or show an estimated range. Do not enter a monthly total and then add the same purchases again as dated items. If the total estimate is $360 and the plan spreads it into four $90 weekly events, the four events together already represent $360. A note should state that this is a planning pattern, not a record of what has been spent.",
      "Transfers require an explicit rule. In a one-account model, moving $100 to an excluded savings account may be treated as leaving the modeled boundary. In a combined model that includes both accounts, the same transfer is internal and should not be counted as a household expense. If the destination is a restricted reserve, a learner might track it separately instead of treating it as available for routine bills. The choice depends on the planning question; consistency prevents the calculation from losing or creating money on paper.",
      "Use the CFPB bill calendar as a prompt to gather due dates, then compare it with the cash-flow budget worksheet to place available funds and costs on a sequence. Avoid copying old dates without checking whether they still apply. A recurring bill may change, a payment may be rescheduled, and a deposit can vary. When information is missing, show the gap rather than silently filling it. For classroom work, fictional entries allow practice without asking learners to reveal private income, account numbers, benefit status, or household documents.",
    ],
    examples: [{
      title: "Avoid double counting a weekly cost",
      illustrative: true,
      steps: [
        "A fictional monthly food estimate is $360.",
        "The calendar allocates four weekly events of $90 each.",
        "The dated events total $360, so the $360 monthly estimate is a summary, not a fifth outflow.",
        "If actual spending differs, update the estimate and note the reason rather than counting both versions.",
      ],
      conclusion: "Summary totals and their dated components must represent the same dollars only once.",
    }],
    exercise: "Create a six-row event list with at least two income events, three bills, and one variable-cost estimate. For each row, record date, amount, evidence source, confidence, and whether it is an actual or planned event.",
    references: [references.cfpbToolkit, references.cfpbBillCalendar, references.cfpbCashFlowBudget],
  },
  {
    id: "",
    title: "Calculate and interpret the running balance",
    editorialStatus: "research_completed",
    learningObjectives: [
      "Apply a consistent running-balance calculation to a dated event list.",
      "Identify the lowest modeled amount and the event that produces it.",
      "Reconcile a calendar's final amount with period totals and the opening balance.",
    ],
    paragraphs: [
      "A running balance is calculated by starting with the opening amount and applying each dated event once in the chosen order. For an inflow, add the amount; for an outflow, subtract it. Write the new balance after every event, not just at month end. This makes arithmetic errors and low points visible. A compact formula is: new modeled balance equals prior modeled balance plus the current inflow minus the current outflow. If an event contains only an inflow, its outflow is zero; if it contains only an outflow, its inflow is zero.",
      "Consider a fictional schedule with $500 opening funds, a $900 rent payment on day two, a $1,000 deposit on day six, and a $250 utility payment on day ten. The model moves from $500 to negative $400 after rent, then to $600 after the deposit, then to $350 after utilities. The lowest modeled point is negative $400 immediately after rent. This does not claim that a real provider will permit or record a negative balance; it identifies a timing concern in the assumptions that should be verified before someone relies on the schedule.",
      "The calendar should reconcile to the period arithmetic. Here, total inflows are $1,000 and outflows are $1,150, so net period movement is negative $150. Adding the $500 opening amount gives an ending estimate of $350, the same result as the last running balance. If the two results disagree, check for a missed event, a duplicated entry, an arithmetic error, or a mismatch in the boundary. Reconciliation is a useful quality check; it does not validate whether the assumed amounts or dates are true.",
      "When two events share a date, their ordering may affect the lowest value even if their combined daily effect is unchanged. If a deposit and bill are both dated the fifteenth but exact availability and processing order are unknown, a single sequence may imply more certainty than the evidence supports. Show both possible orders, use a clearly labeled conservative assumption, or report that the same-day low cannot be resolved from the available information. The appropriate method depends on the decision and the records that can be checked.",
      "Report at least three outcomes separately: net period movement, estimated ending amount, and lowest dated modeled amount. The first is inflows minus outflows; the second adds that movement to the opening amount; the third scans the intermediate balances. A positive month-end estimate may coexist with a negative low, while a positive low does not prove that every transaction is guaranteed. Clear labels stop a reader from confusing a budget result with an account promise or professional advice.",
    ],
    formulas: [{
      expression: "Ending estimate = opening amount + total inflows − total outflows",
      explanation: "This period-level check should match the final running balance when the event list, boundary, and arithmetic are consistent.",
      variables: [
        { symbol: "opening amount", meaning: "The modeled starting funds within the chosen boundary." },
        { symbol: "total inflows", meaning: "The sum of included expected funds for the period." },
        { symbol: "total outflows", meaning: "The sum of included expected uses for the period." },
      ],
      workedCalculation: "$500 + $1,000 − $1,150 = $350 estimated ending amount; the dated sequence reaches $350 after the final listed event.",
    }],
    tables: [{
      title: "Fictional dated sequence",
      headers: ["Event", "Change", "Running amount"],
      rows: [
        ["Opening amount", "—", "$500"],
        ["Day 2 rent", "−$900", "−$400"],
        ["Day 6 deposit", "+$1,000", "$600"],
        ["Day 10 utilities", "−$250", "$350"],
      ],
    }],
    exercise: "Starting with $620, apply a $780 bill on day one, a $900 deposit on day five, and a $160 cost on day seven. Report the lowest and ending modeled amounts, then reconcile the ending figure against total inflows and outflows.",
    references: [references.cfpbCashFlowBudget, references.cfpbBillCalendar, references.cfpbToolkit],
  },
  {
    id: "",
    title: "Represent uncertainty without pretending to forecast",
    editorialStatus: "research_completed",
    learningObjectives: [
      "Separate confirmed past facts from expected or estimated future events.",
      "Test how a changed amount or date affects the modeled low point.",
      "Describe what a scenario can and cannot establish.",
    ],
    paragraphs: [
      "A cash-flow calendar is only as dependable as its inputs. Past transactions can document what occurred; current schedules and bills may support future expectations; estimates fill gaps when no precise evidence exists. Use distinct labels for actual, scheduled, estimated, variable, and unknown entries. An expected amount is not confirmed merely because it makes the budget balance. If a payment depends on eligibility, work hours, provider action, or another person's decision, identify the dependency and check the current authoritative source that applies.",
      "Scenario testing changes one assumption at a time so the effect can be interpreted. Suppose a baseline uses a $900 deposit on day five. A delayed scenario moves that deposit to day eight while keeping other inputs fixed. The difference between the two running-balance paths isolates the effect of timing under the model. A lower-amount scenario might reduce the deposit to $750 on the original date. Do not change several unrelated values and then attribute the result to one cause; record each scenario's assumptions and compare them to the same baseline.",
      "For example, the fictional sequence in the previous page begins at $620, pays $780 on day one, receives $900 on day five, and pays $160 on day seven. The baseline reaches negative $160 after the first bill, then $740 after the deposit, and $580 after the final cost. If the deposit is delayed until day eight, the modeled amount remains negative $160 through day seven before reaching $740. If instead it arrives on day five at $750, the balance after the final cost is $430. These arithmetic cases reveal which dates or amounts matter; neither predicts actual account activity.",
      "A scenario is not a probability estimate unless the method and evidence justify probabilities. Calling one case “best” or “worst” may also conceal possibilities outside the selected range. Prefer neutral labels such as baseline, delayed-deposit test, or lower-income test, and state why the input was selected. If several values are uncertain, use a small set of transparent cases and describe what remains unknown rather than presenting a single precise number as certain.",
      "The CFPB's bill calendar and cash-flow budget are organizing tools. They do not determine bank posting practices, local benefit eligibility, legal payment rights, or a household's likely future income. Confirm dates with relevant payers and providers, and use current official agency information for program-specific rules. If a decision involves contractual rights, local protections, or immediate financial difficulty, a qualified local adviser or public agency may be more appropriate than a general worksheet. The learning goal is disciplined reasoning, not a guaranteed solution.",
    ],
    examples: [{
      title: "Change one assumption at a time",
      illustrative: true,
      steps: [
        "Baseline: $900 arrives on day five; estimated ending amount is $580.",
        "Delayed test: the same $900 arrives on day eight; total movement is unchanged, but the dated low lasts longer.",
        "Lower-amount test: $750 arrives on day five; the ending estimate falls by $150 to $430.",
        "Label both results as scenarios, not confirmed account outcomes.",
      ],
      conclusion: "Timing and amount affect different parts of a cash-flow result.",
    }],
    exercise: "Take a fictional schedule and produce one delayed-deposit case and one lower-amount case. Keep all other inputs fixed, calculate the changed lowest point or ending amount, and list the evidence needed to replace each assumption.",
    references: [references.cfpbBillCalendar, references.cfpbCashFlowBudget, references.cfpbIncomeBenefitsTracker],
  },
  {
    id: "",
    title: "Review the calendar and communicate its limits",
    editorialStatus: "research_completed",
    learningObjectives: [
      "Reconcile a cash-flow calendar after actual events occur.",
      "Summarize period totals, the lowest modeled point, and key assumptions.",
      "Protect personal information while using the method in learning or practice.",
    ],
    paragraphs: [
      "A calendar should be reviewed as the period unfolds. After a deposit or payment occurs, compare the actual record with the planned entry and note differences in amount, date, or category. Update the remaining schedule using the new information, but preserve enough history to explain what changed. A discrepancy might come from an estimate, a changed bill, an omitted event, or a timing difference. If the reason is not known, say so. Editing a number without a note can make the latest version look certain while hiding why earlier calculations differed.",
      "At the end of the period, compare the opening amount, actual inflows, actual outflows, and ending amount within the same boundary. Do not mix planned and actual numbers in one column without labels. A useful review can have planned, actual, and variance columns, with a brief explanation for material differences. The variance is a description, not automatically a failure or a judgment. Prices, schedules, needs, and access can change. The purpose is to learn which assumptions need adjustment and which evidence would improve the next plan.",
      "A concise conclusion should name the period and boundary, state the expected inflows and outflows, report the lowest dated modeled amount and ending estimate, and identify the assumptions with the greatest uncertainty. It should also distinguish the period total from the date-by-date result. For the fictional $500 example, a fair conclusion is that listed inflows exceed outflows by $150 and the ending estimate is $350, while the modeled low is negative $400 after rent. Actual payment availability and provider processing need verification; the arithmetic is not an account guarantee.",
      "In a classroom or group activity, use invented amounts and avoid requiring anyone to disclose wages, account balances, debts, immigration or benefit status, or family arrangements. Real financial records can contain sensitive identifiers and reveal personal circumstances. If someone chooses to use real documents, minimize what is copied, store it securely, and share it only with appropriate permission. A teacher can assess the reasoning using a fictional scenario rather than collecting personal budgets. Financial education should support agency and dignity.",
      "The CFPB toolkit offers separate materials for bills, income, and cash flow, which can help organize a review. Select a source that matches the question and check its date and applicability. AI tools may help generate questions, explain arithmetic, or organize notes, but they are not authoritative sources for a specific account, benefit, contract, or local rule. Verify factual claims against current official materials and relevant records. A transparent calendar documents what is known, what is assumed, what changed, and what cannot be concluded from the available information.",
    ],
    tables: [{
      title: "Communicate a useful result",
      headers: ["Include", "Example statement"],
      rows: [
        ["Scope and period", "This model covers one fictional checking account for April."],
        ["Period arithmetic", "Listed inflows exceed listed outflows by $150."],
        ["Dated result", "The lowest modeled amount is negative $400 after day-one rent."],
        ["Limit", "Actual availability and payment processing were not verified."],
      ],
    }],
    exercise: "Write a four-sentence conclusion for a fictional cash-flow schedule. Include scope, period, net movement, lowest dated amount, ending estimate, and one limitation without implying a guaranteed outcome.",
    references: [references.cfpbToolkit, references.cfpbBillCalendar, references.cfpbCashFlowBudget, references.fdicMoneySmart],
  },
];

const cashFlowCalendarQuestions: Omit<LessonQuestion, "id">[] = [
  {
    type: "multiple-choice",
    prompt: "What does a dated cash-flow calendar add to a period income-and-cost total?",
    options: [
      "The order and timing of expected events relative to an opening amount",
      "Proof that each expected deposit will arrive",
      "A guarantee about account processing",
      "A determination of the household's legal rights",
    ],
    answer: "The order and timing of expected events relative to an opening amount",
    explanation: "The calendar models dates and sequence; it does not verify future events, provider decisions, or legal outcomes.",
  },
  {
    type: "true-false",
    prompt: "A positive estimated month-end amount proves that every earlier bill can be paid on its due date.",
    answer: false,
    explanation: "A positive ending estimate can coexist with a negative modeled balance before a later deposit arrives.",
  },
  {
    type: "multiple-choice",
    prompt: "Which label best describes an expected future deposit that has not yet been confirmed?",
    options: ["Estimated or scheduled, with its source noted", "Actual", "Guaranteed", "A completed transaction"],
    answer: "Estimated or scheduled, with its source noted",
    explanation: "Future events should not be labeled actual until they occur; the source and uncertainty should remain visible.",
  },
  {
    type: "number",
    prompt: "With $300 opening funds and an $800 bill on day one, what is the modeled amount immediately after the bill?",
    answer: -500,
    explanation: "$300 − $800 = −$500 under the simplified assumptions.",
  },
  {
    type: "multiple-choice",
    prompt: "In a combined model that includes both accounts, how should a transfer between those included accounts normally be treated?",
    options: [
      "As an internal transfer, counted consistently rather than as new household income or spending",
      "As income in the receiving account and a separate household cost in the sending account",
      "As a guaranteed increase in total household funds",
      "As an event that should always be omitted from records",
    ],
    answer: "As an internal transfer, counted consistently rather than as new household income or spending",
    explanation: "Within a combined boundary, the transfer moves funds between included accounts and should not create or remove money from the total.",
  },
  {
    type: "number",
    prompt: "In the running-balance example, what is the modeled ending amount after $500 opening funds, $1,000 inflows, and $1,150 outflows?",
    answer: 350,
    explanation: "$500 + $1,000 − $1,150 = $350.",
  },
  {
    type: "number",
    prompt: "In that same sequence, what is the lowest modeled amount after the $900 day-two rent payment?",
    answer: -400,
    explanation: "$500 − $900 = −$400 before the day-six deposit.",
  },
  {
    type: "multiple-choice",
    prompt: "Two events share a date, but their actual order is unknown. What should the learner do?",
    options: [
      "Show the uncertainty or compare possible sequences rather than inventing a precise order",
      "Choose the order that produces the most reassuring result",
      "Treat the deposit as available at midnight without evidence",
      "Ignore both events",
    ],
    answer: "Show the uncertainty or compare possible sequences rather than inventing a precise order",
    explanation: "When evidence cannot establish sequence, the model should disclose that limitation rather than imply certainty.",
  },
  {
    type: "true-false",
    prompt: "A scenario that delays a deposit can identify the effect of timing under its assumptions, but it does not predict actual provider processing.",
    answer: true,
    explanation: "Scenario analysis is a conditional calculation; it is not evidence that the tested event will occur or that a provider will process it in a particular way.",
  },
  {
    type: "multiple-choice",
    prompt: "Which information belongs in a clear cash-flow conclusion?",
    options: [
      "Period and boundary, net movement, lowest dated amount, ending estimate, and key limits",
      "Only a month-end total",
      "A promise that all future payments will clear",
      "Personal account numbers and login credentials",
    ],
    answer: "Period and boundary, net movement, lowest dated amount, ending estimate, and key limits",
    explanation: "These details make the result interpretable while preserving uncertainty and avoiding unnecessary sensitive information.",
  },
];

export const authoredHouseholdCashFlowCalendarLesson = {
  courseId: "financial-literacy-household-budget-design",
  lessonId: cashFlowCalendarLessonId,
  language: "en" as const,
  pages: cashFlowCalendarPages.map((page, index) => ({
    ...page,
    id: `${cashFlowCalendarLessonId}-authored-page-${index + 1}-en`,
  })) as [LessonPage, LessonPage, LessonPage, LessonPage, LessonPage],
  questions: cashFlowCalendarQuestions.map((question, index) => ({
    ...question,
    id: `${cashFlowCalendarLessonId}-authored-en-q${index + 1}`,
  })),
};

const cashFlowWorkedApplicationLessonId = "household-budget-design-chapter-2-lesson-3";

const cashFlowWorkedApplicationPages: LessonPage[] = [
  {
    id: "",
    title: "Define a realistic fictional case and its boundaries",
    editorialStatus: "research_completed",
    learningObjectives: [
      "Set a clear period and account boundary before calculating household cash flow.",
      "Separate evidence-based case inputs from assumptions and planned events.",
      "Explain why a worked case is an illustration rather than a forecast or personal recommendation.",
    ],
    paragraphs: [
      "This worked application uses a fictional household and a 25-day planning window. Its opening amount is $500 within one defined spending account. The case expects a $1,200 take-home paycheck on day five, a $350 net freelance receipt on day twelve, and a $300 part-time payment on day twenty. The word “net” means these fictional amounts are already the amounts treated as available in this exercise; the case does not teach tax treatment or prove when a real payment will clear. The learner will compare each dated inflow with a short list of planned uses.",
      "The planned outflows are rent of $700 on day one, food of $150 on day four and another $150 on day eighteen, utilities of $130 on day eight, a phone bill of $60 on day ten, transport of $80 on day thirteen, insurance of $100 on day sixteen, and a debt minimum of $75 on day twenty-four. These entries total $1,445. The dates and values are invented to practice a method; they are not typical amounts, recommended allocations, or an account statement. A real plan would need current documents and the learner's own chosen boundary.",
      "The question is not whether this household is “good” or “bad” at managing money. The exercise asks whether the listed amount at the end of the window conceals an earlier gap, and how changing evidence affects the result. A period total can show whether inflows exceed outflows overall, while a chronological schedule can show when a shortfall appears. Neither calculation establishes legal obligations, provider processing, benefit eligibility, or whether the household has other accessible funds outside the chosen account.",
      "The CFPB's Your Money, Your Goals toolkit separates resources for tracking income and benefits, bills, and cash flow. That structure is useful for organizing an exercise: one record describes the expected source and amount, another helps track due dates, and a cash-flow view sequences them. The toolkit is an educational resource, not proof that the fictional inputs are accurate. For an actual decision, use current records that answer the relevant question and consult the responsible institution or public agency for applicable rules.",
      "Before calculating, write down the period, opening amount, included account, and what counts as an event. Transfers to another account are excluded from this single-account case unless explicitly added as an outflow; a payment is entered once, on its planned date. The three inflows are assumptions until their amounts and availability dates are supported. These labels help distinguish a transparent practice example from a claim about a real household. They also give another learner enough information to check the arithmetic without collecting private documents.",
    ],
    definitions: [
      { term: "Planning boundary", explanation: "The accounts, cash, period, and event types intentionally included in a calculation." },
      { term: "Net inflow", explanation: "An amount treated as available to the model after the exercise's stated deductions or costs." },
      { term: "Illustrative case", explanation: "A fictional scenario designed to teach a method, not to predict or recommend an individual's outcome." },
    ],
    tables: [{
      title: "Fictional case inputs",
      headers: ["Item", "Amount", "Date", "Status in this exercise"],
      rows: [
        ["Opening amount", "$500", "Start", "Assumed available"],
        ["Take-home paycheck", "$1,200", "Day 5", "Expected, not a real deposit"],
        ["Net freelance receipt", "$350", "Day 12", "Expected, not a real receipt"],
        ["Part-time payment", "$300", "Day 20", "Expected, not a real deposit"],
        ["Listed outflows", "$1,445", "Days 1–24", "Planned fictional costs"],
      ],
    }],
    exercise: "Write the period, boundary, opening amount, and evidence status for a fictional household. Choose three inflows and five costs; mark which are observed facts, estimates, or future plans.",
    references: [references.cfpbToolkit, references.cfpbIncomeBenefitsTracker, references.cfpbCashFlowBudget],
  },
  {
    id: "",
    title: "Classify the events before adding them",
    editorialStatus: "research_completed",
    learningObjectives: [
      "Distinguish confirmed historical events from future expected income and costs.",
      "Use consistent categories and event dates without double counting.",
      "Identify records that could support an amount, date, or payment status.",
    ],
    paragraphs: [
      "The first step is to classify each entry as an opening amount, income event, planned cost, or transfer. Then mark whether it is historical, confirmed for a future date, estimated, variable, or unknown. A recent pay record may show a past take-home amount; a current work schedule may support an expected payday; the actual account entry can confirm a deposit that occurred. None of these sources automatically establishes the next amount and date. The exercise deliberately treats all future entries as expected so the learner can practice retaining uncertainty.",
      "Income sources may behave differently. A paycheck may have a relatively regular schedule while its net amount changes with hours or deductions. Freelance income may be irregular and could require separate business costs before a net household amount is known. A part-time payment may depend on shifts worked and a payer's schedule. These descriptions do not establish local payroll or tax rules; they are prompts to ask what evidence supports the number and when it may be available. In the fictional case, amounts are already defined as net to keep the arithmetic within scope.",
      "For expenses, use the date an amount is planned to affect the selected boundary, not just a monthly category total. The food estimate is represented as two $150 events; together they equal $300. Do not then subtract an additional $300 monthly food amount. Likewise, do not list rent once as a $700 cost and again as a $700 cash event. A summary row can help reconciliation, but it should be clearly identified as a total rather than another transaction.",
      "Transfers depend on the chosen boundary. If the schedule covers only a spending account and $100 is moved into an excluded reserve, the movement may be shown leaving that account. If both accounts are included in a household-wide model, the transfer is internal and should not be counted as a household expense and new income. Either convention can be useful for different questions. Write the convention once and apply it consistently so a transfer does not create or erase funds in the combined calculation.",
      "The CFPB income and benefits tracker and bill calendar can help structure source, amount, and date fields. For actual use, select records that match the question: a current bill for the due amount, a payer's information for a scheduled payment, or an account record for a completed deposit. Keep sensitive data out of a classroom worksheet. A learner can use fictional source labels such as “weekly employer” and “freelance client” without naming a person, sharing account numbers, or uploading financial documents to an AI tool.",
    ],
    examples: [{
      title: "Keep one cost in one representation",
      illustrative: true,
      steps: [
        "The fictional food plan is $150 on day four and $150 on day eighteen.",
        "The two dated events total $300 for the period.",
        "The $300 category total is a reconciliation summary, not an additional outflow.",
        "If actual purchases differ, record them separately and replace the estimate for future planning.",
      ],
      conclusion: "Separate transaction rows from summary totals to avoid double counting.",
    }],
    exercise: "Classify six fictional entries by type, date, amount, and confidence. Identify one possible duplicate and explain which source could verify a future inflow.",
    references: [references.cfpbToolkit, references.cfpbIncomeBenefitsTracker, references.cfpbBillCalendar, references.cfpbCashFlowBudget],
  },
  {
    id: "",
    title: "Calculate the baseline and reconcile the result",
    editorialStatus: "research_completed",
    learningObjectives: [
      "Calculate total inflows, total outflows, and an estimated ending amount.",
      "Apply the dated events in chronological order to find the lowest modeled amount.",
      "Reconcile a final running balance with the period-level calculation.",
    ],
    paragraphs: [
      "First add the case's three expected inflows: $1,200 plus $350 plus $300 equals $1,850. The outflows total $1,445: $700 rent, $300 food, $130 utilities, $60 phone, $80 transport, $100 insurance, and $75 debt minimum. The net period movement is therefore $1,850 minus $1,445, or positive $405. Add the $500 opening amount to estimate $905 at the end of day twenty-five. This endpoint is a result under the stated assumptions, not proof of an actual balance.",
      "Now sequence the events. Start at $500. Rent on day one reduces the model to negative $200; food on day four reduces it to negative $350. The day-five paycheck adds $1,200, bringing the amount to $850. Utilities on day eight leave $720; the phone payment on day ten leaves $660. The freelance receipt on day twelve adds $350 to reach $1,010; transport on day thirteen leaves $930; insurance on day sixteen leaves $830; food on day eighteen leaves $680; the part-time payment on day twenty raises it to $980; and the day-twenty-four payment leaves $905.",
      "The lowest baseline amount is negative $350 after the day-four food event, before the first expected paycheck arrives on day five. The month-end estimate is positive $905, but that later amount does not retroactively fund an earlier date. The difference between the two figures is the main learning result: the period total describes net movement across the full window, while the low point identifies the tightest moment under the dated assumptions. Avoid describing the negative model as a verified overdraft or debt.",
      "Reconcile the final amount using a second method. Total inflows of $1,850 minus total outflows of $1,445 equals $405 net movement. Add the opening $500 and the ending estimate is $905. It matches the final running amount. If the chronological result differs, inspect omitted events, duplicated summary rows, sign errors, or a changing account boundary. A reconciliation check can detect arithmetic and classification mistakes, but it cannot validate an assumed date or payment amount.",
      "A practical worksheet can show one row per event with columns for date, label, inflow, outflow, running amount, evidence, and confidence. Keep the low point and ending estimate visible, and note the event that caused each. If two events share a date and their order is unknown, show that limitation or test both orders. Do not invent a sequence that makes the result appear safer or more precise. The baseline is most useful when another reader can reproduce it and see exactly what remains uncertain.",
    ],
    formulas: [{
      expression: "Estimated ending amount = opening amount + inflows − outflows",
      explanation: "The ending estimate should equal the final dated running amount if the schedule includes each event exactly once.",
      variables: [
        { symbol: "opening amount", meaning: "The starting funds inside the case boundary." },
        { symbol: "inflows", meaning: "The sum of expected amounts included in the period." },
        { symbol: "outflows", meaning: "The sum of planned uses included in the period." },
      ],
      workedCalculation: "$500 + $1,850 − $1,445 = $905 estimated at the end of day twenty-five.",
    }],
    tables: [{
      title: "Baseline running amount",
      headers: ["Event", "Change", "Running amount"],
      rows: [
        ["Opening amount", "—", "$500"],
        ["Day 1 rent", "−$700", "−$200"],
        ["Day 4 food", "−$150", "−$350"],
        ["Day 5 paycheck", "+$1,200", "$850"],
        ["Day 12 freelance receipt", "+$350", "$1,010"],
        ["Day 20 part-time payment", "+$300", "$980"],
        ["Day 24 debt minimum", "−$75", "$905"],
      ],
    }],
    exercise: "Recalculate all baseline events in order. Report the lowest amount, its date and cause, and the estimated ending amount; verify the endpoint using opening amount plus inflows minus outflows.",
    references: [references.cfpbCashFlowBudget, references.cfpbBillCalendar, references.cfpbToolkit],
  },
  {
    id: "",
    title: "Compare a delayed and a lower-income scenario",
    editorialStatus: "research_completed",
    learningObjectives: [
      "Change one event's timing or amount while holding other inputs constant.",
      "Calculate how a scenario affects the lowest and ending modeled amounts.",
      "Distinguish conditional arithmetic from a forecast or probability estimate.",
    ],
    paragraphs: [
      "A scenario test asks what the schedule would show if a stated input changed. It does not claim the change will happen. Begin with the baseline, write the one assumption being changed, and leave all other entries unchanged. This allows a reader to attribute the calculation difference to that input. If several assumptions change at once, the result may still be a useful combined case, but it no longer isolates the effect of any single event. Name the scenario neutrally, such as “payday moves two days later” or “freelance receipt not received in this period.”",
      "In a delayed-paycheck test, move the fictional $1,200 paycheck from day five to day seven. Rent and food still leave the running amount at negative $350 after day four, and it remains there until day seven. The paycheck then raises it to $850. Total inflows and outflows are unchanged, so the end estimate remains $905; the timing gap lasts longer in the model. This does not predict a real employer, bank, or payment network. It only traces the arithmetic consequence of the changed date under the case boundary.",
      "In a separate lower-income test, leave all dates unchanged but reduce the freelance receipt from $350 to $150. Total inflows become $1,650, while listed outflows remain $1,445. Net movement is now $205; adding the $500 opening amount gives an ending estimate of $705, a $200 reduction from baseline. The starting low point still occurs after day-four food at negative $350 because the changed receipt arrives later. This shows that a lower later amount affects the endpoint but does not fix the earlier low.",
      "A third test can omit the $350 freelance receipt from this 25-day period if the learner wants to examine a no-receipt case. With all other inputs unchanged, total inflows are $1,500, net movement is $55, and the ending estimate is $555. The lower number is conditional, not a prediction that freelance work will disappear. If the payment might arrive after the window, note the date outside this period rather than pretending it is available earlier or treating a late receipt as a permanent loss.",
      "Do not attach an unsupported probability to these outcomes or present one selected scenario as the most likely. A useful comparison states which assumption changed, what totals changed, what remained constant, and what record could resolve the uncertainty. The CFPB cash-flow tool supports organizing such a budget exercise, but it does not supply individual income forecasts. Current pay schedules, client payment terms, and completed account records are more relevant to actual dates and amounts. If those remain uncertain, retain the uncertainty in the conclusion.",
    ],
    examples: [{
      title: "One changed input, one interpretable result",
      illustrative: true,
      steps: [
        "Baseline: all three expected inflows total $1,850; ending estimate is $905.",
        "Lower freelance case: replace $350 with $150; inflows become $1,650.",
        "Recalculate: $500 + $1,650 − $1,445 = $705.",
        "The earlier low remains negative $350 because the altered receipt occurs after that low.",
      ],
      conclusion: "A later income change can affect the endpoint without changing an earlier timing gap.",
    }],
    exercise: "Create a delayed-payday scenario and a lower-income scenario using the case. Change one input at a time, show the calculation, and state what evidence could confirm each date or amount.",
    references: [references.cfpbCashFlowBudget, references.cfpbIncomeBenefitsTracker, references.cfpbBillCalendar],
  },
  {
    id: "",
    title: "Write a bounded conclusion and identify next evidence",
    editorialStatus: "research_completed",
    learningObjectives: [
      "Summarize the baseline and scenarios without hiding the early cash-flow low.",
      "Name the inputs that need verification before using a real household plan.",
      "Protect privacy and distinguish educational content from individualized advice.",
    ],
    paragraphs: [
      "A strong conclusion reports both the period arithmetic and the dated result. For this fictional case, expected inflows total $1,850 and planned outflows total $1,445, producing positive net movement of $405. Adding the $500 opening amount gives an estimated day-twenty-five amount of $905. The lowest modeled amount is negative $350 after day-four food, before the expected day-five paycheck. Those figures are internally consistent but depend on every fictional input and the selected single-account boundary.",
      "The delayed-payday scenario leaves the period totals unchanged but extends the modeled low until day seven. The lower freelance scenario decreases expected inflows by $200 and the ending estimate to $705, while the earlier low remains the same. These scenarios answer “what if this assumption changes?” They do not determine which event is probable, whether a bank will process a transaction, whether the household has another source of funds, or whether a particular bill can be rescheduled. State those limits rather than implying the spreadsheet settles them.",
      "For a real schedule, identify the next evidence needed for each material event: a current pay schedule or employer notice for expected timing, a record of prior net payments for context, current client terms for freelance receipts, and recent bills or agreements for due amounts. Verify actual available funds through the account provider when that is the relevant question. If income includes benefits, eligibility and payment dates must come from the current responsible agency. A financial education worksheet is not a substitute for provider terms, local law, tax rules, or personalized professional support.",
      "Review the plan as events occur. Compare expected and actual dates and amounts, preserve a note when an assumption changes, and recalculate the remaining sequence. If an event differs, do not silently replace the old figure: keep a brief audit note explaining whether the source changed, a cost was omitted, or the payment timing shifted. This helps the next plan improve while avoiding the false impression that a revised worksheet can predict every future change.",
      "Use only the detail needed. A classroom exercise can use made-up values and generic sources, with no learner disclosure of wages, account numbers, debts, family circumstances, or benefit status. If real records are used voluntarily, minimize copies and protect access. ChatGPT can help format a table or check arithmetic, but generated text is not evidence that a deposit, rule, or contract term is correct. Trace each important claim to a current source or record and clearly separate the verified fact from the modeled assumption.",
    ],
    tables: [{
      title: "Bounded baseline conclusion",
      headers: ["Finding", "Case result", "Qualification"],
      rows: [
        ["Net period movement", "+$405", "Based on $1,850 expected inflows and $1,445 planned outflows"],
        ["Estimated ending amount", "$905", "Includes the $500 opening amount and all expected events"],
        ["Lowest modeled amount", "−$350 after day-four food", "Before the expected day-five paycheck; not an account statement"],
        ["Next evidence", "Current payer and bill records", "Needed before applying the method to an actual household"],
      ],
    }],
    exercise: "Write a four- to six-sentence conclusion for the case. Include total inflows, total outflows, net movement, estimated ending amount, lowest dated amount, one changed scenario, and two pieces of evidence to verify.",
    references: [references.cfpbToolkit, references.cfpbCashFlowBudget, references.cfpbIncomeBenefitsTracker, references.cfpbBillCalendar],
  },
];

const cashFlowWorkedApplicationQuestions: Omit<LessonQuestion, "id">[] = [
  {
    type: "multiple-choice",
    prompt: "What is the opening amount in the fictional 25-day case?",
    options: ["$300", "$500", "$700", "$1,200"],
    answer: "$500",
    explanation: "The case defines $500 as the amount available at the start of the modeled period.",
  },
  {
    type: "number",
    prompt: "What is the total of the three expected inflows: $1,200, $350, and $300?",
    answer: 1850,
    explanation: "$1,200 + $350 + $300 = $1,850.",
  },
  {
    type: "number",
    prompt: "What is the total of all listed planned outflows?",
    answer: 1445,
    explanation: "$700 rent + $300 food + $130 utilities + $60 phone + $80 transport + $100 insurance + $75 debt minimum = $1,445.",
  },
  {
    type: "number",
    prompt: "What is the estimated ending amount using $500 opening funds, $1,850 inflows, and $1,445 outflows?",
    answer: 905,
    explanation: "$500 + $1,850 − $1,445 = $905 under the fictional case assumptions.",
  },
  {
    type: "number",
    prompt: "After day-one rent, what is the modeled amount?",
    answer: -200,
    explanation: "$500 − $700 = −$200.",
  },
  {
    type: "number",
    prompt: "After day-four food, before the day-five paycheck, what is the lowest baseline modeled amount?",
    answer: -350,
    explanation: "$500 − $700 − $150 = −$350.",
  },
  {
    type: "number",
    prompt: "After the day-five $1,200 paycheck is added to the day-four modeled amount, what is the new amount?",
    answer: 850,
    explanation: "−$350 + $1,200 = $850.",
  },
  {
    type: "true-false",
    prompt: "Moving the $1,200 paycheck from day five to day seven changes the period totals if its amount remains the same and it still arrives within the modeled period.",
    answer: false,
    explanation: "The date changes the sequence and duration of the low, but the same inflow and outflows produce the same period movement and ending estimate.",
  },
  {
    type: "number",
    prompt: "If the $350 freelance receipt is not received within the period, what is the estimated ending amount, with all other assumptions unchanged?",
    answer: 555,
    explanation: "$500 + ($1,850 − $350) − $1,445 = $555.",
  },
  {
    type: "multiple-choice",
    prompt: "Which conclusion best describes the baseline case?",
    options: [
      "The estimated ending amount is $905, but the dated model falls to −$350 before the first expected paycheck",
      "The household is guaranteed to have $905 available on every date",
      "A negative modeled amount proves a bank overdraft and fee",
      "The positive period remainder makes the dates irrelevant",
    ],
    answer: "The estimated ending amount is $905, but the dated model falls to −$350 before the first expected paycheck",
    explanation: "This statement reports both the period endpoint and the earlier timing gap while avoiding claims about actual account processing.",
  },
];

export const authoredHouseholdCashFlowWorkedApplicationLesson = {
  courseId: "financial-literacy-household-budget-design",
  lessonId: cashFlowWorkedApplicationLessonId,
  language: "en" as const,
  pages: cashFlowWorkedApplicationPages.map((page, index) => ({
    ...page,
    id: `${cashFlowWorkedApplicationLessonId}-authored-page-${index + 1}-en`,
  })) as [LessonPage, LessonPage, LessonPage, LessonPage, LessonPage],
  questions: cashFlowWorkedApplicationQuestions.map((question, index) => ({
    ...question,
    id: `${cashFlowWorkedApplicationLessonId}-authored-en-q${index + 1}`,
  })),
};

const cashFlowPracticalExerciseLessonId = "household-budget-design-chapter-2-lesson-4";

const cashFlowPracticalExercisePages: LessonPage[] = [
  {
    id: "",
    title: "Set up the exercise and define its scope",
    editorialStatus: "research_completed",
    learningObjectives: [
      "Translate a fictional household scenario into a bounded cash-flow exercise.",
      "Identify the period, opening amount, event dates, and uncertainty before calculating.",
      "Explain why an educational worksheet cannot establish a real account outcome.",
    ],
    paragraphs: [
      "This practical exercise asks the learner to build and review a cash-flow schedule for a fictional household over 27 days. The model covers one spending account and starts with $400. It includes a paycheck of $800 expected on day five, another paycheck of $800 expected on day nineteen, and a $250 variable freelance receipt expected on day twelve. The exercise treats these as net amounts assumed available on their listed dates, solely to keep the arithmetic focused. In real life, work schedules, deductions, business costs, client payment, deposit timing, and account availability would need current evidence.",
      "The planned costs are rent of $650 on day one, utilities of $110 on day three, food of $120 on day seven and $120 again on day twenty-one, transit of $80 on day ten, phone of $50 on day fourteen, insurance of $100 on day sixteen, a debt minimum of $75 on day twenty-four, and a periodic fee of $50 on day twenty-seven. The periodic fee is included because a plan limited to familiar monthly costs can omit less frequent events. It is not a recommendation to pay any specific bill ahead of another. Learners should understand obligations and context before interpreting a model.",
      "Before doing arithmetic, write down the boundary and dates. This schedule includes only the selected account's opening funds and the listed events; it does not include other accounts, cash, credit limits, new borrowing, or unlisted transactions. It treats each listed item as one event and does not count a category summary a second time. If the event order or date is uncertain, that uncertainty should be visible. These boundaries prevent a worksheet from quietly mixing account balances, borrowed money, and expected income.",
      "The CFPB's Your Money, Your Goals toolkit offers separate tools for tracking income and benefits, bills, and cash flow. These resources can help a learner organize an evidence list and a dated schedule. They do not verify the fictional dates or establish what will happen in a real household. The learner should distinguish a planned event from a completed transaction and use an official payer, provider, or agency source for a real question about dates, account terms, or program conditions.",
      "The purpose is to practice a repeatable method, not to judge household choices. A negative modeled figure is an arithmetic signal under the chosen boundary, not proof that a real transaction will be accepted, that an account will incur a fee, or that no other resources exist. Likewise, a positive ending estimate is not a guarantee of future access. Keep the scenario fictional, show assumptions, and avoid asking classmates to disclose their wages, debts, account details, or family circumstances.",
    ],
    definitions: [
      { term: "Event schedule", explanation: "A chronologically ordered list of dated inflows and outflows within a stated planning boundary." },
      { term: "Periodic cost", explanation: "An expense that does not necessarily occur every month but should be represented when it falls within the planning horizon." },
      { term: "Evidence label", explanation: "A note distinguishing an observed past event from a confirmed, estimated, variable, or unknown future event." },
    ],
    tables: [{
      title: "Exercise boundaries",
      headers: ["Decision", "Fictional assumption", "What it excludes"],
      rows: [
        ["Period", "Days 1–27", "Events outside this window"],
        ["Account boundary", "One spending account", "Other accounts, cash, credit"],
        ["Opening amount", "$400", "Unverified reserves elsewhere"],
        ["Future events", "Expected on listed dates", "A guarantee of payment or processing"],
      ],
    }],
    exercise: "Rewrite the case boundary in your own words. Identify one assumption that could change the schedule and one current record that could help verify it in a real-life application.",
    references: [references.cfpbToolkit, references.cfpbCashFlowBudget, references.cfpbBillCalendar],
  },
  {
    id: "",
    title: "Create an event and evidence worksheet",
    editorialStatus: "research_completed",
    learningObjectives: [
      "Arrange the exercise's expected inflows and planned costs in chronological order.",
      "Track the source, amount, date, and confidence of each event.",
      "Prevent duplicate entries when category totals and dated amounts are both shown.",
    ],
    paragraphs: [
      "Build a worksheet with one row per event. Useful columns include date, description, inflow, outflow, source, confidence, and running amount. Start with the opening amount on a separate row. Enter the two $800 paychecks on days five and nineteen, and enter the $250 freelance receipt on day twelve as a variable expectation. Then list every planned cost on its date. If an event has not occurred, label it expected or estimated; do not mark it actual because it appears in the exercise data. For an actual household plan, a past deposit record, a current payer schedule, and a bill statement each support different claims.",
      "Chronological order is essential. The first events are rent on day one and utilities on day three, before the first paycheck on day five. Later costs and receipts should remain on their own dates instead of being combined into a monthly total and placed at the start. If two events share a date and the precise order is unknown, record that limitation or compare both possible sequences. A spreadsheet can process entries in an order, but that order is an assumption unless evidence supports it.",
      "The food plan contains two dated purchases of $120 each. Its $240 category total is useful for checking the plan, but it is not an extra event. Similarly, the three income items can be summarized as $1,850 in expected inflows, but that summary should not be added again after each dated receipt has already been entered. A reconciliation line is a separate calculation, not another deposit or payment. Clear labels such as “event” and “summary” help a reviewer detect accidental double counting.",
      "Use consistent terms for confidence. “Observed” can mean the event already appears in a record; “scheduled” can describe a future date supported by a current notice; “estimated” can describe an amount inferred from limited information; and “unknown” can identify a missing input. The words are labels, not legal categories or guarantees. If one record supports amount but not timing, show those confidence differences rather than assigning one broad “confirmed” label to the entire row.",
      "The CFPB income and benefits tracker and bill calendar are designed to help people organize income sources and payment dates. Before adapting a worksheet, check that its fields fit the question and the household's local context. Avoid copying personal records into a classroom or general AI service. A generic description such as “expected wage payment” is enough for the exercise. Privacy is part of sound financial education because source records can reveal identity, income, benefits, debts, or sensitive account activity.",
    ],
    examples: [{
      title: "Separate dated food events from their summary",
      illustrative: true,
      steps: [
        "Enter $120 for food on day seven and another $120 on day twenty-one.",
        "Show $240 as the category subtotal in a separate summary area.",
        "Do not enter that $240 subtotal as a third food outflow.",
        "Compare actual purchases with the plan later and document any changed estimate.",
      ],
      conclusion: "Event rows drive the date-by-date balance; summary rows are checks only.",
    }],
    exercise: "Create an event ledger from all scenario inputs. Add a confidence label and a possible verification source for each income item, then check whether any summary total is being counted as an event.",
    references: [references.cfpbToolkit, references.cfpbIncomeBenefitsTracker, references.cfpbBillCalendar, references.cfpbCashFlowBudget],
  },
  {
    id: "",
    title: "Compute the baseline and find its low point",
    editorialStatus: "research_completed",
    learningObjectives: [
      "Calculate the period totals and baseline ending estimate from the event worksheet.",
      "Find the lowest running amount and identify the event that produces it.",
      "Cross-check the date-by-date sequence against the period-level arithmetic.",
    ],
    paragraphs: [
      "Begin with the totals. Expected inflows are $800 plus $800 plus $250, or $1,850. Planned outflows are $650 rent, $110 utilities, $240 food, $80 transit, $50 phone, $100 insurance, $75 debt minimum, and $50 periodic fee. Adding those costs gives $1,355. The net period movement is $1,850 minus $1,355, or positive $495. With the $400 opening amount, the estimated ending amount on day twenty-seven is $895, provided every listed amount and date is used exactly as stated.",
      "Now work in date order. Begin at $400. Rent on day one leaves negative $250. Utilities on day three reduce the amount to negative $360. The day-five paycheck adds $800, resulting in $440. Food on day seven leaves $320; transit on day ten leaves $240; the freelance receipt on day twelve raises the model to $490; phone on day fourteen leaves $440; and insurance on day sixteen leaves $340. The second paycheck on day nineteen raises it to $1,140, then food, debt, and the periodic fee reduce it to $895.",
      "The baseline's lowest running amount is negative $360 after utilities on day three, before the first expected paycheck. The later positive $895 endpoint does not change that earlier point. This is the distinction between an aggregate and a dated path. A period total can show positive net movement while an early portion of the schedule has fewer modeled funds than listed costs. A learner should describe the result as a modeled low under assumptions, not as evidence of a real overdraft, unpaid bill, bank decision, or guaranteed remedy.",
      "Reconcile the calculations independently. The final running amount should equal opening amount plus all inflows minus all outflows: $400 + $1,850 − $1,355 = $895. If the worksheet's last row is different, inspect the event list for a missed entry, a duplicated food subtotal, an incorrect sign, an out-of-period amount, or a changing account boundary. Reconciliation supports arithmetic integrity, but it cannot prove the evidence labels or predict actual payment dates.",
      "Report the low point together with its date and cause. “Negative $360” alone leaves out whether it occurs before or after a deposit; “negative $360 after day-three utilities, before the day-five paycheck” is more useful. Also report net movement and the ending estimate separately. Readers then see that the period is positive overall in the model while an early timing gap remains. This summary does not rank bills or prescribe what a household should do; those decisions depend on obligations, safety, rights, and local circumstances.",
    ],
    formulas: [{
      expression: "Ending estimate = opening amount + expected inflows − planned outflows",
      explanation: "This period-level check should match the final row of the dated running schedule when the same events and boundary are used.",
      variables: [
        { symbol: "opening amount", meaning: "The starting funds included in the exercise." },
        { symbol: "expected inflows", meaning: "The sum of listed deposits treated as available in the scenario." },
        { symbol: "planned outflows", meaning: "The sum of listed costs entered once within the 27-day period." },
      ],
      workedCalculation: "$400 + $1,850 − $1,355 = $895 estimated at the end of day twenty-seven.",
    }],
    tables: [{
      title: "Baseline milestones",
      headers: ["Event", "Change", "Running amount"],
      rows: [
        ["Opening amount", "—", "$400"],
        ["Day 1 rent", "−$650", "−$250"],
        ["Day 3 utilities", "−$110", "−$360"],
        ["Day 5 paycheck", "+$800", "$440"],
        ["Day 12 freelance receipt", "+$250", "$490"],
        ["Day 19 paycheck", "+$800", "$1,140"],
        ["Day 27 periodic fee", "−$50", "$895"],
      ],
    }],
    exercise: "Complete every row in the event ledger. State the period movement, ending estimate, and lowest running amount with its date and event; then verify the endpoint using the formula.",
    references: [references.cfpbCashFlowBudget, references.cfpbBillCalendar, references.cfpbToolkit],
  },
  {
    id: "",
    title: "Run uncertainty tests and compare what changes",
    editorialStatus: "research_completed",
    learningObjectives: [
      "Evaluate how a delayed paycheck or missing variable receipt changes the dated schedule.",
      "Keep all non-tested inputs constant so scenario results can be interpreted.",
      "State why scenario arithmetic is not a prediction or a probability estimate.",
    ],
    paragraphs: [
      "Create a scenario by changing a clearly named input and holding the rest constant. The baseline uses the first $800 paycheck on day five and the variable $250 receipt on day twelve. A delayed-paycheck test moves the first paycheck to day eight, without changing its amount or any cost. A missing-receipt test removes the $250 freelance amount from this period while leaving its date and all other entries unchanged. These are separate cases. Combining both changes would answer a different question and should be labeled as a combined scenario.",
      "Under the delayed-paycheck test, the amount remains negative $250 after day one, negative $360 after day three, and then negative $480 after day seven's food cost. The $800 paycheck on day eight raises the amount to $320. All inflows still occur within the 27-day period, so total inflows, net movement, and the day-twenty-seven estimate remain $1,850, $495, and $895. The lower interim amount and longer period before the deposit are the changed results. This does not establish that the paycheck will be delayed or how an institution would process it.",
      "Under the missing-receipt test, expected inflows within the period fall from $1,850 to $1,600. Net movement becomes $245, and the ending estimate becomes $645 after adding the $400 opening amount and subtracting $1,355 in costs. The baseline low of negative $360 on day three remains unchanged because the removed receipt was scheduled later. The amount after day sixteen also differs: it is $90 rather than $340, before the day-nineteen paycheck. The event date matters to the path even when a period's final total receives the most attention.",
      "For each result, write which input changed, which figures stayed the same, and what evidence might resolve uncertainty. A current pay schedule could support an expected payday; a payer's updated notice might clarify a changed date; an account record confirms a completed deposit, not a future one. A scenario does not state how likely an event is. Do not assign a percentage unless credible evidence and a suitable method support it; the exercise has neither and makes no probability claim.",
      "If a learner considers options after seeing a modeled low, the worksheet should invite careful questions rather than issue a universal instruction. Is a date or amount wrong? Are there other accessible funds outside the boundary? Does a bill have a formal payment process or terms that should be verified? Could local rights, safety, or essential needs affect the decision? The appropriate next step depends on the individual context. CFPB worksheets support organization and discussion; they do not determine a provider's response or substitute for qualified local guidance.",
    ],
    examples: [{
      title: "Compare a delayed first paycheck",
      illustrative: true,
      steps: [
        "Baseline: day-five paycheck arrives after the day-three low of −$360.",
        "Delayed case: move that same $800 event to day eight; day-seven food reduces the model to −$480 first.",
        "The paycheck then raises the amount to $320; later events remain unchanged.",
        "Because the payment still falls inside the period, the ending estimate remains $895.",
      ],
      conclusion: "Timing can change an interim low without changing the period total or endpoint.",
    }],
    exercise: "Calculate the delayed-paycheck and missing-receipt scenarios. For each, report the lowest balance, ending estimate, changed assumption, and the record that could help confirm it.",
    references: [references.cfpbCashFlowBudget, references.cfpbIncomeBenefitsTracker, references.cfpbBillCalendar],
  },
  {
    id: "",
    title: "Submit a transparent review and protect personal information",
    editorialStatus: "research_completed",
    learningObjectives: [
      "Write a concise cash-flow conclusion that includes both the period total and dated low.",
      "Describe evidence gaps and limitations without claiming certainty.",
      "Apply privacy safeguards when practicing financial planning.",
    ],
    paragraphs: [
      "A completed exercise should show enough work for another learner to reproduce the result. Include the period and boundary, opening amount, dated events, evidence labels, running amounts, net period movement, ending estimate, and lowest point. A reader should be able to trace every total to listed events. If the exercise uses a category subtotal, mark it as a summary so it cannot be confused with another payment. Keep the calculation legible and explain any same-day ordering assumption instead of hiding it in a spreadsheet formula.",
      "A bounded baseline conclusion might say: “For the fictional 27-day, one-account schedule, expected inflows total $1,850 and planned outflows total $1,355, giving positive net movement of $495 and an estimated ending amount of $895 from a $400 opening amount. The lowest modeled amount is negative $360 after day-three utilities, before the first expected paycheck on day five. All future amounts and dates are assumptions; this calculation does not establish actual account availability or provider processing.” This reports the result without turning it into personal advice or a guarantee.",
      "A review can also report scenarios. Moving the first paycheck to day eight lowers the interim model to negative $480 after day-seven food while leaving the endpoint at $895 if all payments still occur within the period. Omitting the $250 variable receipt lowers the estimate to $645, with the early negative $360 point unchanged. These conditional results help clarify which assumptions matter. They do not prove which case will happen, how likely it is, or what solution another person should choose.",
      "After the fictional exercise, learners can name the records that a real application would require without collecting them. Current bills may support due amounts; a payer or employer may provide a schedule; an account provider can explain current available balance and account terms; a responsible agency can explain a benefit program. The CFPB toolkit can help organize questions, but specific rules and rights depend on location and facts. For a difficult real situation, a qualified local adviser or public agency may be better placed to help.",
      "Protect privacy throughout the exercise. Use invented household details in class, avoid requesting account numbers or logins, and do not upload sensitive records to a general AI tool. If people voluntarily use actual records, limit access and retain only what is needed. ChatGPT can assist with checking arithmetic or organizing questions, but it is not evidence that a payment, contract term, or rule is current. The educational standard is transparent assumptions, traceable sources, and respectful treatment of the people represented by financial data.",
    ],
    tables: [{
      title: "Submission review checklist",
      headers: ["Review point", "Confirm"],
      rows: [
        ["Scope", "Period, account boundary, and opening amount are stated."],
        ["Events", "Every dated event appears once and carries a confidence label."],
        ["Arithmetic", "The running endpoint reconciles with the period formula."],
        ["Interpretation", "The lowest point, ending estimate, scenarios, and limits are distinct."],
        ["Privacy", "No unnecessary personal identifiers or account credentials are included."],
      ],
    }],
    exercise: "Prepare a short report on the baseline and both scenarios. Include one limitation and two verification sources, and confirm the worksheet contains no real personal identifiers.",
    references: [references.cfpbToolkit, references.cfpbCashFlowBudget, references.cfpbIncomeBenefitsTracker, references.fdicMoneySmart],
  },
];

const cashFlowPracticalExerciseQuestions: Omit<LessonQuestion, "id">[] = [
  {
    type: "multiple-choice",
    prompt: "What is the opening amount in the 27-day practical exercise?",
    options: ["$250", "$400", "$650", "$800"],
    answer: "$400",
    explanation: "The fictional case states that $400 is included at the start of the selected account boundary.",
  },
  {
    type: "number",
    prompt: "What are the total expected inflows: two $800 paychecks and one $250 receipt?",
    answer: 1850,
    explanation: "$800 + $800 + $250 = $1,850.",
  },
  {
    type: "number",
    prompt: "What is the total of the listed planned outflows?",
    answer: 1355,
    explanation: "$650 + $110 + $120 + $80 + $50 + $100 + $120 + $75 + $50 = $1,355.",
  },
  {
    type: "number",
    prompt: "What is the net period movement from $1,850 expected inflows and $1,355 planned outflows?",
    answer: 495,
    explanation: "$1,850 − $1,355 = $495 positive net movement.",
  },
  {
    type: "number",
    prompt: "What is the estimated day-27 ending amount with $400 opening funds?",
    answer: 895,
    explanation: "$400 + $495 = $895 under the case assumptions.",
  },
  {
    type: "number",
    prompt: "After day-three utilities, before the first paycheck, what is the lowest baseline modeled amount?",
    answer: -360,
    explanation: "$400 − $650 rent − $110 utilities = −$360.",
  },
  {
    type: "number",
    prompt: "In the delayed-paycheck test, what is the modeled amount after day-seven food, before the paycheck moves to day eight?",
    answer: -480,
    explanation: "$400 − $650 − $110 − $120 = −$480.",
  },
  {
    type: "number",
    prompt: "If the $250 variable receipt is not received in the period, what is the new ending estimate?",
    answer: 645,
    explanation: "$400 + ($1,850 − $250) − $1,355 = $645.",
  },
  {
    type: "true-false",
    prompt: "If a paycheck is delayed but still arrives within the modeled period, its timing may change the low point while leaving the ending estimate unchanged.",
    answer: true,
    explanation: "With the same total inflows and outflows, the endpoint is unchanged, although the dated path and interim low can change.",
  },
  {
    type: "multiple-choice",
    prompt: "Which statement is the most responsible interpretation of a negative modeled amount?",
    options: [
      "It identifies a shortfall within the stated assumptions, but does not prove a real overdraft or provider decision",
      "It proves a bank will approve a transaction and charge a fee",
      "It means all household accounts are empty",
      "It can be ignored because the period ending estimate is positive",
    ],
    answer: "It identifies a shortfall within the stated assumptions, but does not prove a real overdraft or provider decision",
    explanation: "The model is conditional arithmetic within one boundary; actual accounts, other resources, and provider processing are not established by it.",
  },
];

export const authoredHouseholdCashFlowPracticalExerciseLesson = {
  courseId: "financial-literacy-household-budget-design",
  lessonId: cashFlowPracticalExerciseLessonId,
  language: "en" as const,
  pages: cashFlowPracticalExercisePages.map((page, index) => ({
    ...page,
    id: `${cashFlowPracticalExerciseLessonId}-authored-page-${index + 1}-en`,
  })) as [LessonPage, LessonPage, LessonPage, LessonPage, LessonPage],
  questions: cashFlowPracticalExerciseQuestions.map((question, index) => ({
    ...question,
    id: `${cashFlowPracticalExerciseLessonId}-authored-en-q${index + 1}`,
  })),
};

const cashFlowKnowledgeCheckLessonId = "household-budget-design-chapter-2-lesson-5";

const cashFlowKnowledgeCheckPages: LessonPage[] = [
  {
    id: "",
    title: "Use the knowledge check to connect the methods",
    editorialStatus: "research_completed",
    learningObjectives: [
      "Combine income classification, dated events, running balances, and uncertainty in one analysis.",
      "Distinguish a period result from a low point that occurs earlier in the schedule.",
      "Use a knowledge check to identify evidence gaps rather than reward unsupported certainty.",
    ],
    paragraphs: [
      "This knowledge check reviews the chapter's core reasoning: define a boundary and period; identify income sources and evidence; place inflows and outflows on dates; calculate a running amount; compare a period total with the lowest point; and describe uncertainty. These steps form a sequence because later calculations depend on earlier choices. A correct subtraction cannot repair an unclear account boundary, a duplicated event, or a future payment presented as confirmed without evidence. The learner should show the method as well as the final result.",
      "The new fictional case covers days one through twenty and one spending account with $600 at the start. It lists a variable $100 receipt expected on day three, a $900 paycheck expected on day eight, and a $250 other payment expected on day fifteen. Planned costs are $700 rent on day two, $90 utilities on day four, food of $100 on day six and $120 on day thirteen, $60 transit on day ten, a $45 phone bill on day sixteen, and $80 insurance on day eighteen. The amounts and dates are invented solely for assessment.",
      "The case deliberately begins with a substantial payment before the larger paycheck. A learner who adds all income and costs first can calculate a positive ending estimate, but that total alone does not reveal the earlier low. Chronological order shows when each expected resource is introduced and each planned cost reduces the modeled amount. The case also includes variable income, so a cautious scenario can test what changes if that receipt does not occur during the period. Neither case predicts what a real household or provider will do.",
      "Before answering, state that the $600 opening figure is assumed available within the single-account boundary and that all future amounts are expected, not observed facts. Do not include credit limits, other accounts, or unlisted transactions. If another boundary were selected, the result could differ. This is not a trick: the point is to make the scope visible so two learners can compare calculations without assuming they used the same starting resources.",
      "The CFPB's Your Money, Your Goals toolkit includes separate materials for tracking income and benefits, paying bills, and creating a cash-flow budget. Those tools support the lesson's method of separating records and dates. They do not authenticate the fictional scenario or provide personalized financial advice. A student should cite the source used to structure the worksheet, then distinguish it from the hypothetical data supplied for this assessment. The quality of the answer comes from transparent reasoning, not from making the numbers look certain.",
    ],
    definitions: [
      { term: "Knowledge check", explanation: "An assessment of whether a learner can explain, calculate, and qualify a concept using stated assumptions." },
      { term: "Evidence gap", explanation: "A question about an amount, date, or condition that available information does not yet resolve." },
      { term: "Cautious scenario", explanation: "A clearly labeled conditional calculation used to test a change, not a prediction that the change will happen." },
    ],
    tables: [{
      title: "Assessment case at a glance",
      headers: ["Input", "Amount", "Date", "Status"],
      rows: [
        ["Opening amount", "$600", "Day 1", "Assumed available"],
        ["Variable receipt", "$100", "Day 3", "Expected, uncertain"],
        ["Paycheck", "$900", "Day 8", "Expected"],
        ["Other payment", "$250", "Day 15", "Expected"],
        ["Planned costs", "$1,195 total", "Days 2–18", "Fictional schedule"],
      ],
    }],
    exercise: "Before calculating, write the period, boundary, opening amount, and evidence status for each future inflow. Identify one limitation that cannot be resolved by arithmetic.",
    references: [references.cfpbToolkit, references.cfpbIncomeBenefitsTracker, references.cfpbCashFlowBudget],
  },
  {
    id: "",
    title: "Check totals and build the dated baseline",
    editorialStatus: "research_completed",
    learningObjectives: [
      "Calculate total expected inflows, planned outflows, and period movement for the case.",
      "Reconstruct the dated running amounts and identify the lowest baseline point.",
      "Verify that the final dated amount matches the period-level result.",
    ],
    paragraphs: [
      "Add the three expected inflows: $100 + $900 + $250 = $1,250. Add the listed costs: $700 rent + $90 utilities + $100 and $120 food + $60 transit + $45 phone + $80 insurance = $1,195. The period movement is therefore positive $55. Adding the $600 opening amount gives an estimated ending amount of $655 on day twenty. These totals use each listed event exactly once. They do not establish that the amounts will actually arrive or that any account will process them in a specific way.",
      "Now sequence the events. Start at $600. Rent on day two leaves negative $100. The expected $100 receipt on day three brings the amount to zero. Utilities on day four reduce it to negative $90, and food on day six reduces it to negative $190. The day-eight paycheck raises the amount to $710; transit on day ten leaves $650; food on day thirteen leaves $530; and the day-fifteen payment raises it to $780. The phone bill and insurance then reduce the model to $735 and $655, respectively.",
      "The lowest baseline amount is negative $190 after day-six food and before the day-eight paycheck. It is not the first negative amount—the model falls to negative $100 immediately after rent—but it is the lower point in the listed sequence. Reporting only the first negative event would miss the later, lower amount; reporting only the ending amount would hide both. A careful answer names the lowest point, the date, and the event that caused it, while clarifying that it is a modeled value under assumptions.",
      "The endpoint reconciles in two ways. The final row of the dated schedule is $655. The period formula gives $600 opening funds + $1,250 expected inflows − $1,195 planned outflows = $655. If the results disagree, search for a duplicate category total, an omitted bill, or a sign error. A reconciliation confirms that the same listed inputs were applied consistently; it does not prove that the inputs are complete or true.",
      "A numerical answer should include units and scope. “The lowest is −190” is less useful than “the lowest modeled amount is −$190 after day-six food, within the one-account fictional schedule.” A dollar symbol and explicit label help prevent confusion between income, net movement, and final amount. In a real case, additional records may change the result. The assessment rewards a correct calculation and an honest description of what remains unknown, not a confident claim that the budget is safe or unsafe.",
    ],
    formulas: [{
      expression: "Ending estimate = opening amount + total inflows − total outflows",
      explanation: "Use this check after applying events in date order; both methods should match when scope and event entries are consistent.",
      variables: [
        { symbol: "opening amount", meaning: "The funds included at the start of the period." },
        { symbol: "total inflows", meaning: "The sum of expected resources included in the case." },
        { symbol: "total outflows", meaning: "The sum of planned costs entered once in the case." },
      ],
      workedCalculation: "$600 + $1,250 − $1,195 = $655 estimated at the end of day twenty.",
    }],
    tables: [{
      title: "Selected baseline rows",
      headers: ["Event", "Change", "Running amount"],
      rows: [
        ["Opening amount", "—", "$600"],
        ["Day 2 rent", "−$700", "−$100"],
        ["Day 4 utilities", "−$90", "−$90"],
        ["Day 6 food", "−$100", "−$190"],
        ["Day 8 paycheck", "+$900", "$710"],
        ["Day 15 other payment", "+$250", "$780"],
        ["Day 18 insurance", "−$80", "$655"],
      ],
    }],
    exercise: "Calculate every running amount, then report the period movement, estimated ending amount, and lowest amount with its date. Reconcile the final row with the formula.",
    references: [references.cfpbCashFlowBudget, references.cfpbBillCalendar, references.cfpbToolkit],
  },
  {
    id: "",
    title: "Evaluate evidence and test the variable receipt",
    editorialStatus: "research_completed",
    learningObjectives: [
      "Separate the variable receipt from more regular expected income without asserting certainty.",
      "Calculate how its absence changes the baseline endpoint and lowest amount.",
      "Name appropriate records for checking dates and amounts in a real situation.",
    ],
    paragraphs: [
      "The $100 day-three receipt is explicitly described as variable. Its amount and date should therefore be treated differently from a completed deposit, even though the exercise asks the learner to use it in the baseline. A label such as “expected, uncertain” preserves the distinction. The day-eight paycheck is also a future event; a past pay record might provide context, but it does not prove the next amount. A schedule or current notice may help with timing, while an account entry can confirm what has already arrived.",
      "A cautious test removes only the $100 receipt and keeps every other date and amount fixed. Expected inflows fall from $1,250 to $1,150. Planned outflows remain $1,195, so net period movement becomes negative $45. Add the $600 opening amount and the new ending estimate is $555. The chronological model also changes: after day two's rent the amount is negative $100; without the day-three receipt it stays there, then utilities bring it to negative $190, and food on day six takes it to negative $290. That is the cautious scenario's lowest point.",
      "The arithmetic identifies sensitivity: removing the variable receipt lowers the endpoint by $100 and the lowest point from negative $190 to negative $290. It does not show the probability of nonpayment or that the receipt will fail. No probability data or forecasting method is supplied. Label the test “receipt absent in this period” rather than “likely case,” unless separate evidence supports a likelihood judgment. When another input changes, calculate a separate case so its effect is not mixed with this one.",
      "For an actual application, source selection depends on the claim. A client message or service agreement may speak to an expected freelance date, but the eventual account record is evidence of a completed receipt. A current pay schedule can support an expected payday, not a guaranteed future account balance. A current bill or agreement may show a stated due amount. If a public benefit is involved, the responsible agency is a more appropriate source for eligibility and program dates than an old deposit or an AI response.",
      "The CFPB toolkit can help users structure income and bill records, but a general worksheet cannot certify individual evidence. Keep source dates and notes so another reader knows what was checked. If two records disagree, preserve the discrepancy and show how it affects the model rather than silently selecting the more favorable value. The educational conclusion should make clear which figures are supplied assumptions, which are records, and which questions remain open.",
    ],
    examples: [{
      title: "Variable receipt absent in the period",
      illustrative: true,
      steps: [
        "Baseline expected inflows are $1,250, including the $100 variable receipt.",
        "Remove only that receipt; revised inflows are $1,150.",
        "Recalculate ending amount: $600 + $1,150 − $1,195 = $555.",
        "Without the day-three receipt, day-six food produces a low of −$290.",
      ],
      conclusion: "The test shows the conditional impact of one uncertain input, not its likelihood.",
    }],
    exercise: "Mark each expected inflow as regular, variable, or other, with an evidence source that could address its date or amount. Recalculate the case without the variable receipt and state what the result cannot prove.",
    references: [references.cfpbIncomeBenefitsTracker, references.cfpbCashFlowBudget, references.cfpbToolkit],
  },
  {
    id: "",
    title: "Interpret results without overclaiming",
    editorialStatus: "research_completed",
    learningObjectives: [
      "Choose conclusions supported by the baseline and cautious scenario.",
      "Distinguish a modeled cash-flow gap from an actual account or legal outcome.",
      "Identify when local, provider-specific, or professional information is needed.",
    ],
    paragraphs: [
      "A supported baseline conclusion states that the period has positive net movement of $55 and an estimated ending amount of $655, while the dated schedule reaches a low of negative $190 after day-six food before the day-eight paycheck. This does not mean the household is assured to finish with $655 or that a real account will allow a negative amount. It says only what follows mathematically from the supplied data and the one-account boundary. The cautious case ends at $555 and reaches negative $290 when the variable receipt is removed.",
      "Avoid absolute claims such as “all bills can be paid,” “the account will incur an overdraft,” or “this household needs a loan.” The schedule does not include every possible account, provider rule, or obligation. A cash-flow worksheet is not a creditor agreement, account statement, eligibility determination, or legal analysis. It can identify a question worth verifying, but it cannot decide what an institution will do. In particular, account posting and funds availability vary by provider, transaction type, and location.",
      "When a model shows a tight period, a learner can identify questions for further investigation: Is the expected date current? Is the opening amount available within the chosen boundary? Were periodic costs omitted? Are payment terms or rescheduling options documented? The worksheet should not assume any provider will offer an accommodation or that every option is appropriate. Decisions may involve safety, contractual duties, rights, and essential needs. Use current local information and qualified support when those matters are material.",
      "Check the internal logic before interpreting a result. Confirm that the starting amount is not also counted as income; that internal transfers follow one rule; that the two food entries total $220 rather than being duplicated; and that the $100 variable receipt appears once. Verify the period includes day eighteen and not events beyond day twenty. Then compare the final running amount to the formula. These checks reduce common arithmetic errors while keeping the distinction between internal consistency and factual verification.",
      "Assessment quality includes calibrated language. Use phrases such as “under the stated inputs,” “estimated,” “modeled low,” and “requires confirmation” when appropriate. These terms communicate precision without overstating evidence. A careful answer can identify both the useful result and its limits. The goal is not to make every scenario positive; it is to ensure the conclusion remains honest even when a result is inconvenient or incomplete. Before submitting, ask whether another reader can reproduce the totals, identify which dates are assumptions, and explain why the baseline and cautious case differ. If not, add the missing work or clarify the wording. A transparent answer earns trust through traceable reasoning rather than a confident tone.",
    ],
    examples: [{
      title: "Rewrite an unsupported conclusion",
      illustrative: true,
      steps: [
        "Unsupported: “The bank will charge a fee because the model is negative.”",
        "Check the worksheet: it contains no provider processing terms or fee record.",
        "Bounded: “The model reaches −$190 under these dates; account terms and actual availability were not checked.”",
      ],
      conclusion: "A good conclusion reports what the model shows and what it cannot establish.",
    }],
    tables: [{
      title: "Supported and unsupported statements",
      headers: ["Statement", "Assessment"],
      rows: [
        ["The baseline ending estimate is $655.", "Supported by the supplied formula and dates"],
        ["The baseline's lowest modeled amount is −$190 after day-six food.", "Supported by the chronological sequence"],
        ["A real bank will allow every transaction.", "Unsupported by this exercise"],
        ["The absent-receipt case is certain to occur.", "Unsupported; it is a conditional scenario"],
      ],
    }],
    exercise: "For each statement in the table, explain which calculation or evidence supports it. Rewrite one unsupported claim as a careful, bounded conclusion.",
    references: [references.cfpbCashFlowBudget, references.cfpbBillCalendar, references.fdicMoneySmart],
  },
  {
    id: "",
    title: "Reflect on the method and prepare the next review",
    editorialStatus: "research_completed",
    learningObjectives: [
      "Reflect on which calculation or evidence decision was most consequential.",
      "Propose a focused update when actual events differ from the plan.",
      "Apply privacy safeguards and distinguish educational reflection from disclosure.",
    ],
    paragraphs: [
      "Reflection should ask not only whether an answer was right, but why. Which event created the lowest baseline amount? Which input changed in the cautious scenario? Did the ending formula agree with the last running amount? Did the learner state the account boundary before calculating? A short explanation of these choices shows whether the method can be transferred to a new case. If an answer differed, locate the first row where the sequence diverged instead of changing the final number without explanation.",
      "Imagine the day-three receipt actually appears on day four instead. A review should move that event to its observed date and recalculate later rows; it should not rewrite the original plan as though the date had always been known. Record the difference, distinguish the observed event from the previous expectation, and explain the updated low. If the amount changes rather than its date, update that input alone where possible. Keeping planned and actual columns separate helps a learner understand forecast error without treating every difference as carelessness.",
      "A practical next-review note can name the source, the date it was checked, and the remaining uncertainty. For example, “The fictional payer schedule lists day eight; actual availability has not been observed.” In a real budget, do not treat an old statement as current evidence. Identify the specific source that could answer the question and who is responsible for it. If the evidence is unavailable, state that limitation and retain a scenario rather than inventing a fact.",
      "Keep personal information out of a reflection unless it is genuinely needed and voluntarily provided. An instructor can grade reasoning with this fictional case instead of collecting a learner's pay statements, balances, debts, or account details. Do not include credentials or full identifiers in worksheets. If someone chooses to use real documents outside class, limit copies, protect access, and follow relevant privacy expectations. Respectful practice lets learners reason about money without exposing private household circumstances.",
      "ChatGPT may help format a table, suggest a checklist, or recheck arithmetic, but AI output does not verify a benefit rule, bank term, or future deposit. Trace factual statements to current official sources or relevant records. The CFPB and FDIC materials cited here are educational resources; they do not replace local information or individual advice. A final reflection should summarize the method, identify one remaining evidence gap, and state what the next review would check. That is a more reliable achievement than a claim that one worksheet guarantees a result.",
    ],
    tables: [{
      title: "Reflection prompts",
      headers: ["Prompt", "Purpose"],
      rows: [
        ["Where did the lowest amount occur?", "Connect the result to a dated event"],
        ["Which assumption changed in the cautious case?", "Show scenario discipline"],
        ["What record would address an evidence gap?", "Plan a focused verification"],
        ["What privacy detail can be omitted?", "Minimize unnecessary disclosure"],
      ],
    }],
    exercise: "Write a short reflection naming the baseline low point, the cautious-scenario change, one mistake you checked for, and one source you would consult to verify a real-world date. Use no personal financial identifiers.",
    references: [references.cfpbToolkit, references.cfpbCashFlowBudget, references.cfpbBillCalendar, references.fdicMoneySmart],
  },
];

const cashFlowKnowledgeCheckQuestions: Omit<LessonQuestion, "id">[] = [
  {
    type: "multiple-choice",
    prompt: "What is the account boundary in the new knowledge-check case?",
    options: [
      "One spending account with the stated $600 opening amount",
      "Every possible household account and credit line",
      "A business balance plus household cash",
      "An unspecified balance that changes each day",
    ],
    answer: "One spending account with the stated $600 opening amount",
    explanation: "The assessment defines a one-account boundary and a $600 opening amount; other resources are excluded unless explicitly added.",
  },
  {
    type: "number",
    prompt: "What are the total expected inflows of the $100 receipt, $900 paycheck, and $250 other payment?",
    answer: 1250,
    explanation: "$100 + $900 + $250 = $1,250.",
  },
  {
    type: "number",
    prompt: "What is the total of the planned costs?",
    answer: 1195,
    explanation: "$700 rent + $90 utilities + $100 and $120 food + $60 transit + $45 phone + $80 insurance = $1,195. The $250 item is an inflow.",
  },
  {
    type: "number",
    prompt: "What is the net period movement with $1,250 expected inflows and $1,195 planned costs?",
    answer: 55,
    explanation: "$1,250 − $1,195 = $55 positive net movement.",
  },
  {
    type: "number",
    prompt: "What is the baseline estimated ending amount after adding the $600 opening amount?",
    answer: 655,
    explanation: "$600 + $55 = $655.",
  },
  {
    type: "number",
    prompt: "After day-two rent, what is the modeled amount?",
    answer: -100,
    explanation: "$600 − $700 = −$100.",
  },
  {
    type: "number",
    prompt: "After day-six food and before the day-eight paycheck, what is the baseline modeled amount?",
    answer: -190,
    explanation: "$600 − $700 + $100 − $90 − $100 = −$190.",
  },
  {
    type: "multiple-choice",
    prompt: "Which date and event create the lowest baseline modeled amount?",
    options: [
      "Day six, after food, at −$190",
      "Day two, after rent, at −$100",
      "Day eight, after the paycheck, at $710",
      "Day eighteen, after insurance, at $655",
    ],
    answer: "Day six, after food, at −$190",
    explanation: "The day-six amount is lower than the day-two amount, and later income events raise the modeled amount.",
  },
  {
    type: "number",
    prompt: "If the $100 variable receipt is absent, what is the estimated ending amount?",
    answer: 555,
    explanation: "Removing $100 from baseline inflows gives $600 + $1,150 − $1,195 = $555.",
  },
  {
    type: "multiple-choice",
    prompt: "Which final statement is best supported by the case?",
    options: [
      "The period movement is +$55 and the ending estimate is $655, but the dated baseline reaches −$190 before the paycheck",
      "The household is guaranteed to have $655 available throughout the period",
      "A negative modeled amount proves the bank will charge a fee",
      "The expected variable receipt is confirmed because it appears in the exercise",
    ],
    answer: "The period movement is +$55 and the ending estimate is $655, but the dated baseline reaches −$190 before the paycheck",
    explanation: "This conclusion accurately reports the period and date-based results while keeping the future events and account outcome conditional.",
  },
];

export const authoredHouseholdCashFlowKnowledgeCheckLesson = {
  courseId: "financial-literacy-household-budget-design",
  lessonId: cashFlowKnowledgeCheckLessonId,
  language: "en" as const,
  pages: cashFlowKnowledgeCheckPages.map((page, index) => ({
    ...page,
    id: `${cashFlowKnowledgeCheckLessonId}-authored-page-${index + 1}-en`,
  })) as [LessonPage, LessonPage, LessonPage, LessonPage, LessonPage],
  questions: cashFlowKnowledgeCheckQuestions.map((question, index) => ({
    ...question,
    id: `${cashFlowKnowledgeCheckLessonId}-authored-en-q${index + 1}`,
  })),
};

const expenseClassificationLessonId = "household-budget-design-chapter-3-lesson-1";

const expenseClassificationPages: LessonPage[] = [
  {
    id: "",
    title: "Classify spending to answer a planning question",
    editorialStatus: "research_completed",
    learningObjectives: [
      "Explain how expense categories support a specific household budgeting decision.",
      "Separate descriptive classifications from moral judgments about spending.",
      "Identify why a single label cannot describe every useful feature of a cost.",
    ],
    paragraphs: [
      "Expense classification is a way to organize spending information for a stated planning task. A category can help a household estimate what may recur, identify a due date, compare a plan with actual records, or examine which amounts could change. The classification does not by itself prove that an expense is necessary, wasteful, safe to reduce, or more important than another person's needs. A useful system describes costs clearly enough to support discussion without assigning blame to the people who incur them.",
      "One expense can have several valid labels because categories answer different questions. Rent might be a housing cost, a recurring commitment, and a relatively predictable amount due on a known date. A household may also regard housing as essential for its current circumstances, but that judgment depends on housing access, safety, household members, and local alternatives. A budget should state which dimension it is recording rather than use one label as if it captured every feature.",
      "A common first dimension is purpose: housing, food, transport, health, communications, debt, education, or another category useful to the household. Purpose groups similar uses, but it does not explain how often a payment occurs or whether its amount changes. Another dimension is timing: weekly, monthly, seasonal, annual, one-time, or irregular. A third is predictability: fixed by an agreement, variable with use, or uncertain. These dimensions can be recorded side by side rather than forced into a single list.",
      "Classification should follow the decision. A household preparing a cash-flow calendar needs dates and expected amounts. Someone comparing actual spending with a plan needs transaction records and useful categories. A household planning for a yearly fee needs its due date and a method for reserving funds, not only an average monthly category. A worksheet built for one purpose may need different fields for another. Start by asking what the user wants to understand, then collect only the detail that helps answer it.",
      "The CFPB's Your Money, Your Goals toolkit includes a spending tracker for recording and reviewing purchases, bills, and money choices. It can prompt a learner to capture date, description, and amount. The tool does not determine the correct categories for every culture or household, and its US context is not a universal rulebook. Learners can adapt labels to local language and context while preserving enough information to verify calculations. For an educational exercise, invented purchases are sufficient; no one needs to disclose personal statements.",
    ],
    definitions: [
      { term: "Expense classification", explanation: "A descriptive label or set of labels used to organize a cost for a stated analysis or planning decision." },
      { term: "Purpose category", explanation: "A grouping based on what a cost is for, such as housing, food, transport, or health." },
      { term: "Classification dimension", explanation: "One feature of a cost, such as purpose, timing, variability, predictability, or flexibility." },
    ],
    tables: [{
      title: "Different labels answer different questions",
      headers: ["Dimension", "Question", "Possible description"],
      rows: [
        ["Purpose", "What is the cost for?", "Housing, food, transport"],
        ["Timing", "When does it occur?", "Weekly, monthly, annual, irregular"],
        ["Amount pattern", "How does the amount behave?", "Fixed, variable, estimated"],
        ["Decision context", "How does the household view it?", "Essential to this situation, flexible, under review"],
      ],
    }],
    exercise: "Choose four fictional expenses. Give each a purpose and a timing label, then explain one planning question those labels help answer and one question they do not answer.",
    references: [references.cfpbToolkit, references.cfpbSpendingTracker],
  },
  {
    id: "",
    title: "Distinguish fixed, variable, and irregular amounts",
    editorialStatus: "research_completed",
    learningObjectives: [
      "Distinguish amount predictability from expense purpose and importance.",
      "Recognize that fixed amounts can still be reviewed and variable amounts can be essential.",
      "Choose a suitable estimate method for costs that change or occur irregularly.",
    ],
    paragraphs: [
      "A fixed expense has an amount that is relatively stable for a stated period under the assumptions being used. Rent under a current agreement may be fixed through that agreement's period, while a phone plan may have a recurring base charge. “Fixed” does not mean permanent, legally unchangeable, or automatically affordable. It also does not tell whether the cost is essential, flexible, or open to review. State the time frame and evidence behind the label; an old bill may not reflect a current amount.",
      "A variable expense changes with use, price, season, or another factor. A utility bill can vary with weather and consumption; food purchases can vary with prices, household size, and timing. Variable does not mean optional. Some variable costs support essential needs, and a fixed charge may be less important to one household than a changing health or care cost. Do not equate predictability with importance. A learner should capture a realistic range or recent pattern when one precise amount would hide meaningful variation.",
      "An irregular expense occurs unevenly or is difficult to predict in timing or amount. Examples might include a repair or an unplanned replacement, although individual circumstances differ. A periodic expense is expected to recur on a known or approximate longer interval, such as an annual registration or school fee. These labels help distinguish an unexpected event from a less frequent but foreseeable cost. Both may be missing from a monthly bill list if the learner only records payments that happen every month.",
      "Estimate methods should fit the evidence and decision. A recent bill can establish a prior month's utility amount but not guarantee the next one. Several past records may support a range; a current quote may inform an upcoming repair, but not final cost. A periodic invoice can supply a due amount and date. If evidence is limited, label the number as an estimate and consider an alternative case. Do not convert an average into a claim that the same payment occurs every month.",
      "Purpose and variability remain separate. A household could classify groceries as food, variable, weekly, and essential within its own context. A subscription might be communications or entertainment, fixed, recurring, and under review. Those labels are not universal verdicts. The family using the budget decides which distinctions help its planning and what consequences a change could have. An educator should invite explanation rather than score learners on whether their household choices match a template.",
    ],
    examples: [{
      title: "Separate amount pattern from purpose",
      illustrative: true,
      steps: [
        "A fictional $90 electricity bill is classified as utilities by purpose.",
        "Its amount is variable across months and its timing is monthly.",
        "Those labels say nothing by themselves about whether electricity use is essential or reducible.",
        "A current bill and local context are needed for a real estimate or decision.",
      ],
      conclusion: "Purpose, timing, and predictability can be recorded independently.",
    }],
    exercise: "Classify a fictional rent payment, utility bill, prescription cost, and annual fee by purpose, timing, and amount pattern. Explain why at least one cost has more than one useful label.",
    references: [references.cfpbSpendingTracker, references.cfpbToolkit, references.cfpbBillCalendar],
  },
  {
    id: "",
    title: "Separate monthly averages from cash due dates",
    editorialStatus: "research_completed",
    learningObjectives: [
      "Calculate a monthly planning average for a periodic cost.",
      "Explain why an average does not replace the full amount due on its actual date.",
      "Avoid double counting a reserve contribution and the later bill payment.",
    ],
    paragraphs: [
      "A periodic cost can be translated into a monthly planning amount while retaining its actual payment date. Suppose a fictional annual registration costs $120 and the next due date is twelve months away. Dividing $120 by twelve yields a $10 monthly planning amount. This average can help a learner think about setting aside resources across the year. It does not mean the organization will accept $10 each month, or that $10 will be enough if the amount or due date changes.",
      "The cash-flow schedule should show the actual $120 outflow on the due date. If the household also records $10 monthly transfers into an included reserve, those transfers need a consistent account boundary: they may be internal movements rather than additional household spending. When the annual fee is later paid, count the external payment once. If the reserve account is outside the chosen boundary, show the contribution leaving the tracked account and be clear that the reserved funds are not available for other listed costs.",
      "The method is a planning choice, not a universal obligation. Some households cannot reserve an average amount each month; income timing or competing needs may make that unrealistic. A budget should show the difference between the amount needed by a due date, an intended reserve contribution, and money actually held. Do not call a planned contribution “savings” already available unless it has in fact been set aside and remains accessible under the household's definition.",
      "The same distinction applies to seasonal utilities, school costs, insurance renewals, and other less frequent payments. A twelve-month average can smooth comparison, while the dated calendar displays the full payment when it is expected. Both views can be useful, but they answer different questions. A monthly average can hide a near-term bill; a single due-date entry can obscure the longer-term annual cost. Label which representation is a summary and which one drives the cash sequence.",
      "When the amount is uncertain, use an evidence-based estimate or range and note its source date. An old invoice may be a starting point, not confirmation of the next price. A current notice or provider statement may be more relevant. The CFPB bill calendar and spending tracker can help record due dates and prior spending; neither supplies a universal formula for every country or contract. The learner should keep assumptions visible and check current terms when actual obligations are involved. A reserve plan should also distinguish a target from funds already accumulated: twelve planned contributions do not prove that twelve deposits occurred. If the due date is closer than the planning interval, show the current amount set aside and the remaining gap separately. This makes the schedule more transparent without implying that one household can use the same method as every other household.",
    ],
    formulas: [{
      expression: "Monthly planning average = periodic cost ÷ number of months in the planning interval",
      explanation: "This spreads a cost for comparison or reserve planning; it does not change the actual date or amount owed.",
      variables: [
        { symbol: "periodic cost", meaning: "The stated amount expected for the less-frequent expense." },
        { symbol: "planning interval", meaning: "The number of months over which the learner chooses to plan." },
      ],
      workedCalculation: "$120 annual fee ÷ 12 months = $10 monthly planning average; the dated cash-flow entry remains $120 when due.",
    }],
    tables: [{
      title: "Average and due-date views",
      headers: ["View", "Amount", "Use"],
      rows: [
        ["Monthly planning average", "$10 per month", "Compare or plan a possible reserve contribution"],
        ["Dated bill", "$120 on its due date", "Model the full expected outflow in the payment period"],
        ["Actual reserve", "Amount already set aside", "Record only funds that truly exist inside the chosen boundary"],
      ],
    }],
    exercise: "For a fictional $240 annual fee due in eight months, calculate a monthly planning average and show how the full fee appears on a cash-flow calendar. Explain what evidence would verify the amount and due date.",
    references: [references.cfpbBillCalendar, references.cfpbCashFlowBudget, references.cfpbSpendingTracker],
  },
  {
    id: "",
    title: "Apply multiple labels without judging the household",
    editorialStatus: "research_completed",
    learningObjectives: [
      "Apply purpose, timing, variability, and decision-context labels to one case.",
      "Explain why essentiality and flexibility depend on household circumstances.",
      "Use classification to frame questions rather than prescribe a universal spending choice.",
    ],
    paragraphs: [
      "Consider a fictional monthly list: rent $700, groceries $280, electricity $90, phone $50, transit $60, medication $40, and an annual $120 permit due this month. One way to classify these entries is by purpose: housing, food, utilities, communications, transport, health, and a periodic fee. Further labels might identify rent and phone as recurring with relatively predictable amounts, electricity and groceries as variable, and the permit as periodic. These are working descriptions, not conclusions about what the household should cut.",
      "Essentiality and flexibility should be considered separately from amount pattern. A medication amount may vary but still be important to health. A phone plan may be a stable contract but the service could be needed for work, safety, or caregiving. Transit might be the only available route to employment or school. A household's options depend on location, accessibility, provider terms, and personal circumstances. A spreadsheet cannot infer these facts from a category name, and a teacher should not assume that a smaller number means a harmless reduction.",
      "The permit can be represented as a full $120 outflow on its due date. If a learner wants a year-round planning view, $120 divided by twelve is $10 per month, but this month still includes the full payment. A reserve contribution and the bill must not both be counted as new outflows if the transfer occurs inside the account boundary. State whether the worksheet tracks one account or multiple accounts and apply the transfer convention consistently.",
      "Classification helps formulate neutral questions: Which amounts are fixed under current terms? Which vary with use? Which bills are due before the next income date? Which less-frequent costs can be anticipated? What evidence supports each amount? Which changes might affect wellbeing or obligations? Asking questions is different from deciding that a household is irresponsible or that a category should be eliminated. Financial education should help people understand constraints and compare their own options without shame.",
      "The CFPB spending tracker is a structured way to record actual spending, while a budget list records expected costs. Comparing them can show differences, but the categories still need to fit the learner's purpose. A past purchase does not automatically predict the next period, and a planned estimate is not an actual transaction. Keep the two records distinct, use dates, and note why an amount is estimated. This enables review without confusing intended spending with what occurred. The same receipt might be tagged as food and as a purchase made on a particular date; those labels describe different dimensions rather than competing answers. A household may also add a context note if a cost serves several purposes or supports caregiving, access, or work. Use only notes needed for the plan, and do not infer a person's priorities from the category name alone.",
    ],
    examples: [{
      title: "Classify a periodic cost without double counting",
      illustrative: true,
      steps: [
        "A fictional permit costs $120 and is due this month.",
        "For a year-round view, its monthly average is $10.",
        "The cash-flow calendar records the full $120 at the due date.",
        "If $10 reserve transfers are already counted within the model, treat the later transfer/payment consistently within the selected boundary.",
      ],
      conclusion: "A summary average can inform planning while the due-date amount drives the dated schedule.",
    }],
    exercise: "Use the fictional list to assign at least two classification dimensions per item. Choose one cost whose essentiality depends on context and explain what information a respectful review would need.",
    references: [references.cfpbSpendingTracker, references.cfpbBillCalendar, references.cfpbCashFlowBudget],
  },
  {
    id: "",
    title: "Review classifications and protect private information",
    editorialStatus: "research_completed",
    learningObjectives: [
      "Review whether each classification matches its purpose and available evidence.",
      "Distinguish estimates, planned costs, and observed transactions.",
      "Use privacy-aware methods when practicing expense tracking.",
    ],
    paragraphs: [
      "A review begins with the question the classification is intended to answer. If the goal is to create a cash-flow calendar, check that dates and expected amounts are present. If the goal is to compare actual spending with a plan, make sure transaction records are distinguished from estimates. If the goal is to anticipate periodic costs, check the interval and due date. A category list that does not support the stated task may need refinement, but adding more labels is not automatically better. Keep the system understandable to the people using it.",
      "Check for common classification errors. Do not assume fixed means essential, variable means discretionary, or irregular means impossible to anticipate. Do not combine a category subtotal with the individual dated items as if both were separate payments. Do not divide a periodic cost into monthly averages and then forget the full amount due. Do not treat money transferred within an included set of accounts as new income or external spending. These checks reduce distortion while preserving the household's own choices about boundaries and priorities.",
      "When evidence is limited, name the uncertainty. “Electricity was $90 last month” describes an observed amount; “electricity will be $90 next month” is an estimate unless current evidence confirms it. “Annual permit due in July” needs a current notice or official record for a real case. The CFPB tracker can support recording actual entries, while the bill calendar can organize due dates. Access dates and current local requirements matter when using external guidance, particularly if rules or contract terms may have changed.",
      "Protect privacy in instruction and practice. A class can use fictional receipts and invented household details without asking students to show statements, disclose debt, or name benefit programs. If someone chooses to use real documents, collect the minimum detail needed, keep access limited, and follow appropriate consent and data-protection practices. Do not share account passwords or full identifiers with an educator or general AI service. A learner's grade should reflect the quality of analysis, not the amount of personal information they reveal.",
      "A final classification should be useful, respectful, and revisable. Costs can change purpose, timing, or importance as circumstances change. An annual label may become monthly; a fixed contract may renew at a different amount; a one-time event may reveal a recurring pattern. Record why a label was used and when it was reviewed. ChatGPT can help format a table or suggest neutral questions, but it cannot verify a private transaction or local rule. Use current records and authoritative sources for facts, and keep human context central to interpretation.",
    ],
    tables: [{
      title: "Classification quality check",
      headers: ["Check", "Question"],
      rows: [
        ["Purpose", "Does the label describe what the cost is for?"],
        ["Timing", "Is the frequency or due date stated?"],
        ["Evidence", "Is the amount actual, scheduled, or estimated?"],
        ["Boundary", "Are transfers and totals counted consistently?"],
        ["Respect", "Does the analysis avoid assumptions about personal worth or choices?"],
      ],
    }],
    exercise: "Review your fictional classifications from this lesson. Correct any fixed/essential or variable/discretionary assumption, mark one estimate, and state what source could verify a real due date.",
    references: [references.cfpbToolkit, references.cfpbSpendingTracker, references.cfpbBillCalendar, references.fdicMoneySmart],
  },
];

const expenseClassificationQuestions: Omit<LessonQuestion, "id">[] = [
  {
    type: "multiple-choice",
    prompt: "What is the main purpose of classifying household expenses?",
    options: [
      "Organize costs to support a stated planning or review question",
      "Judge whether a household is responsible",
      "Prove every future amount will remain unchanged",
      "Replace bills and transaction records",
    ],
    answer: "Organize costs to support a stated planning or review question",
    explanation: "Classification is an organizational tool; it does not make moral judgments or replace current evidence.",
  },
  {
    type: "true-false",
    prompt: "A fixed expense is automatically essential and impossible to change.",
    answer: false,
    explanation: "Fixed describes amount predictability within a stated period; it does not determine importance, permanence, or flexibility.",
  },
  {
    type: "multiple-choice",
    prompt: "Which label best describes an electricity bill whose amount changes with use?",
    options: ["Variable amount", "Guaranteed fixed amount", "One-time receipt", "Completed transfer"],
    answer: "Variable amount",
    explanation: "The amount pattern is variable; its purpose and importance are separate classification dimensions.",
  },
  {
    type: "multiple-choice",
    prompt: "A $120 annual fee is due in twelve months. What is its monthly planning average?",
    options: ["$5", "$10", "$12", "$120"],
    answer: "$10",
    explanation: "$120 ÷ 12 = $10 per month as an average for planning; the full due-date amount remains $120.",
  },
  {
    type: "true-false",
    prompt: "The $10 monthly average for a $120 annual fee means the actual due-date payment is only $10.",
    answer: false,
    explanation: "The average is a planning representation; the dated cash-flow entry remains the full $120 when due.",
  },
  {
    type: "multiple-choice",
    prompt: "Which expense could be variable in amount and still important to a household?",
    options: [
      "A medication cost that changes but supports a health need",
      "Only a fixed rent payment",
      "No variable expense can be important",
      "Only an annual fee",
    ],
    answer: "A medication cost that changes but supports a health need",
    explanation: "Amount predictability and importance are separate dimensions; context determines how a household views a cost.",
  },
  {
    type: "multiple-choice",
    prompt: "When should a spending category subtotal be entered as another dated outflow?",
    options: [
      "It should not be duplicated if its dated purchases are already listed",
      "Every time the category contains more than one purchase",
      "Only when the month ends",
      "Whenever the subtotal is an estimate",
    ],
    answer: "It should not be duplicated if its dated purchases are already listed",
    explanation: "A subtotal summarizes its component events and should not be counted again as a separate payment.",
  },
  {
    type: "true-false",
    prompt: "An expense can be classified by purpose, timing, and amount pattern at the same time.",
    answer: true,
    explanation: "These dimensions answer different questions and can be recorded together.",
  },
  {
    type: "multiple-choice",
    prompt: "Which source is most useful for confirming an actual past purchase?",
    options: [
      "A dated receipt or transaction record",
      "A future estimate with no source",
      "A general category label",
      "An AI-generated guess",
    ],
    answer: "A dated receipt or transaction record",
    explanation: "A contemporaneous receipt or transaction entry is evidence of a past event; an estimate or label is not.",
  },
  {
    type: "multiple-choice",
    prompt: "Which approach is appropriate for a classroom expense-classification exercise?",
    options: [
      "Use fictional data and assess reasoning without requiring personal disclosure",
      "Require learners to upload full account statements",
      "Ask for account passwords to verify spending",
      "Assume every household uses the same priorities",
    ],
    answer: "Use fictional data and assess reasoning without requiring personal disclosure",
    explanation: "Fictional data can test classification skills while protecting learners' financial privacy and avoiding universal assumptions.",
  },
];

export const authoredHouseholdExpenseClassificationLesson = {
  courseId: "financial-literacy-household-budget-design",
  lessonId: expenseClassificationLessonId,
  language: "en" as const,
  pages: expenseClassificationPages.map((page, index) => ({
    ...page,
    id: `${expenseClassificationLessonId}-authored-page-${index + 1}-en`,
  })) as [LessonPage, LessonPage, LessonPage, LessonPage, LessonPage],
  questions: expenseClassificationQuestions.map((question, index) => ({
    ...question,
    id: `${expenseClassificationLessonId}-authored-en-q${index + 1}`,
  })),
};

const expenseClassificationPrinciplesLessonId = "household-budget-design-chapter-3-lesson-2";

const expenseClassificationPrinciplesPages: LessonPage[] = [
  {
    id: "",
    title: "Design a classification system around its purpose",
    editorialStatus: "research_completed",
    learningObjectives: [
      "Explain how the purpose of an analysis determines the expense categories it needs.",
      "Distinguish a classification system from an objective description of all household priorities.",
      "State scope and unit-of-analysis choices before grouping expense information.",
    ],
    paragraphs: [
      "An expense classification system is a model: it groups observations according to rules chosen for a particular purpose. A system designed to compare monthly cash flow needs dates, amounts, and a consistent definition of included funds. A system designed to review spending patterns may group transactions by use, such as food, transport, or health. A plan for periodic costs may need an interval and due date. There is no single category list that answers every question. Start by identifying the decision or comparison the system is intended to support.",
      "The categories are not the expenses themselves. A receipt, bill, or account entry is evidence of an event; a label is an interpretation applied to that event. A transaction might be assigned to “household supplies” in one system and split between food and personal care in another. Either method can be useful if it is defined consistently and the information supports it. The label does not change the original transaction or establish why a person made the purchase.",
      "Set the scope before classifying. Decide which period is covered, which account or household boundary is included, whether the records are planned or actual, and what counts as an expense. Transfers between accounts in the same boundary should not silently become new household spending. A refund or reimbursement may need its own treatment depending on the question. If the convention changes, document it because totals from different scopes may not be comparable.",
      "Choose the unit of analysis as well. A unit might be a transaction, bill, purchase item, recurring obligation, or category total. Transaction-level detail can answer questions about dates and merchant records; a bill-level view can emphasize due dates; a category total can summarize a period. Mixing these units without labels risks double counting. For example, adding a monthly food subtotal to each grocery transaction would count the same purchases twice unless one figure is explicitly a separate planned amount.",
      "The CFPB's Your Money, Your Goals toolkit includes a spending tracker to help people record and review spending. It provides a practical structure for observations, not a universal theory of household priorities. When adapting a tracker, explain its purpose and keep categories understandable to the people using it. A more detailed taxonomy is not automatically more accurate; unnecessary detail can make consistent entry harder and expose information that the decision does not require.",
      "A category design should also consider the effort required to use it. If two people interpret a label differently, the resulting totals may look consistent but reflect different rules. Define examples for common ambiguous records, keep a place for unresolved items, and review whether the extra detail changes the decision. For a broad monthly overview, a few stable categories may be clearer; a targeted review can add detail for a limited period.",
    ],
    definitions: [
      { term: "Classification system", explanation: "A defined set of rules for grouping expense observations to answer a particular question." },
      { term: "Unit of analysis", explanation: "The item being classified, such as a transaction, bill, purchase item, or period total." },
      { term: "Scope", explanation: "The period, accounts, transaction types, and conventions included in an expense review." },
    ],
    tables: [{
      title: "Purpose determines useful fields",
      headers: ["Purpose", "Useful unit", "Important fields"],
      rows: [
        ["Cash-flow planning", "Dated event", "Amount, due date, account boundary"],
        ["Spending review", "Transaction", "Date, description, amount, purpose"],
        ["Periodic-cost planning", "Obligation", "Interval, due date, amount estimate"],
        ["Budget summary", "Category total", "Period, inclusion rule, source transactions"],
      ],
    }],
    exercise: "Choose one fictional question about household expenses. Define the period, boundary, unit of analysis, and three fields the classification system needs to answer it.",
    references: [references.cfpbToolkit, references.cfpbSpendingTracker],
  },
  {
    id: "",
    title: "Choose category rules that prevent double counting",
    editorialStatus: "research_completed",
    learningObjectives: [
      "Distinguish single-category systems from multi-label systems.",
      "Apply a consistent rule to mixed purchases and overlapping categories.",
      "Explain why category totals should reconcile with their underlying observations.",
    ],
    paragraphs: [
      "A category structure can be hierarchical, single-choice, or multi-label. A hierarchical system might place “groceries” under “food” and “food” under “living costs.” A single-choice system assigns each transaction to one category at a given level. A multi-label system may attach purpose, timing, and variability labels to the same event. Each structure has trade-offs. A single-choice total is easier to reconcile, while multiple labels can answer richer questions but must not be added together as if they were separate expenses.",
      "Write a rule for transactions that could fit more than one category. A store receipt might contain groceries and cleaning supplies. If the itemized amounts are available and the distinction matters, a learner can split the transaction into components while ensuring the pieces add to the receipt total. If the receipt is not itemized, a primary-purpose rule or an “unclassified” category may be more honest than inventing a precise split. The correct approach depends on the decision and the evidence.",
      "Suppose a fictional $60 receipt contains $48 in food and $12 in cleaning supplies. If the system classifies by item and the record supports those amounts, the category entries should be $48 and $12, which reconcile to $60. Do not also count the full $60 as an additional household-supplies expense. If the system instead labels the whole receipt “mixed household purchase,” record $60 once and explain that the categories are less detailed. Both conventions preserve the total; a silent combination would not.",
      "Overlapping labels need clear aggregation rules. A transaction may be tagged “essential in this context” and “variable,” but those labels describe different dimensions. Summing all values tagged essential and then adding all values tagged variable would count many events more than once. Keep amount categories mutually exclusive when calculating totals, or aggregate one dimension at a time. State whether totals overlap so a reader does not mistake a multi-label count for distinct dollars.",
      "The CFPB spending tracker is designed to help record spending, but a household still decides which categories make sense for its review. Document definitions before the comparison period and apply them to all records. If a transaction cannot be classified, preserve its amount in an unresolved category rather than omitting it. This keeps the total visible while identifying a data-quality question. A classification system should make uncertainty inspectable instead of hiding it inside a falsely precise category.",
      "For calculations, verify both the entry-level rules and the category-level totals. A reconciliation check can compare included records with classified amounts, while a duplicate check looks for the same receipt represented at both item and transaction level. Record exclusions and explain whether unresolved records remain in the total. These checks do not prove every source record is complete, but they make arithmetic and classification decisions easier to review.",
    ],
    examples: [{
      title: "Reconcile a mixed receipt",
      illustrative: true,
      steps: [
        "A fictional receipt totals $60 and lists $48 in food and $12 in cleaning supplies.",
        "An itemized system records $48 and $12 as separate categories.",
        "The two entries reconcile to the original $60 total.",
        "Do not add another $60 mixed-purchase entry to those components.",
      ],
      conclusion: "Split or group a purchase using a documented rule, and count its dollars once.",
    }],
    exercise: "Create a classification rule for a mixed $84 receipt. Show either a supported item split or one primary category, and verify that the total remains $84 without duplication.",
    references: [references.cfpbSpendingTracker, references.cfpbToolkit],
  },
  {
    id: "",
    title: "Preserve comparability when categories or records change",
    editorialStatus: "research_completed",
    learningObjectives: [
      "Explain how changing category definitions can affect comparisons over time.",
      "Distinguish observed transactions from estimates and planned amounts.",
      "Document recoding decisions so another reviewer can reproduce a comparison.",
    ],
    paragraphs: [
      "Comparing periods requires consistent definitions or an explicit mapping between them. If a learner counted delivery fees inside “food” last month but records them under “transport and services” this month, a category change may reflect the classification rule rather than a real change in spending. Keep the original label and define a mapping when categories are revised. A comparison should disclose whether the earlier period was recoded or whether the new categories begin on a stated date.",
      "Separate actual records from estimates and budgets. An account transaction or dated receipt documents an event that occurred; a planned budget is an expectation; an estimate fills an evidence gap. A tracker can contain all three only if it labels them clearly. If planned and actual amounts are combined, a reviewer cannot tell whether a difference is a forecast error, a new obligation, or a duplicate record. Record the source and date associated with material estimates.",
      "A useful audit trail identifies the original record, chosen unit, category rule, and any split or recoding. For example, if a $60 transaction is separated into $48 food and $12 supplies, retain the receipt reference or the basis for the split. If the source does not support a split, note that the amount remains grouped. An audit note need not store sensitive details; it only needs enough information to explain how the classification was derived.",
      "Consistency does not mean categories can never change. A household may add a new category when a decision requires it, combine categories that are too detailed, or separate a formerly grouped cost. What matters is that the change and its effective period are visible. If comparing totals, state that some records were recoded or show both the old and new views. Avoid claiming a trend based on figures produced by different rules without explaining the limitation.",
      "The CFPB spending tracker can support consistent recording, but it does not automatically make observations comparable. The learner must decide how to treat missing receipts, refunds, split payments, reimbursements, and transfers within the defined scope. Those conventions can vary with the question. When no evidence settles an allocation, state what is unknown and preserve the original total. This protects the distinction between the data, the rule applied to it, and the conclusion drawn from the resulting categories.",
      "A robust comparison also records the date on which a rule was applied and who approved a material recoding. If the records cannot be mapped confidently, report the periods separately rather than force a false equivalence. A small sample may make a pattern unstable, so describe the number and coverage of records when it affects interpretation. These practices help readers distinguish a real change in observed costs from a change in measurement.",
    ],
    tables: [{
      title: "Keep the evidence and interpretation distinct",
      headers: ["Layer", "Example", "What it establishes"],
      rows: [
        ["Record", "Dated $60 receipt", "A transaction amount and date, subject to the record's accuracy"],
        ["Rule", "Split by item when item amounts are shown", "How the receipt is assigned to categories"],
        ["Result", "$48 food and $12 supplies", "The output of applying that rule"],
        ["Conclusion", "Food category total for the period", "A summary limited by scope and classification consistency"],
      ],
    }],
    exercise: "Describe how you would compare two months if the category labels changed between them. State what you would preserve, recode, or disclose before making a trend claim.",
    references: [references.cfpbSpendingTracker, references.cfpbToolkit],
  },
  {
    id: "",
    title: "Interpret categories without mistaking them for priorities",
    editorialStatus: "research_completed",
    learningObjectives: [
      "Distinguish descriptive categories from judgments about need, value, or flexibility.",
      "Explain how household context affects interpretations of the same expense.",
      "Identify limits of comparisons across households and geographic settings.",
    ],
    paragraphs: [
      "An expense category describes how a record is grouped; it does not prove a universal priority. A phone payment could support employment, accessibility, education, family care, or several purposes. Transit may be essential where other options are unavailable, while a different household may use it occasionally. A label such as “discretionary” should not be assigned solely because a cost is absent from a narrow list of basic needs. Ask what context matters and avoid treating the category as a judgment of character.",
      "Classification also does not determine flexibility. A fixed contract may be difficult or costly to change during a term. A variable purchase can be connected to an essential need, and a periodic payment may be mandatory under an agreement. A learner should examine timing, contractual terms, health and safety, access, and local alternatives before interpreting possible changes. A category total alone does not provide that context.",
      "Comparisons across people or locations need particular care. Prices, public services, household sizes, work patterns, family responsibilities, and available products differ. A higher category amount does not by itself show waste or poor planning; it could reflect a higher local price, a different need, or a more complete set of records. A benchmark can raise a question, but it cannot diagnose an individual household without relevant context and suitable data.",
      "A respectful analysis uses neutral questions: What is included? Which records support the amount? How does timing affect cash availability? Is the label about purpose, frequency, predictability, or a household-defined priority? What information is missing? These questions encourage people to explain their own circumstances rather than defend a score. If a category is not useful for the decision, remove it or redefine it transparently instead of retaining a label that misleads.",
      "The CFPB toolkit supports financial conversations and structured tracking, but its materials are prompts, not universal rankings of what people should spend. Use an educator's worksheet to help the learner describe choices and trade-offs, not to impose a single category system. Where legal, benefits, tax, or provider rules matter, consult current local authorities or qualified support. An expense classification is a small analytical tool; it cannot substitute for human context or individualized professional judgment.",
      "A category can also serve as a shared shorthand within one household, but participants should agree on its meaning before comparing entries. If one person uses “communications” only for phone service and another includes internet access, the combined total may be inconsistent. A short definition, example, and exception rule can reduce this ambiguity. Still, no taxonomy captures every purpose behind a purchase, and a learner should not infer private motivations from the transaction label.",
    ],
    examples: [{
      title: "Two households, same label, different meaning",
      illustrative: true,
      steps: [
        "Two fictional households each record a $50 phone cost.",
        "The category label records communications and a recurring amount.",
        "One household may rely on the service for work; another may use it differently.",
        "The amount and category alone do not establish which household can change the service.",
      ],
      conclusion: "Classification describes records; household context informs interpretation.",
    }],
    exercise: "Choose a fictional category and write two different household contexts that change its interpretation. Identify what the category alone can establish and what it cannot.",
    references: [references.cfpbToolkit, references.cfpbSpendingTracker, references.fdicMoneySmart],
  },
  {
    id: "",
    title: "Review the system and communicate its limitations",
    editorialStatus: "research_completed",
    learningObjectives: [
      "Evaluate whether a classification system is clear, consistent, and proportionate to its purpose.",
      "State what expense totals can and cannot demonstrate.",
      "Apply privacy safeguards when gathering or reviewing spending records.",
    ],
    paragraphs: [
      "A good review asks whether another person can understand the system and reproduce its totals. Are the period and boundary clear? Does each row have a defined unit? Are categories mutually exclusive where they must be summed? Are overlapping labels reported separately? Do estimates and actual records use different status labels? Can a reviewer trace a summary to its source entries? If the answer to these questions is no, revise the method before drawing conclusions. A polished table is not a substitute for transparent rules.",
      "Check the system's limits as well. A category total describes classified records within the selected scope; it does not automatically show future spending, affordability, household wellbeing, or a person's priorities. Missing records can bias a summary. Averages can hide dates and variation. A classification may also exclude cash purchases or costs paid by another household member. Name material gaps instead of assuming that unrecorded means zero.",
      "When rules change, document the reason and period affected. A new category may help answer a question, but comparisons should either preserve prior definitions or explain how older entries were mapped. Do not quietly change labels to produce a preferred result. If the system cannot reliably distinguish two categories from the available records, combine them or use an unresolved label until better evidence exists. Honest uncertainty is more useful than unsupported precision.",
      "Protect privacy during collection. For a classroom exercise, fictional receipts and invented amounts are enough to test classification principles. Do not require account credentials, full bank statements, names, account numbers, or sensitive family information. If real records are voluntarily used in another setting, collect only what is needed and control who can see it. An educator can assess the reasoning process without taking possession of a learner's financial history.",
      "The CFPB spending tracker can help record spending and ask questions about money choices, but learners should adapt categories to the context and check local sources where specific rules matter. ChatGPT can assist with drafting neutral category labels or checking arithmetic; it is not evidence that a transaction occurred or that a rule applies. A sound conclusion states the purpose, scope, classification rule, main pattern, and limitation. That allows the reader to evaluate the result without mistaking a simple grouping system for a complete account of household life.",
      "A communication summary should use plain language and avoid ranking people. State the reporting period, what was included, how uncertain or missing entries were treated, and whether labels overlap. Avoid publishing details that could identify a household, and omit sensitive fields that are unnecessary to explain the method. If another reader could reasonably interpret a label differently, provide a definition or example. These practices make the analysis more reproducible while limiting disclosure.",
    ],
    tables: [{
      title: "Classification system review",
      headers: ["Test", "Review question"],
      rows: [
        ["Purpose", "Does the system answer the stated budgeting question?"],
        ["Consistency", "Are similar records treated by the same documented rule?"],
        ["Reconciliation", "Do category totals reconcile to the included records?"],
        ["Evidence", "Are actuals, estimates, and plans distinguished?"],
        ["Privacy", "Is every collected detail necessary for the task?"],
      ],
    }],
    exercise: "Write a short review of a fictional expense taxonomy. State its purpose, one rule for ambiguous transactions, one comparability limit, and one privacy safeguard.",
    references: [references.cfpbToolkit, references.cfpbSpendingTracker, references.fdicMoneySmart],
  },
];

const expenseClassificationPrinciplesQuestions: Omit<LessonQuestion, "id">[] = [
  {
    type: "multiple-choice",
    prompt: "What should determine the categories in an expense classification system?",
    options: [
      "The question or decision the system is meant to support",
      "A universal list that applies identically to every household",
      "The category names that produce the highest totals",
      "The assumption that each label explains every feature of a cost",
    ],
    answer: "The question or decision the system is meant to support",
    explanation: "A classification system is designed for a purpose; different questions may need different fields and categories.",
  },
  {
    type: "multiple-choice",
    prompt: "Which choice defines the unit of analysis?",
    options: [
      "Whether a row represents a transaction, bill, purchase item, or category total",
      "The household's preferred currency",
      "The number of months in the year",
      "Whether the expense is morally acceptable",
    ],
    answer: "Whether a row represents a transaction, bill, purchase item, or category total",
    explanation: "The unit of analysis is the item being classified and determines how records should be grouped or summarized.",
  },
  {
    type: "true-false",
    prompt: "A transaction can have multiple labels, but overlapping labels must not be added together as if each represented separate dollars.",
    answer: true,
    explanation: "Multiple labels can describe different dimensions; summing overlapping groups can double count the same transaction.",
  },
  {
    type: "number",
    prompt: "A supported split assigns $48 to food and $12 to cleaning supplies. What total should reconcile to the original mixed receipt?",
    answer: 60,
    explanation: "$48 + $12 = $60, matching the original receipt total.",
  },
  {
    type: "multiple-choice",
    prompt: "If itemized records do not support splitting a mixed purchase, what is a defensible approach?",
    options: [
      "Use a documented primary-purpose or unresolved category rule",
      "Invent exact amounts for each category",
      "Count the full transaction in every possible category",
      "Omit the transaction from the total",
    ],
    answer: "Use a documented primary-purpose or unresolved category rule",
    explanation: "A transparent rule preserves the amount without pretending to have detail the evidence does not provide.",
  },
  {
    type: "multiple-choice",
    prompt: "What must be considered before comparing category totals from two periods with different labels?",
    options: [
      "Whether definitions are consistent or the records need a documented mapping",
      "Whether the newer total is larger",
      "Whether all costs are fixed",
      "Whether the labels sound similar",
    ],
    answer: "Whether definitions are consistent or the records need a documented mapping",
    explanation: "A change in categories can create an apparent trend even when the underlying spending did not change.",
  },
  {
    type: "true-false",
    prompt: "An expense category alone establishes whether a household can safely reduce that cost.",
    answer: false,
    explanation: "Safety, contracts, accessibility, health, local alternatives, and household context are not established by a category label.",
  },
  {
    type: "multiple-choice",
    prompt: "How should an expense with incomplete evidence be handled in a classification system?",
    options: [
      "Retain its amount with an unresolved or qualified label and document the gap",
      "Delete it so category totals appear precise",
      "Assign it to the category with the smallest total",
      "Treat the estimate as an observed transaction",
    ],
    answer: "Retain its amount with an unresolved or qualified label and document the gap",
    explanation: "Keeping the amount visible while naming uncertainty avoids omission and false precision.",
  },
  {
    type: "multiple-choice",
    prompt: "Which record best supports the fact that a past purchase occurred?",
    options: [
      "A dated transaction record or receipt",
      "A category definition",
      "A future budget estimate",
      "A general recommendation",
    ],
    answer: "A dated transaction record or receipt",
    explanation: "The receipt or transaction record is evidence of a past event; labels and estimates are not.",
  },
  {
    type: "multiple-choice",
    prompt: "Which practice is appropriate for a classroom expense-classification activity?",
    options: [
      "Use fictional data and assess transparent reasoning without collecting unnecessary personal records",
      "Require full statements and account credentials",
      "Assume one category system represents every household",
      "Grade learners on whether their spending matches the instructor's priorities",
    ],
    answer: "Use fictional data and assess transparent reasoning without collecting unnecessary personal records",
    explanation: "Fictional examples can teach the method while protecting privacy and respecting differences in household context.",
  },
];

export const authoredHouseholdExpenseClassificationPrinciplesLesson = {
  courseId: "financial-literacy-household-budget-design",
  lessonId: expenseClassificationPrinciplesLessonId,
  language: "en" as const,
  pages: expenseClassificationPrinciplesPages.map((page, index) => ({
    ...page,
    id: `${expenseClassificationPrinciplesLessonId}-authored-page-${index + 1}-en`,
  })) as [LessonPage, LessonPage, LessonPage, LessonPage, LessonPage],
  questions: expenseClassificationPrinciplesQuestions.map((question, index) => ({
    ...question,
    id: `${expenseClassificationPrinciplesLessonId}-authored-en-q${index + 1}`,
  })),
};
