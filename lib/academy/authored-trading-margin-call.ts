import type { LessonPage, LessonQuestion } from "./lessons.ts";

type AuthoredMarginLesson = {
  courseId: string;
  lessonId: string;
  language: "en";
  pages: [LessonPage, LessonPage, LessonPage, LessonPage, LessonPage];
  questions: LessonQuestion[];
};

const finraMarginCallReference = {
  id: "finra-margin-calls-2026",
  title: "Know What Triggers a Margin Call",
  publisher: "Financial Industry Regulatory Authority (FINRA)",
  url: "https://www.finra.org/investors/insights/margin-calls",
  accessedAt: "2026-12-10",
  publishedAt: "2026-06-04",
};

export const authoredTradingMarginCallLesson: AuthoredMarginLesson = {
  courseId: "trading-risk-management",
  lessonId: "trading-risk-and-position-sizing-chapter-1-lesson-2",
  language: "en",
  pages: [
    {
      id: "trading-margin-call-page-1-en",
      title: "Account equity, collateral, and the maintenance threshold",
      editorialStatus: "research_completed",
      learningObjectives: [
        "Distinguish account equity, a maintenance requirement, and margin excess.",
        "Explain why margin availability is not the same as cash or a loss limit.",
        "Identify which account and instrument details must be checked before interpreting a call.",
      ],
      paragraphs: [
        "A margin account combines customer assets with credit or borrowed securities under the terms of a brokerage agreement. For a simple long-stock illustration, account equity can be represented as the current market value of the securities minus the margin loan. This is a simplified relationship: cash balances, short positions, options, accrued charges, and firm-specific calculations can change the account's reported equity. FINRA notes that firms may use terms such as account equity, net worth, or liquidation value. Learners should use the definition in their own current statement and agreement rather than assume that every platform calculates the displayed figure identically.",
        "A maintenance requirement is the minimum equity a firm requires for a position or account to remain open. It is not the amount borrowed, the initial deposit, or a guaranteed maximum loss. If the equity falls below the applicable requirement, the account may have a maintenance deficit. Margin excess, sometimes called a cushion, describes the amount of equity above the requirement under the firm's calculation. A positive cushion can absorb some adverse movement, but it can shrink when security values fall, a firm changes its requirement, or the portfolio composition changes.",
        "Initial and maintenance requirements answer different questions. An initial requirement applies when opening a position or borrowing; a maintenance requirement applies while it is held. FINRA's article describes U.S. rules for eligible stock purchases and explains that brokerage firms may impose house requirements above regulatory minimums. Those statements have a specific U.S. brokerage context. They are not universal rules for futures, foreign exchange, digital assets, options, every account, or every country. Product terms, legal rules, and firm policies must be checked for the actual account.",
        "Collateral gives a lender recourse under an agreement; it does not make the borrowed position safe. A price decline can reduce the collateral value and account equity at the same time. A firm can also change the minimum equity it requires for a security or group of securities. Therefore, a learner cannot infer available risk capacity from the amount of cash originally deposited or from a single displayed buying-power figure. A useful analysis records the valuation time, the loan balance, the maintenance percentage, the firm's definition of equity, and any excluded positions or charges.",
      ],
      definitions: [
        { term: "Account equity", explanation: "The value attributed to the customer's interest in an account under the firm's calculation; commonly related to assets less obligations, but the exact definition can vary." },
        { term: "Maintenance requirement", explanation: "The minimum equity a firm requires to maintain a position or account under applicable rules and its agreement." },
        { term: "Margin excess", explanation: "Equity above the applicable maintenance requirement, subject to the firm's method and current positions." },
      ],
      exercise: "Using a hypothetical margin statement, identify the equity definition, loan balance, maintenance requirement, valuation time, and any position types excluded from a simple assets-minus-loan calculation.",
      references: [finraMarginCallReference],
    },
    {
      id: "trading-margin-call-page-2-en",
      title: "How a margin deficit can arise",
      editorialStatus: "research_completed",
      learningObjectives: [
        "Describe the three margin-call triggers identified by FINRA.",
        "Differentiate market-driven changes from changes in firm requirements.",
        "Explain why monitoring times and remedies depend on the brokerage agreement.",
      ],
      paragraphs: [
        "FINRA's investor article groups margin-call triggers into three mechanisms. First, a trade can create a deficit when it is opened: the account does not meet the applicable initial requirement for the new position. Second, the value of securities can decline, reducing account equity until it falls below a maintenance requirement. Third, a firm can raise its house maintenance requirement for a security or group of positions. The third mechanism matters because a call may occur without a new trade and without a price decline; the required cushion itself has changed.",
        "A market-driven deficit can develop through more than one pathway. A long holding may lose value while its loan balance remains outstanding. A concentrated holding can contribute a large share of the account's equity change. A short position can move adversely when the borrowed security rises, while options can have nonlinear values and account-specific requirements. These examples are conceptual, not a complete valuation model. A simple long-stock equation should not be applied to short positions, options, or other products without their contract and account rules.",
        "A house requirement is a firm-set condition that may be higher than a regulatory or exchange minimum. FINRA says firms may raise house requirements, including for securities they consider unusually volatile or exposed to particular risks, and may not be required to give advance written notice. A learner should not treat a historical requirement as permanently fixed. The relevant evidence is the current agreement, notices supplied by the firm, account screen, and official rules applicable to that product and jurisdiction.",
        "Monitoring also differs across firms. FINRA notes that some firms monitor margin in real time and may block trades that create intraday deficits, while others may calculate levels at the end of the day. A closing balance therefore may not reveal every intraday event or the firm's response. The operational question is not only 'What is my equity?' but also 'When is it calculated, what requirement applies, and what actions can the firm take?' Read the margin disclosure and ask the firm how it handles calls, deadlines, eligible deposits, and liquidation. Do not rely on an assumed grace period.",
      ],
      examples: [{
        title: "Three distinct paths to a call",
        illustrative: true,
        steps: [
          "Trade-created deficit: compare the proposed position with the account's current initial requirement.",
          "Value decline: recalculate account equity and maintenance excess using updated position values.",
          "Requirement increase: keep market value and loan constant, then recalculate using the new house percentage.",
          "For each path, check the firm's monitoring time and contractual remedies rather than assuming a universal deadline.",
        ],
        conclusion: "A call describes a requirement shortfall; the cause, timing, and remedy depend on the account and firm.",
      }],
      exercise: "For each of the three triggers, list one data point that changes and one data point that could remain unchanged. Explain why the distinction matters.",
      references: [finraMarginCallReference],
    },
    {
      id: "trading-margin-call-page-3-en",
      title: "Worked calculation: equity, requirement, and cushion",
      editorialStatus: "research_completed",
      learningObjectives: [
        "Calculate simplified equity and maintenance excess for a long-stock example.",
        "Recalculate a cushion after a price decline or requirement change.",
        "State the limitations of a simplified margin calculation.",
      ],
      paragraphs: [
        "Consider an illustrative account holding eligible stock worth $20,000 with a $12,000 margin loan and no other assets, liabilities, or charges in this simplified example. Equity is $20,000 minus $12,000, or $8,000. If the hypothetical maintenance requirement is 30 percent of current market value, the required equity is $6,000. Maintenance excess is $8,000 minus $6,000, or $2,000. These inputs are teaching assumptions only; they do not state a universal or current requirement for a real account.",
        "Now suppose the stock's market value falls to $18,000 while the loan remains $12,000. Simplified equity becomes $6,000. At a 30 percent maintenance rate, the requirement becomes $5,400, leaving $600 of excess. A further decline could remove that cushion. The calculation illustrates why equity and the requirement both matter: the first changes with the account's net value, while the second is a percentage applied to a current base in this exercise.",
        "Next hold the market value at $18,000 and the loan at $12,000, but change the hypothetical house rate to 40 percent. Required equity becomes $7,200. With only $6,000 of simplified equity, the account has a $1,200 deficit even though the market value did not change between these two calculations. This is the requirement-change mechanism described by FINRA. It shows why a historical cushion is not a permanent guarantee and why position concentration can matter when a firm changes a security's house requirement.",
        "An auditable worksheet shows the source of every input and separates equity, required equity, and excess. It records whether the valuation is live or end-of-day, how the firm treats cash and short positions, and whether interest or fees accrue. Do not round a small cushion into apparent safety. Do not apply this long-stock illustration to options, short sales, futures, foreign exchange, or digital assets; their payoff and margin rules differ. If the account's official method is unknown, the appropriate result is 'not enough information to calculate,' followed by a request for the firm's documentation.",
      ],
      formulas: [{
        expression: "Simplified equity = market value − margin loan; maintenance excess = equity − (market value × maintenance rate)",
        explanation: "Use this only for the stated illustrative long-stock setup. Actual firms may include other balances, positions, charges, and product-specific requirements.",
        variables: [
          { symbol: "market value", meaning: "Current value used in the hypothetical calculation." },
          { symbol: "margin loan", meaning: "Borrowed amount assumed outstanding in the example." },
          { symbol: "maintenance rate", meaning: "Hypothetical percentage chosen for an exercise, not a universal rule." },
        ],
        workedCalculation: "At $18,000 market value, a $12,000 loan, and a hypothetical 30% rate: equity = $6,000; requirement = $5,400; excess = $600.",
      }],
      tables: [{
        title: "Illustrative sensitivity table",
        headers: ["Market value", "Loan", "Hypothetical rate", "Equity", "Requirement", "Excess / (deficit)"],
        rows: [
          ["$20,000", "$12,000", "30%", "$8,000", "$6,000", "$2,000"],
          ["$18,000", "$12,000", "30%", "$6,000", "$5,400", "$600"],
          ["$18,000", "$12,000", "40%", "$6,000", "$7,200", "($1,200)"],
        ],
      }],
      exercise: "Recalculate the first two rows if the loan is $11,500 instead. Show equity, required equity, and maintenance excess; identify which values are assumptions.",
      references: [finraMarginCallReference],
    },
    {
      id: "trading-margin-call-page-4-en",
      title: "Case laboratory: a house requirement changes",
      editorialStatus: "research_completed",
      learningObjectives: [
        "Analyze a margin call caused by a requirement change rather than a price decline.",
        "Compare cash, eligible-security, and sale responses using the cited example's formulas.",
        "Identify cases where those formulas must not be used.",
      ],
      paragraphs: [
        "This laboratory is an illustrative case, not an actual investor record. An account holds a security whose value has not changed during the scenario. The firm raises its house requirement, so the account's margin excess turns into a deficit. The learner's first task is to verify the notice and agreement: which security is affected, when the new rate applies, how the firm calculates the call, and whether the account contains short positions, options, or other products that invalidate a simple stock example.",
        "FINRA's article gives two arithmetic examples for a $6,000 house call at a 40 percent house requirement. In the described setting, depositing eligible securities requires a value of $10,000, calculated as the call divided by one minus the requirement rate: $6,000 ÷ (1 − 0.40). Selling a security in the account may require a $15,000 sale value, calculated as the call divided by the requirement rate: $6,000 ÷ 0.40. The amounts differ because the rules in the examples apply differently to deposited collateral and a sale that reduces a margin loan.",
        "The article explicitly limits these examples: they apply only in situations with a margin loan and may not apply to accounts with short positions or options. They are not generic formulas for every firm, account, security, or jurisdiction. The account agreement and the firm's current calculation control. A learner must not assume that selling $6,000 of securities satisfies a $6,000 call, or that transferring securities at their market value always provides dollar-for-dollar excess under a house requirement.",
        "FINRA also warns that firms may liquidate without first issuing a call, may sell enough to pay off the margin loan rather than only the stated shortfall, and may not let the customer choose which securities are sold. These conditions make advance planning and direct confirmation important. A decision memo should list the source of the call, exact amount and deadline supplied by the firm, eligible forms of deposit, estimated effects of a sale, and unresolved questions. It should not promise that a chosen action will prevent liquidation until the firm confirms that the requirement is met.",
      ],
      examples: [{
        title: "FINRA's illustrative $6,000 call at a 40% house rate",
        illustrative: true,
        steps: [
          "Cash response: the article lists depositing cash for the call amount, subject to the firm's instructions.",
          "Eligible-security deposit example: $6,000 ÷ (1 − 0.40) = $10,000 of securities.",
          "Security-sale example: $6,000 ÷ 0.40 = $15,000 of security value sold.",
          "Before applying either security formula, confirm that the account has a margin loan and no excluded short-position or options conditions.",
        ],
        conclusion: "These calculations reproduce a FINRA teaching example; they are not personal instructions or a universal brokerage formula.",
      }],
      tables: [{
        title: "Questions for a call-response review",
        headers: ["Question", "Evidence to verify"],
        rows: [
          ["What caused the call?", "Trade, market-value change, or a revised house requirement."],
          ["What can be deposited?", "Current firm rules for cash and margin-eligible securities."],
          ["What can be liquidated?", "Agreement terms, positions, timing, and firm's stated authority."],
          ["Which calculation applies?", "Product type, margin loan status, short/options exposure, and firm method."],
        ],
      }],
      exercise: "Write a short case memo that distinguishes known facts, assumptions, and questions for the brokerage firm. Do not recommend a trade or claim a deadline not given in the case.",
      references: [finraMarginCallReference],
    },
    {
      id: "trading-margin-call-page-5-en",
      title: "Synthesis, knowledge check, and margin-account review",
      editorialStatus: "research_completed",
      learningObjectives: [
        "Summarize how a margin call can arise and what its amount does not guarantee.",
        "Prepare a source-based checklist for understanding a margin account.",
        "Separate verified FINRA statements from account-specific unknowns.",
      ],
      paragraphs: [
        "A margin call is best understood as a shortfall against a current account requirement, not simply as a notice that a position lost money. FINRA identifies three triggers: opening a trade that creates a deficit, account equity falling below a maintenance requirement, and a firm increasing a house requirement. A worksheet should distinguish which input changed. That distinction helps a reviewer separate a market loss from a policy change and understand why a call may occur even when the learner has not traded recently.",
        "A useful review begins with the signed margin agreement and current disclosure. Record the firm's definitions of equity and maintenance excess, how often it monitors the account, which securities or products have special requirements, what forms of deposit are eligible, and what the agreement allows the firm to do. FINRA says monitoring practices differ and warns that firms may liquidate without advance notice or before a call is issued. Do not assume a grace period, customer choice over assets sold, or that a call amount caps the total liquidation.",
        "Then build a transparent example using only confirmed inputs. Show the asset values, liabilities, maintenance rate, calculated equity, required equity, and remaining excess. Test a price decline separately from a requirement increase. If the account contains options, short positions, or products outside the simplified long-stock example, stop and use the applicable official methodology. Record unknowns explicitly. A correct calculation with the wrong account definition is still a misleading result.",
        "FINRA's article is investor education for a U.S. brokerage context and was published June 4, 2026. It is not individualized financial, legal, or tax advice, and it does not establish requirements for other jurisdictions or products. Rules and firm policies can change. Before acting on an actual call, a customer should contact the brokerage firm through its verified official channel and consult the current agreement. This lesson's examples are hypothetical and do not identify an appropriate amount of borrowing or recommend any security.",
        "A final quality check asks whether another learner can reproduce the reasoning without guessing. The record should identify which values came from the FINRA article, which percentages were invented solely for the exercise, and which details must come from a brokerage agreement. It should show the arithmetic, explain the difference between equity and excess, and name conditions that invalidate the formula. When those conditions are unknown, the result must stay qualified. Clear limits are part of financial competence, not a weakness in the analysis.",
      ],
      exercise: "Homework: create a one-page margin-account review checklist with a source column. Mark each item as verified, assumed, or unknown, and explain one limitation of the simplified equity formula.",
      references: [finraMarginCallReference],
    },
  ],
  questions: [
    {
      id: "trading-risk-and-position-sizing-chapter-1-lesson-2-authored-q1",
      type: "multiple-choice",
      prompt: "In the simplified long-stock illustration, how is account equity calculated?",
      options: ["Market value minus the margin loan", "Maintenance rate plus buying power", "Margin excess divided by the security price", "The original deposit regardless of current value"],
      answer: "Market value minus the margin loan",
      explanation: "The lesson uses this as a simplified long-stock relationship and warns that other balances, positions, and firm methods can change actual account equity.",
    },
    {
      id: "trading-risk-and-position-sizing-chapter-1-lesson-2-authored-q2",
      type: "multiple-choice",
      prompt: "Which three triggers does the cited FINRA article identify?",
      options: ["A trade-created deficit, a decline in account equity, or an increase in house requirements", "A dividend, a split, or a course completion", "A price increase, a cash deposit, or a lower fee", "A market close, a tax filing, or a change in investor goals"],
      answer: "A trade-created deficit, a decline in account equity, or an increase in house requirements",
      explanation: "FINRA's article groups the triggers into an opening-trade deficit, reduced account value, and a firm-raised house maintenance requirement.",
    },
    {
      id: "trading-risk-and-position-sizing-chapter-1-lesson-2-authored-q3",
      type: "number",
      prompt: "In the hypothetical first table row, what is maintenance excess when equity is $8,000 and required equity is $6,000?",
      answer: 2000,
      explanation: "Maintenance excess is simplified equity minus required equity: $8,000 − $6,000 = $2,000.",
    },
    {
      id: "trading-risk-and-position-sizing-chapter-1-lesson-2-authored-q4",
      type: "true-false",
      prompt: "A margin call can occur after a firm raises a house requirement even if the market value did not change.",
      answer: true,
      explanation: "A higher requirement can reduce or eliminate maintenance excess without a new trade or price decline.",
    },
    {
      id: "trading-risk-and-position-sizing-chapter-1-lesson-2-authored-q5",
      type: "multiple-choice",
      prompt: "What does maintenance excess represent in this lesson?",
      options: ["Equity above the applicable maintenance requirement", "The total amount borrowed", "The maximum possible loss", "A guaranteed cash amount available for withdrawal"],
      answer: "Equity above the applicable maintenance requirement",
      explanation: "It is a cushion under the firm's calculation, not a guarantee or necessarily cash available to withdraw.",
    },
    {
      id: "trading-risk-and-position-sizing-chapter-1-lesson-2-authored-q6",
      type: "multiple-choice",
      prompt: "Why should the simplified long-stock formula not automatically be applied to short positions or options?",
      options: ["Their payoff and account-margin calculations may differ", "They always have no market value", "FINRA says those products cannot create calls", "They eliminate the need to read an agreement"],
      answer: "Their payoff and account-margin calculations may differ",
      explanation: "The article cautions that some margin-call examples may not apply to short positions or options, and product-specific rules matter.",
    },
    {
      id: "trading-risk-and-position-sizing-chapter-1-lesson-2-authored-q7",
      type: "true-false",
      prompt: "FINRA says every brokerage firm monitors margin accounts in real time.",
      answer: false,
      explanation: "FINRA notes that monitoring varies; some firms monitor in real time, while others may calculate margin levels at day's end.",
    },
    {
      id: "trading-risk-and-position-sizing-chapter-1-lesson-2-authored-q8",
      type: "multiple-choice",
      prompt: "In FINRA's illustrative $6,000 call at a 40% house rate, what security value does its deposit example calculate?",
      options: ["$6,000", "$10,000", "$15,000", "$24,000"],
      answer: "$10,000",
      explanation: "The article's example calculates $6,000 divided by (1 − 0.40), which equals $10,000, subject to the article's stated limitations.",
    },
    {
      id: "trading-risk-and-position-sizing-chapter-1-lesson-2-authored-q9",
      type: "number",
      prompt: "Using the same FINRA example, what security sale value is calculated by $6,000 divided by a 40% requirement?",
      answer: 15000,
      explanation: "$6,000 ÷ 0.40 = $15,000. FINRA limits this illustration to particular margin-loan situations.",
    },
    {
      id: "trading-risk-and-position-sizing-chapter-1-lesson-2-authored-q10",
      type: "multiple-choice",
      prompt: "What is the safest source for an actual account's monitoring practices and liquidation terms?",
      options: ["The current margin agreement and direct confirmation from the verified brokerage firm", "A generic online calculator", "An old screenshot from another account", "The hypothetical values in this lesson"],
      answer: "The current margin agreement and direct confirmation from the verified brokerage firm",
      explanation: "Requirements and monitoring practices vary by firm, account, product, and jurisdiction; actual terms must be verified.",
    },
  ],
};
