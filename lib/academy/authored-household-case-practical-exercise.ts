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

const lessonId = "household-budget-design-chapter-11-lesson-4";

const pages: LessonPage[] = [
  {
    id: "",
    title: "Set up an evidence-based case exercise",
    editorialStatus: "research_completed",
    learningObjectives: [
      "Frame a case exercise with a focused question and boundary.",
      "Use fictional information and separate evidence statuses.",
      "Choose a tool suited to the case's main question.",
    ],
    paragraphs: [
      "In this practical exercise, prepare a short analysis of a fictional household budget. Start with one question, such as whether the monthly plan covers listed uses or whether the dates suggest a possible timing mismatch. Avoid broad labels that cannot be tested with the supplied case.",
      "State the period, currency, household scope, and information provided. Identify which values are documented within the fictional case, which are assumptions, and which are unknown. If you create additional values to make the exercise workable, label them as assumptions rather than evidence.",
      "Choose a budget worksheet for planned allocations, a tracker for actual transactions, or a cash-flow view for dates. A tool should fit the question; it should not be selected simply because it has the most fields.",
    ],
    definitions: [
      { term: "Evidence map", explanation: "A short table linking each case question to its available source and any limitation." },
      { term: "Conditional finding", explanation: "A conclusion explicitly dependent on one or more assumptions or unresolved inputs." },
      { term: "Sensitivity check", explanation: "A calculation showing how a result changes when one stated input changes." },
    ],
    exercise: "Write a focused case question and list the scope and tool that best fit it.",
    references: [reference, toolkitReference],
  },
  {
    id: "",
    title: "Build a case record and evidence map",
    editorialStatus: "research_completed",
    learningObjectives: [
      "Record inputs with sources, dates, and statuses.",
      "Link each calculation to the information it uses.",
      "Keep missing or conflicting data visible.",
    ],
    paragraphs: [
      "Create a small table with one row per relevant input. Include the amount or date, period, source label, status, and the question it helps answer. This allows another learner to trace a calculation without relying on an unstated assumption.",
      "Keep planned, actual, scheduled, and pending values separate. A value may be useful for planning while still needing confirmation. If the case contains two conflicting figures, show both and identify what would resolve the discrepancy.",
      "Do not include personal identifiers or unrelated detail. The case exercise is about method, not about collecting private records. Fictional labels and rounded amounts are sufficient for most classroom arithmetic.",
    ],
    tables: [{
      title: "Case evidence map",
      headers: ["Input or question", "Source/status", "Period", "What it supports"],
      rows: [
        ["Expected income date", "Assumption", "One month", "A timing scenario only"],
        ["Planned bill amount", "Case value", "One month", "Planned uses"],
        ["Posted transaction", "Account record in case", "Defined dates", "Actual spending"],
        ["Missing due-date evidence", "Unknown", "Not established", "Follow-up request"],
      ],
    }],
    exercise: "Fill in an evidence map with at least four fictional case inputs and one unknown.",
    references: [reference, toolkitReference],
  },
  {
    id: "",
    title: "Calculate results and test one assumption",
    editorialStatus: "research_completed",
    learningObjectives: [
      "Show arithmetic in a form another learner can reproduce.",
      "Test one changed assumption without calling it a forecast.",
      "Separate a numerical result from a household decision.",
    ],
    paragraphs: [
      "Calculate only what the case supports. Show each line used in a total, the period, and the sign convention. If you compare expected income with planned uses, state that the result is conditional on the values and categories supplied.",
      "Choose one assumption to vary, such as a bill amount or an income date. Recalculate the relevant total or timing sequence and state what changed. Do not change several inputs at once unless the exercise explicitly asks for a combined scenario.",
      "A sensitivity check helps identify which inputs matter to the result. It does not predict which scenario will occur, establish that a household can meet every obligation, or decide which action is appropriate.",
    ],
    formulas: [{
      expression: "Scenario difference = total expected income − total listed planned uses",
      explanation: "Use matching dates, scope, and currency, and label all expected values as assumptions when they are not confirmed.",
      variables: [
        { symbol: "total expected income", meaning: "The sum of expected inflows stated for the case period." },
        { symbol: "total listed planned uses", meaning: "The sum of distinct planned-use rows for the same period." },
      ],
      workedCalculation: "For a fictional case with $3,000 expected income and $2,650 listed uses, the difference is $350 before timing and omission checks.",
    }],
    examples: [{
      title: "Illustrative sensitivity check",
      illustrative: true,
      steps: [
        "Record a base case with $3,000 expected income and $2,650 planned uses.",
        "Calculate the base difference: $3,000 − $2,650 = $350.",
        "Change only one stated bill assumption by $50.",
        "Recalculate planned uses as $2,700 and the difference as $300.",
        "Explain that this is a sensitivity result, not a prediction of the bill.",
      ],
      conclusion: "A transparent one-input change shows how assumptions affect the arithmetic.",
    }],
    exercise: "Use the example and instead increase expected income by $100. Recalculate the difference and explain why it remains conditional.",
    references: [reference, toolkitReference],
  },
  {
    id: "",
    title: "Write a balanced analysis",
    editorialStatus: "research_completed",
    learningObjectives: [
      "Report a case finding alongside its evidence limit.",
      "Distinguish observation, interpretation, and proposed follow-up.",
      "Avoid making a universal recommendation from fictional data.",
    ],
    paragraphs: [
      "Organize the analysis into three parts: observation, interpretation, and follow-up. The observation states what the values or dates show. The interpretation explains what that might mean under the stated assumptions. The follow-up identifies evidence or discussion needed before making a decision.",
      "Use careful wording. 'The listed early-period uses exceed the assumed first deposit by $100' is a conditional observation. It is not proof that the household will miss a bill; the case may omit available balances, other income, or flexible dates.",
      "Avoid recommendations such as borrowing, delaying an essential payment, or cutting a category based on arithmetic alone. The assignment is complete when the calculation is traceable and the limits are clear, even if a real-world decision cannot be made from the case.",
    ],
    examples: [{
      title: "Illustrative three-part analysis",
      illustrative: true,
      steps: [
        "Observation: listed uses in the first half total more than the assumed first deposit.",
        "Interpretation: the fictional sequence suggests a possible timing mismatch.",
        "Limitation: other resources and verified dates are not supplied.",
        "Follow-up: check current income dates, bill due dates, and available records.",
        "Conclusion: do not infer a certain missed payment or prescribe a financial action.",
      ],
      conclusion: "A balanced analysis separates what is shown, what it may mean, and what remains to be checked.",
    }],
    exercise: "Write a balanced three-part analysis for your case and include one limitation in the interpretation.",
    references: [reference, toolkitReference],
  },
  {
    id: "",
    title: "Submit and review the case analysis",
    editorialStatus: "research_completed",
    learningObjectives: [
      "Use a checklist to make a case analysis reproducible.",
      "Identify missing sources and review triggers.",
      "Communicate limitations while protecting privacy.",
    ],
    paragraphs: [
      "Before submitting, check that the question, scope, period, sources, statuses, calculations, and conclusion align. Confirm that another learner can reproduce each sum and identify which assumptions drive the result.",
      "Include one source request and a review trigger. A source request should be specific, such as the date on a current bill or a record showing when a transaction posted. A review trigger may be the arrival of that record or the end of the defined period.",
      "Use only fictional or necessary summarized values in the shared assignment. A strong analysis protects privacy and states what it cannot determine. The CFPB's tools can help structure learning and conversations, but the case itself does not provide individualized financial advice.",
    ],
    exercise: "Submit a case brief, evidence map, calculation, one sensitivity check, and a privacy note.",
    references: [reference, toolkitReference],
  },
];

const questions: Omit<LessonQuestion, "id">[] = [
  {
    type: "multiple-choice",
    prompt: "What should the practical case exercise define first?",
    options: ["A focused question and scope", "A guaranteed answer", "A real person's account credentials", "An unsupported recommendation"],
    answer: "A focused question and scope",
    explanation: "The question and boundary determine which information and tool are appropriate.",
  },
  {
    type: "multiple-choice",
    prompt: "What is the purpose of an evidence map?",
    options: [
      "Link a question to sources and limitations",
      "Replace source checks",
      "Convert estimates into facts",
      "Choose a universal budget",
    ],
    answer: "Link a question to sources and limitations",
    explanation: "An evidence map helps trace how the supplied information supports the case analysis.",
  },
  {
    type: "number",
    prompt: "With $3,000 expected income and $2,650 listed uses, what is the scenario difference?",
    answer: 350,
    explanation: "$3,000 − $2,650 = $350 under the stated assumptions.",
  },
  {
    type: "number",
    prompt: "If the listed uses increase by $50 to $2,700, what is the new difference against $3,000 income?",
    answer: 300,
    explanation: "$3,000 − $2,700 = $300.",
  },
  {
    type: "number",
    prompt: "If instead expected income rises by $100 from $3,000 while uses stay at $2,650, what is the new difference?",
    answer: 450,
    explanation: "$3,100 − $2,650 = $450.",
  },
  {
    type: "true-false",
    prompt: "A sensitivity check predicts which scenario will actually occur.",
    answer: false,
    explanation: "It shows how a result changes under an assumed input; it is not a forecast.",
  },
  {
    type: "multiple-choice",
    prompt: "Which sequence is useful for a balanced analysis?",
    options: [
      "Observation, interpretation, and follow-up",
      "Judgment, recommendation, and omission",
      "Assumption, certainty, and pressure",
      "Total, guarantee, and conclusion",
    ],
    answer: "Observation, interpretation, and follow-up",
    explanation: "This sequence separates what the case shows from what needs more evidence.",
  },
  {
    type: "multiple-choice",
    prompt: "How should conflicting case values be handled?",
    options: [
      "Show the conflict and identify a resolving source",
      "Average them without explanation",
      "Delete the less convenient value",
      "Treat both as confirmed",
    ],
    answer: "Show the conflict and identify a resolving source",
    explanation: "A conflict is an unresolved item that should remain visible until checked.",
  },
  {
    type: "short-answer",
    prompt: "What kind of check changes one assumption to examine its effect?",
    answer: "sensitivity",
    explanation: "A sensitivity check shows how a result changes when an input changes.",
  },
  {
    type: "multiple-choice",
    prompt: "When is a case analysis ready to share?",
    options: [
      "When calculations, sources, limitations, and privacy boundaries are clear",
      "When every unknown has been guessed",
      "When the conclusion sounds certain",
      "When the worksheet contains every personal detail",
    ],
    answer: "When calculations, sources, limitations, and privacy boundaries are clear",
    explanation: "A shareable analysis is reproducible and proportionate to its evidence.",
  },
];

export const authoredHouseholdCasePracticalExerciseLesson = {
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
