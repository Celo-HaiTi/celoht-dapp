import type { LessonPage, LessonQuestion } from "./lessons.ts";

const reference = {
  id: "cfpb-your-money-your-goals-toolkit",
  title: "Your Money, Your Goals toolkit",
  publisher: "Consumer Financial Protection Bureau",
  url: "https://www.consumerfinance.gov/consumer-tools/educator-tools/your-money-your-goals/toolkit/",
  accessedAt: "2026-12-10",
};

const lessonId = "household-budget-design-chapter-10-lesson-3";

const pages: LessonPage[] = [
  {
    id: "",
    title: "Set up the fictional household case",
    editorialStatus: "research_completed",
    learningObjectives: [
      "Define the scope and period for a fictional worksheet case.",
      "Separate monthly planning from transaction verification.",
      "Identify questions that need a separate timing tool.",
    ],
    paragraphs: [
      "This worked application uses a fictional household and one calendar month. Its estimated take-home income is $3,200. The case is an exercise in organizing values and checking arithmetic, not a spending recommendation or a description of a real household.",
      "The household lists housing at $1,200, utilities at $220, food at $500, transportation at $280, health costs at $100, a planned debt payment at $180, a savings allocation at $120, and a set-aside for an irregular cost at $150. Each amount is a distinct planning line for the same month.",
      "The worksheet can show a monthly plan, but it cannot establish that every income deposit or payment will occur on the assumed date. If timing is important, put expected income dates and bill due dates in a separate calendar or cash-flow view.",
    ],
    definitions: [
      { term: "Planned use", explanation: "An amount assigned to a category in the fictional budget for the stated month." },
      { term: "Set-aside", explanation: "A planned allocation for a future or irregular cost; it is not proof that the cost has already been paid." },
      { term: "Unassigned amount", explanation: "The arithmetic difference between stated planned income and listed planned uses, before checking omissions and timing." },
    ],
    exercise: "Copy the fictional inputs into a worksheet and label each as planned, rather than actual or paid.",
    references: [reference],
  },
  {
    id: "",
    title: "Check categories and avoid double-counting",
    editorialStatus: "research_completed",
    learningObjectives: [
      "Trace each amount to one worksheet line.",
      "Identify a possible duplicate or omitted amount.",
      "Keep a planned allocation distinct from a completed transaction.",
    ],
    paragraphs: [
      "Before adding the lines, check that each amount has a single role. The $180 debt payment is a planned payment, the $120 savings amount is an allocation, and the $150 irregular-cost amount is a set-aside. None should also be added under another heading unless the worksheet clearly explains a separate component.",
      "A planned savings allocation is not the same as a completed transfer into savings. A debt payment in a plan is not proof that a creditor received it. These distinctions matter when a later tracker or account record is used to compare plan with actual activity.",
      "If a category contains several bills, retain enough detail to explain the total. If the set-aside already includes a specific cost elsewhere in the worksheet, adjust one line to avoid counting the same planned use twice. Do not change values merely to make the final difference look expected.",
    ],
    tables: [{
      title: "Case line-item check",
      headers: ["Line", "Amount", "Worksheet meaning"],
      rows: [
        ["Housing", "$1,200", "Planned use"],
        ["Debt payment", "$180", "Planned payment, not confirmed settlement"],
        ["Savings", "$120", "Planned allocation, not necessarily a completed transfer"],
        ["Irregular cost", "$150", "Set-aside, not a confirmed bill paid"],
      ],
    }],
    exercise: "For each row, identify a source that could later support an actual amount and state why the plan alone is not that evidence.",
    references: [reference],
  },
  {
    id: "",
    title: "Calculate the plan and interpret the difference",
    editorialStatus: "research_completed",
    learningObjectives: [
      "Calculate total planned uses for the case.",
      "Calculate the unassigned amount under the stated scope.",
      "Explain why the result is conditional rather than a forecast.",
    ],
    paragraphs: [
      "Add the eight planned uses: $1,200 + $220 + $500 + $280 + $100 + $180 + $120 + $150 = $2,750. The calculation is reproducible because each line is visible and all amounts use the same stated monthly period and currency.",
      "Subtract total planned uses from the estimated take-home income: $3,200 − $2,750 = $450. The $450 is an unassigned planning difference for this fictional worksheet. It is not automatically discretionary money, a surplus that will occur, or proof that all household needs have been included.",
      "The next review checks the source, date, and status of each input; identifies omitted or duplicated costs; and tests whether income and bills line up during the month. If one item changes, recalculate the total and preserve the original assumption so the revision can be reviewed.",
    ],
    formulas: [{
      expression: "Unassigned planning amount = $3,200 planned take-home income − $2,750 listed planned uses",
      explanation: "This result depends on the fictional scope, amounts, and common one-month period.",
      variables: [
        { symbol: "$3,200", meaning: "Estimated take-home income in the fictional case." },
        { symbol: "$2,750", meaning: "Sum of the eight distinct planned-use lines." },
      ],
      workedCalculation: "$3,200 − $2,750 = $450, before checks for omitted costs, timing, or changed assumptions.",
    }],
    examples: [{
      title: "Reproduce the household worksheet total",
      illustrative: true,
      steps: [
        "Add housing and utilities: $1,200 + $220 = $1,420.",
        "Add food, transport, and health costs: $500 + $280 + $100 = $880.",
        "Add debt, savings, and the irregular-cost set-aside: $180 + $120 + $150 = $450.",
        "Combine the groups: $1,420 + $880 + $450 = $2,750 planned uses.",
        "Subtract from estimated take-home income: $3,200 − $2,750 = $450 unassigned.",
      ],
      conclusion: "The arithmetic describes only the inputs shown and is not a forecast of the household's final cash position.",
    }],
    exercise: "Recalculate the plan after food rises by $35 and the irregular-cost set-aside rises by $25. State the revised planned uses and unassigned amount.",
    references: [reference],
  },
  {
    id: "",
    title: "Test a change and identify the next tool",
    editorialStatus: "research_completed",
    learningObjectives: [
      "Recalculate a worksheet after a stated input change.",
      "Explain the limits of a monthly total.",
      "Select a follow-up tool for a timing question.",
    ],
    paragraphs: [
      "In the exercise, food increases by $35 and the irregular-cost set-aside increases by $25. Together, the planned uses rise by $60, from $2,750 to $2,810. With income unchanged at $3,200, the unassigned planning amount becomes $390.",
      "That revised total still does not answer whether a particular bill can be paid on its due date. A monthly sum can conceal a temporary cash gap when income arrives after an obligation is due. Use a bill calendar or cash-flow worksheet for the dated sequence, then verify actual deposits and payments with appropriate records.",
      "The calculation also does not decide whether a category should be cut or whether the assumptions are reasonable. Those are separate household decisions. Record the changed inputs, evidence, and unresolved questions before the next review.",
    ],
    examples: [{
      title: "Illustrative sensitivity check",
      illustrative: true,
      steps: [
        "Start with original planned uses of $2,750.",
        "Add the $35 food change and $25 set-aside change: $35 + $25 = $60.",
        "Revised planned uses: $2,750 + $60 = $2,810.",
        "Revised unassigned amount: $3,200 − $2,810 = $390.",
        "Use a dated cash-flow view to examine due dates separately from the monthly total.",
      ],
      conclusion: "A changed total is still conditional and does not resolve payment timing or household priorities.",
    }],
    exercise: "Choose a bill due before the next expected income date in a fictional case. Describe the dates and sources a cash-flow review would need.",
    references: [reference],
  },
  {
    id: "",
    title: "Report the result with assumptions attached",
    editorialStatus: "research_completed",
    learningObjectives: [
      "Summarize a fictional worksheet result without overstating certainty.",
      "Name the evidence and assumptions behind the calculation.",
      "List a verification step and a review trigger.",
    ],
    paragraphs: [
      "A clear report states the period, income measure, planned-use total, arithmetic difference, and what remains unchecked. For this case, it might say: 'For the fictional month, estimated take-home income is $3,200 and listed planned uses total $2,750, leaving $450 unassigned before timing and omission checks.'",
      "Attach the assumptions: the amounts are estimates or plans, the categories are distinct, and the period is one month. Do not describe the $450 as guaranteed savings or available cash. If a source is missing, name the item and the record needed to review it.",
      "The CFPB toolkit supports financial education and organizing conversations; it does not certify the calculation or offer individualized advice. A careful report separates what the worksheet calculates from what a household may decide after reviewing its circumstances.",
    ],
    exercise: "Write a two-sentence case summary with the total, period, one assumption, and one unresolved check.",
    references: [reference],
  },
];

const questions: Omit<LessonQuestion, "id">[] = [
  {
    type: "number",
    prompt: "What is the total planned uses in the fictional case?",
    answer: 2750,
    explanation: "The eight listed planned-use amounts add to $2,750.",
  },
  {
    type: "number",
    prompt: "What is the unassigned planning amount from $3,200 income and $2,750 planned uses?",
    answer: 450,
    explanation: "$3,200 − $2,750 = $450.",
  },
  {
    type: "number",
    prompt: "After food rises by $35 and the set-aside rises by $25, what are revised planned uses?",
    answer: 2810,
    explanation: "$2,750 + $35 + $25 = $2,810.",
  },
  {
    type: "number",
    prompt: "With revised planned uses of $2,810 and income of $3,200, what is the revised unassigned amount?",
    answer: 390,
    explanation: "$3,200 − $2,810 = $390.",
  },
  {
    type: "multiple-choice",
    prompt: "What does the $450 original difference represent?",
    options: [
      "A conditional unassigned planning amount",
      "Guaranteed available cash",
      "A confirmed savings deposit",
      "Proof that all costs are included",
    ],
    answer: "A conditional unassigned planning amount",
    explanation: "The result is based on listed inputs and still needs omission and timing checks.",
  },
  {
    type: "multiple-choice",
    prompt: "Which tool helps examine whether income dates align with bill due dates?",
    options: ["A bill calendar or cash-flow worksheet", "A category label alone", "A yearly goal statement", "A final monthly difference"],
    answer: "A bill calendar or cash-flow worksheet",
    explanation: "A dated view can show timing that a monthly total does not reveal.",
  },
  {
    type: "true-false",
    prompt: "A planned debt payment in the worksheet proves the payment settled.",
    answer: false,
    explanation: "A plan records intention; a suitable account record is needed to verify settlement.",
  },
  {
    type: "multiple-choice",
    prompt: "What should happen when a planned input changes?",
    options: [
      "Recalculate and record the changed assumption",
      "Erase the original without explanation",
      "Keep the old total without a note",
      "Treat the new amount as verified automatically",
    ],
    answer: "Recalculate and record the changed assumption",
    explanation: "Recording the revision makes the worksheet auditable and easier to review.",
  },
  {
    type: "short-answer",
    prompt: "What does a monthly worksheet need alongside its totals to assess payment timing?",
    answer: "due dates",
    explanation: "Due dates and expected income dates help reveal timing differences.",
  },
  {
    type: "multiple-choice",
    prompt: "How should the fictional $450 result be communicated?",
    options: [
      "State the period and checks still needed",
      "Call it a guaranteed surplus",
      "Recommend a fixed spending rule",
      "Omit the assumptions",
    ],
    answer: "State the period and checks still needed",
    explanation: "Communicating assumptions and limitations avoids overstating what the calculation shows.",
  },
];

export const authoredHouseholdToolsWorkedApplicationLesson = {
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
