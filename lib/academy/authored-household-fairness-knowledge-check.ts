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

const lessonId = "household-budget-design-chapter-9-lesson-5";

const pages: LessonPage[] = [
  {
    id: "",
    title: "Check scope, assumptions, and agreement",
    editorialStatus: "research_completed",
    learningObjectives: [
      "Identify the shared-cost pool, period, and income basis in a model.",
      "Distinguish a consistent calculation from a fairness conclusion.",
      "Recognize the role of voluntary agreement in a shared-cost arrangement.",
    ],
    paragraphs: [
      "This knowledge check uses the fictional Ada and Jo case from the prior exercise. Their monthly take-home incomes are $2,800 and $2,100. The defined recurring pool is $1,470 for rent, utilities, internet, and shared household supplies. These case details are invented for learning.",
      "A contribution model should identify which costs are included, which period is covered, and what income measure is used. If any of these inputs changes, the result may change. The arithmetic can be reproduced without proving that the pool or the method is acceptable to either participant.",
      "The CFPB's “My money picture” and Your Money, Your Goals toolkit offer educational resources for organizing financial information and discussing goals. This check assesses the stated exercise framework; it does not treat the materials as prescribing one contribution formula or requiring personal disclosure.",
    ],
    definitions: [
      { term: "Shared-cost pool", explanation: "The specifically defined costs included in a contribution calculation." },
      { term: "Voluntary agreement", explanation: "A choice made with understanding and without treating a formula as a substitute for participants' consent." },
    ],
    exercise: "Before answering, identify the included recurring pool and distinguish it from the unconfirmed repair estimate.",
    references: [references.moneyPicture, references.toolkit],
  },
  {
    id: "",
    title: "Reproduce the two allocation calculations",
    editorialStatus: "research_completed",
    learningObjectives: [
      "Calculate an equal split of the defined cost pool.",
      "Calculate proportional contributions from the stated take-home incomes.",
      "Verify that both models allocate the same total.",
    ],
    paragraphs: [
      "The recurring pool totals $1,100 rent + $190 utilities + $60 internet + $120 shared supplies = $1,470. An equal split between two people is $1,470 ÷ 2 = $735 each.",
      "Total take-home income is $2,800 + $2,100 = $4,900. Ada's share is 4/7 and Jo's share is 3/7. Applied to the pool, the proportional illustration is $840 for Ada and $630 for Jo; those contributions also sum to $1,470.",
      "These calculations use the same defined costs and period, but different allocation rules. If the denominator or pool changes, say so explicitly. Do not mix the equal amount for one person with the proportional amount for the other unless a different model is defined and both participants choose to consider it.",
    ],
    formulas: [{
      expression: "Proportional contribution = (participant take-home income ÷ total take-home income) × shared-cost pool",
      explanation: "The calculation is conditional on the supplied monthly income figures and the agreed pool in this fictional exercise.",
      variables: [
        { symbol: "participant take-home income", meaning: "One participant's stated monthly take-home income." },
        { symbol: "total take-home income", meaning: "The sum of both participants' stated incomes." },
        { symbol: "shared-cost pool", meaning: "The recurring costs defined for this comparison." },
      ],
      workedCalculation: "($2,100 ÷ $4,900) × $1,470 = $630 for Jo.",
    }],
    exercise: "Calculate each model without looking at the worked calculation and confirm that each row sums to $1,470.",
    references: [references.moneyPicture, references.toolkit],
  },
  {
    id: "",
    title: "Interpret relative burdens and excluded context",
    editorialStatus: "research_completed",
    learningObjectives: [
      "Compare contributions as a share of the stated incomes.",
      "Identify how unpaid work and personal obligations are treated in the case.",
      "Avoid treating remaining income as a complete affordability measure.",
    ],
    paragraphs: [
      "In the equal model, a $735 contribution is 26.25% of Ada's $2,800 income and 35% of Jo's $2,100 income. In the proportional illustration, each contribution is 30% of the stated take-home income. These ratios describe the chosen inputs; they do not prove which arrangement is fair.",
      "Jo's six hours per week of shared household tasks are recorded as qualitative context. The case does not assign a wage or require that participants agree on how to consider the tasks. Individual obligations, preferences, and the participants' own assessment of the cost pool also remain outside the arithmetic.",
      "Any remainder after subtracting a contribution is only a simplified amount before other costs. It cannot establish that funds are discretionary or that a participant can afford the contribution. Avoid turning a numerical comparison into a universal judgment about need, effort, or responsibility.",
    ],
    tables: [{
      title: "Interpretation reminders",
      headers: ["Calculation", "What it shows", "What it does not show"],
      rows: [
        ["Contribution as a share of income", "A ratio under stated inputs", "A complete fairness judgment"],
        ["Remaining income", "Income minus the modeled contribution", "All obligations or available discretionary funds"],
        ["Unpaid household tasks", "A qualitative responsibility in this case", "A verified dollar amount"],
      ],
    }],
    exercise: "Write one conclusion the ratios support and one conclusion they cannot support.",
    references: [references.moneyPicture, references.toolkit],
  },
  {
    id: "",
    title: "Audit a model that overstates its conclusion",
    editorialStatus: "research_completed",
    learningObjectives: [
      "Identify when an unconfirmed cost is incorrectly added to a pool.",
      "Check that comparisons use the same pool and allocation rule.",
      "Correct a conclusion that presents arithmetic as consent or fairness.",
    ],
    paragraphs: [
      "A draft memo adds an unconfirmed $180 repair estimate to the $1,470 recurring pool, then reports $1,650 as if participants agreed to include it. The draft also calls the proportional result “the fair amount.” A reviewer should flag both scope and conclusion: the repair is unresolved, and the calculation does not establish fairness.",
      "For the defined $1,470 pool, the equal contributions are $735 each. The proportional contributions are $840 for Ada and $630 for Jo, based on the 4/7 and 3/7 take-home income shares. Each model allocates exactly the same recurring pool and leaves the repair estimate outside.",
      "A correction should show the input, method, result, and limits. It should ask whether the participants voluntarily want to discuss the repair separately, rather than silently changing the recurring cost pool. The review should also preserve privacy and avoid requesting unrelated statements or account access.",
    ],
    examples: [{
      title: "Correct the draft conclusion",
      illustrative: true,
      steps: [
        "Keep the recurring pool at $1,470; identify the $180 repair as unconfirmed and excluded.",
        "Equal model: $1,470 ÷ 2 = $735 each.",
        "Proportional model: 4/7 × $1,470 = $840 for Ada; 3/7 × $1,470 = $630 for Jo.",
        "Replace “the fair amount” with a description of the model's assumptions and results.",
        "Leave the choice and any separate repair discussion to the fictional participants.",
      ],
      conclusion: "Correct arithmetic and a limited conclusion are both necessary for an honest comparison.",
    }],
    exercise: "Rewrite the draft memo in two sentences, retaining both model results and stating what remains unresolved.",
    references: [references.moneyPicture, references.toolkit],
  },
  {
    id: "",
    title: "Reflect on consent, privacy, and limits",
    editorialStatus: "research_completed",
    learningObjectives: [
      "Separate cost-sharing consent from account-access consent.",
      "State a privacy boundary for financial discussions.",
      "Identify when a numerical model is not the right tool to resolve a concern.",
    ],
    paragraphs: [
      "Agreement to discuss or share a defined cost does not automatically grant access to another person's accounts, passwords, or unrelated transactions. Use summaries and fictional examples when detailed private records are unnecessary. Each participant should understand what information is being shared and why.",
      "A model cannot resolve pressure, threats, legal rights, or every household responsibility. If someone does not feel safe declining disclosure or questioning a proposed arrangement, do not treat the issue as a math exercise or demand more information. A confidential qualified local support resource may be appropriate, depending on the circumstances.",
      "A careful answer states the calculation, the assumptions, the excluded information, and what participants have or have not agreed to. The exercise is educational, not legal or financial advice. It cannot select an arrangement for real people or verify that the fictional case captures every relevant need.",
    ],
    exercise: "Finish with one supported calculation, one limit, one privacy safeguard, and a statement that the model cannot make a voluntary decision for participants.",
    references: [references.moneyPicture, references.toolkit],
  },
];

const questions: Omit<LessonQuestion, "id">[] = [
  {
    type: "multiple-choice",
    prompt: "What should be defined before the contribution models are compared?",
    options: [
      "Included costs, period, and income basis",
      "A universal fairness score",
      "Access to every participant's account",
      "A wage for every household task",
    ],
    answer: "Included costs, period, and income basis",
    explanation: "The model depends on the scope, timeframe, and input basis.",
  },
  {
    type: "number",
    prompt: "What is the total defined recurring cost pool?",
    answer: 1470,
    explanation: "$1,100 + $190 + $60 + $120 = $1,470.",
  },
  {
    type: "number",
    prompt: "What is the combined take-home income of Ada and Jo?",
    answer: 4900,
    explanation: "$2,800 + $2,100 = $4,900.",
  },
  {
    type: "number",
    prompt: "What is each person's contribution under an equal split?",
    answer: 735,
    explanation: "$1,470 ÷ 2 = $735 each.",
  },
  {
    type: "number",
    prompt: "What is Ada's 4/7 proportional contribution?",
    answer: 840,
    explanation: "4/7 × $1,470 = $840.",
  },
  {
    type: "number",
    prompt: "What is Jo's 3/7 proportional contribution?",
    answer: 630,
    explanation: "3/7 × $1,470 = $630.",
  },
  {
    type: "number",
    prompt: "What percentage of Jo's $2,100 income is a $735 equal contribution?",
    answer: 35,
    explanation: "$735 ÷ $2,100 = 0.35, or 35%.",
  },
  {
    type: "multiple-choice",
    prompt: "How should the unconfirmed $180 repair estimate be treated in the defined recurring pool?",
    options: [
      "Keep it excluded and identify it for a separate discussion",
      "Add it automatically to the monthly pool",
      "Call it a confirmed recurring bill",
      "Treat it as income",
    ],
    answer: "Keep it excluded and identify it for a separate discussion",
    explanation: "The case says it is unconfirmed and not agreed for the recurring pool.",
  },
  {
    type: "true-false",
    prompt: "The proportional result proves that its allocation is fair and accepted by both participants.",
    answer: false,
    explanation: "The formula shows arithmetic under assumptions, not fairness or consent.",
  },
  {
    type: "multiple-choice",
    prompt: "Does agreement to discuss one shared cost automatically permit access to another person's account?",
    options: [
      "No; cost-sharing discussion and account access are separate",
      "Yes; every shared cost requires password sharing",
      "Yes, if a proportional model is used",
      "No, unless all private statements are published",
    ],
    answer: "No; cost-sharing discussion and account access are separate",
    explanation: "Consent to consider a cost does not automatically grant account access or unrelated disclosure.",
  },
];

export const authoredHouseholdFairnessKnowledgeCheckLesson = {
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
