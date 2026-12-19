import type { LessonPage, LessonQuestion } from "./lessons.ts";

const references = [
  {
    id: "cfpb-your-money-your-goals-capstone-principles",
    title: "Your Money, Your Goals toolkit",
    publisher: "Consumer Financial Protection Bureau",
    url: "https://www.consumerfinance.gov/consumer-tools/educator-tools/your-money-your-goals/toolkit/",
    accessedAt: "2026-12-19",
  },
  {
    id: "fdic-money-smart-capstone-principles",
    title: "Money Smart",
    publisher: "Federal Deposit Insurance Corporation",
    url: "https://www.fdic.gov/consumer-resource-center/money-smart",
    accessedAt: "2026-12-19",
  },
];

const lessonId = "household-budget-design-chapter-12-lesson-2";

const pages: LessonPage[] = [
  {
    id: "",
    title: "Use a person-centered decision framework",
    editorialStatus: "research_completed",
    learningObjectives: [
      "Distinguish a descriptive calculation from a value judgment.",
      "Use a household-defined goal rather than impose a universal target.",
      "Document trade-offs and decision authority.",
    ],
    paragraphs: [
      "A sound household-budget framework begins with the purpose of the analysis and the people whose decisions it may affect. Financial education can supply concepts and tools, but a worksheet does not know a household's priorities, relationships, health needs, obligations, or risk tolerance. Ask what decision the learner is helping to understand, who has authority to make it, and which facts are relevant. Avoid framing a budget as a moral score. A calculation can identify a difference between listed resources and listed uses; it cannot show that a person is careless or determine which need matters most.",
      "Separate descriptive, analytical, and normative statements. “The listed costs total $2,610” is descriptive arithmetic. “The total leaves $390 from the supplied $3,000” is a calculation under stated inputs. “The household should reduce food spending” is a recommendation that requires context and authority the worksheet may not possess. If the assignment asks for options, describe their consequences and conditions rather than presenting one as universally correct. The Consumer Financial Protection Bureau's Your Money, Your Goals materials are designed to support financial conversations and decisions; their existence does not substitute for listening to the person whose circumstances are being represented.",
      "A useful decision record identifies a goal selected for the fictional case, the time horizon, constraints, and criteria for comparing options. Criteria might include whether essentials are covered, whether bills are dated correctly, whether a reserve is already accessible, or whether the plan depends on uncertain income. Do not rank criteria without stating whose preference supplies that order. If a case has multiple stakeholders, show that their needs may differ and avoid inventing consensus. A transparent analysis can report two reasonable alternatives and explain what additional facts would distinguish them.",
      "The framework should preserve agency. The learner may describe a trade-off, ask a follow-up question, or identify a source that would clarify account terms. The learner should not infer permission to move money, stop a payment, borrow, or change a shared household arrangement. Financial education is most responsible when it makes choices and uncertainty more understandable while leaving personal decisions with the people affected. This standard also improves academic work: the scope is clear, the method is reproducible, and the conclusion does not claim authority it does not have.",
    ],
    exercise: "Rewrite one prescriptive budget statement as a neutral finding and a separate question for the household.",
    references,
  },
  {
    id: "",
    title: "Compare evidence, timing, and uncertainty",
    editorialStatus: "research_completed",
    learningObjectives: [
      "Apply a consistent evidence hierarchy to case inputs.",
      "Distinguish monthly totals from dated cash flow.",
      "Describe uncertainty without inventing precision.",
    ],
    paragraphs: [
      "Evidence should be chosen for the claim, not for the convenience of the worksheet. A current bill can support a stated due date and amount; a prior bill may provide context but not guarantee the next amount. A pay record may distinguish gross from net income; a bank record may show a deposit date, but neither proves future income will recur. A person's estimate may be valuable context, yet it should be labeled as an estimate rather than silently converted into a verified fact. Record the date and scope of each source, and note contradictions that remain unresolved.",
      "Time is a separate dimension of affordability. A period budget summarizes planned resources and uses across a month, while a cash-flow schedule tracks when money is expected and when costs are due. The CFPB toolkit includes separate resources for tracking income and bills and for getting through the month, illustrating why these questions should not be collapsed into one total. A plan with a positive month-end remainder can still show a low balance before a deposit. Conversely, a temporary dip in a fictional calendar does not establish that a real bill will be late or that a particular response is appropriate.",
      "Use scenarios to test sensitivity, not to predict outcomes. Choose one uncertain input, such as a deposit date or variable utility estimate, and state a baseline and a changed assumption. Recalculate affected rows while holding other inputs constant. This “one change at a time” method helps identify what drives the difference; it does not imply that other variables will remain fixed in reality. If several uncertainties interact, label the combined case as a stress scenario and explain that its inputs are illustrative. Do not attach probabilities unless a defensible source and method support them.",
      "A conclusion should match the strength of the evidence. If one source is missing, qualify the result and explain what source would resolve the gap. If two records disagree, preserve the discrepancy instead of averaging them without a reason. If a legal, tax, benefits, or product question arises, identify the relevant jurisdiction and current authority needed; a general educational publication cannot settle case-specific rules. FDIC Money Smart provides financial education and learning resources, while current account terms and legal protections must be verified with the actual institution and relevant authorities.",
    ],
    tables: [{
      title: "Claim-to-evidence matching",
      headers: ["Claim", "Useful evidence", "What it cannot prove alone"],
      rows: [
        ["Bill amount and due date", "Current bill or agreement", "That a payment has cleared"],
        ["Past deposit amount", "Pay record or account record", "That future income is guaranteed"],
        ["Monthly plan balance", "Defined budget inputs and arithmetic", "That funds are available on every date"],
        ["Product protection", "Current official terms and jurisdictional authority", "A result for a different product or country"],
      ],
    }],
    exercise: "For three fictional claims, name a suitable source and one limit on what that source establishes.",
    references,
  },
  {
    id: "",
    title: "Worked application: compare two conditional options",
    editorialStatus: "research_completed",
    learningObjectives: [
      "Compare alternatives using the same baseline and criteria.",
      "Recalculate a changed assumption transparently.",
      "Avoid treating a scenario as a personal recommendation.",
    ],
    paragraphs: [
      "Use the fictional $3,000 resource and $2,610 listed-use case from the preceding lesson. The period remainder is $390 before any omitted costs. For this exercise, suppose the case also lists a $180 planned reserve contribution within the $2,610 uses. Option A keeps that amount in the period plan; Option B tests a one-period contribution of $120 instead. Under Option B, listed uses become $2,550 and the arithmetic remainder becomes $450. The $60 difference is a direct consequence of the changed assumption, not new income or evidence that the option is best.",
      "Compare both options against the same criteria. Each keeps the listed rent, food, utility, transport, health, and minimum-debt categories unchanged. The options differ only in the reserve allocation for this fictional period. This makes the arithmetic easy to audit, but it does not establish whether the household has an emergency reserve already, whether the omitted $60 is needed for another bill, or whether the planned amount reflects an agreed goal. A real decision would require more information and the household's own priorities.",
      "Now check timing separately. If opening funds are $500 and rent of $1,050 is due before the first expected deposit, both options retain the same date-one difference of negative $550. Reducing the reserve allocation changes the month-end remainder but does not, by itself, solve the earlier timing issue because the case has not stated where the $60 is held or when it becomes accessible. Do not assume that a planned allocation is liquid cash. The dated schedule should identify what is available at each event and which values are only expected.",
      "A balanced comparison reports what changed and what did not. Option B increases the stated period remainder by $60 under the exercise assumptions; it does not change the rent-date comparison, validate any account balance, or determine the household's best choice. A reviewer should be able to reproduce both totals and see why the two questions differ. This is the practical value of a decision framework: it makes assumptions visible, uses consistent criteria, and avoids disguising an arithmetic result as advice. The figures are invented for learning and should not be copied as a target.",
    ],
    formulas: [{
      expression: "Option remainder = baseline remainder + amount removed from listed uses",
      explanation: "This arithmetic isolates one changed assumption; it does not assess whether the change is affordable or appropriate.",
      workedCalculation: "Baseline remainder $390 + ($180 − $120) = $450 under Option B.",
    }],
    examples: [{
      title: "Compare two fictional reserve allocations",
      illustrative: true,
      steps: [
        "Keep all baseline inputs fixed: $3,000 resources and $2,610 uses.",
        "Option A retains the $180 planned allocation, leaving $390.",
        "Option B uses $120, reducing listed uses by $60 and leaving $450.",
        "Keep the separate $500 opening-funds versus $1,050 rent timing comparison unchanged.",
        "State what is unknown before drawing any household-specific conclusion.",
      ],
      conclusion: "The calculation shows a conditional $60 difference, not a recommendation to reduce savings.",
    }],
    exercise: "Recalculate Option B if the revised planned reserve allocation is $150. State the new remainder and one fact still needed before interpreting the result.",
    references,
  },
  {
    id: "",
    title: "Practical exercise: document assumptions and review",
    editorialStatus: "research_completed",
    learningObjectives: [
      "Build a baseline and two comparable options.",
      "Use an independent review to verify calculations.",
      "Record an unresolved evidence question.",
    ],
    paragraphs: [
      "Create a fictional household case with a stated period, opening balance, two dated resource events, and at least five planned uses. Include one irregular cost and one uncertain input. Keep all values invented and avoid personal data. Before calculating, define which figures are available, expected, planned, or unknown. Explain whether the assignment is about a monthly plan, a dated cash-flow question, or both. This small scope note prevents the exercise from turning into a judgment about the household.",
      "Prepare a baseline table that lists each resource and use once, with its unit, period, date if known, source status, and category. Recalculate the total independently or ask a peer to check the addition. Then create Option A and Option B by changing exactly one stated input. Apply the same criteria to each option, such as period remainder, lowest dated balance, or exposure to an unverified cost. Do not choose a preferred option until the criteria and the people whose goals matter are identified.",
      "For the scenario check, move one expected deposit by three days or change one variable-cost estimate within a clearly identified range. Recompute the dated balances and compare them with the baseline. Explain which outputs change and which remain constant. If the case contains a planned transfer to savings, do not report the allocation as a verified account balance. If a bill is pending or the due date is uncertain, keep that status visible rather than making the table look complete by replacing it with a guess.",
      "Ask a reviewer to trace one source note, reproduce one subtotal, check the sign convention, and identify one missing fact. The final memo should separate the observed inputs, assumptions, calculations, and learner interpretation. Cite education resources only for principles they actually support; they cannot verify the fictional or individual amounts. The CFPB and FDIC pages listed here provide educational materials, not universal budgeting formulas, individualized financial planning, or legal rules for all countries. A good exercise ends with a precise next evidence question and a conclusion that stays within the case.",
    ],
    examples: [{
      title: "Peer-review protocol",
      illustrative: true,
      steps: [
        "Confirm the question, dates, currency, and scope.",
        "Check source and status labels on every amount.",
        "Recalculate the baseline and both options.",
        "Verify that only the named scenario input changed.",
        "Mark one unresolved fact and qualify the conclusion.",
      ],
      conclusion: "Independent review tests reproducibility; it does not certify the financial decision.",
    }],
    exercise: "Submit a baseline, two one-variable options, a dated stress case, and a peer-review note listing one correction or unresolved question.",
    references,
  },
  {
    id: "",
    title: "Synthesize principles and identify limits",
    editorialStatus: "research_completed",
    learningObjectives: [
      "Select a conclusion supported by the evidence.",
      "Name a limitation and a verification step.",
      "Apply privacy and fairness safeguards to case analysis.",
    ],
    paragraphs: [
      "A strong analysis combines accuracy with restraint. It states the question, explains why the chosen evidence is relevant, shows the method, and distinguishes the result from a personal choice. It does not imply that a neat table makes an incomplete record complete. If a cost has no source, the analysis should say so. If an income amount is expected rather than received, its status should remain explicit. A transparent limit protects readers from mistaking a scenario for a fact and lets another learner improve the work without having to reconstruct hidden assumptions.",
      "Review comparability before comparing alternatives. Both options should use the same period, currency, categories, and sign convention. If one option includes a debt minimum and another omits it, the difference is not a fair comparison until the scope is reconciled. Keep transfers, refunds, pending authorizations, and planned savings distinct from posted expenses. Check that the input change is actually the only difference between scenarios. When the evidence does not support a precise result, present a range, an unresolved value, or a request for verification rather than inventing precision.",
      "Privacy and fairness are part of the method, not an afterthought. Use fictional cases whenever they can teach the same skill. Do not collect account credentials, full account numbers, or sensitive documents to demonstrate arithmetic. Avoid describing people as irresponsible because a budget has a shortfall; a worksheet does not reveal the full context or control a person's circumstances. If the analysis affects more than one household member, recognize different needs and avoid asserting consent or agreement that the case has not supplied.",
      "Use this review sequence before submitting: Is the question bounded? Are the dates and units consistent? Can every material input be traced or labeled as an assumption? Is the arithmetic reproducible? Are monthly balance and timing treated separately? Does the scenario change only a stated input? Are privacy and decision authority respected? Does the conclusion name a limitation and next check? CFPB and FDIC learning materials can help learners practice financial concepts, but they are not academic peer review of this lesson and do not guarantee that its methods fit every jurisdiction or household. A capstone is ready for human review when its reasoning is inspectable, not when it claims certainty.",
    ],
    exercise: "Write a two-sentence conclusion for a fictional case: one sentence for the supported finding and one for the main limitation or evidence request.",
    references,
  },
];

const questions: Omit<LessonQuestion, "id">[] = [
  {
    type: "multiple-choice",
    prompt: "What can a budget calculation establish by itself?",
    options: [
      "The best choice for every household",
      "A result under stated inputs and assumptions",
      "That no costs were omitted",
      "That all stakeholders agree",
    ],
    answer: "A result under stated inputs and assumptions",
    explanation: "Arithmetic supports a conditional result; values, priorities, and missing facts require separate consideration.",
  },
  {
    type: "multiple-choice",
    prompt: "What should a learner do before comparing two budget options?",
    options: [
      "Use consistent criteria and identify the changed input",
      "Hide the baseline",
      "Assume one option is universally best",
      "Treat forecasts as posted transactions",
    ],
    answer: "Use consistent criteria and identify the changed input",
    explanation: "A fair comparison keeps scope and criteria consistent and clearly identifies the assumptions that differ.",
  },
  {
    type: "true-false",
    prompt: "A monthly positive remainder proves that money is available on every bill due date.",
    answer: false,
    explanation: "Monthly totals and dated cash-flow availability answer different questions.",
  },
  {
    type: "number",
    prompt: "A $390 baseline remainder rises by $60 when one fictional allocation is reduced. What is the new remainder?",
    answer: 450,
    explanation: "$390 + $60 = $450 under the specified conditional scenario.",
  },
  {
    type: "number",
    prompt: "If the revised allocation is $150 instead of $180, how much does the baseline remainder rise?",
    answer: 30,
    explanation: "$180 − $150 = $30; the new remainder is $420, but the question asks for the increase.",
  },
  {
    type: "multiple-choice",
    prompt: "Which source best supports the amount and due date on a particular bill?",
    options: ["A current bill or agreement", "A general financial-education page", "A social media post", "An unrelated past budget"],
    answer: "A current bill or agreement",
    explanation: "An appropriate current record can support case-specific bill details; general education materials cannot verify an individual's bill.",
  },
  {
    type: "true-false",
    prompt: "A stress scenario should be described as a prediction.",
    answer: false,
    explanation: "A stress scenario tests a stated assumption and is conditional, not necessarily likely or predictive.",
  },
  {
    type: "multiple-choice",
    prompt: "How should an unresolved source conflict be reported?",
    options: [
      "Preserve the discrepancy and state a follow-up",
      "Average the numbers without explanation",
      "Delete the less convenient source",
      "Call both values verified",
    ],
    answer: "Preserve the discrepancy and state a follow-up",
    explanation: "An explicit unresolved difference is more accurate than an unsupported reconciliation.",
  },
  {
    type: "multiple-choice",
    prompt: "What is an appropriate privacy practice for a budgeting assignment?",
    options: [
      "Use fictional inputs when possible and avoid collecting unnecessary account details",
      "Require recovery phrases",
      "Publish names with balances",
      "Store all account numbers in the report",
    ],
    answer: "Use fictional inputs when possible and avoid collecting unnecessary account details",
    explanation: "The learning objective rarely requires identifying details or credentials; data minimization protects learners.",
  },
  {
    type: "short-answer",
    prompt: "Name one item a decision framework should state before comparing options.",
    answer: "goal",
    explanation: "Acceptable answers include the goal, period, criteria, evidence, decision owner, assumptions, or limitations.",
  },
];

export const authoredHouseholdCapstonePrinciplesLesson = {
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
