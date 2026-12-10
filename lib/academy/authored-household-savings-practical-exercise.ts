import type { LessonPage, LessonQuestion } from "./lessons.ts";

const references = {
  cfpbToolkit: {
    id: "cfpb-savings-practical-toolkit",
    title: "Your Money, Your Goals toolkit",
    publisher: "Consumer Financial Protection Bureau",
    url: "https://www.consumerfinance.gov/consumer-tools/educator-tools/your-money-your-goals/toolkit/",
    accessedAt: "2026-12-10",
  },
  cfpbCashFlow: {
    id: "cfpb-savings-practical-cash-flow",
    title: "Creating a cash flow budget",
    publisher: "Consumer Financial Protection Bureau",
    url: "https://files.consumerfinance.gov/f/documents/cfpb_your-money-your-goals_cash_flow_budget_tool_2018-11_ADA.pdf",
    accessedAt: "2026-12-10",
  },
  fdicMoneySmart: {
    id: "cfpb-savings-practical-fdic",
    title: "Money Smart",
    publisher: "Federal Deposit Insurance Corporation",
    url: "https://www.fdic.gov/consumer-resource-center/money-smart",
    accessedAt: "2026-12-10",
  },
};

const lessonId = "household-budget-design-chapter-5-lesson-4";

const pages: LessonPage[] = [
  {
    id: "",
    title: "Define the fictional goal and separate available funds",
    editorialStatus: "research_completed",
    learningObjectives: [
      "Translate a savings exercise into a purpose, evidence, target, and deadline.",
      "Distinguish the observed balance from future contributions and from funds already designated.",
      "State the assumptions that determine whether a savings schedule is realistic.",
    ],
    paragraphs: [
      "This exercise follows a fictional household. Its purpose is to practice the structure of a savings decision, not to prescribe a universal reserve or imply that every household should use the same account, payment method, or target. The household has $900 in an ordinary checking balance after essential bills for the month have been scheduled. It also has a $1,200 annual household-repair estimate due in ten months and a $300 seasonal school purchase due in four months. The estimates are not verified claims about an actual supplier or future price.",
      "Begin by separating observed and planned amounts. The $900 is an observed opening balance for the fictional case, but the amount is not entirely available for savings. The household has separately identified $180 already designated for the school purchase, a $420 electricity bill due before the next deposit, and an unrelated $120 personal goal. It is possible for the household to revise those designations, but the initial plan must label them rather than counting the full $900 twice.",
      "An available planning balance can be expressed as $900 less the $420 scheduled bill and less the $120 unrelated goal, if the household confirms that these amounts are legitimate separate obligations. This leaves $360 before any school allocation is considered. The exercise assumes that the $180 existing school allocation is already included within that $900 and should not be subtracted again. The unassigned amount is $360, not $900, and it is not known to be safe after other unlisted needs.",
      "The two target costs are measured differently. The $300 school purchase is due in four months, and $180 is already designated for it, leaving $120. The repair estimate is $1,200 and due in ten months, with no eligible amount set aside. Equal monthly planning estimates would initially be $30 per month for the school goal and $120 per month for the repair goal. These values are conditional on exact timing and on the assumption that all of the $360 unassigned balance can remain undisturbed.",
      "A calculation is not an affordability judgment. The household may have variable income, share responsibilities, encounter a new cost, or prefer another timing pattern. Before choosing the schedule, it should verify take-home income, recent expenses, provider estimates, and account access. The examples use whole-dollar arithmetic for readability. Real planning should preserve cents and should not invent information that the household has not recorded. It should also mark which amounts are observed and which remain hypothetical.",
    ],
    tables: [{
      title: "Initial fictional balance",
      headers: ["Input", "Amount", "Treatment"],
      rows: [
        ["Opening balance", "$900", "Observed in the exercise"],
        ["Bill due before next deposit", "$420", "Already scheduled; not savings"],
        ["Unrelated goal", "$120", "Separate designation"],
        ["Existing school allocation", "$180", "Included in the opening balance"],
        ["Unassigned planning balance", "$360", "Before new or revised designations"],
      ],
    }],
    exercise: "Create a purpose ledger with four columns: observed amount, designated amount, remaining target, and review trigger. Populate it for the school purchase and repair estimate.",
    references: [references.cfpbToolkit, references.cfpbCashFlow],
  },
  {
    id: "",
    title: "Build monthly contribution estimates and test the first gap",
    editorialStatus: "research_completed",
    learningObjectives: [
      "Calculate equal-period estimates for two savings purposes.",
      "Identify the effect of a due-date gap on the monthly plan.",
      "Test affordability with a range instead of assuming an exact income value.",
    ],
    paragraphs: [
      "The equal-contribution calculation for the school purchase is remaining target divided by periods remaining. The estimate is $300 minus $180, or $120, divided by four months, which gives $30 per month. For the repair estimate, $1,200 divided by ten months gives $120 per month. Together, the first four months have a planning contribution of $150 per month if the household follows both equal schedules and makes no withdrawals.",
      "Test those contributions against the $360 unassigned planning balance and the due dates. No monthly income is yet guaranteed in this fictional exercise. Suppose take-home deposits are uncertain within a range of $1,700 to $1,900 for the first month, after $1,100 of essential recurring costs are scheduled. The $150 contributions use $150 of a $600 to $800 high-level remainder. Those numbers leave $450 to $650 for flexible costs, another obligation, or a lower contribution, but they do not prove that a relevant account balance is actually available.",
      "A lower-income month would require a revised plan. If an unexpected $200 household cost occurs, the contribution remainder from the first-month range becomes $250 to $450 before the $150 savings contribution. After reserving $150, a remaining $100 to $300 is available for other flexible purposes. The range is illustrative, not a prediction or a claim about income support, benefit eligibility, tax deductions, or consumer protections. A real household should verify the current income and exact essential costs.",
      "The repair and school goals do not require both funds to be placed in the same account. The worksheet can show separate purposes inside one account or list the balances by goal, but it must not add the opening balance, the target, and the planned contribution as three sources of cash. A target is future or desired; an observed balance is current; a contribution is a planned transaction. Keeping these categories separate avoids false precision.",
      "At the school purchase deadline, four $30 contributions would add $120 to the $180 already designated. The goal would be $300 in the worksheet, assuming no withdrawals and no estimate changes. The repair goal would have received four $120 contributions, or $480, leaving $720 over six months. The next review should occur before the school purchase, when a current price and the repair estimate can be checked. Review timing protects a household from preserving an outdated estimate simply because it first appeared in a worksheet. It gives later reviewers a clear reason to verify, revise, or retain every purpose amount.",
    ],
    formulas: [{
      expression: "Equal-period estimate = (target − eligible amount already designated) ÷ periods remaining",
      explanation: "The formula gives an arithmetic schedule under stated assumptions; it does not establish affordability.",
      variables: [
        { symbol: "target", meaning: "The estimated purpose amount." },
        { symbol: "eligible amount", meaning: "A current amount assigned only to that purpose." },
        { symbol: "periods remaining", meaning: "The number of contribution dates before the estimated deadline." },
      ],
      workedCalculation: "School: ($300 − $180) ÷ 4 = $30. Repair: $1,200 ÷ 10 = $120.",
    }],
    tables: [{
      title: "Four-month planning view",
      headers: ["Goal", "Current assigned", "Remaining", "Months", "Monthly estimate"],
      rows: [
        ["School purchase", "$180", "$120", "4", "$30"],
        ["Repair estimate", "$0", "$1,200", "10", "$120"],
        ["Combined first-month plan", "Not additional cash", "$1,320 total remaining", "Different timelines", "$150"],
      ],
    }],
    exercise: "Calculate the four-month school total and the repair total after four months. Then build one low-income and one higher-income scenario using evidence available to the fictional household.",
    references: [references.cfpbToolkit, references.cfpbCashFlow],
  },
  {
    id: "",
    title: "Apply an income-change scenario to the savings schedule",
    editorialStatus: "research_completed",
    learningObjectives: [
      "Compare a baseline schedule with a lower-income scenario.",
      "Protect essential obligations before changing flexible savings contributions.",
      "Explain why a revised schedule remains a conditional planning decision.",
    ],
    paragraphs: [
      "The baseline schedule assumes $150 of monthly contributions. Now introduce a fictional income interruption in month three. Take-home income falls by $350, while essential bills remain unchanged. The household can verify actual deposits and the current bill schedule before revising anything. The scenario is not a promise that income will fall or a prediction that replacement income will arrive.",
      "One transparent response is to pause the repair contribution while the school contribution remains protected. If the repair contribution of $120 is deferred, the reduced month has $30 still directed to the school purchase. After the month, the household can review whether its repair estimate, remaining time, and account balance have changed. Pausing a contribution is not the same as canceling a goal or saying the repair cost has disappeared.",
      "The repair schedule now has fewer than ten months of automatic contributions because one month has been skipped. Suppose the household has made two $120 contributions before month three and has no existing repair allocation. If the $120 pause occurs, the repair account has $240 assigned. With seven monthly periods and the original estimate unchanged, the remaining $960 divided by seven gives a revised equal estimate of about $137.14 per month. The total should be rounded only after deciding whether the household plan uses cents or whole dollars.",
      "Alternative treatments are possible. The household could lower both contributions evenly, preserve the repair goal and reduce the school goal, or decline to revise the schedule until the income interruption ends. Each option has a different tradeoff. It should be reviewed against the household's essential bills, the school purchase deadline, repair uncertainty, account access, and the risk of creating another shortfall.",
      "Do not count the skipped $120 repair contribution as savings that can be spent. It did not enter the goal account and should remain uncommitted unless the household explicitly chooses another use. A future contribution can compensate for the skipped month only if the household verifies that it can afford the revised amount. If a provider, benefit, or employer provides support, verify the current terms separately rather than assuming a payment or entitlement. Record the decision date and the evidence used so that later family members or reviewers can understand why the contribution changed. The revised plan should show the skipped period, not hide it inside a new monthly number. It should retain the original contribution assumption until a verified schedule replaces it.",
    ],
    examples: [{
      title: "Income interruption scenario",
      illustrative: true,
      steps: [
        "Before month three, the household has made two $120 repair contributions.",
        "Income falls by $350 in month three while essential costs remain unchanged.",
        "The $120 repair contribution is deferred and the $30 school contribution remains protected.",
        "Repair savings are $240, with $960 remaining across seven periods.",
        "The revised equal repair estimate is $960 ÷ 7, or about $137.14 per month.",
      ],
      conclusion: "A deferred contribution changes the schedule; it does not erase the remaining target or prove the revised amount is affordable.",
    }],
    tables: [{
      title: "Compare schedule choices",
      headers: ["Choice", "Month-three repair contribution", "School contribution", "What changes"],
      rows: [
        ["Pause repair", "$0", "$30", "Repair goal has one fewer period until the original deadline"],
        ["Reduce both", "Less than $120", "Less than $30", "Both targets remain, with revised remainder and timing"],
        ["Wait to decide", "Unchanged or $0 only as a provisional status", "Unchanged or revised", "The plan needs a review date and current evidence"],
      ],
    }],
    exercise: "Recalculate the repair schedule after a two-month pause. State the new monthly estimate, retain the school contribution, and identify one piece of evidence needed before using the revised schedule.",
    references: [references.cfpbToolkit, references.cfpbCashFlow, references.fdicMoneySmart],
  },
  {
    id: "",
    title: "Add a repair-cost shock and decide whether to revise the target",
    editorialStatus: "research_completed",
    learningObjectives: [
      "Test how a changed repair estimate affects a savings schedule.",
      "Distinguish a quote or estimate from an authorization or completed payment.",
      "Document the revised purpose, remaining periods, and evidence check.",
    ],
    paragraphs: [
      "In month six of the fictional case, the repair estimate rises from $1,200 to $1,450. The increase may reflect a different supplier estimate, an expanded scope, or an outdated original value. It does not prove that the repair is necessary or authorized. The household should verify the estimate, possible alternatives, and whether any work or payment is due before deciding whether to replace the planning target.",
      "Assume the household has made four repair contributions of $120, totaling $480, and that the school purchase was completed at $300. The repair target has increased to $1,450, leaving $970. If four months remain until the original deadline, an equal monthly estimate is $970 divided by four, or $242.50. This schedule is not guaranteed to be affordable. It also assumes no withdrawals, no existing repair funds beyond the $480, and no independent emergency purpose.",
      "The household might instead keep the original $1,200 purpose and treat the additional $250 as an uncertain scenario. That approach is transparent if the repair estimate is not yet confirmed and if no authorization exists. A separate scenario account or purpose ledger can show $1,200 in the base target and $250 in a range or contingency. The full $1,450 amount should not be counted twice, even if it is listed in both a base target and a stress scenario.",
      "A quote can have terms, expiration dates, taxes, labor assumptions, and exclusions. A household should review the exact written information where a real decision is involved. A fictional classroom example cannot establish whether a repair is urgent, whether a warranty applies, or whether a benefit or consumer rule affects payment. Local law and the provider's terms control those questions.",
      "Revising a target may be necessary, but it should not automatically replace a current emergency reserve or essential obligation. The household can add a deadline, split a contribution between purposes, or choose a smaller scope supported by a separate estimate. A responsible plan states the tradeoff. It should not promise that a lower target is safe, that all repair work is equivalent, or that an expected cost can be abandoned by changing the worksheet. Every changed target should include a source, access date, and the remaining period used in the calculation. The household should also explain whether its update reflects a confirmed quote, a request for information, or a chosen scenario. It should preserve the original estimate as context after replacing the active planning value.",
    ],
    tables: [{
      title: "Updated repair target",
      headers: ["Item", "Original plan", "Revised evidence"],
      rows: [
        ["Repair estimate", "$1,200", "$1,450 estimated after month six"],
        ["Contributions made", "$480 after four $120 contributions", "Assumed unchanged"],
        ["Remaining target", "$720 in the original plan", "$970 in the revised plan"],
        ["Time remaining", "Six months", "Four months in the fictional revision"],
        ["Equal monthly estimate", "$120", "$242.50 before rounding or affordability review"],
      ],
    }],
    examples: [{
      title: "Recalculate the repair purpose",
      illustrative: true,
      steps: [
        "Confirm four $120 contributions totaling $480.",
        "Replace the $1,200 estimate with a current $1,450 estimate.",
        "Subtract $480 from $1,450 to obtain $970 remaining.",
        "Divide $970 by four remaining periods to calculate $242.50 per month.",
        "Review affordability without treating the arithmetic as a guarantee.",
      ],
      conclusion: "A revised estimate changes the arithmetic; it does not by itself decide whether the household can contribute that amount.",
    }],
    exercise: "Create both a revised-target view and a contingency view for the $250 increase. For each, record the evidence needed and explain which amount would be counted as committed.",
    references: [references.cfpbToolkit, references.cfpbCashFlow, references.fdicMoneySmart],
  },
  {
    id: "",
    title: "Present the plan and complete a peer review",
    editorialStatus: "research_completed",
    learningObjectives: [
      "Present a savings plan with observed, designated, planned, and scenario amounts clearly labeled.",
      "Use peer feedback to verify arithmetic and identify unsupported claims.",
      "Describe the limits of a fictional savings exercise.",
    ],
    paragraphs: [
      "A complete peer review has enough information for another learner to reproduce the case. It should begin with the opening balance and scheduled obligations, then show the school and repair calculations, income-change scenario, and repair estimate revision. The reviewer should know that the $900 opening balance, $420 bill, $120 unrelated goal, and $180 existing school allocation come from the exercise assumptions. A final answer should not present any of these as facts about a real household.",
      "The peer can check whether $900 less $420 less $120 equals $360 and whether the $180 school allocation was inadvertently subtracted twice. It can verify $300 minus $180 divided by four equals $30 and $1,200 divided by ten equals $120. In the income scenario, it can verify the changed repair remainder and the revised $137.14 estimate only after confirming the assumed skipped month and remaining periods.",
      "The reviewer should also test language, not only arithmetic. The statement “I need $242.50 per month” is stronger than the exercise supports; “the arithmetic gives $242.50 under these assumptions, and we have not established affordability” is accurate. Similarly, “the repair will cost $1,450” is unsupported until the relevant quote is current and the household authorizes or encounters that cost. A fictional revision should remain explicitly conditional.",
      "The exercise does not cover every relevant factor. It has no personalized tax, benefit, debt, insurance, housing, disability, family-care, banking, or consumer-law details. It cannot determine which goal is socially or personally more important. A real household may need qualified local advice, accessible account terms, debt counseling, benefits guidance, or emergency support. Those choices require current evidence and should not be inferred from the practice numbers.",
      "The final report can close with a short action list: verify the opening balance and bill; obtain current school and repair estimates; state an income range or date; choose a review date; and preserve purpose-level totals. The action list should mark uncertain items as such. The CFPB toolkit and FDIC Money Smart resources are educational references for the exercise. They do not create a savings target, provide a certified answer, or replace local provider and public-agency guidance. A strong report leaves one clear distinction between a completed action, a proposed action, and an unresolved question. It also states which learner or household member is responsible for obtaining, but not necessarily for deciding, the next piece of evidence. It should identify one review date and one record that could close the most important unresolved question.",
    ],
    tables: [{
      title: "Peer-review checklist",
      headers: ["Check", "Question"],
      rows: [
        ["Purpose ledger", "Is every amount placed in observed, designated, planned, or scenario use?"],
        ["Arithmetic", "Can another learner reproduce every formula and remainder?"],
        ["No double counting", "Is the same balance assigned to more than one purpose?"],
        ["Scenario labels", "Are income changes, quotes, and pauses clearly conditional?"],
        ["Limitations", "Does the report avoid universal claims or individualized advice?"],
      ],
    }],
    exercise: "Prepare a one-page summary and ask a peer to identify one arithmetic issue, one unsupported claim, and one useful missing record. Revise the summary without removing uncertainty.",
    references: [references.cfpbToolkit, references.cfpbCashFlow, references.fdicMoneySmart],
  },
];

const questions: Omit<LessonQuestion, "id">[] = [
  {
    type: "multiple-choice",
    prompt: "What is the unassigned planning balance in the initial fictional case?",
    options: ["$900", "$360", "$180", "$1,200"],
    answer: "$360",
    explanation: "$900 minus the $420 bill and $120 unrelated goal leaves $360, before separate purpose decisions.",
  },
  {
    type: "multiple-choice",
    prompt: "What is the initial equal monthly estimate for the school purchase?",
    options: ["$30", "$75", "$120", "$150"],
    answer: "$30",
    explanation: "The $300 target less the $180 existing allocation leaves $120, divided by four months equals $30.",
  },
  {
    type: "multiple-choice",
    prompt: "What is the initial monthly repair estimate?",
    options: ["$100", "$120", "$150", "$300"],
    answer: "$120",
    explanation: "The $1,200 repair estimate divided by ten months gives $120 per month under the stated assumptions.",
  },
  {
    type: "multiple-choice",
    prompt: "Why should the $150 combined contribution be described as conditional?",
    options: [
      "Because the fictional household may not have $150 available",
      "Because whole-dollar arithmetic is illegal",
      "Because every savings goal must use the same account",
      "Because the targets are already guaranteed",
    ],
    answer: "Because the fictional household may not have $150 available",
    explanation: "The contribution estimate is not proof of affordability or of available cash.",
  },
  {
    type: "multiple-choice",
    prompt: "After pausing the repair contribution for one month, what repair amount remains to the original goal before revision?",
    options: ["$840", "$960", "$1,080", "$1,200"],
    answer: "$960",
    explanation: "After two $120 contributions, $240 has been assigned from a $1,200 target, leaving $960 before any revised estimate.",
  },
  {
    type: "multiple-choice",
    prompt: "With seven months remaining after the pause, what revised equal repair estimate is calculated?",
    options: ["$137.14", "$120", "$150", "$242.50"],
    answer: "$137.14",
    explanation: "$960 divided by seven is approximately $137.14, subject to rounding and affordability review.",
  },
  {
    type: "multiple-choice",
    prompt: "What is the revised repair remainder if the estimate rises to $1,450 after four $120 contributions?",
    options: ["$970", "$720", "$1,200", "$250"],
    answer: "$970",
    explanation: "Four $120 contributions provide $480, and $1,450 minus $480 equals $970.",
  },
  {
    type: "multiple-choice",
    prompt: "If four months remain after the repair estimate revision, what equal monthly estimate is produced?",
    options: ["$242.50", "$137.14", "$120", "$360"],
    answer: "$242.50",
    explanation: "The $970 revised remainder divided by four months gives $242.50.",
  },
  {
    type: "true-false",
    prompt: "A quote or estimate proves that a repair is necessary and authorized.",
    options: ["True", "False"],
    answer: false,
    explanation: "A quote may describe a possible scope or price; authorization and necessity depend on separate facts and terms.",
  },
  {
    type: "multiple-choice",
    prompt: "Which statement is most accurate for the peer-reviewed plan?",
    options: [
      "The arithmetic proves one universal savings target",
      "The plan becomes complete when it includes a confident recommendation",
      "The plan labels evidence, assumptions, targets, and limitations",
      "A fictional scenario establishes real household eligibility",
    ],
    answer: "The plan labels evidence, assumptions, targets, and limitations",
    explanation: "A useful exercise records evidence and limits instead of converting fictional arithmetic into universal or personal advice.",
  },
];

export const authoredHouseholdSavingsPracticalExerciseLesson = {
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
