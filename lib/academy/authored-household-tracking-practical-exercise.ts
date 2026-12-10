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

const lessonId = "household-budget-design-chapter-8-lesson-4";

const pages: LessonPage[] = [
  {
    id: "",
    title: "Prepare the fictional spending review",
    editorialStatus: "research_completed",
    learningObjectives: [
      "Set up a tracker for a defined period and category plans.",
      "Use only the fictional source records supplied in the exercise.",
      "Keep personal financial information out of a classroom submission.",
    ],
    paragraphs: [
      "This exercise covers a fictional week, October 14–20, with planned amounts of $100 for groceries, $35 for transport, $25 for household supplies, and $30 for dining. The numbers and records are invented for learning; do not substitute private account statements or credentials.",
      "Create a table with date, neutral description, amount, category, status, source, and review note. The CFPB's Your Money, Your Goals toolkit includes an optional spending tracker; this exercise asks learners to apply consistent records and show which entries remain unresolved.",
      "Use the supplied packet as the complete set of records for this fictional exercise only. A real review could have omitted accounts, cash spending, or other transactions. Do not describe the exercise totals as a complete picture of a real household.",
    ],
    tables: [{
      title: "Fictional transaction packet",
      headers: ["Date", "Record", "Amount", "Source and status"],
      rows: [
        ["Oct 14", "Market purchase", "$38", "Account record; posted"],
        ["Oct 15", "Bus pass", "$20", "Receipt; completed"],
        ["Oct 16", "Produce purchase", "$16", "Cash receipt; completed"],
        ["Oct 17", "Mixed store receipt", "$28", "Itemized receipt: $18 groceries, $10 cleaning"],
        ["Oct 18", "Refund for Oct 17 groceries", "$8", "Account record; posted credit"],
        ["Oct 19", "Cafe authorization", "$12", "Account notice; pending"],
        ["Oct 19", "Checking-to-savings movement", "$25", "Both account records; internal transfer"],
        ["Oct 20", "Coffee and snack", "$5", "Personal note; completed cash purchase"],
      ],
    }],
    exercise: "Build the table and label each entry as posted, completed, pending, or transfer before calculating totals.",
    references: [references.spendingTracker, references.toolkit],
  },
  {
    id: "",
    title: "Classify the packet and record source details",
    editorialStatus: "research_completed",
    learningObjectives: [
      "Split an itemized mixed receipt into supported categories.",
      "Keep a pending authorization distinct from a completed purchase.",
      "Exclude an internal transfer from spending totals.",
    ],
    paragraphs: [
      "Record the October 17 $28 receipt as $18 groceries and $10 household supplies because the itemized source supports that split. The two category entries must still total $28. Do not enter the full $28 in both categories.",
      "Keep the $8 refund as a separate dated credit linked to the October 17 grocery portion. The $12 cafe authorization remains pending and is not final posted dining spending. The $5 cash purchase is completed according to the fictional personal note; retain that source label rather than implying it came from a bank statement.",
      "Mark the $25 checking-to-savings movement as an internal transfer and exclude it from purchases. If it appears on both account records, do not count one side as spending and the other as income. Note the source and status for every included amount so another learner can retrace the review.",
    ],
    tables: [{
      title: "Classification guide for the packet",
      headers: ["Entry", "Treatment", "Follow-up"],
      rows: [
        ["$28 itemized receipt", "$18 groceries + $10 household supplies", "Check split totals $28"],
        ["$8 grocery refund", "Separate posted credit linked to groceries", "Retain original purchase"],
        ["$12 cafe authorization", "Pending dining item", "Wait for a final source"],
        ["$25 account movement", "Internal transfer; exclude from purchases", "Do not double-count"],
        ["$5 coffee and snack", "Dining; completed per personal note", "Keep source type visible"],
      ],
    }],
    exercise: "Complete the category and status columns. Add one follow-up note for the pending item and one verification note for the mixed receipt.",
    references: [references.spendingTracker, references.toolkit],
  },
  {
    id: "",
    title: "Calculate category totals and supported differences",
    editorialStatus: "research_completed",
    learningObjectives: [
      "Calculate net grocery spending after the linked refund.",
      "Compare supported category totals with their planned amounts.",
      "Report dining as incomplete while a transaction remains pending.",
    ],
    paragraphs: [
      "Gross grocery purchases are $38 + $16 + $18 = $72. Subtract the linked $8 posted refund under the exercise's net-spending convention to get $64 net posted groceries. Household supplies are $10, transport is $20, and dining has $5 completed in the supplied packet plus a separate $12 pending authorization.",
      "Using actual minus plan, groceries are $64 − $100 = −$36, transport is $20 − $35 = −$15, and household supplies are $10 − $25 = −$15. These are differences for the packet and stated week, not explanations for why the values differ.",
      "Dining is not ready for a final actual-versus-plan comparison: the $5 completed cash purchase is recorded, but the $12 authorization may change or may not settle as shown. Report $5 completed to date and $12 pending separately. Do not call actual dining zero or treat $17 as a final posted total.",
    ],
    formulas: [{
      expression: "Net posted category spending = completed purchases − linked posted refunds",
      explanation: "This exercise convention retains both transaction rows and compares the net category amount with its plan.",
      variables: [
        { symbol: "completed purchases", meaning: "Purchases supported as completed in the fictional source packet." },
        { symbol: "linked posted refunds", meaning: "Credits traced to a purchase and shown as posted." },
      ],
      workedCalculation: "Groceries: $38 + $16 + $18 − $8 = $64 net posted spending.",
    }],
    exercise: "Calculate all supported category totals and actual-minus-plan differences. Mark dining incomplete and show its completed and pending amounts separately.",
    references: [references.spendingTracker, references.toolkit],
  },
  {
    id: "",
    title: "Peer-review a tracker for duplication and missing status",
    editorialStatus: "research_completed",
    learningObjectives: [
      "Identify a duplicated mixed receipt in a draft tracker.",
      "Correct a category total while retaining the source rows.",
      "Check that pending and transfer entries are not treated as purchases.",
    ],
    paragraphs: [
      "Review a partner's fictional draft for arithmetic, category rules, source labels, status, and duplicate entries. Check the original amount before accepting any split, and check that a refund is linked to a purchase without deleting either event.",
      "Look specifically for the $28 October 17 receipt entered as $28 groceries and $28 household supplies. That draft totals $56 for one receipt. The source supports $18 groceries and $10 household supplies, totaling $28. After the $8 grocery refund, net groceries are $64, while household supplies remain $10.",
      "Also check whether the $12 pending cafe authorization was mistaken for a posted purchase or whether the $25 internal transfer was counted as spending. Record each correction with a short reason and source, rather than overwriting the earlier record without explanation.",
    ],
    examples: [{
      title: "Correct the duplicated receipt",
      illustrative: true,
      steps: [
        "Find the draft rows that record $28 groceries and $28 household supplies for one receipt.",
        "Return to the itemized source: $18 groceries + $10 household supplies = $28.",
        "Replace the duplicated rows with the supported $18 and $10 split.",
        "Apply the separately posted $8 grocery refund: $38 + $16 + $18 − $8 = $64 groceries.",
        "Keep the cafe authorization pending and exclude the $25 own-account transfer from spending.",
      ],
      conclusion: "A peer review checks the source, split, status, and calculation instead of making totals fit by guesswork.",
    }],
    exercise: "Write a peer-review note identifying one corrected amount, one unresolved entry, and the source that supports each conclusion.",
    references: [references.spendingTracker, references.toolkit],
  },
  {
    id: "",
    title: "Submit a reproducible and privacy-safe review",
    editorialStatus: "research_completed",
    learningObjectives: [
      "Present category comparisons with their dates and source limitations.",
      "Name a next step for resolving the pending dining item.",
      "Use privacy-preserving records in a learning submission.",
    ],
    paragraphs: [
      "Submit the tracker, category calculations, peer-review note, and a short limitation statement. Your note should identify the October 14–20 period, show the supported grocery, transport, and household-supplies differences, and distinguish $5 completed dining from the $12 pending authorization.",
      "A reasonable next check is a final account record or other suitable transaction source for the cafe authorization. Update its amount and status only when the evidence supports an update. Preserve the earlier pending entry and record the review date so the calculation can be reproduced.",
      "Use fictional records or neutral labels in class. Remove account numbers, credentials, addresses, and names that are not needed for the exercise. An educational tracker organizes supplied information; it does not prove that records outside the packet were reviewed or provide individualized financial advice.",
    ],
    exercise: "Submit a final review note stating the period, category calculations, exclusions, unresolved item, source limitation, and one privacy measure.",
    references: [references.spendingTracker, references.toolkit],
  },
];

const questions: Omit<LessonQuestion, "id">[] = [
  {
    type: "number",
    prompt: "What are gross grocery purchases before the refund?",
    answer: 72,
    explanation: "$38 + $16 + $18 = $72.",
  },
  {
    type: "number",
    prompt: "After the $8 refund, what is net posted grocery spending?",
    answer: 64,
    explanation: "$72 gross purchases − $8 posted refund = $64.",
  },
  {
    type: "number",
    prompt: "What are household-supplies purchases from the itemized receipt?",
    answer: 10,
    explanation: "The receipt supports $10 in cleaning supplies.",
  },
  {
    type: "number",
    prompt: "Using actual minus plan, what is the grocery difference?",
    answer: -36,
    explanation: "$64 actual − $100 planned = −$36.",
  },
  {
    type: "number",
    prompt: "Using actual minus plan, what is the transport difference?",
    answer: -15,
    explanation: "$20 actual − $35 planned = −$15.",
  },
  {
    type: "number",
    prompt: "Using actual minus plan, what is the household-supplies difference?",
    answer: -15,
    explanation: "$10 actual − $25 planned = −$15.",
  },
  {
    type: "multiple-choice",
    prompt: "What should happen to the $12 cafe authorization before it is final?",
    options: [
      "Count it as a final posted charge",
      "Keep it pending and follow up",
      "Add it to groceries",
      "Delete the completed $5 cash purchase",
    ],
    answer: "Keep it pending and follow up",
    explanation: "The authorization is not a final posted amount in the supplied exercise.",
  },
  {
    type: "multiple-choice",
    prompt: "How should the $25 checking-to-savings movement be classified?",
    options: [
      "As a purchase",
      "As an internal transfer excluded from spending",
      "As a posted refund",
      "As dining income",
    ],
    answer: "As an internal transfer excluded from spending",
    explanation: "The movement is between the household's own accounts, not a new purchase.",
  },
  {
    type: "true-false",
    prompt: "The $28 mixed receipt should be entered as $28 in each category.",
    answer: false,
    explanation: "Its itemized $18 and $10 split totals $28; entering $28 twice would double-count it.",
  },
  {
    type: "short-answer",
    prompt: "What type of source supports the completed $5 cash purchase in this exercise?",
    answer: "personal note",
    explanation: "The packet identifies a personal note as the source, which should remain visible in the tracker.",
  },
];

export const authoredHouseholdTrackingPracticalExerciseLesson = {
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
