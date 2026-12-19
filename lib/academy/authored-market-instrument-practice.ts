import type { LessonPage, LessonQuestion } from "./lessons.ts";
import { marketFoundationsReferences as references } from "./authored-market-foundations.ts";

type AuthoredMarketLesson = {
  courseId: string;
  lessonId: string;
  language: "en";
  pages: [LessonPage, LessonPage, LessonPage, LessonPage, LessonPage];
  questions: LessonQuestion[];
};

const courseId = "trading-market-foundations";
const instrumentSources = [references.stocks, references.bonds, references.orderTypes];

function makePage(
  lessonId: string,
  number: number,
  title: string,
  objectives: string[],
  paragraphs: string[],
  exercise: string,
  extras: Pick<LessonPage, "examples" | "tables" | "definitions"> = {},
): LessonPage {
  return {
    id: `${lessonId}-authored-page-${number}-en`,
    title,
    editorialStatus: "research_completed",
    learningObjectives: objectives,
    paragraphs,
    exercise,
    references: instrumentSources,
    ...extras,
  };
}

function makeQuestions(
  lessonId: string,
  drafts: Omit<LessonQuestion, "id">[],
): LessonQuestion[] {
  return drafts.map((question, index) => ({
    ...question,
    id: `${lessonId}-authored-en-q${index + 1}`,
  }));
}

const exerciseId = "market-foundations-and-structure-chapter-4-lesson-4";
const exercisePages: LessonPage[] = [
  makePage(
    exerciseId,
    1,
    "Set up an instrument-verification worksheet",
    [
      "Translate an analysis question into fields that can be verified.",
      "Distinguish source evidence from assumptions and calculations.",
      "Choose documents appropriate to equity and debt claims.",
    ],
    [
      "This exercise uses two entirely fictional instruments issued by Harbor Transit Authority: one common share class and one fixed-rate bond. No real issuer, offering, or market price is represented. Your task is to determine what evidence would be required to describe their rights and cash flows, not to decide whether either instrument should be bought. State the fictional scope on the worksheet so that later readers cannot confuse a teaching scenario with an actual security analysis or public recommendation.",
      "Begin with the question each worksheet must answer. For the share, suppose the assignment asks whether holders can vote on a specified corporate matter and whether a dividend is promised. For the bond, suppose it asks for the stated annual coupon and scheduled payment dates. These are separate questions with different evidence needs. The issuer's governing documents and official disclosures can establish instrument-specific features; market records can establish price observations; a broker confirmation can establish an individual fill. Do not use a convenient source merely because it mentions the company.",
      "Create a row for each claim and record the precise instrument identifier, claim, supporting document, document date, effective date, and limitation. For equity, note the share class, voting provisions, dividend language, conversion conditions, and relevant record date. For debt, note the series, par, coupon formula, frequency, maturity, call provisions, and seniority. Not every field will apply to each instrument. If a feature is not found, mark it unknown until the governing terms or an authoritative issuer record resolves it.",
      "Separate values into three categories. A documented term is quoted or summarized from an identified source; a calculation is derived from explicit inputs; an assumption is introduced only for the exercise. For example, a hypothetical $1,000 par amount is an exercise input unless a real offering document is supplied. A $45 annual coupon derived from $1,000 multiplied by 4.5% is a calculation under that input. A claim that Harbor Transit will repay is unsupported because the case provides no issuer credit or payment evidence.",
      "The worksheet should support review, not merely collect fields. Add columns for source authority, uncertainty, and follow-up request. A regulator's investor page can explain that common dividends are not guaranteed or describe a bond coupon generally; it cannot establish a fictional issuer's exact terms. A prospectus can establish terms but not a later executable quote. This classification helps you detect evidence mismatches before computing a result. It also makes an incomplete answer useful by showing exactly what information remains necessary.",
    ],
    "Draft a claim-to-source worksheet for one fictional share class and one fictional bond series, including at least six fields for each.",
    {
      tables: [{
        title: "Instrument verification worksheet",
        headers: ["Claim", "Exact instrument", "Source and date", "Evidence status", "Limitation or next request"],
        rows: [
          ["Voting right", "Issuer and share class", "Governing document", "Unverified until matched", "Confirm class and effective date"],
          ["Coupon schedule", "Issuer and bond series", "Offering terms", "Assumption in this exercise", "Verify frequency and call language"],
        ],
      }],
    },
  ),
  makePage(
    exerciseId,
    2,
    "Verify equity class and payment language",
    [
      "Match an equity claim to the exact share class and effective document.",
      "Distinguish declared payments from guaranteed contractual interest.",
      "Avoid deriving governance rights from a symbol or company name.",
    ],
    [
      "For the fictional common shares, locate a governing description that identifies the class and its rights. Record whether the class has voting rights, whether votes vary by share, and which actions require a vote. If the assignment asks about a particular date, also identify the applicable record date and any amendments. A generic company profile or a trading symbol cannot answer these questions by itself. Without the class-specific document, the correct worksheet entry is “not verified,” not an assumption based on what common stock usually means.",
      "Next, examine dividend language. Common shares may receive distributions if the issuer declares them, but the existence of a prior dividend does not prove a future payment is promised. A record of past payments is historical evidence; a declared dividend is a dated corporate action; and an instrument term describes the rights or conditions that apply. Keep these records separate. If the case asks whether a dividend is guaranteed, quote the relevant contractual language and explain any discretion or conditions rather than inferring a guarantee from a payment history.",
      "A second fictional class may carry more votes per share or have restrictions on transfer. Compare the classes using the same fields and date. If an issuer has changed its capital structure, historical data may refer to a superseded class. Use exact identifiers and corporate-action records to establish whether a conversion or reclassification occurred. The analyst should not assume that a class named “A” is always the publicly traded or voting class; labels are conventions that vary among issuers.",
      "The exercise also asks you to distinguish equity from debt-like features. A preferred share may state a dividend amount or rank ahead of common shares for specified distributions, yet it remains a distinct equity security with its own terms. A numerical dividend feature does not automatically make it a bond coupon or guarantee receipt. Read the preferred issue's document for cumulative status, redemption, conversion, voting, and priority language. If those provisions are absent from the source packet, state what cannot yet be concluded.",
      "Finish the equity worksheet with a source-backed statement and a list of unknowns. For example, “The supplied fictional document states that Class X has one vote per share; no current dividend declaration is included.” This wording separates a contractual feature from a current payment event. Include the document date and class identifier, and do not state that the issuer has paid or will pay unless an appropriate record supports that claim. The objective is disciplined verification, not a forecast of equity value.",
    ],
    "Write one verified-style equity statement and one clearly labeled unknown for the fictional share classes.",
    {
      examples: [{
        title: "Class rights versus payment history",
        illustrative: true,
        steps: [
          "A fictional charter describes voting rights for Class X shares.",
          "A historical dividend record lists one prior payment but no current declaration.",
          "Record the voting feature as document-supported and the next dividend as unconfirmed.",
        ],
        conclusion: "A historical payment does not establish a guaranteed future dividend.",
      }],
    },
  ),
  makePage(
    exerciseId,
    3,
    "Reconcile a bond term sheet with cash-flow arithmetic",
    [
      "Extract a fixed coupon and payment frequency from a fictional term sheet.",
      "Calculate cash flows while preserving the per-unit basis.",
      "Identify contract fields that could change the schedule.",
    ],
    [
      "For the fictional bond, suppose the exercise sheet states $1,000 par, a 4.5% fixed annual coupon, semiannual payments, and a ten-year stated maturity. Treat every value as a case input, not a verified Harbor Transit security. Calculate annual stated coupon as $1,000 times 0.045, or $45. Under the assumed two equal installments, divide by two to obtain $22.50 per period. Write the formula and units next to the result so another learner can reproduce it without guessing what the rate means.",
      "Now inspect the fields that could invalidate a simple twenty-period schedule. Is there a call option, amortization, variable-rate reset, payment deferral, or special day-count convention? Does the stated maturity refer to final principal repayment, or does the security have multiple principal dates? Is the coupon paid in arrears? Are amounts stated per bond, per $100 face, or in another denomination? If the term sheet omits these fields, do not infer a plain fixed bullet structure. Mark the projected schedule provisional.",
      "Construct a simple schedule using period number, assumed date, coupon, principal, and evidence status. Periods one through nineteen show an assumed $22.50 coupon and no principal repayment. Period twenty shows the same assumed coupon plus $1,000 principal, subject to the case's maturity and issuer-performance assumptions. If the assignment provides no calendar dates, label periods rather than fabricating exact payment dates. Keep the final repayment conditional rather than describing it as certain.",
      "Check the arithmetic with an independent calculation and verify the rate conversion. The percentage 4.5% must be represented as 0.045 in multiplication. If the hypothetical position contains several units, multiply only after the unit quantity is provided. If it is a $10,000 position rather than one $1,000 bond, determine whether that amount is face value and how many denominations it represents. A correct per-bond calculation can still produce a wrong portfolio total if quantity or denomination is misunderstood.",
      "The result is a cash-flow schedule under stated assumptions, not a valuation. To estimate a market value or yield, the worksheet needs a dated price, cash-flow timing, applicable yield convention, and assumptions about calls or payment. To evaluate credit, it needs issuer information and the relevant contractual priority. FINRA's general bond page supports introductory definitions and examples, but it does not certify the fictional issue's terms. State this source limitation in the worksheet conclusion.",
      "When the term sheet and a data table use different units, normalize them before calculating. One source might quote a rate as 4.5 percent while another stores 450 basis points; another might express principal per $100 face rather than per $1,000 bond. Write down each conversion and preserve the original source value. This check is especially important when combining multiple feeds, because a numerically plausible answer can still be wrong by a factor of ten or one hundred.",
    ],
    "Calculate the annual and semiannual coupon, then draft the first, second, and final rows of the assumed schedule with evidence labels.",
    {
      examples: [{
        title: "Reconcile a term input to a per-bond payment",
        illustrative: true,
        steps: [
          "Case inputs: $1,000 par, 4.5% fixed annual coupon, two equal payments.",
          "Annual amount: $1,000 × 0.045 = $45; periodic amount: $45 ÷ 2 = $22.50.",
          "Label both results hypothetical until the exact bond series and terms are verified.",
        ],
        conclusion: "The arithmetic is reproducible, but it neither verifies the instrument nor guarantees payment.",
      }],
    },
  ),
  makePage(
    exerciseId,
    4,
    "Separate market observations from instrument terms",
    [
      "Label quotes, transactions, and contract fields as distinct evidence types.",
      "Check timestamp, size, and price basis before computing a ratio.",
      "Avoid using one market observation as proof of total return.",
    ],
    [
      "The next worksheet task adds a fictional $960 bond quote and a separate $970 transaction from another date. These values are deliberately inconsistent to force source analysis. The quote is not identified as bid, ask, midpoint, or executable size, and the transaction's quantity and conditions are unknown. Do not average the two numbers or choose one as the “real” price. First establish what each record represents, when it was observed, which bond series it identifies, and whether its unit and accrued-interest treatment are comparable.",
      "If the exercise uses the $960 quote purely as a stated assumption, a simple current-yield ratio using a $45 annual coupon is $45 divided by $960, or approximately 4.69%. The $970 transaction would yield a different ratio, approximately 4.64%, if used under the same simplified formula. These calculations are arithmetic, not evidence that either price was available to the same investor. A different date or trade size makes the comparison still less conclusive.",
      "A quote describes displayed willingness to transact under the source's conditions, while a transaction record reports a completed market event under its own conditions. Neither changes the bond's coupon or par value. A customer confirmation ties an execution to a particular order; a venue or data report may not contain that customer relationship. If the assignment asks what an investor paid, use the relevant order and execution records rather than selecting a public quote that happens to match a desired result.",
      "Timestamp precision and market context affect comparability. Record the date, time zone, quote side, size, venue or source, and whether the price is clean or includes accrued interest when available. If a record lacks these fields, state which ratios are illustrative and which comparisons cannot be made. Do not claim that a price difference reflects credit or interest rates when the observation times, instrument identity, and transaction conditions have not been aligned.",
      "Use separate worksheet columns for contractual coupon, par, market quote, trade observation, customer fill, and computed metric. Add a source citation and limitation to every observation. A bond's current market price may change while its fixed coupon stays the same, and a market display may be stale or non-executable. These distinctions help learners interpret market data without turning a quote into a promise, a trade into a valuation, or a simple ratio into a complete return estimate.",
      "For the two hypothetical ratios, retain full precision while calculating, then round both results consistently. The $45 divided by $960 ratio is about 4.69%, and $45 divided by $970 is about 4.64%. This small numerical difference does not establish a meaningful change in credit or value because the observations are not aligned by date, size, or market condition. Report the inputs beside each output and explain why the comparison remains illustrative.",
    ],
    "Using both hypothetical price observations, calculate each simple coupon-to-price ratio and explain why neither proves an investor's realized return.",
  ),
  makePage(
    exerciseId,
    5,
    "Present a source-backed instrument comparison",
    [
      "Summarize equity and bond features without collapsing them into one score.",
      "Cite the source appropriate to each conclusion.",
      "State limitations and evidence requests in a concise memo.",
    ],
    [
      "Prepare a two-instrument memo that begins with the exact fictional class and bond series, the question being answered, and the evidence packet's date. Summarize equity rights only from the share document and bond terms only from the bond document. If identifiers or effective dates are missing, state that identity is provisional. Do not fill missing terms from FINRA's general educational pages; use those sources to explain concepts, not to replace instrument-specific documentation.",
      "The comparison should cover ownership versus creditor status, payment conditions, maturity, voting rights, priority, price observations, and major unknowns. Avoid assigning a single score unless the exercise defines a defensible methodology and weights. If the purpose is to compare governance rights, market price may be secondary; if the purpose is cash-flow timing, voting rights may not answer the question. State what decision or research task the table supports and what it does not support.",
      "Show each calculation with inputs and units. For the fictional fixed coupon, report the $45 annual and $22.50 semiannual values per assumed $1,000 bond. If using a price ratio, name it as a simple coupon-to-price ratio and disclose that it omits maturity, call, costs, default, and reinvestment. Do not describe it as an actual yield or a recommendation. If a price record is incomplete, label the calculation as a teaching illustration, not a market fact.",
      "The memo's limitation section should identify missing identifiers, current declarations, call provisions, issuer credit data, quote size, transaction costs, and customer execution records as relevant to the specific question. Explain which missing fact could materially change the answer. A generic “more research is needed” is insufficient; list the document or record that would resolve each issue. If there is no appropriate evidence in the exercise packet, explicitly state that the conclusion remains bounded.",
      "A strong final paragraph distinguishes documented terms, derived arithmetic, hypothetical inputs, and unknowns. It avoids claims that a bond is safe, that a dividend will be paid, or that a displayed quote was available to a particular customer. Another learner should be able to follow the cited source and reproduce the calculations. The purpose is to establish a transparent analytical process, not to make a product selection or personalized investment recommendation.",
      "Before submission, check that each conclusion has a source with the right authority and scope. The stock document supports class rights, the bond document supports debt terms, and a market source supports a dated observation. A regulator's educational material helps explain general definitions but cannot fill in missing Harbor Transit terms. If the evidence packet does not contain a required record, say so plainly and request it instead of presenting a confident but unsupported comparison.",
    ],
    "Draft a one-page comparison memo with two supported facts, two calculations or classifications, three unknowns, and matching evidence requests.",
  ),
];

const exerciseQuestions: Omit<LessonQuestion, "id">[] = [
  {
    type: "multiple-choice",
    prompt: "What should be verified before recording voting rights?",
    options: ["The exact share class and effective governing document", "A recent market quote", "The issuer's logo", "A bond's coupon frequency"],
    answer: "The exact share class and effective governing document",
    explanation: "Voting terms are instrument-specific and may differ between classes or change over time.",
  },
  {
    type: "multiple-choice",
    prompt: "In the exercise, what is the annual coupon on $1,000 par at 4.5%?",
    options: ["$45", "$22.50", "$450", "$4.50"],
    answer: "$45",
    explanation: "$1,000 multiplied by 0.045 equals $45 annually.",
  },
  {
    type: "multiple-choice",
    prompt: "Under two equal annual payments, what is each $45 annual installment?",
    options: ["$22.50", "$45.00", "$4.50", "$90.00"],
    answer: "$22.50",
    explanation: "Divide the $45 annual amount by two equal payments.",
  },
  {
    type: "multiple-choice",
    prompt: "What is the correct treatment of the fictional $960 quote?",
    options: [
      "A hypothetical observation unless an actual source and conditions are supplied",
      "A guaranteed purchase price for every investor",
      "The bond's par value",
      "Proof of a customer execution",
    ],
    answer: "A hypothetical observation unless an actual source and conditions are supplied",
    explanation: "The case labels the value as fictional and provides no executable market evidence.",
  },
  {
    type: "multiple-choice",
    prompt: "Which records should be kept separate in the worksheet?",
    options: [
      "Contract terms, quotes, transactions, customer fills, and calculations",
      "Only the most recent price",
      "All records under one generic “return” label",
      "Issuer name and venue schedule only",
    ],
    answer: "Contract terms, quotes, transactions, customer fills, and calculations",
    explanation: "Each record type supports different claims and should not be substituted for another.",
  },
  {
    type: "multiple-choice",
    prompt: "What does a simple coupon-to-price ratio omit?",
    options: [
      "Maturity cash flows, calls, costs, credit outcomes, and reinvestment",
      "The arithmetic division itself",
      "The definition of par",
      "The bond's issuer name",
    ],
    answer: "Maturity cash flows, calls, costs, credit outcomes, and reinvestment",
    explanation: "The ratio is limited and is not a complete yield or realized-return measure.",
  },
  {
    type: "multiple-choice",
    prompt: "If the instrument identifier is missing, what is the best action?",
    options: [
      "Mark identity provisional and request an authoritative identifier",
      "Copy the identifier from a similar issuer",
      "Assume all series share terms",
      "Use the price to infer the bond series",
    ],
    answer: "Mark identity provisional and request an authoritative identifier",
    explanation: "Exact identity is necessary because different series can have different terms.",
  },
  {
    type: "multiple-choice",
    prompt: "Which source is best suited to explain general bond concepts?",
    options: ["FINRA investor education", "A fictional quote", "A customer order ticket", "A company logo"],
    answer: "FINRA investor education",
    explanation: "FINRA educational material explains general concepts but does not establish a specific bond's terms.",
  },
  {
    type: "multiple-choice",
    prompt: "Which statement about a historical common dividend is sound?",
    options: [
      "It does not by itself guarantee a future dividend",
      "It proves a fixed coupon is owed",
      "It establishes bond maturity",
      "It confirms a customer's stock purchase",
    ],
    answer: "It does not by itself guarantee a future dividend",
    explanation: "Past payment history and a current or future declaration are different evidence.",
  },
  {
    type: "multiple-choice",
    prompt: "What makes a comparison memo reproducible?",
    options: [
      "Cited sources, visible inputs, formulas, dates, and stated limitations",
      "A single final score without method",
      "Removing all unknowns from the table",
      "Replacing documents with assumptions",
    ],
    answer: "Cited sources, visible inputs, formulas, dates, and stated limitations",
    explanation: "A reader needs the evidence trail and calculation method to verify the result.",
  },
];

const checkId = "market-foundations-and-structure-chapter-4-lesson-5";
const checkPages: LessonPage[] = [
  makePage(
    checkId,
    1,
    "Check instrument identity and contract vocabulary",
    [
      "Distinguish issuer, security, share class, bond series, and venue.",
      "Match instrument terms to documents with the correct scope.",
      "Recognize when identity uncertainty blocks a conclusion.",
    ],
    [
      "An issuer is the organization that creates or owes obligations under a security; the security is the specific claim or contract; a share class or bond series identifies a particular set of terms; and a venue is a market system where eligible interests may interact. A company can issue many securities, and one operator can run multiple trading markets. These labels answer different questions. Do not treat the issuer name, ticker, or venue brand as a complete substitute for the exact instrument identity.",
      "A stock's class can affect voting, distributions, conversion, or transfer rights. A bond's series can affect coupon, maturity, security, seniority, and call conditions. FINRA's general investor pages explain stocks and bonds at a category level, while a governing document or official issuer disclosure is needed for instrument-specific terms. An exchange or data page can describe a listing or market observation. The source must match the claim, not merely mention the same issuer or asset class.",
      "Identifiers require date context. Tickers may change, corporate actions may create new classes, and a bond issue may be reopened or partially redeemed. Use the relevant identifier system and effective dates to match records. If a report contains only a company name, check whether multiple securities fit that name. When matching is uncertain, do not merge records or transfer one instrument's terms to another; record the issue as unresolved and request more precise documentation.",
      "A source hierarchy is not one-size-fits-all. A prospectus can establish legal terms but may not show a current quote. A market feed can show a quote or trade under its conditions but not every contractual covenant. A broker confirmation can connect a reported execution to a customer order but does not replace the issuer's document. A regulator's education page offers general explanation, not a conclusion about a named security. Identify the document's purpose and limitations for each statement.",
      "A sound answer states both the matched identity and the remaining uncertainty. For example, a class-specific filing can support a statement about voting rights if it is effective for the identified class and date. A bond summary without a series identifier may not support a coupon calculation. Missing evidence is not evidence that a feature does not exist. The learner should specify what record is needed next and avoid building calculations on an uncertain security match.",
      "A robust match should use more than one convenient label when records permit it. Compare the issuer, class or series, identifier, currency, and effective date, and investigate any mismatch. If a security has been converted or renamed, use an official corporate-action record to connect the old and new identifiers. Keep the chain of identity visible in the analysis. Without that chain, even accurate details may describe a different security than the one the research question intended.",
    ],
    "Explain why an issuer name alone may be insufficient to identify a stock class or bond series.",
    {
      definitions: [
        { term: "Bond series", explanation: "A particular bond issue or series whose terms can differ from another security of the same issuer." },
        { term: "Instrument identity", explanation: "The issuer, security type, class or series, identifier, and effective date needed to match evidence." },
      ],
    },
  ),
  makePage(
    checkId,
    2,
    "Test equity and debt claim distinctions",
    [
      "Classify common shares, preferred shares, and bonds by their claims.",
      "Separate discretionary distributions from stated debt payments.",
      "Avoid turning general priority into a recovery guarantee.",
    ],
    [
      "Common stock represents an ownership interest, with possible voting and distribution rights defined by the class and governing documents. A common dividend is not guaranteed simply because the issuer paid one before. Preferred stock is also equity, although an issue may state dividend or priority features that differ from common shares. A bond is a debt claim with terms such as principal, coupon, and maturity. These categories provide a starting point, not a complete description of any particular security.",
      "Payment language requires careful reading. A bond's stated coupon describes a contractual payment feature, conditional on the instrument terms and issuer performance. A board-declared common dividend is a distribution event, not a bond coupon. A preferred dividend can have specified conditions and priority, but the learner must inspect the issue terms rather than assuming it is identical to common stock or debt. A fixed percentage in a document does not alone establish timing, enforceability, or likelihood of payment.",
      "In a corporate failure, creditors and equity holders may occupy different positions in the issuer's capital structure. General investor education often explains that bondholders generally have higher claim priority than common stockholders. A specific security's actual status can depend on seniority, collateral, guarantees, subordination, applicable law, and other claims. Even priority does not guarantee full recovery. Avoid using a simplified hierarchy to predict an amount unless the relevant documents, assets, liabilities, and legal context have been analyzed.",
      "Risk is multidimensional. Equity can have large price fluctuations and no contractual maturity; debt can have credit, rate, liquidity, reinvestment, and call risks. Preferred equity can combine features without becoming the same contract as a bond. An instrument label does not produce a universal risk ranking. State which risk dimension is being discussed and use evidence appropriate to that question. A general comparison is useful for learning, but it is not individualized advice or a guarantee of relative safety.",
      "The assessment expects learners to preserve these distinctions in their own words. Identify ownership versus creditor status, discretionary versus contractual payment features, and residual versus documented claims. Then name the source that could confirm the exact rights for a specific class or issue. If the source is missing, answer with a bounded statement rather than filling the gap with a stereotype. Precision about categories makes later analysis of prices, orders, and settlement more reliable.",
      "Avoid absolute statements such as “all preferred stock is safer than common stock” or “every bondholder is repaid before any shareholder.” Actual rights depend on the exact contract, capital structure, and legal process. A broad educational principle can guide what to examine, but it is not a verdict on a named issue. When the evidence does not establish priority or recovery, report the category-level concept and leave the security-specific result open.",
    ],
    "Write one accurate distinction between common equity and a bond, then name one qualification that prevents an absolute risk claim.",
    {
      examples: [{
        title: "Classify rights before comparing risk",
        illustrative: true,
        steps: [
          "A common share is identified as an ownership interest with class-specific rights.",
          "A bond is identified as a debt claim with documented payment terms.",
          "The analyst checks class or series documents before comparing payment priority.",
        ],
        conclusion: "Broad claim categories guide analysis but do not establish guaranteed payment or recovery.",
      }],
    },
  ),
  makePage(
    checkId,
    3,
    "Evaluate coupon arithmetic and return claims",
    [
      "Recalculate fixed coupon payments from stated inputs.",
      "Distinguish coupon, price, yield, and realized return.",
      "Identify assumptions behind a simplified ratio.",
    ],
    [
      "For a hypothetical $1,000 par bond with a fixed 4.5% annual coupon, annual stated coupon is $45. If the bond pays in two equal installments per year, each installment is $22.50. The calculation is $1,000 × 0.045, divided by two. This arithmetic assumes the rate, par, and payment frequency are correctly stated and that the terms use equal payments. It does not establish the terms of a real security or whether the issuer will make every payment.",
      "Coupon is not the same as price. Par is a contractual reference amount, while a secondary-market quote or trade is observed under specific date, time, size, and market conditions. A bond can trade above or below par. Coupon divided by price can yield a limited current-yield ratio, but it excludes maturity repayment differences, calls, timing, reinvestment, credit events, and costs. Do not call this simple ratio a complete yield-to-maturity or realized total return.",
      "Yield measures depend on definitions and assumptions. A yield-to-maturity calculation generally models scheduled payments and principal repayment under specified conventions. Callable bonds can require analysis of possible redemption dates and prices. Floating coupons need rate reset assumptions. A vendor's yield output should be labeled with its methodology and date. Without those details, outputs cannot be compared safely across securities or sources, even when both are shown with a percent sign.",
      "A complete return analysis needs a defined holding period and cash flows, including purchase price, coupon receipts, sale or redemption amount, and relevant costs. Taxes and reinvestment may matter depending on the question. A displayed offer might not be executable for the intended amount, and a last trade might be stale. Thus an arithmetic ratio can help verify a calculation while remaining insufficient for a decision or a claim about a customer's realized outcome.",
      "When answering a numeric question, show the formula, units, and rounding. When answering a conceptual question, say what the measure includes and excludes. If the problem omits price or dates, do not invent them. If a metric depends on a call scenario, identify which scenario is used. Numerical precision should reflect the evidence rather than the number of digits a calculator can display. These habits prevent a correct calculation from being given an incorrect interpretation.",
      "A useful verbal check is to replace the metric name with its actual inputs. If the statement says “annual coupon divided by a hypothetical purchase price,” readers can see immediately that no maturity cash flows or holding-period sale are included. If the statement merely says “yield,” the calculation's scope is unclear. State the method in plain language alongside the technical label, and identify any assumed reinvestment or redemption treatment.",
    ],
    "Explain in one sentence why $45 annual coupon divided by a $960 price is not the bond's complete realized return.",
  ),
  makePage(
    checkId,
    4,
    "Assess market evidence and instrument-specific limits",
    [
      "Classify contract terms, quotes, transactions, and customer fills.",
      "Check time, size, and instrument identity before comparison.",
      "State what each source cannot establish independently.",
    ],
    [
      "A contract term states a right or obligation; a quote reports displayed interest; a transaction record reports a market event; an execution confirmation connects a fill to a customer order; and an account or settlement record describes a later position or completion status. These records are related but not interchangeable. An official market page can describe a market or schedule, but it does not prove that a particular customer's security was eligible, routed, or filled. Match evidence type to claim.",
      "Quote comparisons require aligned inputs. Check the exact instrument identifier, date, time zone, quote side, size, venue or data source, and price basis. A bid and an ask represent different sides; a midpoint is arithmetic and may not be executable. A price without size cannot establish capacity for a larger order. If a quote and a transaction are from different dates or series, do not treat them as comparable without explaining the difference.",
      "Instrument terms also have their own time scope. A current issuer page may not describe the terms effective on a past date, while an old prospectus may predate an amendment. Preserve publication and effective dates and identify whether a corporate action changed the security. If records conflict, record the discrepancy and seek an authoritative resolution. Do not select whichever document supports the expected answer or silently treat an incomplete summary as a full contract.",
      "A general regulator or self-regulatory organization article can explain market concepts and investor risks. It cannot certify the legal rights of an unidentified security or adjudicate an individual transaction. Similarly, a market data vendor can provide useful observations but may have definitions, delays, or coverage limits. Document those limits and do not claim a source proves more than it actually reports. Source quality is about scope and methodology, not brand familiarity alone.",
      "A valid conclusion can be “the available record reports a quote at this time, but no order-specific fill is established.” It can also state that a coupon calculation follows an assumed term sheet while the actual bond identity remains unverified. These are not evasions; they separate direct evidence from inference. Name the missing source that would close each gap, and keep the conclusion within the current record until that evidence becomes available.",
      "When a source contains corrections or delayed reports, preserve the version used and note its publication or retrieval time. A later correction can change the description of a market event without changing the contractual bond terms. Do not silently overwrite the earlier observation if the task is to reconstruct what was known at a specific time. Documenting that chronology helps a reviewer separate a changed fact from a changed interpretation.",
    ],
    "For a quote, a trade print, and a customer confirmation, write one supported claim and one unsupported claim for each record.",
  ),
  makePage(
    checkId,
    5,
    "Synthesize an evidence-bounded instrument conclusion",
    [
      "Integrate instrument identity, terms, calculations, and source limits.",
      "Separate verified facts, case assumptions, and derived values.",
      "Avoid unsupported forecasts, rankings, or personalized recommendations.",
    ],
    [
      "A strong instrument conclusion begins with the exact security and the question. It identifies the source that supports each contractual term, then reports any calculations with visible inputs and units. It keeps market observations separate from those terms and identifies time, size, and source scope. If the instrument identity is uncertain, the conclusion says so before discussing class rights, cash flows, or price. This order prevents a plausible calculation from disguising a mismatch in the underlying security.",
      "The conclusion should clearly label documented facts, assumptions, calculations, and unknowns. A stipulated $1,000 par amount is an assumption in a fictional case; $45 is a calculation from that amount and a 4.5% rate; a current quote is a time-specific observation; and future payment is not established by any of these alone. These categories should not be blended. A reader must be able to see which change in evidence would alter the result.",
      "A useful summary may be narrow: “Under the hypothetical terms, the stated annual coupon is $45 and each equal semiannual payment is $22.50. No official series document, call terms, or market record was supplied, so the real instrument identity, price, and payment outcome are unverified.” This statement answers the arithmetic task while disclosing its limits. It does not label the security safe, predict performance, or recommend a product.",
      "Next evidence requests should be targeted. Ask for the governing stock-class or bond-series documents to verify rights, an official issuer disclosure to establish current status, market records to analyze quote or trade conditions, and customer-specific records to confirm a particular fill. If the research concerns law or suitability, determine the applicable jurisdiction and consult current authoritative sources. Not every requested record will be public, and the course should not promise access without checking the rules.",
      "The final check is whether another learner can reproduce the answer and identify its boundaries. Verify the instrument identifier, source date, arithmetic, units, and assumptions. Remove any claim that turns a past dividend into a guarantee, a coupon into total return, or a quote into a customer execution. State one uncertainty that remains and the next record needed. The standard is not certainty at all costs; it is a transparent conclusion that faithfully represents the evidence available.",
      "A peer review can use a short checklist: Is the exact security identified? Does every term have a matching source? Are calculations reproducible with units? Are assumptions labeled? Does the conclusion stay within the evidence? If any answer is no, revise the relevant field or narrow the claim. This kind of structured review improves reliability without requiring learners to pretend they know facts the exercise has not supplied.",
    ],
    "Write a 100–150 word conclusion with one verified-style term, one calculation, two unknowns, and the next source needed.",
  ),
];

const checkQuestions: Omit<LessonQuestion, "id">[] = [
  {
    type: "multiple-choice",
    prompt: "What information most precisely identifies a bond for term analysis?",
    options: ["Issuer, exact series or identifier, and effective date", "Issuer's brand name only", "A generic bond category", "The latest price alone"],
    answer: "Issuer, exact series or identifier, and effective date",
    explanation: "A single issuer can have many series with different terms, and documents have dates.",
  },
  {
    type: "multiple-choice",
    prompt: "Which statement best describes common stock?",
    options: ["An ownership claim with class-specific rights", "A guaranteed loan repayment", "A fixed coupon obligation", "A venue's order book"],
    answer: "An ownership claim with class-specific rights",
    explanation: "Common shares represent equity ownership, while specific rights depend on the class and documents.",
  },
  {
    type: "multiple-choice",
    prompt: "What is true about a common-stock dividend?",
    options: ["A past payment does not guarantee a future one", "It is always a bond coupon", "It must be paid at maturity", "It proves a customer trade occurred"],
    answer: "A past payment does not guarantee a future one",
    explanation: "Historical payments do not establish a future declaration or guaranteed distribution.",
  },
  {
    type: "multiple-choice",
    prompt: "What is the annual coupon on $1,000 par at 4.5%?",
    options: ["$45", "$22.50", "$450", "$4.50"],
    answer: "$45",
    explanation: "$1,000 × 0.045 = $45 annually.",
  },
  {
    type: "multiple-choice",
    prompt: "If the $45 coupon is divided into two equal annual payments, each is:",
    options: ["$22.50", "$45", "$90", "$4.50"],
    answer: "$22.50",
    explanation: "$45 divided by two equals $22.50 per payment.",
  },
  {
    type: "multiple-choice",
    prompt: "Why is coupon divided by market price not necessarily a complete return?",
    options: [
      "It omits maturity, calls, timing, costs, reinvestment, and credit outcomes",
      "It always includes all cash flows",
      "It proves the customer execution price",
      "It removes issuer risk",
    ],
    answer: "It omits maturity, calls, timing, costs, reinvestment, and credit outcomes",
    explanation: "The ratio is limited and does not model all cash flows or realized outcomes.",
  },
  {
    type: "multiple-choice",
    prompt: "Which source best supports the terms of a specific bond series?",
    options: ["Its governing offering documents", "A general glossary", "A customer quote screen", "A different series from the same issuer"],
    answer: "Its governing offering documents",
    explanation: "Specific legal terms must be verified against documents for the matching series.",
  },
  {
    type: "multiple-choice",
    prompt: "What does a quote midpoint establish by itself?",
    options: [
      "An arithmetic reference from bid and ask, not necessarily an executable price",
      "A guaranteed transaction price",
      "The bond's par value",
      "The issuer's ability to pay",
    ],
    answer: "An arithmetic reference from bid and ask, not necessarily an executable price",
    explanation: "A midpoint is a calculation and does not establish execution availability.",
  },
  {
    type: "multiple-choice",
    prompt: "Which statement about a regulator's educational article is correct?",
    options: [
      "It can explain general concepts but may not establish a named security's terms",
      "It replaces a specific prospectus",
      "It proves a customer filled an order",
      "It guarantees future payments",
    ],
    answer: "It can explain general concepts but may not establish a named security's terms",
    explanation: "General education supports broad concepts, not every instrument-specific or transaction-specific claim.",
  },
  {
    type: "multiple-choice",
    prompt: "What is the best response when a conclusion depends on missing evidence?",
    options: [
      "State the uncertainty and name the source needed to resolve it",
      "Assume the most common contract applies",
      "Omit the uncertainty from the report",
      "Use a price to guess the contract terms",
    ],
    answer: "State the uncertainty and name the source needed to resolve it",
    explanation: "A bounded conclusion is more reliable than inventing unsupported facts.",
  },
];

export const authoredMarketInstrumentPracticeLessons: AuthoredMarketLesson[] = [
  {
    courseId,
    lessonId: exerciseId,
    language: "en",
    pages: exercisePages as AuthoredMarketLesson["pages"],
    questions: makeQuestions(exerciseId, exerciseQuestions),
  },
  {
    courseId,
    lessonId: checkId,
    language: "en",
    pages: checkPages as AuthoredMarketLesson["pages"],
    questions: makeQuestions(checkId, checkQuestions),
  },
];
