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
const stockBondSources = [references.stocks, references.bonds];
const bondSources = [references.bonds, references.orderTypes];

function makePage(
  lessonId: string,
  number: number,
  title: string,
  objectives: string[],
  paragraphs: string[],
  exercise: string,
  sources = stockBondSources,
  extras: Pick<LessonPage, "examples" | "tables" | "definitions"> = {},
): LessonPage {
  return {
    id: `${lessonId}-authored-page-${number}-en`,
    title,
    editorialStatus: "research_completed",
    learningObjectives: objectives,
    paragraphs,
    exercise,
    references: sources,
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

const claimsId = "market-foundations-and-structure-chapter-4-lesson-1";
const claimsPages: LessonPage[] = [
  makePage(
    claimsId,
    1,
    "Read an instrument as a defined financial claim",
    [
      "Distinguish a financial instrument from its market price and trading venue.",
      "Identify the parties and obligations represented by an instrument.",
      "State which source establishes the instrument's contractual terms.",
    ],
    [
      "A financial instrument is a documented or legally recognized claim with defined economic and legal features. A common share generally represents an ownership interest in an issuer, while a bond represents a debt obligation under its stated terms. The instrument is not the same thing as its current quote, a customer's order, or the system where trading interest interacts. These distinctions matter because an instrument's rights come from its terms and applicable law, whereas a market price reflects trading conditions and a venue applies its own operating rules.",
      "Begin analysis by identifying the issuer, instrument type, class or series, and any identifier assigned to the security. Two instruments from the same company can have different voting rights, payment terms, maturity dates, priority, or transfer restrictions. A familiar company name is therefore not a sufficient instrument description. Use the governing document or official issuer disclosure for the legal terms, and use an official market or data source for a quoted price. If a record lacks an identifier, flag that gap before combining it with other records.",
      "The parties also differ by claim type. An equity holder participates in ownership and may benefit if the issuer performs well, but returns and dividends are not guaranteed. A bondholder is a creditor under the bond terms and may have a claim to interest and principal, yet payment depends on the issuer's ability and obligation to pay. Neither label alone measures safety: an equity can fall sharply, and a debt issuer can default or restructure. FINRA's investor materials explain these broad distinctions but do not evaluate an individual security's suitability.",
      "A market can trade an instrument without changing its contractual identity each time ownership changes. In a secondary transaction, a buyer acquires an existing claim from a seller; the issuer generally does not receive the buyer's payment from that trade. By contrast, a primary issuance creates or distributes securities under offering terms. The distinction helps answer where proceeds flow, which documents apply, and what event a transaction record describes. A later quote does not rewrite a bond coupon or grant a shareholder new voting rights.",
      "For academic work, state the instrument, jurisdiction, issuer, class or series, and reference date before discussing value or risk. Then separate contractual facts from market observations and analytical assumptions. An official security description may confirm the coupon or share class, while an exchange page may show a listing or trading schedule. Each source supports only a bounded claim. When documents conflict, preserve the discrepancy, identify the date and source of each statement, and avoid silently choosing the version that best fits an expected answer.",
    ],
    "Choose a stock or bond example and list its issuer, exact class or series, identifier, jurisdiction, and the document that establishes its rights.",
    stockBondSources,
    {
      definitions: [
        { term: "Financial instrument", explanation: "A claim or contract with defined economic and legal features." },
        { term: "Issuer", explanation: "The organization or public body that creates or owes obligations under a security." },
        { term: "Instrument terms", explanation: "The documented rights, obligations, and conditions attached to a security." },
      ],
    },
  ),
  makePage(
    claimsId,
    2,
    "Separate ownership claims from debt claims",
    [
      "Explain the basic economic distinction between equity and debt.",
      "Identify which payments are contractual and which are discretionary.",
      "Avoid treating a security label as a guarantee of return.",
    ],
    [
      "Equity represents a residual ownership claim: common shareholders may participate in company decisions under the applicable share rights and may benefit from growth, but they do not receive a promised repayment date simply because they purchased shares. A company can choose whether to declare a common dividend, and the share price can decline. FINRA describes dividends and capital gains as possible sources of stock returns, not assured outcomes. The investor's actual rights depend on the class, issuer documents, corporate law, and any applicable shareholder agreements.",
      "Debt is structured around an obligation from an issuer to a creditor, as specified by the instrument. A conventional bond may state principal, coupon, payment dates, maturity, and other conditions. Those terms define what is owed if the issuer performs; they do not guarantee that the issuer will remain able to pay. Credit quality, seniority, collateral, covenants, call provisions, and law can affect expected recovery and risk. Read the actual offering and governing documents rather than inferring terms from a short market description.",
      "The word “income” can obscure the difference. A bond coupon is a contractual payment feature, subject to the bond terms and issuer performance. A common-stock dividend is generally a board-declared distribution that may be changed or omitted. Preferred stock can have a stated dividend feature and priority relative to common shares, yet it remains equity and may carry distinct legal and payment conditions. A fixed-looking percentage on a screen is not enough to determine the claim, payment priority, or likelihood of receipt.",
      "Priority in a corporate failure is also not a simple promise of recovery. Creditors and equity classes may occupy different positions under the issuer's capital structure and governing law. A bond can be secured or unsecured, senior or subordinated, and may have guarantors; common equity is typically residual. Actual bankruptcy outcomes depend on assets, liabilities, claims, legal process, and costs. FINRA's educational discussion of stocks and bonds supports the broad contrast, but a specific recovery estimate requires the relevant contract, financial data, and legal context.",
      "Use a claim-comparison table rather than a single “risk” score. Include ownership or creditor status, promised payments, discretion, maturity, voting rights, priority, default exposure, price sensitivity, and the source for each feature. Mark unavailable details as unknown. This makes the comparison analytical rather than promotional: it shows what the security entitles a holder to claim and what remains uncertain. It also avoids suggesting that an instrument is suitable merely because its label sounds stable or familiar.",
    ],
    "Build a two-column equity-versus-debt matrix covering ownership, payment terms, maturity, voting, priority, and unresolved risks.",
    stockBondSources,
  ),
  makePage(
    claimsId,
    3,
    "Distinguish common, preferred, and share classes",
    [
      "Recognize that equity classes can carry different rights.",
      "Compare dividend, voting, and priority features using documentation.",
      "Avoid inferring rights from a class label alone.",
    ],
    [
      "Common stock is an ownership security, but the rights associated with a particular share class still require verification. Companies can issue more than one class, and those classes may differ in voting power, dividend policy, conversion terms, or transfer restrictions. FINRA notes that some dual-class companies allocate different voting rights between publicly traded shares and shares held by founders or management. The class name, often an alphabetic suffix, is only an identifier; it does not by itself tell an analyst which rights attach to the security.",
      "Preferred stock is also equity, although its stated dividend and priority features can resemble aspects of debt. FINRA explains that preferred dividends are paid ahead of common dividends and that preferred holders generally rank below bondholders in a corporate failure. Those broad descriptions do not establish that every preferred issue has the same payment, redemption, voting, or conversion provisions. A preferred dividend can be subject to the issue's terms and issuer conditions. The prospectus or governing document is the proper source for a specific series.",
      "A company's share classes can also create a separation between economic ownership and voting control. One class may carry more votes per share, while another is more widely traded. This means a market capitalization calculation based on price multiplied by outstanding shares does not necessarily describe who controls shareholder decisions. For a governance question, identify shares outstanding by class, voting rights, and the date of the relevant capitalization table. Do not equate public float or trading volume with total voting power.",
      "When comparing classes, read the official description and document dates carefully. A class can be renamed, converted, split, or affected by a corporate action. A broker's position screen may show a symbol but not every legal term. If the task concerns a vote, payment, or conversion, use issuer or transfer-agent records that identify the exact class and record date. If the task concerns market price, use a price source that identifies the same class and timestamp. Similar ticker strings are not a safe substitute for matching the security.",
      "The analytical conclusion should be precise: “Class A carries the voting rights described in document X dated Y” is more useful than “Class A is the voting share” without evidence. If documentation is unavailable, state that rights are unverified. FINRA's stock page introduces common and preferred stock and dual-class concepts; it is investor education, not a substitute for the issuer's charter, prospectus, or current filings. The learner's job is to follow the claim to the authoritative instrument-specific source.",
    ],
    "Compare two fictional share classes and identify the document fields needed to determine voting power and dividend terms.",
    [references.stocks],
  ),
  makePage(
    claimsId,
    4,
    "Identify the contract details that change economic exposure",
    [
      "Locate principal, coupon, maturity, and issuer fields in debt descriptions.",
      "Explain how contract terms affect cash-flow timing and exposure.",
      "Separate stated payment terms from issuer credit risk.",
    ],
    [
      "For a bond, start with the issuer, principal or par amount, coupon rate, payment frequency, maturity date, and currency. FINRA describes a conventional example in which a $1,000 par bond with a 4.5 percent annual coupon pays $45 annually, often in two $22.50 installments. The calculation illustrates a stated term; it is not a forecast of the bond's market return. Verify the instrument's actual documentation because coupon conventions, frequency, amortization, and payment conditions can differ.",
      "A maturity date identifies when principal is scheduled to be repaid under the bond's terms, subject to issuer performance and any provisions that alter the schedule. Some bonds can be called before maturity, which can return principal earlier than expected and change reinvestment assumptions. Others have variable rates, inflation adjustments, sinking-fund provisions, or embedded options. A short vendor label may omit these features. Examine the official offering document and amendments before calculating expected cash flows or comparing instruments.",
      "The coupon is not the same as yield. Coupon describes a payment rate based on a stated principal amount; yield is a return measure that depends on price, timing, reinvestment assumptions, and possibly call or other features. Buying above or below par changes the relationship between purchase cost and contractual cash flows. A simple coupon divided by market price can be a current-yield calculation under a narrow definition, but it does not account for all cash flows or price change. Name the measure and assumptions.",
      "Bond prices can respond to interest-rate changes, credit conditions, liquidity, and instrument-specific features. FINRA summarizes the general tendency for existing bond prices to fall when market rates rise and to rise when rates fall, while emphasizing that bonds carry risks. The relationship is not a guarantee of a particular price change: maturity, coupon, credit spread, call features, and market conditions matter. Use a defined benchmark and current market data for an actual comparison rather than applying a memorized directional rule as a forecast.",
      "For equity, record the issuer, share class, voting rights, dividend terms if any, conversion or redemption features, and outstanding-share context relevant to the question. For debt, record the principal, coupon, maturity, seniority, collateral, covenants, and optionality. Not all of these fields apply to every instrument, and absence from a summary is not proof that a feature does not exist. Keep a field-level source log so that a later reviewer can distinguish a documented term from an analyst's inference.",
      "Instrument terms also have a hierarchy of evidence. A marketing summary can be useful for orientation, but it may omit exceptions or describe a feature in shorthand. An official filing or contract usually provides the fuller language, while a data vendor may normalize selected fields for comparison. Record the original wording whenever a legal or payment feature is important. If normalized fields disagree with the governing document, preserve both and investigate rather than silently treating the dataset as definitive.",
    ],
    "Using the stated hypothetical $1,000 par and 4.5% annual coupon, calculate annual and semiannual payments and list three terms that still require verification.",
    bondSources,
    {
      examples: [{
        title: "Coupon arithmetic versus total return",
        illustrative: true,
        steps: [
          "A hypothetical bond has $1,000 par value and a 4.5% annual coupon.",
          "Annual stated coupon is $1,000 × 0.045 = $45; two equal semiannual payments would be $22.50 each.",
          "The calculation does not include purchase price, default, reinvestment, taxes, fees, or early redemption.",
        ],
        conclusion: "Coupon arithmetic identifies a stated cash-flow feature, not the investor's realized return.",
      }],
    },
  ),
  makePage(
    claimsId,
    5,
    "Match security identity to the evidence source",
    [
      "Use identifiers and dates to prevent mismatched instrument analysis.",
      "Choose issuer, market, or broker records according to the claim.",
      "Document uncertainty when security identity or terms are incomplete.",
    ],
    [
      "Instrument analysis can fail before any calculation begins if records refer to different securities. Match the issuer, class or series, security identifier, currency, and effective date across documents. A company may issue multiple bond series with different coupons and maturities or several equity classes with distinct rights. A ticker can change or be reused, and an issuer's legal name can differ from its public brand. Use the identifier system and source date appropriate to the market rather than matching only on a partial name.",
      "The right source depends on the question. An issuer prospectus or official filing supports claims about rights and obligations; a market-data source supports a quoted or transacted price at a time; a broker confirmation supports a customer's reported execution; and an account or custody statement supports a recorded holding. A regulator's educational article can explain general concepts but cannot prove that a specific instrument has a particular covenant or that an individual customer's transaction occurred. Distinguish source authority from source convenience.",
      "Preserve dates because terms and observations are time-dependent. An amended prospectus can replace an earlier description, an issuer may redeem or convert a security, and a market quote can become stale. When reconstructing a historical decision, use documents effective at that time and preserve access or publication dates. If only a current summary is available, state that it may not represent the historical terms. Do not silently combine present-day terms with an earlier price or trade.",
      "A good evidence table has one row per claim and fields for instrument identifier, claim, source, source date, effective date, and limitation. For example, “coupon rate” should point to the governing bond terms; “price at 10:00” should identify the data source, market, timestamp, and size if available. If a field is missing, mark it unknown and explain which record might resolve it. This makes the analysis reproducible and helps prevent an unsupported assumption from becoming a downstream calculation.",
      "The final statement should separate facts, calculations, and uncertainties. A fact is documented in a source; a calculation is derived from stated inputs; an uncertainty is a fact not yet established. If the class cannot be matched, do not report a voting conclusion. If maturity is uncertain, do not present a complete cash-flow schedule. Explain what new evidence would change the result. This discipline applies across equities, debt, and other products, although each asset class requires its own legal and market-specific sources.",
    ],
    "Create a source map with five instrument claims, matching each to the most suitable document and one limitation.",
    stockBondSources,
  ),
];

const claimsQuestions: Omit<LessonQuestion, "id">[] = [
  {
    type: "multiple-choice",
    prompt: "Which description best distinguishes an instrument from its venue?",
    options: [
      "An instrument defines a claim or contract; a venue is a system where eligible interests may interact",
      "An instrument is always a price quote; a venue is always a broker",
      "An instrument is a customer interface; a venue is a settlement date",
      "Instrument and venue mean the same thing",
    ],
    answer: "An instrument defines a claim or contract; a venue is a system where eligible interests may interact",
    explanation: "The instrument's rights and the venue's trading function are different parts of market structure.",
  },
  {
    type: "multiple-choice",
    prompt: "What does common stock generally represent?",
    options: ["An ownership interest in a company", "A guaranteed loan repayment", "A fixed maturity obligation", "A venue's trading schedule"],
    answer: "An ownership interest in a company",
    explanation: "FINRA describes stocks as equity shares representing ownership; returns and dividends are not guaranteed.",
  },
  {
    type: "multiple-choice",
    prompt: "Which statement about a conventional bond is most accurate?",
    options: [
      "It is a debt claim with terms defined by its documentation",
      "It always grants voting rights in the issuer",
      "Its coupon guarantees the issuer can pay",
      "It has no maturity or payment conditions",
    ],
    answer: "It is a debt claim with terms defined by its documentation",
    explanation: "A bond documents an issuer-creditor obligation, but payment still depends on the terms and issuer performance.",
  },
  {
    type: "multiple-choice",
    prompt: "What is the best source for a specific bond's covenant?",
    options: ["The bond's governing documents", "A general investor glossary", "A later quote screen", "A broker's home page"],
    answer: "The bond's governing documents",
    explanation: "General education can explain concepts, but the instrument-specific legal terms come from its governing documents.",
  },
  {
    type: "multiple-choice",
    prompt: "Which feature can differ between two share classes of one issuer?",
    options: ["Voting rights", "The meaning of the issuer's name", "The date the market opens for all securities", "The definition of a security identifier"],
    answer: "Voting rights",
    explanation: "Companies can issue classes with different voting rights; exact rights require the relevant documents.",
  },
  {
    type: "multiple-choice",
    prompt: "How are common-stock dividends generally treated?",
    options: [
      "They may be declared and are not guaranteed",
      "They are always paid at a fixed coupon",
      "They must equal the bond's par value",
      "They are a settlement record",
    ],
    answer: "They may be declared and are not guaranteed",
    explanation: "Common dividends are not assured and can be reduced or omitted.",
  },
  {
    type: "multiple-choice",
    prompt: "What does a bond coupon rate describe?",
    options: [
      "A stated interest-payment rate based on the bond's par amount",
      "The bond's guaranteed market return",
      "The price available to every buyer",
      "The issuer's voting control",
    ],
    answer: "A stated interest-payment rate based on the bond's par amount",
    explanation: "Coupon terms describe stated interest; realized return also depends on price, timing, and other factors.",
  },
  {
    type: "multiple-choice",
    prompt: "Which record is most relevant to establishing a customer's actual fill?",
    options: ["Execution confirmation tied to that order", "A general venue schedule", "An issuer's incorporation document", "A glossary entry"],
    answer: "Execution confirmation tied to that order",
    explanation: "A customer-specific execution record supports a fill claim; public schedules do not establish an individual result.",
  },
  {
    type: "multiple-choice",
    prompt: "Why should an analyst verify the exact share class or bond series?",
    options: [
      "Different classes or series can have different rights and terms",
      "All securities from one issuer have identical cash flows",
      "The company name always uniquely identifies the contract",
      "A market price changes the contractual identity",
    ],
    answer: "Different classes or series can have different rights and terms",
    explanation: "Issuer identity alone is insufficient when securities have distinct contractual features.",
  },
  {
    type: "multiple-choice",
    prompt: "What is the sound response when a key instrument field is missing?",
    options: [
      "Mark it unknown and request a source that can establish it",
      "Assume the most common term applies",
      "Copy the value from another security by the same issuer",
      "Treat the missing field as proof the feature does not exist",
    ],
    answer: "Mark it unknown and request a source that can establish it",
    explanation: "An evidence gap is not proof of a particular term or its absence.",
  },
];

const debtId = "market-foundations-and-structure-chapter-4-lesson-2";
const debtPages: LessonPage[] = [
  makePage(
    debtId,
    1,
    "Map the main fields in a bond description",
    [
      "Identify issuer, par, coupon, frequency, and maturity fields.",
      "Distinguish contractual terms from current market observations.",
      "Record source dates and conditions before calculating cash flows.",
    ],
    [
      "A bond description should begin with the exact issuer and security identifier, then record par amount, coupon, payment frequency, maturity date, currency, and issue or series. These fields define a basic cash-flow profile, but they may not capture every feature. The governing document may also contain call rights, sinking-fund schedules, collateral, guarantors, covenants, rate resets, or conversion options. A market summary is a useful index, not necessarily a complete substitute for the official terms.",
      "Par value is a reference amount used in the bond's terms; it is not automatically the price a buyer pays in the secondary market. FINRA describes coupon as an annual interest rate tied to face or par value. The bond can trade above or below par as rates, issuer credit, liquidity, and other conditions change. Therefore, a learner must not calculate an investor's return by reading only the coupon. State whether each figure is contractual, quoted, transacted, or computed.",
      "Payment frequency determines how stated annual coupon is distributed over the year. If a hypothetical $1,000 par bond has a 4.5% annual coupon and pays semiannually, the simple stated annual amount is $45 and each equal half-year payment is $22.50, assuming the terms specify that schedule and the issuer pays as required. The multiplication is straightforward; the interpretation is not. Actual day-count conventions, accrual dates, payment conditions, taxes, and purchase timing may affect the amount an investor receives.",
      "Maturity identifies a scheduled principal repayment date, subject to the bond terms and issuer performance. Callable securities can be redeemed earlier if the issuer exercises a call under the specified conditions. A variable-rate bond may reset its coupon, and an amortizing security may repay principal over time rather than only at a final date. Read all applicable schedules before projecting cash flows. If a description omits call or amortization terms, mark the cash-flow model incomplete rather than assuming a plain bullet bond.",
      "For research, capture the value, unit, source, source date, and effective date of each field. Confirm that the record refers to the same series and denomination. Preserve source documents and note whether values are rounded. A “5” might represent five percent, five dollars, or a coded field depending on the dataset. Explicit units and field definitions protect later calculations from false precision and make another learner's verification possible.",
      "A second control is to check whether the summary describes the issue date, a later amendment, or a current outstanding balance. Securities may be reopened, partially redeemed, converted, or otherwise changed while retaining related identifiers. The analyst should confirm the applicable version and outstanding principal before calculating the position's total cash flow. A term sheet without a date or issue series may be insufficient to identify which payment schedule applies.",
    ],
    "Create a bond-term record for a hypothetical security with fields for identifier, par, coupon, frequency, maturity, and optional features.",
    bondSources,
    {
      tables: [{
        title: "Core bond-description fields",
        headers: ["Field", "What it describes", "Verification question"],
        rows: [
          ["Par", "Reference principal amount", "Is this amount per bond or for the full position?"],
          ["Coupon", "Stated interest feature", "What rate, basis, and reset conditions apply?"],
          ["Frequency", "Payment timing", "What dates and day-count conventions are specified?"],
          ["Maturity", "Scheduled principal repayment date", "Can calls or amortization change the schedule?"],
        ],
      }],
    },
  ),
  makePage(
    debtId,
    2,
    "Calculate stated coupon payments carefully",
    [
      "Calculate an annual coupon from par and rate.",
      "Convert annual payments to the stated frequency.",
      "Explain which cash flows the simple calculation omits.",
    ],
    [
      "For a simple fixed-rate illustration, annual coupon equals par multiplied by the annual coupon rate. A $1,000 par amount at 4.5% gives $45 per year because $1,000 × 0.045 = $45. If the bond pays twice a year in equal installments, divide that annual amount by two to obtain $22.50 per payment. This calculation follows FINRA's investor-education example. It assumes the actual terms use that par, rate, and semiannual schedule; never transfer it to a real bond without checking its documents.",
      "The formula is a cash-flow calculation, not an investment-return calculation. If an investor buys at $1,050, the investor pays more than par for the stated stream; if the investor buys at $950, the purchase price differs in the other direction. The eventual return also depends on when the bond is bought, what payments occur, whether principal is repaid, and whether the bond is sold or called. Coupon yield and total return are therefore not interchangeable, even when both are expressed as percentages.",
      "Payment dates and accrued interest matter in an actual transaction. A buyer may purchase between coupon dates, and settlement conventions can determine how accrued interest is handled. A simple classroom problem often omits those details to isolate the coupon arithmetic. Label the simplification explicitly. For a full cash-flow schedule, obtain the dated payment calendar and applicable conventions from the governing documentation or an authoritative data source, and specify whether the analysis is from issue date, settlement date, or another valuation date.",
      "Rate formats must be normalized before comparing instruments. A stated annual rate may be nominal, effective, fixed, floating, or linked to an index with a spread and reset schedule. A coupon with a percent sign is not enough to calculate all future payments if the underlying rate changes. Determine the benchmark, observation dates, floors, caps, and business-day rules where relevant. If the details are missing, calculate only the known period or present a range with explicit assumptions rather than inventing a fixed schedule.",
      "A useful audit check is to recompute the amount independently and preserve the units: dollars of par multiplied by a decimal rate equals dollars per year. Then divide by the number of equal payments only if the stated schedule supports that assumption. Keep input values visible, round only at the end, and record any exception. This practice catches errors such as treating 4.5% as 4.5, dividing a monthly schedule by two, or confusing the payment per bond with the payment for an entire holding.",
      "When a holding contains several bonds, calculate each security's payment separately before aggregating. A portfolio total is meaningful only if the quantities, payment dates, currencies, and rate features are aligned. Do not multiply a per-bond coupon by an account balance unless the number of bonds and denomination are known. State whether a displayed amount refers to one unit, a lot, or the full position so the reader can reproduce it.",
    ],
    "Calculate annual and semiannual payments for $2,000 par at a hypothetical 3.2% fixed annual coupon, then list three assumptions.",
    bondSources,
    {
      examples: [{
        title: "Semiannual coupon calculation",
        illustrative: true,
        steps: [
          "Par amount: $2,000; stated annual coupon rate: 3.2%; assumed two equal annual payments.",
          "Annual coupon: $2,000 × 0.032 = $64.",
          "Each semiannual installment: $64 ÷ 2 = $32, before any transaction-specific accrued-interest treatment.",
        ],
        conclusion: "The stated installment is $32 under the assumptions; this does not establish purchase return or payment certainty.",
      }],
    },
  ),
  makePage(
    debtId,
    3,
    "Distinguish coupon, price, yield, and return",
    [
      "Define coupon separately from market price and yield.",
      "Recognize how purchase price affects a cash-flow comparison.",
      "Avoid comparing return measures with different assumptions.",
    ],
    [
      "Coupon is a contractual rate feature tied to par under the bond's terms. Market price is an observation or transaction amount at a particular time and size. Yield is a measure that relates price to expected cash flows under a specified convention. Total return describes an investor's realized or modeled gain and loss over a holding period, including price changes and received payments, subject to assumptions. These measures answer different questions; using one label for all four makes a comparison misleading.",
      "Suppose a hypothetical bond has $1,000 par, a $40 annual coupon, and a market price of $960. The coupon remains $40 under the stated terms if paid, while the quoted purchase price is $960 at the specified time and conditions. A simple current-yield ratio would use $40 divided by $960, approximately 4.17%, but this does not include repayment at par, time to maturity, call risk, reinvestment, or costs. It must not be presented as a complete yield-to-maturity or realized-return calculation.",
      "A price above par can reduce the relationship between coupon income and purchase cost, while a price below par can increase that ratio. Yet a discount or premium does not by itself reveal whether the bond is attractive or appropriately priced. The price may reflect market rates, credit risk, liquidity, embedded options, tax features, or trade conditions. To explain a price difference, define a benchmark, compare compatible instruments, and analyze the relevant cash-flow and risk assumptions rather than interpreting the sign alone.",
      "Yield calculations require conventions. Yield to maturity typically assumes scheduled payments and repayment under specified timing, while a callable bond may instead be analyzed using a call-related measure. Floating-rate bonds require projected resets, and default risk can make promised cash flows differ from realized amounts. A vendor may supply a yield using its own conventions and inputs. Preserve the measure name, date, and methodology, and avoid mixing outputs from different calculators as if they were directly comparable.",
      "The correct reporting pattern states both the calculation and its limits: “The stated annual coupon is $40; divided by the $960 observed price, the simple current-yield ratio is about 4.17%, before costs and without modeling maturity or call features.” That statement distinguishes known terms, a market observation, and a derived ratio. A responsible analysis also identifies the missing dates, size, accrued interest, taxes, and option features that could change a broader return estimate.",
      "The price denominator must also match the question. A bid may be relevant to an immediate sale, an ask may be relevant to a possible purchase, and a midpoint may be a benchmark rather than an executable level. A last-trade price can be stale or based on a different quantity. Write down which observation is used and why. If the source does not identify quote side or time, the ratio remains illustrative and should not be compared as if it were a firm transaction price.",
    ],
    "For the hypothetical bond above, compute the simple current-yield ratio and explain why it is not a complete return measure.",
    bondSources,
  ),
  makePage(
    debtId,
    4,
    "Interpret maturity, call features, and credit conditions",
    [
      "Explain why maturity is not always the only relevant repayment date.",
      "Identify issuer credit and embedded-option uncertainties.",
      "Use qualified language when discussing debt repayment.",
    ],
    [
      "Maturity is the scheduled date at which principal is due under a bond's terms, but some securities can return principal earlier or on a different schedule. A callable bond gives the issuer a right to redeem under defined conditions. An amortizing security repays principal over multiple dates, and some instruments have extension or deferral features. These characteristics affect both the timing and amount of modeled cash flows. A maturity date copied from a summary is insufficient if an embedded option can change the investor's horizon.",
      "Call provisions can matter most when market rates decline or an issuer's financing conditions change, but the actual decision depends on contract terms and issuer incentives. If a bond is redeemed early, the investor may have to reinvest at different prevailing rates. A yield-to-maturity estimate that assumes payment to the final date may not describe a likely call outcome. Examine call dates, prices, notice periods, and restrictions in the governing documents, and clearly label which scenario a calculation assumes.",
      "Credit risk concerns whether the issuer can and will meet its obligations. The bond's coupon and maturity do not establish the issuer's future ability to pay. Credit analysis may consider financial statements, debt structure, cash generation, guarantees, collateral, covenants, and external conditions. Ratings can be one input but are opinions with limitations and may change. A course calculation should not imply a guarantee or investment recommendation; it should distinguish contractual promises from the possibility of delay, restructuring, or default.",
      "Seniority and collateral affect legal claims but do not assure full recovery. Secured debt may have a claim on specified collateral, subject to its legal scope and competing claims. Senior unsecured and subordinated debt can rank differently under the capital structure. Actual recovery depends on the issuer's assets, liabilities, legal proceedings, and other claims. FINRA's general bond guidance notes that bondholders generally have a higher claim priority than common stockholders, but exact rank and recovery must be established for the specific instrument and case.",
      "A strong report uses conditional phrasing: “The bond is scheduled to pay par at maturity, subject to its terms and issuer performance,” rather than “the bond returns principal.” If a call is possible, show both the scheduled-maturity and call scenario where relevant. If credit information is stale or incomplete, name the gap. This approach preserves accuracy while still allowing a learner to reason about how different contract structures affect timing, uncertainty, and market value.",
      "Scenario analysis is not a prediction. A maturity case and a call case are conditional views that show how cash flows differ under separate assumptions. Label the dates, payment amounts, and redemption price used in each path, and do not assign probabilities unless a defensible method and data support them. The comparison can identify sensitivity to early repayment without claiming to know the issuer's future decision or the investor's eventual realized outcome.",
    ],
    "List the evidence required to model a hypothetical callable bond under both maturity and early-redemption scenarios.",
    bondSources,
  ),
  makePage(
    debtId,
    5,
    "Build a reproducible bond cash-flow worksheet",
    [
      "Document cash-flow inputs, units, and dates.",
      "Separate contractual payments from market and credit assumptions.",
      "Make the worksheet independently verifiable.",
    ],
    [
      "A reproducible worksheet begins with an instrument identifier and source references, then records par, coupon formula, payment dates, maturity, call terms, currency, and valuation date. Each input should include a unit and a source. The worksheet should distinguish an official contractual term from a current quote, an analyst-selected scenario, or a calculated value. If a source is silent or ambiguous, mark the field unresolved rather than filling it with a typical market convention without disclosure.",
      "The calculation section should show each dated cash flow and the formula used to compute it. For a fixed coupon, preserve the principal multiplied by the stated rate and the frequency convention. For floating-rate or amortizing securities, show the reset or principal schedule used in each period. Include a separate row for assumptions such as default-free repayment, no call, or reinvestment at a specified rate. Those assumptions are not contractual facts and should be easy to change during a sensitivity analysis.",
      "Market price and transaction costs belong in a separate section from promised cash flows. Record the observed price, timestamp, market source, trade or quote designation, and size if available. Identify commissions, accrued interest, taxes, and other costs only when supported by data. A quoted price may not represent an executable price for the intended amount. If price provenance is weak, calculate only the contractual cash flow and do not claim a complete purchase return.",
      "Quality control can include independent recalculation, unit checks, date checks, and comparison against a second authoritative source. Confirm that the coupon is represented as a decimal for arithmetic, that payment frequency matches the documentation, and that maturity or call dates align with the correct series. Preserve a revision log when sources change. A second reviewer should be able to reproduce the output from the inputs without relying on undocumented spreadsheet formulas or hidden cell references.",
      "The summary should state the question, calculation, scenario, and limitations in a short paragraph. For example, a worksheet may establish the scheduled coupon amounts under a fixed-rate assumption but lack enough data to estimate market value or realized return. That is a valid result. The analyst should name the next document or market record needed and avoid converting a narrow calculation into a recommendation. Clarity about scope is part of the mathematical result, not a disclaimer added afterward.",
      "Archive the inputs used for each worksheet version so a later reviewer can distinguish a change in market data from a correction to the contract terms. A simple change log can record the field, old value, new value, source, and date. Do not overwrite an earlier observation when it is relevant to a historical analysis. Retaining provenance supports reproducibility and helps explain why a calculated cash-flow path changed after updated information became available.",
    ],
    "Design a worksheet template with input, source, cash-flow, market-observation, assumption, and limitation columns.",
    bondSources,
  ),
];

const debtQuestions: Omit<LessonQuestion, "id">[] = [
  {
    type: "multiple-choice",
    prompt: "What does par value represent in the basic bond example?",
    options: ["A reference principal amount in the bond terms", "The guaranteed secondary-market price", "The investor's complete annual return", "The number of voting shares"],
    answer: "A reference principal amount in the bond terms",
    explanation: "Par is a contractual reference amount and does not guarantee the bond's market price.",
  },
  {
    type: "multiple-choice",
    prompt: "A $1,000 par bond has a 4.5% annual coupon and pays semiannually. What is each equal stated payment?",
    options: ["$22.50", "$45.00", "$4.50", "$1,000"],
    answer: "$22.50",
    explanation: "$1,000 × 0.045 = $45 per year; $45 divided by two equal payments is $22.50.",
  },
  {
    type: "multiple-choice",
    prompt: "Which statement about coupon and total return is accurate?",
    options: [
      "Coupon describes a stated payment feature; total return also depends on price and other factors",
      "Coupon is always the bond's yield to maturity",
      "Coupon guarantees repayment and market value",
      "Coupon includes all transaction costs",
    ],
    answer: "Coupon describes a stated payment feature; total return also depends on price and other factors",
    explanation: "Coupon and total return are distinct measures with different inputs.",
  },
  {
    type: "multiple-choice",
    prompt: "Why is par not necessarily the price a secondary-market buyer pays?",
    options: [
      "Market prices can be above or below par as conditions change",
      "Par is always a quote from the broker",
      "Every bond trades at its coupon amount",
      "Maturity cancels market pricing",
    ],
    answer: "Market prices can be above or below par as conditions change",
    explanation: "Par is a reference amount; market prices reflect current conditions and transaction details.",
  },
  {
    type: "multiple-choice",
    prompt: "What can a call provision allow?",
    options: [
      "The issuer to redeem the bond early under stated conditions",
      "The investor to change the coupon at any time",
      "The venue to alter the issuer's contract",
      "The bondholder to vote as a common shareholder",
    ],
    answer: "The issuer to redeem the bond early under stated conditions",
    explanation: "Call rights and conditions are defined in the bond terms and can change cash-flow timing.",
  },
  {
    type: "multiple-choice",
    prompt: "Which is a sound treatment of a yield figure supplied by a vendor?",
    options: [
      "Record its definition, date, and methodology before comparing it",
      "Assume it means realized return",
      "Treat it as an issuer guarantee",
      "Compare it directly with any percentage from any bond",
    ],
    answer: "Record its definition, date, and methodology before comparing it",
    explanation: "Yield measures depend on definitions and assumptions, so methodology must be known.",
  },
  {
    type: "multiple-choice",
    prompt: "Which information is needed to evaluate a specific call scenario?",
    options: [
      "Call dates, redemption prices, and applicable conditions",
      "Only the issuer's brand name",
      "Only a current coupon rate",
      "A general market opening time",
    ],
    answer: "Call dates, redemption prices, and applicable conditions",
    explanation: "The bond's governing terms specify the timing and conditions of an issuer call.",
  },
  {
    type: "multiple-choice",
    prompt: "What does a bond rating establish?",
    options: [
      "An opinion that may inform analysis but does not guarantee payment",
      "That all coupon payments will be made",
      "That the bond can always be sold at par",
      "That a bond has no credit risk",
    ],
    answer: "An opinion that may inform analysis but does not guarantee payment",
    explanation: "Ratings are opinions and can change; they do not eliminate issuer or market risk.",
  },
  {
    type: "multiple-choice",
    prompt: "Which item belongs in a market-observation section rather than a contractual-terms section?",
    options: ["A timestamped quote", "The documented coupon rate", "The stated maturity date", "The bond's call language"],
    answer: "A timestamped quote",
    explanation: "A quote is a time-specific market observation; coupon, maturity, and call terms belong to the contract.",
  },
  {
    type: "multiple-choice",
    prompt: "What should an analyst do when the payment frequency is missing?",
    options: [
      "Mark it unresolved and consult the bond documents",
      "Assume semiannual payments always apply",
      "Divide the coupon by twelve",
      "Treat the missing detail as a zero coupon",
    ],
    answer: "Mark it unresolved and consult the bond documents",
    explanation: "Frequency is an instrument-specific term and should not be guessed.",
  },
];

const caseId = "market-foundations-and-structure-chapter-4-lesson-3";
const casePages: LessonPage[] = [
  makePage(
    caseId,
    1,
    "Introduce the fictional Harbor Transit bond case",
    [
      "Separate fictional inputs from source-backed general conventions.",
      "Identify bond terms that are supplied and terms still unknown.",
      "Avoid treating a coupon calculation as an investment recommendation.",
    ],
    [
      "Consider a wholly fictional issuer, Harbor Transit Authority, and a hypothetical bond with $1,000 par, a 4.5% annual coupon, and two equal payments each year. The case note lists a maturity date ten years after issue, but it does not provide an official identifier, offering document, call terms, credit data, market price, or settlement date. These are teaching assumptions only. They are not facts about an actual public authority or security and must not be used to make an investment decision.",
      "From the supplied inputs, annual stated coupon is $45 and each assumed semiannual payment is $22.50. This matches the basic arithmetic described in FINRA's general bond education: par multiplied by the annual coupon rate, divided into the stated payment periods. The arithmetic is supported only if the stated values and frequency match the instrument documentation. In this fictional case they are given assumptions; in a real analysis, retrieve the governing terms before reporting a payment amount as established.",
      "The case deliberately omits market price. Without a dated price observation, the learner cannot determine the cost of buying the bond, a current-yield ratio, or a yield-to-maturity estimate. It also omits call language, so the ten-year maturity assumption is not enough to conclude that the security cannot be redeemed earlier. The case further lacks issuer financial information and guarantees, which prevents a credit-quality conclusion. Missing fields are not invitations to assume the most common contract structure.",
      "Write an evidence inventory before calculating. Mark par, coupon, payment frequency, and maturity as stated hypothetical inputs; mark identifier, legal terms, call options, actual price, credit condition, and transaction costs as unknown. Then decide which record would resolve each unknown: an offering document, official issuer filing, market-data record, or transaction confirmation. Different records answer different questions. A single informational page is not a substitute for a full contract and transaction history.",
      "The case asks what can be concluded, not whether the bond should be purchased. A valid answer can report the annual and semiannual arithmetic under the assumptions and identify the missing information needed for a return or risk analysis. It cannot say the coupon is guaranteed, the bond is safe, or the current market price is fair. State the fictional status prominently so readers do not mistake the example for a real offering or a recommendation.",
      "A practical case file can label every input with its status: “given” for a stipulated teaching value, “calculated” for a result derived from those values, and “unverified” for information that needs a source. This convention is more informative than presenting a single polished table because it shows which rows depend on assumptions. If a reader challenges the coupon, the analyst can point to the case statement; if the reader asks about a call, the file can show that the term was not supplied.",
    ],
    "Create a fact/assumption/unknown table for Harbor Transit and list the source needed to resolve each unknown.",
    bondSources,
    {
      examples: [{
        title: "Separate case inputs from verified contract terms",
        illustrative: true,
        steps: [
          "The fictional case states $1,000 par, a 4.5% annual coupon, and semiannual payments.",
          "Calculate $45 annually and $22.50 per assumed payment.",
          "Keep identifier, call provisions, market price, and issuer credit as unknown.",
        ],
        conclusion: "The arithmetic is valid for the stated teaching assumptions but does not verify a real bond or its return.",
      }],
    },
  ),
  makePage(
    caseId,
    2,
    "Reconstruct the bond's scheduled cash flows",
    [
      "Calculate stated coupon payments from the case assumptions.",
      "Distinguish scheduled amounts from actual payment certainty.",
      "Record the cash-flow schedule's assumptions and limitations.",
    ],
    [
      "Using the case's hypothetical $1,000 par and 4.5% annual coupon, multiply $1,000 by 0.045 to derive $45 per year. Under the assumed two equal payment dates, divide $45 by two to obtain $22.50 per period. If the bond pays on dates D1 and D2 each year, the worksheet should list those dates and the amount separately. The case supplies no calendar dates, so use period labels rather than inventing exact payment dates.",
      "A ten-year schedule with semiannual payments would contain 20 coupon periods under the simplified assumption, plus repayment of $1,000 at the stated maturity if the issuer performs and no earlier call or restructuring changes the path. Total scheduled coupon arithmetic over 20 periods would equal $450, but that is not a present value or realized return. It ignores timing value, reinvestment, default, redemption features, purchase price, costs, and taxes. State each omission so the total is not misrepresented.",
      "Build a timeline with period number, assumed date, coupon amount, principal amount, and evidence status. For periods one through 19, the simplified case shows $22.50 coupon and no principal repayment. For period 20, it shows $22.50 coupon plus assumed $1,000 principal repayment. Label all dates and amounts as hypothetical until contract records are verified. A spreadsheet should not hide the assumption that the bond survives to maturity or that the coupon stays fixed throughout the term.",
      "If a bond is called or amortizes, the timeline changes. A callable issue might repay principal before period 20; an amortizing instrument might return part of principal during earlier periods. If a payment is deferred or default occurs, the actual record can diverge from the promised schedule. The student should therefore use “scheduled under assumptions” rather than “will pay.” The difference between contractual schedule and realized cash flow is central to credit and instrument analysis.",
      "A second reviewer should be able to reproduce the timeline from visible inputs. Show par, rate as a decimal, annual coupon formula, frequency, number of periods, and maturity assumption. Independently recompute the annual amount and one periodic amount. Keep scenario assumptions in distinct cells from documented terms. If an input changes, the model should reveal which cash flows change and why. This simple traceability check reduces arithmetic errors and prevents a plausible-looking schedule from being treated as verified.",
      "The schedule should also identify whether amounts are per bond or for the investor's whole holding. If the fictional position contained three identical bonds, multiplying each payment by three would produce a position-level amount, but the case does not state that quantity. Avoid silently scaling a unit schedule to an assumed portfolio. Label the unit and quantity separately so the calculation can be extended only when a reliable position record supplies the number of bonds held.",
    ],
    "Prepare the first three periods and final period of the hypothetical 20-period schedule, labeling all dates and cash flows as assumptions.",
    bondSources,
  ),
  makePage(
    caseId,
    3,
    "Add market price without confusing it with par",
    [
      "Distinguish a hypothetical market price from contractual par.",
      "Calculate a limited current-yield ratio with explicit inputs.",
      "Identify omitted factors before interpreting the result.",
    ],
    [
      "Extend the fictional case with a hypothetical quoted price of $960 per bond on a stated observation date. This is a new teaching assumption, not an actual quote. Par remains $1,000 and the annual stated coupon remains $45. A simple current-yield ratio would be $45 divided by $960, approximately 0.046875, or 4.69%. The calculation describes annual coupon divided by the assumed price; it does not model all contractual cash flows or the amount an investor will realize.",
      "The price is below par in this hypothetical example, but that fact alone does not explain why. Possible causes could include prevailing interest rates, issuer credit perceptions, liquidity, call terms, or the specific quote conditions. The case supplies no benchmark bonds, trade size, bid-ask context, timestamp precision, or transaction data. Therefore, the learner may describe the arithmetic relationship but cannot claim the issue is cheap, distressed, attractive, or mispriced.",
      "Current yield omits the difference between the $960 purchase assumption and the $1,000 par repayment assumption, as well as the timing of coupon payments and any early call. A yield-to-maturity measure would require dates, price conventions, payment schedule, and assumptions that the issuer pays as scheduled. A callable bond may require a separate call scenario. Total return would further depend on holding period, reinvestment, sale price, fees, and taxes. Name the metric exactly rather than using the general word “yield.”",
      "A quote also has provenance. Record whether $960 is bid, ask, midpoint, or a transaction; the market, time, size, and data source; and whether accrued interest is included. A displayed offer for one quantity does not prove that the entire desired amount is executable. A transaction print proves a reported trade under its conditions, not necessarily a price available later to another buyer. In this fictional exercise, the value is merely an input for demonstrating a ratio.",
      "A bounded statement would read: “Given the case's assumed $960 price and $45 annual coupon, the simple current-yield ratio is approximately 4.69%; the figure excludes maturity, call, reinvestment, costs, taxes, and credit outcomes.” That sentence makes the calculation auditable and limits its meaning. It does not characterize the bond as suitable or predict performance. If a real decision were being studied, additional official terms and market records would be required.",
      "Do not give the hypothetical quote more precision than the case supports. If a real source rounded a price to whole dollars or did not report size, the derived ratio should reflect that uncertainty. A calculator can display many decimal places, but extra digits do not create more accurate market evidence. Report a suitably rounded ratio and describe the underlying quote's limitations, especially when comparing values from different dates or data providers.",
    ],
    "Compute the $45/$960 ratio to two decimal places and write one sentence that explicitly limits what it measures.",
    bondSources,
  ),
  makePage(
    caseId,
    4,
    "Compare a bond claim with a fictional equity claim",
    [
      "Compare debt cash-flow terms with equity ownership features.",
      "Identify rights that require security-specific documentation.",
      "Avoid ranking instruments from coupon or dividend labels alone.",
    ],
    [
      "Add a second fictional security from the same hypothetical issuer: common shares with no promised dividend or maturity. The bond specifies a coupon and scheduled principal repayment, while the common shares represent an ownership claim with possible voting rights and potential distributions if declared. The comparison illustrates different contract structures, not a forecast. A stockholder's return depends on issuer and market outcomes; the bondholder's contractual schedule remains subject to credit performance and the bond's actual provisions.",
      "A numeric coupon does not make the bond risk-free, and the absence of a promised dividend does not make the stock's potential return zero. The bond can lose market value as interest rates or credit expectations change, and an issuer may fail to pay. Common stock can appreciate, decline, or pay a discretionary dividend. Preferred shares may combine selected debt-like features with equity status. To compare any actual securities, read the specific class or series documentation and define the question being asked.",
      "Priority can differ in an issuer failure. Bondholders may rank ahead of equity holders under the applicable capital structure, and preferred stock may rank ahead of common stock for specified distributions, but exact priority and recovery depend on the contract and legal process. A simplified hierarchy is not a guarantee that a bondholder recovers the full amount. The case includes no assets, liabilities, collateral documents, or bankruptcy analysis, so it cannot estimate recovery or claim that one fictional security is categorically safer.",
      "The appropriate comparison depends on purpose. If studying scheduled income, record coupon, payment frequency, and issuer credit. If studying ownership and governance, record voting rights, share class, and shareholder protections. If studying market valuation, identify the price date, benchmark, and expected cash flows. If studying liquidity, use relevant market data and order-size context. One instrument cannot be declared superior across all dimensions from a single coupon, share price, or payment label.",
      "Use a matrix with rows for legal claim, payment schedule, maturity, voting, priority, market-price exposure, issuer risk, and supporting source. The matrix should show known values, unknowns, and evidence quality rather than hide uncertainty in a composite score. For Harbor Transit, the coupon arithmetic is known only as a case assumption; the real-world rights and recovery are unknown. This structured comparison prepares learners to evaluate later material on order handling, price formation, and market data.",
      "The evidence matrix should not imply that every feature has equal importance for every question. Governance research may prioritize voting rights, while a cash-flow study may prioritize coupon dates and redemption terms. State the research purpose first, then select the fields needed to answer it. A security can be more suitable for one analytical question and less informative for another; the comparison should not collapse distinct objectives into a single universal ranking.",
    ],
    "Complete a debt/equity comparison matrix for the fictional issuer and mark unsupported rights or risk conclusions unknown.",
    stockBondSources,
  ),
  makePage(
    caseId,
    5,
    "Write a bounded instrument-analysis conclusion",
    [
      "Summarize documented assumptions and derived calculations.",
      "Name the evidence needed to evaluate price, credit, and rights.",
      "Avoid turning an educational case into personalized advice.",
    ],
    [
      "A defensible conclusion can state that the fictional case assumes $1,000 par, a 4.5% annual coupon, and two equal payments, producing $45 per year and $22.50 per assumed half-year. If the optional $960 quote assumption is used, $45 divided by $960 yields a simple current-yield ratio of approximately 4.69%. The conclusion should identify those values as hypothetical inputs and distinguish the arithmetic from verified instrument terms or actual market data.",
      "A reader should be able to trace every sentence back to the evidence inventory. The par and coupon are scenario inputs, not verified legal terms; the periodic amount is a calculation; and the quote is an assumed observation rather than an exchange record. Keeping those categories visible prevents an illustrative exercise from turning into an unsupported assertion. If a real document later confirms or changes an input, revise the model and note why the earlier conclusion changed.",
      "The analysis cannot establish whether a real bond has those terms, whether it can be called, whether its issuer will pay, or whether the $960 price was executable. It also cannot establish the common shares' voting rights, dividend policy, or relative recovery priority. Each unknown belongs to a different evidence request: official offering documents for contract terms, issuer disclosures for current information, market records for price and size, and transaction records for an individual fill.",
      "The information requests should be specific enough for a reviewer to act on: ask for the official series identifier and current governing documents, identify the observation date and price source, and define the question about issuer credit. If the concern is an individual's past trade, request the order confirmation and transaction details rather than relying on a public chart. A precise request reduces the chance of receiving a broad document that still does not resolve the key issue.",
      "The report should disclose the calculation method and all omitted variables. Coupon divided by price is a limited ratio, not a complete yield-to-maturity calculation or realized total return. The assumed schedule excludes accrued interest, default, call, reinvestment, fees, and taxes. A real instrument may use different conventions. State these limitations beside the calculation so a reader does not mistake a clean arithmetic result for a comprehensive valuation.",
      "Avoid words such as “safe,” “guaranteed,” or “best” unless they are precisely defined and supported by appropriate evidence. Even an issuer's contractual promise is subject to legal terms and performance risk. A public educational page supports general definitions, while an issuer's governing documents support a specific security's terms. Neither source by itself proves an individual investor's experience. Keep the claim within the scope of the record and identify the next evidence needed to extend it.",
      "The central lesson is to read the instrument before interpreting its market price. Identify the exact claim, verify its contract fields, calculate only from stated inputs, and then assess market observations with their timestamps and limitations. A careful conclusion can be useful while remaining incomplete. It should make clear what is established, what is calculated, what is assumed, and what remains unknown. This method applies to later chapters on orders, liquidity, and price discovery without implying that all products share the same rules.",
      "Before final submission, check arithmetic, units, security identity, and source dates independently. Confirm that the conclusion does not use a hypothetical value as a real observation or treat a planned payment as guaranteed. Invite another learner to reproduce the calculation and identify one missing assumption. If the reviewer cannot follow the evidence trail, add the source or narrow the claim. Reproducibility is part of sound analysis, not merely a formatting preference.",
    ],
    "Draft a 120–180 word conclusion that includes the coupon calculation, any price-ratio calculation, three unknowns, and source requests.",
    bondSources,
  ),
];

const caseQuestions: Omit<LessonQuestion, "id">[] = [
  {
    type: "multiple-choice",
    prompt: "What is the annual coupon in the fictional $1,000 par, 4.5% bond?",
    options: ["$45", "$22.50", "$450", "$1,000"],
    answer: "$45",
    explanation: "$1,000 multiplied by 0.045 equals $45 per year.",
  },
  {
    type: "multiple-choice",
    prompt: "Under the case's two-equal-payment assumption, what is each semiannual coupon?",
    options: ["$22.50", "$45.00", "$4.50", "$500"],
    answer: "$22.50",
    explanation: "The $45 annual coupon divided into two equal payments is $22.50 each.",
  },
  {
    type: "multiple-choice",
    prompt: "What does the assumed $960 price establish?",
    options: [
      "Only a fictional price input for the exercise",
      "An actual executable market price",
      "A verified principal repayment",
      "A guaranteed bond return",
    ],
    answer: "Only a fictional price input for the exercise",
    explanation: "The case explicitly treats $960 as a hypothetical assumption, not market evidence.",
  },
  {
    type: "multiple-choice",
    prompt: "What is the approximate simple current-yield ratio using $45 and $960?",
    options: ["4.69%", "2.25%", "45.00%", "0.47%"],
    answer: "4.69%",
    explanation: "$45 divided by $960 is about 0.046875, or 4.69%; it is not a complete return measure.",
  },
  {
    type: "multiple-choice",
    prompt: "Which term could alter the assumed ten-year cash-flow horizon?",
    options: ["A call provision", "A company logo", "A quote's color", "A general market glossary"],
    answer: "A call provision",
    explanation: "A call provision can allow early redemption under defined conditions.",
  },
  {
    type: "multiple-choice",
    prompt: "What can the hypothetical coupon calculation establish?",
    options: [
      "Cash amounts under the stated assumptions",
      "The issuer's creditworthiness",
      "The bond's actual market price",
      "Whether a customer order executed",
    ],
    answer: "Cash amounts under the stated assumptions",
    explanation: "The calculation is conditional on the supplied par, rate, and payment-frequency assumptions.",
  },
  {
    type: "multiple-choice",
    prompt: "What additional evidence is needed to verify the bond's specific terms?",
    options: ["The governing offering documents", "A generic price chart", "A customer login screen", "A venue holiday calendar"],
    answer: "The governing offering documents",
    explanation: "Instrument-specific legal terms should be verified from authoritative governing documents.",
  },
  {
    type: "multiple-choice",
    prompt: "Which statement best distinguishes the fictional bond and common shares?",
    options: [
      "The bond is a debt claim with stated terms; common shares are an ownership claim",
      "Both promise the same fixed payment",
      "Common shares always mature at par",
      "The bond necessarily grants common voting rights",
    ],
    answer: "The bond is a debt claim with stated terms; common shares are an ownership claim",
    explanation: "Debt and equity represent different claims and should be compared using their actual terms.",
  },
  {
    type: "multiple-choice",
    prompt: "Why should the case not label the bond “safe” based on its coupon?",
    options: [
      "Coupon terms do not establish issuer ability to pay or market value",
      "All bonds have identical risks",
      "Coupon is the same as a credit rating",
      "The coupon removes call features",
    ],
    answer: "Coupon terms do not establish issuer ability to pay or market value",
    explanation: "Payment terms and credit or market risks are distinct; a coupon is not a guarantee of performance.",
  },
  {
    type: "multiple-choice",
    prompt: "What is the best conclusion if the security identifier is unavailable?",
    options: [
      "Keep instrument-specific claims unresolved until identity is verified",
      "Assume the most common bond issue applies",
      "Copy terms from another series by the same issuer",
      "Treat the issuer name as proof of the exact series",
    ],
    answer: "Keep instrument-specific claims unresolved until identity is verified",
    explanation: "An issuer can have multiple securities with distinct terms; identity must be matched before analysis.",
  },
];

export const authoredMarketInstrumentLessons: AuthoredMarketLesson[] = [
  {
    courseId,
    lessonId: claimsId,
    language: "en",
    pages: claimsPages as AuthoredMarketLesson["pages"],
    questions: makeQuestions(claimsId, claimsQuestions),
  },
  {
    courseId,
    lessonId: debtId,
    language: "en",
    pages: debtPages as AuthoredMarketLesson["pages"],
    questions: makeQuestions(debtId, debtQuestions),
  },
  {
    courseId,
    lessonId: caseId,
    language: "en",
    pages: casePages as AuthoredMarketLesson["pages"],
    questions: makeQuestions(caseId, caseQuestions),
  },
];
