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

const lessonId = "household-budget-design-chapter-9-lesson-3";

const pages: LessonPage[] = [
  {
    id: "",
    title: "Define the fictional household case",
    editorialStatus: "research_completed",
    learningObjectives: [
      "State the income measure, period, and costs included in a comparison.",
      "Separate a recurring shared-cost pool from an excluded one-time estimate.",
      "Identify context the arithmetic does not assign a value to.",
    ],
    paragraphs: [
      "This worked application uses a fictional household with two adults and monthly take-home incomes of $3,000 and $2,000. For the exercise, both participants have agreed to examine a recurring shared-cost pool of $1,800 for one month. These invented values are not a recommendation or a description of a real household.",
      "One participant also performs substantial unpaid caregiving, which the case records qualitatively but does not convert into a dollar amount. A separate $240 appliance-repair estimate is excluded from the recurring pool because its scope and timing have not been agreed for this comparison.",
      "The CFPB's “My money picture” and Your Money, Your Goals toolkit are educational resources for organizing financial information and discussing goals. Here, they serve as references for a structured conversation; neither source prescribes an allocation method or determines which costs participants should share.",
    ],
    tables: [{
      title: "Inputs and boundaries",
      headers: ["Input", "Fictional value", "How it is used"],
      rows: [
        ["Person A take-home income", "$3,000 monthly", "Included in the proportional calculation"],
        ["Person B take-home income", "$2,000 monthly", "Included in the proportional calculation"],
        ["Recurring shared-cost pool", "$1,800 monthly", "Same pool in both models"],
        ["Unpaid caregiving", "Qualitative information", "Discussed, not assigned an invented dollar value"],
        ["Appliance repair estimate", "$240; not agreed", "Excluded pending a separate discussion"],
      ],
    }],
    exercise: "Restate the period, income measure, included pool, and one excluded factor before beginning the calculations.",
    references: [references.moneyPicture, references.toolkit],
  },
  {
    id: "",
    title: "Calculate the income shares and equal split",
    editorialStatus: "research_completed",
    learningObjectives: [
      "Calculate total take-home income and each person's income share.",
      "Divide a defined pool equally between two participants.",
      "Compare equal contributions with each person's stated income.",
    ],
    paragraphs: [
      "The two take-home incomes total $3,000 + $2,000 = $5,000. Person A's share is $3,000 ÷ $5,000 = 60%; Person B's share is $2,000 ÷ $5,000 = 40%. These ratios use only the case's monthly take-home amounts.",
      "An equal split of the $1,800 pool is $1,800 ÷ 2 = $900 per person. That amount is 30% of Person A's stated income and 45% of Person B's stated income. These percentages describe the case arithmetic, not an evaluation of either person's needs or ability to pay.",
      "After the modeled equal contributions, Person A has $2,100 and Person B has $1,100 before any other personal or household costs. These remainders are not disposable-income estimates. They omit obligations and circumstances that the exercise does not quantify.",
    ],
    formulas: [{
      expression: "Equal contribution = shared-cost pool ÷ number of participants",
      explanation: "Use only after defining the pool, participants, and period; equal dollars do not necessarily represent an equal share of income.",
      variables: [
        { symbol: "shared-cost pool", meaning: "The recurring costs included by agreement in the fictional case." },
        { symbol: "number of participants", meaning: "The two participants included in this exercise." },
      ],
      workedCalculation: "$1,800 ÷ 2 = $900 per person.",
    }],
    exercise: "Calculate each equal contribution as a percentage of the person's take-home income, then check the remaining-income subtraction.",
    references: [references.moneyPicture, references.toolkit],
  },
  {
    id: "",
    title: "Calculate a proportional illustration",
    editorialStatus: "research_completed",
    learningObjectives: [
      "Apply the income shares to the same defined cost pool.",
      "Calculate simplified remaining income under the proportional model.",
      "Keep the model's qualitative and omitted factors visible.",
    ],
    paragraphs: [
      "Applying the stated income shares to the same $1,800 pool gives Person A 60% × $1,800 = $1,080 and Person B 40% × $1,800 = $720. The two contributions total $1,800, so the cost pool is represented once.",
      "The contributions are each 36% of the respective take-home income: $1,080 ÷ $3,000 = 36%, and $720 ÷ $2,000 = 36%. Subtracting these modeled amounts leaves $1,920 for Person A and $1,280 for Person B before other costs.",
      "The proportional result does not account for the caregiving responsibility, individual obligations, preferences, or whether the participants consider the pool and method acceptable. The calculation does not assign a value to unpaid work or convert remaining income into an affordability judgment.",
    ],
    tables: [{
      title: "Proportional calculation",
      headers: ["Participant", "Income share", "Contribution", "Remaining before other costs"],
      rows: [
        ["Person A", "60%", "$1,080", "$1,920"],
        ["Person B", "40%", "$720", "$1,280"],
        ["Total", "100%", "$1,800", "$3,200"],
      ],
    }],
    exercise: "Check that the contributions total the shared pool and that the two income shares total 100%.",
    references: [references.moneyPicture, references.toolkit],
  },
  {
    id: "",
    title: "Compare effects and limits side by side",
    editorialStatus: "research_completed",
    learningObjectives: [
      "Compare equal and proportional contributions using identical inputs.",
      "Identify how the models affect each person's simplified remainder.",
      "Name questions that the model cannot answer.",
    ],
    paragraphs: [
      "Both models use the same $1,800 recurring pool. The equal model assigns $900 to each person; the proportional illustration assigns $1,080 to Person A and $720 to Person B. Because the pool is unchanged, the difference between the models comes from their allocation rule rather than a different total cost.",
      "Under the equal model, simplified remainders are $2,100 and $1,100. Under the proportional model, they are $1,920 and $1,280. The proportional model equalizes the contribution as a share of the stated take-home income in this case, but that property alone does not establish fairness.",
      "The comparison cannot determine whether caregiving, personal obligations, or the excluded repair estimate should change the arrangement. Participants would need to decide voluntarily what context is relevant, whether to discuss the repair separately, and when to review any agreement. The arithmetic is a discussion aid, not a decision-maker.",
    ],
    examples: [{
      title: "Review both allocation models",
      illustrative: true,
      steps: [
        "Confirm the same $1,800 recurring pool and $5,000 total take-home income are used.",
        "Equal model: $900 each; simplified remainders are $2,100 and $1,100.",
        "Proportional model: 60% × $1,800 = $1,080; 40% × $1,800 = $720.",
        "Proportional remainders are $1,920 and $1,280 before other costs.",
        "Record caregiving qualitatively and keep the unagreed $240 repair outside this comparison.",
      ],
      conclusion: "The comparison reveals modeled effects; it cannot select a fair arrangement or replace voluntary agreement.",
    }],
    exercise: "Write one similarity, one difference, and two unanswered questions from the model comparison.",
    references: [references.moneyPicture, references.toolkit],
  },
  {
    id: "",
    title: "Write a voluntary, bounded case conclusion",
    editorialStatus: "research_completed",
    learningObjectives: [
      "Summarize the calculations without prescribing a choice.",
      "State what is excluded and what remains qualitative.",
      "Include consent, privacy, and review boundaries in a case note.",
    ],
    paragraphs: [
      "A clear case note states that the equal model is $900 per participant and the proportional illustration is $1,080 for Person A and $720 for Person B, using a defined $1,800 monthly recurring pool. It also labels the remaining-income figures as simplified amounts before other costs.",
      "The note should preserve unpaid caregiving as a qualitative factor and identify the $240 repair estimate as excluded because it was not agreed for this pool. It should not describe either model as objectively fair, claim that the arithmetic captures all responsibilities, or imply that remaining income is freely available.",
      "Any real arrangement requires voluntary discussion and attention to privacy. Consent to consider a shared-cost model does not authorize account access or disclosure of unrelated financial details. A review trigger could be an agreed date or a change that participants choose to revisit; the exercise does not establish legal rights or individualized advice.",
    ],
    exercise: "Draft a case conclusion with both model results, one excluded input, one qualitative factor, and a voluntary review condition.",
    references: [references.moneyPicture, references.toolkit],
  },
];

const questions: Omit<LessonQuestion, "id">[] = [
  {
    type: "number",
    prompt: "What is the total monthly take-home income in the case?",
    answer: 5000,
    explanation: "$3,000 + $2,000 = $5,000.",
  },
  {
    type: "number",
    prompt: "What is Person A's share of the total take-home income?",
    answer: 60,
    explanation: "$3,000 ÷ $5,000 = 60%.",
  },
  {
    type: "number",
    prompt: "In an equal split, what does each person contribute from the $1,800 pool?",
    answer: 900,
    explanation: "$1,800 ÷ 2 = $900.",
  },
  {
    type: "number",
    prompt: "What is Person A's proportional contribution at 60% of the pool?",
    answer: 1080,
    explanation: "60% × $1,800 = $1,080.",
  },
  {
    type: "number",
    prompt: "What is Person B's proportional contribution at 40% of the pool?",
    answer: 720,
    explanation: "40% × $1,800 = $720.",
  },
  {
    type: "number",
    prompt: "After Person B's equal $900 contribution, what remains from the stated $2,000 income before other costs?",
    answer: 1100,
    explanation: "$2,000 − $900 = $1,100.",
  },
  {
    type: "number",
    prompt: "After Person B's $720 proportional contribution, what remains before other costs?",
    answer: 1280,
    explanation: "$2,000 − $720 = $1,280.",
  },
  {
    type: "multiple-choice",
    prompt: "How is unpaid caregiving treated in this worked case?",
    options: [
      "Recorded qualitatively without an invented dollar value",
      "Automatically assigned a market wage",
      "Ignored as irrelevant in every household",
      "Added to the shared-cost pool as a verified expense",
    ],
    answer: "Recorded qualitatively without an invented dollar value",
    explanation: "The case identifies the responsibility but does not claim a reliable monetary valuation.",
  },
  {
    type: "true-false",
    prompt: "The $240 repair estimate belongs in the $1,800 recurring pool even though it was not agreed for the comparison.",
    answer: false,
    explanation: "It is explicitly excluded from the pool and left for a separate discussion.",
  },
  {
    type: "multiple-choice",
    prompt: "What can the model comparison establish?",
    options: [
      "The arithmetic under each stated allocation rule",
      "Which rule is fair for every household",
      "That both participants consented",
      "That remaining income is freely available",
    ],
    answer: "The arithmetic under each stated allocation rule",
    explanation: "The calculation shows modeled effects, not fairness, consent, or complete affordability.",
  },
];

export const authoredHouseholdFairnessWorkedApplicationLesson = {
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
