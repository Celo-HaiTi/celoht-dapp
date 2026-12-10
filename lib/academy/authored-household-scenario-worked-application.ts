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

const lessonId = "household-budget-design-chapter-7-lesson-3";

const pages: LessonPage[] = [
  {
    id: "",
    title: "Set up the fictional household case",
    editorialStatus: "research_completed",
    learningObjectives: [
      "Separate opening cash, dated income, and dated expenses.",
      "State the time period and assumptions used in a cash-flow case.",
      "Identify why a scenario needs more than a monthly total.",
    ],
    paragraphs: [
      "This worked application uses a fictional household and one 30-day planning period. It begins with $120 in opening cash, then assumes two take-home deposits of $1,100 on days 5 and 20. The numbers are supplied for arithmetic practice and are not estimates about a real household or a prediction of future income.",
      "The dated expenses are rent of $700 on day 7, food of $300 on day 12 and another $300 on day 21, utilities of $160 on day 15, a required debt payment of $180 on day 18, transit of $120 on day 23, a one-time school cost of $240 on day 27, and a phone bill of $60 on day 30. The case assumes each amount is paid on its listed date and does not include fees, interest changes, or any unlisted spending.",
      "The Consumer Financial Protection Bureau's cash-flow budget and bill-calendar tools support organizing income and bills by timing. The exercise applies that general recordkeeping approach: list the source and date of each input, separate one-time items, and preserve the assumptions. A real household would need current records and a complete set of obligations before interpreting the result.",
    ],
    tables: [{
      title: "Fictional 30-day case",
      headers: ["Day", "Item", "Cash flow"],
      rows: [
        ["Start", "Opening cash", "+$120"],
        ["5", "Take-home deposit", "+$1,100"],
        ["7", "Rent", "−$700"],
        ["12", "Food", "−$300"],
        ["15", "Utilities", "−$160"],
        ["18", "Required debt payment", "−$180"],
        ["20", "Take-home deposit", "+$1,100"],
        ["21–30", "Remaining listed expenses", "−$720"],
      ],
    }],
    exercise: "Rewrite the case as dated inflows and outflows. Mark which item is one-time, and list one omitted cost that would need checking in a real budget.",
    references: [references.cashFlow, references.billCalendar],
  },
  {
    id: "",
    title: "Calculate the period total and ending remainder",
    editorialStatus: "research_completed",
    learningObjectives: [
      "Calculate total resources and listed expenses for the case.",
      "Derive the month-end remainder with transparent arithmetic.",
      "Explain why an ending remainder does not prove cash is available on every date.",
    ],
    paragraphs: [
      "The two deposits total $2,200. Adding $120 of opening cash gives $2,320 in resources during the period. The listed outflows total $2,060: $700 + $300 + $160 + $180 + $300 + $120 + $240 + $60. Under the exercise assumptions, the ending remainder is $260.",
      "That month-end calculation is correct but incomplete as a cash-flow analysis. Before the second deposit arrives on day 20, the household has already paid rent, food, utilities, and the required debt payment. The dated sequence can create a temporary shortfall even though total resources exceed total listed outflows.",
      "Keep opening cash distinct from new income and from a future contribution. It is already part of the funds available at the start; it should not be counted again as a deposit. The $260 is only the arithmetic remainder after the listed items for this period. It does not establish that the household has no unlisted costs or that the money is uncommitted.",
    ],
    formulas: [{
      expression: "Ending remainder = opening cash + dated income − listed period outflows",
      explanation: "This period total does not show whether cash is sufficient on every date within the period.",
      variables: [
        { symbol: "opening cash", meaning: "The amount supplied as available at the start of the scenario." },
        { symbol: "dated income", meaning: "Deposits assumed to arrive during the stated period." },
        { symbol: "listed outflows", meaning: "The expenses included in the fictional case." },
      ],
      workedCalculation: "$120 + $2,200 − $2,060 = $260 ending remainder.",
    }],
    exercise: "Recalculate the total resources, total outflows, and ending remainder. Confirm that the opening cash is counted exactly once.",
    references: [references.cashFlow, references.billCalendar],
  },
  {
    id: "",
    title: "Trace the lowest dated cash balance",
    editorialStatus: "research_completed",
    learningObjectives: [
      "Calculate running cash through the key dates in the scenario.",
      "Locate a temporary cash gap before a later deposit.",
      "Distinguish a timing problem from a month-end deficit.",
    ],
    paragraphs: [
      "Start with $120. The day-5 deposit raises the balance to $1,220; rent on day 7 reduces it to $520; food on day 12 reduces it to $220; and utilities on day 15 reduce it to $60. The required $180 payment on day 18 takes the modeled balance to negative $120 before the next deposit arrives.",
      "The day-20 deposit raises the modeled balance from negative $120 to $980. The remaining listed expenses reduce it to $260 by day 30. The case therefore has a positive ending remainder and a negative interim balance. These statements are not contradictory: they describe different dates.",
      "A negative running balance flags that the supplied timing and opening-cash assumptions do not cover the modeled outflows before the next inflow. It does not direct the learner to skip a bill, borrow, or change an account term. A real response would require current records and confirmation of actual funds, dates, and obligations. The exercise asks the learner to identify the timing issue and what must be verified.",
    ],
    tables: [{
      title: "Running balance through day 20",
      headers: ["Date", "Transaction", "Modeled balance"],
      rows: [
        ["Start", "Opening cash", "$120"],
        ["Day 5", "+$1,100 deposit", "$1,220"],
        ["Day 7", "−$700 rent", "$520"],
        ["Day 12", "−$300 food", "$220"],
        ["Day 15", "−$160 utilities", "$60"],
        ["Day 18", "−$180 required payment", "−$120"],
        ["Day 20", "+$1,100 deposit", "$980"],
      ],
    }],
    exercise: "Continue the running balance from day 20 through day 30. Identify the lowest balance and the date it occurs.",
    references: [references.cashFlow, references.billCalendar],
  },
  {
    id: "",
    title: "Compare a one-time cost shock with the baseline",
    editorialStatus: "research_completed",
    learningObjectives: [
      "Recalculate both dated and month-end balances after a one-time cost.",
      "Keep the shock amount and timing explicit.",
      "Avoid treating a stress case as a prediction or universal instruction.",
    ],
    paragraphs: [
      "Now test a one-time $150 cost on day 15 while every other case input stays fixed. The running balance after utilities becomes $60 − $150, or negative $90. After the day-18 payment it is negative $270; the day-20 deposit raises it to $830. At the end of day 30, the remainder is $110, which is the baseline $260 less the $150 event.",
      "This stress case demonstrates two separate effects: the month-end remainder falls by $150, and the timing gap becomes larger before the second deposit. It does not establish that the repair or other cost will happen, that $150 is a verified estimate, or that a specific action is appropriate. Record the event date and source alongside the selected stress amount.",
      "A useful comparison preserves the baseline and adds a clearly labeled alternative row. If new evidence later confirms a different date or amount, update the affected input and recalculate. The CFPB life-event and bill-calendar tools are references for organizing planned events and dates; a worksheet does not confirm a quote, payment, or available balance.",
    ],
    examples: [{
      title: "Recalculate the event scenario",
      illustrative: true,
      steps: [
        "Baseline resources are $2,320 and listed outflows are $2,060.",
        "Add a hypothetical one-time $150 expense on day 15.",
        "The revised outflows are $2,210 and the ending remainder is $110.",
        "The running balance after day-15 utilities and the event is $60 − $150 = −$90.",
        "Keep the event labeled as a stress input until its date and amount are verified.",
      ],
      conclusion: "The event changes both period totals and dated cash availability under the stated assumptions.",
    }],
    exercise: "Add the $150 event to the timeline, calculate the day-15 balance and ending remainder, and state what evidence would convert the event from a stress input to a recorded estimate.",
    references: [references.lifeEvents, references.cashFlow],
  },
  {
    id: "",
    title: "Write a case conclusion and identify its limits",
    editorialStatus: "research_completed",
    learningObjectives: [
      "Summarize monthly and dated results without conflating them.",
      "State what the fictional calculations do and do not support.",
      "Identify a review trigger for updating the cash-flow case.",
    ],
    paragraphs: [
      "A complete case note reports both results: the baseline ends with $260 after listed items, but the running balance reaches negative $120 before the day-20 deposit. With the additional one-time $150 stress cost, the ending remainder is $110 and the day-15 balance after utilities and that cost is negative $90. Each number follows from the listed assumptions and dates.",
      "The case does not establish that the household actually has a deficit, that all expenses have been listed, or that income will arrive as assumed. It does not tell a household which obligation to delay or whether to borrow. Those conclusions require current, complete information and any applicable professional or provider guidance.",
      "A concrete review trigger could be receipt of a dated pay notice, a confirmed bill, or a verified cost estimate. Preserve the baseline, note the evidence and date, and change only the inputs supported by that evidence. The final note is useful when another learner can reproduce the arithmetic and see what remains unknown.",
    ],
    exercise: "Write a short report with the baseline month-end remainder, lowest dated balance, stress-case remainder, one unsupported conclusion to avoid, and one evidence-based review trigger.",
    references: [references.cashFlow, references.billCalendar, references.lifeEvents],
  },
];

const questions: Omit<LessonQuestion, "id">[] = [
  {
    type: "number",
    prompt: "What are the total take-home deposits during the fictional period?",
    answer: 2200,
    explanation: "The two $1,100 deposits total $2,200.",
  },
  {
    type: "number",
    prompt: "Including $120 opening cash, what are total resources during the period?",
    answer: 2320,
    explanation: "$120 opening cash + $2,200 deposits = $2,320.",
  },
  {
    type: "number",
    prompt: "What is the total of the listed expenses in the baseline case?",
    answer: 2060,
    explanation: "The listed outflows sum to $2,060.",
  },
  {
    type: "number",
    prompt: "What is the baseline ending remainder?",
    answer: 260,
    explanation: "$2,320 total resources − $2,060 listed outflows = $260.",
  },
  {
    type: "number",
    prompt: "What is the modeled balance after the day-18 payment but before the day-20 deposit?",
    answer: -120,
    explanation: "The balance falls from $60 after day-15 utilities by $180 to −$120.",
  },
  {
    type: "multiple-choice",
    prompt: "How can the case end at $260 and still have a temporary timing gap?",
    options: [
      "Month-end totals include funds that arrive after an earlier bill date",
      "The final balance must be wrong",
      "An expense can be counted as income",
      "A later deposit is always guaranteed",
    ],
    answer: "Month-end totals include funds that arrive after an earlier bill date",
    explanation: "The dates of inflows and outflows can produce an interim gap despite a positive ending remainder.",
  },
  {
    type: "number",
    prompt: "After adding the one-time $150 cost, what is the scenario's ending remainder?",
    answer: 110,
    explanation: "$260 baseline remainder − $150 one-time cost = $110.",
  },
  {
    type: "number",
    prompt: "After the day-15 utilities and the $150 stress cost, what is the modeled balance?",
    answer: -90,
    explanation: "The $60 balance after utilities minus $150 equals −$90.",
  },
  {
    type: "true-false",
    prompt: "A positive month-end remainder proves that cash was available on every earlier due date.",
    answer: false,
    explanation: "The dated timeline shows an interim negative balance before the later deposit.",
  },
  {
    type: "multiple-choice",
    prompt: "What evidence could justify changing a scenario input?",
    options: [
      "A dated pay notice or confirmed bill",
      "An unsupported guess",
      "A number copied without a source",
      "A stress amount described as certain",
    ],
    answer: "A dated pay notice or confirmed bill",
    explanation: "A dated record or confirmation supports updating the corresponding input.",
  },
];

export const authoredHouseholdScenarioWorkedApplicationLesson = {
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
