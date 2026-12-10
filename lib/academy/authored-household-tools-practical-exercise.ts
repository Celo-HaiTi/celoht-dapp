import type { LessonPage, LessonQuestion } from "./lessons.ts";

const reference = {
  id: "cfpb-your-money-your-goals-toolkit",
  title: "Your Money, Your Goals toolkit",
  publisher: "Consumer Financial Protection Bureau",
  url: "https://www.consumerfinance.gov/consumer-tools/educator-tools/your-money-your-goals/toolkit/",
  accessedAt: "2026-12-10",
};

const lessonId = "household-budget-design-chapter-10-lesson-4";

const pages: LessonPage[] = [
  {
    id: "",
    title: "Define a fictional worksheet assignment",
    editorialStatus: "research_completed",
    learningObjectives: [
      "Translate a household budgeting question into worksheet fields.",
      "Choose a defined period and fictional data.",
      "State what the exercise will not attempt to establish.",
    ],
    paragraphs: [
      "This practical exercise asks the learner to create a fictional one-month worksheet. Select a simple question such as 'Which planned uses are included in this month?' or 'Which bills fall before the next expected income date?' Keep the question narrow enough that the chosen tool can address it.",
      "State the people included, the start and end dates, the currency, and whether the worksheet represents a plan, transaction record, or timing review. Use invented household names and amounts. Do not include passwords, full account identifiers, addresses, or identifiable real transaction descriptions.",
      "A learning worksheet organizes assumptions and evidence; it does not verify a debt, provide a complete financial statement, or determine the right decision for a household. Keep those boundaries visible in the assignment.",
    ],
    definitions: [
      { term: "Worksheet specification", explanation: "A short statement of purpose, scope, dates, units, inputs, and limitations before data entry." },
      { term: "Fictional data", explanation: "Invented values and labels used to practice a method without exposing actual personal records." },
      { term: "Review trigger", explanation: "A stated event or date that prompts a later check of assumptions or source records." },
    ],
    exercise: "Write a one-sentence fictional assignment and list its period, currency, and intended tool.",
    references: [reference],
  },
  {
    id: "",
    title: "Record fields and source status",
    editorialStatus: "research_completed",
    learningObjectives: [
      "Include fields that make values interpretable.",
      "Distinguish source evidence from an estimate.",
      "Keep transaction status and payment status explicit.",
    ],
    paragraphs: [
      "For a budget worksheet, useful fields may include category, planned amount, expected date, basis, source, status, and review note. For a spending tracker, record actual transaction date, amount, category, payment status, and source. For a bill calendar, record due date and expected income dates separately.",
      "A source label explains where a value came from; a status label explains how certain or complete it is. 'Estimated from prior months' and 'shown on current statement' communicate different evidence. Pending, posted, scheduled, and unknown should not be collapsed into one status.",
      "Choose only fields that serve the assignment. A form that collects unnecessary details adds privacy risk and can distract from the question. If a field is not known, leave it clearly marked for follow-up instead of inventing an answer.",
    ],
    tables: [{
      title: "Fields for a fictional planning worksheet",
      headers: ["Field", "Example entry", "Why it helps"],
      rows: [
        ["Category", "Utilities", "Groups one type of planned use"],
        ["Amount and unit", "$220 per month", "Defines the value and period"],
        ["Date", "Due on the 20th", "Supports a timing review"],
        ["Source/status", "Estimate; prior bill", "Shows evidence quality"],
        ["Review note", "Confirm current amount", "Preserves next action"],
      ],
    }],
    exercise: "Choose five fields for your assignment and explain how one of them helps prevent an unsupported conclusion.",
    references: [reference],
  },
  {
    id: "",
    title: "Worked example: test the worksheet for errors",
    editorialStatus: "research_completed",
    learningObjectives: [
      "Detect a duplicate amount and a mismatched period.",
      "Correct a total using source-aware checks.",
      "Document unresolved values instead of concealing them.",
    ],
    paragraphs: [
      "A fictional draft lists a monthly housing amount of $1,200, utilities of $220, food of $500, and transportation of $280. The draft also lists an internal transfer of $100 as both income and spending. That transfer moves existing funds and should not be counted as new income or a new purchase in this simple plan.",
      "The listed planned uses excluding the transfer are $2,200: $1,200 + $220 + $500 + $280. If the household's take-home income is $3,000 for the same month, the arithmetic difference is $800. However, the draft also contains a $60 charge recorded from the previous month; it should not be silently included in a current-month comparison.",
      "After correcting the duplicate transfer and moving the prior-month charge to its proper period or marking it for review, the worksheet can be recalculated on a consistent basis. The exercise demonstrates a method, not a judgment about whether the fictional household's categories are sufficient.",
    ],
    formulas: [{
      expression: "Consistent-period total = sum of distinct planned-use rows assigned to the stated period",
      explanation: "Exclude duplicate representations of the same funds and keep items in their correct period.",
      variables: [
        { symbol: "distinct rows", meaning: "Each planned use appears once under the worksheet's stated rules." },
        { symbol: "stated period", meaning: "The same start and end dates used for income and planned uses." },
      ],
      workedCalculation: "$1,200 + $220 + $500 + $280 = $2,200 for the four listed current-month uses.",
    }],
    examples: [{
      title: "Audit a fictional worksheet draft",
      illustrative: true,
      steps: [
        "Identify the $100 internal transfer and do not count it as new income or a purchase.",
        "Add the four current-month planned uses: $1,200 + $220 + $500 + $280 = $2,200.",
        "Keep the $60 prior-month charge out of the current-month total pending review.",
        "Compare only with income defined for the same month and scope.",
        "Record the correction and the source needed to resolve the dated charge.",
      ],
      conclusion: "The reviewer corrects period and classification issues before relying on a summary.",
    }],
    exercise: "Change food to $540 and recalculate planned uses. Then write one review question about the prior-month charge.",
    references: [reference],
  },
  {
    id: "",
    title: "Practical exercise: complete the audit checklist",
    editorialStatus: "research_completed",
    learningObjectives: [
      "Apply a consistent worksheet audit sequence.",
      "Identify one limitation and one verification source.",
      "Prepare a review note another learner can reproduce.",
    ],
    paragraphs: [
      "Use a checklist after entering fictional values: confirm the scope and period; label each amount and unit; identify its source or estimate basis; mark pending and unknown items; and add each distinct line once. If the assignment compares a plan with actual activity, ensure both sides use comparable dates and categories.",
      "Check timing separately where needed. A monthly total may be balanced while a bill is due before expected income arrives. A bill calendar or cash-flow view helps organize dates, but account records are still needed to verify actual deposits or payments.",
      "Complete the audit note with the calculation, any adjustment, the source still needed, and a review trigger. A second learner should be able to reproduce the arithmetic without receiving additional private information.",
    ],
    examples: [{
      title: "Illustrative worksheet review",
      illustrative: true,
      steps: [
        "Confirm the assignment's dates, currency, and household scope.",
        "Check the source and status for every entered value.",
        "Look for transfers, duplicate lines, and items assigned to the wrong period.",
        "Recalculate the total and compare values on a consistent basis.",
        "List one unresolved item, a source to check, and a review date.",
      ],
      conclusion: "The checklist supports a transparent review without claiming that the worksheet is complete for every purpose.",
    }],
    exercise: "Submit a fictional worksheet, the completed checklist, and an audit note of no more than five sentences.",
    references: [reference],
  },
  {
    id: "",
    title: "Reflect on the method and protect the record",
    editorialStatus: "research_completed",
    learningObjectives: [
      "Explain how source quality affects a worksheet result.",
      "Choose a proportionate privacy practice.",
      "Identify when qualified help or another tool may be needed.",
    ],
    paragraphs: [
      "Reflect on which values were documented, estimated, pending, or unknown. A calculation can be arithmetically correct while its inputs are incomplete or out of date. State which source or assumption would most change the interpretation.",
      "For classroom use, retain only fictional or minimal data needed for the learning objective. Avoid sharing statements, credentials, or details about people who have not agreed to participate. Delete or secure working records according to the class or organization's established process.",
      "If the question concerns rights, taxes, benefits, debt validity, or a specialized financial decision, a budgeting worksheet may not be enough. Identify the question and seek an appropriate qualified source rather than stretching the tool beyond its purpose.",
    ],
    exercise: "Write a privacy and limitations note for your worksheet, naming one type of information you deliberately excluded and one follow-up resource or professional you might consult.",
    references: [reference],
  },
];

const questions: Omit<LessonQuestion, "id">[] = [
  {
    type: "multiple-choice",
    prompt: "What should a worksheet assignment define first?",
    options: ["Question, scope, and period", "A real account password", "Every detail of a statement", "A guaranteed result"],
    answer: "Question, scope, and period",
    explanation: "A clear specification determines which tool and inputs are appropriate.",
  },
  {
    type: "multiple-choice",
    prompt: "Which fields are useful in a spending tracker?",
    options: [
      "Transaction date, amount, category, status, and source",
      "Only a future goal",
      "A debt collector's unverified claim",
      "A household member's password",
    ],
    answer: "Transaction date, amount, category, status, and source",
    explanation: "These fields help identify and review recorded activity.",
  },
  {
    type: "number",
    prompt: "What is the total of housing $1,200, utilities $220, food $500, and transport $280?",
    answer: 2200,
    explanation: "$1,200 + $220 + $500 + $280 = $2,200.",
  },
  {
    type: "number",
    prompt: "If food changes to $540, what are the four planned uses totaling $1,200, $220, $540, and $280?",
    answer: 2240,
    explanation: "$1,200 + $220 + $540 + $280 = $2,240.",
  },
  {
    type: "true-false",
    prompt: "An internal transfer between household accounts is automatically new income and a purchase.",
    answer: false,
    explanation: "It is movement of existing funds and should not be double-counted as new income and spending.",
  },
  {
    type: "multiple-choice",
    prompt: "How should a prior-month charge be handled in a current-month worksheet?",
    options: [
      "Keep it out of the current period or mark it for review",
      "Silently add it to current-month spending",
      "Count it in every category",
      "Delete its date",
    ],
    answer: "Keep it out of the current period or mark it for review",
    explanation: "Period consistency requires the charge to be assigned correctly or remain unresolved.",
  },
  {
    type: "multiple-choice",
    prompt: "What is needed to verify an actual payment rather than a planned payment?",
    options: [
      "An appropriate account or payment record",
      "A worksheet intention",
      "A blank category",
      "A future due date",
    ],
    answer: "An appropriate account or payment record",
    explanation: "A plan states intention; a suitable record supports verification of an actual payment.",
  },
  {
    type: "true-false",
    prompt: "A monthly total can conceal a bill that falls due before expected income arrives.",
    answer: true,
    explanation: "A dated calendar or cash-flow view can reveal timing gaps not visible in monthly totals.",
  },
  {
    type: "short-answer",
    prompt: "What should a worksheet record when it cannot yet resolve a value?",
    answer: "unknown",
    explanation: "Marking an item unknown or unresolved is clearer than inventing a value.",
  },
  {
    type: "multiple-choice",
    prompt: "What makes an audit note reproducible?",
    options: [
      "Visible calculation, sources, corrections, and unresolved items",
      "A total with no inputs",
      "A confident conclusion without dates",
      "Private identifiers for every person",
    ],
    answer: "Visible calculation, sources, corrections, and unresolved items",
    explanation: "A reproducible note exposes the method and what still needs review.",
  },
];

export const authoredHouseholdToolsPracticalExerciseLesson = {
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
