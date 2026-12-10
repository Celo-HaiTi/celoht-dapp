import type { LessonPage, LessonQuestion } from "./lessons.ts";

const reference = {
  id: "cfpb-your-money-your-goals-toolkit",
  title: "Your Money, Your Goals toolkit",
  publisher: "Consumer Financial Protection Bureau",
  url: "https://www.consumerfinance.gov/consumer-tools/educator-tools/your-money-your-goals/toolkit/",
  accessedAt: "2026-12-10",
};

const lessonId = "household-budget-design-chapter-10-lesson-1";

const pages: LessonPage[] = [
  {
    id: "",
    title: "Start with the question, not the worksheet",
    editorialStatus: "research_completed",
    learningObjectives: [
      "Match a household budgeting question to a suitable tool.",
      "Distinguish a plan from records of completed transactions and payment dates.",
      "Describe what a worksheet can and cannot establish.",
    ],
    paragraphs: [
      "A financial tool is useful when it answers a clearly stated question. A budget organizes planned income and uses for a defined period. A spending tracker records transactions that occurred. A bill calendar organizes due dates, while a cash-flow budget considers when money is expected and when costs are due. These records may support one another, but they are not interchangeable.",
      "Other questions may call for a different worksheet. A goal-planning tool can organize a target and a review date; a debt log can record account details and due dates. The Consumer Financial Protection Bureau's Your Money, Your Goals toolkit offers tools and handouts for several situations and recommends selecting tools in light of the person's situation and time available.",
      "A completed worksheet is an organized representation of the inputs entered. It does not independently confirm that income will arrive, a bill was paid, a transaction posted, or a debt amount is accurate. Name the question, the period, and the evidence needed before choosing a form.",
    ],
    definitions: [
      { term: "Budget", explanation: "A plan that assigns expected income to planned uses for a stated period." },
      { term: "Spending tracker", explanation: "A record of transactions, including dates, amounts, categories, and source evidence." },
      { term: "Bill calendar", explanation: "A dated view of bills and expected payment timing; it does not prove payment." },
    ],
    exercise: "For each question, name a suitable tool: What was actually spent? What is due before the next income date? What uses are planned for next month?",
    references: [reference],
  },
  {
    id: "",
    title: "Choose a tool that fits the period and evidence",
    editorialStatus: "research_completed",
    learningObjectives: [
      "Identify the period and information a tool requires.",
      "Separate documented values from estimates and unknowns.",
      "Avoid combining unlike periods or financial measures.",
    ],
    paragraphs: [
      "A worksheet should state its time period and unit. A monthly plan cannot be compared directly with a weekly transaction log unless the values are converted consistently. A gross-income figure should not be silently mixed with take-home income, and a one-time cost should not be labeled as a monthly recurring bill without explaining the treatment.",
      "Mark each input as documented, estimated, pending, or unknown. A recent pay record, bill, account record, or receipt may support a value for its stated date; an estimate may still be useful for planning but must remain visibly an estimate. Record the source and date so a later reviewer can tell what should be refreshed.",
      "Use only information relevant to the question. A classroom worksheet can use fictional amounts or summaries. It should not request passwords, full account numbers, or unrelated personal transactions. More data is not automatically better data.",
    ],
    tables: [{
      title: "Tool selection by question",
      headers: ["Question", "Possible tool", "Important limit"],
      rows: [
        ["What did we plan to use this month's income for?", "Budget worksheet", "A plan is not a transaction record"],
        ["What posted during this period?", "Spending tracker", "Entries need sources and status checks"],
        ["Which bills fall before the next income date?", "Bill calendar or cash-flow budget", "Scheduled dates do not prove settlement"],
        ["What is the balance and due date on each debt?", "Debt log", "A log does not validate the creditor's claim"],
      ],
    }],
    exercise: "Choose one question from the table and list two inputs and one limitation that should appear alongside the chosen tool.",
    references: [reference],
  },
  {
    id: "",
    title: "Worked example: select tools for a mixed review",
    editorialStatus: "research_completed",
    learningObjectives: [
      "Select complementary tools for distinct household questions.",
      "Explain why one worksheet cannot verify every input.",
      "Record an evidence check before interpreting a total.",
    ],
    paragraphs: [
      "Consider a fictional household that wants to plan next month's uses, find which bills fall before its second payday, and check whether recent grocery spending exceeded its plan. These are three different questions: the first is about allocation, the second about timing, and the third about actual transactions compared with a plan.",
      "A budget worksheet can list planned monthly amounts. A bill calendar or cash-flow budget can place expected income and due dates in sequence. A spending tracker can record posted grocery transactions for a defined period. The household should not treat a budget line as proof of a payment or a calendar entry as proof that a bill settled.",
      "Before drawing a conclusion, check that the tracker and plan cover comparable dates, that pending transactions are marked, and that the bill dates come from current information. If a date or amount is unknown, record the gap and follow-up date rather than filling it with a confident guess.",
    ],
    examples: [{
      title: "Match each question to a worksheet",
      illustrative: true,
      steps: [
        "Write the allocation question: use a budget worksheet for the planned month.",
        "Write the timing question: place expected income and bill due dates on a calendar.",
        "Write the actual-spending question: use a tracker with posted amounts and sources.",
        "Compare tracker and plan only after checking their periods and categories.",
        "Keep pending or unverified items separate from confirmed values.",
      ],
      conclusion: "Several tools can complement one another, but each answer remains limited to its inputs and purpose.",
    }],
    exercise: "Repeat the selection for a fictional household planning a savings goal while checking whether a debt payment posted. Name a separate tool and evidence source for each question.",
    references: [reference],
  },
  {
    id: "",
    title: "Practical exercise: build a tool-selection note",
    editorialStatus: "research_completed",
    learningObjectives: [
      "Write a concise specification before filling a worksheet.",
      "Choose appropriate sources while minimizing personal information.",
      "Identify a review trigger for stale or unresolved inputs.",
    ],
    paragraphs: [
      "Before opening a tool, write a one-sentence purpose such as 'compare this month's planned and posted grocery spending' or 'identify bills due before the next expected income.' Then name the period, units, intended user, and the decision the worksheet may inform.",
      "List the minimum inputs required and their sources. Label estimates, pending entries, and missing evidence instead of presenting all values as equally certain. If a form's categories do not fit the household's question, document the adaptation rather than silently changing the meaning of a field.",
      "Set a review trigger: the next statement, a changed due date, the end of the defined period, or another observable event. A review trigger helps keep the record current without implying that one worksheet can prevent every shortfall or resolve every financial question.",
    ],
    tables: [{
      title: "Tool-selection note",
      headers: ["Field", "What to record"],
      rows: [
        ["Question and purpose", "What will this tool help organize?"],
        ["Period and units", "Which dates and currency or unit apply?"],
        ["Inputs and sources", "Which values are documented, estimated, pending, or unknown?"],
        ["Limit and review trigger", "What cannot this tool establish, and when will it be checked?"],
      ],
    }],
    examples: [{
      title: "Illustrative selection note",
      illustrative: true,
      steps: [
        "Purpose: compare fictional grocery spending with the plan for one calendar month.",
        "Tool: spending tracker plus the matching budget category.",
        "Inputs: posted transaction amount, date, category, and receipt or account-record source.",
        "Limit: pending authorizations and missing records are not final actual spending.",
        "Review trigger: reconcile after the period ends and current account records are available.",
      ],
      conclusion: "The note makes the scope, evidence, and limitation visible before a total is interpreted.",
    }],
    exercise: "Complete a tool-selection note for a fictional question of your choice. Use no real account identifiers or credentials.",
    references: [reference],
  },
  {
    id: "",
    title: "Review the tool and communicate its limits",
    editorialStatus: "research_completed",
    learningObjectives: [
      "Check whether a worksheet answers its stated question.",
      "Explain why a calculated total needs context and source review.",
      "Communicate unresolved items without disguising them as facts.",
    ],
    paragraphs: [
      "At review time, check the worksheet against its purpose: does it contain the fields needed for that question, cover the stated period, and distinguish plan from actual activity? A tidy layout does not make an incomplete record complete.",
      "Check for duplicate entries, transfers counted as new income or spending, mismatched dates, and estimates presented as confirmed amounts. Preserve unresolved items as unresolved. If a total changes after correction, note which source or assumption changed and when.",
      "The CFPB toolkit is an educational collection of tools, not individualized financial, legal, tax, or accounting advice. A worksheet can help structure a conversation or review; it cannot choose household priorities for participants or certify that every input is correct. Explain what the record shows and what still needs verification.",
    ],
    exercise: "Write a three-sentence review note that states a worksheet's question, one verified finding, and one unresolved limitation.",
    references: [reference],
  },
];

const questions: Omit<LessonQuestion, "id">[] = [
  {
    type: "multiple-choice",
    prompt: "Which tool best records transactions that actually occurred?",
    options: ["A spending tracker", "A future budget plan", "A goal statement", "A bill due-date calendar"],
    answer: "A spending tracker",
    explanation: "A tracker records actual activity; a budget is a plan and a calendar organizes dates.",
  },
  {
    type: "multiple-choice",
    prompt: "Which tool is most directly suited to locating bill due dates?",
    options: ["A bill calendar", "A spending category list", "A savings goal statement", "A transaction receipt"],
    answer: "A bill calendar",
    explanation: "A bill calendar organizes dates, but it does not prove a bill was paid.",
  },
  {
    type: "true-false",
    prompt: "A completed worksheet independently verifies that every amount entered is accurate.",
    answer: false,
    explanation: "A worksheet organizes inputs; the entries still need appropriate source and status checks.",
  },
  {
    type: "multiple-choice",
    prompt: "What should be done when an input is estimated rather than confirmed?",
    options: ["Label it as an estimate", "Treat it as posted", "Remove its source date", "Present it as guaranteed"],
    answer: "Label it as an estimate",
    explanation: "Visible status labels prevent estimates from being mistaken for confirmed amounts.",
  },
  {
    type: "multiple-choice",
    prompt: "A household wants to compare next month's planned uses with posted purchases. What is a suitable approach?",
    options: [
      "Use a budget and a tracker for the same defined period",
      "Use a calendar entry as proof every purchase posted",
      "Add gross income to net income",
      "Use one total without checking dates",
    ],
    answer: "Use a budget and a tracker for the same defined period",
    explanation: "The plan and transaction record serve different purposes and should use comparable periods.",
  },
  {
    type: "multiple-choice",
    prompt: "Why should a tool's period and units be stated?",
    options: [
      "So values can be compared consistently",
      "So estimates become confirmed",
      "So every category is universal",
      "So sources are no longer needed",
    ],
    answer: "So values can be compared consistently",
    explanation: "Values from different periods or units cannot be compared reliably without a stated basis.",
  },
  {
    type: "true-false",
    prompt: "A bill listed on a calendar is proof that the payment settled.",
    answer: false,
    explanation: "A calendar records expected or due dates; payment status needs separate evidence.",
  },
  {
    type: "multiple-choice",
    prompt: "What is a privacy-conscious classroom input?",
    options: [
      "Fictional amounts and relevant summaries",
      "A bank password",
      "A full account number",
      "Unrelated purchases from a real statement",
    ],
    answer: "Fictional amounts and relevant summaries",
    explanation: "Fictional or summarized information can support learning without unnecessary sensitive disclosure.",
  },
  {
    type: "short-answer",
    prompt: "What should a learner record so a reviewer can check where an amount came from?",
    answer: "source",
    explanation: "A source and date help a reviewer assess the input and whether it needs updating.",
  },
  {
    type: "multiple-choice",
    prompt: "What does a tool-selection note help make visible?",
    options: [
      "Purpose, period, inputs, limitations, and review trigger",
      "A guaranteed financial outcome",
      "A universal household spending rule",
      "Proof that a debt is valid",
    ],
    answer: "Purpose, period, inputs, limitations, and review trigger",
    explanation: "Those fields clarify what the worksheet can support and what remains uncertain.",
  },
];

export const authoredHouseholdToolsFoundationsLesson = {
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
