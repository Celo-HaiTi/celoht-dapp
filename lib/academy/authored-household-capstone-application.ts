import type { LessonPage, LessonQuestion } from "./lessons.ts";

const references = [
  {
    id: "cfpb-your-money-your-goals-capstone-application",
    title: "Your Money, Your Goals toolkit",
    publisher: "Consumer Financial Protection Bureau",
    url: "https://www.consumerfinance.gov/consumer-tools/educator-tools/your-money-your-goals/toolkit/",
    accessedAt: "2026-12-19",
  },
  {
    id: "fdic-money-smart-capstone-application",
    title: "Money Smart",
    publisher: "Federal Deposit Insurance Corporation",
    url: "https://www.fdic.gov/consumer-resource-center/money-smart",
    accessedAt: "2026-12-19",
  },
];

const lessonId = "household-budget-design-chapter-12-lesson-3";

const pages: LessonPage[] = [
  {
    id: "",
    title: "Frame the case and classify its inputs",
    editorialStatus: "research_completed",
    learningObjectives: [
      "Define a bounded question for a fictional household case.",
      "Label values by source, period, and evidence status.",
      "Keep a budget plan distinct from account balances and transactions.",
    ],
    paragraphs: [
      "This worked application uses a fictional household and invented amounts to demonstrate a reproducible method. The question is deliberately narrow: under the supplied assumptions, what does a 30-day plan show about listed resources, listed uses, and the timing of selected bills? It does not ask whether a real household is responsible, whether its spending is typical, or which personal choice it should make. The CFPB's Your Money, Your Goals toolkit organizes financial conversations and offers separate tools for income, bills, cash flow, savings, and debt. That structure is useful for defining the analysis, but the toolkit does not verify the fictional values used here.",
      "Start with a case register. Record the period, currency, household scope, question, and whether each figure is actual, expected, planned, estimated, or unknown. A take-home pay amount expected on a future date is not the same as a deposit already received. A planned savings allocation is not proof of money held in an account. A bill amount copied from a current statement may support that statement's amount and due date, but it does not prove that the bill was paid. Keeping these statuses visible prevents the worksheet from turning assumptions into facts as the arithmetic develops.",
      "For this case, assume opening available funds of $500, expected take-home deposits of $1,200 on day 5 and $1,800 on day 20, and a 30-day planning period. Listed uses are rent $1,050, utilities $220, food $540, transportation $280, health costs $180, minimum debt payments $160, and a planned periodic-cost allocation of $180. These are supplied case inputs, not verified claims about actual people or prices. The allocation is counted as a planned use in the monthly budget; it must not also be treated as money already available for another bill unless the case says where it is held.",
      "The evidence map should record a source or label for every input. In a real analysis, current statements, agreements, pay records, or account history might support different fields; each source has a limited scope. A general educational resource can teach learners how to organize a bill calendar, but it cannot establish a particular due date, account balance, fee, benefit, or legal right. The FDIC's Money Smart program provides financial-education resources; product conditions and applicable protections still require current, jurisdiction-specific verification. Here, all numbers remain explicitly fictional so the learner can focus on method without submitting private documents.",
      "Before calculation, note omitted information. The case does not specify taxes beyond the stated take-home figures, other household members, irregular obligations beyond the listed allocation, account holds, pending transactions, bill grace periods, or the location and accessibility of any reserve. Do not silently fill these gaps with zero. A useful case register includes a short “not supplied” field and a question that would resolve each material gap. This approach makes the answer honest and reusable: a second learner can distinguish given values from conclusions and can identify exactly what additional evidence would be required for a real decision.",
    ],
    tables: [{
      title: "Fictional case input register",
      headers: ["Input", "Amount or date", "Status", "Interpretation limit"],
      rows: [
        ["Opening funds", "$500 on day 1", "Supplied assumption", "Not an independently verified balance"],
        ["First deposit", "$1,200 on day 5", "Expected", "Not available before its assumed date"],
        ["Second deposit", "$1,800 on day 20", "Expected", "Recurrence is not established"],
        ["Periodic-cost allocation", "$180", "Planned use", "Not proof of an existing reserve"],
      ],
    }],
    exercise: "Choose three case inputs and state their source or supplied status, period, and one limitation.",
    references,
  },
  {
    id: "",
    title: "Reconcile the monthly plan without double counting",
    editorialStatus: "research_completed",
    learningObjectives: [
      "Sum listed uses and calculate a conditional period remainder.",
      "Apply a consistent rule for transfers and planned allocations.",
      "Explain what a monthly balance does and does not establish.",
    ],
    paragraphs: [
      "The monthly calculation begins by confirming that resources and uses refer to the same 30-day period and currency. Under the case assumptions, the two expected deposits total $3,000. The seven listed uses total $2,610: $1,050 + $220 + $540 + $280 + $180 + $160 + $180. Subtracting uses from resources gives a conditional remainder of $390. The result is arithmetic over the supplied categories; it is not proof that all household obligations are included, that expected deposits will arrive, or that $390 is available on every date. Write the formula and preserve the input list so another learner can reproduce the answer.",
      "Classify each row before summing. The rent, utilities, food, transport, health, and debt figures are presented as listed uses for this exercise. The periodic-cost reserve is a planned allocation, not an actual transaction. If a budget counts that allocation as a use, do not subtract it again when it is transferred to a separate savings account. If instead the worksheet is tracking actual spending, the transfer may need a distinct treatment so it is not confused with consumption. State the accounting convention and use it consistently. Changing the convention mid-calculation can create a false shortfall or make the remaining amount appear larger than it is.",
      "The learner should also decide how the case treats transfers between accounts owned by the same household. They are generally not new income merely because money moves between accounts; counting the same transfer as both an inflow and an expense can inflate totals. However, the assignment may track account-level cash availability, where a transfer's date and destination matter. These are different views. A period budget summarizes planned resources and uses; an account ledger records transactions; a cash-flow schedule tracks date-specific availability. The CFPB toolkit offers distinct resources for spending tracking, bill calendars, and cash-flow planning, reinforcing that one worksheet need not answer every question.",
      "Write the finding narrowly: “Under the stated 30-day assumptions, listed resources total $3,000, listed uses total $2,610, and the arithmetic remainder is $390.” Avoid replacing that with “the household can save $390” or “the household has $390 available,” because those claims require evidence about omitted costs, deposit certainty, account access, and timing. If a category is unknown, name it. If the task requires a revised estimate, show the range or an explicit alternative input rather than inserting an unsupported value. A precise equation can coexist with uncertainty about what belongs in it.",
      "A second-person check improves reproducibility. Ask a reviewer to recompute the seven listed uses independently, verify that each item appears once, and confirm the period and units. The reviewer should check whether planned savings is treated as an allocation or an existing balance, whether debt minimums are included, and whether any opening balance has been confused with monthly income. Record corrections rather than hiding them. A clean arithmetic check shows that the method was applied consistently; it does not certify that the supplied assumptions describe a real household or that a particular financial choice is appropriate.",
    ],
    formulas: [{
      expression: "Conditional period remainder = stated period resources − listed period uses",
      explanation: "This result depends on the defined period, currency, categories, and supplied assumptions. It is not a forecast or a statement of date-specific availability.",
      variables: [
        { symbol: "period resources", meaning: "The case's expected deposits totaling $3,000 for the defined 30-day period." },
        { symbol: "listed uses", meaning: "The seven supplied uses totaling $2,610, each counted once." },
      ],
      workedCalculation: "$3,000 − ($1,050 + $220 + $540 + $280 + $180 + $160 + $180) = $390.",
    }],
    exercise: "Recalculate the period remainder if the utility estimate is $250. Identify the changed input and one conclusion the calculation still cannot support.",
    references,
  },
  {
    id: "",
    title: "Build a dated cash-flow view and stress one assumption",
    editorialStatus: "research_completed",
    learningObjectives: [
      "Calculate running balances in event-date order.",
      "Distinguish a monthly remainder from short-term cash availability.",
      "Test one delayed-deposit scenario without presenting it as a prediction.",
    ],
    paragraphs: [
      "A dated cash-flow schedule answers a different question from the monthly total: what balance results after each listed event under the case assumptions? Begin with the supplied $500 opening funds on day 1. Rent of $1,050 is due that day, producing a conditional balance of negative $550 before any later deposit. If the expected $1,200 deposit arrives on day 5, the running amount becomes $650. If the expected $1,800 deposit arrives on day 20, it becomes $2,450 before any additional dated uses. These balances are not bank statements; they are arithmetic over an illustrative sequence that leaves many real-world events unspecified.",
      "Add expenses to the calendar on their assumed due or occurrence dates, not simply as a monthly total. The case does not provide dates for utilities, food, transportation, health costs, debt payments, or the periodic-cost allocation. Therefore, a complete event-by-event ending balance cannot be calculated without inventing timing. Mark those rows “date not supplied” and request the missing information. Do not place all of them at month end merely because that makes the calendar easier. The CFPB's bill-calendar and cash-flow tools can help learners organize dated inputs, but they do not prove when a specific institution will post or clear a transaction.",
      "Now test one changed assumption while retaining the baseline. In Scenario A, move only the first expected deposit from day 5 to day 8. The $1,200 is not included in the running balance for days 5, 6, or 7 under that scenario. If another obligation falls before day 8, its effect must be inserted on its date and the running amount recalculated. Keep the second deposit date and all other assumptions fixed. The resulting comparison identifies sensitivity to this one timing input; it does not estimate the probability of delay or assert that a real deposit will arrive late.",
      "Compare the two views carefully. The monthly calculation still shows a $390 remainder because total listed deposits and uses did not change. The dated schedule shows a $550 gap against rent on day 1 before later resources arrive. These statements can both be true: the month-end arithmetic does not establish that funds are available when an obligation is due. Conversely, a negative intermediate balance in this fictional schedule does not prove that a real bill will be missed, because the case lacks other resources, account arrangements, payment terms, and household choices. The report should avoid turning an illustrative balance into a directive.",
      "A scenario log makes the analysis reproducible. State the baseline value, the changed value, the reason for testing it, and which outputs were recalculated. Note that only one input changed. If multiple dates or amounts change together, identify the combined assumptions and explain why. Do not add probabilities unless a defensible dataset and method support them. The FDIC and CFPB educational materials are useful for teaching financial concepts and structured exercises; neither replaces current institution records, local rules, or personalized professional judgment for an actual household.",
    ],
    tables: [{
      title: "Selected event balances in the fictional baseline",
      headers: ["Day", "Event", "Change", "Running amount"],
      rows: [
        ["1", "Opening funds", "+$500", "$500"],
        ["1", "Rent due", "−$1,050", "−$550"],
        ["5", "Expected deposit", "+$1,200", "$650"],
        ["20", "Expected deposit", "+$1,800", "$2,450"],
      ],
    }],
    exercise: "Move the first deposit to day 8. State which days change, what remains unchanged, and what missing dated inputs prevent a complete cash-flow conclusion.",
    references,
  },
  {
    id: "",
    title: "Compare conditional options with consistent criteria",
    editorialStatus: "research_completed",
    learningObjectives: [
      "Compare two options against the same case baseline.",
      "Separate a numerical difference from a personal recommendation.",
      "Identify the information needed to interpret an option.",
    ],
    paragraphs: [
      "Suppose the fictional exercise asks learners to compare the $180 planned periodic-cost allocation with a one-period alternative of $120. Option A keeps the $180 allocation, so the baseline listed uses remain $2,610 and the period remainder is $390. Option B reduces that planned allocation by $60, so listed uses become $2,550 and the conditional remainder is $450. The arithmetic difference is $60. It is not new income, evidence that the lower allocation is sufficient, or a recommendation to reduce a real person's savings.",
      "A fair comparison keeps the period, currency, categories, and calculation rule constant. The only changed value should be the allocation. If Option B also changes a bill date, food amount, or deposit estimate, the learner can no longer attribute the entire $60 difference to one input. Record the baseline and both options side by side, show the calculation, and describe exactly what changed. This “one variable at a time” approach is a teaching device for understanding sensitivity, not a claim that real household factors are independent.",
      "Apply the same criteria to each option. For example, compare the period remainder and identify whether each option includes the same essential categories. Separately ask whether either option answers a timing question: because no new information changes opening funds or the rent date, the day-one $550 difference remains unchanged in this scenario. Do not imply that changing a planned monthly allocation necessarily makes cash accessible before rent is due. The case does not say where the allocation is held, whether it has already been saved, or what transaction timing applies.",
      "Before interpreting the result, ask what evidence and goals are missing. Is the $180 amount an agreed target or only a worksheet placeholder? Are periodic expenses documented, and when do they occur? Is there an existing reserve, and is it accessible without fees or restrictions? Which household members are affected, and who has authority to decide? General financial education can help learners formulate these questions, but the CFPB toolkit and FDIC Money Smart materials cannot answer them for a particular account or family. Avoid presenting a mathematically larger remainder as proof of a better outcome.",
      "A neutral comparison might state: “Under the supplied assumptions, reducing the planned allocation from $180 to $120 increases the listed period remainder from $390 to $450, while the stated day-one rent comparison is unchanged.” Then identify the principal limitation: the case lacks dated costs, verified account availability, and a household-selected goal for the allocation. This conclusion is more useful than ranking the options without context. It gives the reader a reproducible finding and a next evidence question while leaving personal priorities with the people affected.",
    ],
    examples: [{
      title: "One-input comparison",
      illustrative: true,
      steps: [
        "Keep stated resources fixed at $3,000 and all other uses fixed.",
        "Option A lists a $180 allocation: $3,000 − $2,610 = $390.",
        "Option B lists a $120 allocation: $3,000 − $2,550 = $450.",
        "Report the conditional $60 difference; do not call it a recommendation.",
        "Keep the $500 opening funds and $1,050 day-one rent comparison separate.",
      ],
      conclusion: "The monthly arithmetic changes by $60; the case supplies no basis to decide which allocation a household should choose.",
    }],
    exercise: "If the alternative allocation is $150, calculate the revised remainder and name one non-arithmetic fact needed to interpret it.",
    references,
  },
  {
    id: "",
    title: "Present a reproducible finding and an evidence request",
    editorialStatus: "research_completed",
    learningObjectives: [
      "Write a conclusion limited to supplied evidence.",
      "Separate calculations, scenario assumptions, and unknowns.",
      "Apply privacy and review safeguards to a financial case.",
    ],
    paragraphs: [
      "A concise case memo should separate the question, supplied inputs, method, results, limitations, and next evidence request. For this example, the supported monthly finding is that $3,000 of stated expected resources minus $2,610 of listed uses gives a conditional remainder of $390. The dated observation is that $500 of supplied opening funds is $550 below the $1,050 rent due on day 1, before later expected deposits. These are separate calculations with different time scopes. Neither establishes the complete state of a household's finances or predicts whether a payment will be made.",
      "Keep evidence status visible in the final table. Label deposits expected, opening funds supplied, bills listed, and the reserve amount planned. Show that utilities and several other uses lack dates. State that the case excludes other possible obligations and does not establish account access, processing times, fees, or applicable rules. When these missing details could materially change the interpretation, do not describe the memo as a complete affordability assessment. Ask for the specific document or date that would resolve the uncertainty, rather than requesting broad personal financial records.",
      "A responsible reviewer can test reproducibility without endorsing a household decision. Ask the reviewer to check one source label, recompute the $2,610 use total, verify the $390 remainder, inspect the event order, and confirm that Scenario A changes only the first deposit date. Record corrections and unresolved questions. The CFPB toolkit and FDIC Money Smart resources are references for financial education and learning design; they are not independent review of this lesson, legal advice, or confirmation that the invented scenario fits every jurisdiction. Cite them only for the educational framing they actually support.",
      "Protect privacy while conducting the exercise. Use invented case details unless real information is truly necessary and handled through an authorized, secure process. Do not request passwords, recovery phrases, full account numbers, or unnecessary identifying documents. Remove personal identifiers from any permitted educational sample. Avoid stigmatizing descriptions such as “irresponsible” or “bad with money”; the worksheet does not establish why a shortfall exists or which options are available. If multiple people are represented, acknowledge that their needs may differ and do not infer consent from a spreadsheet.",
      "The final paragraph should say what the analysis cannot answer and what should happen next in the learning task. For example: “The supplied figures show a conditional $390 monthly remainder and a day-one timing gap under the stated assumptions. Dates for several bills and verified account availability are missing; obtain those case inputs before extending the analysis.” This phrasing does not prescribe a real payment action. It states a reproducible finding, preserves uncertainty, and names a limited evidence request. A capstone is ready for human review when its calculations and sources can be checked, not when it claims certainty or professional approval.",
    ],
    exercise: "Write a two-part memo: one sentence with a supported result and one with the main limitation and evidence needed next.",
    references,
  },
];

const questions: Omit<LessonQuestion, "id">[] = [
  {
    type: "multiple-choice",
    prompt: "What is the monthly remainder in the stated baseline case?",
    options: ["$90", "$390", "$550", "$2,610"],
    answer: "$390",
    explanation: "The listed uses total $2,610; $3,000 in stated resources minus $2,610 equals a conditional $390 remainder.",
  },
  {
    type: "multiple-choice",
    prompt: "What does the day-one rent calculation show?",
    options: [
      "A $550 difference between supplied opening funds and rent due",
      "That rent is paid",
      "That the household must borrow",
      "That the monthly budget is necessarily negative",
    ],
    answer: "A $550 difference between supplied opening funds and rent due",
    explanation: "$500 opening funds minus $1,050 rent equals negative $550 before later expected deposits; it does not prescribe an action.",
  },
  {
    type: "number",
    prompt: "What is the total of the seven listed uses in the baseline?",
    answer: 2610,
    explanation: "$1,050 + $220 + $540 + $280 + $180 + $160 + $180 = $2,610.",
  },
  {
    type: "number",
    prompt: "If the $180 planned allocation is changed to $120, what is the conditional period remainder?",
    answer: 450,
    explanation: "Listed uses decrease by $60 to $2,550; $3,000 − $2,550 = $450.",
  },
  {
    type: "true-false",
    prompt: "The $390 monthly remainder proves that $390 is available on every bill due date.",
    answer: false,
    explanation: "Monthly totals do not establish date-specific availability; the schedule needs dated inflows and uses.",
  },
  {
    type: "multiple-choice",
    prompt: "How should the delayed-deposit scenario be recorded?",
    options: [
      "Change only the stated deposit date and retain the baseline for comparison",
      "Replace every baseline input without noting it",
      "Call the delay a prediction",
      "Assume all undated bills occur after the deposit",
    ],
    answer: "Change only the stated deposit date and retain the baseline for comparison",
    explanation: "Isolating the changed assumption makes its conditional effect reproducible and avoids disguising a scenario as a forecast.",
  },
  {
    type: "multiple-choice",
    prompt: "What can a general educational toolkit establish about a specific bill?",
    options: [
      "Its amount and payment status",
      "That it is legally owed",
      "Nothing case-specific; a current bill or account record is needed",
      "That the household can afford it",
    ],
    answer: "Nothing case-specific; a current bill or account record is needed",
    explanation: "Education resources explain methods but do not validate an individual's bill, transaction, account, or legal position.",
  },
  {
    type: "true-false",
    prompt: "A planned reserve allocation is automatically an existing, accessible account balance.",
    answer: false,
    explanation: "A plan is not evidence that money has been transferred, remains in an account, or is accessible.",
  },
  {
    type: "multiple-choice",
    prompt: "Which method makes a two-option comparison easiest to reproduce?",
    options: [
      "Keep all baseline inputs fixed and identify the one changed value",
      "Change several categories without documenting them",
      "Compare different periods and currencies",
      "Hide the baseline calculation",
    ],
    answer: "Keep all baseline inputs fixed and identify the one changed value",
    explanation: "A consistent baseline and explicit changed input show what drives the calculated difference.",
  },
  {
    type: "short-answer",
    prompt: "Name one item a reproducible case memo should include besides its result.",
    answer: "limitation",
    explanation: "Acceptable answers include the question, inputs, source status, method, assumptions, limitation, or next evidence request.",
  },
];

export const authoredHouseholdCapstoneApplicationLesson = {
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
