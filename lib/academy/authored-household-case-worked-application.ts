import type { LessonPage, LessonQuestion } from "./lessons.ts";

const reference = {
  id: "cfpb-cash-flow-budget-tool",
  title: "Creating a cash flow budget",
  publisher: "Consumer Financial Protection Bureau",
  url: "https://files.consumerfinance.gov/f/documents/cfpb_your-money-your-goals_cash_flow_budget_tool_2018-11_ADA.pdf",
  accessedAt: "2026-12-10",
};

const toolkitReference = {
  id: "cfpb-your-money-your-goals-toolkit",
  title: "Your Money, Your Goals toolkit",
  publisher: "Consumer Financial Protection Bureau",
  url: "https://www.consumerfinance.gov/consumer-tools/educator-tools/your-money-your-goals/toolkit/",
  accessedAt: "2026-12-10",
};

const lessonId = "household-budget-design-chapter-11-lesson-3";

const pages: LessonPage[] = [
  {
    id: "",
    title: "Read the case and confirm its assumptions",
    editorialStatus: "research_completed",
    learningObjectives: [
      "Identify the period and status of each fictional case value.",
      "Distinguish a monthly total from a payment-timing question.",
      "State what evidence would be required to confirm actual activity.",
    ],
    paragraphs: [
      "This worked application uses a fictional household with expected take-home income of $1,600 on the first day of the month and $1,600 on the sixteenth. The monthly total is $3,200. The dates and values are case assumptions for practice, not a forecast or a recommendation.",
      "The planned monthly uses are housing $1,200, utilities $240, groceries $520, transportation $240, health costs $100, debt payment $180, savings allocation $120, and an irregular-cost set-aside of $120. All entries use the same fictional month and currency.",
      "The case asks two separate questions: what is the arithmetic difference between planned income and uses, and do the stated dates show a possible timing gap before the second income date? A monthly total alone cannot answer the second question.",
    ],
    definitions: [
      { term: "Expected income date", explanation: "A date assumed in the fictional plan; it is not proof that a deposit will occur." },
      { term: "Planned use", explanation: "A budget allocation for the stated period, not proof of a completed transaction." },
      { term: "Timing analysis", explanation: "A dated comparison of expected available funds and planned or due outflows." },
    ],
    exercise: "Underline every value that is an assumption in the case and name one record that could verify a real-world equivalent.",
    references: [reference, toolkitReference],
  },
  {
    id: "",
    title: "Add the monthly planned uses",
    editorialStatus: "research_completed",
    learningObjectives: [
      "Calculate a total from distinct planned-use rows.",
      "Avoid counting allocations and transfers twice.",
      "Compare planned income and uses on the same basis.",
    ],
    paragraphs: [
      "The eight listed uses total $2,720: $1,200 + $240 + $520 + $240 + $100 + $180 + $120 + $120. Before interpreting the result, the analyst checks that each row has a distinct meaning and that no transfer or set-aside is already included elsewhere.",
      "Subtract total planned uses from the stated $3,200 monthly take-home income: $3,200 − $2,720 = $480. This is the unassigned monthly planning amount under the case assumptions. It is not necessarily money available on any particular date.",
      "The calculation should remain separate from questions about whether a particular amount is realistic, whether an obligation is essential, or what a household should decide. Those questions require context and evidence beyond this fictional sum.",
    ],
    formulas: [{
      expression: "Unassigned monthly amount = $3,200 expected take-home income − $2,720 listed planned uses",
      explanation: "Both sides must cover the same fictional household, month, and currency.",
      variables: [
        { symbol: "$3,200", meaning: "Two assumed take-home deposits totaling $1,600 each." },
        { symbol: "$2,720", meaning: "Eight distinct planned-use lines for the month." },
      ],
      workedCalculation: "$3,200 − $2,720 = $480, before timing and completeness checks.",
    }],
    exercise: "Recalculate the monthly total if health costs rise to $140. State the new unassigned amount.",
    references: [reference, toolkitReference],
  },
  {
    id: "",
    title: "Check the sequence before the second income date",
    editorialStatus: "research_completed",
    learningObjectives: [
      "Calculate planned uses before a stated income date.",
      "Identify a possible timing gap without treating it as a guaranteed outcome.",
      "Explain why dates and assumptions need verification.",
    ],
    paragraphs: [
      "For the timing exercise, the case places housing of $1,200, utilities of $240, transportation of $200, and groceries of $260 before the second expected income date. These amounts total $1,900: $1,200 + $240 + $200 + $260.",
      "The first expected deposit is $1,600. Under the assumed sequence, planned early-period uses exceed that deposit by $300: $1,900 − $1,600 = $300. This indicates a possible timing gap in the fictional plan, even though the monthly total is $480 positive.",
      "This is not a prediction that a payment will be missed. Actual balances, other available resources, due-date flexibility, transaction timing, and the reliability of the assumed deposit dates are not established by the exercise. A cash-flow worksheet helps organize dates; appropriate current records are still needed to verify real activity.",
    ],
    formulas: [{
      expression: "Possible early-period gap = planned uses before the second deposit − first expected deposit",
      explanation: "A positive result flags a timing question under the stated assumptions; it is not a guarantee of shortfall.",
      variables: [
        { symbol: "$1,900", meaning: "Four planned-use amounts assigned before the second deposit." },
        { symbol: "$1,600", meaning: "The first assumed deposit in the fictional case." },
      ],
      workedCalculation: "$1,900 − $1,600 = $300 possible timing gap before the second expected deposit.",
    }],
    examples: [{
      title: "Compare the monthly result with the early-period sequence",
      illustrative: true,
      steps: [
        "Monthly expected income: $1,600 + $1,600 = $3,200.",
        "Monthly planned uses: $2,720, leaving $480 under the assumptions.",
        "Early-period uses: $1,200 + $240 + $200 + $260 = $1,900.",
        "Compare with the first expected deposit: $1,900 − $1,600 = $300 possible timing gap.",
        "Record the dates as assumptions and identify records needed to verify them.",
      ],
      conclusion: "A positive monthly difference does not rule out a possible within-month timing gap.",
    }],
    exercise: "Explain why the monthly $480 difference and the possible early-period $300 gap can both be true in this case.",
    references: [reference, toolkitReference],
  },
  {
    id: "",
    title: "Test a change and keep the result conditional",
    editorialStatus: "research_completed",
    learningObjectives: [
      "Recalculate a case after a stated input change.",
      "Distinguish a sensitivity test from a forecast.",
      "Identify what new evidence could change the interpretation.",
    ],
    paragraphs: [
      "Suppose the second expected deposit is delayed until the eighteenth. The total expected monthly income remains $3,200 in the simplified case, but the dated sequence changes. The potential early-period timing issue lasts longer; the calculation does not establish whether funds from another source are available.",
      "Now suppose the fictional utilities amount changes from $240 to $280. Monthly planned uses rise by $40, from $2,720 to $2,760, and the unassigned amount falls from $480 to $440. If the utilities are still assigned before the second deposit, the early-period uses also increase by $40.",
      "These are sensitivity tests: they show how a stated input changes the arithmetic. They do not predict that the deposit will be late or the bill will rise. Preserve the baseline, label the changed assumption, and name the evidence needed to update the case.",
    ],
    examples: [{
      title: "Illustrative utilities sensitivity check",
      illustrative: true,
      steps: [
        "Baseline planned uses: $2,720.",
        "Increase utilities by $40: $2,720 + $40 = $2,760.",
        "Recalculate the monthly difference: $3,200 − $2,760 = $440.",
        "If the utility amount is assigned before the second deposit, early uses also rise by $40.",
        "Verify the current bill and due date before revising a real plan.",
      ],
      conclusion: "A sensitivity test changes only the stated assumption; it does not turn the case into a forecast.",
    }],
    exercise: "If transportation is reduced to $200 for the month and all else stays constant, calculate new planned uses and the monthly unassigned amount.",
    references: [reference, toolkitReference],
  },
  {
    id: "",
    title: "Write the case finding and evidence request",
    editorialStatus: "research_completed",
    learningObjectives: [
      "Report the case arithmetic and timing observation separately.",
      "State limitations that prevent a definitive real-world conclusion.",
      "Request relevant evidence without collecting unnecessary personal information.",
    ],
    paragraphs: [
      "A concise finding can report two results: listed monthly uses of $2,720 leave $480 unassigned against assumed income of $3,200, and the assumed early-period uses of $1,900 exceed the first assumed deposit by $300. Each statement should retain its period and assumptions.",
      "The case does not prove that the deposit will arrive on the first or sixteenth, that the listed bills are current, or that a payment will be late. A real review would require relevant dates and current records, with privacy limited to information needed for the question.",
      "The conclusion should not prescribe borrowing, skipping a bill, or changing household priorities. It can identify the possible timing issue, list the evidence needed, and recommend reviewing the plan with the people affected.",
    ],
    exercise: "Write a three-sentence case finding with the monthly difference, the timing observation, and one evidence limitation.",
    references: [reference, toolkitReference],
  },
];

const questions: Omit<LessonQuestion, "id">[] = [
  {
    type: "number",
    prompt: "What is the total monthly planned uses in the fictional case?",
    answer: 2720,
    explanation: "The eight listed amounts add to $2,720.",
  },
  {
    type: "number",
    prompt: "With $3,200 expected monthly income and $2,720 planned uses, what is the unassigned monthly amount?",
    answer: 480,
    explanation: "$3,200 − $2,720 = $480.",
  },
  {
    type: "number",
    prompt: "What are planned early-period uses of $1,200, $240, $200, and $260 combined?",
    answer: 1900,
    explanation: "$1,200 + $240 + $200 + $260 = $1,900.",
  },
  {
    type: "number",
    prompt: "How much do the $1,900 early-period uses exceed the first $1,600 deposit?",
    answer: 300,
    explanation: "$1,900 − $1,600 = $300 possible timing gap.",
  },
  {
    type: "number",
    prompt: "If utilities rise by $40, what are revised monthly planned uses?",
    answer: 2760,
    explanation: "$2,720 + $40 = $2,760.",
  },
  {
    type: "number",
    prompt: "With revised planned uses of $2,760, what is the unassigned amount against $3,200 income?",
    answer: 440,
    explanation: "$3,200 − $2,760 = $440.",
  },
  {
    type: "true-false",
    prompt: "A positive monthly difference proves that every bill can be paid on its due date.",
    answer: false,
    explanation: "A monthly total does not establish the dated sequence of available funds and obligations.",
  },
  {
    type: "multiple-choice",
    prompt: "What does the $300 early-period result represent?",
    options: [
      "A possible timing gap under the stated case assumptions",
      "Proof a payment will be missed",
      "A guaranteed debt balance",
      "A recommended borrowing amount",
    ],
    answer: "A possible timing gap under the stated case assumptions",
    explanation: "The calculation flags a question for verification; it is not a prediction or prescription.",
  },
  {
    type: "short-answer",
    prompt: "What should be verified before relying on an assumed deposit date?",
    answer: "date",
    explanation: "The expected date should be checked against an appropriate current source.",
  },
  {
    type: "multiple-choice",
    prompt: "What is the best next step after identifying a possible timing issue in a case?",
    options: [
      "Verify dates and relevant records, then review the plan",
      "Assume the payment will fail",
      "Recommend borrowing automatically",
      "Ignore the monthly totals",
    ],
    answer: "Verify dates and relevant records, then review the plan",
    explanation: "Evidence and discussion are needed before drawing a real-world conclusion.",
  },
];

export const authoredHouseholdCaseWorkedApplicationLesson = {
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
