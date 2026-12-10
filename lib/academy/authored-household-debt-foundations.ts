import type { LessonPage, LessonQuestion } from "./lessons.ts";

const savingsReferences = {
  toolkit: {
    id: "cfpb-savings-check-toolkit",
    title: "Your Money, Your Goals toolkit",
    publisher: "Consumer Financial Protection Bureau",
    url: "https://www.consumerfinance.gov/consumer-tools/educator-tools/your-money-your-goals/toolkit/",
    accessedAt: "2026-12-10",
  },
  savingsPlan: {
    id: "cfpb-savings-plan",
    title: "Savings plan",
    publisher: "Consumer Financial Protection Bureau",
    url: "https://files.consumerfinance.gov/f/documents/cfpb_your-money-your-goals_savings_plan_tool_2018-11_ADA.pdf",
    accessedAt: "2026-12-10",
  },
  cashFlow: {
    id: "cfpb-savings-cash-flow",
    title: "Creating a cash flow budget",
    publisher: "Consumer Financial Protection Bureau",
    url: "https://files.consumerfinance.gov/f/documents/cfpb_your-money-your-goals_cash_flow_budget_tool_2018-11_ADA.pdf",
    accessedAt: "2026-12-10",
  },
};

const debtReferences = {
  toolkit: {
    id: "cfpb-debt-toolkit",
    title: "Your Money, Your Goals toolkit: Dealing with Debt",
    publisher: "Consumer Financial Protection Bureau",
    url: "https://www.consumerfinance.gov/consumer-tools/educator-tools/your-money-your-goals/toolkit/",
    accessedAt: "2026-12-10",
  },
  debtLog: {
    id: "cfpb-debt-log",
    title: "Debt log",
    publisher: "Consumer Financial Protection Bureau",
    url: "https://files.consumerfinance.gov/f/documents/cfpb_your-money-your-goals_debt_log_tool_2018-11_ADA.pdf",
    accessedAt: "2026-12-10",
  },
  debtToIncome: {
    id: "cfpb-debt-to-income",
    title: "Debt-to-income calculator",
    publisher: "Consumer Financial Protection Bureau",
    url: "https://files.consumerfinance.gov/f/documents/cfpb_your-money-your-goals_debt_income_calc_tool_2018-11_ADA.pdf",
    accessedAt: "2026-12-10",
  },
  creditTerms: {
    id: "cfpb-credit-card-key-terms",
    title: "Credit cards key terms",
    publisher: "Consumer Financial Protection Bureau",
    url: "https://www.consumerfinance.gov/consumer-tools/credit-cards/answers/key-terms/",
    accessedAt: "2026-12-10",
    publishedAt: "2026-11-25",
  },
};

const savingsCheckId = "household-budget-design-chapter-5-lesson-5";
const savingsCheckPages: LessonPage[] = [
  {
    id: "",
    title: "Read a goal ledger without double-counting money",
    editorialStatus: "research_completed",
    learningObjectives: [
      "Distinguish a current balance, an assigned amount, a target, and a future contribution.",
      "Check the arithmetic of a purpose-based savings ledger.",
      "Explain why a planning target is not a universal reserve recommendation.",
    ],
    paragraphs: [
      "This knowledge check integrates the chapter's planning methods in one fictional case. It does not evaluate a real household or determine what a learner should save. A worksheet is useful when it separates four different quantities: the balance observed on a date, the portion assigned to a named purpose, the amount still needed to meet an estimate, and future contributions that have not yet occurred. Confusing these quantities can make a plan look funded when the money has already been committed to a bill or another goal.",
      "Suppose a fictional household records $740 in an account on the first day of a planning period. It identifies $260 for a scheduled utility bill, $100 for a separate short-term goal, and $180 already assigned to a school purchase. If all three designations are included in the observed $740, the amount not yet assigned is $200. The school amount is not subtracted a second time when calculating unassigned cash if the purpose ledger has already listed it as a designation.",
      "A second line records that the school purchase is estimated at $420, with a due date in six months. The $180 existing allocation leaves a $240 estimated gap. Dividing by six gives $40 per month under an equal contribution assumption. This calculation describes one schedule. It does not show that $40 is available each month, that the estimate will remain accurate, or that six contributions will happen on time.",
      "The savings-plan tools in the Consumer Financial Protection Bureau's Your Money, Your Goals toolkit help organize goals, balances, and action steps. A tool supports a conversation and recordkeeping; it does not supply a universal target or remove the need to verify local prices and account conditions. The fictional figures in this check are arithmetic inputs only. They are not recommended savings levels, benefit thresholds, investment assumptions, or evidence about actual products.",
      "Before interpreting the ledger, mark each amount as observed, designated, estimated, or planned. Then verify whether the designation has already been included in the balance. A clean ledger can show the same money in a total account balance and in a purpose breakdown, but the purpose lines must reconcile to the total rather than being added on top of it. If an amount is revised, record the date and reason so that a later reviewer can see which assumption changed. A reviewer can then reproduce the subtraction and detect whether a purpose was counted twice. If a number cannot be traced to a dated source, keep it visibly labeled as an estimate instead of implying that the ledger has independently verified it.",
    ],
    tables: [{
      title: "Fictional ledger check",
      headers: ["Line", "Amount", "Category"],
      rows: [
        ["Account balance on day one", "$740", "Observed"],
        ["Utility bill", "$260", "Designated"],
        ["Separate short-term goal", "$100", "Designated"],
        ["School purchase allocation", "$180", "Designated"],
        ["Amount not yet assigned", "$200", "Calculated remainder"],
      ],
    }],
    exercise: "Recreate the ledger in your own words. Label each amount, show the subtraction, and write one sentence explaining why planned future contributions are not current savings.",
    references: [savingsReferences.toolkit, savingsReferences.savingsPlan],
  },
  {
    id: "",
    title: "Check a contribution schedule against timing and evidence",
    editorialStatus: "research_completed",
    learningObjectives: [
      "Calculate an equal-period contribution from an estimated gap and deadline.",
      "Distinguish period totals from the dates when money is available.",
      "Name evidence that could change a savings estimate.",
    ],
    paragraphs: [
      "A correct division can still answer the wrong practical question if timing is ignored. The fictional school purchase is due in six months, so a $40 monthly contribution is a period average. It assumes there are six usable contribution dates before the due date and that the $180 already assigned remains available for that purchase. If the first contribution cannot occur until next month, or the purchase is due before the sixth payment, the schedule must use the actual number of remaining dates rather than the label “six months.”",
      "Cash-flow planning asks when an inflow arrives and when each bill or contribution is due. A period budget can show that income exceeds expenses over a month while a dated calendar reveals a shortfall before payday. The CFPB's cash-flow tool is designed to help organize dated income and expenses. In this exercise, the learner should not treat an average monthly income as though it were available on the first day of the month.",
      "Evidence may include a current school notice, a recent account balance, dates of expected income, and a record of expenses that compete for the same money. Each record has limits: a prior statement does not prove a future deposit date, and an estimate can expire or change. When an input is uncertain, make a range or scenario and label it. Do not select only the most favorable possibility and present it as a confirmed plan.",
      "Suppose the school estimate changes from $420 to $450 while the existing allocation remains $180 and six contribution periods remain. The remaining estimate is now $270, which gives $45 per period under an equal schedule. The amount rises by $5 because the target changed by $30. If only three periods remain, the same $270 gap would instead be $90 per period. The arithmetic is straightforward, but the household must still decide whether the resulting schedule fits available resources and competing priorities.",
      "The schedule should state its assumptions beside the result: estimated amount, current allocation, contribution dates remaining, and whether an existing balance can be accessed when needed. A planned transfer can fail or arrive late; a worksheet does not make it automatic. A review trigger might be a new invoice, a changed deadline, an income interruption, or a withdrawal. The point is not to predict every event but to make the plan revisable when credible information changes. When the trigger occurs, compare the new record with the prior source, update only the affected inputs, and preserve the date of the revision. This simple version history makes it easier to explain why an equal contribution changed without pretending the earlier estimate was a guarantee.",
    ],
    formulas: [{
      expression: "Equal contribution = (current estimate − eligible assigned amount) ÷ contribution periods before due date",
      explanation: "Use actual remaining contribution dates. The result is a planning amount, not proof of affordability or a completed deposit.",
      variables: [
        { symbol: "current estimate", meaning: "A dated estimate of the intended cost." },
        { symbol: "eligible assigned amount", meaning: "Funds currently assigned to this goal and not counted for another purpose." },
        { symbol: "periods", meaning: "Contribution opportunities that occur before the due date." },
      ],
      workedCalculation: "($450 − $180) ÷ 6 = $45 per period; with three periods, $270 ÷ 3 = $90.",
    }],
    exercise: "Recalculate the contribution for the changed $450 estimate at six periods and at three periods. List one record to verify the cost and one record to verify timing.",
    references: [savingsReferences.toolkit, savingsReferences.cashFlow],
  },
  {
    id: "",
    title: "Interpret an income interruption without inventing a solution",
    editorialStatus: "research_completed",
    learningObjectives: [
      "Distinguish an income scenario from a prediction.",
      "Recalculate a contribution plan after a temporary income change.",
      "Protect the distinction between an unmade contribution and saved cash.",
    ],
    paragraphs: [
      "In a new fictional scenario, income for one month is $300 lower than the amount used in the baseline. This change is an exercise input, not a forecast about a learner or household. A useful analysis changes the stated input and follows its effect through the plan. It does not assume that a loan, benefit, family transfer, or provider accommodation will appear unless that support has been verified under applicable terms.",
      "Assume the original savings schedule directs $45 to the school goal and $120 to a longer-term repair goal each month. If the household chooses to pause the repair contribution for one period while preserving the school contribution, the account receives $45 rather than $165 that month. The missing $120 has not been saved and should not be listed as available cash without a separate, explicit decision about how the lower income affects other planned expenses.",
      "If the repair target remains $1,200 and the household had previously saved $360, then one skipped $120 contribution does not change the target or the observed $360 balance. It changes the planned future schedule. With seven periods remaining, the arithmetic for the $840 gap becomes $120 per period. That calculation assumes the deadline and target remain unchanged, no withdrawals occur, and seven contribution opportunities are actually available.",
      "A responsible comparison might test two choices: resume the original amount only after confirming resources, or recalculate the schedule across the remaining dates. It can also state that neither choice is feasible based on known information. The exercise does not require the learner to sacrifice another essential bill to preserve a savings target. If basic needs are affected, the appropriate next step may involve verified local support or qualified assistance, not a fictitious spreadsheet adjustment.",
      "The CFPB toolkit presents debt, bill, cash-flow, and savings tools as ways to organize decisions and conversations. Tools do not tell every household which goal must be prioritized. The learner's task is to state what changed, preserve the original numbers for comparison, identify an evidence gap, and avoid treating the scenario as a real financial recommendation. A changed schedule should carry a review date so that a temporary interruption is not silently treated as permanent or ignored after it ends. A reviewer should be able to locate the baseline, the scenario input, and the recalculated outcome on the same worksheet. This structure supports clear discussion while leaving any real choice with the people affected and their current circumstances.",
    ],
    examples: [{
      title: "One-period pause",
      illustrative: true,
      steps: [
        "Baseline planned contributions: $45 for school and $120 for repairs, or $165 total.",
        "Scenario: pause the repair contribution for one period; only the planned $45 school amount is contributed.",
        "The $120 not contributed remains a missed plan item, not an account balance.",
        "If $360 of a $1,200 repair target is currently assigned, the remaining gap is $840.",
        "With seven periods remaining, the equal estimate is $840 ÷ 7 = $120, subject to a new affordability check.",
      ],
      conclusion: "A schedule change updates the plan; it does not create funds or prove that a new amount is affordable.",
    }],
    exercise: "Write a two-scenario note: preserve the baseline and show one-month lower income. Distinguish the actual balance, the contribution made, and the planned amount that was paused.",
    references: [savingsReferences.toolkit, savingsReferences.cashFlow],
  },
  {
    id: "",
    title: "Review competing goals, access, and uncertainty",
    editorialStatus: "research_completed",
    learningObjectives: [
      "Check that one balance is not assigned to incompatible purposes.",
      "Describe access and timing limitations without assuming a particular product.",
      "Explain what a savings scenario cannot establish.",
    ],
    paragraphs: [
      "Multiple goals can compete for the same dollars. A ledger may record a total account balance once and list allocations beneath it, but the suballocations must sum to no more than the balance available for those purposes. If $180 is assigned to a school purchase and the same $180 is also called an emergency reserve, the plan has counted the same money twice. That may be acceptable as a list of possible uses only if it is explicitly marked as mutually exclusive rather than available for both.",
      "Access is more than a balance displayed on a screen. A transfer may take time, an account may have restrictions, a service may be unavailable, or a household may need funds in a different currency or location. These are questions to verify for the relevant product, provider, and jurisdiction. Do not infer safety, insurance, liquidity, or legal protection from the word “savings” or from an educational example.",
      "A reserve for uncertain events differs from an amount planned for a known bill. A known annual fee has an estimated due date and can be evaluated using a timeline. A possible repair or income interruption has an uncertain occurrence and may require several clearly stated scenarios. A scenario can show sensitivity to selected inputs; it cannot assign a probability or identify a universally correct reserve unless appropriate evidence and a suitable method support that claim.",
      "Households may share financial decisions differently. An educator should not require learners to disclose private balances, debts, family circumstances, account numbers, or personal safety concerns to complete a classroom worksheet. Fictional data is sufficient to assess arithmetic and reasoning. If a learner raises a sensitive real-world issue, the classroom exercise should stop rather than push for more disclosure, and any referral should use relevant, trusted local resources.",
      "Review the plan when its target, deadline, assigned amount, account access, income, or competing obligation changes. Preserve a brief record of the old assumption, the new evidence, and the date of the decision. A change does not mean the prior plan was irresponsible; it means the plan is responding to current facts. This process supports clear reasoning without claiming that a household can prevent every shock or meet every goal on a chosen schedule. During review, distinguish a confirmed action from a proposed question and from a scenario. Do not describe a provider arrangement as available until the provider confirms its terms. A transparent update may conclude that the goal needs a new date, a revised estimate, or no immediate contribution.",
    ],
    examples: [{
      title: "Review a shared-purpose ledger",
      illustrative: true,
      steps: [
        "Reconcile the observed total with all purpose allocations.",
        "Confirm that no dollar is counted as available for two purposes at once.",
        "Check access timing and identify any estimate that needs a current source.",
        "Record the review date and the next evidence needed.",
      ],
      conclusion: "A review records what is known and what remains uncertain; it does not prescribe a universal savings level.",
    }],
    tables: [{
      title: "Questions a careful review asks",
      headers: ["Area", "Review question"],
      rows: [
        ["Allocation", "Is each amount assigned to only one available purpose?"],
        ["Access", "Can the relevant money be used by the actual due date?"],
        ["Evidence", "Which amount is observed, quoted, estimated, or hypothetical?"],
        ["Uncertainty", "What changes in the scenario, and what remains unknown?"],
        ["Privacy", "Can the learning objective be met with fictional data?"],
      ],
    }],
    exercise: "Audit a fictional ledger for double counting, access assumptions, and unsupported certainty. Write one revision trigger without recommending a particular amount or financial product.",
    references: [savingsReferences.toolkit, savingsReferences.savingsPlan],
  },
  {
    id: "",
    title: "Knowledge check and reflective explanation",
    editorialStatus: "research_completed",
    learningObjectives: [
      "Apply the chapter's calculations and evidence distinctions to a new case.",
      "Explain an answer with assumptions rather than relying on a number alone.",
      "Identify limits that require current, local verification.",
    ],
    paragraphs: [
      "The final check uses a new fictional goal. A household has $510 in a designated account. Of that amount, $90 is assigned to a bill and $120 is assigned to a separate goal. A school cost is estimated at $360, with $100 already assigned specifically to it. The school deadline is four contribution periods away. Before calculating a new contribution, the learner should identify whether the $100 is included in the $510 account total. In this case it is included, so it remains in the total but is not unassigned.",
      "The remaining school gap is $260, and an equal contribution estimate is $65 per period across four periods. That arithmetic does not establish that the account's unassigned balance can cover all four contributions. The account contains $510, with $90 and $120 designated elsewhere and $100 already allocated to school, leaving $200 not assigned in this simplified ledger. The future $65 contributions would need to come from future funds, not from an unverified assumption that the current $200 should be spent immediately.",
      "If a new school estimate rises to $390, the gap becomes $290 and the four-period estimate becomes $72.50. If only two contribution periods remain, it becomes $145 per period. A strong answer reports which input changed and why. It does not claim that the higher number is affordable, that the household must preserve the goal at all costs, or that the original estimate was dishonest.",
      "When reviewing another learner's work, check the amount assigned to each purpose, the number of dates before the deadline, and whether an amount is current or planned. Ask for the equation and the source of the estimate. If the arithmetic is correct but the conclusion is too strong, retain the calculation and revise the conclusion. Good financial education separates a mathematically correct conditional result from an individualized decision about needs, resources, access, and risk.",
      "The chapter's sources are educational tools, not guarantees of outcomes or substitutes for current local guidance. The learner should be able to identify what the calculation supports, what it leaves unknown, and which record could answer the next question. The lesson is complete as a knowledge check when the learner can make those distinctions and explain them clearly. Passing a classroom question does not certify expertise or establish that a real household's plan is suitable. A complete answer shows its equation, describes the period and evidence used, and labels the result as conditional. It also names one uncertainty that would change the calculation and avoids turning a fictional result into an instruction for another person.",
    ],
    exercise: "Show the $260 remaining school gap and calculate the four-period and two-period amounts. Finish with one sentence stating what the arithmetic does not prove.",
    references: [savingsReferences.toolkit, savingsReferences.savingsPlan, savingsReferences.cashFlow],
  },
];

const savingsCheckQuestions: Omit<LessonQuestion, "id">[] = [
  {
    type: "multiple-choice",
    prompt: "After designations totaling $540, what amount of the $740 balance remains unassigned?",
    options: ["$200", "$260", "$540", "$740"],
    answer: "$200",
    explanation: "$740 − $260 − $100 − $180 = $200, assuming each designation is included in the opening balance.",
  },
  {
    type: "multiple-choice",
    prompt: "The school estimate is $420 and $180 is assigned. What remains to the target?",
    options: ["$180", "$240", "$420", "$600"],
    answer: "$240",
    explanation: "Subtract the existing school allocation from the estimated target: $420 − $180 = $240.",
  },
  {
    type: "multiple-choice",
    prompt: "What is the equal contribution estimate for a $240 gap across six periods?",
    options: ["$30", "$40", "$45", "$60"],
    answer: "$40",
    explanation: "$240 divided by six periods is $40 per period under the equal-contribution assumption.",
  },
  {
    type: "multiple-choice",
    prompt: "If the revised estimate is $450 and six periods remain, what is the new contribution estimate?",
    options: ["$40", "$45", "$60", "$90"],
    answer: "$45",
    explanation: "The revised gap is $450 − $180 = $270; $270 ÷ 6 = $45.",
  },
  {
    type: "multiple-choice",
    prompt: "If only three contribution periods remain for a $270 gap, what is the equal estimate?",
    options: ["$45", "$60", "$90", "$120"],
    answer: "$90",
    explanation: "$270 ÷ 3 = $90 per remaining period.",
  },
  {
    type: "multiple-choice",
    prompt: "A planned $120 contribution is paused. How should it be recorded?",
    options: [
      "As $120 saved",
      "As $120 received income",
      "As a contribution not made, pending a revised plan",
      "As a smaller target automatically",
    ],
    answer: "As a contribution not made, pending a revised plan",
    explanation: "A planned contribution does not become an account balance if it was not deposited.",
  },
  {
    type: "multiple-choice",
    prompt: "What should a learner do when an estimate is uncertain?",
    options: [
      "Choose the most favorable estimate and call it confirmed",
      "Label the estimate and test a scenario or range",
      "Remove the deadline from the worksheet",
      "Count the target as money already held",
    ],
    answer: "Label the estimate and test a scenario or range",
    explanation: "Explicit uncertainty preserves the difference between evidence and an assumption.",
  },
  {
    type: "multiple-choice",
    prompt: "Which statement about a displayed account balance is sound?",
    options: [
      "It proves all funds are available for every purpose",
      "It may include amounts already designated elsewhere",
      "It guarantees access by any deadline",
      "It automatically includes future contributions",
    ],
    answer: "It may include amounts already designated elsewhere",
    explanation: "An observed total can contain purpose allocations and does not include contributions that have not occurred.",
  },
  {
    type: "true-false",
    prompt: "An equal-period contribution calculation proves that the amount is affordable.",
    options: ["True", "False"],
    answer: false,
    explanation: "The calculation shows a schedule under assumptions; affordability requires information about actual resources and obligations.",
  },
  {
    type: "multiple-choice",
    prompt: "What is the most responsible conclusion from a fictional savings scenario?",
    options: [
      "It proves a universal target",
      "It proves a real household can meet the target",
      "It shows a conditional result and identifies what remains unknown",
      "It establishes eligibility for a financial product",
    ],
    answer: "It shows a conditional result and identifies what remains unknown",
    explanation: "Fictional examples teach calculation and evidence limits; they do not establish personal suitability or eligibility.",
  },
];

const debtFoundationsId = "household-budget-design-chapter-6-lesson-1";
const debtFoundationsPages: LessonPage[] = [
  {
    id: "",
    title: "Define debt as an obligation with terms and evidence",
    editorialStatus: "research_completed",
    learningObjectives: [
      "Define debt and distinguish a balance from a payment obligation.",
      "Identify the contract and account facts needed to describe a debt accurately.",
      "Explain why legal rights and consequences vary by location and agreement.",
    ],
    paragraphs: [
      "Debt is an obligation to repay money or value under agreed or legally applicable terms. The word alone does not say how much is due today, what future payments will be, what fees may apply, or what happens after a missed payment. Those details depend on records such as an account statement, loan agreement, payment history, and applicable law. A learner should describe the specific evidence available rather than assume that every debt works like a credit card.",
      "A debt record normally separates the original amount borrowed or charged from the current balance and the amount due. The balance may change as payments, interest, fees, credits, or adjustments post. The minimum or scheduled payment is not necessarily the amount that eliminates the balance in a chosen period. A current statement or account history should identify the creditor or servicer, due date, payment amount, and how the payment is applied, subject to the product's terms.",
      "The Consumer Financial Protection Bureau's Your Money, Your Goals toolkit includes a debt log designed to help organize information about debts and actions. A log is not proof that the underlying account is accurate; it is a structured place to record and check what the account documents say. If records conflict, preserve the source, date, and question requiring verification rather than silently selecting the number that seems most convenient.",
      "Terms such as secured and unsecured describe broad features, not a complete legal conclusion. A secured obligation may be connected to collateral under documented terms; an unsecured obligation generally is not backed by a specific asset in that same way. The rights, notices, collection rules, court processes, and consequences depend on jurisdiction, contract, facts, and current law. This lesson does not state local legal advice or promise a particular outcome after nonpayment.",
      "Do not infer that a debt is valid, invalid, current, collectible, or legally enforceable from an unsolicited message or an unverified caller. Those are questions requiring reliable records and applicable local procedures. Learners should avoid sharing sensitive identifiers or account credentials in a classroom. The educational goal is to identify the obligation, source, terms, and uncertainty, not to expose personal debt details or make a legal determination from incomplete facts. When documents do not agree, record the contradiction and the date of each document. A dated record helps a learner ask a precise question of an authorized institution or qualified local adviser without disclosing more personal information than necessary.",
    ],
    definitions: [
      { term: "Debt", explanation: "An obligation to repay money or value under stated terms and applicable rules." },
      { term: "Current balance", explanation: "The amount reported for a specific account and date; it may differ from the original amount and from the next payment due." },
      { term: "Servicer", explanation: "An organization that administers account activity or payments; it may or may not be the original creditor." },
    ],
    exercise: "Use a fictional account to list the amount, date, source document, next due date, and one item that remains unverified. Do not use personal account details.",
    references: [debtReferences.toolkit, debtReferences.debtLog],
  },
  {
    id: "",
    title: "Separate principal, interest, fees, APR, and payment",
    editorialStatus: "research_completed",
    learningObjectives: [
      "Distinguish principal, interest, fees, APR, and scheduled payment.",
      "Explain why APR and a periodic interest rate are related but not identical concepts.",
      "Recognize how payment allocation and account terms affect a balance.",
    ],
    paragraphs: [
      "Principal usually refers to the amount borrowed that remains unpaid, though account statements can use different balance labels for revolving credit, fees, or past-due amounts. Interest is a price charged for borrowing according to a rate and calculation method. Fees are separate charges identified in account terms or a statement. A payment may be allocated among these components according to the product agreement and applicable rules, so it is important to read the current statement instead of assuming every payment reduces principal by its full amount.",
      "APR, or annual percentage rate, is a standardized way to express and compare borrowing cost over a year. The CFPB explains that APR compares loan costs and can include interest and fees, so it can differ from a simple stated interest rate. A comparison still requires care: loan duration, payment schedule, variable-rate conditions, compounding, promotional periods, and included charges may not match. “Lower APR” alone does not answer every question about total cost or suitability.",
      "Credit-card accounts can have different APRs for different transaction types or balances, and promotional rates may have conditions and end dates. The cardholder agreement and current disclosure explain the terms that apply. A learner should not infer that a promotional rate is permanent or that transferring a balance removes the debt. The CFPB's key-terms page describes a balance transfer as moving a balance between credit cards and notes that a fee may apply and that promotional pricing may be limited.",
      "A simplified installment illustration can show the mechanism without pretending to calculate a real lender's schedule. Suppose a fictional $1,000 principal is outstanding and a hypothetical annual rate is 12 percent. Dividing 12 percent by 12 yields a nominal 1 percent monthly rate only under a simplified convention. An actual account may calculate daily interest, include fees, use a variable rate, or apply payments under other terms. Therefore the illustration is not a payoff quote or a substitute for the lender's calculation.",
      "When examining a statement, record the date, balance, amount due, rate type, fees, and any rate-change notice. Compare those values with the contract or official account portal. If a number cannot be confirmed, mark it unknown. The lesson's purpose is vocabulary and source-checking, not a claim that one type of debt is always better or worse. Rates and contract protections differ across products and jurisdictions, and any current decision requires current verified terms. A product comparison should keep the time period and calculation basis consistent and should list excluded charges. If two disclosures use different assumptions, report the difference rather than treating their displayed percentages as directly comparable without qualification.",
    ],
    definitions: [
      { term: "Principal", explanation: "The borrowed amount still unpaid, subject to the account's balance definitions." },
      { term: "Interest", explanation: "A borrowing cost calculated under the applicable rate and method." },
      { term: "APR", explanation: "An annualized measure for comparing borrowing costs; it may include fees and is not always identical to the stated interest rate." },
    ],
    tables: [{
      title: "Keep account quantities distinct",
      headers: ["Term", "Question to ask", "Possible source"],
      rows: [
        ["Principal or balance", "What amount is outstanding on which date?", "Statement or account history"],
        ["Interest rate", "Which rate applies, and how is it calculated?", "Agreement and current disclosure"],
        ["APR", "What annualized cost measure is disclosed?", "Truth-in-lending disclosure or offer"],
        ["Fee", "What charge was applied and why?", "Statement and fee schedule"],
        ["Payment due", "What amount and date apply to this cycle?", "Current statement"],
      ],
    }],
    exercise: "For a fictional account, label each figure as principal/balance, interest, fee, APR, or payment due. Identify which source could verify each figure.",
    references: [debtReferences.creditTerms, debtReferences.toolkit],
  },
  {
    id: "",
    title: "Read payment schedules and the effect of minimum payments",
    editorialStatus: "research_completed",
    learningObjectives: [
      "Distinguish the payment due this cycle from the amount required to repay a balance faster.",
      "Describe why payment timing and allocation matter.",
      "Avoid treating a minimum payment as a guarantee of an efficient payoff.",
    ],
    paragraphs: [
      "A scheduled payment is an amount expected by a particular date under the account terms. A minimum payment is the smallest amount required for that billing period under the applicable agreement and rules; it is not necessarily the amount that will repay the balance quickly or minimize total cost. The exact consequences of paying only the minimum depend on balance, APR, fees, new transactions, payment allocation, and timing. Use the issuer's current disclosure or a verified payoff calculator for a specific account.",
      "A payment date matters because interest or late charges may be calculated according to timing and the contract. A payment initiated through a bank may not post at the moment it is scheduled. A payment that arrives after the stated due date can have consequences that depend on the product and jurisdiction. For classroom analysis, use the dates in the fictional statement and do not assume that a transfer is received instantly.",
      "Consider a hypothetical balance with a required $35 minimum payment. A learner should not infer that paying $35 reduces principal by $35. Interest or fees may be included in the amount due, and new transactions may add to the account. A payment history or statement may show how the payment was applied. A simple balance-change calculation can be useful only when the assumed interest, fees, credits, new charges, and posting dates are all explicit.",
      "The CFPB's credit-card key terms describe a grace period as a period between the end of a billing cycle and the payment due date, and note that card issuers are not required to provide one. Product terms determine when interest can apply. A learner should not assume all cards have identical grace periods, that all balances qualify, or that paying a minimum creates an interest-free period.",
      "A safe educational worksheet separates required payment, chosen extra payment, and any payment already made. It also checks whether extra amounts are applied to the intended balance and whether an early payoff has fees or other terms. Those details need current documentation. The lesson does not direct learners to prioritize debt over essential needs or savings universally; a household's constraints and local support options require careful, individualized consideration. If a learner sees an amount that does not match the statement, do not assume the account is wrong or that the customer made an error. Reconcile dates, pending payments, reversals, fees, and new transactions against the issuer's records before drawing a conclusion.",
    ],
    examples: [{
      title: "Statement-reading exercise",
      illustrative: true,
      steps: [
        "Record the statement balance and statement date.",
        "Record the minimum due and due date as separate fields.",
        "Check the APR and any promotional or transaction-specific terms.",
        "Compare the next statement to see posted payment, interest, fees, and new activity.",
        "Do not infer principal reduction without the account's payment allocation and balance details.",
      ],
      conclusion: "The statement is evidence about one billing period, not a promise about every future cycle.",
    }],
    exercise: "Review a fictional statement and explain why the minimum due, total balance, and an optional additional payment are different values.",
    references: [debtReferences.creditTerms, debtReferences.debtLog],
  },
  {
    id: "",
    title: "Compare debt-to-income measures with household cash flow",
    editorialStatus: "research_completed",
    learningObjectives: [
      "Calculate a basic debt-to-income ratio from stated inputs.",
      "Distinguish a ratio from a complete assessment of repayment capacity.",
      "Identify important exclusions and timing limitations in a ratio calculation.",
    ],
    paragraphs: [
      "Debt-to-income, often abbreviated DTI, compares recurring debt payments with a measure of income over the same period. A basic classroom formula is monthly debt payments divided by monthly gross income, multiplied by 100. The CFPB provides a calculator and educational guidance for this measure. The exact debts included and income definition can depend on the decision being made, the lender, the product, and local rules, so a learner should state the formula and inputs rather than claim that every institution calculates it identically.",
      "For a fictional example, monthly debt payments are $480 and monthly gross income is $3,200. The ratio is $480 divided by $3,200, or 0.15, which is 15 percent. This result describes the stated debt-payment and gross-income inputs. It does not include rent, food, utilities, childcare, taxes, income volatility, due-date timing, or every other obligation unless those are separately represented. A ratio is a summary measure, not a full household budget.",
      "If the same household has variable income, selecting one unusually high month can make the ratio look lower than a cautious estimate would. Selecting a low month can also distort a longer pattern. The appropriate reference period depends on the question and available verified records. Clearly distinguish gross from take-home income: the DTI convention may use gross income, while bills are paid from available cash after deductions. These two views answer different planning questions.",
      "A ratio cannot alone determine whether a new payment is manageable. Consider timing: a monthly total may fit on paper but several large bills can be due before income arrives. Consider irregular costs, essential needs, other household members, and account restrictions. The CFPB's cash-flow materials complement ratio-based views by tracking dated inflows and outflows. Neither measure makes the decision automatically; a complete analysis should disclose assumptions and what the chosen measure omits.",
      "This lesson's example is not an underwriting standard, approval threshold, or recommendation to borrow. Lenders and public programs may apply specific definitions and rules; verify them from current official documentation. A learner should report the calculated ratio, its numerator and denominator, the income period, and exclusions. If any input is uncertain, present the uncertainty rather than fabricating a precise ratio. No score or percentage by itself establishes that borrowing is safe or suitable. A comparison should also identify whether the calculation uses gross or take-home income and whether it covers the same time period as the payments. These details allow a second reader to reproduce the result and explain why another method may yield a different figure.",
    ],
    examples: [{
      title: "Reproduce a basic DTI calculation",
      illustrative: true,
      steps: [
        "List included monthly debt payments: $480.",
        "Record same-period gross income: $3,200 per month.",
        "Divide $480 by $3,200 to get 0.15.",
        "Multiply by 100 to report 15 percent.",
        "Name exclusions such as rent, utilities, timing, and income variability.",
      ],
      conclusion: "The ratio is reproducible only when its input definitions and exclusions are visible.",
    }],
    formulas: [{
      expression: "Basic DTI = (monthly debt payments ÷ monthly gross income) × 100",
      explanation: "This classroom definition must be identified explicitly; institutional calculations may define inputs differently.",
      variables: [
        { symbol: "monthly debt payments", meaning: "The recurring debt payments included in the stated calculation." },
        { symbol: "monthly gross income", meaning: "The stated income measure before deductions, over the same period." },
      ],
      workedCalculation: "($480 ÷ $3,200) × 100 = 15%.",
    }],
    exercise: "Calculate the basic DTI for a fictional $525 monthly debt total and $3,500 monthly gross income. Then list three household cash-flow facts the ratio alone does not reveal.",
    references: [debtReferences.debtToIncome, debtReferences.toolkit],
  },
  {
    id: "",
    title: "Build a documented debt inventory and identify unknowns",
    editorialStatus: "research_completed",
    learningObjectives: [
      "Organize debt information using account-level evidence.",
      "Separate verified facts from estimates and unresolved questions.",
      "Identify privacy and legal boundaries for classroom debt exercises.",
    ],
    paragraphs: [
      "A debt inventory is a recordkeeping tool that can help a person understand what accounts may require attention. For each account, a fictional inventory can include creditor or servicer name, account type, statement date, reported balance, minimum or scheduled payment, due date, interest terms, fees, and source document. The CFPB's debt log offers an educational structure for organizing account information and possible actions. It should not be treated as an authoritative statement from a creditor.",
      "Use provenance: record where a number came from and when it was checked. A statement might show a balance as of a billing date, while an online portal might show a later amount that includes recent activity. A collection notice may raise a question about identity, amount, or status that needs verification. Preserve the document or reference and note the unresolved issue instead of merging conflicting values into one unsupported figure.",
      "An inventory is not a legal determination. Whether a debt is owed, disputed, time-barred, enforceable, or subject to a particular process depends on current local law and case details. If a real legal issue arises, consult a qualified local source or authorized public agency. Do not rely on a generalized lesson to calculate a legal deadline or advise someone to ignore a notice. Laws and collection protections differ across jurisdictions.",
      "Privacy is part of good practice. A learning activity does not need real account numbers, passwords, national identifiers, full statements, addresses, or family details. Use fictional records and redact sensitive fields from any exercise material. Debt information can expose people to stigma or harm, so peer review should assess the method and data quality rather than judge a learner's choices or ask them to disclose personal balances.",
      "A useful inventory ends with questions rather than a false sense of completion: is the balance current, is the due date confirmed, which rate applies, are fees explained, and what documentation is missing? Those questions can guide safe verification steps. The lesson does not choose a repayment method or promise a creditor will agree to a change. It teaches learners to separate evidence, assumptions, and decisions before comparing possible options. A follow-up list may identify who will request an updated statement, what date to check again, and which questions remain unresolved. It should not store account credentials or make unsupported legal claims. This is a learning aid, not a substitute for secure account records or professional advice.",
    ],
    tables: [{
      title: "Fictional debt inventory fields",
      headers: ["Field", "Record", "Evidence status"],
      rows: [
        ["Account type and servicer", "What account is described?", "Verified from current document or unknown"],
        ["Balance and statement date", "What amount applies on what date?", "Source and date recorded"],
        ["Payment and due date", "What amount is expected and when?", "Current statement or agreement"],
        ["Rate and fee terms", "Which conditions apply?", "Agreement, disclosure, or unresolved"],
        ["Open question", "What must be checked next?", "Do not fill gaps by assumption"],
      ],
    }],
    exercise: "Create a fictional debt log for two accounts. Mark one fact as verified, one as estimated, and one as unknown. Do not include real personal identifiers.",
    references: [debtReferences.debtLog, debtReferences.toolkit],
  },
];

const debtFoundationsQuestions: Omit<LessonQuestion, "id">[] = [
  {
    type: "multiple-choice",
    prompt: "What does a debt balance describe?",
    options: [
      "The original amount in every case",
      "An amount reported for a particular account and date",
      "The next payment due in all accounts",
      "A guaranteed final payoff total",
    ],
    answer: "An amount reported for a particular account and date",
    explanation: "Balances may change and can differ from original principal, next payment due, or final payoff amount.",
  },
  {
    type: "multiple-choice",
    prompt: "Why should a debt log record its source and date?",
    options: [
      "To make estimates appear official",
      "To trace what evidence supports each account value",
      "To replace account statements",
      "To guarantee a collector's claim is valid",
    ],
    answer: "To trace what evidence supports each account value",
    explanation: "Provenance lets a learner check the date and origin of information without presenting the log as authoritative proof.",
  },
  {
    type: "multiple-choice",
    prompt: "Which description of APR is most accurate?",
    options: [
      "It is always identical to a simple interest rate",
      "It is an annualized cost measure that can include fees",
      "It is the payment due every month",
      "It is the amount of principal already repaid",
    ],
    answer: "It is an annualized cost measure that can include fees",
    explanation: "The CFPB describes APR as a standardized comparison measure that can include interest and fees.",
  },
  {
    type: "multiple-choice",
    prompt: "What does a minimum payment by itself establish?",
    options: [
      "That the balance will be repaid quickly",
      "The smallest amount due for that billing period under terms",
      "That no interest applies",
      "That the payment is entirely applied to principal",
    ],
    answer: "The smallest amount due for that billing period under terms",
    explanation: "A minimum due does not alone establish payoff time, total cost, interest treatment, or principal allocation.",
  },
  {
    type: "multiple-choice",
    prompt: "What is the basic DTI in the example with $480 debt payments and $3,200 gross income?",
    options: ["10%", "12%", "15%", "20%"],
    answer: "15%",
    explanation: "$480 ÷ $3,200 = 0.15, or 15 percent.",
  },
  {
    type: "multiple-choice",
    prompt: "Why is DTI not a complete household repayment-capacity analysis?",
    options: [
      "It may omit essential costs, timing, and income variability",
      "It always includes every possible household expense",
      "It is a count of the number of accounts",
      "It proves future income",
    ],
    answer: "It may omit essential costs, timing, and income variability",
    explanation: "A ratio summarizes stated inputs but does not automatically include all cash-flow and household constraints.",
  },
  {
    type: "multiple-choice",
    prompt: "Which record is most relevant to confirm a current payment due date?",
    options: ["A current account statement", "A prior year's budget", "A fictional exercise", "An unrelated account estimate"],
    answer: "A current account statement",
    explanation: "A current statement is a relevant source for the billing cycle's amount and date, subject to the product's terms.",
  },
  {
    type: "multiple-choice",
    prompt: "What should a learner do with conflicting account figures?",
    options: [
      "Average the numbers without explanation",
      "Choose the lower number",
      "Record the sources and dates and mark the discrepancy for verification",
      "Remove the source information",
    ],
    answer: "Record the sources and dates and mark the discrepancy for verification",
    explanation: "Keeping provenance and identifying the discrepancy avoids inventing a single unsupported value.",
  },
  {
    type: "true-false",
    prompt: "A classroom debt inventory can determine whether a real debt is legally enforceable.",
    options: ["True", "False"],
    answer: false,
    explanation: "Legal status depends on jurisdiction, current law, documents, and case-specific facts.",
  },
  {
    type: "multiple-choice",
    prompt: "What is an appropriate debt exercise privacy practice?",
    options: [
      "Require learners to show a real statement",
      "Collect account passwords for verification",
      "Use fictional records and omit sensitive identifiers",
      "Share all personal balances for peer review",
    ],
    answer: "Use fictional records and omit sensitive identifiers",
    explanation: "The learning objective can be met without collecting private account data or credentials.",
  },
];

function createAuthoredLesson(
  lessonId: string,
  pages: LessonPage[],
  questions: Omit<LessonQuestion, "id">[],
) {
  return {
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
}

export const authoredHouseholdSavingsKnowledgeCheckLesson = createAuthoredLesson(
  savingsCheckId,
  savingsCheckPages,
  savingsCheckQuestions,
);

export const authoredHouseholdDebtFoundationsLesson = createAuthoredLesson(
  debtFoundationsId,
  debtFoundationsPages,
  debtFoundationsQuestions,
);
