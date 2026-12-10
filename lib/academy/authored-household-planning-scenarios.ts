import type { LessonPage, LessonQuestion } from "./lessons.ts";

const references = {
  cashFlow: {
    id: "cfpb-cash-flow-budget-tool",
    title: "Creating a cash flow budget",
    publisher: "Consumer Financial Protection Bureau",
    url: "https://files.consumerfinance.gov/f/documents/cfpb_your-money-your-goals_cash_flow_budget_tool_2018-11_ADA.pdf",
    accessedAt: "2026-12-10",
  },
  toolkit: {
    id: "cfpb-your-money-your-goals-toolkit",
    title: "Your Money, Your Goals toolkit",
    publisher: "Consumer Financial Protection Bureau",
    url: "https://www.consumerfinance.gov/consumer-tools/educator-tools/your-money-your-goals/toolkit/",
    accessedAt: "2026-12-10",
  },
  revisingGoals: {
    id: "cfpb-revising-goals-handout",
    title: "Revising goals",
    publisher: "Consumer Financial Protection Bureau",
    url: "https://files.consumerfinance.gov/f/documents/cfpb_your-money-your-goals_revising_goals_handout_2018-11.pdf",
    accessedAt: "2026-12-10",
  },
};

const lessonId = "household-budget-design-chapter-7-lesson-1";

const pages: LessonPage[] = [
  {
    id: "",
    title: "Define a baseline scenario without calling it a forecast",
    editorialStatus: "research_completed",
    learningObjectives: [
      "Define a budget scenario from dated income and expense inputs.",
      "Distinguish a planning baseline from a prediction or guarantee.",
      "Identify missing information before interpreting a remainder.",
    ],
    paragraphs: [
      "A budget scenario is a structured set of assumptions used to see how income and expenses might fit together over a stated period. A baseline can begin with recent, dated records for take-home income, recurring bills, debt payments, and known irregular costs. It is not automatically a prediction: the figures may change, and an estimate should remain labeled as an estimate until it is verified.",
      "The Consumer Financial Protection Bureau's cash-flow budget tool supports tracking the timing of money coming in and going out. A scenario should therefore include dates as well as monthly totals. If a paycheck arrives after rent or a loan payment is due, a positive month-end remainder does not prove that the household has enough cash on the earlier date.",
      "For this lesson's fictional case, monthly take-home income is $2,400, listed essential recurring expenses total $1,650, required debt payments total $300, and a planned contribution for known irregular costs is $200. These are supplied assumptions, not facts about a real household. The listed-item remainder is $250. Before treating it as available, a learner must check whether other costs, shared obligations, or timing gaps have been left out.",
    ],
    formulas: [{
      expression: "Listed-item remainder = take-home income − listed expenses − required debt payments − planned irregular-cost contribution",
      explanation: "The result covers only the items and period included in the scenario.",
      variables: [
        { symbol: "take-home income", meaning: "Income after deductions, stated for the scenario period." },
        { symbol: "listed expenses", meaning: "The costs recorded in the baseline, not necessarily every household cost." },
        { symbol: "planned contribution", meaning: "An assumed amount set aside for a named irregular cost." },
      ],
      workedCalculation: "$2,400 − $1,650 − $300 − $200 = $250 listed-item remainder.",
    }],
    exercise: "Write down the four inputs in the fictional baseline, calculate the remainder, and list two costs or timing facts that the inputs do not establish.",
    references: [references.cashFlow, references.toolkit],
  },
  {
    id: "",
    title: "Build a range by changing one assumption at a time",
    editorialStatus: "research_completed",
    learningObjectives: [
      "Build a downside scenario using a clearly stated income change.",
      "Calculate how an expense change alters the listed-item remainder.",
      "Avoid combining unrelated changes without documenting their assumptions.",
    ],
    paragraphs: [
      "A scenario range is useful when an input can vary. Start with the baseline and change one stated assumption at a time so another learner can see why the result changed. In the fictional case, if take-home income is $200 lower and the listed costs remain unchanged, the remainder decreases from $250 to $50. This is arithmetic under a supplied assumption, not a forecast that income will fall.",
      "Now test a separate cost case: income returns to $2,400, but essential expenses are $150 higher. The listed-item remainder becomes $100. If both changes occur together, the remainder is negative $100: the baseline $250 less $200 income and less $150 costs. Label the combined case as a stress scenario rather than implying it is the most likely outcome.",
      "A range should identify which values came from records, which are estimates, and which are deliberately selected stress inputs. The CFPB's educational materials provide cash-flow and goal-revision worksheets, but they do not supply a universal probability for a household's income or costs. Avoid assigning a precise likelihood unless the evidence and method support it.",
    ],
    tables: [{
      title: "Fictional scenario comparison",
      headers: ["Scenario", "Changed input", "Listed-item remainder"],
      rows: [
        ["Baseline", "None", "$250"],
        ["Income downside", "Take-home income −$200", "$50"],
        ["Cost increase", "Essential expenses +$150", "$100"],
        ["Combined stress", "Income −$200 and expenses +$150", "−$100"],
      ],
    }],
    exercise: "Recalculate all four rows. For each non-baseline row, name the changed assumption and state whether it is observed, estimated, or a stress input.",
    references: [references.cashFlow, references.revisingGoals],
  },
  {
    id: "",
    title: "Include irregular expenses and their due dates",
    editorialStatus: "research_completed",
    learningObjectives: [
      "Convert a known irregular cost into a simple planning contribution.",
      "Keep a target, current savings, and future contributions separate.",
      "Use due dates to test whether a monthly contribution schedule fits.",
    ],
    paragraphs: [
      "Some expenses occur once or a few times a year rather than every month. A household may use a named purpose and a calendar to plan for a known cost. In a fictional example, a school expense is estimated at $600 and expected in twelve months. Dividing $600 by twelve gives an equal monthly planning contribution of $50, assuming no amount is already designated and the due date and estimate do not change.",
      "A contribution schedule is not the same as money already saved. Record the current amount designated to the purpose, the remaining target, the number of contribution dates, and the next review date. If $120 is already designated, the remaining $480 divided by twelve is $40 per month under an equal contribution assumption. Do not count the $120 again as new monthly income or as an additional contribution.",
      "Check the calendar against the household's income dates and other bills. If income is irregular, equal monthly contributions may not match the actual pattern; a plan can be reviewed using observed deposits and due dates. The CFPB's cash-flow tool and goal-revision handout are references for organizing these dates and revisiting assumptions, not guarantees that a specific target is affordable.",
    ],
    exercise: "A fictional household has a $900 annual repair estimate due in nine months and $180 already designated. Calculate an equal monthly contribution and list two assumptions to verify.",
    references: [references.cashFlow, references.revisingGoals],
  },
  {
    id: "",
    title: "Choose review triggers and record a response",
    editorialStatus: "research_completed",
    learningObjectives: [
      "Choose observable triggers that prompt a budget-scenario review.",
      "Document the source and date of an input change.",
      "Distinguish a revised scenario from a completed financial action.",
    ],
    paragraphs: [
      "A scenario becomes more useful when it includes a review trigger. Examples include a new pay statement, a changed utility bill, a confirmed school cost, a debt-payment notice, or a missed income date. A trigger should be observable and dated, not a vague instruction to review the plan whenever something feels different.",
      "When a trigger occurs, record the old assumption, the new evidence, the date checked, and the recalculated result. If the evidence is incomplete, keep both the old recorded value and the pending estimate visible. Do not replace a confirmed amount with an unverified claim or imply that a request to change a payment has already been accepted.",
      "A revised worksheet is a planning record, not a transaction or approval. It cannot itself change a bill, debt term, benefit, or service agreement. The CFPB's goal-revision handout is an educational support for reconsidering goals as circumstances change. A real decision may also require current provider terms or qualified local guidance.",
    ],
    tables: [{
      title: "Review-trigger log",
      headers: ["Trigger", "Evidence and date", "Planning response"],
      rows: [
        ["Income changes", "New pay record and date received", "Recalculate the period using verified take-home amount"],
        ["Irregular cost changes", "Current estimate or invoice date", "Revise target and remaining contribution dates"],
        ["Debt payment changes", "Current statement or written confirmation", "Update only confirmed terms and due dates"],
        ["Unknown contact", "Message date and independent source check", "Keep claim separate until verified"],
      ],
    }],
    examples: [{
      title: "Calculate an irregular-cost contribution",
      illustrative: true,
      steps: [
        "Use a fictional $600 school expense due in twelve months.",
        "Subtract the $120 already designated: $600 − $120 = $480 remaining.",
        "Divide the remaining target by twelve dates: $480 ÷ 12 = $40 per month.",
        "Record the due date and review the estimate before committing to the schedule.",
        "Keep current designated funds separate from future contributions.",
      ],
      conclusion: "The $40 result is a planning amount under the stated assumptions, not proof of affordability.",
    }],
    exercise: "Create a trigger log for the fictional scenario. Include one income trigger, one irregular-cost trigger, and one item that remains unverified.",
    references: [references.revisingGoals, references.toolkit],
  },
  {
    id: "",
    title: "Synthesize a scenario note and reflect on its limits",
    editorialStatus: "research_completed",
    learningObjectives: [
      "Present a reproducible baseline and at least one stress scenario.",
      "State what the scenario does not establish about household affordability.",
      "Identify a review date or event that would justify updating the plan.",
    ],
    paragraphs: [
      "A clear scenario note states the period, sources, baseline values, changed assumptions, and arithmetic. It separates income and costs supported by records from estimates and stress inputs. It also names omitted categories and timing facts so that the remainder is not mistaken for guaranteed free cash.",
      "A negative scenario remainder signals that the listed assumptions do not balance; it does not dictate one universal action. A positive remainder also does not prove affordability if the scenario omitted food, health costs, shared obligations, or a bill due before income arrives. A household should review its complete and current circumstances before using a worksheet for decisions.",
      "Finish by writing one conclusion the arithmetic supports, one conclusion it cannot support, and a dated review trigger. For example, the baseline calculation supports a $250 remainder among the listed items; it cannot establish that the household will have $250 available after every cost. A new pay record or a verified cost estimate may justify recalculation. The method is transparent only when the assumptions and limits travel with the result.",
    ],
    exercise: "Submit a one-page scenario note with a baseline, two changes, an irregular expense, a review trigger, and a statement about one important limitation.",
    references: [references.cashFlow, references.revisingGoals, references.toolkit],
  },
];

const questions: Omit<LessonQuestion, "id">[] = [
  {
    type: "multiple-choice",
    prompt: "What is a budget scenario?",
    options: [
      "A guaranteed prediction of future income",
      "A set of stated assumptions used to examine a defined period",
      "A bank statement",
      "An approval to change a bill",
    ],
    answer: "A set of stated assumptions used to examine a defined period",
    explanation: "A scenario is conditional planning, not a promise or a completed financial action.",
  },
  {
    type: "number",
    prompt: "In the baseline, what is the listed-item remainder after $2,400 income, $1,650 expenses, $300 debt payments, and $200 irregular-cost contribution?",
    answer: 250,
    explanation: "$2,400 − $1,650 − $300 − $200 = $250.",
  },
  {
    type: "number",
    prompt: "If income is $200 lower and other baseline inputs stay the same, what is the new remainder?",
    answer: 50,
    explanation: "The $250 baseline remainder decreases by $200 to $50.",
  },
  {
    type: "number",
    prompt: "If essential expenses rise by $150 and other baseline inputs stay the same, what is the new remainder?",
    answer: 100,
    explanation: "$250 − $150 = $100.",
  },
  {
    type: "number",
    prompt: "If both income falls by $200 and expenses rise by $150, what is the scenario remainder?",
    answer: -100,
    explanation: "$250 − $200 − $150 = −$100.",
  },
  {
    type: "number",
    prompt: "A $600 cost is due in twelve months, with $120 already designated. What is the equal monthly contribution for the remaining amount?",
    answer: 40,
    explanation: "($600 − $120) ÷ 12 = $40 per month under the stated assumptions.",
  },
  {
    type: "true-false",
    prompt: "A positive listed-item remainder proves that no household costs were omitted.",
    answer: false,
    explanation: "A remainder only reflects the categories and timing included in the scenario.",
  },
  {
    type: "multiple-choice",
    prompt: "Which is an observable review trigger?",
    options: [
      "A new pay record or confirmed bill amount",
      "A vague feeling that numbers might change",
      "An unverified message treated as fact",
      "A guessed future income amount",
    ],
    answer: "A new pay record or confirmed bill amount",
    explanation: "A review trigger should be observable and supported by dated evidence.",
  },
  {
    type: "multiple-choice",
    prompt: "How should an unverified estimate be handled in a revised scenario?",
    options: [
      "Replace every confirmed value with it",
      "Keep it labeled as pending and preserve the source and date",
      "Treat it as a guaranteed bill",
      "Delete the prior confirmed value",
    ],
    answer: "Keep it labeled as pending and preserve the source and date",
    explanation: "Keeping pending estimates visible prevents them from being mistaken for verified facts.",
  },
  {
    type: "short-answer",
    prompt: "What date detail should accompany an observed income or expense value?",
    answer: "date checked",
    explanation: "The date checked helps a later reviewer understand when the value was observed.",
  },
];

export const authoredHouseholdPlanningScenariosLesson = {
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
