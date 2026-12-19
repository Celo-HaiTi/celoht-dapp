import type { LessonPage, LessonQuestion } from "./lessons.ts";

const references = {
  cashFlow: {
    id: "cfpb-cash-flow-budget-tool",
    title: "Creating a cash flow budget",
    publisher: "Consumer Financial Protection Bureau",
    url: "https://files.consumerfinance.gov/f/documents/cfpb_your-money-your-goals_cash_flow_budget_tool_2018-11_ADA.pdf",
    accessedAt: "2026-12-10",
  },
  lifeEvents: {
    id: "cfpb-planning-life-events-tool",
    title: "Planning for life events and large purchases",
    publisher: "Consumer Financial Protection Bureau",
    url: "https://files.consumerfinance.gov/f/documents/cfpb_your-money-your-goals_events-purchases_tool_2018-11.pdf",
    accessedAt: "2026-12-10",
  },
  revisingGoals: {
    id: "cfpb-revising-goals-handout",
    title: "Revising goals",
    publisher: "Consumer Financial Protection Bureau",
    url: "https://files.consumerfinance.gov/f/documents/cfpb_your-money-your-goals_revising_goals_handout_2018-11.pdf",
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

const lessonId = "household-budget-design-chapter-7-lesson-2";

const pages: LessonPage[] = [
  {
    id: "",
    title: "Understand scenarios as conditional planning tools",
    editorialStatus: "research_completed",
    learningObjectives: [
      "Distinguish a scenario from a forecast or promise.",
      "Explain why household plans need dated assumptions and defined periods.",
      "Identify the difference between a baseline and a stress scenario.",
    ],
    paragraphs: [
      "Scenario planning asks, “What would the budget look like if this stated condition occurred?” It is different from forecasting which condition will occur. A baseline uses current, dated information as a reference point; an alternative scenario changes one or more inputs so that the effect can be examined. Neither result guarantees future income, expenses, or available cash.",
      "The Consumer Financial Protection Bureau's cash-flow and life-event tools support organizing income, bills, and planned costs. Applying those ideas requires a defined time period and explicit values. A monthly budget and a bill calendar can show different constraints because timing matters even if the month-end totals match.",
      "A scenario should state what is observed, what is estimated, and what is deliberately varied. If the household has no evidence for a probability, do not call a case “likely” or assign a percentage. The model is useful when it clarifies consequences and review needs, not when it disguises uncertainty as precision.",
      "Keep a short assumption register beside the table. Include the period, currency, opening amount, the source date for each observed input, and the status of each forecast. A baseline can be anchored in recent records, but it is still a model: future income, prices, and bill timing may differ. If the assignment uses invented inputs, state that explicitly so no reader mistakes them for population data or a typical household. When the question is date-specific, include a calendar rather than relying only on a monthly total. The CFPB cash-flow and bill-calendar materials offer organization tools; the learner still has to verify that the chosen records match the claim being analyzed.",
      "An assumptions register also helps with version control. Preserve the date the scenario was prepared and identify which period it covers. A historical statement may be accurate for its issue date but unsuitable as evidence for a later period. If the source is missing, say “not verified” rather than filling the gap with a plausible-looking number. The distinction between a sourced observation and a classroom assumption is central to responsible interpretation.",
    ],
    definitions: [
      { term: "Baseline", explanation: "A dated reference case using specified income and expense inputs for a defined period." },
      { term: "Stress scenario", explanation: "A conditional case that tests a material adverse change without claiming it will occur." },
      { term: "Sensitivity", explanation: "How a result changes when one or more specified inputs vary." },
    ],
    exercise: "Label each input in a fictional budget as observed, estimated, or selected for a stress test. Record the period each value covers.",
    references: [references.cashFlow, references.lifeEvents],
  },
  {
    id: "",
    title: "Select material assumptions and change them transparently",
    editorialStatus: "research_completed",
    learningObjectives: [
      "Select a budget input that can materially change the result.",
      "Change one assumption at a time to identify its effect.",
      "Document the source and reason for each input change.",
    ],
    paragraphs: [
      "A useful sensitivity check starts with an input that matters to the decision: take-home income, a due date, a utility bill, a debt payment, or the cost and date of an irregular event. Avoid changing every number at once in the first comparison. Holding the other stated values constant makes the effect of one change easier to understand.",
      "Consider a fictional baseline monthly margin of $350 after the costs and planned contributions listed in its worksheet. If monthly income is $250 lower while other inputs stay fixed, the margin becomes $100. If listed essential costs instead rise by $180, it becomes $170. These outputs are conditional arithmetic, not predictions about a particular household.",
      "After the individual checks, a combined scenario can test two changes together. The same $250 income reduction and $180 cost increase produce a negative $80 margin from the $350 baseline. Record the changes separately before combining them so a reviewer can reproduce the result. The household should not infer that the scenario is complete if other costs or timing details were omitted.",
      "The materiality of an input depends on the decision being examined. A small change in a bill date can matter greatly if it occurs before income arrives, even if the monthly total barely changes. A larger month-end difference may matter less to a short-term timing question if it occurs after all due obligations. Choose inputs because they relate to the bounded question, not only because they create dramatic numbers. Record the direction and size of each change, keep units consistent, and verify that the result changes in the expected arithmetic direction. This check can catch sign errors before a scenario is interpreted as evidence.",
      "A clear sensitivity note can read: “The modeled margin falls from $350 to $100 when monthly income is assumed to be $250 lower; all listed costs and dates are held fixed.” This communicates both the condition and the limitation. It does not imply that the income change is expected, and it lets a reviewer reproduce the subtraction. Avoid vague statements such as “the budget is worse” without identifying the changed field and comparison point.",
    ],
    tables: [{
      title: "One-input and combined checks",
      headers: ["Case", "Change from baseline", "Modeled margin"],
      rows: [
        ["Baseline", "None", "$350"],
        ["Income sensitivity", "Income −$250", "$100"],
        ["Cost sensitivity", "Essential costs +$180", "$170"],
        ["Combined stress", "Income −$250 and costs +$180", "−$80"],
      ],
    }],
    exercise: "Recreate the four cases. For each changed input, state what evidence would be needed to treat it as observed rather than hypothetical.",
    references: [references.cashFlow, references.revisingGoals],
  },
  {
    id: "",
    title: "Keep one-time events and recurring changes distinct",
    editorialStatus: "research_completed",
    learningObjectives: [
      "Distinguish a one-time event from a recurring monthly change.",
      "Show how event timing affects a cash-flow calendar.",
      "Avoid multiplying a temporary change across periods without evidence.",
    ],
    paragraphs: [
      "A one-time cost and a permanent monthly increase have different effects. If a fictional repair costs $300 once, a one-month scenario can subtract $300 in the month it is due. It should not be treated as a $300 monthly cost for every future period unless evidence supports that assumption. Conversely, a recurring monthly increase may accumulate over time and should be represented across the stated horizon.",
      "The event's timing also matters. A $300 payment due before income arrives may create a short-term cash gap even if the same month has enough total income. A cash-flow calendar can make this visible by placing the event and dated income and bills in sequence. Do not equate an expected event with a paid bill or a confirmed quote with a final amount.",
      "For a known event, record the source, expected date, estimated range if available, and what would trigger a review. For an uncertain event, keep the chosen stress amount explicitly hypothetical. CFPB life-event and goal-revision materials are useful references for organizing planned events and reviewing assumptions; the tool itself does not verify a supplier's price or the household's ability to pay.",
      "Distinguish a known target from a monthly contribution rule. Dividing an annual estimate by twelve may be useful when the cost is stable and all twelve contribution dates remain, but the result changes if the target is revised or the planning window is shorter. If some money is already designated, subtract it once before calculating the remaining contribution. A planned contribution should not be presented as a posted transfer or an accessible balance. The learner should note whether the cost is due in one amount, can be paid in stages, or has an uncertain date. Those details affect timing and cannot be recovered from an annual average alone.",
    ],
    formulas: [{
      expression: "Event-period margin = baseline period margin − one-time event amount",
      explanation: "This simplified expression applies only to the period containing the event and assumes other inputs are unchanged.",
      variables: [
        { symbol: "baseline period margin", meaning: "The scenario remainder before the event." },
        { symbol: "one-time event amount", meaning: "A stated event cost assigned to this period." },
      ],
      workedCalculation: "If the baseline margin is $350 and a $300 event is due this period, the simplified event-period margin is $50.",
    }],
    exercise: "Compare a one-time $300 repair with a recurring $50 monthly cost across three months. Show the difference in each period and name the timing assumption.",
    references: [references.lifeEvents, references.cashFlow],
  },
  {
    id: "",
    title: "Interpret scenario ranges without inventing probabilities",
    editorialStatus: "research_completed",
    learningObjectives: [
      "Interpret modeled margins as conditional results.",
      "Avoid assigning unsupported probabilities to scenarios.",
      "Identify a response or review trigger for a negative result.",
    ],
    paragraphs: [
      "A scenario table can show a range of outcomes without claiming that every point is equally likely. The baseline, downside, and combined stress rows answer different conditional questions. A negative margin indicates that the listed inputs do not balance for that case; it does not prescribe one universal action or establish that a household will experience a deficit.",
      "Do not average a positive and negative scenario into a single “expected” result unless a defensible probability model and appropriate data exist. In ordinary household planning, it is often clearer to report the cases and assumptions separately. If a value is uncertain, use a range when the source provides one and label any selected endpoints as illustrative.",
      "A scenario is most actionable when paired with a trigger and an update step. For example, a confirmed lower paycheck could trigger recalculation of the next month's calendar. A quote that changes could trigger revisiting a one-time event amount. CFPB guidance describes educational tools for organizing cash flow and revisiting goals; it does not assign probabilities or guarantee which plan a household should choose.",
      "Report the baseline, downside, and stress cases as separate conditional rows. Do not assign equal credibility simply because the table contains three rows, and do not call their arithmetic average an expected value without a defensible probability model. If the source supports a range, show the range and its date; if the endpoints were selected for instruction, label them illustrative. The next step is usually to identify a real observation that would distinguish the cases, such as a confirmed bill or updated pay information. This keeps the scenario useful for preparing questions while avoiding unsupported statements about what is likely to happen.",
      "The modeled margins of $350, $100, $170, and negative $80 each correspond to a specific set of inputs. Presenting the figures with their scenario names prevents readers from comparing unlike cases or treating the negative value as a forecast. A sensitivity table is a map of conditional results, not a distribution of possible outcomes. Any probability claim would need data and a method beyond this exercise.",
    ],
    examples: [{
      title: "Illustrative scenario interpretation",
      illustrative: true,
      steps: [
        "Start with a fictional $350 monthly baseline margin.",
        "Test a $250 income reduction alone: the conditional margin is $100.",
        "Test a $180 cost increase alone: the conditional margin is $170.",
        "Combine both changes: $350 − $250 − $180 = −$80.",
        "Report the inputs and identify a verified event that would trigger an update.",
      ],
      conclusion: "The calculations compare conditional cases; they do not state which case will happen.",
    }],
    exercise: "Write one sentence for each of the four cases that states what the result supports and what it cannot establish.",
    references: [references.cashFlow, references.revisingGoals, references.toolkit],
  },
  {
    id: "",
    title: "Use a review protocol and state the model's limits",
    editorialStatus: "research_completed",
    learningObjectives: [
      "Define a repeatable scenario-review protocol.",
      "State important omissions and limitations alongside a result.",
      "Choose an observable review trigger tied to new evidence.",
    ],
    paragraphs: [
      "A review protocol can be concise: keep the original baseline, record the new evidence and date, change only the affected inputs, recalculate the selected cases, and document the next review trigger. Keeping the original values makes it possible to see what changed rather than quietly rewriting the historical assumption.",
      "Always state the model's boundary. A listed margin may omit variable expenses, household members' needs, delayed deposits, fees, or emergencies. A scenario cannot verify those facts, predict future prices, or determine whether a product or payment arrangement is suitable. A model's simplicity should be disclosed rather than hidden behind precise-looking totals.",
      "A strong reflection identifies one conclusion the arithmetic supports, one uncertainty that remains, and what evidence would resolve it. A new statement, dated income record, confirmed invoice, or revised due date can provide a concrete trigger. Until then, preserve the unresolved item as an assumption and do not present it as verified.",
      "A review protocol should also record the version date and the exact fields changed. Retaining the previous baseline allows a learner to explain whether a result changed because new evidence arrived or because a different hypothetical was tested. Check that the calendar and period summary use the same amounts and that one-time events are not repeated across months without justification. If the case contains an unresolved term or date, leave it visible. A transparent update process is more reliable than quietly overwriting inputs, and it helps another reviewer reproduce both the former and current calculations.",
      "The reviewer can test the protocol with a simple example: a new dated bill changes the cost input, so the learner updates that row, preserves the earlier version, and recalculates only scenarios that use the affected period. A change to a future due date may affect the running balance while leaving the total expense unchanged. The final note should identify this difference and avoid reporting a timing result as a change in total affordability. Where information is still pending, the scenario remains provisional.",
      "A dated review note might record: “On the review date, a current bill replaced the earlier estimate; the amount changed, while the income assumptions stayed fixed.” This phrasing tells a later reader exactly what changed and what did not. If the evidence is only a verbal estimate or an unanswered request, record it as pending rather than treating it as confirmation. The scenario's confidence should match the quality and recency of its inputs.",
    ],
    exercise: "Create a review protocol for one fictional scenario. Include its baseline source, one changed input, the calculation, one omitted factor, and an observable update trigger.",
    references: [references.revisingGoals, references.cashFlow, references.toolkit],
  },
];

const questions: Omit<LessonQuestion, "id">[] = [
  {
    type: "multiple-choice",
    prompt: "What does a stress scenario represent?",
    options: [
      "A guaranteed prediction",
      "A conditional test of a stated change",
      "A confirmed account statement",
      "A probability assigned without data",
    ],
    answer: "A conditional test of a stated change",
    explanation: "A stress scenario examines what a result would look like if stated conditions occurred.",
  },
  {
    type: "multiple-choice",
    prompt: "Why change one input at a time in an initial sensitivity check?",
    options: [
      "To hide other assumptions",
      "To make the effect of that input easier to identify",
      "To prove the input will change",
      "To guarantee a positive result",
    ],
    answer: "To make the effect of that input easier to identify",
    explanation: "Holding other assumptions fixed helps isolate the effect of the changed value.",
  },
  {
    type: "number",
    prompt: "A $350 baseline margin falls by $250 when income decreases. What is the modeled margin?",
    answer: 100,
    explanation: "$350 − $250 = $100.",
  },
  {
    type: "number",
    prompt: "A $350 baseline margin faces an $180 increase in costs. What remains?",
    answer: 170,
    explanation: "$350 − $180 = $170.",
  },
  {
    type: "number",
    prompt: "If both income decreases by $250 and costs increase by $180, what is the modeled margin?",
    answer: -80,
    explanation: "$350 − $250 − $180 = −$80.",
  },
  {
    type: "true-false",
    prompt: "A one-time $300 repair should automatically be modeled as a $300 monthly cost in every future month.",
    answer: false,
    explanation: "A one-time event belongs in its stated period unless evidence supports a recurring cost.",
  },
  {
    type: "multiple-choice",
    prompt: "What can a negative modeled margin establish?",
    options: [
      "That the household will definitely experience a deficit",
      "That the listed inputs do not balance in that conditional case",
      "Which bill must always be skipped",
      "That a provider will change an account term",
    ],
    answer: "That the listed inputs do not balance in that conditional case",
    explanation: "The result is limited to the assumptions and period represented in that scenario.",
  },
  {
    type: "multiple-choice",
    prompt: "When is it appropriate to average scenarios into one expected result?",
    options: [
      "Whenever there are two rows",
      "Only when a defensible probability model and suitable data support it",
      "Whenever a baseline is available",
      "Never, even with appropriate data",
    ],
    answer: "Only when a defensible probability model and suitable data support it",
    explanation: "Without justified probabilities, report conditional cases separately instead of inventing an average.",
  },
  {
    type: "multiple-choice",
    prompt: "Which is an observable review trigger?",
    options: [
      "A confirmed invoice or new dated income record",
      "A vague feeling about future prices",
      "An unverified estimate treated as certain",
      "A probability chosen without evidence",
    ],
    answer: "A confirmed invoice or new dated income record",
    explanation: "A review trigger should connect to new, observable evidence.",
  },
  {
    type: "short-answer",
    prompt: "What should accompany a modeled scenario result so another learner can interpret it correctly?",
    answer: "assumptions",
    explanation: "The result should be accompanied by its assumptions, period, sources, and limitations.",
  },
];

export const authoredHouseholdScenarioPrinciplesLesson = {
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
