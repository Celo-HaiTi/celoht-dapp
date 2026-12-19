import type { LessonPage, LessonQuestion } from "./lessons.ts";

const references = [
  {
    id: "cfpb-your-money-your-goals-capstone",
    title: "Your Money, Your Goals toolkit",
    publisher: "Consumer Financial Protection Bureau",
    url: "https://www.consumerfinance.gov/consumer-tools/educator-tools/your-money-your-goals/toolkit/",
    accessedAt: "2026-12-19",
  },
  {
    id: "fdic-money-smart-capstone",
    title: "Money Smart",
    publisher: "Federal Deposit Insurance Corporation",
    url: "https://www.fdic.gov/consumer-resource-center/money-smart",
    accessedAt: "2026-12-19",
  },
];

const lessonId = "household-budget-design-chapter-12-lesson-1";

const pages: LessonPage[] = [
  {
    id: "",
    title: "Define the decision before building a capstone",
    editorialStatus: "research_completed",
    learningObjectives: [
      "State a bounded household-budget question and decision period.",
      "Separate description, calculation, and personal choice.",
      "Identify the learner, evidence, and limits relevant to a budget analysis.",
    ],
    paragraphs: [
      "A capstone begins with a question that can be answered from the information available. “Improve this family's finances” is too broad: it does not define whose decision is being studied, what period matters, or what evidence is relevant. A bounded question might ask whether a fictional household's dated income covers its listed obligations during the next four weeks, or how a changed utility estimate affects a monthly plan. These questions invite calculation and evidence review without pretending that one worksheet can decide what a real family should value.",
      "Define the decision owner, time horizon, currency, household scope, and purpose before collecting amounts. A monthly budget and a two-week cash-flow calendar answer different questions. A monthly total may show that planned resources exceed listed expenses while a calendar reveals that rent is due before income arrives. State whether the assignment studies a plan, posted transactions, or a scenario. Do not mix planned and actual amounts without labels. If the case concerns a fictional household, say so plainly and do not imply that its figures represent a typical family or a guaranteed outcome.",
      "Separate three kinds of statement. A description reports what a source records, such as a due date on a bill. A calculation applies a stated method to supplied values. A decision weighs options, priorities, and consequences for the people affected. Arithmetic can establish a balance under assumptions; it cannot determine which family need should be sacrificed or which trade-off is fair. The Consumer Financial Protection Bureau's Your Money, Your Goals toolkit offers educational tools for conversations about spending, goals, income, bills, savings, and debt. Its tools structure inquiry; they are not individualized advice or a substitute for current account records.",
      "Write a scope note that includes the question, people represented, period, units, and excluded issues. For example, an educational exercise may omit taxes, benefits, shared debts, or irregular medical costs because the case does not provide verified values. Mark those as unknown rather than silently treating them as zero. A capstone is stronger when it admits what it cannot resolve. Readers should be able to tell exactly which conclusion follows from the case and which decisions remain with the household.",
      "A useful scope note also prevents the assignment from drifting into a different task midway through. If the original question concerns the next four weeks, a conclusion about long-term wealth or creditworthiness would require a different horizon and additional evidence. Keep recommendations separate from findings and avoid using a family's spending categories as moral labels. State who could be affected by an option, but do not assume that one learner has authority to make that decision for everyone represented.",
    ],
    exercise: "Write one bounded question for a fictional household budget. Include the period and name one issue the supplied information cannot answer.",
    references,
  },
  {
    id: "",
    title: "Build an evidence map and define key variables",
    editorialStatus: "research_completed",
    learningObjectives: [
      "Classify each input by source and status.",
      "Distinguish a budget, tracker, and dated cash-flow record.",
      "Identify missing evidence without inventing values.",
    ],
    paragraphs: [
      "An evidence map connects every important number to its source, date, period, unit, and status. An income estimate from a household interview is not the same as a deposited amount on an account record. A bill's stated due date is not proof that payment cleared. Label each value as documented, estimated, pending, or unknown and preserve the source that supports the label. If evidence conflicts, record both entries and a follow-up question rather than selecting whichever amount makes the plan appear balanced.",
      "Choose records to match the question. A budget records intended income and uses over a defined period. A spending tracker organizes actual transactions. A bill calendar places expected obligations and resources on dates. The CFPB toolkit includes separate tools for tracking income and bills, getting through the month, dealing with debt, and setting goals. That separation matters: a monthly budget does not verify a payment, and a transaction list does not by itself show whether future obligations are affordable. Use the smallest set of records that answers the question, then explain any missing piece.",
      "Define variables before calculation. “Income” might mean gross pay, take-home pay, or funds actually available in an account; these are not interchangeable. “Expense” may refer to a planned cost, a bill due, or a posted transaction. State whether transfers between a household's own accounts are excluded from both income and spending to avoid double counting. Keep currency consistent and record conversion assumptions if the case includes more than one currency. Name the date range and the rule used to assign a transaction to it.",
      "A good evidence map also distinguishes recurring from irregular events and known amounts from forecasts. A seasonal school cost may be predictable even if it is not monthly. A variable electricity bill may have a recent amount but no guarantee that the next bill will match. Write the range or uncertainty when the source supports one; do not manufacture a precise forecast. FDIC's Money Smart program provides financial education and banking-learning resources, while product terms and protections still depend on the actual institution and applicable jurisdiction. Official education material helps frame questions; personal records establish the case inputs.",
      "For an auditable submission, retain a short source log rather than pasting sensitive documents into the report. Record the publisher, document title, date checked, relevant page or field, and what claim it supports. If a date or term cannot be confirmed, identify the missing check. This lets another learner review the method without collecting private account information or mistaking a public lesson resource for evidence about an individual's finances.",
    ],
    tables: [{
      title: "Evidence map for a fictional budget",
      headers: ["Input", "Source and date", "Status", "Question to verify"],
      rows: [
        ["Pay amount", "Pay record for the stated period", "Documented", "Is it take-home pay?"],
        ["Rent", "Lease or current bill", "Documented", "What date is payment due?"],
        ["Utility estimate", "Prior bill", "Estimate", "Could usage or rate change?"],
        ["Medical cost", "No current record supplied", "Unknown", "What evidence is needed?"],
      ],
    }],
    exercise: "Choose four fictional budget inputs and record a source, date, period, and status for each. Leave unsupported values marked unknown.",
    references,
  },
  {
    id: "",
    title: "Worked application: monthly balance and timing",
    editorialStatus: "research_completed",
    learningObjectives: [
      "Reconcile a fictional monthly plan using explicit assumptions.",
      "Distinguish monthly sufficiency from date-specific cash availability.",
      "Explain how a delayed deposit changes a scenario.",
    ],
    paragraphs: [
      "Consider a fictional household with $3,000 of stated take-home resources for a 30-day planning period. Listed uses are rent $1,050, utilities $220, food $540, transportation $280, health costs $180, minimum debt payments $160, and a planned periodic-cost reserve of $180. The total is $2,610, so the arithmetic remainder is $390: $3,000 − $2,610. This result is valid only for the supplied categories and period. It does not show whether every bill is current, whether the reserve is already saved, or whether the household has additional needs omitted from the case.",
      "Now inspect timing. Assume opening available funds are $500, a $1,200 deposit is expected on day 5, and a $1,800 deposit is expected on day 20. Rent is due on day 1. The month-end equation still balances, but the case has a date-one gap: $500 is $550 short of the listed $1,050 rent amount before later resources arrive. That is a timing observation, not a recommendation to miss, delay, or alter a real payment. The exercise lacks account terms, late-fee rules, other obligations, and the household's available options.",
      "Test one clearly labeled scenario: the first deposit arrives on day 8 rather than day 5. The expected deposit is not available on days 5 through 7 in that scenario. If another listed bill falls during those dates, the learner should add it to the dated ledger and recalculate the running balance. Do not subtract the deposit before its assumed date. If an expense is already included in the monthly total, do not count it a second time when moving it onto the calendar. Show the opening balance, each dated inflow and outflow, and the resulting balance after each event.",
      "The monthly remainder and the timing gap answer different questions. The $390 is an end-of-period result under the listed monthly inputs; the $550 date-one gap is a short-term difference between opening funds and rent. Neither number proves that the family is financially secure or in crisis. A careful report states the assumptions, checks the date and source of each input, and identifies missing facts. The CFPB's cash-flow and bill-calendar tools are examples of ways to organize dated amounts, not a guarantee that an account will process a transaction on a particular date.",
      "A reviewer should be able to reproduce the case without inferring the sign convention or event order. Write balances after each dated event and indicate whether the opening amount is verified or merely supplied for the exercise. If the $180 periodic-cost reserve is a plan rather than an existing account balance, describe it as an allocation. Do not count it as cash already available for rent. This distinction keeps the same dollar from being treated as both saved and spent.",
    ],
    formulas: [{
      expression: "Period remainder = stated resources − listed uses",
      explanation: "Use the same period and currency for both sides. A positive remainder does not prove that all obligations or timing needs are included.",
      variables: [
        { symbol: "stated resources", meaning: "The case's explicitly defined available or expected resources for the period." },
        { symbol: "listed uses", meaning: "The included expenses and allocations, each counted once." },
      ],
      workedCalculation: "$3,000 − ($1,050 + $220 + $540 + $280 + $180 + $160 + $180) = $390.",
    }],
    examples: [{
      title: "Two checks on one fictional plan",
      illustrative: true,
      steps: [
        "Sum the seven listed uses to get $2,610.",
        "Subtract from stated period resources: $3,000 − $2,610 = $390.",
        "Compare date-one opening funds of $500 with rent of $1,050: $500 − $1,050 = −$550.",
        "Move the first expected deposit from day 5 to day 8 only in the stress scenario.",
        "Recalculate each dated balance; keep assumptions and omitted information visible.",
      ],
      conclusion: "A positive monthly remainder can coexist with a temporary timing gap; the case does not prescribe a real household action.",
    }],
    exercise: "Verify both calculations, then add a fictional $90 bill due on day 6. Explain which result changes and what additional information is still unknown.",
    references,
  },
  {
    id: "",
    title: "Practical exercise: present a reproducible analysis",
    editorialStatus: "research_completed",
    learningObjectives: [
      "Prepare a source-linked, dated budget summary.",
      "Check arithmetic and transaction classifications.",
      "Report uncertainty and alternative scenarios.",
    ],
    paragraphs: [
      "Create a fictional household case with no real names, account numbers, addresses, or private credentials. State the planning question and choose a period appropriate to it. Include a small set of income events, essential costs, irregular costs, and one unknown input. The goal is not to imitate a particular family's life; it is to practice a method another learner can reproduce. Label all supplied amounts fictional, identify the currency, and state whether income is gross, net, or assumed available.",
      "Build two linked records. The period budget lists each planned resource and use once, with a subtotal and remainder. The cash-flow calendar lists dated events in chronological order and carries a running balance from a stated opening amount. For every line, note source, date, and status. A planned transfer to savings is an allocation, not proof that the money has already reached a separate account. A pending card authorization is not necessarily a final posted transaction. These distinctions prevent the summary from turning intentions into facts.",
      "Check the arithmetic independently. Re-add each subtotal, verify signs and units, and compare the monthly categories with the dated events. Look for an omitted irregular cost, a repeated transfer, or a bill assigned to the wrong period. Then alter one assumption in a scenario, such as a deposit date or a utility estimate, and recalculate only the values affected by that change. Keep the baseline visible so a reader can compare it with the scenario. Do not describe a stress case as a prediction.",
      "Write a short report with four parts: the bounded question, what the evidence supports, the calculation or comparison, and the remaining uncertainty. A source should support the specific statement attached to it; a general educational page does not verify a case-specific bill or income amount. The CFPB's Your Money, Your Goals toolkit offers a collection of learning and conversation tools, and FDIC Money Smart provides financial education. Neither establishes the terms of a specific person's product, local eligibility, tax treatment, or legal rights. Identify an authoritative local source or qualified professional when the assignment reaches those questions.",
      "Before submission, have a second learner recompute one subtotal and trace one input to its stated source. Record disagreements rather than quietly changing the result. If a worksheet contains estimates, preserve their labels in the final summary. The reader should not have to guess whether an amount is current, expected, posted, or illustrative. A concise report that leaves a question unresolved is preferable to a polished answer that hides a missing bill or an unverified assumption.",
    ],
    examples: [{
      title: "Capstone audit sequence",
      illustrative: true,
      steps: [
        "Write the question, period, currency, and scope.",
        "Attach a source and status to every fictional input.",
        "Recalculate period totals and dated running balances independently.",
        "Test one changed assumption while retaining the baseline.",
        "State what is supported, what is unknown, and the next verification step.",
      ],
      conclusion: "A reproducible explanation is more useful than a confident conclusion unsupported by the case.",
    }],
    exercise: "Submit a one-page fictional budget and cash-flow analysis with a baseline, one scenario, source/status notes, verified totals, and two explicit limitations.",
    references,
  },
  {
    id: "",
    title: "Review limitations and defend a proportionate conclusion",
    editorialStatus: "research_completed",
    learningObjectives: [
      "Distinguish a verified result from an assumption or recommendation.",
      "Identify privacy, fairness, and jurisdictional limits.",
      "Use a rubric to review a household-budget capstone.",
    ],
    paragraphs: [
      "A final analysis should not overclaim. A spreadsheet can add listed values, compare dates, and test a hypothetical change. It cannot establish that the input set is complete, that a household's goals are appropriate, or that a particular choice is best for every person involved. A positive remainder is not automatically disposable income: the case may omit medical needs, dependent care, taxes, arrears, or shared obligations. A negative dated balance is a signal to ask what facts or options are missing, not permission to make assumptions about what the household should do.",
      "Review the provenance of each conclusion. Can another learner trace a number to a dated source or to an explicit fictional assumption? Can they reproduce the equation and see which costs were excluded? Are planned, estimated, pending, and posted values kept distinct? If a source is old, broad, or from a different jurisdiction, is that scope made clear? The CFPB and FDIC materials cited here are United States educational resources. Learners elsewhere should consult current local consumer-protection, banking, tax, and social-support authorities for rules that apply to them.",
      "Protect dignity and privacy throughout the exercise. Financial hardship is not evidence of poor character, and a simple budget should not be used to shame a household or infer intent. Collect only data necessary for the learning objective; fictional cases are usually enough. If a real person volunteers sensitive details, do not copy credentials, full account identifiers, or unnecessary personal records into a classroom assignment. A learner should be able to complete the academic task without disclosing private financial information.",
      "Use a clear review rubric: scope is bounded; sources and dates are traceable; units and statuses are defined; arithmetic is reproducible; the scenario changes only stated assumptions; risks and omissions are visible; privacy is protected; and the conclusion remains within the evidence. A reviewer can identify an error or request stronger evidence without pretending to provide individualized financial advice. Mark unresolved questions openly and record what source or professional could answer them. A disciplined limitation is part of academic quality, not a defect to conceal.",
      "The final reflection should name one limitation that could materially change the answer and describe a reasonable way to check it. For example, a missing due date can change a dated balance even when the monthly total stays constant. Do not claim that a single worked example proves the method will fit every household, income pattern, banking arrangement, or country. Academic rigor comes from making the logic inspectable and proportionate, not from making the conclusion sound certain.",
    ],
    exercise: "Peer-review a fictional capstone using the eight-point rubric. Identify one supported finding, one unsupported claim, and one specific evidence request.",
    references,
  },
];

const questions: Omit<LessonQuestion, "id">[] = [
  {
    type: "multiple-choice",
    prompt: "Which question is best bounded for a household-budget capstone?",
    options: [
      "How can this family improve everything?",
      "Do listed resources cover specified obligations during a defined four-week period?",
      "Which household is financially responsible?",
      "What will every expense be next year?",
    ],
    answer: "Do listed resources cover specified obligations during a defined four-week period?",
    explanation: "A bounded question identifies a period and evidence that can be examined without judging a household or forecasting unsupported outcomes.",
  },
  {
    type: "multiple-choice",
    prompt: "What does a budget primarily record?",
    options: ["Planned income and uses for a defined period", "Only posted transactions", "Only future bill due dates", "Verified legal rights"],
    answer: "Planned income and uses for a defined period",
    explanation: "A budget is a plan; trackers and calendars organize different evidence and timing questions.",
  },
  {
    type: "multiple-choice",
    prompt: "How should an unsupported medical-cost input be treated?",
    options: ["As zero", "As a guessed precise amount", "As unknown, with an evidence follow-up", "As proof of a surplus"],
    answer: "As unknown, with an evidence follow-up",
    explanation: "Unknown values should remain visible rather than being silently converted into zero or invented precision.",
  },
  {
    type: "number",
    prompt: "The case lists $3,000 resources and $2,610 uses. What is the period remainder?",
    answer: 390,
    explanation: "$3,000 − $2,610 = $390 under the listed assumptions.",
  },
  {
    type: "number",
    prompt: "Opening funds are $500 and rent due is $1,050. What is the date-one difference?",
    answer: -550,
    explanation: "$500 − $1,050 = −$550; this is a timing gap in the fictional case, not a recommendation.",
  },
  {
    type: "true-false",
    prompt: "A positive monthly remainder proves that all bills can be paid on their due dates.",
    answer: false,
    explanation: "Monthly totals do not establish date-specific availability; a dated cash-flow view may reveal timing gaps.",
  },
  {
    type: "true-false",
    prompt: "An expected deposit should be recorded as available before its assumed date in a cash-flow calendar.",
    answer: false,
    explanation: "A dated analysis should place the expected inflow on its stated date and label the assumption.",
  },
  {
    type: "multiple-choice",
    prompt: "What is the best treatment for a changed deposit date in a stress scenario?",
    options: [
      "Replace the baseline without noting the change",
      "Change only the stated assumption, recalculate affected dates, and retain the baseline",
      "Call the scenario a prediction",
      "Ignore bills that occur before the deposit",
    ],
    answer: "Change only the stated assumption, recalculate affected dates, and retain the baseline",
    explanation: "Keeping the baseline and isolating the changed assumption makes the scenario reproducible and conditional.",
  },
  {
    type: "multiple-choice",
    prompt: "What does a general financial-education toolkit verify about a particular household bill?",
    options: ["Its amount and due date", "That it has been paid", "Nothing case-specific; the actual bill or account record is needed", "That the household can afford it"],
    answer: "Nothing case-specific; the actual bill or account record is needed",
    explanation: "Education resources support learning methods but do not validate a person's transaction or product details.",
  },
  {
    type: "short-answer",
    prompt: "Name one item a reproducible capstone should state besides its conclusion.",
    answer: "assumption",
    explanation: "Acceptable items include its question, period, source, status, units, calculation, limitation, or verification step.",
  },
];

export const authoredHouseholdCapstoneFoundationsLesson = {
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
