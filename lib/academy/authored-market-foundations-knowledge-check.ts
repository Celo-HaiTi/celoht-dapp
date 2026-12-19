import type { LessonPage, LessonQuestion } from "./lessons.ts";
import { marketFoundationsReferences as references } from "./authored-market-foundations.ts";

type AuthoredMarketLesson = {
  courseId: string;
  lessonId: string;
  language: "en";
  pages: [LessonPage, LessonPage, LessonPage, LessonPage, LessonPage];
  questions: LessonQuestion[];
};

const lessonId = "market-foundations-and-structure-chapter-1-lesson-5";

const pages: LessonPage[] = [
  {
    id: `${lessonId}-authored-page-1-en`,
    title: "Check foundational market terms and scope",
    editorialStatus: "research_completed",
    learningObjectives: [
      "Distinguish a market, instrument, venue, quote, and transaction.",
      "Apply market vocabulary to a stated instrument and jurisdiction.",
      "Identify when an introductory definition is insufficient for a real claim.",
    ],
    paragraphs: [
      "A financial market is a system of participants, instruments, rules, and arrangements through which financial claims, funding, or risk can be exchanged. A venue is one facility or system where orders or trading interest may interact. A financial instrument is the claim or contract being exchanged, such as a share or bond. These terms are related but not interchangeable. An app can provide access to a broker without being the venue; a market price can refer to an instrument without proving that the user owns it.",
      "A common share represents an ownership interest in a company, while a bond is a debt security with stated terms between an issuer and a holder. FINRA's investor materials explain these U.S. securities concepts and describe risks such as fluctuating prices and non-guaranteed dividends. A label like “investment” does not establish that the product is low-risk, liquid, suitable, or protected in a particular jurisdiction. The contract, disclosures, and local rules determine rights and responsibilities.",
      "Market functions include providing mechanisms for capital formation, trading existing claims, contributing to observed prices, and transferring or reshaping risk. These are functions, not guarantees of successful financing, continuous liquidity, accurate valuation, or risk elimination. A market can be inactive, fragmented, stressed, or affected by incomplete information. Use the strongest claim justified by evidence. Avoid absolute words such as “always,” “certain,” or “risk-free” unless the relevant contract or authoritative rule truly supports them.",
      "Scope is part of every answer. Record the asset class, jurisdiction, venue if known, source date, and whether a statement is general education or a product-specific rule. FINRA's stocks, bonds, and order-types pages are U.S.-focused examples. They should not be applied automatically to foreign exchanges, futures, currency contracts, private securities, or digital assets. If the instrument or jurisdiction is unknown, the correct conclusion may be that the available information is insufficient.",
      "For this check, use the fictional Northline Tools case: a proposed primary issue of 1,000 bonds at $100 each, a hypothetical 5 percent annual coupon, a later quote of $97.80 bid and $98.20 ask, and a 40-bond sell limit at $98.10 with a reported 20-bond partial fill. None of these values is a real market record. Your task is to classify each item accurately, show the supported arithmetic, and avoid turning assumptions into facts. A correct answer names both the calculation and its conditions.",
      "A strong response also maintains the chapter's scope throughout the answer. It should not shift from U.S. securities examples to a universal statement about every market, nor infer that a fictional issuer has an actual credit rating or trading history. If a term is unfamiliar, use the cited educational source to check its meaning, then note the source's scope. The knowledge check rewards accurate distinctions and transparent limits rather than unsupported confidence.",
    ],
    definitions: [
      { term: "Instrument", explanation: "The defined claim or contract being issued, held, or traded." },
      { term: "Quote", explanation: "Displayed market information under stated conditions, not proof by itself of a completed transaction." },
      { term: "Jurisdiction", explanation: "The legal and regulatory context that helps determine which rules and protections apply." },
    ],
    exercise: "Define market, venue, instrument, and quote in your own words, then state why the Northline case is a teaching scenario rather than verified financial evidence.",
    examples: [{
      title: "Knowledge-check classification",
      illustrative: true,
      steps: [
        "Identify the 1,000-bond issue as a fictional primary-issue scenario.",
        "Identify the $97.80/$98.20 figures as a hypothetical quote.",
        "Identify the 20-bond report as a hypothetical partial execution, not verified market history.",
      ],
      conclusion: "Each term and evidence class remains within the stated scope of the teaching case.",
    }],
    references: [references.stocks, references.bonds, references.orderTypes],
  },
  {
    id: `${lessonId}-authored-page-2-en`,
    title: "Assess primary financing and secondary ownership transfer",
    editorialStatus: "research_completed",
    learningObjectives: [
      "Identify the cash-flow recipient in a primary issuance and a secondary trade.",
      "Check gross issue calculations and distinguish them from net proceeds.",
      "Explain why resale activity does not prove issuer performance.",
    ],
    paragraphs: [
      "In a primary issuance, an issuer offers new securities under defined terms to raise funds. In the Northline exercise, 1,000 new bonds at $100 each imply $100,000 gross if all are sold at that price and the issue closes. That calculation does not establish actual proceeds because the scenario supplies no closing record, fees, discounts, or other deductions. FINRA describes bonds as debt securities organizations can issue to raise capital, but the case itself remains fictional and unverified.",
      "A secondary trade transfers an existing security between holders. If a buyer pays $98 each for 40 already-issued bonds, the simplified gross resale amount is $3,920. Under the exercise assumptions, that payment is between the buyer and selling holder through the transaction and settlement arrangements; it is not automatically additional money paid to Northline. Keep both cash-flow paths separate even though the same issuer name appears in the case.",
      "The 5 percent coupon calculation is also conditional. Five percent of $100 face value is $5 per bond for a full year under the assumed annual convention, or $5,000 across 1,000 bonds if they all remain outstanding for that year. The arithmetic does not establish that the issuer will make payments, that the coupon is paid annually, or that the bond's total return is 5 percent. Contract terms, dates, prices, default risk, and other costs affect actual outcomes.",
      "A secondary price may move above or below face value as interest rates, credit assessments, supply, demand, and other conditions change. A lower price alone does not prove default; a higher price does not prove safety. An observed transaction is evidence of a particular trade at a particular time and size. It cannot alone establish the issuer's future ability to pay or what all holders could receive if they sold. Broader claims need appropriate disclosures, contract terms, and current market data.",
      "When evaluating a financing statement, ask what was issued, at what price, in what quantity, whether the transaction closed, what cash reached the issuer, and which costs were deducted. When evaluating a resale statement, ask which existing holder sold, how many bonds executed, at what price, and whether settlement completed. Do not equate proposed issue size, investor interest, a quote, a completed trade, and settled proceeds. Each answers a different question and requires suitable evidence.",
      "For a numerical response, show the inputs beside the result. A $100,000 primary gross figure is only reproducible when the quantity and per-bond issue price are visible. A $3,920 secondary figure likewise depends on 40 existing bonds and a $98 resale price. If a response gives a total without its unit, transaction stage, or assumption, ask the learner to clarify before marking its interpretation correct.",
    ],
    formulas: [{
      expression: "Primary gross issue = bonds sold × issue price; secondary gross resale = existing bonds executed × execution price",
      explanation: "The two formulas describe different transactions and cash-flow recipients; neither by itself gives verified net proceeds.",
      variables: [
        { symbol: "bonds sold", meaning: "New bonds assumed sold in a completed primary offering." },
        { symbol: "existing bonds executed", meaning: "Previously issued bonds supported by an execution record." },
        { symbol: "price", meaning: "The stated or executed amount per bond in the relevant transaction." },
      ],
      workedCalculation: "1,000 × $100 = $100,000 conditional primary gross; 40 × $98 = $3,920 hypothetical secondary gross.",
    }],
    exercise: "Calculate both gross amounts in the case. For each, identify who would receive the buyer's cash and what evidence is missing.",
    references: [references.bonds, references.stocks],
  },
  {
    id: `${lessonId}-authored-page-3-en`,
    title: "Evaluate quote, order, execution, and settlement claims",
    editorialStatus: "research_completed",
    learningObjectives: [
      "Interpret a two-sided quote and calculate its spread.",
      "Explain the price and execution trade-offs of market and limit orders.",
      "Determine what a partial-fill record does and does not establish.",
    ],
    paragraphs: [
      "With a $97.80 bid and $98.20 ask, the quoted spread is $0.40 and the arithmetic midpoint is $98.00. These calculations summarize the hypothetical quote only. The midpoint is not necessarily executable, and the quote does not show that 40 bonds were available at either side. Time, venue, displayed size, and source status are missing. A fresh quote may differ, and a trade report can refer to a different moment or quantity.",
      "A market order generally prioritizes execution but can receive a price different from the last displayed quote, especially when conditions move quickly or quantity exceeds available interest. A limit order sets a maximum purchase price or minimum sale price but may remain unfilled. In the case, the sell limit at $98.10 is above the displayed $97.80 bid, so it is not immediately marketable against that displayed bid in the simplified snapshot. It may later execute if conditions change, but the order itself does not prove that it will.",
      "The hypothetical 20-bond fill at $98.10 produces $1,962 gross. A record of this partial fill supports only the stated executed quantity and conditions, subject to the record's reliability. It does not show that the remaining 20 were sold, canceled, expired, or settled. A learner should keep the original order quantity, executed quantity, remaining quantity, and current status in separate fields. A single “filled” label without quantity context can misrepresent a partial execution.",
      "Execution and settlement are different stages. An execution record states that a trade agreement was reported; a settlement or custody record addresses completion of the resulting obligations. The applicable process and time depend on the instrument and jurisdiction. Do not infer settlement from an order screen, nor ownership from a submitted instruction. If the record is delayed, corrected, or ambiguous, preserve that uncertainty and use the authoritative source for the account or market.",
      "FINRA's order-types guidance supports these general U.S. securities distinctions, but it does not establish a specific broker's handling for every market or customer. A price comparison also needs aligned identifiers, units, timestamps, order size, venue, and relevant costs. Do not call an execution optimal because it fell within a quote, and do not call it improper because it differs from a stale midpoint. Describe what is observed first, then identify the analysis needed to support a stronger conclusion.",
      "A practical check is to ask what a hypothetical record would change. A current order-status report could resolve whether the remaining 20 bonds are open or canceled; a settlement record could clarify whether an executed quantity completed its obligations. Neither record by itself proves that a transaction was suitable. Matching each question to the appropriate record is part of the assessment.",
    ],
    tables: [{
      title: "What each record can support",
      headers: ["Record", "Supports", "Does not establish by itself"],
      rows: [
        ["Quote", "Displayed bid and ask under stated conditions", "An execution at the midpoint or for any desired size"],
        ["Order ticket", "Instruction and stated conditions", "A completed fill"],
        ["Partial-fill report", "Reported executed quantity and price", "Status of the remainder or settlement"],
        ["Settlement record", "Completion status under the applicable process", "Investment suitability or future price"],
      ],
    }],
    exercise: "For each row in the table, add one piece of evidence you would request before making a broader claim about the transaction.",
    references: [references.orderTypes, references.bonds],
  },
  {
    id: `${lessonId}-authored-page-4-en`,
    title: "Check calculations, units, and evidence boundaries",
    editorialStatus: "research_completed",
    learningObjectives: [
      "Reproduce the chapter's calculations without mixing transaction stages.",
      "Identify assumptions that change the meaning of a numerical result.",
      "Separate evidence-backed statements from unsupported interpretations.",
    ],
    paragraphs: [
      "A complete calculation check starts by writing the operation and units. For the proposed issue, 1,000 bonds multiplied by $100 per bond equals $100,000 gross. For the simplified coupon, $100 face amount multiplied by 5 percent per year and 1,000 bonds equals $5,000 per year under the stated convention. For the secondary quote, $98.20 ask minus $97.80 bid equals a $0.40 spread. Each result should be tied to the exact supplied values and its own assumptions.",
      "The simple midpoint is ($97.80 + $98.20) divided by two, or $98.00. A hypothetical all-40 resale at $98 per bond is $3,920 gross. The reported partial execution of 20 bonds at $98.10 is $1,962 gross. These numbers must not be interchanged: $3,920 assumes 40 executions at $98, while $1,962 describes only 20 hypothetical fills at $98.10. Neither amount includes costs or proves settlement.",
      "Common errors include treating face value as the market price, confusing annual coupon rate with total return, adding secondary resale cash to primary issuer proceeds, subtracting bid from ask in the wrong order, and multiplying the original order quantity after only a partial fill. Use quantity labels and stage labels next to each result. If the case omits fees, net proceeds remain unknown. If the quote has no timestamp, its relationship to an execution remains unknown. Do not fill missing values with convenient assumptions.",
      "A useful evidence classification uses four categories: supplied assumption, observed record, calculation, and inference. “The case gives a $97.80 bid” is a supplied assumption. “The reported 20 bonds at $98.10 yield $1,962 gross” is a calculation from a hypothetical execution record. “The remaining 20 bonds are still open” would be an unsupported inference because the case does not say so. Add a fifth category, unknown, for facts that need more information. This vocabulary turns uncertainty into an explicit part of the analysis.",
      "A conclusion should also match the source's authority and scope. FINRA's resources are useful educational materials about U.S. securities and order concepts; they do not prove an issuer's current financial condition, contract terms, or another jurisdiction's requirements. A real decision needs primary documents and current records. The assignment is complete when arithmetic is accurate, units are clear, each claim is traced to an appropriate source or case assumption, and limitations are stated alongside the result.",
      "An answer that clearly states “the case does not say” is often more accurate than a guess. In particular, do not assume there are no offering costs, that the issue closed, or that the unfilled quantity settled. State what is missing and which document could provide it. This habit makes the learner's reasoning auditable and limits accidental claims about real issuers or account holders.",
    ],
    exercise: "Recalculate all five amounts and label each as primary, secondary, quote-derived, or partial-execution arithmetic. Identify one missing record for each transaction stage.",
    references: [references.stocks, references.bonds, references.orderTypes],
  },
  {
    id: `${lessonId}-authored-page-5-en`,
    title: "Reflect on misconceptions and write a bounded conclusion",
    editorialStatus: "research_completed",
    learningObjectives: [
      "Correct common misconceptions about price, liquidity, and market participation.",
      "Write a conclusion limited to the fictional case evidence.",
      "Identify a source and record needed for the next analytical question.",
    ],
    paragraphs: [
      "A market is not simply a screen, and a displayed price is not proof of a trade. A submitted order is not a fill; a fill is not necessarily settlement; and a recent price is not a guarantee of liquidity at a different size or time. These distinctions apply before any judgment about whether an execution was good, whether a security is fairly valued, or whether an issuer has raised funds. Naming the stage and evidence prevents a confident statement from outrunning the facts.",
      "Liquidity does not mean every holder can immediately sell any quantity without a price concession. A market order does not guarantee a precise price, while a limit order does not guarantee execution. An issuer's primary financing and an investor's later resale are distinct cash flows. A bond's coupon is a contractual payment term, not proof that the issuer can or will pay. These are not technicalities; each misconception could materially change how a learner describes risk, proceeds, or ownership.",
      "A well-bounded case conclusion might state that the exercise's proposed issue implies $100,000 gross under the assumption that all 1,000 bonds are sold at $100 and the issue closes. It might separately state that 20 hypothetical bonds executed at $98.10 imply $1,962 gross for that partial fill. It should also state that net issue proceeds, the remaining order, and settlement are unknown. This conclusion reports calculations without asserting a real offering or completed sale.",
      "Before accepting a stronger claim, identify its evidence requirement. To establish completed primary proceeds, obtain appropriate offering and closing records and documented costs. To establish a secondary execution, obtain the transaction record, quantity, time, and instrument identifier. To establish settlement, check the relevant completion record. To compare execution quality, gather suitable time-aligned market data, venue and order conditions, and costs. The exact records vary by market. Educational references provide vocabulary, not access to a specific participant's confidential account.",
      "In your reflection, state one fact the case supports, one conclusion it cannot establish, and one next source to consult. Cite the source title and publisher, state its jurisdictional scope, and do not use general investor education as proof of individual suitability. The chapter's central skill is disciplined reasoning: distinguish the market mechanism, trace the cash and claims, check the numbers, and label uncertainty. Later lessons will expand into participant roles, venues, order flow, instruments, transaction costs, and settlement systems.",
      "Use the same discipline when reviewing another learner's work. Ask whether the source is relevant to the specific claim, whether a calculation can be reproduced, and whether an unknown has been mislabeled as a fact. Offer a correction by pointing to the exact input or stage that needs clarification. Peer review should improve the evidence trail without inventing personal financial advice or treating an illustrative case as an actual recommendation.",
    ],
    exercise: "Write a bounded conclusion of 150–250 words that includes one supported calculation, one unverified claim, one misconception corrected, and the evidence required to resolve the unknown.",
    references: [references.stocks, references.bonds, references.orderTypes],
  },
];

const questionDrafts: Omit<LessonQuestion, "id">[] = [
  {
    type: "multiple-choice",
    prompt: "What does a financial instrument represent?",
    options: [
      "A defined claim or contract with rights and obligations",
      "A screen showing a quote",
      "A guarantee of profit",
      "A settlement record for every market",
    ],
    answer: "A defined claim or contract with rights and obligations",
    explanation: "An instrument is the claim or contract being issued, held, or traded; its terms determine rights and obligations.",
  },
  {
    type: "number",
    prompt: "What is the conditional gross issue amount for 1,000 bonds at $100 each?",
    answer: 100000,
    explanation: "1,000 × $100 = $100,000, assuming all bonds are sold at that price and the issue closes.",
  },
  {
    type: "number",
    prompt: "What is the quoted spread between a $97.80 bid and a $98.20 ask?",
    answer: 0.4,
    explanation: "$98.20 − $97.80 = $0.40 per bond.",
  },
  {
    type: "true-false",
    prompt: "A secondary resale of an existing bond automatically provides new proceeds to the issuer.",
    answer: false,
    explanation: "A secondary trade transfers an existing claim between holders; it does not automatically add the resale cash to the issuer's proceeds.",
  },
  {
    type: "multiple-choice",
    prompt: "What does a buy limit order primarily set?",
    options: [
      "A maximum purchase price if the order executes",
      "A guaranteed immediate fill",
      "The issuer's coupon rate",
      "A guaranteed future resale price",
    ],
    answer: "A maximum purchase price if the order executes",
    explanation: "A buy limit constrains price but can remain unfilled if available sellers do not meet its terms.",
  },
  {
    type: "true-false",
    prompt: "A reported 20-bond partial fill proves that the remaining 20 bonds in a 40-bond order settled.",
    answer: false,
    explanation: "The partial-fill record supports the reported 20 bonds only; the remainder and settlement require separate evidence.",
  },
  {
    type: "number",
    prompt: "What is the gross amount for 20 bonds executed at $98.10 each?",
    answer: 1962,
    explanation: "20 × $98.10 = $1,962 gross for the stated hypothetical partial fill.",
  },
  {
    type: "multiple-choice",
    prompt: "What is needed before comparing a quote with an execution?",
    options: [
      "Aligned instrument identifiers, timestamps, quantity, units, and market context",
      "Only the issuer name",
      "A preferred outcome",
      "A midpoint calculated from a different security",
    ],
    answer: "Aligned instrument identifiers, timestamps, quantity, units, and market context",
    explanation: "Without aligned conditions, the quote may not describe the market available when or where the execution occurred.",
  },
  {
    type: "short-answer",
    prompt: "What is one reason the $100,000 primary issue calculation is not confirmed net proceeds?",
    answer: "The case does not provide closing records or the costs and deductions needed to calculate net proceeds.",
    explanation: "The amount is conditional gross arithmetic; completion status, fees, discounts, and other deductions are not supplied.",
  },
  {
    type: "short-answer",
    prompt: "Name the four transaction stages that should not be confused in a market record.",
    answer: "Quote, order, execution, and settlement are separate stages.",
    explanation: "Each stage has a distinct meaning and requires evidence appropriate to that status.",
  },
];

const questions: LessonQuestion[] = questionDrafts.map((question, index) => ({
  ...question,
  id: `${lessonId}-authored-en-q${index + 1}`,
}));

export const authoredMarketFoundationsKnowledgeCheckLesson: AuthoredMarketLesson = {
  courseId: "trading-market-foundations",
  lessonId,
  language: "en",
  pages: pages as AuthoredMarketLesson["pages"],
  questions,
};
