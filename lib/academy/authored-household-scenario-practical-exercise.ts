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
};

const lessonId = "household-budget-design-chapter-7-lesson-4";

const pages: LessonPage[] = [
  {
    id: "",
    title: "Prepare the scenario worksheet",
    editorialStatus: "research_completed",
    learningObjectives: [
      "Organize supplied income and expenses in date order.",
      "Mark a one-time event separately from recurring costs.",
      "Keep worksheet values tied to the fictional case assumptions.",
    ],
    paragraphs: [
      "This practical exercise uses a fictional household over a 30-day period. It begins with $180 in opening cash, a $950 take-home deposit on day 4, and another $950 deposit on day 18. The case is designed for calculation practice; it is not a forecast or a recommendation about an actual household.",
      "The listed expenses are rent of $600 on day 6, groceries of $180 on day 10, utilities of $130 on day 15, groceries of $180 on day 21, a required debt payment of $120 on day 22, transport of $100 on day 25, a one-time school cost of $240 on day 28, and phone service of $55 on day 30. Assume each amount is paid on its date and that there are no other transactions unless a scenario explicitly adds one.",
      "Create columns for date, description, amount, recurring or one-time status, source or assumption, and running balance. The CFPB cash-flow and bill-calendar tools are examples of resources for organizing income and bills over time. In real planning, the worksheet needs current records and should protect private identifiers.",
      "Keep inflows positive and outflows negative in the ledger, or use separate columns with a clearly stated sign convention. Enter the opening cash once before the day-4 deposit, then apply transactions in chronological order. The school expense is the only explicitly one-time item in the listed case; the other expenses are modeled as recurring for classification practice, not proof they recur at these amounts in real life. A source field can say “exercise assumption” for every supplied figure. Do not enter account numbers, names, addresses, or other identifying details in a classroom submission.",
      "As a setup check, count two income rows and eight expense rows after the opening amount. Confirm that the day-18 deposit is present in the baseline and not accidentally carried into the delayed-deposit scenario on its old date. These simple row checks make later comparisons easier to audit. If using a spreadsheet, keep the fictional case in a separate worksheet from any personal records.",
    ],
    tables: [{
      title: "Fictional worksheet inputs",
      headers: ["Date", "Transaction", "Amount", "Type"],
      rows: [
        ["Start", "Opening cash", "$180", "Starting amount"],
        ["Day 4", "Take-home deposit", "$950", "Income"],
        ["Day 6", "Rent", "$600", "Recurring expense"],
        ["Day 10", "Groceries", "$180", "Recurring expense"],
        ["Day 15", "Utilities", "$130", "Recurring expense"],
        ["Day 18", "Take-home deposit", "$950", "Income"],
        ["Day 21–30", "Remaining listed expenses", "$695", "Includes one-time school cost"],
      ],
    }],
    exercise: "Set up the worksheet and identify the one-time expense. Do not treat the supplied amounts as verified facts about a real household.",
    references: [references.cashFlow, references.billCalendar],
  },
  {
    id: "",
    title: "Complete the baseline running balance",
    editorialStatus: "research_completed",
    learningObjectives: [
      "Calculate the total baseline resources and listed outflows.",
      "Track cash after each dated transaction.",
      "Compare the lowest interim balance with the ending remainder.",
    ],
    paragraphs: [
      "Begin with $180. Add $950 on day 4 to reach $1,130; subtract $600 rent on day 6 to reach $530; subtract $180 groceries on day 10 to reach $350; and subtract $130 utilities on day 15 to reach $220. The second deposit on day 18 raises the running balance to $1,170.",
      "Continue the ledger: groceries on day 21 leave $990; the $120 debt payment on day 22 leaves $870; transport on day 25 leaves $770; the school cost on day 28 leaves $530; and the phone bill on day 30 leaves $475. The total listed expenses are $1,605, while the opening cash plus deposits total $2,080.",
      "The baseline has a lowest listed balance of $180 at the start and an ending remainder of $475. The lowest amount is not necessarily “safe to spend”: the exercise may omit other costs, and the household's available funds could be subject to other commitments. The result is only as complete as the scenario inputs.",
      "Use two independent routes to check the ending amount. First, sum opening cash and the two deposits to get $2,080; then subtract all eight outflows totaling $1,605. Second, carry the balance forward after each dated transaction and confirm it ends at $475. The totals should reconcile because no other transaction is assumed. The running schedule also reveals that the lowest balance in the baseline is the opening $180. Neither method proves that an actual person has these funds; both only verify consistency within the fictional case.",
      "One way to check the expense total is to group it: rent, utilities, and phone total $785; groceries total $360; required debt payment and transport total $220; and the school expense is $240. Together these groups equal $1,605. The grouping is a checking aid, not a substitute for preserving the dated transactions, since the timing exercise depends on their order.",
    ],
    formulas: [{
      expression: "Running balance = prior balance + dated inflow − dated outflow",
      explanation: "Apply each transaction once and in chronological order; the balance is conditional on the supplied dates and amounts.",
      variables: [
        { symbol: "prior balance", meaning: "The running amount immediately before the transaction." },
        { symbol: "dated inflow", meaning: "Income or another explicitly listed receipt on that date." },
        { symbol: "dated outflow", meaning: "An expense or payment listed for that date." },
      ],
      workedCalculation: "After day 15: $350 − $130 utilities = $220.",
    }],
    exercise: "Complete every running balance through day 30. Independently sum resources and outflows to confirm the ending remainder.",
    references: [references.cashFlow, references.billCalendar],
  },
  {
    id: "",
    title: "Test a delayed and reduced deposit",
    editorialStatus: "research_completed",
    learningObjectives: [
      "Recalculate cash availability when an income date and amount change.",
      "Locate an interim shortfall that a month-end total can hide.",
      "Separate a stress input from a verified change in income.",
    ],
    paragraphs: [
      "In the downside exercise, replace the day-18 deposit of $950 with a $850 deposit on day 25. This deliberately changes both the date and amount. Before that deposit arrives, day-21 groceries reduce the balance from $220 to $40; the debt payment on day 22 reduces it to negative $80; and transport on day 25 reduces it to negative $180.",
      "After the $850 deposit on day 25, the balance is $670. The school expense and phone bill then reduce the ending remainder to $375. The period still ends positive, but the dated sequence includes a temporary negative balance before the delayed deposit. A monthly total by itself would hide that timing issue.",
      "Treat the new date and lower amount as a stress input unless the case provides evidence that they occurred. The exercise does not direct the learner to skip or change a payment. It asks for the gap to be recorded and for current income, due dates, and obligations to be verified before someone draws a real-world conclusion.",
      "The timing and amount changes have separate effects. Moving the deposit from day 18 to day 25 leaves the earlier balance exposed for seven additional days; reducing the amount by $100 also lowers the later balance. Because both changes are bundled in this particular case, the scenario result alone cannot attribute the full shortfall to either one. For a deeper sensitivity analysis, calculate a delayed-only case and a reduced-only case before the combined case. Label each as hypothetical and use identical expense assumptions, making it possible to compare without confusing a timing change with an income reduction.",
      "The ledger makes the sequence explicit: after utilities the balance is $220; groceries reduce it to $40; the required payment reduces it to negative $80; and transport brings it to negative $180 immediately before the assumed deposit. Adding $850 then yields $670. The result depends on the case's assumption that transport is paid before the deposit on day 25. If the sequence within that date is unknown in a real record, state the uncertainty rather than choosing an order silently.",
    ],
    tables: [{
      title: "Downside running balance",
      headers: ["Date", "Transaction", "Balance after transaction"],
      rows: [
        ["Day 15", "After utilities", "$220"],
        ["Day 21", "−$180 groceries", "$40"],
        ["Day 22", "−$120 debt payment", "−$80"],
        ["Day 25 before deposit", "−$100 transport", "−$180"],
        ["Day 25 after deposit", "+$850 deposit", "$670"],
        ["Day 30", "After school cost and phone bill", "$375"],
      ],
    }],
    exercise: "Mark the lowest balance and the date it occurs. State which two inputs changed from the baseline and what evidence would verify them.",
    references: [references.cashFlow, references.billCalendar],
  },
  {
    id: "",
    title: "Add an event-cost change and compare scenarios",
    editorialStatus: "research_completed",
    learningObjectives: [
      "Calculate the effect of a one-time cost increase.",
      "Combine an event change with a delayed-income scenario without double counting.",
      "Report the ending remainder and timing result as separate measures.",
    ],
    paragraphs: [
      "Now assume the one-time school cost on day 28 is $300 rather than $240, an increase of $60. With the baseline deposit date and amount unchanged, the ending remainder falls from $475 to $415. All other baseline assumptions remain fixed in this comparison.",
      "Combine that $60 cost increase with the delayed, reduced day-25 deposit. The downside ending remainder of $375 falls by another $60 to $315. The interim balance before the day-25 deposit remains negative $180 because the school cost occurs later; after the $850 deposit the balance becomes $670, then the $300 school cost and $55 phone bill reduce it to $315.",
      "Do not add the $300 school cost on top of the original $240 and call both current expenses. The scenario replaces the original estimate with a revised stress amount; the incremental change is $60. Keep the baseline, the changed assumption, and the combined scenario visible so another learner can reproduce each result. A real estimate should have a source and date.",
      "A comparison table should include both the ending remainder and the lowest dated balance. The baseline ends at $475 and never falls below its $180 opening amount; the delayed/reduced-deposit case has a negative $180 balance before the day-25 receipt and ends at $375; the combined case keeps the same interim low and ends at $315 because the increased school cost occurs later. This side-by-side presentation prevents a reader from assuming a positive period-end figure means cash is sufficient throughout the period. Confirm that the event cost is counted once in every row.",
      "Use consistent labels such as “baseline,” “delayed/reduced deposit,” and “combined cost stress.” The cost change is a replacement of $240 by $300, so the incremental outflow is $60. A table that instead adds $300 on top of $240 would model a different case and produce an incorrect comparison. State this explicitly in the worksheet notes.",
    ],
    examples: [{
      title: "Combined scenario calculation",
      illustrative: true,
      steps: [
        "Baseline ending remainder: $475.",
        "Reduce the second deposit by $100: $475 − $100 = $375.",
        "Increase the one-time school cost from $240 to $300: subtract the $60 difference.",
        "Combined ending remainder: $375 − $60 = $315.",
        "Keep the delayed-deposit interim low of −$180 separate from the month-end remainder.",
      ],
      conclusion: "The combined case shows conditional totals and timing; it does not predict the household's actual cash position.",
    }],
    exercise: "Complete a three-row comparison for baseline, delayed/reduced deposit, and combined school-cost change. Include both ending remainder and lowest dated balance.",
    references: [references.lifeEvents, references.cashFlow],
  },
  {
    id: "",
    title: "Submit the worksheet with evidence and limitations",
    editorialStatus: "research_completed",
    learningObjectives: [
      "Present a reproducible baseline and two alternative scenarios.",
      "Identify an omitted item and a review trigger.",
      "Explain why a scenario worksheet is not a decision or a guarantee.",
    ],
    paragraphs: [
      "Submit the dated ledger, scenario comparison, and a short note explaining the calculations. Include baseline resources of $2,080, baseline listed outflows of $1,605, and baseline ending remainder of $475. In the delayed and reduced deposit case, show the negative $180 interim point and the $375 period ending remainder. In the combined case, show the revised $315 ending remainder.",
      "The reviewer should check that the school cost change is a $60 increase, not a second copy of the full $300 cost; that the second deposit appears once in each scenario; and that the negative $180 occurs before the day-25 deposit. The review should also check that the one-time expense is labeled and that no private household data has been included.",
      "State one limitation: the case assumes all transactions occur exactly as listed and omits any unlisted cost or deposit. Choose an observable update trigger such as a dated pay notice or a confirmed school invoice. A worksheet organizes questions and arithmetic; it does not prove that the values are complete or prescribe how a household should respond.",
      "For peer review, check chronology, sign convention, one-time versus recurring labels, and totals before evaluating the written interpretation. Ask the author to point to each changed input and show the arithmetic from baseline to alternative case. A good review comment identifies a specific row or assumption rather than simply saying the answer looks wrong. If correcting an error, preserve the original scenario assumptions and explain the correction; do not silently replace teaching values with outside guesses. Finish by listing one missing fact that could affect the result and the evidence that would resolve it.",
      "The reviewer should also confirm that the conclusion uses conditional wording: “under the supplied dates and amounts” or equivalent. This phrase is not a formality; it accurately limits what the exercise establishes. A result can be mathematically correct while its interpretation is too broad. Feedback should therefore address both the arithmetic and the claim made from it.",
      "A useful final peer-review question is whether a person who has not seen the worksheet can reproduce the baseline and both changed cases from the report alone. If not, the author may need to show the amount replaced, the incremental change, or the dates that determine the low point. Reproducibility is a practical test of clear documentation, not evidence that the fictional inputs describe a real household.",
    ],
    exercise: "Submit the worksheet and a peer-review note containing one arithmetic check, one scenario limitation, one omitted input to verify, and one review trigger.",
    references: [references.cashFlow, references.billCalendar, references.lifeEvents],
  },
];

const questions: Omit<LessonQuestion, "id">[] = [
  {
    type: "number",
    prompt: "What are the total resources in the baseline, including opening cash?",
    answer: 2080,
    explanation: "$180 opening cash + $950 + $950 deposits = $2,080.",
  },
  {
    type: "number",
    prompt: "What are the listed baseline expenses in total?",
    answer: 1605,
    explanation: "The listed outflows add up to $1,605.",
  },
  {
    type: "number",
    prompt: "What is the baseline ending remainder?",
    answer: 475,
    explanation: "$2,080 resources − $1,605 outflows = $475.",
  },
  {
    type: "number",
    prompt: "What is the balance after utilities on day 15 in the baseline?",
    answer: 220,
    explanation: "After day-10 groceries the balance is $350; subtracting $130 utilities leaves $220.",
  },
  {
    type: "number",
    prompt: "In the delayed and reduced deposit scenario, what is the balance before the day-25 deposit?",
    answer: -180,
    explanation: "$40 after day-21 groceries, minus $120 debt payment and $100 transport, equals −$180.",
  },
  {
    type: "number",
    prompt: "What is the ending remainder with the day-25 deposit reduced to $850 but the school cost unchanged?",
    answer: 375,
    explanation: "The deposit is $100 lower than baseline, so the $475 remainder becomes $375.",
  },
  {
    type: "number",
    prompt: "If the school cost rises from $240 to $300, how much is the increase?",
    answer: 60,
    explanation: "$300 − $240 = $60.",
  },
  {
    type: "number",
    prompt: "What is the combined ending remainder after the $100 income reduction and $60 school-cost increase?",
    answer: 315,
    explanation: "$475 − $100 − $60 = $315.",
  },
  {
    type: "true-false",
    prompt: "A positive ending remainder proves there was enough cash for every earlier due date.",
    answer: false,
    explanation: "The delayed-deposit case has a negative interim balance despite ending positive.",
  },
  {
    type: "multiple-choice",
    prompt: "What should a peer reviewer verify about the revised school cost?",
    options: [
      "Add $300 on top of the original $240",
      "Replace $240 with $300, showing a $60 increase",
      "Delete the original estimate and source",
      "Treat $300 as a recurring monthly bill",
    ],
    answer: "Replace $240 with $300, showing a $60 increase",
    explanation: "The revised scenario replaces the original one-time estimate; only the $60 difference is incremental.",
  },
];

export const authoredHouseholdScenarioPracticalExerciseLesson = {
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
