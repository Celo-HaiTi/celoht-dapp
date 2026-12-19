import type { LessonPage, LessonQuestion } from "./lessons.ts";

type AuthoredMarketLesson = {
  courseId: string;
  lessonId: string;
  language: "en";
  pages: [LessonPage, LessonPage, LessonPage, LessonPage, LessonPage];
  questions: LessonQuestion[];
};

export const marketFoundationsReferences = {
  stocks: {
    id: "finra-stocks-investor-education",
    title: "Stocks",
    publisher: "Financial Industry Regulatory Authority (FINRA)",
    url: "https://www.finra.org/investors/investing/investment-products/stocks",
    accessedAt: "2026-12-19",
  },
  bonds: {
    id: "finra-bonds-investor-education",
    title: "Bonds",
    publisher: "Financial Industry Regulatory Authority (FINRA)",
    url: "https://www.finra.org/investors/investing/investment-products/bonds",
    accessedAt: "2026-12-19",
  },
  orderTypes: {
    id: "finra-order-types",
    title: "Order Types",
    publisher: "Financial Industry Regulatory Authority (FINRA)",
    url: "https://www.finra.org/investors/investing/investment-products/stocks/order-types",
    accessedAt: "2026-12-19",
  },
  registeredProfessionals: {
    id: "finra-registered-financial-professionals",
    title: "FINRA-Registered Financial Professionals",
    publisher: "Financial Industry Regulatory Authority (FINRA)",
    url: "https://www.finra.org/investors/investing/working-with-investment-professional/registered-financial-professionals",
    accessedAt: "2026-12-19",
  },
  finraAbout: {
    id: "finra-about",
    title: "About FINRA",
    publisher: "Financial Industry Regulatory Authority (FINRA)",
    url: "https://www.finra.org/about",
    accessedAt: "2026-12-19",
  },
  nyseTrading: {
    id: "nyse-trading-at-nyse",
    title: "Trading at NYSE",
    publisher: "New York Stock Exchange (NYSE)",
    url: "https://www.nyse.com/trade",
    accessedAt: "2026-12-19",
  },
  nyseTradingInfo: {
    id: "nyse-trading-information",
    title: "Trading Information",
    publisher: "New York Stock Exchange (NYSE)",
    url: "https://www.nyse.com/trade/trading-information",
    accessedAt: "2026-12-19",
  },
  nyseMarketData: {
    id: "nyse-market-data-products",
    title: "NYSE Market Data Products",
    publisher: "New York Stock Exchange (NYSE)",
    url: "https://www.nyse.com/data-products",
    accessedAt: "2026-12-19",
  },
  nyseHistoricalData: {
    id: "nyse-historical-data-products",
    title: "Historical Market Data Products",
    publisher: "New York Stock Exchange (NYSE)",
    url: "https://www.nyse.com/market-data/historical",
    accessedAt: "2026-12-19",
  },
  nyseReferenceData: {
    id: "nyse-reference-data-products",
    title: "Reference Market Data Products",
    publisher: "New York Stock Exchange (NYSE)",
    url: "https://www.nyse.com/market-data/reference",
    accessedAt: "2026-12-19",
  },
  nyseCorporateActions: {
    id: "nyse-corporate-actions-data",
    title: "Corporate Actions Data Products",
    publisher: "New York Stock Exchange (NYSE)",
    url: "https://www.nyse.com/market-data/corporate-actions",
    accessedAt: "2026-12-19",
  },
  finraFrequentIntradayTrading: {
    id: "finra-frequent-intraday-trading",
    title: "Frequent Intraday Trading: Understanding the Basics",
    publisher: "Financial Industry Regulatory Authority (FINRA)",
    url: "https://www.finra.org/investors/insights/frequent-intraday-trading",
    accessedAt: "2026-12-19",
    publishedAt: "2026-06-04",
  },
  nyseAuctions: {
    id: "nyse-auctions",
    title: "Auctions",
    publisher: "New York Stock Exchange (NYSE)",
    url: "https://www.nyse.com/trade/auctions",
    accessedAt: "2026-12-19",
  },
  finraSettlementCycles: {
    id: "finra-understanding-settlement-cycles",
    title: "Understanding Settlement Cycles",
    publisher: "Financial Industry Regulatory Authority (FINRA)",
    url: "https://www.finra.org/investors/insights/understanding-settlement-cycles",
    accessedAt: "2026-12-19",
  },
  bisFinancialMarketInfrastructures: {
    id: "bis-principles-financial-market-infrastructures",
    title: "Principles for Financial Market Infrastructures",
    publisher: "Committee on Payments and Market Infrastructures (CPMI) and International Organization of Securities Commissions (IOSCO)",
    url: "https://www.bis.org/publications/principles-financial-market-infrastructures",
    accessedAt: "2026-12-19",
  },
  fedwireSecurities: {
    id: "federal-reserve-fedwire-securities-service",
    title: "Fedwire Securities Service",
    publisher: "Federal Reserve Financial Services",
    url: "https://www.frbservices.org/financial-services/fedwire-securities-service/",
    accessedAt: "2026-12-19",
  },
  finraExtendedHours: {
    id: "finra-extended-hours-trading",
    title: "Extended Hours Trading: Know the Facts",
    publisher: "Financial Industry Regulatory Authority (FINRA)",
    url: "https://www.finra.org/investors/insights/extended-hours-trading",
    accessedAt: "2026-12-19",
  },
  finraVolatilityGuardrails: {
    id: "finra-guardrails-market-volatility",
    title: "Guardrails for Market Volatility",
    publisher: "Financial Industry Regulatory Authority (FINRA)",
    url: "https://www.finra.org/investors/insights/guardrails-market-volatility",
    accessedAt: "2026-12-19",
  },
  finraBestExecution: {
    id: "finra-best-execution-rule-5310",
    title: "Best Execution and Interpositioning",
    publisher: "Financial Industry Regulatory Authority (FINRA)",
    url: "https://www.finra.org/rules-guidance/rulebooks/finra-rules/5310",
    accessedAt: "2026-12-19",
  },
  finraManipulativeDevices: {
    id: "finra-manipulative-deceptive-devices-rule-2020",
    title: "Use of Manipulative, Deceptive or Other Fraudulent Devices",
    publisher: "Financial Industry Regulatory Authority (FINRA)",
    url: "https://www.finra.org/rules-guidance/rulebooks/finra-rules/2020",
    accessedAt: "2026-12-19",
  },
  finraBonaFideQuotations: {
    id: "finra-publication-transactions-quotations-rule-5210",
    title: "Publication of Transactions and Quotations",
    publisher: "Financial Industry Regulatory Authority (FINRA)",
    url: "https://www.finra.org/rules-guidance/rulebooks/finra-rules/5210",
    accessedAt: "2026-12-19",
  },
  finraSupervision: {
    id: "finra-supervision-rule-3110",
    title: "Supervision",
    publisher: "Financial Industry Regulatory Authority (FINRA)",
    url: "https://www.finra.org/rules-guidance/rulebooks/finra-rules/3110",
    accessedAt: "2026-12-19",
  },
  finraComplaintProgram: {
    id: "finra-file-a-complaint",
    title: "File a Complaint",
    publisher: "Financial Industry Regulatory Authority (FINRA)",
    url: "https://www.finra.org/investors/need-help/file-a-complaint",
    accessedAt: "2026-12-19",
  },
  nyseHoursCalendars: {
    id: "nyse-holidays-trading-hours",
    title: "Holidays & Trading Hours",
    publisher: "New York Stock Exchange (NYSE)",
    url: "https://www.nyse.com/trade/hours-calendars",
    accessedAt: "2026-12-19",
  },
  nyseTradingHalts: {
    id: "nyse-trading-halts",
    title: "Trading Halts",
    publisher: "New York Stock Exchange (NYSE)",
    url: "https://www.nyse.com/trade/trading-halts",
    accessedAt: "2026-12-19",
  },
};

const lessonId = "market-foundations-and-structure-chapter-1-lesson-1";

const pages: LessonPage[] = [
  {
    id: `${lessonId}-authored-page-1-en`,
    title: "Define a financial market and set a bounded scope",
    editorialStatus: "research_completed",
    learningObjectives: [
      "Distinguish a financial market from a trading venue and an individual instrument.",
      "Identify the basic purpose and limits of a market transaction.",
      "State the jurisdiction and instrument scope before applying a market rule.",
    ],
    paragraphs: [
      "A financial market is a system in which participants exchange financial claims, funding, or risk under agreed rules. It is not necessarily one building, one website, or a single organization. A market can involve one or more venues, intermediaries, communication networks, contracts, and legal arrangements. A brokerage application may provide access to an order-routing service, but the application itself is not necessarily the venue where a trade is matched. To analyze a market, first name the claim being exchanged and the institutions or rules that govern the transaction.",
      "A financial instrument is a claim or contract with defined economic and legal features. A common share represents an ownership interest in a company; FINRA explains that stockholders may gain or lose value as the company and market conditions change, and dividends are not guaranteed. A bond is a debt security: an issuer borrows capital under stated terms and owes payments according to the instrument. These examples differ in ownership rights, payment promises, priority, and risk. Calling both “investments” does not make their contractual rights interchangeable.",
      "A venue is a facility or system where orders or trading interests can interact. Some securities trade on organized exchanges; other transactions may occur over the counter through dealer networks or other arrangements. FINRA notes that many corporate bonds trade over the counter, which is a useful reminder that “the market” need not mean a central exchange floor. The distinction matters for where a quote comes from, how an order is handled, what data are visible, and which rules apply. A phone, app, or website may display or transmit information without being the venue itself.",
      "A market transaction joins a buyer's willingness to acquire a claim with a seller's willingness to transfer it, subject to price, quantity, timing, eligibility, and settlement terms. A displayed quote is not the same as a completed trade, and an order instruction is not proof of execution. FINRA's order-types guidance explains that a market order prioritizes execution but may receive a price different from the one last seen, while a limit order constrains price but may not execute. These mechanics make it important to distinguish interest, order, execution, and final transfer.",
      "This lesson uses U.S. securities examples to introduce general vocabulary, not to define rules for every country or product. FINRA's materials describe investor education and market conventions in its U.S. context. Foreign-exchange contracts, futures, private securities, digital assets, and local government debt can have different market structures, protections, hours, and settlement arrangements. Before applying a concept, identify the asset class, jurisdiction, venue, account, and source date. If any of these are unknown, state the limitation rather than assuming that a familiar stock-market rule applies everywhere.",
    ],
    definitions: [
      { term: "Financial market", explanation: "A system of rules, participants, instruments, and arrangements through which financial claims, funding, or risk are exchanged." },
      { term: "Financial instrument", explanation: "A defined claim or contract, such as a share or bond, whose terms establish rights and obligations." },
      { term: "Venue", explanation: "A facility or system where orders or trading interests can interact; it is not necessarily the app or intermediary used to access it." },
    ],
    exercise: "Choose one hypothetical stock or bond transaction. Identify the instrument, the claim it represents, the possible venue, the jurisdiction, and one item that would need verification before applying a market rule.",
    references: [marketFoundationsReferences.stocks, marketFoundationsReferences.bonds, marketFoundationsReferences.orderTypes],
  },
  {
    id: `${lessonId}-authored-page-2-en`,
    title: "Separate issuance from secondary-market trading",
    editorialStatus: "research_completed",
    learningObjectives: [
      "Explain how a primary issuance differs from secondary trading.",
      "Trace who provides funds to whom in a simplified securities example.",
      "Describe what secondary trading can and cannot establish about an issuer.",
    ],
    paragraphs: [
      "The primary market is where an issuer first sells a newly created security under a particular offering. In a simplified bond issue, an organization receives funds from purchasers and undertakes the payment obligations stated in the bond documents. FINRA describes bonds as debt securities issued by corporations, governments, and other organizations to raise capital. In a share offering, an issuer may sell new equity under the offering terms. The exact process, disclosures, and participants depend on the jurisdiction and transaction; an example should not be mistaken for a universal issuance procedure.",
      "The secondary market is where an existing security changes hands between investors after issuance. If one investor sells an already-issued share or bond to another investor, the buyer's payment generally goes to the seller through the transaction and settlement arrangements, not directly to the original issuer. This distinction prevents a common error: every purchase of a traded security is not a new loan to the company or a new contribution of capital to it. The security still represents the issuer's obligations or rights, but the identity of its holder can change.",
      "Secondary trading can still matter to an issuer indirectly. The prices and demand observed in trading may inform how investors assess an issuer, and those conditions can influence the terms at which the issuer later seeks funding. But a quoted price does not itself tell us how much new capital the issuer received, whether a later offering succeeded, or why a buyer or seller acted. Those questions require offering records, transaction data, and context. Keep direct cash flows separate from broader effects on valuation and access to funding.",
      "Consider a fictional company that issues 1,000 bonds at $100 each in a primary offering. If all are sold at that price under the stated exercise assumptions, gross proceeds are $100,000 before fees and other terms. Later, an investor sells one bond to another investor for $98. The $98 secondary transaction changes ownership and the observed trading price; it does not add another $98 to the company's original offering proceeds. The company remains responsible for the bond's contractual terms, while the new holder takes the position subject to those terms and applicable law.",
      "Do not infer that every primary offering has the same structure or that every secondary trade is easy to observe. Some instruments are listed and actively traded; others trade infrequently or through negotiated dealer transactions. A reported price may refer to a particular size, time, venue, or trade condition. FINRA provides fixed-income trade information for many bonds, but the presence of a data facility does not mean every bond has continuous liquidity or a single universally available price. Record whether a figure is an offer price, a transaction, an estimate, or an issuer's stated term.",
    ],
    tables: [{
      title: "Simplified funding-flow comparison",
      headers: ["Question", "Primary issuance", "Secondary trade"],
      rows: [
        ["Who transfers cash?", "Purchaser to issuer, subject to offering terms", "Purchaser to selling holder through settlement"],
        ["What changes?", "New security is issued under stated terms", "Ownership of an existing security changes"],
        ["What should not be inferred?", "That proceeds equal the headline amount after fees", "That the issuer received the resale price"],
      ],
    }],
    exercise: "Using the fictional $100,000 bond offering and $98 resale example, state which transaction provides funds to the issuer and which changes the holder. Name one piece of evidence needed to verify actual net proceeds.",
    references: [marketFoundationsReferences.bonds, marketFoundationsReferences.stocks],
  },
  {
    id: `${lessonId}-authored-page-3-en`,
    title: "Understand market functions without treating them as guarantees",
    editorialStatus: "research_completed",
    learningObjectives: [
      "Describe capital formation, liquidity, price discovery, and risk transfer.",
      "Distinguish a market function from an outcome that may fail to occur.",
      "Identify conditions that can weaken liquidity or make prices uncertain.",
    ],
    paragraphs: [
      "Financial markets can help connect people and organizations seeking funds with participants willing to provide them. A bond issue is one example: an issuer seeks capital and investors assess the promised payments and risks. An equity issue may provide funds in exchange for ownership claims. This capital-formation function does not mean that markets always direct funds to the most productive use, that an issuer will succeed, or that a purchaser will earn a return. Prices, disclosures, incentives, legal protections, and uncertainty shape outcomes, and they can be imperfect or change over time.",
      "Liquidity describes how readily an asset can be bought or sold without a large delay or a substantial price concession. It is not a permanent property that guarantees an immediate sale at a chosen price. Activity may differ by instrument, size, venue, time of day, and market conditions. A security can have a recent transaction and still be difficult to trade in a large quantity. In stressed conditions, willing counterparties may become scarce, displayed interest may change, and execution prices may move. FINRA's order-types guidance similarly cautions that actual execution prices may differ from quoted prices, especially in volatile markets.",
      "Price discovery is the process through which trading interest, orders, and transactions contribute to observed prices. A last-traded price is evidence that a specific quantity traded under specific conditions at a specific time; it is not a complete statement of intrinsic value or a guarantee of what another transaction will receive. Bid and ask quotations may differ, quotes can be delayed, and an order's execution depends on the price, size, venue, priority, and available interest. Good analysis preserves those details instead of treating a single number as universal.",
      "Markets can also transfer or redistribute risk. An issuer may exchange future payment obligations for current funding; an investor may accept credit, price, or liquidity risk in return for possible payments or appreciation. Derivatives can transfer or reshape exposure under contract terms, but they do not erase risk from the system. Risk may move to another party, be concentrated in an intermediary, or become harder to observe. Before claiming that a market has “removed” a risk, identify who now bears it, what contract governs it, and whether counterparty, funding, operational, and legal risks remain.",
      "These functions can support one another but can also conflict. A venue may improve access while a complex instrument makes risk harder for a novice to assess. A fast execution mechanism may provide immediacy but not the price a trader expected. More displayed data can assist comparison without making every market fully transparent. The correct learning objective is not to label markets as automatically efficient or fair; it is to identify the function being examined, the evidence available, and the conditions under which the function may weaken. Rules and protections differ by instrument and jurisdiction, so scope must remain visible in any conclusion.",
    ],
    definitions: [
      { term: "Liquidity", explanation: "The ability to transact promptly with limited delay or price concession; it can vary with instrument, size, venue, and conditions." },
      { term: "Price discovery", explanation: "The process by which market interest and transactions contribute to observed prices; an observed price is not a guarantee of value or future execution." },
      { term: "Capital formation", explanation: "Raising funds through the issuance of financial claims, subject to the issue's terms and applicable rules." },
    ],
    exercise: "For each market function above, write one sentence describing the function and one condition that could limit it. Do not use words such as “always,” “guaranteed,” or “risk-free.”",
    references: [marketFoundationsReferences.stocks, marketFoundationsReferences.bonds, marketFoundationsReferences.orderTypes],
  },
  {
    id: `${lessonId}-authored-page-4-en`,
    title: "Apply the concepts to a bounded financing case",
    editorialStatus: "research_completed",
    learningObjectives: [
      "Map a fictional financing need to primary and secondary market questions.",
      "Separate contractual facts from prices and assumptions.",
      "Identify evidence required before drawing conclusions about market access.",
    ],
    paragraphs: [
      "Use a fictional manufacturer that needs $100,000 to expand a facility. The company considers issuing bonds, while existing investors trade older bonds from the same company. These are related but different market questions. The proposed issue concerns the issuer's funding need, the security's contractual terms, disclosure, and who may purchase it under applicable rules. The resale concerns the price and conditions at which an existing bondholder may transfer a claim to another investor. A learner should not combine the two cash flows just because the issuer name is the same.",
      "Start with the financing question: what amount is sought, what instrument is proposed, what rights and payment obligations would the instrument create, and which verified document states the terms? For a bond, the stated interest, maturity, priority, collateral if any, and default provisions are material features, but a short introductory exercise cannot evaluate the issuer's ability to pay. FINRA's bond education describes bonds as debt securities with defined terms between borrower and lender. Actual terms must be read from the offering and governing documents, not inferred from a marketing label.",
      "Then examine the secondary-market question: is the bond already issued, what is being quoted or reported, how recent is the information, what quantity is involved, and does the data represent an actual transaction? A seller's desired price is not necessarily an available bid; a buyer's limit is not proof of a fill. FINRA explains that order type affects execution and price certainty for securities orders. The case does not assume that this particular bond trades on an exchange or that an investor can exit quickly. Venue, dealer practices, quote availability, and settlement terms need separate evidence.",
      "A disciplined case note might state: “The fictional issuer seeks $100,000 through a proposed primary bond issue; no offering document or executed sale is supplied, so realized proceeds are unknown. Separately, an existing bond could be resold, but no current bid, trade size, or execution record is supplied; resale value and timing are unknown.” This note is informative because it distinguishes a goal from an accomplished issue and a possible resale from a completed trade. It does not recommend buying or selling the instrument.",
      "The same method applies to other markets, with different contract details. A share issue conveys equity rights; a debt issue creates payment obligations; a derivative references an underlying measure and can have contingent payoffs. Each requires product-specific documentation. Record the source, date, and status of every claim: proposed, quoted, executed, settled, or unverified. If a legal or regulatory question arises, confirm the applicable jurisdiction and consult current authoritative materials. General educational sources help define vocabulary but do not replace a prospectus, contract, rulebook, account agreement, or professional advice.",
    ],
    examples: [{
      title: "Illustrative primary-versus-secondary analysis",
      illustrative: true,
      steps: [
        "Label the proposed $100,000 bond sale as a primary-issuance question.",
        "Ask whether an offering document and completed sale establish actual proceeds.",
        "Label a later transfer of an existing bond as a secondary-trading question.",
        "Ask whether the quoted or reported price is current, for a stated size, and an executed transaction.",
        "Keep unknown terms and outcomes explicitly unverified.",
      ],
      conclusion: "The case distinguishes financing, ownership transfer, and evidence status; it does not assess investment suitability.",
    }],
    exercise: "Write a four-line case note identifying the issuer's funding question, the existing bondholder's resale question, one document for each, and one fact that remains unknown.",
    references: [marketFoundationsReferences.bonds, marketFoundationsReferences.orderTypes],
  },
  {
    id: `${lessonId}-authored-page-5-en`,
    title: "Check market claims and state the limits of an introductory analysis",
    editorialStatus: "research_completed",
    learningObjectives: [
      "Correct common misconceptions about markets, prices, and transactions.",
      "Trace a claim to a source that matches its instrument and jurisdiction.",
      "Summarize what the lesson establishes and what remains unresolved.",
    ],
    paragraphs: [
      "Several misconceptions can distort basic market analysis. A market is not simply a building or a trading app; the app may be an interface to another service or venue. A purchase of an already-issued security is not automatically new funding for its issuer. A displayed quote is not the same as an executed transaction, and a recent execution does not guarantee that the same price is available for a different size or time. These distinctions help learners ask precise questions before they interpret a screen, headline, or promotional statement.",
      "A second misconception is that liquidity means an asset can always be sold instantly at a fair or expected price. Liquidity is conditional: available counterparties, market depth, order size, trading hours, and stress can change. A market order may seek execution without guaranteeing the final price; a limit order constrains the price but can remain unfilled. These trade-offs are described in FINRA's U.S. securities education, but exact order handling and investor protections depend on broker procedures, instrument, venue, and jurisdiction. Do not extend those statements to another product without a suitable source.",
      "A third misconception is that an observed price reveals a single objective value. A transaction reveals that buyer and seller agreed to exchange a particular amount at a particular time under particular conditions. It may be useful evidence, but it does not establish an issuer's future performance, a bond's payment certainty, or a suitable price for every investor. To evaluate broader claims, check the date, quantity, venue, instrument terms, disclosure, and whether the source is authoritative for the claim. If a source is educational or jurisdiction-specific, label that scope rather than overstating its authority.",
      "A strong introductory analysis has a small, reproducible structure: define the instrument; identify whether it is issuance or resale; name the venue or acknowledge that it is unknown; separate quote, order, execution, and settlement; and list the evidence needed to answer the question. It also names what the analysis cannot establish, such as future return, market fairness in every circumstance, or an individual's suitability. This structure is more useful than a confident conclusion built from one price or a general description of a market.",
      "For reflection, return to the fictional manufacturer. The lesson supports saying that a new bond issue could be a channel for raising capital under stated terms and that a later resale would transfer an existing claim. It does not establish that the issue occurred, that the company can repay, that a secondary buyer exists, or that the bond has a reliable current price. A source must match the specific instrument, market, and jurisdiction. This boundary is not a weakness in the analysis; it is an honest account of the evidence. Later lessons will examine participants, venues, order flow, instruments, costs, and settlement in greater detail.",
    ],
    exercise: "Submit a short reflection that defines one market term, corrects one misconception, cites the source and jurisdiction used, and lists two facts the supplied case cannot establish.",
    references: [marketFoundationsReferences.stocks, marketFoundationsReferences.bonds, marketFoundationsReferences.orderTypes],
  },
];

const questionDrafts: Omit<LessonQuestion, "id">[] = [
  {
    type: "multiple-choice",
    prompt: "Which statement best defines a financial market in this lesson?",
    options: [
      "A single building where every financial trade occurs",
      "A system of rules, participants, instruments, and arrangements for exchanging financial claims, funding, or risk",
      "A brokerage application that guarantees execution",
      "A list of prices that never change",
    ],
    answer: "A system of rules, participants, instruments, and arrangements for exchanging financial claims, funding, or risk",
    explanation: "Markets can involve multiple venues, intermediaries, contracts, and rules; they are not necessarily one building or application.",
  },
  {
    type: "multiple-choice",
    prompt: "What does a common share generally represent?",
    options: [
      "An ownership interest in a company",
      "A guaranteed repayment date",
      "A deposit insured in every jurisdiction",
      "A promise that dividends will be paid",
    ],
    answer: "An ownership interest in a company",
    explanation: "FINRA describes stock as an ownership stake; dividends and returns are not guaranteed.",
  },
  {
    type: "multiple-choice",
    prompt: "In a simplified bond issuance, who provides funds to the issuer?",
    options: [
      "The purchasers of newly issued bonds, subject to the offering terms",
      "Every investor who later trades an existing bond",
      "The venue that displays a quote",
      "The company named in a news headline",
    ],
    answer: "The purchasers of newly issued bonds, subject to the offering terms",
    explanation: "A primary issuance raises funds for the issuer; a later secondary trade generally transfers cash between investors.",
  },
  {
    type: "true-false",
    prompt: "A secondary-market resale of an existing bond automatically adds the resale amount to the issuer's original proceeds.",
    answer: false,
    explanation: "A secondary trade transfers an existing claim between holders; it does not automatically add the resale price to the issuer's original proceeds.",
  },
  {
    type: "multiple-choice",
    prompt: "Which statement about a displayed quote is most accurate?",
    options: [
      "It proves a trade has already settled",
      "It guarantees every order will execute at that price",
      "It is market information that must be distinguished from an executed transaction",
      "It establishes the instrument's intrinsic value",
    ],
    answer: "It is market information that must be distinguished from an executed transaction",
    explanation: "Quotes, orders, executions, and settlement are different stages; a quote alone is not a completed trade.",
  },
  {
    type: "true-false",
    prompt: "Liquidity guarantees that any investor can sell any quantity immediately without a price concession.",
    answer: false,
    explanation: "Liquidity can vary with instrument, order size, venue, time, and market conditions; it is not a guarantee of immediate execution at a chosen price.",
  },
  {
    type: "multiple-choice",
    prompt: "What is price discovery?",
    options: [
      "A guarantee that the latest price equals fair value",
      "A process through which market interest and transactions contribute to observed prices",
      "A promise that a security will rise",
      "A method for converting every quote into a settled trade",
    ],
    answer: "A process through which market interest and transactions contribute to observed prices",
    explanation: "Observed prices reflect trading conditions and evidence; they do not guarantee intrinsic value or future execution.",
  },
  {
    type: "multiple-choice",
    prompt: "Which detail should be identified before applying a market rule?",
    options: [
      "Only the color of the trading screen",
      "The instrument, jurisdiction, venue, and relevant source date",
      "The investor's preferred outcome",
      "The last price shown on any website",
    ],
    answer: "The instrument, jurisdiction, venue, and relevant source date",
    explanation: "Market structures and protections vary by product and jurisdiction, so scope and source context must be checked.",
  },
  {
    type: "short-answer",
    prompt: "What is one key difference between a primary issuance and a secondary trade?",
    answer: "A primary issuance sells a new security to raise funds for the issuer, while a secondary trade transfers an existing security between holders.",
    explanation: "The distinction identifies whether the transaction raises new funds for the issuer or transfers ownership of an already-issued claim.",
  },
  {
    type: "short-answer",
    prompt: "Name one fact a market quote alone cannot establish.",
    answer: "A quote alone cannot establish that a trade executed or settled.",
    explanation: "A quote is not proof of execution or settlement; the transaction record and status must be verified.",
  },
];

const questions: LessonQuestion[] = questionDrafts.map((question, index) => ({
  ...question,
  id: `${lessonId}-authored-en-q${index + 1}`,
}));

export const authoredMarketFoundationsLesson: AuthoredMarketLesson = {
  courseId: "trading-market-foundations",
  lessonId,
  language: "en",
  pages: pages as AuthoredMarketLesson["pages"],
  questions,
};
