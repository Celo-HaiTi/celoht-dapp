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

const lessonId = "household-budget-design-chapter-8-lesson-2";

const pages: LessonPage[] = [
  {
    id: "",
    title: "Choose a tracking method you can maintain",
    editorialStatus: "research_completed",
    learningObjectives: [
      "Compare paper, spreadsheet, and digital tracking methods by their practical tradeoffs.",
      "Select a method based on access, privacy, and review needs.",
      "Keep a consistent set of transaction fields across the chosen method.",
    ],
    paragraphs: [
      "A spending record is useful when it captures relevant activity consistently enough for the review it is meant to support. A paper log, spreadsheet, or digital tool can each work; the format does not make the figures complete or accurate on its own. The Consumer Financial Protection Bureau's Your Money, Your Goals toolkit includes a spending tracker as one optional worksheet.",
      "Compare methods using practical questions: Can the household access it when recording a purchase? Can more than one person maintain it if needed? Is it understandable later? Can sensitive details be limited? A digital tool may reduce repeated entry for some transactions but can require account access or produce categories that need checking. A paper method can work offline but requires careful transfer and storage. These are tradeoffs, not a ranking.",
      "Whichever method is chosen, use the same core fields: date, amount, description or neutral label, category, status, and source. Add notes only when they help explain an exception. Avoid storing account credentials or unnecessary identifiers in a learning worksheet. The best method for an exercise is one another learner can understand and reproduce from the records provided.",
    ],
    definitions: [
      { term: "Tracking method", explanation: "The format and routine used to record and review income or spending activity." },
      { term: "Core transaction fields", explanation: "The minimum consistent details needed to identify and review a recorded item." },
    ],
    exercise: "Compare a paper log, spreadsheet, and digital tracker against access, privacy, and review needs in a fictional household scenario.",
    references: [references.spendingTracker, references.toolkit],
  },
  {
    id: "",
    title: "Capture transactions before details are lost",
    editorialStatus: "research_completed",
    learningObjectives: [
      "Design a repeatable routine for recording transactions.",
      "Distinguish a reminder or receipt from a confirmed posted transaction.",
      "Reduce omissions without treating a tracking schedule as a universal rule.",
    ],
    paragraphs: [
      "Memory alone can omit small, cash, or less frequent purchases. A tracking routine can specify when entries are made, which source is checked, and how an item is marked if its final amount is not yet known. The routine should fit the learner's schedule and the purpose of the review; no single recording interval guarantees completeness.",
      "A receipt, notification, or bank record can help identify an item, but those sources serve different purposes. A receipt can document a purchase at the point of sale, while an account record can help verify what later posted. If a tip, adjustment, or final charge is still pending, retain that status rather than silently replacing the initial figure with an assumed final amount.",
      "At the end of the defined period, compare the tracker with available receipts and account records. Mark records checked, keep unresolved items visible, and note the date of the review. This simple close-out step can reveal a missing cash purchase, duplicate import, or transaction posted on a different date. It does not prove that records outside the sources reviewed do not exist.",
    ],
    tables: [{
      title: "A repeatable capture routine",
      headers: ["Step", "Action", "Record to keep"],
      rows: [
        ["Capture", "Enter the item or mark it for follow-up", "Date, amount, category, and source"],
        ["Label", "Mark posted, pending, estimated, or unresolved", "Status and any known uncertainty"],
        ["Review", "Compare with sources for the chosen period", "Checked date and open questions"],
      ],
    }],
    exercise: "Write a three-step weekly or monthly tracking routine for a fictional household and explain what happens to an item with an unknown final amount.",
    references: [references.spendingTracker, references.toolkit],
  },
  {
    id: "",
    title: "Apply categories consistently and avoid double counting",
    editorialStatus: "research_completed",
    learningObjectives: [
      "Apply a documented category rule to similar transactions.",
      "Separate household spending from transfers between the household's own accounts.",
      "Record split purchases without counting the full amount in multiple categories.",
    ],
    paragraphs: [
      "A category is a tool for analysis, so its rules should be clear enough to apply consistently. If a store sells groceries and household supplies, decide whether to split a receipt when the details are available or place the whole amount in a defined mixed category. Do not assign the full receipt to two categories, because that would inflate the total.",
      "A movement between accounts owned by the same household is generally a transfer, not a new purchase or new income in a spending record. If the sending and receiving sides are both imported, counting both as spending can double-count the same movement. Keep a transfer label or exclusion rule and apply it in the same way each review period.",
      "When a transaction could fit more than one category, choose a written rule based on the budget's purpose and preserve a short note for unusual cases. If the source does not provide enough detail, use an honest broad or unresolved category rather than inventing a precise split. A consistent classification makes comparisons more interpretable, even if some entries remain imperfect.",
    ],
    examples: [{
      title: "Classify a mixed receipt and an account transfer",
      illustrative: true,
      steps: [
        "A fictional $48 store receipt includes $36 in groceries and $12 in cleaning supplies.",
        "If the receipt details are available, record $36 and $12 in the two categories, totaling $48.",
        "If details are unavailable, record $48 in a pre-defined mixed category and note the limitation.",
        "Do not record $48 in both categories, which would produce a false $96 total.",
        "Label a separate $100 move between the household's own accounts as a transfer, not a purchase.",
      ],
      conclusion: "Documented rules prevent a category decision from changing the total or being mistaken for new spending.",
    }],
    exercise: "Create a category rule for one mixed receipt and one internal transfer. Show how your rule prevents double counting.",
    references: [references.spendingTracker, references.toolkit],
  },
  {
    id: "",
    title: "Record refunds, reimbursements, and shared costs transparently",
    editorialStatus: "research_completed",
    learningObjectives: [
      "Keep a refund connected to the original purchase while preserving its date.",
      "Distinguish a reimbursement from a new purchase or household income.",
      "Describe how a shared cost is represented without hiding the gross amount.",
    ],
    paragraphs: [
      "A return or refund is a separate dated event related to an earlier purchase. Keep the original purchase record and link the refund to it; do not erase the original transaction. If a review reports net spending, state how refunds are applied and retain enough detail to reproduce the gross purchase and the credit.",
      "A reimbursement can also be distinct from a refund. For example, another person may repay their share of a shared bill. Record the original expense and the repayment in a way that matches the budget's stated purpose, and do not silently treat the repayment as wages or a new purchase. If the worksheet tracks only an individual's share, label that method clearly and preserve the source amounts.",
      "For shared costs, choose whether the exercise shows the full household bill, each person's portion, or both. Do not add a person's share on top of a full household total. The record should identify who is responsible for a follow-up without exposing private details in a shared class file. Unsettled amounts remain pending or receivable in the exercise until the source supports a different status.",
    ],
    examples: [{
      title: "Keep a purchase, refund, and repayment separate",
      illustrative: true,
      steps: [
        "Record a fictional $60 household purchase on its transaction date in the appropriate category.",
        "Record a later $12 store refund as a separate event linked to the purchase.",
        "Under a stated net-spending convention, the purchase and refund total $48; retain both source rows.",
        "If another household member separately repays $24 toward a shared cost, label it as a repayment, not another refund.",
        "State whether the review reports the full $60 purchase or only one person's agreed share.",
      ],
      conclusion: "Separate records show what happened and keep a refund distinct from a shared-cost repayment.",
    }],
    tables: [{
      title: "Keep related events distinguishable",
      headers: ["Event", "Tracking treatment", "Do not"],
      rows: [
        ["Original purchase", "Keep its date, category, amount, and source", "Delete it when a later refund arrives"],
        ["Refund", "Link to the purchase and record its own date", "Present it as a new purchase"],
        ["Reimbursement", "Label the repayment and the shared-cost rule", "Call it wage income without a defined reason"],
      ],
    }],
    exercise: "Using fictional amounts, show an original purchase, a later partial refund, and a roommate's share repayment without deleting or double-counting any event.",
    references: [references.spendingTracker, references.toolkit],
  },
  {
    id: "",
    title: "Review records while protecting privacy",
    editorialStatus: "research_completed",
    learningObjectives: [
      "Check a tracking record for omissions, duplicates, and unclear classifications.",
      "State the scope and limitations of a completed review.",
      "Use privacy-preserving records in class or group exercises.",
    ],
    paragraphs: [
      "A useful review checks whether entries cover the stated period, whether similar items use the same category rule, and whether pending transactions, refunds, and transfers are labeled. It can also compare totals against sources that were actually reviewed. If cash records or another account were not checked, say so rather than implying the tracker contains every transaction.",
      "Keep unresolved items and corrections traceable. Record what changed, why, the source used, and the review date; retain the earlier entry if it explains a refund or correction. A final total should be reproducible from its rows and the stated treatment of transfers, refunds, and shared costs.",
      "Financial records can reveal identity, location, health, relationships, and account details. For classroom work, use fictional data, neutral labels, or aggregate totals; remove account numbers, credentials, addresses, and unnecessary names. Store any real records only in an appropriate private location. The CFPB tracker is an educational organization tool, not a substitute for official account records or individualized advice.",
    ],
    exercise: "Review a fictional tracker for one omission, duplicate, or ambiguous item. Write a correction note with the source, date, and any remaining limitation.",
    references: [references.spendingTracker, references.toolkit],
  },
];

const questions: Omit<LessonQuestion, "id">[] = [
  {
    type: "multiple-choice",
    prompt: "What is the best basis for choosing a tracking method?",
    options: [
      "The method with the most features, regardless of access",
      "The method that fits access, privacy, and review needs",
      "A digital method, because imports guarantee accuracy",
      "A paper method, because it cannot be lost",
    ],
    answer: "The method that fits access, privacy, and review needs",
    explanation: "Paper, spreadsheet, and digital methods have tradeoffs; fit and a consistent routine matter.",
  },
  {
    type: "multiple-choice",
    prompt: "What should a learner do with a transaction whose final amount is still uncertain?",
    options: [
      "Mark it pending or unresolved and follow up",
      "Replace it with a guess and mark it posted",
      "Delete it from every record",
      "Count it as income",
    ],
    answer: "Mark it pending or unresolved and follow up",
    explanation: "Keep uncertainty visible until an appropriate source supports the final amount.",
  },
  {
    type: "multiple-choice",
    prompt: "A $48 receipt contains $36 of groceries and $12 of cleaning supplies. What avoids inflating the total?",
    options: [
      "Record $48 in both categories",
      "Split $36 and $12 if supported, or use one defined mixed category",
      "Record only the smaller amount",
      "Treat the receipt as an internal transfer",
    ],
    answer: "Split $36 and $12 if supported, or use one defined mixed category",
    explanation: "The two supported parts total $48; recording the full amount twice would count $96.",
  },
  {
    type: "multiple-choice",
    prompt: "How should a transfer between two accounts owned by the same household generally appear in a spending tracker?",
    options: [
      "As a transfer, not a new purchase",
      "As spending on both sides",
      "As wages",
      "As a refund",
    ],
    answer: "As a transfer, not a new purchase",
    explanation: "A transfer is movement of the household's own funds and should not be double-counted as spending.",
  },
  {
    type: "true-false",
    prompt: "A refund should cause the original purchase to be deleted from the tracking record.",
    answer: false,
    explanation: "Keep the original purchase and record the refund as a separate related event.",
  },
  {
    type: "multiple-choice",
    prompt: "What should a review say if cash purchases were not checked?",
    options: [
      "That no cash spending occurred",
      "That the review did not check cash purchases",
      "That the tracker is guaranteed complete",
      "That all pending amounts are final",
    ],
    answer: "That the review did not check cash purchases",
    explanation: "Describe the actual scope of review instead of implying unsupported completeness.",
  },
  {
    type: "multiple-choice",
    prompt: "Which record practice best protects privacy in a class exercise?",
    options: [
      "Include full account numbers so totals can be verified",
      "Use fictional data or neutral labels and remove unnecessary identifiers",
      "Share passwords with the group",
      "Upload unredacted statements to a public worksheet",
    ],
    answer: "Use fictional data or neutral labels and remove unnecessary identifiers",
    explanation: "Only information needed for the learning task should be shared.",
  },
  {
    type: "multiple-choice",
    prompt: "Why keep a note when a category is broad or unresolved?",
    options: [
      "To show what is uncertain and make later review possible",
      "To imply the value is verified",
      "To avoid keeping a source",
      "To change the amount without explanation",
    ],
    answer: "To show what is uncertain and make later review possible",
    explanation: "A note preserves the limitation instead of presenting a guess as precise information.",
  },
  {
    type: "true-false",
    prompt: "A digital transaction import guarantees that all entries are correctly categorized and complete.",
    answer: false,
    explanation: "Imported entries may need review, and sources outside the import may be missing.",
  },
  {
    type: "short-answer",
    prompt: "What should be recorded alongside an unresolved item so it can be checked later?",
    answer: "source",
    explanation: "Record the source and uncertainty, then note a follow-up or review date where useful.",
  },
];

export const authoredHouseholdTrackingPrinciplesLesson = {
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
