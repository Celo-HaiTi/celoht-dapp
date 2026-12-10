import type { LessonPage, LessonQuestion } from "./lessons.ts";

const reference = {
  id: "cfpb-your-money-your-goals-toolkit",
  title: "Your Money, Your Goals toolkit",
  publisher: "Consumer Financial Protection Bureau",
  url: "https://www.consumerfinance.gov/consumer-tools/educator-tools/your-money-your-goals/toolkit/",
  accessedAt: "2026-12-10",
};

const lessonId = "household-budget-design-chapter-10-lesson-2";

const pages: LessonPage[] = [
  {
    id: "",
    title: "Define the worksheet's scope",
    editorialStatus: "research_completed",
    learningObjectives: [
      "Specify a budget worksheet's household scope and time period.",
      "Distinguish take-home income from other income measures.",
      "Record the source and status of each planned input.",
    ],
    paragraphs: [
      "A household worksheet starts with a scope: whose resources and obligations are included, which dates the plan covers, and what decision the record is intended to support. Without this boundary, one person may compare a household total with a personal amount or combine several periods unintentionally.",
      "Name the income measure. Take-home income is not the same as gross income, and an irregular deposit may not be available on a predictable date. Record the expected amount, frequency, date, and source; distinguish a stable assumption from an estimate that needs review.",
      "A useful worksheet makes assumptions visible rather than hiding them in a total. Use a consistent currency and period, identify who prepared the draft, and note the date it was last reviewed. The CFPB's Your Money, Your Goals materials offer planning and cash-flow tools, but households still need to choose fields appropriate to their question.",
    ],
    definitions: [
      { term: "Scope", explanation: "The people, resources, obligations, period, and purpose included in a worksheet." },
      { term: "Take-home income", explanation: "Income available after deductions shown in the applicable pay record; it differs from gross pay." },
      { term: "Planning assumption", explanation: "A stated expectation used to make a plan, which may need later confirmation or revision." },
    ],
    exercise: "Write a scope statement for a fictional one-month household plan, including the people and dates covered.",
    references: [reference],
  },
  {
    id: "",
    title: "Build categories that can be reviewed",
    editorialStatus: "research_completed",
    learningObjectives: [
      "Separate planned income from planned uses.",
      "Choose categories that match the worksheet's purpose.",
      "Avoid double-counting transfers or obligations.",
    ],
    paragraphs: [
      "Create separate sections for income and planned uses. Depending on the question, uses may include housing, utilities, food, transportation, health costs, debt payments, savings goals, and irregular costs. These labels are examples, not mandatory categories or a universal priority order.",
      "Give each line one meaning and define its period. If a category combines several items, record a note explaining what is included. When a receipt or bill covers more than one category, document a supported split rather than counting its full amount twice.",
      "Transfers between a household's own accounts move existing funds; they are not automatically new income or a new purchase. A worksheet should distinguish the transfer from the original source or eventual use so its totals remain interpretable.",
    ],
    tables: [{
      title: "Example worksheet sections",
      headers: ["Section", "Example fields", "Review question"],
      rows: [
        ["Income", "Source, expected date, net amount, status", "Is this amount supported and available in the period?"],
        ["Planned uses", "Category, amount, due date, source", "Does the amount cover the stated dates?"],
        ["Irregular items", "Purpose, expected date, estimate, review date", "Is the estimate separate from a confirmed bill?"],
        ["Summary", "Total planned uses, difference, unresolved items", "Are all rows counted once and on a common basis?"],
      ],
    }],
    exercise: "Choose four fictional categories for a monthly plan. Define what belongs in each and name one item that should not be counted twice.",
    references: [reference],
  },
  {
    id: "",
    title: "Worked example: check the worksheet arithmetic",
    editorialStatus: "research_completed",
    learningObjectives: [
      "Calculate total planned uses from distinct line items.",
      "Calculate the difference between planned income and uses.",
      "Explain why a positive difference is not automatically uncommitted cash.",
    ],
    paragraphs: [
      "A fictional household estimates monthly take-home income of $3,200. Its worksheet lists housing $1,200, utilities $220, food $500, transportation $280, health costs $100, a planned debt payment $180, a savings allocation $120, and an irregular-cost set-aside of $150. Each row represents a distinct planned use for the same month.",
      "The planned uses total $2,750: $1,200 + $220 + $500 + $280 + $100 + $180 + $120 + $150. The arithmetic difference is $450: $3,200 − $2,750. This is the amount not assigned in this simplified worksheet, not proof that $450 is safely available for a new commitment.",
      "Before interpreting the difference, check for omitted costs, income timing, pending obligations, and whether the irregular-cost set-aside is already included elsewhere. A monthly total also does not establish that funds will be present on every bill due date; a separate calendar or cash-flow view may be needed.",
    ],
    formulas: [{
      expression: "Unassigned planning amount = planned take-home income − total listed planned uses",
      explanation: "This arithmetic applies only when both values cover the same people, dates, currency, and scope.",
      variables: [
        { symbol: "planned take-home income", meaning: "Expected income after deductions for the defined period." },
        { symbol: "total planned uses", meaning: "Distinct, non-duplicated planned amounts for the same period." },
      ],
      workedCalculation: "$3,200 − $2,750 = $450 unassigned in the fictional worksheet, before checking omitted or mistimed items.",
    }],
    examples: [{
      title: "Reproduce and qualify the worksheet total",
      illustrative: true,
      steps: [
        "Add listed uses: $1,200 + $220 + $500 + $280 + $100 + $180 + $120 + $150 = $2,750.",
        "Subtract from the stated take-home income: $3,200 − $2,750 = $450.",
        "Confirm every amount covers the same month and currency.",
        "Check whether any bill, transfer, or set-aside is duplicated or omitted.",
        "Use due dates to test timing before treating the difference as available.",
      ],
      conclusion: "A correct total is a planning result under stated assumptions, not a guarantee of available funds.",
    }],
    exercise: "Recalculate the example if transportation is revised to $340. State the revised total uses and difference, then list one fact that remains unverified.",
    references: [reference],
  },
  {
    id: "",
    title: "Practical exercise: draft and audit a worksheet",
    editorialStatus: "research_completed",
    learningObjectives: [
      "Create a worksheet with a consistent period and distinct categories.",
      "Mark sources, assumptions, and unresolved fields.",
      "Audit a summary for omissions and double-counting.",
    ],
    paragraphs: [
      "For this exercise, use a fictional household and choose a one-month period. Create columns for item, planned amount, expected or due date, source or assumption, status, and review note. Do not copy real account credentials, full account numbers, or another person's private records.",
      "Enter at least two income lines and six planned-use lines. Include one irregular cost and one planned savings or debt line if relevant to the fictional case. Use the same currency and date range throughout; mark information that is estimated or unavailable.",
      "Add the planned uses, calculate the unassigned amount, and audit the result. Check that transfers have not been treated as new income, that split purchases are not counted twice, and that the period and income measure match. Record one item to verify and the event that would trigger an update.",
    ],
    tables: [{
      title: "Blank worksheet specification",
      headers: ["Item", "Planned amount", "Date", "Source/status", "Review note"],
      rows: [
        ["Income line 1", "Fictional value", "Expected date", "Documented or estimated", "What needs checking?"],
        ["Planned use 1", "Fictional value", "Due or planned date", "Documented or estimated", "Is it counted once?"],
        ["Irregular item", "Fictional value", "Expected date", "Estimate", "When will it be reviewed?"],
        ["Summary", "Total and difference", "Same period", "Calculation", "What is omitted or unresolved?"],
      ],
    }],
    examples: [{
      title: "Illustrative audit sequence",
      illustrative: true,
      steps: [
        "Confirm the worksheet's people, dates, currency, and income basis.",
        "Mark each entry as documented, estimated, pending, or unknown.",
        "Add distinct uses and compare them with income for the same period.",
        "Check duplicate transfers, split costs, and omitted irregular items.",
        "Record a verification source and a dated review trigger.",
      ],
      conclusion: "The audit makes assumptions easier to challenge and revise.",
    }],
    exercise: "Submit the fictional worksheet and a short audit note that identifies one calculation, one limitation, and one source to check.",
    references: [reference],
  },
  {
    id: "",
    title: "Keep the worksheet useful as circumstances change",
    editorialStatus: "research_completed",
    learningObjectives: [
      "Set a review date or observable update trigger.",
      "Preserve changes to assumptions and planned amounts.",
      "Communicate what the worksheet does not establish.",
    ],
    paragraphs: [
      "A worksheet is a dated snapshot of a plan. At review, preserve the previous amount, the changed value, the reason, the source, and the review date. This simple record helps distinguish an intentional update from an unexplained edit.",
      "Choose a review trigger that relates to the plan: a new pay schedule, a changed bill, an end-of-period reconciliation, or a known irregular cost. A review trigger prompts a check; it does not guarantee that the input will remain accurate until then.",
      "A worksheet does not decide which household needs should come first, prove that a bill has cleared, or establish that a debt is valid. Explain the calculation and its limits plainly, and seek qualified assistance for questions outside the worksheet's purpose.",
    ],
    exercise: "Write a revision note for a fictional bill increase. Include the old value, new assumption, source to verify, date, and review trigger.",
    references: [reference],
  },
];

const questions: Omit<LessonQuestion, "id">[] = [
  {
    type: "multiple-choice",
    prompt: "What should a worksheet state before amounts are compared?",
    options: ["Scope and period", "Only the largest bill", "A guaranteed outcome", "The household's passwords"],
    answer: "Scope and period",
    explanation: "Values need a common scope and time period to be meaningfully compared.",
  },
  {
    type: "true-false",
    prompt: "Gross income and take-home income are interchangeable worksheet inputs.",
    answer: false,
    explanation: "They are different measures and should be labeled rather than mixed.",
  },
  {
    type: "number",
    prompt: "What is the total planned uses in the example with listed amounts of $1,200, $220, $500, $280, $100, $180, $120, and $150?",
    answer: 2750,
    explanation: "Adding the eight distinct listed uses gives $2,750.",
  },
  {
    type: "number",
    prompt: "With $3,200 planned take-home income and $2,750 listed uses, what is the unassigned planning amount?",
    answer: 450,
    explanation: "$3,200 − $2,750 = $450 under the stated assumptions.",
  },
  {
    type: "number",
    prompt: "If transportation rises from $280 to $340, what is the new total of planned uses?",
    answer: 2810,
    explanation: "The increase is $60, so $2,750 + $60 = $2,810.",
  },
  {
    type: "multiple-choice",
    prompt: "What does a positive unassigned planning amount establish?",
    options: [
      "Only the difference under the stated inputs",
      "That no costs were omitted",
      "That funds are available on every due date",
      "That an additional commitment is safe",
    ],
    answer: "Only the difference under the stated inputs",
    explanation: "Timing, omitted costs, and assumptions still require review.",
  },
  {
    type: "multiple-choice",
    prompt: "How should an estimate appear on the worksheet?",
    options: ["Labeled as estimated", "Shown as a confirmed payment", "Merged with an unrelated item", "Removed from review"],
    answer: "Labeled as estimated",
    explanation: "A clear status prevents an assumption from appearing verified.",
  },
  {
    type: "true-false",
    prompt: "A monthly total by itself proves funds will be available for each bill's due date.",
    answer: false,
    explanation: "A calendar or cash-flow view may be needed to review timing.",
  },
  {
    type: "short-answer",
    prompt: "What should be recorded when a planned amount changes so a later reviewer can follow the edit?",
    answer: "reason",
    explanation: "A note should preserve the reason, source, date, and updated assumption.",
  },
  {
    type: "multiple-choice",
    prompt: "Which check helps prevent an internal transfer from inflating income and uses?",
    options: [
      "Trace it as movement of existing funds",
      "Count it as income in both accounts",
      "Count both sides as purchases",
      "Remove its source and date",
    ],
    answer: "Trace it as movement of existing funds",
    explanation: "An internal transfer is movement of funds, not automatically new income or a new purchase.",
  },
];

export const authoredHouseholdToolsWorksheetDesignLesson = {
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
