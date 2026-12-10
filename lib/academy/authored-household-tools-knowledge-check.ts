import type { LessonPage, LessonQuestion } from "./lessons.ts";

const reference = {
  id: "cfpb-your-money-your-goals-toolkit",
  title: "Your Money, Your Goals toolkit",
  publisher: "Consumer Financial Protection Bureau",
  url: "https://www.consumerfinance.gov/consumer-tools/educator-tools/your-money-your-goals/toolkit/",
  accessedAt: "2026-12-10",
};

const lessonId = "household-budget-design-chapter-10-lesson-5";

const pages: LessonPage[] = [
  {
    id: "",
    title: "Review the purpose of each budgeting tool",
    editorialStatus: "research_completed",
    learningObjectives: [
      "Distinguish a budget from a tracker and a timing calendar.",
      "Select the evidence needed for a specific question.",
      "Describe a worksheet result without overstating certainty.",
    ],
    paragraphs: [
      "A budget lays out planned income and uses for a defined period. A spending tracker records transactions, and a bill calendar or cash-flow budget organizes dates. A goal worksheet or debt log supports other questions. Selecting a tool begins with the question rather than with the form.",
      "Check scope, period, units, categories, source, and status before comparing values. Keep estimated, pending, and unknown amounts distinct from documented and posted entries. Use a second tool when the question involves a different dimension, such as timing versus monthly allocation.",
      "The Consumer Financial Protection Bureau's Your Money, Your Goals toolkit includes tools and handouts for organizing money-related conversations. These educational resources do not verify every input, guarantee a result, or replace advice suited to a person's circumstances.",
    ],
    definitions: [
      { term: "Tool fit", explanation: "How well a worksheet's purpose and fields match the question being asked." },
      { term: "Source status", explanation: "A description of whether an input is documented, estimated, pending, or unknown." },
      { term: "Worksheet limitation", explanation: "A question or verification task the selected form cannot answer by itself." },
    ],
    exercise: "In one sentence, distinguish the purpose of a budget, tracker, and bill calendar.",
    references: [reference],
  },
  {
    id: "",
    title: "Audit inputs before trusting a summary",
    editorialStatus: "research_completed",
    learningObjectives: [
      "Identify period, classification, and duplication errors.",
      "Apply a source check to a worksheet input.",
      "Keep unresolved items visible in a summary.",
    ],
    paragraphs: [
      "An audit begins by checking the worksheet's scope and dates. Confirm that amounts use a consistent currency and period, and that a row's category matches its stated meaning. Do not combine planned values and actual transactions without labeling the difference.",
      "Review whether transfers have been counted twice, whether refunds or split purchases are represented clearly, and whether an item belongs to a different period. Check whether a payment is scheduled, pending, or posted. Use a source appropriate to the question instead of assuming that a worksheet entry verifies itself.",
      "When a source is missing or conflicting, preserve the discrepancy and the next step. A summary should not hide uncertainty just because one number is easier to report.",
    ],
    tables: [{
      title: "Quick audit questions",
      headers: ["Check", "Question"],
      rows: [
        ["Period", "Do all compared values cover the same dates?"],
        ["Classification", "Is this planned, actual, pending, or unknown?"],
        ["Duplication", "Is a transfer, split cost, or refund counted once and clearly?"],
        ["Evidence", "What source supports the amount and its status?"],
      ],
    }],
    exercise: "Name one audit question for a duplicate transaction and one for a payment that is still pending.",
    references: [reference],
  },
  {
    id: "",
    title: "Worked check: reconcile totals and status",
    editorialStatus: "research_completed",
    learningObjectives: [
      "Reproduce a sum from distinct worksheet lines.",
      "Interpret a variance using a stated sign convention.",
      "Explain why pending values should not be treated as final.",
    ],
    paragraphs: [
      "A fictional plan assigns $320 to groceries. A tracker shows $365 in posted grocery transactions and a separate $12 pending authorization. Under an actual-minus-plan convention, posted spending is $45 above plan: $365 − $320 = +$45. The pending $12 is not added as if it were a final posted transaction.",
      "The learner should check that the posted transactions cover the same period and category as the plan, and that no refund, internal transfer, or duplicate charge changes the record. The +$45 describes a difference; it does not explain why it occurred or prove that a purchase was unnecessary.",
      "A suitable summary would show the plan, posted amount, pending amount, calculation, source date, and unresolved status separately. If the pending item later posts or changes, update the tracker with the new evidence and preserve the earlier status as needed for a clear audit trail.",
    ],
    formulas: [{
      expression: "Posted-spending variance = posted actual spending − planned spending",
      explanation: "The convention must compare the same category and period; pending items remain separate until their status is resolved.",
      variables: [
        { symbol: "posted actual spending", meaning: "Transactions recorded as posted for the period." },
        { symbol: "planned spending", meaning: "The budgeted amount for the same category and period." },
      ],
      workedCalculation: "$365 − $320 = +$45; the separate pending $12 is not included as final actual spending.",
    }],
    examples: [{
      title: "Interpret a plan and tracker together",
      illustrative: true,
      steps: [
        "Confirm the plan and tracker cover the same period.",
        "Use posted grocery spending of $365, not the pending $12, as current actual.",
        "Subtract the planned $320: $365 − $320 = +$45.",
        "Record the pending authorization as unresolved rather than final.",
        "Check sources and explain that the variance is descriptive, not a diagnosis.",
      ],
      conclusion: "A comparison is meaningful only when the values, period, and transaction statuses are clearly defined.",
    }],
    exercise: "Recalculate the variance if posted spending is $340 against a $320 plan. State separately how the $12 pending authorization should appear.",
    references: [reference],
  },
  {
    id: "",
    title: "Practical exercise: complete a mini audit",
    editorialStatus: "research_completed",
    learningObjectives: [
      "Choose a suitable tool for a stated question.",
      "Calculate a result using the stated inputs.",
      "Report one limitation and one evidence follow-up.",
    ],
    paragraphs: [
      "For a fictional case, choose one of these tasks: prepare a monthly plan, review posted spending, or locate bills due before an expected income date. State which tool fits and why another tool alone would not answer the same question.",
      "Complete a small set of values using a consistent period and category. Mark each input's source and status. Show the arithmetic, then check for one possible duplicate, mismatch, or omitted value before writing the conclusion.",
      "End with a short note: what the record shows, what it does not establish, and what evidence should be checked next. A careful answer can leave an item unresolved rather than inventing certainty.",
    ],
    examples: [{
      title: "Illustrative mini-audit sequence",
      illustrative: true,
      steps: [
        "State the fictional question and select a matching tool.",
        "Define the period, currency, and categories.",
        "Mark sources and statuses before calculating.",
        "Check for a duplicate or item assigned to another period.",
        "Report the result, limitation, and verification step.",
      ],
      conclusion: "The conclusion remains proportionate to the evidence available in the exercise.",
    }],
    exercise: "Complete the mini-audit with fictional data and write a three-part summary: result, limitation, next evidence check.",
    references: [reference],
  },
  {
    id: "",
    title: "Synthesize the method and retain good boundaries",
    editorialStatus: "research_completed",
    learningObjectives: [
      "Summarize a tool's purpose, inputs, and limitations.",
      "Protect privacy while completing a budgeting exercise.",
      "Identify a follow-up for questions beyond a worksheet.",
    ],
    paragraphs: [
      "A strong worksheet answer is reproducible: a reader can identify the question, period, inputs, sources, status, calculation, and limitations. It separates the amount calculated from the decision someone may make after considering household circumstances.",
      "Keep learning examples fictional or appropriately summarized. Do not share unnecessary account, identity, or credential information. A budgeting exercise should not require a participant to disclose private data to demonstrate arithmetic or tool selection.",
      "A worksheet cannot establish legal rights, tax treatment, debt validity, benefit eligibility, or a guaranteed financial outcome. If one of those questions arises, identify the question and consult a suitable authoritative source or qualified professional.",
    ],
    exercise: "Create a final checklist of five items you would confirm before sharing a fictional budget worksheet with another learner.",
    references: [reference],
  },
];

const questions: Omit<LessonQuestion, "id">[] = [
  {
    type: "multiple-choice",
    prompt: "Which tool primarily organizes planned income and uses?",
    options: ["A budget", "A spending tracker", "A posted-payment record", "A receipt"],
    answer: "A budget",
    explanation: "A budget is a plan for a defined period; a tracker records actual transactions.",
  },
  {
    type: "number",
    prompt: "With $365 posted spending and a $320 plan, what is actual-minus-plan variance?",
    answer: 45,
    explanation: "$365 − $320 = +$45.",
  },
  {
    type: "number",
    prompt: "With $340 posted spending and a $320 plan, what is actual-minus-plan variance?",
    answer: 20,
    explanation: "$340 − $320 = +$20.",
  },
  {
    type: "true-false",
    prompt: "A pending $12 authorization should automatically be counted as a final posted charge.",
    answer: false,
    explanation: "Pending amounts can change and should remain distinct until status is confirmed.",
  },
  {
    type: "multiple-choice",
    prompt: "What must be checked before comparing actual spending with a plan?",
    options: [
      "The period, category, and transaction status",
      "Only whether the total looks plausible",
      "Whether the worksheet has no empty cells",
      "A private account password",
    ],
    answer: "The period, category, and transaction status",
    explanation: "Those fields establish whether the two amounts are comparable.",
  },
  {
    type: "multiple-choice",
    prompt: "What does a +$45 spending variance establish in the example?",
    options: [
      "Posted spending is $45 above plan under the stated convention",
      "The purchase was unnecessary",
      "The pending authorization is final",
      "The household must cut the category",
    ],
    answer: "Posted spending is $45 above plan under the stated convention",
    explanation: "A variance describes arithmetic; it does not diagnose the cause or prescribe a response.",
  },
  {
    type: "true-false",
    prompt: "A budget worksheet can verify that a payment has posted.",
    answer: false,
    explanation: "A worksheet may plan a payment; an appropriate account record is needed to verify posting.",
  },
  {
    type: "short-answer",
    prompt: "What should a learner record to support a later review of an amount?",
    answer: "source",
    explanation: "A source and date help a reviewer understand and check the amount.",
  },
  {
    type: "multiple-choice",
    prompt: "What is an appropriate response to a missing source?",
    options: [
      "Mark the value unresolved and note a follow-up",
      "Invent a precise amount",
      "Call it posted",
      "Delete the period",
    ],
    answer: "Mark the value unresolved and note a follow-up",
    explanation: "An explicit unresolved status is more accurate than unsupported certainty.",
  },
  {
    type: "multiple-choice",
    prompt: "Which summary is most reliable?",
    options: [
      "One that states the question, period, sources, status, calculation, and limitation",
      "One that gives only a total",
      "One that hides estimates",
      "One that treats every tool as verification",
    ],
    answer: "One that states the question, period, sources, status, calculation, and limitation",
    explanation: "Those details let another reader reproduce the result and understand its boundaries.",
  },
];

export const authoredHouseholdToolsKnowledgeCheckLesson = {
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
