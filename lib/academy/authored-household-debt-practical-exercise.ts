import type { LessonPage, LessonQuestion } from "./lessons.ts";

const references = {
  debtLog: {
    id: "cfpb-debt-log-2018",
    title: "Debt log",
    publisher: "Consumer Financial Protection Bureau",
    url: "https://files.consumerfinance.gov/f/documents/cfpb_your-money-your-goals_debt_log_tool_2018-11_ADA.pdf",
    accessedAt: "2026-12-10",
  },
  toolkit: {
    id: "cfpb-money-goals-toolkit-2020",
    title: "Your Money, Your Goals toolkit",
    publisher: "Consumer Financial Protection Bureau",
    url: "https://www.consumerfinance.gov/consumer-tools/educator-tools/your-money-your-goals/toolkit/",
    accessedAt: "2026-12-10",
  },
  debtCollection: {
    id: "cfpb-debt-collection-2026",
    title: "Debt collection",
    publisher: "Consumer Financial Protection Bureau",
    url: "https://www.consumerfinance.gov/consumer-tools/debt-collection/",
    accessedAt: "2026-12-10",
    publishedAt: "2026-09-25",
  },
};

const lessonId = "household-budget-design-chapter-6-lesson-4";

const pages: LessonPage[] = [
  {
    id: "",
    title: "Set up a private, source-based debt inventory",
    editorialStatus: "research_completed",
    learningObjectives: [
      "Create a fictional debt inventory with dated sources and clearly separated fields.",
      "Keep an unverified claim separate from confirmed account information.",
      "Protect personal identifiers during a classroom exercise.",
    ],
    paragraphs: [
      "This practical exercise uses a fictional household. Never enter a real account number, password, national identifier, full address, or unredacted statement in a classroom worksheet. A learner can use labels such as Account M and Account N while still practicing how to organize evidence and questions.",
      "The fictional file contains three account statements: Account M reports a $740 balance and $35 minimum due on the 14th; Account N reports a $1,800 balance and a $90 payment due on the 10th; Account P reports a $2,400 balance and a $115 payment due on the 22nd. The exercise gives no current rate or fee information. The learner must record each statement date and source rather than presenting these supplied values as independently verified.",
      "A fourth item is an unverified message from someone claiming to collect $560 for Account Q. The message has no statement, creditor name, account match, or confirmed due date in the fictional file. Keep this claim in a separate verification queue. Do not silently add it to the confirmed balances or decide that it is invalid. The CFPB debt log is an organizational tool; reliable account documents and applicable procedures are still needed to answer account-specific questions.",
      "Give each record a provenance field: where it came from, when it was checked, and which claim it supports. For example, the supplied statement values for M, N, and P are case inputs, while Q is only a claim from a message. The exercise does not provide enough information to calculate a confirmed total that includes Q. A total of the three supplied statements can be labeled as a subtotal, but the unverified item should remain outside it. This distinction makes the inventory useful for follow-up and prevents a questionable contact from being treated as an established account simply because it appears in the same table.",
    ],
    tables: [{
      title: "Fictional inventory starter",
      headers: ["Label", "Reported balance or claim", "Payment information", "Evidence status"],
      rows: [
        ["M", "$740", "$35 due on the 14th", "Statement supplied; record statement date"],
        ["N", "$1,800", "$90 due on the 10th", "Statement supplied; record statement date"],
        ["P", "$2,400", "$115 due on the 22nd", "Statement supplied; record statement date"],
        ["Q", "$560 claimed", "Due date not confirmed", "Unverified message; separate for review"],
      ],
    }],
    exercise: "Copy the four rows into a fictional inventory. Add columns for source, date checked, next question, and next review date.",
    references: [references.debtLog, references.toolkit],
  },
  {
    id: "",
    title: "Reconcile payment dates with the household cash-flow plan",
    editorialStatus: "research_completed",
    learningObjectives: [
      "Add stated minimums and compare them with a fictional monthly capacity.",
      "Arrange known due dates on a dated payment calendar.",
      "Identify a shortfall without assuming an account term can be changed.",
    ],
    paragraphs: [
      "For this exercise, the household's fictional monthly amount available for all listed debt payments is $250 after the learner has separately recorded essential expenses. The three supplied minimums add to $240: $35 for M, $90 for N, and $115 for P. Under the supplied figures, $10 remains before any extra payment, fees, or additional obligations. This is a calculation from scenario inputs, not evidence that the amount is affordable in a real household.",
      "Put each known due date on a calendar: N on the 10th, M on the 14th, and P on the 22nd. The calendar should also show when income is expected, when essential bills are due, and when each statement was checked. A monthly total can hide a timing problem if the cash arrives after an early due date. The exercise does not assume that a scheduled transfer posts immediately or that a date can be moved without provider approval.",
      "The unverified $560 claim has no confirmed minimum payment or due date in the fictional information, so it cannot be entered as a known scheduled payment in this calculation. Keep it visible as an unresolved item with a next verification task. A separate unknown is not the same as a zero balance or a decision to ignore a real notice. The learner should follow current official local procedures if the case reflects a real account.",
      "Check the schedule against the order of events, not just the monthly sum. If income is expected on the 12th but a listed payment is due on the 10th, the budget must show the two dates and the opening funds available before the deposit. Do not infer that the payment will be late or that the household should change it; identify the modeled gap and the missing account or cash-flow facts. Also record when each due date was verified, since an old statement may not describe the next cycle. An undated expected deposit or cost should be marked as unknown timing rather than placed where it makes the schedule balance.",
    ],
    formulas: [{
      expression: "Amount left in scenario = monthly debt capacity − sum of supplied minimums",
      explanation: "Use only confirmed or explicitly supplied values for the exercise; the result does not prove real-world affordability.",
      variables: [
        { symbol: "monthly debt capacity", meaning: "The fictional amount remaining after separately listed essential expenses." },
        { symbol: "supplied minimums", meaning: "The three stated minimums for M, N, and P in the case." },
      ],
      workedCalculation: "$250 − ($35 + $90 + $115) = $10 before any extra payment or unlisted amount.",
    }],
    exercise: "Create a dated bill calendar for M, N, and P. Add the expected income date and essential bills from a fictional cash-flow plan, then flag any timing gap.",
    references: [references.debtLog, references.toolkit],
  },
  {
    id: "",
    title: "Build a verification queue for the unconfirmed claim",
    editorialStatus: "research_completed",
    learningObjectives: [
      "List neutral questions that clarify an unverified debt-collection contact.",
      "Separate evidence gathering from conclusions about validity or legal status.",
      "Use official information and preserve communication records safely.",
    ],
    paragraphs: [
      "The fictional message about Account Q provides only a claimed amount of $560. The learner's task is to write questions, not to decide ownership or enforceability. Useful questions include: who is the collector and creditor, what account is being described, how was the amount calculated, what document supports it, and which official process applies if the information is disputed? Record the date, channel, and exact unanswered question.",
      "The CFPB's debt-collection information explains that a collector should provide identifying and debt information, including the creditor and amount, and describes ways to learn about a debt or dispute it. Those details are U.S. consumer information and do not establish the rules in Haiti or any other jurisdiction. For a real situation, verify the current local process with an appropriate official source or qualified adviser; do not calculate legal deadlines from this lesson.",
      "Use independently verified contact details before sharing information or making a payment. Do not disclose passwords, recovery phrases, one-time codes, or unnecessary personal identifiers to a caller or message sender. Preserve the message and any documents securely, and record a verification result without uploading sensitive originals into a peer exercise. A polite request for information is not proof that the claim is valid, and a missing document in a classroom case is not proof that it is invalid.",
      "Write neutral questions that can be answered from records: which organization is contacting the household, which creditor is identified, what account reference is supplied, how the amount is itemized, and where an official written response can be obtained. Keep the questions separate from conclusions. In a real case, communication rights and dispute steps are jurisdiction-specific, so consult a current official source for the relevant location. In this fictional task, the appropriate result is a documented verification queue—not a legal judgment. Date each attempt and preserve the response channel so another learner can understand what was checked.",
    ],
    tables: [{
      title: "Verification queue",
      headers: ["Question", "Evidence to seek", "Status in fictional case"],
      rows: [
        ["Who is contacting the household?", "Name and independently verified organization contact", "Unknown"],
        ["Which creditor and account are involved?", "Account identification or original creditor details", "Unknown"],
        ["How was $560 calculated?", "Itemized amount and supporting account record", "Unknown"],
        ["What process applies to a dispute?", "Current official local information", "Not checked"],
      ],
    }],
    exercise: "Write a five-item verification checklist for Account Q. Mark each item as unknown until supported by reliable evidence.",
    references: [references.debtCollection, references.toolkit],
  },
  {
    id: "",
    title: "Complete a dated action log and change scenario",
    editorialStatus: "research_completed",
    learningObjectives: [
      "Record a traceable next action for each confirmed or unresolved account.",
      "Recalculate available payment capacity after a fictional expense change.",
      "State what requires confirmation before a plan is changed.",
    ],
    paragraphs: [
      "A useful action log makes the next step reviewable: account label, task, responsible person or role, date opened, source, result, and follow-up date. For M, N, and P, tasks may include checking a current statement, confirming a payment date, or comparing a rate disclosure. For Q, the task is to verify the identity and claim through an official channel. These are learning prompts, not instructions to make a particular payment or legal choice.",
      "Now change one case input. Suppose the household's available monthly amount falls from $250 to $220 after a fictional $30 essential-cost increase. The stated minimums remain $240, so the case now has a $20 gap against those supplied minimums. Record the date and changed input, then flag the gap for a review of current bills and account terms. Do not relabel an unpaid minimum as an optional extra or assume that a creditor will accept a lower amount.",
      "If a provider offers a change, record the exact terms, effective date, fees, and confirmation source before using them in a revised worksheet. If a number cannot be confirmed, retain the previous value with its date and mark the new value pending. A dated action log preserves the difference between a request, a response, and an agreement. It also lets a later reviewer see why the plan changed without exposing personal account details.",
      "Separate the action log's planned task from its completed result. “Call provider” is an intended action; “provider confirmed a new date in a letter received on day X” is a reported outcome that still needs a source note. If no response arrives, leave the prior account term unchanged in the baseline and show any alternative only as a scenario. Do not infer approval from a call attempt, portal message, or draft request. This status discipline matters when several accounts have different due dates, because an assumed change to one payment could alter the apparent capacity for the others.",
    ],
    examples: [{
      title: "Illustrative action-log review",
      illustrative: true,
      steps: [
        "Record the original fictional capacity as $250 and supplied minimums as $240.",
        "Enter the $30 essential-cost increase and new capacity of $220.",
        "Calculate the $20 gap: $240 − $220 = $20.",
        "Mark the payment assumptions and account dates for verification.",
        "Create a follow-up date and record only confirmed responses as changed terms.",
      ],
      conclusion: "A dated log clarifies what changed; it does not itself modify a debt agreement.",
    }],
    exercise: "Complete an action log for M, N, P, and Q. Add the $30 cost shock, calculate the gap, and assign each row a next verification step.",
    references: [references.debtLog, references.debtCollection],
  },
  {
    id: "",
    title: "Submit a privacy-safe peer review",
    editorialStatus: "research_completed",
    learningObjectives: [
      "Present a reproducible debt inventory without exposing private data.",
      "Peer-check arithmetic, dates, source labels, and unresolved questions.",
      "Distinguish a planning record from legal or account verification.",
    ],
    paragraphs: [
      "The final exercise is a fictional inventory, payment calendar, verification queue, and action log. The peer reviewer checks that $35 + $90 + $115 equals $240, that $250 less $240 leaves $10, and that the $30 expense shock changes capacity to $220 and produces a $20 gap. The reviewer should also check that the due dates are not confused with statement dates or review dates.",
      "The peer should verify that Account Q remains labeled as an unverified claim and is not included as a confirmed balance or scheduled minimum without supporting records. The review should ask whether each account value has a source and date, whether private identifiers have been removed, and whether the next action is specific. It should not ask the learner to disclose their own debt or judge the fictional household's choices.",
      "The CFPB toolkit describes debt tools as aids for conversations, tracking, and decisions. Its U.S. materials are not universal legal advice and do not prove an account's terms. The learner should conclude with a short limitation statement: which numbers are scenario assumptions, which account facts are verified in the exercise, which items remain unknown, and what event triggers the next review. That is the standard for a transparent worksheet—not a claim that the plan is complete or suitable for every household.",
      "A peer should also inspect the boundaries of the exercise. Confirm that no private credentials or identifiers appear, that the $560 message remains separated from confirmed statement data, and that no legal conclusion is inferred from silence or missing documents. Check the calculation independently and note whether the source date is visible. Feedback should identify a concrete correction or question rather than assigning a moral score to the fictional household. Record the review version and any resulting change so the final submission reflects an auditable learning process and does not imply that peer review established a real account's status.",
      "Use a simple acceptance checklist before submission: all amounts have a status label; the three supplied minimums add correctly; the $20 shock gap is shown with its changed input; Q remains outside confirmed totals; each next action has a date or an explicit unknown; and the peer copy contains no personal identifiers. If one condition fails, revise the work or record why the evidence is unavailable. The final document should preserve earlier values when a new one is pending, so a reader can understand the history. Completing this checklist demonstrates careful recordkeeping, not legal verification or approval of a real debt arrangement.",
    ],
    exercise: "Submit the four-part worksheet and a two-paragraph peer review. Include one arithmetic check, one privacy check, one unresolved fact, and the next review trigger.",
    references: [references.toolkit, references.debtLog, references.debtCollection],
  },
];

const questions: Omit<LessonQuestion, "id">[] = [
  {
    type: "multiple-choice",
    prompt: "Which three accounts have supplied minimum payments in the fictional case?",
    options: [
      "M, N, and P",
      "M, P, and Q",
      "N, P, and Q",
      "M, N, and Q",
    ],
    answer: "M, N, and P",
    explanation: "Only M, N, and P have supplied statements and minimum amounts in the case.",
  },
  {
    type: "number",
    prompt: "What do the supplied minimum payments for M, N, and P total?",
    answer: 240,
    explanation: "$35 + $90 + $115 = $240.",
  },
  {
    type: "number",
    prompt: "With $250 available and $240 in supplied minimums, what remains in the baseline case?",
    answer: 10,
    explanation: "$250 − $240 = $10, before unlisted costs or extra payments.",
  },
  {
    type: "multiple-choice",
    prompt: "How should the $560 message about Account Q be recorded?",
    options: [
      "As a confirmed balance and due payment",
      "As invalid without any further review",
      "As an unverified claim with a separate verification task",
      "As an amount to pay immediately to the sender",
    ],
    answer: "As an unverified claim with a separate verification task",
    explanation: "The supplied message lacks confirmation; the worksheet should preserve uncertainty and seek reliable information.",
  },
  {
    type: "multiple-choice",
    prompt: "Why should the due-date calendar include expected income and essential bills?",
    options: [
      "A monthly total always proves cash is available on every date",
      "Timing can reveal a shortfall even when monthly totals look sufficient",
      "It changes the account's contract",
      "It verifies a collector's identity",
    ],
    answer: "Timing can reveal a shortfall even when monthly totals look sufficient",
    explanation: "Cash-flow timing matters because income and due dates may not align.",
  },
  {
    type: "multiple-choice",
    prompt: "What is a safe peer-review practice?",
    options: [
      "Ask for the learner's real account number",
      "Upload a full statement to the class",
      "Use fictional labels and check the method without requesting private debt details",
      "Share passwords so another learner can verify the account",
    ],
    answer: "Use fictional labels and check the method without requesting private debt details",
    explanation: "Peer review should check reasoning while protecting personal and account information.",
  },
  {
    type: "number",
    prompt: "If capacity falls to $220 while supplied minimums remain $240, what is the modeled gap?",
    answer: 20,
    explanation: "$240 − $220 = $20.",
  },
  {
    type: "true-false",
    prompt: "A request for information from a collector proves that the claimed debt is valid.",
    answer: false,
    explanation: "A request or communication does not establish validity; reliable account evidence and applicable procedures matter.",
  },
  {
    type: "multiple-choice",
    prompt: "What should be done before replacing an account value in the worksheet?",
    options: [
      "Replace it with the most recent guess",
      "Record the source, date, and confirmation for the new value",
      "Delete the previous record",
      "Treat a verbal claim as a provider agreement",
    ],
    answer: "Record the source, date, and confirmation for the new value",
    explanation: "A traceable record distinguishes verified changes from pending requests or estimates.",
  },
  {
    type: "short-answer",
    prompt: "Which date field records when the next action should be reviewed?",
    answer: "follow-up date",
    explanation: "Valid examples include source, date opened, next task, result, confirmed terms, or follow-up date.",
  },
];

export const authoredHouseholdDebtPracticalExerciseLesson = {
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
