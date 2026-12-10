import type { LessonPage, LessonQuestion } from "./lessons.ts";

const references = {
  moneyPicture: {
    id: "cfpb-my-money-picture-tool",
    title: "My money picture",
    publisher: "Consumer Financial Protection Bureau",
    url: "https://files.consumerfinance.gov/f/documents/cfpb_your-money-your-goals_money-picture_tool_2018-11.pdf",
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

const lessonId = "household-budget-design-chapter-9-lesson-1";

const pages: LessonPage[] = [
  {
    id: "",
    title: "Define fairness as a transparent process",
    editorialStatus: "research_completed",
    learningObjectives: [
      "Distinguish equal contributions from a broader fairness assessment.",
      "Identify why households may use different contribution arrangements.",
      "State that a numerical example does not determine what is fair for a real household.",
    ],
    paragraphs: [
      "Households differ in income, responsibilities, needs, access to money, and preferences. An equal-dollar split, a contribution based on income share, and other arrangements can produce different effects. No single arithmetic rule establishes fairness for every household.",
      "A transparent process identifies which costs are shared, whose resources and responsibilities are considered, how decisions are made, and when an agreement will be reviewed. It also distinguishes a voluntary agreement from an assumption made on another person's behalf. A calculation can help people discuss consequences; it cannot replace consent or context.",
      "The Consumer Financial Protection Bureau's Your Money, Your Goals resources include “My money picture,” a tool for organizing information about a person's financial life. This lesson uses such reflection as an educational starting point, not as a required disclosure exercise or a prescription to combine finances.",
    ],
    definitions: [
      { term: "Equal contribution", explanation: "A shared cost is divided into identical dollar amounts, regardless of differences in income or circumstances." },
      { term: "Proportional contribution", explanation: "A shared cost is allocated according to an explicitly chosen proportion, such as relative take-home income." },
      { term: "Financial autonomy", explanation: "A person's ability to make informed choices about their own money and information, subject to applicable agreements and law." },
    ],
    exercise: "List three questions a household could discuss before selecting a way to share a fictional cost. Do not assume there is one correct split.",
    references: [references.moneyPicture, references.toolkit],
  },
  {
    id: "",
    title: "Make the agreement understandable and voluntary",
    editorialStatus: "research_completed",
    learningObjectives: [
      "Identify what a shared-cost agreement should define.",
      "Distinguish informed agreement from pressure or an unspoken assumption.",
      "Recognize that arrangements can be reviewed as circumstances change.",
    ],
    paragraphs: [
      "Before calculating shares, define which expenses are included, the period covered, how variable or one-time costs are handled, and whether contributions refer to gross income, take-home income, or another stated basis. If the underlying categories are unclear, a precise-looking percentage can conceal disagreement about what is being shared.",
      "A useful agreement is understandable to each participant and can be questioned or revisited without treating questions as disloyalty. People may choose separate accounts, shared accounts, or a mixture; the exercise does not require account access, pooled funds, or disclosure of private credentials.",
      "Income, caregiving, health, work hours, and household membership can change. A review date or observable trigger helps participants reconsider a voluntary arrangement. A past agreement should not be presented as permanent consent to new terms, additional access, or a different division of costs.",
    ],
    tables: [{
      title: "Questions for a voluntary shared-cost agreement",
      headers: ["Topic", "Question to clarify"],
      rows: [
        ["Scope", "Which costs and time period are included?"],
        ["Basis", "Which income or resource measure informs the calculation?"],
        ["Decision process", "How can each person ask questions or propose changes?"],
        ["Review", "When or after what change will the arrangement be revisited?"],
      ],
    }],
    exercise: "Draft four neutral questions for a fictional household to discuss before recording a shared-cost arrangement.",
    references: [references.moneyPicture, references.toolkit],
  },
  {
    id: "",
    title: "Consider resources and responsibilities without hiding them",
    editorialStatus: "research_completed",
    learningObjectives: [
      "Identify relevant context beyond equal dollar amounts.",
      "Separate a numerical model from a value judgment.",
      "Avoid treating unpaid work or personal circumstances as automatically measurable.",
    ],
    paragraphs: [
      "A discussion about shared costs may consider take-home income, agreed household obligations, time spent on caregiving or household work, and each person's needs and priorities. The participants decide what information is relevant and appropriate to share; an outside worksheet cannot determine the weight of each factor.",
      "Some factors can be counted in dollars while others cannot be reduced to a reliable amount. A household may choose to record a non-financial responsibility in words rather than assign it an invented monetary value. If participants use a numerical approach, label its inputs and limitations so the output is not mistaken for an objective fairness score.",
      "People also have different preferences about financial independence and shared accounts. An arrangement can be transparent without giving every person unrestricted access to every account or requiring them to expose unrelated personal transactions. Discuss the scope of access separately from the question of how agreed costs are allocated.",
    ],
    exercise: "For a fictional household, identify two financial inputs and one non-financial consideration that participants might choose to discuss. State why none alone determines a fair outcome.",
    references: [references.moneyPicture, references.toolkit],
  },
  {
    id: "",
    title: "Worked example: compare two contribution models",
    editorialStatus: "research_completed",
    learningObjectives: [
      "Calculate equal and income-proportional contributions for a fictional case.",
      "Compare each person's remaining income under the stated assumptions.",
      "Explain why the arithmetic does not select an arrangement.",
    ],
    paragraphs: [
      "Consider a fictional household with two adults whose monthly take-home incomes are $2,400 and $1,600. Their stated shared-cost pool is $2,000. Total take-home income is $4,000, so the first person's share of income is 60% and the second person's share is 40%.",
      "An equal-dollar split would assign $1,000 to each person. A proportional illustration using the stated income shares would assign $1,200 and $800. These are alternative calculations, not recommendations. They do not account for personal obligations, unpaid responsibilities, preferences, legal arrangements, or whether the participants agree that these costs belong in the shared pool.",
      "The comparison can support a conversation by making each model's arithmetic visible. It cannot establish that either arrangement is fair or that the remaining amounts are available for discretionary spending. Participants would need to define relevant circumstances, agree voluntarily, and decide whether and when to review the arrangement.",
    ],
    examples: [{
      title: "Compare equal and proportional splits",
      illustrative: true,
      steps: [
        "Add take-home incomes: $2,400 + $1,600 = $4,000.",
        "Calculate the income shares: $2,400 ÷ $4,000 = 60%; $1,600 ÷ $4,000 = 40%.",
        "Equal model: split $2,000 into $1,000 per person.",
        "Proportional illustration: 60% × $2,000 = $1,200; 40% × $2,000 = $800.",
        "Name what the model leaves out and ask whether participants voluntarily choose either approach.",
      ],
      conclusion: "The two models show different dollar effects but do not determine an ethically or personally correct arrangement.",
    }],
    exercise: "Recalculate both splits and write one question participants would need to resolve before choosing an arrangement.",
    references: [references.moneyPicture, references.toolkit],
  },
  {
    id: "",
    title: "Protect privacy and respond to unequal power",
    editorialStatus: "research_completed",
    learningObjectives: [
      "Identify privacy-preserving ways to discuss household finances.",
      "Recognize that pressure to share credentials or control another person's money is not a budgeting calculation.",
      "Choose a safe, context-appropriate next step when a discussion does not feel voluntary.",
    ],
    paragraphs: [
      "For an educational discussion, use fictional amounts or summaries rather than asking anyone to disclose account numbers, passwords, full statements, or unrelated purchases. A person can explain the assumptions used in a calculation without granting access to a private account.",
      "A shared budget should not be used to justify threats, forced access, or unilateral control over another person's money. If someone does not feel safe declining a request or discussing an arrangement, a classroom exercise is not the place to demand disclosure. Consider seeking confidential help from a qualified local support organization or professional if appropriate.",
      "Ethical reflection distinguishes arithmetic from authority: who provided the information, whether sharing was voluntary, who can change the arrangement, and what boundaries protect each participant. Laws and financial arrangements vary by jurisdiction and circumstance; this educational lesson is not legal advice and cannot determine anyone's rights.",
    ],
    exercise: "Write a privacy-safe response to a fictional request for a partner's banking password and name a voluntary, lower-disclosure alternative for discussing shared costs.",
    references: [references.moneyPicture, references.toolkit],
  },
];

const questions: Omit<LessonQuestion, "id">[] = [
  {
    type: "multiple-choice",
    prompt: "What does a proportional contribution model calculate?",
    options: [
      "A cost split using an explicitly chosen proportion",
      "The only fair arrangement for every household",
      "A person's legal ownership of every household asset",
      "The exact value of unpaid work",
    ],
    answer: "A cost split using an explicitly chosen proportion",
    explanation: "A proportional model applies a stated ratio; it does not determine fairness or legal rights.",
  },
  {
    type: "true-false",
    prompt: "Equal dollar contributions are automatically fair for every household.",
    answer: false,
    explanation: "Households differ in income, responsibilities, needs, preferences, and agreements.",
  },
  {
    type: "number",
    prompt: "Two take-home incomes are $2,400 and $1,600. What is their combined monthly income?",
    answer: 4000,
    explanation: "$2,400 + $1,600 = $4,000.",
  },
  {
    type: "number",
    prompt: "What is the first person's proportional share of a $2,000 pool if their income is 60% of the total?",
    answer: 1200,
    explanation: "60% × $2,000 = $1,200.",
  },
  {
    type: "number",
    prompt: "In the same example, what is the second person's 40% share of the $2,000 pool?",
    answer: 800,
    explanation: "40% × $2,000 = $800.",
  },
  {
    type: "number",
    prompt: "What would each person contribute in an equal split of a $2,000 pool?",
    answer: 1000,
    explanation: "$2,000 ÷ 2 = $1,000 each.",
  },
  {
    type: "multiple-choice",
    prompt: "What does comparing equal and proportional models establish?",
    options: [
      "The arithmetic under each stated assumption",
      "Which arrangement every household must choose",
      "That remaining income is discretionary",
      "That both participants consented",
    ],
    answer: "The arithmetic under each stated assumption",
    explanation: "A model shows calculated effects but does not choose an arrangement or demonstrate consent.",
  },
  {
    type: "multiple-choice",
    prompt: "Which is a privacy-preserving way to discuss a shared-cost model?",
    options: [
      "Use fictional amounts or relevant summaries",
      "Require both people to disclose account passwords",
      "Share full statements in a class group",
      "Include unrelated personal transactions",
    ],
    answer: "Use fictional amounts or relevant summaries",
    explanation: "A learning discussion should disclose only information needed for the calculation.",
  },
  {
    type: "true-false",
    prompt: "An agreement to share one expense automatically authorizes access to every account.",
    answer: false,
    explanation: "Consent to discuss a cost is distinct from account access or sharing credentials.",
  },
  {
    type: "short-answer",
    prompt: "What should be present before treating a shared-cost arrangement as mutually chosen?",
    answer: "consent",
    explanation: "Each participant's voluntary, informed agreement matters; a calculation alone does not establish it.",
  },
];

export const authoredHouseholdFairnessFoundationsLesson = {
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
