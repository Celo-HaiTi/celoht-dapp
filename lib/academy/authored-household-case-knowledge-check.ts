import type { LessonPage, LessonQuestion } from "./lessons.ts";

const reference = {
  id: "cfpb-your-money-your-goals-toolkit",
  title: "Your Money, Your Goals toolkit",
  publisher: "Consumer Financial Protection Bureau",
  url: "https://www.consumerfinance.gov/consumer-tools/educator-tools/your-money-your-goals/toolkit/",
  accessedAt: "2026-12-10",
};

const lessonId = "household-budget-design-chapter-11-lesson-5";

const pages: LessonPage[] = [
  {
    id: "",
    title: "Synthesize the case-analysis method",
    editorialStatus: "research_completed",
    learningObjectives: [
      "Recall the sequence for a focused household budget case analysis.",
      "Distinguish an observed result from a possible explanation.",
      "Communicate a finding with evidence and limitations.",
    ],
    paragraphs: [
      "A case analysis begins by defining a question, scope, and period. It then identifies facts, assumptions, unknowns, and relevant sources before calculating totals or reviewing dates. Keeping the order visible helps prevent a convenient number from replacing a well-defined question.",
      "The conclusion should separate the observed result from its possible meaning. A variance may be measurable while its cause remains unknown. A positive monthly total may coexist with a potential timing issue. The case should not be described more confidently than its sources permit.",
      "The Consumer Financial Protection Bureau's Your Money, Your Goals toolkit includes resources for tracking income and bills, working through the month, dealing with debt, and other financial conversations. The analyst selects a tool that fits the question and retains the limits of the information it contains.",
    ],
    definitions: [
      { term: "Observed result", explanation: "A calculation or dated comparison supported by the values and scope stated in the case." },
      { term: "Possible explanation", explanation: "A hypothesis about why a result occurred that still requires relevant evidence." },
      { term: "Reviewable conclusion", explanation: "A finding that states its sources, assumptions, scope, and unresolved questions." },
    ],
    exercise: "Summarize the case-analysis sequence in five short steps.",
    references: [reference],
  },
  {
    id: "",
    title: "Check arithmetic and comparison logic",
    editorialStatus: "research_completed",
    learningObjectives: [
      "Verify a case total from its underlying entries.",
      "Use a stated convention when calculating a variance.",
      "Keep a monthly total distinct from cash-flow timing.",
    ],
    paragraphs: [
      "Reproduce a total from its component rows and check that each amount appears once. Confirm that income and uses cover the same period, currency, and case scope. If a number cannot be traced to an input or assumption, do not treat it as established.",
      "For an actual-minus-plan spending comparison, state the convention and keep pending amounts separate from posted activity. A positive difference means posted spending is above plan under that convention; it does not explain why or determine a response.",
      "A monthly total and a dated sequence answer different questions. Use a timing view when the order of income and due dates matters. Neither view alone verifies future events or replaces a source check.",
    ],
    tables: [{
      title: "Final calculation checks",
      headers: ["Check", "Action"],
      rows: [
        ["Inputs", "Trace each value to a source or labeled assumption"],
        ["Period", "Confirm dates and currency are consistent"],
        ["Arithmetic", "Re-add the component rows and verify signs"],
        ["Interpretation", "Separate a result from a cause or recommendation"],
      ],
    }],
    exercise: "Choose one fictional calculation and write the checks another learner should perform to reproduce it.",
    references: [reference],
  },
  {
    id: "",
    title: "Worked example: review a possible timing gap",
    editorialStatus: "research_completed",
    learningObjectives: [
      "Reproduce monthly totals from a fictional case.",
      "Calculate early-period uses and compare them with expected income.",
      "State why the result remains conditional.",
    ],
    paragraphs: [
      "A fictional household expects two deposits of $1,600, totaling $3,200 for the month. Its listed planned uses total $2,720, leaving $480 under the monthly assumptions. The monthly arithmetic alone does not establish when resources will be available.",
      "The case assigns $1,900 in planned uses before the second expected deposit. Compared with the first assumed deposit of $1,600, this is a $300 possible timing gap: $1,900 − $1,600 = $300. The result is tied to the dates and classifications in the fictional case.",
      "The analyst should not say that a payment will be missed. Available balances, actual deposit dates, bill due dates, and other resources are not verified by the calculation. A sound answer states the possible mismatch and names a relevant source check.",
    ],
    formulas: [{
      expression: "Possible timing gap = $1,900 early-period planned uses − $1,600 first expected deposit",
      explanation: "This flags a possible mismatch only under the case's dates and assumptions.",
      variables: [
        { symbol: "$1,900", meaning: "Planned uses assigned before the second deposit in the fictional case." },
        { symbol: "$1,600", meaning: "The first assumed deposit." },
      ],
      workedCalculation: "$1,900 − $1,600 = $300 possible timing gap.",
    }],
    examples: [{
      title: "Check the case's two views",
      illustrative: true,
      steps: [
        "Add two expected deposits: $1,600 + $1,600 = $3,200.",
        "Compare monthly income with planned uses: $3,200 − $2,720 = $480.",
        "Add early-period uses: $1,900.",
        "Compare early uses with the first expected deposit: $1,900 − $1,600 = $300.",
        "Label the result as a possible timing gap and name the dates to verify.",
      ],
      conclusion: "The monthly result and timing result describe different aspects of the same fictional case.",
    }],
    exercise: "Explain which source would help verify the first income date and which would help verify a bill due date.",
    references: [reference],
  },
  {
    id: "",
    title: "Practical review: distinguish finding from inference",
    editorialStatus: "research_completed",
    learningObjectives: [
      "Classify a case statement as observation, assumption, or inference.",
      "Choose evidence that could confirm or challenge an inference.",
      "Write a concise and qualified conclusion.",
    ],
    paragraphs: [
      "Read each sentence in a case brief and label it as an observation, an assumption, or an inference. 'The plan lists $2,720 in uses' is an observation about the supplied case. 'The second deposit will arrive on the sixteenth' is an assumption unless the case provides supporting evidence.",
      "An inference such as 'the household may face a timing mismatch' can be reasonable when early-period uses exceed the first expected deposit, but the wording should remain conditional. Ask what information could confirm or challenge it, including current dates and other available resources.",
      "A concise conclusion should not erase uncertainty. State the calculation, the assumption it depends on, the source needed next, and what the case cannot determine. That is stronger analysis than claiming certainty the records do not support.",
    ],
    examples: [{
      title: "Illustrative statement classification",
      illustrative: true,
      steps: [
        "Observation: the fictional plan lists $2,720 in monthly uses.",
        "Assumption: two deposits of $1,600 will arrive on stated dates.",
        "Calculation: the monthly difference is $480 under the stated values.",
        "Inference: early-period dates may create a timing mismatch.",
        "Follow-up: verify income and bill dates before a real-world conclusion.",
      ],
      conclusion: "Classifying statements helps prevent assumptions and inferences from being reported as verified facts.",
    }],
    exercise: "Write one observation, one assumption, and one conditional inference about a fictional budget case.",
    references: [reference],
  },
  {
    id: "",
    title: "Conclude with evidence, limits, and next steps",
    editorialStatus: "research_completed",
    learningObjectives: [
      "Produce a reproducible case summary.",
      "State unresolved issues without fabricating certainty.",
      "Protect privacy when sharing the analysis.",
    ],
    paragraphs: [
      "Before sharing, confirm that the reader can reproduce the totals and see the evidence status for each input. Include the question, period, calculations, interpretation, and limitations in a compact format.",
      "Name one next source check and one review trigger. If the record remains incomplete, say so plainly. A valid case study may end with a conditional finding rather than a single definitive answer.",
      "Use fictional or minimal information in educational materials and avoid unnecessary personal or account identifiers. The toolkit is an educational resource, not individualized financial, legal, tax, or accounting advice.",
    ],
    exercise: "Draft a final case summary with one calculation, one limitation, one next evidence check, and a privacy safeguard.",
    references: [reference],
  },
];

const questions: Omit<LessonQuestion, "id">[] = [
  {
    type: "multiple-choice",
    prompt: "What should come before interpreting case arithmetic?",
    options: [
      "Define the question, scope, and sources",
      "Make a recommendation",
      "Hide unknown inputs",
      "Choose the most favorable number",
    ],
    answer: "Define the question, scope, and sources",
    explanation: "The question and evidence establish what the calculation can support.",
  },
  {
    type: "number",
    prompt: "What is $3,200 expected income minus $2,720 planned uses?",
    answer: 480,
    explanation: "$3,200 − $2,720 = $480.",
  },
  {
    type: "number",
    prompt: "What is the possible timing gap when early-period uses are $1,900 and the first expected deposit is $1,600?",
    answer: 300,
    explanation: "$1,900 − $1,600 = $300 under the case assumptions.",
  },
  {
    type: "true-false",
    prompt: "The $300 calculation proves that a payment will be missed.",
    answer: false,
    explanation: "It flags a possible mismatch under assumptions, not a guaranteed event.",
  },
  {
    type: "multiple-choice",
    prompt: "Which statement is an assumption if no record supports the date?",
    options: [
      "The deposit will arrive on the sixteenth",
      "The worksheet lists $2,720 in uses",
      "The calculation subtracts $2,720 from $3,200",
      "The case contains a missing bill record",
    ],
    answer: "The deposit will arrive on the sixteenth",
    explanation: "An expected date without supporting evidence should be labeled as an assumption.",
  },
  {
    type: "multiple-choice",
    prompt: "What should a case analyst do with an inference?",
    options: [
      "State it conditionally and identify evidence that could test it",
      "Present it as a documented fact",
      "Remove its underlying calculation",
      "Treat it as a universal rule",
    ],
    answer: "State it conditionally and identify evidence that could test it",
    explanation: "An inference should remain proportionate to the evidence and assumptions.",
  },
  {
    type: "true-false",
    prompt: "A case study can end with an unresolved question when evidence is incomplete.",
    answer: true,
    explanation: "An explicit limitation is more accurate than fabricating a definite answer.",
  },
  {
    type: "multiple-choice",
    prompt: "Which elements help another reader reproduce a case result?",
    options: [
      "Inputs, period, source status, and calculation",
      "Only the final recommendation",
      "Unlabeled totals",
      "Private credentials",
    ],
    answer: "Inputs, period, source status, and calculation",
    explanation: "These details expose how the result was produced and what it depends on.",
  },
  {
    type: "short-answer",
    prompt: "What should be named when an assumption or inference could change after new information arrives?",
    answer: "evidence",
    explanation: "The next evidence check makes the conclusion reviewable.",
  },
  {
    type: "multiple-choice",
    prompt: "What is an appropriate privacy practice for an educational case?",
    options: [
      "Use fictional or minimal information",
      "Include full account numbers",
      "Request passwords",
      "Share unrelated transactions",
    ],
    answer: "Use fictional or minimal information",
    explanation: "Fictional or minimal details support learning without unnecessary exposure.",
  },
];

export const authoredHouseholdCaseKnowledgeCheckLesson = {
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
