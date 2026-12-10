import type { LessonPage, LessonQuestion } from "./lessons.ts";

const references = {
  spendingTracker: {
    id: "cfpb-spending-tracker-tool",
    title: "Spending tracker",
    publisher: "Consumer Financial Protection Bureau",
    url: "https://files.consumerfinance.gov/f/documents/cfpb_your-money-your-goals_spending_tracker_2018-11_ADA.pdf",
    accessedAt: "2026-12-10",
  },
  toolkit: {
    id: "cfpb-your-money-your-goals-toolkit",
    title: "Your Money, Your Goals toolkit",
    publisher: "Consumer Financial Protection Bureau",
    url: "https://www.consumerfinance.gov/consumer-tools/educator-tools/your-money-your-goals/toolkit/",
    accessedAt: "2026-12-10",
  },
};

const lessonId = "household-budget-design-chapter-8-lesson-5";

const pages: LessonPage[] = [
  {
    id: "",
    title: "Check records, sources, and statuses",
    editorialStatus: "research_completed",
    learningObjectives: [
      "Distinguish a plan from a record of actual activity.",
      "Identify why a transaction needs a source, date, and status.",
      "State the limits of a tracker that has not been reconciled.",
    ],
    paragraphs: [
      "This knowledge check reviews the chapter's tracking method using fictional examples. A plan states an intended amount for a defined period; a tracker records activity and its source. A tracker can support a later review, but its existence does not prove that every transaction has been captured.",
      "A useful record includes a date, amount, category, source, and status. An account notification, receipt, cash note, and posted account entry provide different evidence. Keep an unresolved value labeled until a suitable source supports a change, and do not imply that one source verifies information it does not contain.",
      "The Consumer Financial Protection Bureau lists a Spending Tracker in the Your Money, Your Goals toolkit. It is an educational organization tool. In this exercise, the learner should be able to reproduce the included calculations and clearly state what the provided records do not establish.",
    ],
    definitions: [
      { term: "Reconciliation", explanation: "Comparing a tracking record with selected source records for the same period and identifying differences." },
      { term: "Pending item", explanation: "An entry whose final amount or completion status is not yet supported by the available source." },
      { term: "Review scope", explanation: "The period, categories, and source records actually checked in a review." },
    ],
    exercise: "Before answering, label each example as planned, completed, posted, pending, or transfer, and identify its source.",
    references: [references.spendingTracker, references.toolkit],
  },
  {
    id: "",
    title: "Apply classification and privacy rules",
    editorialStatus: "research_completed",
    learningObjectives: [
      "Avoid double counting mixed receipts and internal transfers.",
      "Keep a refund connected to its original purchase.",
      "Choose privacy-safe records for an educational review.",
    ],
    paragraphs: [
      "For an itemized mixed receipt, split the amount only as the source supports and confirm that the parts sum to the receipt total. If the details are unavailable, a defined mixed category is more accurate than an invented split. Never enter the full receipt in multiple categories.",
      "An internal movement between a household's own accounts is not a new purchase. A refund is a separate dated credit linked to a prior purchase; it does not erase the purchase. A reimbursement for a shared cost should be labeled according to the review's stated method rather than silently treated as a new purchase or wage.",
      "Protect personal information while reviewing records. Use fictional or neutral labels for class work and remove account numbers, credentials, addresses, and names that are not needed. Keep enough non-sensitive source detail to explain the calculation, but do not expose private account records to make a classroom answer appear more complete.",
    ],
    tables: [{
      title: "Decision rules in the knowledge check",
      headers: ["Item", "Recordkeeping decision", "Reason"],
      rows: [
        ["Itemized mixed receipt", "Split once using source detail", "Parts must equal the original total"],
        ["Own-account transfer", "Exclude from purchase totals", "It moves existing household funds"],
        ["Posted refund", "Keep as a separate linked credit", "It changes net spending but not the original record"],
        ["Unredacted statement in class", "Do not share it", "It can disclose unnecessary private information"],
      ],
    }],
    exercise: "Explain the correct treatment for one mixed receipt, one transfer, and one refund without including personal identifiers.",
    references: [references.spendingTracker, references.toolkit],
  },
  {
    id: "",
    title: "Calculate results only for supported categories",
    editorialStatus: "research_completed",
    learningObjectives: [
      "Calculate net category spending after a linked posted refund.",
      "Apply an explicit actual-minus-plan convention.",
      "Avoid labeling incomplete categories as zero or final.",
    ],
    paragraphs: [
      "For this check, a fictional category has posted grocery purchases of $38, $16, and $18, plus a linked posted refund of $8. Under a net-spending convention, the recorded amount is $38 + $16 + $18 − $8 = $64. Keep the purchases and credit visible so the calculation can be reproduced.",
      "If the plan for the same category and period is $100, actual minus plan is $64 − $100 = −$36. This is a category difference under the stated convention. It does not explain the reason, establish that no other grocery transactions occurred, or prescribe a future budget change.",
      "Suppose another category has a completed $5 purchase and a separate $12 pending authorization. Report the $5 completed amount and the $12 pending amount separately. The pending item is not evidence that final spending is zero or exactly $12; wait for an appropriate source before finalizing that category comparison.",
    ],
    formulas: [{
      expression: "Category variance = actual spending − planned spending",
      explanation: "Compare the same category and period, and only describe a category as complete when its relevant records are sufficiently reviewed.",
      variables: [
        { symbol: "actual spending", meaning: "Comparable spending supported by the sources included in the review." },
        { symbol: "planned spending", meaning: "The planned amount for the same category and period." },
      ],
      workedCalculation: "($38 + $16 + $18 − $8) − $100 = $64 − $100 = −$36.",
    }],
    exercise: "Recalculate the grocery result and write one sentence explaining what the −$36 value does and does not establish.",
    references: [references.spendingTracker, references.toolkit],
  },
  {
    id: "",
    title: "Demonstrate an auditable correction",
    editorialStatus: "research_completed",
    learningObjectives: [
      "Detect a duplicate category entry by checking its source.",
      "Correct a tracker without hiding the original evidence.",
      "State how pending items affect the reported result.",
    ],
    paragraphs: [
      "Review this fictional draft: an itemized $28 receipt shows $18 groceries and $10 household supplies, but the draft records $28 in each category. The source supports $28 total, not $56. A reviewer should replace the duplicated values with the supported split and retain a note explaining the correction.",
      "A separate $8 posted grocery refund is linked to the receipt's grocery portion. With other posted grocery purchases of $38 and $16, net grocery spending is $38 + $16 + $18 − $8 = $64. If the grocery plan is $100, its actual-minus-plan difference is −$36.",
      "If a different category has $5 completed and $12 pending, state both amounts and leave its final comparison open. A sound correction note includes the source checked, corrected rows, review date, and any remaining uncertainty. It does not convert an unresolved entry into a final value just to close the worksheet.",
    ],
    examples: [{
      title: "Trace a duplicate from source to reported variance",
      illustrative: true,
      steps: [
        "Check the $28 receipt: source detail shows $18 groceries and $10 household supplies.",
        "Correct the duplicate $28 and $28 entries to $18 and $10; the split totals $28.",
        "Keep the separate $8 posted credit linked to the grocery purchase.",
        "Calculate groceries: $38 + $16 + $18 − $8 = $64.",
        "Compare with a $100 plan: $64 − $100 = −$36; report unresolved items separately.",
      ],
      conclusion: "A source-based correction makes both the category total and its variance auditable.",
    }],
    exercise: "Write a correction note containing the source, revised split, refund treatment, calculated variance, and one remaining limitation.",
    references: [references.spendingTracker, references.toolkit],
  },
  {
    id: "",
    title: "Reflect on the review boundary",
    editorialStatus: "research_completed",
    learningObjectives: [
      "Distinguish a calculated result from its possible cause.",
      "Identify an observable next step for an unresolved record.",
      "Describe the limits of an educational spending tracker.",
    ],
    paragraphs: [
      "A tracker can show that recorded spending differs from a plan under a stated convention. It cannot by itself diagnose why, guarantee that the records are complete, verify sources that were not checked, or determine what a household should do. A one-period difference should not automatically be treated as a permanent pattern.",
      "For an unresolved item, name a concrete next source or review trigger, such as a final posted transaction record or a receipt with itemized detail. Retain the pending entry and record when the follow-up occurs. If no suitable source becomes available, keep the uncertainty explicit rather than substituting a guess.",
      "A final answer is strong when it states the period, category, amount, source, status, and limitation in plain language. The CFPB toolkit can support financial conversations and organization, but a classroom exercise is not individualized financial advice. Share only information needed for the learning task and protect private identifiers.",
    ],
    exercise: "Write a final reflection with one supported calculation, one possible explanation that remains unproven, one next source to check, and one privacy safeguard.",
    references: [references.spendingTracker, references.toolkit],
  },
];

const questions: Omit<LessonQuestion, "id">[] = [
  {
    type: "true-false",
    prompt: "A spending tracker proves that every transaction for the period has been captured.",
    answer: false,
    explanation: "Completeness depends on the records and sources actually reviewed.",
  },
  {
    type: "multiple-choice",
    prompt: "How should an authorization with no final posted amount be recorded?",
    options: [
      "As pending, with a follow-up",
      "As a final amount",
      "As a refund",
      "As an internal transfer",
    ],
    answer: "As pending, with a follow-up",
    explanation: "The final status and amount are not yet supported.",
  },
  {
    type: "number",
    prompt: "An itemized $28 receipt contains $18 groceries and $10 household supplies. How much should be recorded in total?",
    answer: 28,
    explanation: "$18 + $10 = $28; the split must preserve the receipt total.",
  },
  {
    type: "number",
    prompt: "What is net grocery spending for $38, $16, and $18 purchases with an $8 posted refund?",
    answer: 64,
    explanation: "$38 + $16 + $18 − $8 = $64.",
  },
  {
    type: "number",
    prompt: "Using actual minus plan, what is the variance for $64 actual and $100 planned?",
    answer: -36,
    explanation: "$64 − $100 = −$36.",
  },
  {
    type: "multiple-choice",
    prompt: "How should a transfer between two household-owned accounts generally be handled in purchase totals?",
    options: [
      "Exclude it as an internal transfer",
      "Count it as a purchase and income",
      "Count both sides as spending",
      "Treat it as a refund",
    ],
    answer: "Exclude it as an internal transfer",
    explanation: "It is movement of existing funds, not a new purchase.",
  },
  {
    type: "multiple-choice",
    prompt: "What is the appropriate treatment of a posted refund?",
    options: [
      "Delete the original purchase",
      "Keep it as a separate credit linked to the purchase",
      "Record it as a new purchase",
      "Ignore its date and source",
    ],
    answer: "Keep it as a separate credit linked to the purchase",
    explanation: "The purchase and its later credit are distinct records used to calculate net spending.",
  },
  {
    type: "true-false",
    prompt: "If a category has $5 completed and $12 pending, its final actual amount is definitely $17.",
    answer: false,
    explanation: "The pending authorization may change or may not settle as shown.",
  },
  {
    type: "multiple-choice",
    prompt: "What is the best first step when a mixed receipt appears twice in category totals?",
    options: [
      "Check the itemized source and correct the split",
      "Adjust the totals until they match the plan",
      "Delete the source record",
      "Count the receipt in each category",
    ],
    answer: "Check the itemized source and correct the split",
    explanation: "The source determines a supported split and helps eliminate duplicate counting.",
  },
  {
    type: "short-answer",
    prompt: "What should a learner check to verify a final posted charge?",
    answer: "account record",
    explanation: "A final account record can support verification of the posted amount and status.",
  },
];

export const authoredHouseholdTrackingKnowledgeCheckLesson = {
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
