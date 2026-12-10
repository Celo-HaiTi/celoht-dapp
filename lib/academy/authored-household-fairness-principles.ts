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

const lessonId = "household-budget-design-chapter-9-lesson-2";

const pages: LessonPage[] = [
  {
    id: "",
    title: "Choose criteria before comparing contribution models",
    editorialStatus: "research_completed",
    learningObjectives: [
      "Identify criteria that make a shared-cost model understandable.",
      "Distinguish a calculation's consistency from its fairness.",
      "Check that both participants agree on the costs and period being modeled.",
    ],
    paragraphs: [
      "A contribution model answers a limited question: how are a defined set of costs divided under stated rules? Before comparing formulas, agree which costs are included, the time period, and whether the calculation uses take-home income, gross income, or another disclosed basis. Different inputs can produce different answers without changing the arithmetic.",
      "Useful review criteria include whether the rule is clear, whether it can be recalculated, how it affects each person's remaining resources under the stated assumptions, and whether participants can question or revise it. These criteria support a conversation; they do not produce an objective score for fairness.",
      "The CFPB's “My money picture” and Your Money, Your Goals toolkit provide educational resources for organizing financial information and discussing goals. This lesson's comparison framework is an exercise, not a formula or recommendation issued by CFPB. Each participant decides what information is relevant to share.",
    ],
    definitions: [
      { term: "Allocation basis", explanation: "The stated rule used to assign a share of defined costs, such as equal dollars or a chosen income ratio." },
      { term: "Remaining income", explanation: "A simplified amount after a modeled contribution, before accounting for all other needs or obligations." },
    ],
    exercise: "Write down the shared-cost scope, time period, and income measure that would need agreement before comparing two fictional models.",
    references: [references.moneyPicture, references.toolkit],
  },
  {
    id: "",
    title: "Evaluate equal-dollar contributions",
    editorialStatus: "research_completed",
    learningObjectives: [
      "Calculate an equal split of a defined cost pool.",
      "Identify when equal dollars may create different relative burdens.",
      "Avoid assuming that equal payment means equal access or equal influence.",
    ],
    paragraphs: [
      "An equal-dollar model divides a defined pool by the number of participants. For two people sharing $1,500 in agreed costs, the arithmetic assigns $750 to each. The method is simple to explain and audit when the cost pool and participants are clearly defined.",
      "The same dollar contribution can represent different shares of each person's income. A $750 contribution is 25% of $3,000 but 37.5% of $2,000. That comparison describes the stated inputs; it does not prove that the split is unfair or that the lower-income participant should pay less.",
      "Equal payment also does not determine who made the decision, who performs unpaid work, who has access to funds, or whether everyone can afford the contribution. Those questions require context and voluntary discussion rather than another arithmetic operation. If information is incomplete, label the conclusion as limited.",
    ],
    tables: [{
      title: "Equal contribution as a share of income",
      headers: ["Monthly take-home income", "Equal contribution", "Share of stated income"],
      rows: [
        ["$3,000", "$750", "25%"],
        ["$2,000", "$750", "37.5%"],
      ],
    }],
    exercise: "Calculate the share of income represented by the same fictional $750 cost for two different incomes. Describe the result without labeling one person's situation.",
    references: [references.moneyPicture, references.toolkit],
  },
  {
    id: "",
    title: "Evaluate proportional and other shared-pool approaches",
    editorialStatus: "research_completed",
    learningObjectives: [
      "Calculate an income-proportional split from a stated denominator.",
      "Identify limitations of treating income ratio as a complete fairness measure.",
      "Compare alternative cost-pool definitions without conflating them.",
    ],
    paragraphs: [
      "A proportional model allocates costs using an agreed ratio. If incomes are $3,000 and $2,000, total income is $5,000 and the corresponding shares are 60% and 40%. Applied to a $1,500 pool, the contributions are $900 and $600. The method depends on the chosen income measure and the assumption that the entire listed pool is shared.",
      "Other approaches can define a shared amount first, then divide it equally or proportionally, or assign particular bills by agreement. Each approach needs clear rules for one-time costs, variable income, refunds, and changes in household membership. A formula may be easy to compute while still excluding obligations or contributions that participants consider important.",
      "Do not switch the denominator silently. If one calculation uses take-home income and another uses gross income, mark that difference. Do not mix monthly income with annual costs unless the periods are normalized and the conversion is shown. A reproducible number is useful only when its input definition is visible.",
    ],
    formulas: [{
      expression: "Proportional contribution = (participant income ÷ total included income) × shared-cost pool",
      explanation: "This arithmetic applies only to the stated participants, income measure, period, and agreed cost pool.",
      variables: [
        { symbol: "participant income", meaning: "The amount assigned to one participant under the chosen income definition." },
        { symbol: "total included income", meaning: "The sum of income amounts included in the stated proportional model." },
        { symbol: "shared-cost pool", meaning: "The costs participants have agreed to include in this calculation." },
      ],
      workedCalculation: "($3,000 ÷ $5,000) × $1,500 = $900 contribution for the first participant.",
    }],
    exercise: "Calculate a proportional split for a fictional cost pool and list two assumptions that the ratio does not resolve.",
    references: [references.moneyPicture, references.toolkit],
  },
  {
    id: "",
    title: "Worked comparison: inspect effects, not just totals",
    editorialStatus: "research_completed",
    learningObjectives: [
      "Compare equal and proportional allocations for the same cost pool.",
      "Calculate simplified remaining income under each approach.",
      "Identify facts and preferences missing from the comparison.",
    ],
    paragraphs: [
      "Use the same fictional inputs for both models: take-home income of $3,000 and $2,000, with an agreed shared-cost pool of $1,500. An equal split is $750 each. A proportional illustration uses 60% and 40%, producing contributions of $900 and $600.",
      "Before other costs, the equal model leaves $2,250 and $1,250 respectively. The proportional model leaves $2,100 and $1,400. These remaining-income figures subtract only the modeled contribution; they are not disposable income, a complete ability-to-pay measure, or a recommendation.",
      "The comparison makes the tradeoff visible but cannot determine which method participants prefer or consider acceptable. It omits individual obligations, non-financial work, access to resources, legal arrangements, and whether both participants consent to the scope. A fair process asks what additional context matters and allows each person to raise concerns.",
    ],
    examples: [{
      title: "Compare two models under identical assumptions",
      illustrative: true,
      steps: [
        "Total income: $3,000 + $2,000 = $5,000; income shares are 60% and 40%.",
        "Equal split of $1,500: $750 each; simplified remaining amounts are $2,250 and $1,250.",
        "Proportional split: 60% × $1,500 = $900 and 40% × $1,500 = $600.",
        "Simplified remaining amounts under the proportional model are $2,100 and $1,400.",
        "Compare the arithmetic, then identify omitted context and ask whether both participants choose the method.",
      ],
      conclusion: "The models distribute the same pool differently; the arithmetic alone does not establish fairness or consent.",
    }],
    exercise: "Recreate both rows of the comparison and write one question that the numbers cannot answer.",
    references: [references.moneyPicture, references.toolkit],
  },
  {
    id: "",
    title: "Set boundaries and review the arrangement",
    editorialStatus: "research_completed",
    learningObjectives: [
      "Define a review trigger for a voluntary arrangement.",
      "Separate cost-sharing consent from account-access consent.",
      "State when a numerical model is insufficient for a decision.",
    ],
    paragraphs: [
      "A voluntary arrangement can specify its scope, calculation basis, payment timing, and review date or trigger. Changes in income, household needs, costs, or responsibilities may prompt a discussion, but no calculation itself authorizes a unilateral change to another person's account or obligations.",
      "Consent to share one cost does not imply consent to share passwords, provide unrestricted account access, or disclose unrelated transactions. Use summaries or fictional values when exact private details are not needed. If someone cannot safely disagree or decline disclosure, prioritize privacy and seek appropriate confidential support rather than treating the issue as a budgeting puzzle.",
      "Numerical models cannot resolve legal rights, coercion, or all household obligations. Laws vary by location and circumstances; this lesson is not legal advice. A careful conclusion states what the model calculated, what it left out, who agreed to the assumptions, and when participants may revisit the arrangement.",
    ],
    exercise: "Write a short, privacy-preserving review clause for a fictional shared-cost plan, including scope, a review trigger, and a boundary around account access.",
    references: [references.moneyPicture, references.toolkit],
  },
];

const questions: Omit<LessonQuestion, "id">[] = [
  {
    type: "multiple-choice",
    prompt: "What should participants define before calculating a shared-cost contribution?",
    options: [
      "The included costs, period, and income basis",
      "A guaranteed fair result",
      "Every person's account password",
      "An unsupported value for unpaid work",
    ],
    answer: "The included costs, period, and income basis",
    explanation: "The formula depends on the defined pool, period, and input measure.",
  },
  {
    type: "number",
    prompt: "What is $750 as a percentage of $3,000 income?",
    answer: 25,
    explanation: "$750 ÷ $3,000 = 0.25, or 25%.",
  },
  {
    type: "number",
    prompt: "What is $750 as a percentage of $2,000 income?",
    answer: 37.5,
    explanation: "$750 ÷ $2,000 = 0.375, or 37.5%.",
  },
  {
    type: "number",
    prompt: "If incomes are $3,000 and $2,000, what is the first person's share of total income?",
    answer: 60,
    explanation: "$3,000 ÷ ($3,000 + $2,000) = 60%.",
  },
  {
    type: "number",
    prompt: "What is a 60% proportional contribution to a $1,500 pool?",
    answer: 900,
    explanation: "60% × $1,500 = $900.",
  },
  {
    type: "number",
    prompt: "In an equal split, what does each person contribute from a $1,500 pool shared by two people?",
    answer: 750,
    explanation: "$1,500 ÷ 2 = $750 each.",
  },
  {
    type: "multiple-choice",
    prompt: "What does a proportional income model fail to establish by itself?",
    options: [
      "Whether the participants agree that the pool and method are acceptable",
      "The arithmetic share under the stated ratio",
      "The total of the defined income inputs",
      "The multiplication result for a stated pool",
    ],
    answer: "Whether the participants agree that the pool and method are acceptable",
    explanation: "A formula can calculate shares but cannot determine consent or the relevant household context.",
  },
  {
    type: "true-false",
    prompt: "A reproducible calculation proves that its allocation is fair.",
    answer: false,
    explanation: "Reproducibility checks arithmetic; fairness also depends on context, values, and voluntary agreement.",
  },
  {
    type: "multiple-choice",
    prompt: "What should happen if one model uses gross income and another uses take-home income?",
    options: [
      "State the different bases before comparing the results",
      "Treat the values as interchangeable without comment",
      "Hide the denominator",
      "Add both income measures together",
    ],
    answer: "State the different bases before comparing the results",
    explanation: "The input definition affects the comparison and must be transparent.",
  },
  {
    type: "short-answer",
    prompt: "What must participants provide before treating a cost-sharing method as mutually chosen?",
    answer: "consent",
    explanation: "A voluntary agreement is distinct from a formula or an unspoken assumption.",
  },
];

export const authoredHouseholdFairnessPrinciplesLesson = {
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
