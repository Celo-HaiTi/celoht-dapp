import type { LessonPage, LessonQuestion } from "./lessons.ts";

const reference = {
  id: "cfpb-your-money-your-goals-toolkit",
  title: "Your Money, Your Goals toolkit",
  publisher: "Consumer Financial Protection Bureau",
  url: "https://www.consumerfinance.gov/consumer-tools/educator-tools/your-money-your-goals/toolkit/",
  accessedAt: "2026-12-10",
};

const lessonId = "household-budget-design-chapter-11-lesson-1";

const pages: LessonPage[] = [
  {
    id: "",
    title: "Define the case question and boundaries",
    editorialStatus: "research_completed",
    learningObjectives: [
      "State a focused question for a household budget case.",
      "Define the period, household scope, and decision context.",
      "Separate analysis from a recommendation about a real household.",
    ],
    paragraphs: [
      "A case study is easier to analyze when it begins with one focused question. A case might ask whether the monthly plan accounts for listed obligations, whether income timing matches due dates, or which missing record would clarify a variance. A broad question such as 'Is this household doing well?' does not identify what evidence could answer it.",
      "State the people and resources included, the dates covered, the currency, and whether values describe a plan, an estimate, or completed activity. Explain which decision the analysis may inform and which topics are outside scope. A case with fictional data can teach a method without revealing personal information.",
      "The Consumer Financial Protection Bureau's Your Money, Your Goals toolkit includes different tools for tracking income, bills, cash flow, debt, and other financial questions. The analyst should select evidence that fits the case question rather than treating one worksheet as a complete picture of a household.",
    ],
    definitions: [
      { term: "Case question", explanation: "A focused question that identifies what the available evidence is intended to clarify." },
      { term: "Case boundary", explanation: "The people, dates, currency, inputs, and decisions intentionally included or excluded." },
      { term: "Fictional case", explanation: "An invented scenario used to practice analysis without representing a real household." },
    ],
    exercise: "Write one focused question for a fictional household whose monthly total is positive but whose bills fall on several dates.",
    references: [reference],
  },
  {
    id: "",
    title: "Classify facts, assumptions, and unknowns",
    editorialStatus: "research_completed",
    learningObjectives: [
      "Distinguish a documented fact from a planning assumption.",
      "Mark unknown or conflicting information without guessing.",
      "Explain how evidence status changes an interpretation.",
    ],
    paragraphs: [
      "A case file may contain several kinds of information. A documented fact is supported by a record appropriate to the question and period. An assumption is a stated value used for planning but not yet confirmed. An unknown is information the case does not provide; a conflicting item needs reconciliation before it can be treated as settled.",
      "Label each amount with its source, date, and status. A scheduled bill is not proof of settlement, and an estimated deposit is not guaranteed income. If two records disagree, preserve both values and note the question that would resolve the difference rather than silently selecting the more convenient one.",
      "These labels are not judgments about a person's honesty or effort. They describe what an analyst can support from the supplied case materials. Strong analysis makes uncertainty visible so another reader can reproduce or challenge the interpretation.",
    ],
    tables: [{
      title: "Case information status",
      headers: ["Status", "Meaning", "Example follow-up"],
      rows: [
        ["Documented", "Supported by a relevant record", "Check the record date and period"],
        ["Assumed", "Used for planning but not confirmed", "Identify a source or review trigger"],
        ["Pending", "Not yet final", "Recheck after the status changes"],
        ["Unknown or conflicting", "Not established by the available case", "Name the missing or inconsistent evidence"],
      ],
    }],
    exercise: "Classify a fictional pay estimate, a posted utility charge, a scheduled debt payment, and two conflicting grocery totals.",
    references: [reference],
  },
  {
    id: "",
    title: "Choose evidence that can answer the case question",
    editorialStatus: "research_completed",
    learningObjectives: [
      "Match evidence to a budget or cash-flow question.",
      "Check that evidence covers the stated period.",
      "Recognize when the case cannot support a firm conclusion.",
    ],
    paragraphs: [
      "Evidence should match both the question and its time frame. A monthly budget can show intended allocations. A transaction record can support posted spending. A bill or calendar may help establish an expected due date, while a cash-flow view can place expected inflows and outflows in sequence.",
      "A source is not automatically suitable for every question. A receipt may support a purchase amount but not prove that a later refund posted. A budget estimate may help plan for an irregular cost but does not prove that the cost occurred. Identify the source's role before using it in a calculation.",
      "If a needed date, amount, or status is missing, the case may support only a conditional conclusion. State what is known, what remains unknown, and which evidence could change the analysis. Do not invent a value just to complete a table.",
    ],
    exercise: "For the case question you wrote on page one, list one suitable source, the date range it should cover, and one limitation.",
    references: [reference],
  },
  {
    id: "",
    title: "Worked example: create an evidence map",
    editorialStatus: "research_completed",
    learningObjectives: [
      "Map a fictional case question to relevant records.",
      "Separate a monthly plan from a dated payment question.",
      "Identify an unresolved input before interpreting the case.",
    ],
    paragraphs: [
      "A fictional household reports that its monthly budget appears balanced but that one bill may be late. The case provides a monthly plan, an expected payday, and a handwritten list of due dates. It does not include an account record showing when the bill was paid.",
      "The monthly plan can support a review of planned totals. The payday and due-date list can guide a timing question, but the handwritten dates should be marked as reported rather than verified if no bill documents are supplied. An account or payment record would be needed to establish whether the bill actually settled.",
      "The analyst can therefore state that the case suggests a timing concern worth checking, but cannot conclude from the supplied evidence that the payment was late. This distinction keeps the conclusion within the case boundary.",
    ],
    examples: [{
      title: "Map the question to evidence",
      illustrative: true,
      steps: [
        "Question: does the expected payday occur before the bill due date?",
        "Use the dated income and bill information to compare the two dates.",
        "Label the handwritten date list as reported unless a bill record confirms it.",
        "Request an appropriate payment record before stating whether settlement occurred.",
        "Write a conditional finding and identify the missing evidence.",
      ],
      conclusion: "A possible timing concern is not proof that a payment was late.",
    }],
    exercise: "Create a three-row evidence map for the fictional case: question, available source, and unresolved limitation.",
    references: [reference],
  },
  {
    id: "",
    title: "Prepare a concise case brief",
    editorialStatus: "research_completed",
    learningObjectives: [
      "Summarize a case using a reproducible structure.",
      "Avoid turning a limited analysis into a universal rule.",
      "Name a next step that would improve the evidence.",
    ],
    paragraphs: [
      "A concise case brief can include the question, scope, key facts, assumptions, calculation, interpretation, limitation, and next evidence check. The order helps the reader distinguish supplied information from the analyst's reasoning.",
      "Use conditional wording where a conclusion depends on an assumption. For example, 'If the reported payday and due date are current, the dates suggest a possible timing gap' is more precise than claiming that a payment will be missed.",
      "Do not use a classroom case to prescribe what a real household must cut, borrow, or pay first. The purpose is to explain what the given evidence supports and what a person would need to consider next.",
    ],
    exercise: "Write a five-sentence brief for a fictional budget case. Include one fact, one assumption, one finding, one limitation, and one follow-up.",
    references: [reference],
  },
];

const questions: Omit<LessonQuestion, "id">[] = [
  {
    type: "multiple-choice",
    prompt: "What makes a useful case question?",
    options: [
      "It identifies what the available evidence should clarify",
      "It asks for a judgment about the household's character",
      "It requires guessing missing values",
      "It treats every worksheet as complete",
    ],
    answer: "It identifies what the available evidence should clarify",
    explanation: "A focused question helps select relevant sources and define the analysis.",
  },
  {
    type: "multiple-choice",
    prompt: "What should a case boundary specify?",
    options: [
      "People, dates, currency, inputs, and scope",
      "A guaranteed result",
      "Every possible personal detail",
      "Only the largest expense",
    ],
    answer: "People, dates, currency, inputs, and scope",
    explanation: "Clear boundaries make the case interpretable and reproducible.",
  },
  {
    type: "true-false",
    prompt: "A scheduled payment is proof that the payment settled.",
    answer: false,
    explanation: "A scheduled item records an intention or date; settlement requires appropriate evidence.",
  },
  {
    type: "multiple-choice",
    prompt: "How should an unconfirmed income amount be represented?",
    options: ["As an assumption or estimate", "As a documented fact", "As a completed transaction", "As a bill"],
    answer: "As an assumption or estimate",
    explanation: "Its status should remain visible until a suitable record supports it.",
  },
  {
    type: "multiple-choice",
    prompt: "What should an analyst do when two case sources disagree?",
    options: [
      "Preserve the discrepancy and identify a resolving source",
      "Choose the larger number without a note",
      "Delete both values",
      "Average the numbers automatically",
    ],
    answer: "Preserve the discrepancy and identify a resolving source",
    explanation: "A disagreement is unresolved evidence, not permission to invent a reconciliation.",
  },
  {
    type: "multiple-choice",
    prompt: "Which source best supports whether a payment actually settled?",
    options: [
      "An appropriate account or payment record",
      "A monthly budget line",
      "A planning note",
      "A future due date",
    ],
    answer: "An appropriate account or payment record",
    explanation: "A plan or due date does not demonstrate final payment status.",
  },
  {
    type: "true-false",
    prompt: "If a case lacks an important date, an analyst should estimate it and present it as verified.",
    answer: false,
    explanation: "Missing information should be marked unknown or assumed, not represented as verified.",
  },
  {
    type: "multiple-choice",
    prompt: "What is a suitable conclusion when evidence suggests but does not prove a timing issue?",
    options: [
      "State a conditional concern and name the missing evidence",
      "Claim the payment was late",
      "Ignore the date",
      "Prescribe a financial product",
    ],
    answer: "State a conditional concern and name the missing evidence",
    explanation: "A conditional conclusion stays within what the case can support.",
  },
  {
    type: "short-answer",
    prompt: "What should be named when information is missing and could change the conclusion?",
    answer: "evidence",
    explanation: "Naming the needed evidence creates a clear and verifiable follow-up.",
  },
  {
    type: "multiple-choice",
    prompt: "What is the main purpose of a case brief?",
    options: [
      "Make the question, evidence, reasoning, and limits reproducible",
      "Choose a universal budget rule",
      "Hide uncertainty from the reader",
      "Replace household consent",
    ],
    answer: "Make the question, evidence, reasoning, and limits reproducible",
    explanation: "A concise, structured brief helps another reader check the analysis.",
  },
];

export const authoredHouseholdCaseFoundationsLesson = {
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
