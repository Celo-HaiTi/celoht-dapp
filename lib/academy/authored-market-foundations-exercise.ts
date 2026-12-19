import type { LessonPage, LessonQuestion } from "./lessons.ts";
import { marketFoundationsReferences as references } from "./authored-market-foundations.ts";

type AuthoredMarketLesson = {
  courseId: string;
  lessonId: string;
  language: "en";
  pages: [LessonPage, LessonPage, LessonPage, LessonPage, LessonPage];
  questions: LessonQuestion[];
};

const lessonId = "market-foundations-and-structure-chapter-1-lesson-4";

const pages: LessonPage[] = [
  {
    id: `${lessonId}-authored-page-1-en`,
    title: "Prepare an evidence ledger for the case",
    editorialStatus: "research_completed",
    learningObjectives: [
      "Separate supplied case assumptions from evidence of completed events.",
      "Build a transaction record with source, time, quantity, and status fields.",
      "Protect privacy while preparing a market-structure exercise.",
    ],
    paragraphs: [
      "This practical exercise uses the fictional Northline Tools bond case from the previous lesson. The proposed primary issue consists of 1,000 bonds at $100 each; the exercise assumes a 5 percent annual coupon. A later secondary-market snapshot shows a $97.80 bid and a $98.20 ask per bond. An investor's sell limit is 40 bonds at $98.10, and a hypothetical execution record reports 20 bonds filled at that price. These values are provided for practice and do not describe an actual issuer, account, market quote, or trade.",
      "Begin with an evidence ledger, not a conclusion. Create one row for each claim and label it as a supplied assumption, calculation, quote, order instruction, reported execution, settlement record, or unknown. Record the time and source status for market data. If a date or time is not included in the case, write “not supplied” rather than inventing one. This matters because a quote from one moment cannot automatically verify an execution at a later moment, and an exercise assumption is not the same as a live record.",
      "Use columns for event, instrument, side, quantity, price and units, time, source, status, and limitation. Keep issuer-level primary issuance rows separate from holder-to-holder secondary trading rows. Include a separate field for costs so gross arithmetic cannot be mistaken for net cash. If a field does not apply or is not known, identify that explicitly. A blank cell can look like an oversight, while a named unknown shows that the learner noticed the evidence gap.",
      "A robust evidence ledger also notes the jurisdiction and instrument type. The cited FINRA resources concern U.S. securities education; they do not prove the rules for a bond issued in another country or held through a different account. The case does not provide an offering statement, broker confirmation, transaction timestamp, cost schedule, or settlement record. Therefore, its amounts remain assumptions or hypothetical reports. Do not copy personal account numbers or confidential client data into a class exercise.",
      "Before calculation, write a scope sentence: “This exercise analyzes hypothetical U.S.-style securities examples and supplied teaching values; it does not verify a real offering or recommend a transaction.” This sentence prevents the table from being reused out of context. Then identify which arithmetic can be reproduced and which conclusions require more evidence. The exercise is successful when another learner can trace each total to a row, see what is assumed, and distinguish the transaction's stages.",
      "For example, the issue quantity and price are case inputs, whereas the $100,000 gross amount is a calculation. The bid and ask are another supplied snapshot; the $0.40 spread is derived from them. The 20-bond execution is described as hypothetical evidence and should not be reported as a live fill. This vocabulary lets the reviewer check both the math and the status of each statement without making assumptions about missing data.",
    ],
    exercise: "Create the evidence-ledger columns and enter the issue proposal, quote, sell limit, and 20-bond partial-fill record. Mark at least four missing facts without guessing.",
    examples: [{
      title: "Evidence-ledger example",
      illustrative: true,
      steps: [
        "Classify the proposed issue as a supplied assumption.",
        "Classify the $97.80/$98.20 quote as a snapshot and the 20-bond fill as a hypothetical execution record.",
        "Mark closing status, time alignment, fees, and the remainder as unknown.",
      ],
      conclusion: "The ledger records the evidence status before calculating or interpreting the case.",
    }],
    references: [references.bonds, references.orderTypes],
  },
  {
    id: `${lessonId}-authored-page-2-en`,
    title: "Reconcile the primary-issue figures",
    editorialStatus: "research_completed",
    learningObjectives: [
      "Recalculate the gross issue amount and simplified coupon amount.",
      "Identify why net proceeds and actual closing status remain unknown.",
      "Check the units and assumptions used in a market calculation.",
    ],
    paragraphs: [
      "For the proposed issue, multiply the 1,000 bonds by the assumed $100 sale price per bond. The result is $100,000 gross if the full quantity is sold at that price and the issue closes. Record this as a conditional calculation, not as confirmed proceeds. The exercise supplies no transaction fees, discounts, allocation status, unpaid subscriptions, taxes, or closing statement. It therefore does not support a net-proceeds figure or the factual claim that Northline actually raised $100,000.",
      "The stated 5 percent annual coupon on $100 face amount gives a simplified $5 per bond for a full year. Across 1,000 bonds, the arithmetic is $5,000 if all bonds remain outstanding for the period and the contract uses the assumed annual payment convention. This is the coupon amount implied by the exercise terms, not a guarantee of payment or a complete return calculation. If coupons are paid on different dates, accrued interest or other provisions apply, the actual cash flow follows the contract.",
      "Audit each calculation by checking units before multiplying. The issue quantity is bonds, the issue price is dollars per bond, and the product is dollars. The coupon rate is annual, and the face amount is dollars per bond; multiplying by the number outstanding gives an annual dollar amount under the stated assumptions. If a learner treats 5 percent as 5 dollars without applying it to face value, the result is wrong. If quantity and price refer to different issue sizes, the comparison is invalid.",
      "A primary issuance creates new claims under offering terms. Evidence that an issue was proposed may establish intent but not completed sales. Evidence that an order was placed may establish an instruction but not final payment. A closing record, allocation data, bank or settlement information, and the governing documents may be needed to establish different stages. Which records are authoritative depends on the issue and jurisdiction. A course exercise cannot substitute for them or tell a learner how to participate in an offering.",
      "Write a two-part finding: first, the arithmetic supports a $100,000 hypothetical gross amount under the supplied quantity and price; second, net proceeds and completed issuance status remain unverified. Add the source date or note that none was supplied. This style avoids overstating what the calculation proves. If you change a case input, preserve the original scenario and label the new value separately so a reviewer can reproduce the baseline and compare it with the variation.",
      "If a learner assumes that all fees equal zero, that creates a different scenario but does not fill the evidence gap. Record the assumption explicitly and continue to call the amount gross. If the quantity sold changes, recalculate the gross figure from the changed quantity rather than editing the original result. A dated revision makes it clear which version of the case is being discussed.",
    ],
    formulas: [{
      expression: "Gross issue amount = quantity × issue price; annual coupon amount = face amount × coupon rate × quantity",
      explanation: "Use the exercise values only; closing, fees, payment dates, and actual issuer performance are not established by these formulas.",
      variables: [
        { symbol: "quantity", meaning: "The number of bonds assumed sold or outstanding." },
        { symbol: "issue price", meaning: "The hypothetical price per bond in the proposed issue." },
        { symbol: "face amount", meaning: "The principal amount specified for each hypothetical bond." },
        { symbol: "coupon rate", meaning: "The stated annual percentage under the exercise assumption." },
      ],
      workedCalculation: "1,000 × $100 = $100,000 gross; $100 × 0.05 × 1,000 = $5,000 annual coupon amount.",
    }],
    exercise: "Calculate the gross issue and coupon amounts independently. Write one sentence explaining what each result supports and one sentence naming what it cannot establish.",
    references: [references.bonds],
  },
  {
    id: `${lessonId}-authored-page-3-en`,
    title: "Calculate the secondary quote and hypothetical sale",
    editorialStatus: "research_completed",
    learningObjectives: [
      "Calculate the spread and midpoint from a two-sided quote.",
      "Compute gross proceeds for a hypothetical secondary sale.",
      "Keep a quote, a possible transaction, and an executed trade distinct.",
    ],
    paragraphs: [
      "The case's fictional bid is $97.80 per bond and its ask is $98.20. The quoted spread is ask minus bid, or $0.40 per bond. The arithmetic midpoint is $98.00. These numbers summarize the supplied snapshot; they do not show that the bond traded at $98.00, that every holder can sell there, or that a buyer will accept the full 40-bond quantity. The time, venue, displayed size, and reliability of the quote were not supplied, so any real-world interpretation remains limited.",
      "If all 40 existing bonds were sold at $98 each, gross secondary proceeds would be 40 × $98 = $3,920 before transaction costs. This is a hypothetical resale between holders, not additional proceeds to the issuer. If an execution report instead shows 20 bonds at $98.10, the reported partial fill has gross arithmetic of 20 × $98.10 = $1,962. These calculations answer different questions and must not be added or substituted without labeling their transaction and quantity.",
      "A sell limit of $98.10 sets a minimum execution price under the order instruction. The displayed bid is $97.80, which is below that minimum; in the simplified snapshot, the order is not immediately marketable against the displayed bid. That observation does not predict whether the order later fills. The bid may change, other interest may arrive, routing may differ, or the order may expire or be canceled. FINRA's order-types guidance emphasizes that price constraints can come with execution uncertainty.",
      "Compare a reported fill with the quote only if their timestamps, instrument identifiers, price units, venue information, and conditions are aligned. If the reported 20 bonds were executed at $98.10 at a different time from the $97.80/$98.20 snapshot, the initial quote cannot by itself establish the available market at execution. Do not declare the result “better than midpoint” or “poor execution” without a valid benchmark and complete data. A numerical comparison may be arithmetically correct while its interpretation is unsupported.",
      "The evidence ledger should therefore have separate rows for the quote, the order instruction, and the reported fill. The quote is displayed interest; the sell limit is an instruction; the 20-bond fill is a hypothetical execution record. The remaining 20 bonds have no supplied status. Settlement is also unknown. Write these distinctions explicitly, because using a single field labeled “sale” would conceal whether the amount was requested, quoted, executed, or completed.",
      "When copying the case into a spreadsheet, keep per-bond values in one column and total cash amounts in another. This prevents accidentally subtracting a per-unit spread from an aggregate order total or multiplying an already aggregated figure a second time. Add a note whenever values are rounded. The exercise uses exact cents for its arithmetic and does not model accrued interest or other bond conventions.",
    ],
    formulas: [{
      expression: "Spread = ask − bid; gross secondary amount = executed quantity × execution price",
      explanation: "The spread and sale amount are calculations on hypothetical inputs; neither establishes that all requested bonds traded.",
      variables: [
        { symbol: "bid", meaning: "Displayed buying interest per bond in the supplied quote." },
        { symbol: "ask", meaning: "Displayed selling interest per bond in the supplied quote." },
        { symbol: "executed quantity", meaning: "The quantity supported by an execution record, not merely requested." },
        { symbol: "execution price", meaning: "The price in the record for the stated fill." },
      ],
      workedCalculation: "$98.20 − $97.80 = $0.40 spread; 20 × $98.10 = $1,962 gross partial fill.",
    }],
    exercise: "Calculate the spread, midpoint, hypothetical 40-bond amount at $98, and 20-bond fill amount at $98.10. Label which values are quote calculations and which depend on a hypothetical execution.",
    references: [references.orderTypes, references.bonds],
  },
  {
    id: `${lessonId}-authored-page-4-en`,
    title: "Reconcile transaction stages and unresolved quantities",
    editorialStatus: "research_completed",
    learningObjectives: [
      "Reconstruct the case timeline without combining unrelated cash flows.",
      "Identify the status of the unfilled quantity and settlement.",
      "Explain how mismatched timestamps can undermine a comparison.",
    ],
    paragraphs: [
      "Place the case events in chronological order only where the information supports it. The proposed issue comes before a later resale in the fictional narrative, but no exact dates are supplied. The secondary quote is a snapshot; the sell limit is an instruction; the 20-bond execution is a later hypothetical report. Without timestamps, the learner cannot establish how much time passed between quote and order, whether the quote was still active, or whether the partial fill occurred at the same venue.",
      "The original sell order requests 40 bonds. The hypothetical execution record reports 20 bonds sold at $98.10. The arithmetic of that fill is $1,962 gross. The unfilled or remaining 20 bonds may still be open, may have been canceled, may have expired, or could have been executed later; the exercise gives no status. Do not choose one of those possibilities as fact. A current order-status record or later execution confirmation is needed to resolve the remainder.",
      "If a separate hypothetical report later shows the remaining 20 sold at $98.05, then the combined gross proceeds across both fills are $1,962 plus $1,961, or $3,923. This combined calculation is valid only if both records refer to the same seller, instrument, and original case, the two quantities total 40, and neither record is duplicated or corrected. Fees and settlement remain separate. If the later record is only a quote or indication, it cannot be counted as a completed fill.",
      "Do not combine primary and secondary cash flows in one total called “issuer financing.” The $100,000 primary figure is a conditional gross issue calculation from a proposed sale of new bonds. The $3,920 secondary figure assumes a separate resale of 40 existing bonds at $98. The $1,962 amount is a hypothetical partial execution for 20 bonds at $98.10. They refer to different stages and quantities. If the actual issuance and execution are not verified, keep each number labeled conditional or hypothetical.",
      "A chronology is not complete until the analyst checks order status, execution records, costs, and settlement. A trade can be reported as executed while the remaining order is still pending. A settlement record can confirm completion of obligations but does not establish that the transaction was suitable or fairly priced. If the case contains conflicting times or quantities, preserve the conflict and identify the source needed to reconcile it. A clear “unknown” is better than a fabricated timeline that makes the case appear complete.",
      "The peer reviewer should check that the original requested quantity remains 40, the reported executed quantity is 20, and the arithmetic remainder is 20 only as an unfilled quantity at that record point. It is not necessarily the current open quantity because the order could have changed later. A current status record is required before describing what remains active. This distinction helps prevent a historical partial fill from being mistaken for a present account position.",
    ],
    tables: [{
      title: "Case-stage reconciliation",
      headers: ["Event", "Supported amount or status", "Unresolved evidence"],
      rows: [
        ["Proposed primary issue", "$100,000 gross if all 1,000 sell at $100 and close", "Actual closing and net proceeds"],
        ["Secondary quote", "$97.80 bid / $98.20 ask snapshot", "Time, venue, displayed size, current availability"],
        ["Sell order", "40 at $98.10 minimum", "Current status and routing"],
        ["Partial execution", "20 at $98.10; $1,962 gross", "Remaining 20, costs, and settlement"],
      ],
    }],
    exercise: "Reconcile the proposed issue and secondary order in separate rows. Add a status for the remaining 20 bonds and name the record that could confirm it.",
    references: [references.bonds, references.orderTypes],
  },
  {
    id: `${lessonId}-authored-page-5-en`,
    title: "Submit a verified case note with bounded conclusions",
    editorialStatus: "research_completed",
    learningObjectives: [
      "Present a reproducible case analysis with labeled assumptions and calculations.",
      "State two conclusions supported by the exercise and two that are not supported.",
      "Use peer review to check units, quantities, transaction stages, and sources.",
    ],
    paragraphs: [
      "Submit a concise case note with four sections: scope and sources, primary issue, secondary quote and order, and limitations. In the primary section, show the 1,000 × $100 gross calculation and the $5,000 simplified annual coupon amount, both tied to the exercise assumptions. State that net issue proceeds and closing status are unknown. This phrasing makes the difference between mathematical implication and observed financing explicit.",
      "In the secondary section, show the $0.40 spread and $98.00 midpoint from the supplied quote, then calculate the hypothetical 40-bond resale at $98 as $3,920 gross. Separately report the 20-bond partial execution at $98.10 as $1,962 gross. Do not report the remaining 20 as sold or settled unless a separate record supports it. If you present a hypothetical later fill at $98.05, label it as a scenario rather than adding it to the original case facts.",
      "A peer reviewer should be able to trace every product to its units: bonds × dollars per bond = dollars; ask − bid = dollars per bond; and coupon rate × face amount × quantity = annual coupon amount under the stated assumptions. The reviewer should also check that the primary-issue total and secondary resale amount are not combined, and that quotes, orders, executions, and settlement are not collapsed into one status. Arithmetic should be checked independently before conclusions are reviewed.",
      "State what the case supports: conditional arithmetic under supplied assumptions, a distinction between primary financing and a secondary transfer, and a partial-fill calculation. State what it does not support: actual issue completion, actual net proceeds, the remaining order's status, settlement, issuer creditworthiness, best execution, or suitability. The case is fictional and the FINRA references are U.S.-focused educational resources. A real inquiry needs current issuer and transaction records and the rules applicable to its instrument and jurisdiction.",
      "Protect the integrity of the note by retaining source names, access dates, and any missing fields. Do not include private customer information. If new evidence becomes available, add it with its date and source instead of silently overwriting the exercise assumption. A reproducible case note is a training artifact, not proof of a trade or an investment recommendation. It is complete when a reader can reproduce the calculations, distinguish the transaction stages, and identify the next evidence needed to resolve the open questions.",
      "Before submission, check that every table title identifies its scope, every dollar value includes its unit, and every conclusion uses conditional wording where evidence is hypothetical. Ask a peer to select one result and trace it from input through formula to conclusion. If the peer cannot do so, add the missing assumption or source. Clear documentation is part of the exercise outcome, not merely a presentation preference.",
    ],
    exercise: "Submit the four-section case note and a peer-review checklist confirming arithmetic, units, primary-versus-secondary flow, partial-fill status, source scope, and at least three limitations.",
    references: [references.stocks, references.bonds, references.orderTypes],
  },
];

const questionDrafts: Omit<LessonQuestion, "id">[] = [
  {
    type: "number",
    prompt: "What is the conditional gross issue amount for 1,000 new bonds at $100 each?",
    answer: 100000,
    explanation: "1,000 × $100 = $100,000 gross if all bonds are sold at the assumed price and the issue closes.",
  },
  {
    type: "number",
    prompt: "What is the simplified annual coupon amount for 1,000 bonds with $100 face value and a 5% annual coupon?",
    answer: 5000,
    explanation: "$100 × 0.05 × 1,000 = $5,000 under the full-year exercise assumptions.",
  },
  {
    type: "number",
    prompt: "What is the spread between a $97.80 bid and a $98.20 ask?",
    answer: 0.4,
    explanation: "$98.20 − $97.80 = $0.40 per bond.",
  },
  {
    type: "number",
    prompt: "If all 40 bonds hypothetically sell at $98 each, what is the gross amount?",
    answer: 3920,
    explanation: "40 × $98 = $3,920 before costs.",
  },
  {
    type: "number",
    prompt: "What is the gross amount for the reported 20-bond fill at $98.10?",
    answer: 1962,
    explanation: "20 × $98.10 = $1,962 for the partial execution.",
  },
  {
    type: "number",
    prompt: "How many bonds in the original 40-bond order have no status supplied after the 20-bond partial fill?",
    answer: 20,
    explanation: "The case reports 20 of the 40 bonds filled; it does not state the status of the remaining 20.",
  },
  {
    type: "true-false",
    prompt: "The exercise provides enough evidence to calculate actual net proceeds from the primary issue.",
    answer: false,
    explanation: "Fees, discounts, closing status, and other deductions are not supplied, so only a conditional gross amount can be calculated.",
  },
  {
    type: "multiple-choice",
    prompt: "Which statement is supported by a record of a 20-bond partial execution?",
    options: [
      "All 40 bonds settled",
      "20 bonds were reported executed under the record's stated conditions",
      "The issuer received the resale proceeds",
      "The remaining 20 will execute",
    ],
    answer: "20 bonds were reported executed under the record's stated conditions",
    explanation: "A partial-execution record supports the stated quantity and conditions only; the remainder and settlement require separate evidence.",
  },
  {
    type: "multiple-choice",
    prompt: "Why should the $100,000 primary issue and $3,920 resale amounts not be combined as issuer proceeds?",
    options: [
      "They describe different transactions with different cash-flow recipients",
      "They use the same issuer name",
      "Both are guaranteed amounts",
      "The secondary sale changes the original issue quantity",
    ],
    answer: "They describe different transactions with different cash-flow recipients",
    explanation: "The primary issue may provide funds to the issuer; the secondary resale transfers an existing bond between holders.",
  },
  {
    type: "short-answer",
    prompt: "Name one record needed to determine whether the remaining 20 bonds were sold.",
    answer: "A current order-status record or later execution confirmation is needed.",
    explanation: "The case does not report whether the remainder stayed open, expired, was canceled, or later executed.",
  },
];

const questions: LessonQuestion[] = questionDrafts.map((question, index) => ({
  ...question,
  id: `${lessonId}-authored-en-q${index + 1}`,
}));

export const authoredMarketFoundationsExerciseLesson: AuthoredMarketLesson = {
  courseId: "trading-market-foundations",
  lessonId,
  language: "en",
  pages: pages as AuthoredMarketLesson["pages"],
  questions,
};
