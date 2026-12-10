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

const lessonId = "household-budget-design-chapter-8-lesson-3";

const pages: LessonPage[] = [
  {
    id: "",
    title: "Set up the fictional tracking period",
    editorialStatus: "research_completed",
    learningObjectives: [
      "Define a tracking period and its category plans.",
      "Identify the source and status of each fictional record.",
      "Separate confirmed entries from items requiring follow-up.",
    ],
    paragraphs: [
      "This worked application uses a fictional one-week period, September 2–8, and three planned categories: groceries $90, household supplies $20, and dining $25. All amounts are invented for arithmetic practice. They are not estimates, advice, or a recommendation about an actual household.",
      "The records include two posted grocery purchases, a mixed store receipt, a posted refund related to that receipt, a pending restaurant authorization, and a transfer between the household's own accounts. A transfer is not a purchase, and a pending authorization is not treated as final posted spending in this exercise.",
      "The Consumer Financial Protection Bureau lists a spending tracker in its Your Money, Your Goals toolkit. This case applies a transparent recordkeeping approach: retain dates, amounts, categories, statuses, and sources; document any split or refund; and state what the review has not verified.",
    ],
    tables: [{
      title: "Fictional source records",
      headers: ["Date", "Record", "Amount", "Status and source"],
      rows: [
        ["Sep 2", "Grocery store purchase", "$42", "Posted; account record"],
        ["Sep 3", "Produce purchase", "$18", "Completed; receipt for cash purchase"],
        ["Sep 4", "Checking-to-savings transfer", "$100", "Posted; both sides in account records"],
        ["Sep 5", "Mixed store receipt", "$48", "Completed; receipt detail available"],
        ["Sep 6", "Refund for Sep 5 groceries", "$12", "Posted credit; account record"],
        ["Sep 8", "Restaurant authorization", "$15", "Pending; final amount not available"],
      ],
    }],
    exercise: "Mark which records can enter a posted-spending total, which needs a follow-up, and which is a transfer.",
    references: [references.spendingTracker, references.toolkit],
  },
  {
    id: "",
    title: "Classify each record without double counting",
    editorialStatus: "research_completed",
    learningObjectives: [
      "Split a mixed receipt using its available itemized source.",
      "Exclude an internal transfer from purchases.",
      "Preserve the pending status of an unfinished transaction.",
    ],
    paragraphs: [
      "The September 5 receipt is $48, with $36 of groceries and $12 of household supplies. Since itemized detail is available, record the split amounts in their respective categories; together they still equal the $48 receipt. If those details were unavailable, a single documented mixed category would avoid pretending to know the split.",
      "The $100 account movement appears on both sides of the household's records. Mark it as an internal transfer and exclude both sides from purchase totals. Including the outgoing side as spending and the incoming side as income would misrepresent a movement of existing funds.",
      "The $15 restaurant authorization is pending. Keep it visible for follow-up, but do not add it to posted dining spending or treat it as a final charge. The cash produce receipt, in contrast, documents a completed purchase that may not appear in an account record, so it remains in the tracking record with its receipt as the source.",
    ],
    tables: [{
      title: "Apply the tracking rules",
      headers: ["Record", "Category or status", "Treatment in posted spending"],
      rows: [
        ["$42 grocery purchase", "Groceries; posted", "Include $42"],
        ["$18 produce receipt", "Groceries; completed cash purchase", "Include $18"],
        ["$48 mixed receipt", "$36 groceries + $12 household supplies", "Include $48 once across two categories"],
        ["$100 own-account transfer", "Transfer", "Exclude from purchases and income"],
        ["$15 restaurant authorization", "Dining; pending", "Follow up; do not include as posted"],
      ],
    }],
    exercise: "Recreate the mixed receipt split and explain how you avoid counting either the receipt or the transfer twice.",
    references: [references.spendingTracker, references.toolkit],
  },
  {
    id: "",
    title: "Calculate posted category totals and the refund",
    editorialStatus: "research_completed",
    learningObjectives: [
      "Calculate gross posted purchases by category.",
      "Link a posted refund to its original purchase.",
      "Compute net posted spending while retaining the source rows.",
    ],
    paragraphs: [
      "Before applying the refund, grocery purchases total $42 + $18 + $36 = $96. The posted $12 refund is linked to the September 5 grocery portion, so net posted grocery spending under this exercise convention is $96 − $12 = $84. The original purchase and refund remain separate records.",
      "Household supplies total $12 from the itemized mixed receipt. Dining has no final posted amount in the supplied records; the $15 authorization remains pending. Therefore the posted category amounts are $84 groceries and $12 household supplies, for $96 across those two categories only.",
      "The arithmetic describes only the records provided. It does not show that every purchase from the week was captured or that the pending restaurant amount will settle at $15. Keep the gross grocery purchases, the dated credit, and the pending authorization visible so another learner can reproduce the net total and see its limitations.",
    ],
    formulas: [{
      expression: "Net posted category spending = gross posted purchases − linked posted refunds",
      explanation: "Use this stated convention only for the same category and review period; retain the purchase and refund rows.",
      variables: [
        { symbol: "gross posted purchases", meaning: "Completed purchases in the category before linked refunds." },
        { symbol: "linked posted refunds", meaning: "Posted credits that can be traced to a purchase in that category." },
      ],
      workedCalculation: "Groceries: ($42 + $18 + $36) − $12 = $84 net posted spending.",
    }],
    exercise: "Calculate posted grocery spending before and after the refund, then explain why the pending dining authorization is not added to the posted total.",
    references: [references.spendingTracker, references.toolkit],
  },
  {
    id: "",
    title: "Compare complete category records with their plans",
    editorialStatus: "research_completed",
    learningObjectives: [
      "Calculate actual-minus-plan differences for supported categories.",
      "Mark a category incomplete when an unresolved transaction could affect it.",
      "Avoid drawing conclusions from an incomplete aggregate total.",
    ],
    paragraphs: [
      "Under an actual-minus-plan convention, groceries show $84 actual minus $90 planned, or −$6. Household supplies show $12 actual minus $20 planned, or −$8. These calculations are limited to the posted records supplied and the defined one-week period.",
      "Dining cannot yet be compared as a complete actual total because the $15 authorization is still pending and its final status is unknown. Do not call dining spending zero or subtract the $25 plan from zero as if the category were complete. Mark the comparison pending and revisit it when an appropriate final source is available.",
      "The two supported categories together have $96 in net posted spending against $110 planned, a difference of −$14 for those categories only. Do not present this as a complete household or week-wide result: dining is unresolved, and the case does not claim that all cash or account sources have been checked.",
    ],
    examples: [{
      title: "Interpret the one-week comparison",
      illustrative: true,
      steps: [
        "Groceries: $42 + $18 + $36 − $12 refund = $84 net posted.",
        "Groceries variance: $84 actual − $90 planned = −$6.",
        "Household supplies variance: $12 actual − $20 planned = −$8.",
        "The two supported categories total $96 actual and $110 planned, or −$14 combined.",
        "Leave dining unfinalized because its $15 authorization is pending; do not report the category as zero.",
      ],
      conclusion: "Show supported category results and unresolved items separately rather than presenting an incomplete total as final.",
    }],
    exercise: "Write a two-line report showing the grocery and household-supplies differences, then state why dining remains unresolved.",
    references: [references.spendingTracker, references.toolkit],
  },
  {
    id: "",
    title: "Write a reproducible review note",
    editorialStatus: "research_completed",
    learningObjectives: [
      "Summarize the result with sources, date range, and exclusions.",
      "Identify what evidence would close an unresolved item.",
      "Protect personal information while sharing an educational result.",
    ],
    paragraphs: [
      "A concise review note can say: “For September 2–8, listed posted groceries were $84 net of a linked $12 refund, compared with a $90 plan; household supplies were $12 compared with a $20 plan. Dining is unresolved because a $15 authorization is pending. The $100 own-account transfer was excluded.” This wording states scope without claiming the record is complete.",
      "To close the dining item, check a final account record or other suitable transaction source and update the status and amount if supported. Note the review date and retain the earlier pending value as history. If the final charge differs from $15, update the category total from the verified amount rather than silently treating the authorization as settled.",
      "For classroom use, keep this case fictional or replace real identifiers with neutral labels. Share only the rows needed for the calculation, not unredacted statements, account numbers, credentials, addresses, or names. A CFPB worksheet can organize a learning exercise; the source records and the stated review limits remain important.",
    ],
    exercise: "Draft a review note with the period, category comparisons, transfer exclusion, pending dining item, and one source you would check next.",
    references: [references.spendingTracker, references.toolkit],
  },
];

const questions: Omit<LessonQuestion, "id">[] = [
  {
    type: "number",
    prompt: "What is the total of the two posted grocery purchases before the refund?",
    answer: 96,
    explanation: "$42 + $18 + $36 from the itemized receipt = $96.",
  },
  {
    type: "number",
    prompt: "After the $12 posted grocery refund, what is net posted grocery spending?",
    answer: 84,
    explanation: "$96 gross posted groceries − $12 linked refund = $84.",
  },
  {
    type: "number",
    prompt: "What is the posted household-supplies total from the mixed receipt?",
    answer: 12,
    explanation: "The receipt documents $12 in household supplies.",
  },
  {
    type: "multiple-choice",
    prompt: "How should the $100 movement between the household's own accounts be treated?",
    options: [
      "As a purchase and new income",
      "As an internal transfer, excluded from purchase totals",
      "As a posted refund",
      "As pending dining",
    ],
    answer: "As an internal transfer, excluded from purchase totals",
    explanation: "The movement is not a new purchase and should not be counted on both sides.",
  },
  {
    type: "multiple-choice",
    prompt: "How should the $15 restaurant authorization be treated before final posting?",
    options: [
      "As final posted dining spending",
      "As pending and requiring follow-up",
      "As a grocery refund",
      "As a completed cash purchase",
    ],
    answer: "As pending and requiring follow-up",
    explanation: "The case does not have a final amount or posted status for the authorization.",
  },
  {
    type: "number",
    prompt: "Using actual minus plan, what is the grocery difference ($84 actual, $90 planned)?",
    answer: -6,
    explanation: "$84 − $90 = −$6.",
  },
  {
    type: "number",
    prompt: "Using actual minus plan, what is the household-supplies difference ($12 actual, $20 planned)?",
    answer: -8,
    explanation: "$12 − $20 = −$8.",
  },
  {
    type: "number",
    prompt: "What is the combined actual-minus-plan difference for groceries and household supplies only?",
    answer: -14,
    explanation: "The two supported categories are $96 actual − $110 planned = −$14.",
  },
  {
    type: "true-false",
    prompt: "The dining category can be reported as zero actual spending because the authorization has not posted.",
    answer: false,
    explanation: "The pending authorization leaves the category unresolved; zero would falsely imply a complete review.",
  },
  {
    type: "short-answer",
    prompt: "What record status applies to the restaurant authorization until a final source is checked?",
    answer: "pending",
    explanation: "Keep it pending until a suitable source supports the final transaction status and amount.",
  },
];

export const authoredHouseholdTrackingWorkedApplicationLesson = {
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
