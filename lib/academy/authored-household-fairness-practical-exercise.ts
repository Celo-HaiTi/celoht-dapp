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

const lessonId = "household-budget-design-chapter-9-lesson-4";

const pages: LessonPage[] = [
  {
    id: "",
    title: "Set up the fictional contribution exercise",
    editorialStatus: "research_completed",
    learningObjectives: [
      "Define a fictional shared-cost pool and monthly period.",
      "Distinguish included recurring costs from an unagreed estimate.",
      "Use only the supplied fictional information in the exercise.",
    ],
    paragraphs: [
      "This exercise uses fictional co-tenants, Ada and Jo. Ada's monthly take-home income is $2,800 and Jo's is $2,100. The case asks learners to compare allocation methods for one recurring monthly pool; it does not prescribe what either person should pay.",
      "The proposed recurring pool includes rent of $1,100, utilities of $190, internet of $60, and shared household supplies of $120. The total is $1,470. A separate $180 appliance-repair estimate is not confirmed or agreed for this pool, so it remains outside the calculations until the participants decide how to discuss it.",
      "The CFPB's “My money picture” and Your Money, Your Goals toolkit are educational resources for organizing financial information and discussing goals. Use the fictional case rather than personal statements, passwords, or identifying details. The exercise is about transparent questions and arithmetic, not judging a real household.",
    ],
    tables: [{
      title: "Fictional case inputs",
      headers: ["Item", "Amount or information", "Exercise treatment"],
      rows: [
        ["Ada take-home income", "$2,800 monthly", "Included in the proportional model"],
        ["Jo take-home income", "$2,100 monthly", "Included in the proportional model"],
        ["Rent", "$1,100 monthly", "Included recurring cost"],
        ["Utilities", "$190 monthly", "Included recurring cost"],
        ["Internet", "$60 monthly", "Included recurring cost"],
        ["Shared household supplies", "$120 monthly", "Included recurring cost"],
        ["Appliance repair estimate", "$180; unconfirmed", "Excluded pending discussion"],
      ],
    }],
    exercise: "State the time period, income measure, pool total, and why the unconfirmed repair estimate is outside the initial comparison.",
    references: [references.moneyPicture, references.toolkit],
  },
  {
    id: "",
    title: "Calculate equal and income-proportional options",
    editorialStatus: "research_completed",
    learningObjectives: [
      "Calculate an equal split of the defined cost pool.",
      "Calculate proportional shares from take-home incomes.",
      "Check that both options allocate the same total pool.",
    ],
    paragraphs: [
      "First add the incomes: $2,800 + $2,100 = $4,900. Ada's income share is $2,800 ÷ $4,900 = 4/7, or approximately 57.14%; Jo's is 3/7, or approximately 42.86%. These proportions are based only on the fictional take-home incomes supplied.",
      "An equal split assigns $1,470 ÷ 2 = $735 to each co-tenant. A proportional illustration assigns 4/7 × $1,470 = $840 to Ada and 3/7 × $1,470 = $630 to Jo. Both models sum to $1,470, but their contribution amounts and shares of income differ.",
      "Treat the two rows as alternatives for analysis, not choices already made by Ada and Jo. The arithmetic assumes that the recurring costs belong in the pool and that the stated income figures are the selected basis. The case has not established that these assumptions are acceptable to either person.",
    ],
    formulas: [{
      expression: "Proportional contribution = (participant take-home income ÷ total take-home income) × cost pool",
      explanation: "This exercise uses the supplied monthly income figures and a defined recurring pool; another agreed input basis could produce a different result.",
      variables: [
        { symbol: "participant take-home income", meaning: "The fictional monthly take-home amount assigned to one co-tenant." },
        { symbol: "total take-home income", meaning: "The sum of both co-tenants' stated monthly take-home amounts." },
        { symbol: "cost pool", meaning: "The $1,470 in recurring costs included for this exercise." },
      ],
      workedCalculation: "($2,800 ÷ $4,900) × $1,470 = $840 for Ada.",
    }],
    exercise: "Complete both allocation rows and confirm that each model distributes $1,470 exactly.",
    references: [references.moneyPicture, references.toolkit],
  },
  {
    id: "",
    title: "Record effects and identify missing context",
    editorialStatus: "research_completed",
    learningObjectives: [
      "Compare each contribution with the stated income.",
      "Identify non-financial responsibilities without inventing a monetary value.",
      "Separate a calculated remainder from an affordability judgment.",
    ],
    paragraphs: [
      "Under an equal split, Ada's $735 contribution is 26.25% of $2,800, while Jo's $735 is 35% of $2,100. Under the proportional illustration, each contribution is 30% of the stated income: $840 ÷ $2,800 and $630 ÷ $2,100.",
      "For this exercise, Jo also reports doing six hours of shared household tasks each week. Record this as qualitative information for discussion; do not convert it to an invented wage or assume it settles the allocation question. Participants may decide whether and how such responsibilities belong in their discussion.",
      "After the modeled contributions, the simplified remaining incomes are $2,065 and $1,365 under the equal model, and $1,960 and $1,470 under the proportional model. These amounts are before all other personal obligations and do not establish that either person can afford a particular contribution.",
    ],
    tables: [{
      title: "Comparison worksheet",
      headers: ["Model", "Ada contribution", "Jo contribution", "Interpretation prompt"],
      rows: [
        ["Equal", "$735", "$735", "What does the same dollar amount represent for each income?"],
        ["Proportional", "$840", "$630", "What assumptions are built into the income ratio?"],
      ],
    }],
    exercise: "Write one observation about the numbers and one question about responsibilities or preferences that the numbers cannot answer.",
    references: [references.moneyPicture, references.toolkit],
  },
  {
    id: "",
    title: "Peer-review a draft proposal",
    editorialStatus: "research_completed",
    learningObjectives: [
      "Detect whether a proposal changes the cost pool without agreement.",
      "Check allocation arithmetic and keep alternatives distinct.",
      "Review whether the proposal preserves choice, privacy, and questions.",
    ],
    paragraphs: [
      "Imagine a draft that adds the unconfirmed $180 repair estimate to the recurring pool and reports a $1,650 monthly total. The arithmetic may be simple, but the scope changed: the repair was not confirmed or agreed as a recurring shared cost. A peer reviewer should flag the assumption instead of presenting the new pool as settled.",
      "Check that the original recurring costs total $1,470 and that each allocation model distributes exactly $1,470. Under the equal model, the contributions are $735 each. Under the proportional model, the 4/7 and 3/7 shares produce $840 and $630. Do not mix the equal contribution for one person with the proportional contribution for the other unless a separately defined model supports that choice.",
      "A useful review asks whether both co-tenants can understand the assumptions, raise questions, and decide voluntarily. It should not request passwords, full account access, or private documents unrelated to the cost discussion. Record the repair estimate as unresolved and let the fictional participants decide whether to consider it separately.",
    ],
    examples: [{
      title: "Check the proposed pool and allocations",
      illustrative: true,
      steps: [
        "Sum recurring costs: $1,100 + $190 + $60 + $120 = $1,470.",
        "Flag the $180 repair estimate because it is unconfirmed and outside the agreed pool.",
        "Equal option: $1,470 ÷ 2 = $735 each; total remains $1,470.",
        "Proportional option: Ada $840 and Jo $630; total remains $1,470.",
        "Ask what each participant agrees to include and keep the decision voluntary.",
      ],
      conclusion: "A peer review checks both the arithmetic and whether the scope is being treated as agreed when it is not.",
    }],
    exercise: "Write three peer-review comments: one arithmetic check, one scope question about the repair, and one consent or privacy safeguard.",
    references: [references.moneyPicture, references.toolkit],
  },
  {
    id: "",
    title: "Submit a neutral, privacy-safe recommendation memo",
    editorialStatus: "research_completed",
    learningObjectives: [
      "Summarize both allocation options without selecting for the fictional participants.",
      "List unresolved assumptions and a voluntary next step.",
      "Use privacy-preserving language in the written memo.",
    ],
    paragraphs: [
      "Submit a one-page memo that states the $1,470 recurring pool, the equal option of $735 each, and the proportional option of $840 for Ada and $630 for Jo. Include the income basis and period, and label all remaining-income figures as simplified amounts before other costs.",
      "Keep the $180 repair estimate outside the calculations and identify it as unconfirmed. Note the six weekly hours of shared tasks qualitatively rather than pricing them. Add at least two open questions that the fictional participants would need to answer before choosing an arrangement.",
      "The memo should not say which method is objectively fair, claim that the calculations prove consent, or request access to personal accounts. Use only the fictional information in the case. An educational comparison is not legal advice or a substitute for the participants' own voluntary decision.",
    ],
    exercise: "Submit the memo with both calculations, the excluded estimate, one qualitative consideration, two open questions, and one privacy boundary.",
    references: [references.moneyPicture, references.toolkit],
  },
];

const questions: Omit<LessonQuestion, "id">[] = [
  {
    type: "number",
    prompt: "What is the total of the recurring costs included in the pool?",
    answer: 1470,
    explanation: "$1,100 + $190 + $60 + $120 = $1,470.",
  },
  {
    type: "number",
    prompt: "What is the combined take-home income for Ada and Jo?",
    answer: 4900,
    explanation: "$2,800 + $2,100 = $4,900.",
  },
  {
    type: "number",
    prompt: "In an equal split, how much does each co-tenant contribute?",
    answer: 735,
    explanation: "$1,470 ÷ 2 = $735.",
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
    prompt: "What percentage of Ada's income is a $735 equal contribution?",
    answer: 26.25,
    explanation: "$735 ÷ $2,800 = 0.2625, or 26.25%.",
  },
  {
    type: "number",
    prompt: "What is Ada's simplified remaining income after the $840 proportional contribution?",
    answer: 1960,
    explanation: "$2,800 − $840 = $1,960 before other costs.",
  },
  {
    type: "multiple-choice",
    prompt: "How should the unconfirmed $180 repair estimate be treated in the initial comparison?",
    options: [
      "Keep it outside the pool and identify it as unresolved",
      "Add it automatically as a monthly shared cost",
      "Split it equally and state that everyone agreed",
      "Treat it as take-home income",
    ],
    answer: "Keep it outside the pool and identify it as unresolved",
    explanation: "The case says it is unconfirmed and not agreed for the recurring pool.",
  },
  {
    type: "true-false",
    prompt: "The six weekly hours of household tasks must be assigned a dollar value to compare the models.",
    answer: false,
    explanation: "The case records the tasks qualitatively; it does not invent a monetary value.",
  },
  {
    type: "multiple-choice",
    prompt: "What should a neutral memo conclude about the two allocation methods?",
    options: [
      "Show their effects and leave the choice to the participants",
      "Declare the proportional model fair for everyone",
      "Treat the calculations as proof of consent",
      "Require access to both participants' accounts",
    ],
    answer: "Show their effects and leave the choice to the participants",
    explanation: "The exercise compares arithmetic; it does not decide the participants' preferences or consent.",
  },
];

export const authoredHouseholdFairnessPracticalExerciseLesson = {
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
