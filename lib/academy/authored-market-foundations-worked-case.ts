import type { LessonPage, LessonQuestion } from "./lessons.ts";
import { marketFoundationsReferences as references } from "./authored-market-foundations.ts";

type AuthoredMarketLesson = {
  courseId: string;
  lessonId: string;
  language: "en";
  pages: [LessonPage, LessonPage, LessonPage, LessonPage, LessonPage];
  questions: LessonQuestion[];
};

const lessonId = "market-foundations-and-structure-chapter-1-lesson-3";

const pages: LessonPage[] = [
  {
    id: `${lessonId}-authored-page-1-en`,
    title: "Define the fictional financing case and its boundaries",
    editorialStatus: "research_completed",
    learningObjectives: [
      "Separate the issuer's proposed funding from an investor's later resale.",
      "Identify the stated assumptions and missing documents in a fictional bond case.",
      "Keep gross calculations distinct from confirmed net proceeds.",
    ],
    paragraphs: [
      "This worked case follows a fictional manufacturer, Northline Tools, that proposes to issue 1,000 bonds with a stated face amount of $100 each. The exercise assumes the bonds are sold at face value, the offering closes, no purchaser default occurs during the sale, and no fees or discounts are deducted from the headline total. These assumptions allow basic arithmetic; they do not describe an actual company, current market, investment opportunity, or legal offering. The fictional name and amounts must not be copied into a real transaction analysis.",
      "The first question is primary financing: if all 1,000 new bonds are sold at $100 each and the issue closes under the assumptions, the gross subscription amount is $100,000. Gross is deliberate wording. The exercise does not provide underwriting costs, legal expenses, discounts, taxes, settlement failures, or other deductions, so net proceeds cannot be calculated. A proposed issue is not proof that securities were offered, purchased, or paid for. In a real case, the offering documents and completion records would establish terms and actual cash flows.",
      "The bond has a hypothetical annual coupon rate of 5 percent on its $100 face amount. If the contractual term specifies an annual coupon and all 1,000 bonds remain outstanding for the full year, the arithmetic coupon amount for that year is $5 per bond, or $5,000 across the issue. This is a calculation from exercise assumptions, not a promise that an issuer will make payments. The governing contract, payment schedule, defaults, corporate actions, and applicable law determine actual rights and events.",
      "FINRA describes bonds as debt securities with defined terms between an issuer and an investor and notes that organizations can issue bonds to raise capital. That general description helps frame the case, but it does not verify Northline's hypothetical issue. A learner must distinguish an educational example from issuer-specific evidence. A term sheet may summarize proposed terms; final offering documents, allocation records, cash movement, and settlement data may be needed to establish what was issued and completed.",
      "The case also includes an existing bondholder who may later sell 40 of the bonds to another investor for a hypothetical $98 each. This secondary trade is separate from the original offering. The buyer's gross payment to the seller would be $3,920 if all 40 bonds execute at that price, before any transaction costs and subject to settlement. The issuer does not automatically receive this resale amount. We will track each flow separately and identify which facts are assumptions, calculations, reported events, and unknowns.",
    ],
    tables: [{
      title: "Case assumptions and evidence status",
      headers: ["Input", "Exercise assumption", "Real-world evidence not supplied"],
      rows: [
        ["New issue", "1,000 bonds at $100 face each", "Final offering terms and closing record"],
        ["Coupon", "5% annual rate on $100 face amount", "Contract, payment dates, and issuer performance"],
        ["Resale", "40 existing bonds at $98 each", "Current quote, execution report, costs, and settlement"],
      ],
    }],
    exercise: "Label each case item as an assumption, a calculation, or an unknown. Name two documents or records needed to verify that the fictional issue actually closed.",
    references: [references.bonds],
  },
  {
    id: `${lessonId}-authored-page-2-en`,
    title: "Calculate gross issuance proceeds and stated coupon amounts",
    editorialStatus: "research_completed",
    learningObjectives: [
      "Calculate gross proceeds from a stated quantity and price per bond.",
      "Calculate a simplified annual coupon amount from face value and rate.",
      "Explain why these calculations do not establish net proceeds or payment certainty.",
    ],
    paragraphs: [
      "For the primary issue, multiply the assumed quantity by the assumed sale price per bond: 1,000 × $100 = $100,000 gross. This calculation answers a narrow question: what is the headline purchase amount if every bond is sold at the stated price and the transaction completes? It does not answer how much cash the issuer ultimately retains. If fees, discounts, taxes, or other costs are not supplied, the correct net-proceeds result is unknown rather than an invented estimate.",
      "To compute the simplified coupon amount, apply the stated rate to face value. Five percent of $100 is $5 per bond for a full year under the exercise convention. For all 1,000 bonds, $5 × 1,000 = $5,000 in stated annual coupon obligations if every bond remains outstanding and the terms call for annual payment. If payments are semiannual, the annual amount may be divided across payment dates; the contract controls. Do not treat the annual arithmetic as a guarantee of receipt or as the bond's total return.",
      "A debt instrument's coupon is only one part of its economic terms. Maturity, repayment priority, collateral, covenants, call rights, default provisions, issue price, and accrued interest can affect the investor's rights and total cash flows. A bond may trade above or below face value after issuance. This introductory case omits those features to focus on market stages. FINRA's investor material describes bonds as debt claims and discusses different bond characteristics; learners should consult the actual instrument documentation before interpreting any real bond.",
      "The proceeds calculation also depends on quantity sold and issue price. If only 900 bonds were sold at $100, gross subscriptions under the same simplified assumptions would be $90,000, not $100,000. If all 1,000 were sold at $98, the headline purchase amount would be $98,000. Neither alternative can be called actual proceeds without evidence that the specified quantity and price were accepted and paid. A proposed amount, an allocation, a trade, and settled cash represent different states.",
      "Keep labels attached to the arithmetic in notes and tables: “assumed gross issue amount,” “simplified stated coupon,” and “net proceeds unknown” are more accurate than “company raised $100,000” when no completion evidence exists. Use currency, units, rate period, and number of bonds in every formula. If the face amount is quoted in another denomination or coupon convention, change the formula only after checking the governing terms. Transparent assumptions make a calculation reproducible and prevent an example from being mistaken for a verified financial fact.",
    ],
    formulas: [{
      expression: "Gross issue amount = bonds sold × issue price per bond; simplified annual coupon = face amount × coupon rate × bonds outstanding",
      explanation: "The issue amount assumes the stated quantity is sold and paid for; the coupon calculation assumes a full year and the stated coupon terms.",
      variables: [
        { symbol: "bonds sold", meaning: "The quantity assumed sold in the primary issue." },
        { symbol: "issue price", meaning: "The exercise price per bond, before any omitted costs." },
        { symbol: "face amount", meaning: "The stated principal amount used in the simplified coupon calculation." },
        { symbol: "coupon rate", meaning: "The annual rate specified by the hypothetical terms." },
      ],
      workedCalculation: "1,000 × $100 = $100,000 gross; $100 × 5% × 1,000 = $5,000 simplified annual coupon amount.",
    }],
    exercise: "Recalculate gross issue amounts if 900 bonds sell at $100 and if 1,000 sell at $98. For each, state why the arithmetic alone does not confirm actual proceeds.",
    references: [references.bonds],
  },
  {
    id: `${lessonId}-authored-page-3-en`,
    title: "Trace a secondary resale without adding it to issuer proceeds",
    editorialStatus: "research_completed",
    learningObjectives: [
      "Calculate gross cash for a hypothetical resale of existing bonds.",
      "Trace the buyer, seller, and issuer roles in a secondary trade.",
      "Identify what a resale price does not establish about the issuer or bond.",
    ],
    paragraphs: [
      "After the issue, suppose an investor holds 40 of the fictional bonds and offers them for resale at $98 each. If another investor buys all 40 at that price, the simplified gross payment is 40 × $98 = $3,920. This describes a hypothetical secondary transaction between holders. It does not add $3,920 to the issuer's original $100,000 gross issue amount. It also does not determine the seller's tax result, net proceeds after costs, or the purchaser's future cash flows.",
      "A secondary-market price can differ from the original issue price or face amount because market conditions, interest rates, credit assessments, supply and demand, and instrument-specific features can change. A lower price does not by itself prove that the issuer has defaulted; a higher price does not prove that the bond is risk-free. A traded price is evidence about a particular transaction and context. To understand why it changed, the analyst would need more information about the bond, broader market, timing, quantity, and relevant news or disclosures.",
      "Suppose a fictional quote shows a bid of $97.80 and an ask of $98.20 per bond. The quoted spread is $0.40 and the arithmetic midpoint is $98.00. If a separate record reports a sale at $98.00, that does not prove the price was available for all 40 bonds or that the transaction occurred at the same time and venue as the quote. Compare records only when instrument identifier, time, quantity, units, and market context align. A midpoint is a calculated reference, not necessarily an executable price.",
      "FINRA notes that many corporate bonds trade over the counter and provides fixed-income trade information for many bonds. That is a U.S. market context, not a guarantee of continuous trading in a particular bond. Some instruments trade infrequently, and the most recent report can be stale by the time a new order is considered. A seller's desired price is not proof of an available buyer. A buyer's indication is not proof of a fill. A completed execution and its settlement need separate records.",
      "A useful cash-flow diagram keeps the participants explicit: in the primary issue, purchasers provide funds to the issuer in exchange for newly issued claims, subject to completed terms; in the secondary resale, a purchaser pays the existing holder for an already-issued claim, subject to execution and settlement. The issuer remains responsible for contractual obligations, but the new resale cash does not automatically flow to it. This distinction is essential when interpreting a headline such as “the company raised funds” or “the bond traded at $98.” Ask which transaction and which source support the statement.",
    ],
    tables: [{
      title: "Hypothetical secondary quote",
      headers: ["Measure", "Value per bond", "What it means"],
      rows: [
        ["Bid", "$97.80", "Displayed buying interest under stated conditions"],
        ["Ask", "$98.20", "Displayed selling interest under stated conditions"],
        ["Spread", "$0.40", "Ask minus bid; not a complete cost measure"],
        ["Midpoint", "$98.00", "Arithmetic reference; not a guaranteed execution price"],
      ],
    }],
    exercise: "Calculate the gross resale amount for 40 bonds sold at $98 each. Explain why this amount is not part of the issuer's original primary-issue proceeds.",
    references: [references.bonds, references.orderTypes],
  },
  {
    id: `${lessonId}-authored-page-4-en`,
    title: "Compare a limit instruction with the quote and execution record",
    editorialStatus: "research_completed",
    learningObjectives: [
      "Apply a sell-limit price condition to a hypothetical bond quote.",
      "Distinguish a possible partial execution from a completed order.",
      "Keep execution and settlement evidence separate in the case record.",
    ],
    paragraphs: [
      "Use the fictional quote from the prior page: bid $97.80 and ask $98.20 per bond. The holder submits a sell limit for 40 bonds at $98.10. A sell limit constrains an execution price to the limit or higher, if an execution occurs. The displayed bid is below that minimum, so the order is not immediately marketable against the displayed bid in this simplified snapshot. It may remain open, be routed according to broker procedures, or interact with later buying interest. The quote can change before the order reaches a venue.",
      "If a later execution record shows 20 bonds sold at $98.10, the gross amount for that partial fill is 20 × $98.10 = $1,962. The record supports a claim about those 20 bonds under its stated conditions, assuming it is accurate and not later corrected. It does not establish that the remaining 20 sold, that the whole order was canceled, that $98.10 was the best available price, or that settlement completed. Each additional claim requires its own current evidence.",
      "If a second record later shows the remaining 20 bonds sold at $98.05, the total gross proceeds across the two hypothetical fills would be $1,962 + $1,961 = $3,923 before costs. That total differs from a hypothetical all-40 sale at $98.00, which would produce $3,920 before costs. The comparison illustrates how different fill prices affect gross arithmetic; it does not establish that either execution was better without aligned timestamps, fees, venue details, and market conditions. Do not infer the order's complete outcome from a single partial fill.",
      "A broker interface may show statuses such as received, open, partially filled, filled, canceled, or expired. Interpret each according to that broker's definitions and the market's rules. An execution confirmation generally concerns a trade; a settlement or custody record concerns completion and resulting account positions. If sources disagree, preserve the discrepancy and contact the responsible intermediary rather than choosing the more favorable display. This lesson is educational and does not determine legal ownership, settlement obligations, or remedies for a real account.",
      "FINRA's order-types guidance explains the central market-versus-limit trade-off in U.S. securities: a limit order constrains price but may not execute, while a market order prioritizes execution but can receive a different price from the one quoted. The hypothetical case applies that general concept to a fictional bond; actual broker handling, bond conventions, market rules, and jurisdiction must be checked. Never treat a desired price or order submission as a completed sale, and never describe the limit as a guarantee of the ultimate economic result.",
    ],
    examples: [{
      title: "Illustrative partial-fill arithmetic",
      illustrative: true,
      steps: [
        "A fictional sell limit requests 40 bonds at $98.10 or higher.",
        "A record reports 20 bonds executed at $98.10: 20 × $98.10 = $1,962 gross.",
        "The remaining 20 bonds have an unknown status until another record confirms it.",
        "If another 20 later execute at $98.05, add $1,961 to the first fill for $3,923 gross.",
        "Check fees and settlement separately before describing final net proceeds or ownership.",
      ],
      conclusion: "The partial-fill calculations are conditional on hypothetical records and do not establish execution quality.",
    }],
    exercise: "Write down the status supported by the first fill record, the status that remains unknown, and the evidence needed to determine whether the remaining 20 bonds settled.",
    references: [references.orderTypes, references.bonds],
  },
  {
    id: `${lessonId}-authored-page-5-en`,
    title: "Reconcile the case and state what the evidence cannot prove",
    editorialStatus: "research_completed",
    learningObjectives: [
      "Reconcile primary and secondary cash-flow calculations without double counting.",
      "Separate assumptions, calculations, observed records, and unknowns.",
      "Write a bounded conclusion about a fictional market transaction.",
    ],
    paragraphs: [
      "The primary-issue calculation is 1,000 × $100 = $100,000 gross, under the assumptions that every bond is sold at face value and the issue closes. The simplified annual coupon arithmetic is $100 × 5% × 1,000 = $5,000 under the stated full-year terms. The secondary resale calculation is 40 × $98 = $3,920 gross if all bonds execute at that price. These figures describe different events and should not be added together as if they were all issuer proceeds. The secondary amount belongs to a later transfer between holders.",
      "A reconciliation table should preserve the owner and transaction stage. It should show proposed issue terms, confirmed quantity sold if known, gross issue calculation, deductions if documented, secondary quotes, secondary executions by quantity and price, and settlement status. If the case supplies no closing statement, net issue proceeds remain unknown. If it supplies no execution record, resale proceeds remain hypothetical. If it supplies an execution confirmation but no settlement evidence, report execution while leaving settlement unresolved.",
      "The quote of $97.80 bid and $98.20 ask produces a $0.40 spread and $98.00 midpoint. Those calculations can be checked arithmetically, but they do not establish the fair value of the bond or the price available for 40 units. The partial fill at $98.10 for 20 bonds yields $1,962 gross under the fictional record; it does not establish the status of the other 20. A precise number can be correct while the larger conclusion is unsupported. Always keep the measured fact and the interpretation in separate sentences.",
      "A good case conclusion might say: “The fictional issuer's proposed primary sale would total $100,000 gross if all 1,000 bonds were sold at $100 and the issue closed; net proceeds are unknown because costs and closing records are not provided. Separately, a hypothetical secondary transfer of 40 bonds at $98 would total $3,920 gross between holders, not additional issuer proceeds. The quote, partial fill, and settlement status require time-matched records.” This conclusion states what follows from the case and identifies what evidence is missing.",
      "The example cannot establish that the bond is a sound investment, that the issuer can meet its obligations, that the resale price is current, or that a real participant should trade. FINRA's investor materials explain U.S. stock, bond, and order concepts but are not a substitute for actual offering documents, contract terms, market data, broker disclosures, or legal advice. An analyst should cite the source, source date, instrument identifier, and jurisdiction, and clearly label any assumption. This disciplined separation of evidence and inference is the central skill being assessed.",
    ],
    exercise: "Submit a one-page case note with the $100,000 gross primary calculation, the $5,000 simplified annual coupon amount, the $3,920 hypothetical secondary amount, and at least three limitations or missing records.",
    references: [references.bonds, references.orderTypes, references.stocks],
  },
];

const questionDrafts: Omit<LessonQuestion, "id">[] = [
  {
    type: "number",
    prompt: "If 1,000 new bonds are sold at $100 each under the case assumptions, what is the gross issue amount?",
    answer: 100000,
    explanation: "1,000 × $100 = $100,000 gross, assuming all bonds are sold at the stated price and the issue closes.",
  },
  {
    type: "number",
    prompt: "At a 5% annual coupon rate on $100 face value, what is the simplified annual coupon amount for 1,000 bonds?",
    answer: 5000,
    explanation: "$100 × 0.05 × 1,000 = $5,000 under the full-year exercise assumptions.",
  },
  {
    type: "number",
    prompt: "What is the gross amount for a hypothetical resale of 40 bonds at $98 each?",
    answer: 3920,
    explanation: "40 × $98 = $3,920 before any costs, assuming all 40 execute at that price.",
  },
  {
    type: "true-false",
    prompt: "The $3,920 secondary resale amount is automatically additional proceeds paid to the issuer.",
    answer: false,
    explanation: "The secondary transaction transfers an existing bond between holders; it does not automatically add the resale price to the issuer's original proceeds.",
  },
  {
    type: "number",
    prompt: "With a fictional bid of $97.80 and ask of $98.20 per bond, what is the quoted spread?",
    answer: 0.4,
    explanation: "$98.20 − $97.80 = $0.40 per bond.",
  },
  {
    type: "number",
    prompt: "If 20 bonds execute at $98.10 each, what is their gross execution amount?",
    answer: 1962,
    explanation: "20 × $98.10 = $1,962 gross for the reported partial fill.",
  },
  {
    type: "multiple-choice",
    prompt: "What does a sell limit of $98.10 primarily constrain?",
    options: [
      "The minimum price for an execution, while allowing that no execution may occur",
      "The issuer's ability to repay",
      "The settlement date in every market",
      "The exact quantity that will be sold immediately",
    ],
    answer: "The minimum price for an execution, while allowing that no execution may occur",
    explanation: "A sell limit sets a price floor if the order executes; it does not guarantee a fill or a completed settlement.",
  },
  {
    type: "multiple-choice",
    prompt: "What evidence is needed to claim that the fictional primary issue closed?",
    options: [
      "A proposed amount in a classroom example",
      "A final offering and closing record that supports the completed issuance",
      "A secondary quote for one bond",
      "A buyer's unsubmitted interest",
    ],
    answer: "A final offering and closing record that supports the completed issuance",
    explanation: "A proposed or quoted amount is not proof that an issue completed; transaction and closing records are needed.",
  },
  {
    type: "true-false",
    prompt: "A record of a 20-bond partial fill proves that the remaining 20 bonds in a 40-bond order also settled.",
    answer: false,
    explanation: "A partial-fill record supports only the stated executed quantity; the remaining order and settlement require separate evidence.",
  },
  {
    type: "short-answer",
    prompt: "Why should the primary issue amount and secondary resale amount be recorded separately?",
    answer: "The primary issue can provide funds to the issuer, while the secondary resale transfers an existing bond between holders.",
    explanation: "They are different transactions with different cash-flow recipients; adding them together as issuer proceeds would misstate the case.",
  },
];

const questions: LessonQuestion[] = questionDrafts.map((question, index) => ({
  ...question,
  id: `${lessonId}-authored-en-q${index + 1}`,
}));

export const authoredMarketFoundationsWorkedCaseLesson: AuthoredMarketLesson = {
  courseId: "trading-market-foundations",
  lessonId,
  language: "en",
  pages: pages as AuthoredMarketLesson["pages"],
  questions,
};
