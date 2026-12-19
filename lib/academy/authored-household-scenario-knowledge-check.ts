import type { LessonPage, LessonQuestion } from "./lessons.ts";

const references = {
  cashFlow: {
    id: "cfpb-cash-flow-budget-tool",
    title: "Creating a cash flow budget",
    publisher: "Consumer Financial Protection Bureau",
    url: "https://files.consumerfinance.gov/f/documents/cfpb_your-money-your-goals_cash_flow_budget_tool_2018-11_ADA.pdf",
    accessedAt: "2026-12-10",
  },
  billCalendar: {
    id: "cfpb-bill-calendar-tool",
    title: "Bill calendar",
    publisher: "Consumer Financial Protection Bureau",
    url: "https://files.consumerfinance.gov/f/documents/cfpb_your-money-your-goals_bill_calendar_tool_2018-11.pdf",
    accessedAt: "2026-12-10",
  },
  lifeEvents: {
    id: "cfpb-planning-life-events-tool",
    title: "Planning for life events and large purchases",
    publisher: "Consumer Financial Protection Bureau",
    url: "https://files.consumerfinance.gov/f/documents/cfpb_your-money-your-goals_events-purchases_tool_2018-11.pdf",
    accessedAt: "2026-12-10",
  },
  revisingGoals: {
    id: "cfpb-revising-goals-handout",
    title: "Revising goals",
    publisher: "Consumer Financial Protection Bureau",
    url: "https://files.consumerfinance.gov/f/documents/cfpb_your-money-your-goals_revising_goals_handout_2018-11.pdf",
    accessedAt: "2026-12-10",
  },
};

const lessonId = "household-budget-design-chapter-7-lesson-5";

const pages: LessonPage[] = [
  {
    id: "",
    title: "Check scenario inputs and their sources",
    editorialStatus: "research_completed",
    learningObjectives: [
      "Separate observed values, supplied assumptions, and stress inputs.",
      "Identify the period and source behind a cash-flow value.",
      "Distinguish a scenario from a guarantee or completed financial action.",
    ],
    paragraphs: [
      "A budget scenario is a conditional calculation for a defined period. Before using its output, identify which values came from dated records, which were estimated, and which were selected only to test a possible change. The same number can have different meanings depending on whether it is an opening balance, an income deposit, a bill, or a one-time event.",
      "The Consumer Financial Protection Bureau's cash-flow and bill-calendar tools provide structures for arranging income and outflows over time. A worksheet should retain the source date and transaction date separately: a bill received on one date may be due later, and an income notice may not prove when funds will be available.",
      "This check uses the fictional household from the prior exercise. Its inputs are supplied for learning and are not statements about a real person's finances. A correct answer must state the assumption and period with the result, rather than present the calculated remainder as guaranteed spare cash.",
      "Use the case's source labels consistently: an exercise amount is a supplied assumption, not an observed transaction; a transaction date is the modeled date money enters or leaves the running balance; and a source date is when a supporting record was issued or checked. These dates may differ. For example, a bill can be received well before its due date. A learner who reports only a monthly total loses this distinction and may overlook a timing gap. The knowledge check evaluates whether the assumptions can be named and the calculations reproduced, not whether the fictional case describes common household conditions.",
      "A useful answer to an input question identifies both the value and its status. “The second deposit is $950 on day 18 in the baseline” is more precise than “income is $1,900,” because it preserves the timing that distinguishes the baseline from the stress case. Similarly, the school cost is a one-time supplied amount in the exercise, not an observed recurring bill. This precision helps avoid category errors when changing assumptions.",
    ],
    definitions: [
      { term: "Transaction date", explanation: "The date a receipt or payment is assumed to affect the running balance in a scenario." },
      { term: "Source date", explanation: "The date a statement, estimate, or other supporting record was issued or checked." },
      { term: "Stress input", explanation: "A deliberately changed assumption used to test a conditional outcome." },
    ],
    exercise: "Choose three values from the fictional case and label each as supplied assumption, transaction date, or source requiring verification.",
    references: [references.cashFlow, references.billCalendar],
  },
  {
    id: "",
    title: "Reproduce the baseline calculations",
    editorialStatus: "research_completed",
    learningObjectives: [
      "Recalculate total resources and listed outflows.",
      "Compute the baseline ending remainder.",
      "Check that opening cash is counted once.",
    ],
    paragraphs: [
      "The baseline has $180 in opening cash and two $950 deposits. Total resources are $2,080. The listed outflows are $600 rent, $180 groceries, $130 utilities, another $180 groceries, a $120 required debt payment, $100 transport, a $240 one-time school cost, and $55 phone service. Their sum is $1,605.",
      "Subtracting the listed outflows from resources gives an ending remainder of $475. This total can also be checked by following each transaction in date order. The opening $180 is already included in the $2,080 and must not be added a second time as if it were a new deposit.",
      "Arithmetic checks reduce avoidable errors, but they do not prove that the case includes every expense or that the amounts will post exactly as assumed. If the total does not reconcile, trace each amount to its row and date rather than changing the final remainder to match an expected answer.",
      "A second calculation path helps locate mistakes. Add the opening $180 and deposits of $950 each for resources of $2,080. Sum the expense rows independently: $600 + $180 + $130 + $180 + $120 + $100 + $240 + $55 = $1,605. Subtracting gives $475. The running balance should agree at day 30. Common errors include counting opening cash twice, omitting the second grocery entry, or treating the $300 revised school stress amount as an extra cost rather than a replacement. If results disagree, find the row causing the difference before interpreting the scenario.",
      "Another check is to compare the change from baseline rather than rebuild every row: the deposit reduction is $100, so the ending remainder becomes $375 when all other inputs remain fixed. This check does not replace the dated ledger, but it can reveal an arithmetic inconsistency. If the reported result differs by more than $100, review whether the deposit amount or date change was applied more than once.",
    ],
    formulas: [{
      expression: "Ending remainder = opening cash + deposits − listed expenses",
      explanation: "This period total uses the supplied baseline values and does not describe the balance on every date.",
      variables: [
        { symbol: "opening cash", meaning: "The starting amount before scenario transactions." },
        { symbol: "deposits", meaning: "The two take-home deposits assumed in the 30-day case." },
        { symbol: "listed expenses", meaning: "The dated outflows included in the exercise." },
      ],
      workedCalculation: "$180 + $950 + $950 − $1,605 = $475.",
    }],
    exercise: "Recalculate resources, outflows, and remainder without looking at the worked calculation. Show the opening balance only once.",
    references: [references.cashFlow],
  },
  {
    id: "",
    title: "Interpret the dated balance and the deposit shock",
    editorialStatus: "research_completed",
    learningObjectives: [
      "Locate a temporary cash gap in a running-balance schedule.",
      "Explain how a delayed deposit can change timing without changing every expense.",
      "Distinguish month-end balance from lowest dated balance.",
    ],
    paragraphs: [
      "In the baseline, the balance is $220 after utilities on day 15. The $950 deposit on day 18 raises it to $1,170, and later expenses leave $475 at day 30. The month-end remainder does not reveal what the balance would have been if the deposit arrived later.",
      "In the downside case, the second deposit is $850 and arrives on day 25. After day-21 groceries, the balance is $40; after the required day-22 payment it is negative $80; after day-25 transport but before the deposit it is negative $180. The deposit then raises it to $670. Later expenses leave $375 at the end of the period.",
      "This conditional result identifies a timing gap within the fictional assumptions. It is not a prediction and does not instruct a learner to delay, skip, or change a real payment. Any real response requires complete current information and confirmation of relevant dates and terms.",
      "The comparison also illustrates why “ending remainder” and “lowest dated balance” answer different questions. The first is a period total after all listed transactions; the second tracks the sequence and can reveal a shortfall before a later receipt. In this case, the baseline day-18 deposit arrives as scheduled, while the alternative shifts it to day 25 and reduces it. The negative $180 occurs after transport and before that deposit. A result under assumed dates should not be described as an actual account overdraft because the exercise does not include bank processing, pending transactions, or account rules.",
      "The difference between the two measures is not a contradiction. A later receipt can restore the running balance and leave a positive period-end amount even though the earlier sequence crossed below zero. In a real analysis, that modeled point would be a prompt to verify opening funds, transaction order, and posting dates—not proof that a particular account was overdrawn. The exercise deliberately excludes fees and other account mechanics.",
      "This is why a report should name both metrics rather than use “balance” without a date. A dated low point describes a moment in the modeled sequence; the ending remainder describes the period after all listed transactions. Each can be correct at the same time. The distinction is especially important when the timing of income or bills is one of the assumptions being tested.",
    ],
    tables: [{
      title: "Key balances in the two cases",
      headers: ["Measure", "Baseline", "Delayed/reduced deposit"],
      rows: [
        ["Balance after day-15 utilities", "$220", "$220"],
        ["Balance before day-25 deposit", "Not applicable; day-18 deposit arrived", "−$180"],
        ["Ending remainder", "$475", "$375"],
      ],
    }],
    exercise: "Explain in your own words why the downside case can end positive while showing a negative interim balance.",
    references: [references.cashFlow, references.billCalendar],
  },
  {
    id: "",
    title: "Evaluate the one-time cost change",
    editorialStatus: "research_completed",
    learningObjectives: [
      "Calculate an increase to a one-time expense without double counting.",
      "Recompute a combined scenario from the stated changes.",
      "Identify the evidence needed to update a stress input.",
    ],
    paragraphs: [
      "The school cost is $240 in the baseline. A stress case changes the same one-time expense to $300, an increase of $60. It replaces the $240 assumption; it is not an additional $300 expense on top of the original $240. With all baseline dates and other amounts unchanged, the ending remainder is $415.",
      "In the combined case, the day-18 deposit is delayed to day 25 and reduced from $950 to $850, while the school expense rises to $300. The deposit reduction lowers the baseline remainder by $100, and the school-cost change lowers it by a further $60. The combined ending remainder is $315. The negative interim balance before the day-25 deposit remains a separate timing measure.",
      "A revised cost should be tied to a dated estimate, invoice, or other source before it is treated as observed. The CFPB's life-event and goal-revision tools support organizing planned costs and reviewing goals. Neither an exercise assumption nor an outdated estimate verifies a real price or proves that a planned contribution is affordable.",
      "Check the arithmetic incrementally: the delayed and reduced deposit lowers the baseline remainder by $100, from $475 to $375. Replacing the $240 school assumption with $300 increases that cost by $60, so the combined remainder becomes $315. The negative interim point remains $180 below zero before the deposit; the school cost occurs later and therefore does not change that earlier low in this timeline. If the school amount were due on a different date, the interim balance could change even with the same period-end total. Dates and amounts must both be explicit.",
      "A learner can verify the combined case by subtracting the changed amounts from the baseline: $475 − $100 − $60 = $315. This shortcut is valid because the scenario changes only those two amounts and keeps every other listed transaction the same. If dates also change, the ending total may still be computed this way while the lowest dated balance requires a fresh chronological calculation.",
    ],
    examples: [{
      title: "Check the combined case",
      illustrative: true,
      steps: [
        "Start with the $475 baseline ending remainder.",
        "Reduce the second deposit by $100: $475 − $100 = $375.",
        "Replace the $240 school assumption with $300, a $60 increase.",
        "Subtract the $60 difference: $375 − $60 = $315.",
        "Report the −$180 interim low separately from the $315 ending remainder.",
      ],
      conclusion: "The combined result follows from two changed assumptions and does not predict actual household cash.",
    }],
    exercise: "Write down the two changed assumptions in the combined case. Explain why the cost change is $60 rather than $300.",
    references: [references.lifeEvents, references.revisingGoals],
  },
  {
    id: "",
    title: "Reflect on what the model can and cannot establish",
    editorialStatus: "research_completed",
    learningObjectives: [
      "State conclusions that follow from the supplied calculations.",
      "Identify omissions that prevent a universal affordability conclusion.",
      "Choose an observable review trigger tied to new evidence.",
    ],
    paragraphs: [
      "The case supports specific conditional statements: under baseline inputs, the ending remainder is $475; under the delayed and reduced deposit case, the interim low is negative $180 and the ending remainder is $375; under the combined school-cost change, the ending remainder is $315. A peer should be able to reproduce each statement from the listed rows.",
      "The case cannot establish that the fictional household has no unlisted costs, that each deposit will arrive on time, or that a positive ending remainder is uncommitted. It also cannot determine the correct choice for a real household. The CFPB materials are educational budgeting tools, not guarantees, individualized advice, or a substitute for current account and local information.",
      "Conclude with one omitted input and a specific review trigger, such as a new dated deposit record or a confirmed school invoice. Preserve the baseline and record the source and date of any update. Reflection is complete when the learner can separate supported arithmetic from assumptions and explain the limits of the result.",
      "A strong submission avoids three overclaims: that a positive ending remainder is free to spend, that a negative modeled balance requires one particular action, or that a selected stress case is the most probable outcome. Instead, it states what follows under the given assumptions and names what is unknown. A review trigger should be observable and connected to a field in the model—for example, a confirmed invoice updates the school-cost amount, while a dated pay notice may update a deposit assumption. This makes the next calculation traceable and prevents the conclusion from outrunning the evidence.",
      "A final self-check is to separate the conclusion into “supports,” “does not establish,” and “next evidence” statements. For this case, the supported result is a $475 baseline ending remainder and a negative $180 interim point in the changed deposit scenario. The exercise does not establish actual household balances, complete costs, or which response is appropriate. A confirmed invoice or dated deposit record could support an update. This three-part structure keeps arithmetic, uncertainty, and follow-up evidence distinct.",
      "The knowledge check should be graded on whether the learner preserves the conditional nature of the results, not on whether the learner chooses a particular household response. Correct interpretation includes using the fictional case values accurately, identifying at least one omitted input, and naming evidence that would update a specific assumption. No conclusion about a real person's finances follows from the answer key.",
    ],
    exercise: "Submit a final reflection with one supported result, one unresolved assumption, one omitted input, and one evidence-based review trigger.",
    references: [references.cashFlow, references.billCalendar, references.lifeEvents],
  },
];

const questions: Omit<LessonQuestion, "id">[] = [
  {
    type: "number",
    prompt: "What are total baseline resources, including opening cash?",
    answer: 2080,
    explanation: "$180 + $950 + $950 = $2,080.",
  },
  {
    type: "number",
    prompt: "What are the baseline listed outflows?",
    answer: 1605,
    explanation: "The eight listed expense amounts total $1,605.",
  },
  {
    type: "number",
    prompt: "What is the baseline ending remainder?",
    answer: 475,
    explanation: "$2,080 resources minus $1,605 expenses equals $475.",
  },
  {
    type: "number",
    prompt: "What is the baseline balance after day-15 utilities?",
    answer: 220,
    explanation: "The balance before utilities is $350; subtracting $130 leaves $220.",
  },
  {
    type: "number",
    prompt: "In the delayed/reduced deposit scenario, what is the lowest balance before the day-25 deposit?",
    answer: -180,
    explanation: "$40 after day-21 groceries, minus $120 and $100 outflows, equals −$180.",
  },
  {
    type: "number",
    prompt: "What is the ending remainder if the second deposit is $100 lower but other baseline inputs stay the same?",
    answer: 375,
    explanation: "$475 baseline minus the $100 deposit reduction equals $375.",
  },
  {
    type: "number",
    prompt: "How much larger is the school cost when it changes from $240 to $300?",
    answer: 60,
    explanation: "$300 − $240 = $60.",
  },
  {
    type: "number",
    prompt: "What is the combined ending remainder after the $100 deposit reduction and $60 cost increase?",
    answer: 315,
    explanation: "$475 − $100 − $60 = $315.",
  },
  {
    type: "true-false",
    prompt: "A positive ending remainder proves that no temporary cash gap occurred during the period.",
    answer: false,
    explanation: "The delayed-deposit scenario has a −$180 interim balance despite ending positive.",
  },
  {
    type: "multiple-choice",
    prompt: "What is the strongest reason to update a scenario input?",
    options: [
      "A dated deposit record or confirmed cost document",
      "A guess with no source",
      "A stress amount treated as certain",
      "A prior worksheet with no date",
    ],
    answer: "A dated deposit record or confirmed cost document",
    explanation: "Dated evidence supports updating the corresponding input while preserving the previous assumption.",
  },
];

export const authoredHouseholdScenarioKnowledgeCheckLesson = {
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
