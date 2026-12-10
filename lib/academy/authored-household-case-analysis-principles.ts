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

const lessonId = "household-budget-design-chapter-11-lesson-2";

const pages: LessonPage[] = [
  {
    id: "",
    title: "Read a case in layers",
    editorialStatus: "research_completed",
    learningObjectives: [
      "Separate monthly totals from dated cash-flow analysis.",
      "Distinguish a measured difference from its possible cause.",
      "Keep household decisions separate from case arithmetic.",
    ],
    paragraphs: [
      "A case can be reviewed in layers: first define the question and scope, then verify the inputs, calculate totals, examine dates, and interpret the result. Skipping a layer can make a correct arithmetic result answer the wrong question.",
      "A monthly budget total and a dated cash-flow sequence describe different features. A plan may show that total planned uses are below total expected income, while dates still reveal that some bills fall before later income arrives. The CFPB's cash-flow budget tool is designed to help organize income and expenses by time period; the tool does not verify that future deposits will arrive on schedule.",
      "A measured difference is not its cause. Spending above a plan can reflect timing, price changes, a missing transaction, a classification choice, or another event. The analyst should record plausible explanations as hypotheses and look for evidence rather than treating one variance as proof.",
    ],
    definitions: [
      { term: "Monthly total", explanation: "A sum for a defined month that may not show the sequence of funds and due dates." },
      { term: "Timing gap", explanation: "A possible mismatch between when resources are available and when an obligation is due." },
      { term: "Hypothesis", explanation: "A possible explanation that still needs evidence before it is treated as a finding." },
    ],
    exercise: "Explain in your own words how a monthly plan can balance while a dated cash-flow view still needs review.",
    references: [reference, toolkitReference],
  },
  {
    id: "",
    title: "Use consistent comparisons and clear signs",
    editorialStatus: "research_completed",
    learningObjectives: [
      "Compare values from the same category and period.",
      "State the sign convention used for a variance.",
      "Avoid presenting a net total as a complete explanation.",
    ],
    paragraphs: [
      "Before comparing a planned amount with an actual amount, confirm that both cover the same category, currency, and dates. If one side is weekly and the other monthly, conversion requires an explicit method. A pending charge should not be treated as a final posted transaction.",
      "For a spending comparison, one possible convention is actual minus plan. Under that convention, a positive number means recorded actual spending exceeded the planned amount. State the convention and category because a different worksheet may use another sign or purpose.",
      "A combined net figure can hide important differences among categories. Keep the category rows visible and explain any combined total as a summary of only those rows. The arithmetic does not determine whether an expense was appropriate or what a household should change.",
    ],
    tables: [{
      title: "Before interpreting a case calculation",
      headers: ["Check", "Why it matters"],
      rows: [
        ["Same dates and currency", "Prevents comparing unlike periods or units"],
        ["Same category meaning", "Prevents an incomplete or misleading comparison"],
        ["Status is visible", "Keeps pending values separate from posted activity"],
        ["Sign convention is stated", "Makes positive and negative results interpretable"],
      ],
    }],
    exercise: "Create a two-row comparison for fictional planned and actual spending. Label the period, status, and variance convention.",
    references: [reference, toolkitReference],
  },
  {
    id: "",
    title: "Separate evidence from interpretation",
    editorialStatus: "research_completed",
    learningObjectives: [
      "Describe what a case calculation establishes.",
      "Identify alternate explanations that need evidence.",
      "Avoid turning a scenario into a personal prescription.",
    ],
    paragraphs: [
      "A calculation can establish a mathematical relationship among its stated inputs. It cannot establish why a variance occurred, whether an estimate will come true, or what choice is best for every household. Report the result and the limits as separate parts of the analysis.",
      "If the case shows a difference, ask what source could distinguish between possible explanations. For example, a higher utility amount may reflect a changed rate, a different billing period, a prior balance, or a recording error. The case file may not contain enough information to choose among them.",
      "Use neutral language. 'The listed amount is $40 above the plan' describes the calculation. 'The household wasted $40' assigns a cause and judgment that the case may not support. Careful wording protects the integrity of the analysis.",
    ],
    exercise: "Rewrite a judgmental statement about fictional overspending as a factual comparison with a stated evidence limit.",
    references: [reference, toolkitReference],
  },
  {
    id: "",
    title: "Worked example: analyze a variance cautiously",
    editorialStatus: "research_completed",
    learningObjectives: [
      "Calculate an actual-minus-plan difference.",
      "List plausible explanations without asserting one as fact.",
      "Select a source that would help resolve the case.",
    ],
    paragraphs: [
      "A fictional case lists a grocery plan of $420 and posted grocery transactions of $455 for the same month. Under actual-minus-plan, the difference is +$35. That statement describes the two values supplied; it does not explain the reason for the difference.",
      "Possible explanations might include a price change, a household-size change, an item categorized differently, a missing refund, or an incomplete plan. These are hypotheses only. The analyst should check the underlying dated records and definitions before choosing one explanation.",
      "The case brief can state the amount, convention, period, and source status, then name a follow-up question. It should not label the spending unnecessary or prescribe a change based only on the arithmetic.",
    ],
    examples: [{
      title: "Interpret a fictional category variance",
      illustrative: true,
      steps: [
        "Confirm that plan and posted transactions cover the same month.",
        "Subtract plan from actual: $455 − $420 = +$35.",
        "State that actual is $35 above plan under the chosen convention.",
        "List possible explanations as hypotheses, not findings.",
        "Identify a dated source or category definition that could clarify the difference.",
      ],
      conclusion: "The variance is measurable; its cause and appropriate response are not established by the total alone.",
    }],
    exercise: "Repeat the analysis for a fictional $280 plan and $260 posted total. State one finding and one question the figures do not answer.",
    references: [reference, toolkitReference],
  },
  {
    id: "",
    title: "Build a conditional and reviewable conclusion",
    editorialStatus: "research_completed",
    learningObjectives: [
      "State findings with appropriate confidence.",
      "Tie a follow-up to a specific unresolved input.",
      "Record what would change the interpretation.",
    ],
    paragraphs: [
      "A reviewable conclusion names the evidence, calculation, and scope. If it depends on an assumption, use conditional language and identify the assumption. If the record is incomplete, say which part cannot be concluded.",
      "A useful follow-up is specific: obtain the statement period, verify the expected deposit date, or reconcile a pending transaction. 'Look into it' is less useful because it does not identify what record or question would advance the case.",
      "Record a review trigger and preserve the original figures. When better evidence arrives, update the analysis transparently rather than replacing an earlier result without explanation. This keeps the case useful as a learning record.",
    ],
    exercise: "Write a conditional conclusion for the grocery case, including one source to check and one circumstance that would change the result.",
    references: [reference, toolkitReference],
  },
];

const questions: Omit<LessonQuestion, "id">[] = [
  {
    type: "multiple-choice",
    prompt: "What might a cash-flow view add to a monthly budget total?",
    options: [
      "The sequence of expected income and due dates",
      "Proof that deposits will occur",
      "A guarantee that every bill is paid",
      "An explanation for every variance",
    ],
    answer: "The sequence of expected income and due dates",
    explanation: "A dated view can show timing that a monthly total does not reveal.",
  },
  {
    type: "number",
    prompt: "With $455 posted spending and a $420 plan, what is actual-minus-plan variance?",
    answer: 35,
    explanation: "$455 − $420 = +$35.",
  },
  {
    type: "number",
    prompt: "With $260 posted spending and a $280 plan, what is actual-minus-plan variance?",
    answer: -20,
    explanation: "$260 − $280 = −$20.",
  },
  {
    type: "true-false",
    prompt: "A positive variance proves the purchase was unnecessary.",
    answer: false,
    explanation: "A variance reports a difference; it does not establish a cause or judgment.",
  },
  {
    type: "multiple-choice",
    prompt: "What should be confirmed before comparing plan and actual?",
    options: [
      "Category, period, currency, and status",
      "Only the arithmetic sign",
      "That no values are estimates",
      "That the total matches the plan",
    ],
    answer: "Category, period, currency, and status",
    explanation: "Comparable inputs are needed for a meaningful calculation.",
  },
  {
    type: "multiple-choice",
    prompt: "How should possible explanations for a variance be treated?",
    options: [
      "As hypotheses until supported by evidence",
      "As facts as soon as they sound likely",
      "As reasons to remove the source record",
      "As universal rules",
    ],
    answer: "As hypotheses until supported by evidence",
    explanation: "A possible cause should not be reported as a finding without relevant evidence.",
  },
  {
    type: "true-false",
    prompt: "A net total should replace all category details in a case report.",
    answer: false,
    explanation: "Category-level rows can reveal differences hidden by a combined number.",
  },
  {
    type: "multiple-choice",
    prompt: "Which is the most careful case statement?",
    options: [
      "Posted groceries are $35 above plan for the stated month",
      "The household wasted $35",
      "The household must cut groceries",
      "The next month will also be $35 over",
    ],
    answer: "Posted groceries are $35 above plan for the stated month",
    explanation: "This statement describes the measured difference without inventing a cause or prediction.",
  },
  {
    type: "short-answer",
    prompt: "What should a case report name when a conclusion depends on an unconfirmed value?",
    answer: "assumption",
    explanation: "Naming the assumption makes the conclusion conditional and reviewable.",
  },
  {
    type: "multiple-choice",
    prompt: "What makes a follow-up action useful?",
    options: [
      "It identifies a specific record or unresolved question",
      "It says only 'look into it'",
      "It changes the total without a source",
      "It removes uncertainty from the report",
    ],
    answer: "It identifies a specific record or unresolved question",
    explanation: "A specific next step helps test the conclusion with relevant evidence.",
  },
];

export const authoredHouseholdCaseAnalysisPrinciplesLesson = {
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
