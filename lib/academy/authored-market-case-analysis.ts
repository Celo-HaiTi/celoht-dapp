import type { LessonPage, LessonQuestion } from "./lessons.ts";
import { marketFoundationsReferences as references } from "./authored-market-foundations.ts";

type AuthoredMarketLesson = {
  courseId: string;
  lessonId: string;
  language: "en";
  pages: [LessonPage, LessonPage, LessonPage, LessonPage, LessonPage];
  questions: LessonQuestion[];
};

type PageDraft = Pick<LessonPage, "title" | "learningObjectives" | "paragraphs" | "exercise"> & {
  examples?: LessonPage["examples"];
  tables?: LessonPage["tables"];
  definitions?: LessonPage["definitions"];
};

type QuestionDraft = Omit<LessonQuestion, "id">;

const courseId = "trading-market-foundations";
const scopeSources = [
  references.stocks,
  references.bonds,
  references.orderTypes,
  references.finraSettlementCycles,
];
const executionSources = [
  references.orderTypes,
  references.nyseHoursCalendars,
  references.finraExtendedHours,
  references.finraBestExecution,
];
const settlementSources = [
  references.finraSettlementCycles,
  references.bisFinancialMarketInfrastructures,
  references.fedwireSecurities,
];
const eventSources = [
  references.finraExtendedHours,
  references.finraVolatilityGuardrails,
  references.nyseTradingHalts,
  references.finraManipulativeDevices,
  references.finraBonaFideQuotations,
];
const capstoneSources = [
  references.stocks,
  references.bonds,
  references.orderTypes,
  references.finraSettlementCycles,
  references.nyseHoursCalendars,
  references.finraExtendedHours,
  references.finraBestExecution,
  references.bisFinancialMarketInfrastructures,
  references.fedwireSecurities,
  references.finraVolatilityGuardrails,
  references.nyseTradingHalts,
  references.finraManipulativeDevices,
  references.finraBonaFideQuotations,
  references.finraComplaintProgram,
];

const integrationNotes: Record<number, [string, string, string, string, string]> = {
  1: [
    "A case brief should state its intended audience and decision boundary. An educational review can explain how to reconcile records, identify questions, and cite official rules; it cannot determine a real customer's legal rights or guarantee an investment outcome. Use a fictional or anonymized case when teaching. If the scenario involves a real account, restrict access to authorized reviewers and remove personal information that is not needed to answer the question.",
    "Write the question so it can be answered with evidence. For example, ask whether the supplied confirmation and order history reconcile, rather than asking whether a market participant acted dishonestly. The narrower question points to records such as an order ticket, execution confirmation, or official venue notice. Broader concerns can be separated into additional questions after the basic chronology is established. This sequencing prevents a dramatic claim from shaping the collection and interpretation of evidence.",
    "A market case often combines records that use different clocks and definitions. An exchange may timestamp an event in local time, a broker may show receipt time, a vendor may publish a delayed update, and settlement data may use a trade date. Define those fields before combining the records. Keep each original value, timezone, source, and normalization step so a reviewer can reproduce the timeline instead of trusting an undocumented conversion.",
    "The scope statement should identify the instrument, jurisdiction, venue or market center if known, account instruction, relevant dates, and any assumed market calendar. These details constrain which rules and reference materials may apply. If the instrument or venue is not identified, state that the analysis remains provisional. A complete case does not require guessing; it requires showing what is known, what is assumed, and what cannot yet be assessed.",
    "Turn the question into a short evidence plan: list each proposition, the record that could test it, and the limit of that record. A confirmation may show a reported fill but not every market considered. A public quote may show displayed interest but not accessible size. A rule page states a standard but not whether a specific party complied. The plan should match each source to a claim and avoid using one document as proof of unrelated conclusions.",
  ],
  2: [
    "A trade-level timeline should keep order events distinct from market events. The customer's instruction, broker receipt, routing, venue acceptance, execution, cancellation, and customer notification may each have a separate time. Do not collapse them into one timestamp called 'trade time.' If the records provide only some stages, mark the missing ones. A precise but incomplete timeline is more reliable than an apparently seamless story built from guessed handoffs.",
    "Compare prices only after matching the instrument, side, quantity, order terms, and relevant time. An ask displayed before an order arrives is not automatically an accessible offer when that order is handled. A market order and a limit order also have different constraints and execution trade-offs. FINRA Rule 5310 identifies market character, transaction size and type, accessible quotations, markets checked, and order terms among its diligence factors. These details matter more than a simple comparison with the last price.",
    "A spread is the ask minus the bid for a particular quote. A midpoint is their arithmetic average, not necessarily a traded price. A customer may execute at a price inside, at, or outside a displayed spread depending on time, size, venue, and data. When calculating a cost, label whether it is an explicit commission, spread measure, price difference, or estimate. Do not combine quantities or currencies without stating the conversion and assumptions.",
    "Liquidity is not established by one quote or one recent print. Depth, size, frequency, venue coverage, volatility, and the likelihood of execution all help describe the conditions. A small displayed size cannot support an assumption that a larger order would fill at the same price. For an order with a partial fill, record both the executed amount and residual status. A review that ignores the remainder may overstate the result.",
    "If routing, internalization, or payment-for-order-flow arrangements are part of the case, treat them as possible review factors rather than a verdict. FINRA Rule 5310 explicitly includes these arrangements in its regular and rigorous execution-quality review factors, alongside price, execution probability, speed, size, costs, and customer expectations. A general disclosure does not show the route or cause of a particular fill. Ask for order-specific records before making that link.",
  ],
  3: [
    "Settlement follows execution but is not the same event. A trade can be reported on one date and complete its delivery and payment obligations on a later settlement date under the applicable cycle. For U.S. securities, FINRA's settlement-cycle guidance describes T+1 for most covered transactions, but product exceptions and special situations exist. Identify the security, trade date, business-day calendar, and governing source before calculating a date. Do not apply a generic weekday count without checking holidays and scope.",
    "A post-trade case should identify which participant has each obligation. The customer places an order through a broker; a trade may be cleared or processed through infrastructure providers; settlement involves delivery of securities and payment under the applicable arrangements. Different markets use different systems and rules. A diagram should distinguish the economic parties, the broker or clearing roles, and the settlement infrastructure instead of implying that a single institution performs every step.",
    "Delivery-versus-payment is a risk-control arrangement that links delivery of securities to payment according to the applicable system. It reduces certain principal risks but does not mean every operational, liquidity, legal, or counterparty risk disappears. CPMI-IOSCO's principles discuss financial-market-infrastructure risk management at a system level, while a central-bank service page describes only that service's scope. Cite a source for the specific claim and avoid turning an infrastructure description into a guarantee.",
    "Reconciliation compares records across parties and systems. For the case, match the execution quantity and price to the broker confirmation, then compare the resulting obligation with the relevant clearing or settlement record where available. Investigate differences such as a partial fill, correction, allocation, or status delay. Do not assume a mismatch means misconduct; it may reflect timing, a correction, a data scope difference, or an operational exception that needs documented explanation.",
    "A settlement calendar must use business days and the relevant market schedule. Weekends, holidays, early closes, and product-specific procedures can affect the dates or processing windows. Keep the trade date and settlement date as separate fields and show the convention used. If a date cannot be verified from an official source, report it as an estimate and identify what schedule or transaction detail is missing.",
  ],
  4: [
    "An interruption should be inserted into the timeline using an official status record where possible. Distinguish a single-security halt, a volatility pause, a market-wide circuit breaker, an auction, and a venue outage; these are not interchangeable labels. A chart gap alone cannot identify the cause or scope. Record the security, venue, start and end times, source wording, and status updates, then consult the applicable rule or plan before describing the event.",
    "A pre-interruption quote is not a promise about the reopening price. During a pause, displayed data may be stale and participants may receive new information. A reopening process may be different from continuous trading. Record the first available post-event observation and label whether it is an indicative quote, auction result, or reported execution. If the source does not identify the event type, say so and avoid treating the observation as a guaranteed fill.",
    "A suspicious-looking quote or cancellation can raise a conduct question, but a public snapshot rarely establishes participant identity, intent, or the complete pattern. FINRA Rules 2020 and 5210 address manipulative or deceptive devices and bona fide transactions and quotations for members within their scope. Compare the exact rule language with a complete record; do not infer a violation from a single price movement, a thin book, or a social-media post.",
    "Separate customer execution questions from broader market-conduct concerns. An order confirmation and status history may help explain an individual fill or cancellation. A market-wide concern may need complete order-level and venue data that the customer does not possess. A report can note that the records appear inconsistent and identify the missing information. It should not speculate about an unknown participant or claim that two events were connected without evidence.",
    "If a customer believes an order was mishandled, begin with a specific, factual request to the firm and preserve the response. FINRA's complaint guidance describes a route for complaints involving member firms and employees, while noting that matters outside its jurisdiction may be referred elsewhere. A complaint is not a guarantee of recovery or a formal finding. Use official channels, protect account data, and keep an explicit record of uncertainties.",
  ],
  5: [
    "The fictional Lakeview Instruments case supplies a Monday regular-session quote of $19.90 bid and $19.96 ask, then a 100-share buy limit at $20.00. The confirmation reports 60 shares at $19.97 and a canceled 40-share remainder. An official fictional status notice reports a news-related halt at 10:10 and a reopening event at 11:00 with a $20.30 execution. These values are invented for learning and do not describe an actual company or market event.",
    "The spread calculation is $19.96 minus $19.90, or $0.06. The fill notional is 60 multiplied by $19.97, or $1,198.20 before any separate costs. The execution is $0.01 above the earlier ask, but the case does not specify the quote's exact time relative to order receipt, accessible size, or venue coverage. Therefore, the arithmetic cannot establish whether the price was the best available under the prevailing conditions.",
    "Only the 60 executed shares create the described trade obligation in this case; the canceled 40 shares are not a completed purchase. If the security and transaction fall under the ordinary U.S. T+1 convention and Tuesday is a business day with no exception, the expected settlement date would be Tuesday. The conclusion must retain those conditions and cite current official settlement guidance. A trade-date estimate should not be stated as a universal guarantee.",
    "The news-related pause and the later execution are separate events in the case. The fictional official notice establishes the stated interruption and reopening sequence; it does not prove that the earlier order caused the halt, that the halt was market-wide, or that a rule was violated. The public quote pattern supplied elsewhere in the exercise also omits order owners, complete sequence, and recurrence. Keep all three questions separate: customer order handling, market status, and possible conduct.",
    "A defensible capstone memo should state assumptions, show calculations, reconcile executed and canceled quantities, identify the tentative settlement date, and label each status event. It should then list the missing records and recommend only safe next steps, such as asking the firm for an order-history explanation and retaining the answer. It must not promise a result, infer intent, or confuse an educational scenario with a real complaint. Clear limits are part of the analytical result.",
  ],
};

const analysisNotes: Record<number, [string, string, string, string, string]> = {
  1: [
    "A scope statement should also distinguish a primary issuance from secondary trading. The issuer may receive funds in an offering, while a later purchaser generally pays the selling holder through the transaction and settlement arrangements. That distinction affects which party and record are relevant. Do not describe a secondary-market purchase as new capital to the issuer unless the facts establish an issuance. If the instrument is a bond, its payment terms and priority also differ from an equity share.",
    "A source hierarchy is not a simple ranking in which one document answers every question. The rulebook is authoritative for rule language; the accepted order record is more direct for customer instructions; a venue notice is more direct for its own status; and a statement is relevant to the account entries it reports. A firm explanation may add context but should be matched against the underlying record where possible. Label both the source's authority and its coverage.",
    "A numerical result should be reproducible without relying on an analyst's memory. Record the formula, units, rounding, date, and input source. If an input is a quote, preserve its bid, ask, size, conditions, and time. If an input is a reported execution, preserve its quantity and price. Distinguish gross values from costs and net totals. This allows another reviewer to check the arithmetic and decide whether the selected measure answers the case question.",
    "A privacy review is part of case scope. Use fictional names and account references in teaching materials, and do not attach real statements or customer communications to a public report. When handling a legitimate account concern, store original documents securely and submit only relevant copies through official channels. Remove unnecessary personal information from working copies while keeping originals unchanged. Never share passwords, authentication codes, or wallet credentials as evidence of a securities transaction. Record who is authorized to review each copy and use the smallest necessary set of account details. An anonymized exhibit should still retain the order terms and status fields needed to reproduce the analysis.",
    "An unresolved item should have a named owner or next source, not an invented answer. If the trading date is unknown, request the broker confirmation. If venue scope is missing, verify the feed definition. If the rule version or jurisdiction is uncertain, consult the official authority. A case may stop at this point and still be analytically complete: it has shown why a final conclusion would exceed the available record and how further verification could proceed safely. Record whether each gap affects scope, timing, quantity, or rule application so later reviewers can prioritize the right follow-up.",
  ],
  2: [
    "Execution benchmarks should reflect the order's actual arrival and terms. The national best bid and offer or another displayed reference may be relevant, but the analyst must know its timestamp, source, and accessible size. A later update cannot automatically be used as if it were the market when the order arrived. If synchronized data are unavailable, call the comparison approximate and do not characterize it as a definitive best-execution review.",
    "Order instructions define what counts as an acceptable outcome. A buy limit caps the price but does not require the market to fill the order; a market order gives up price certainty to seek execution. Stop conditions, time-in-force, and customer routing direction can add further constraints. Use the accepted instruction, not a paraphrase or later recollection. If the order was amended, represent each version with its effective time.",
    "Liquidity analysis should not rely on volume alone. A high total volume can coexist with a wide spread or shallow depth at a particular time, while a low-volume period can still contain an accessible quote for a small order. Report the sampling window and the unit measured. Combine spread, displayed size, trade frequency, order size, and execution outcomes where available, and state which venues are absent from the source.",
    "A displayed quote is not necessarily executable for a particular customer. The quote may be stale, inaccessible, too small, or subject to a venue or broker restriction. Rule 5310 identifies accessibility among the diligence factors for a member. A case should therefore ask not just whether a price appeared, but whether it was reasonably available for the instrument, side, quantity, and order conditions at the relevant time.",
    "When comparing a customer fill with a benchmark, handle partial quantities explicitly. A 60-share fill at one price and a canceled 40-share remainder are not equivalent to a full 100-share fill at the same price. Show filled and unfilled amounts, any fees, and the time interval. If the remaining order was active during a later market event, request its status history before connecting the event to the outcome.",
  ],
  3: [
    "Business-day counting should use the calendar for the relevant market and transaction. A weekend or holiday can change the expected date, and different products may have different settlement arrangements. A session crossing midnight can also make a visible calendar date differ from the assigned trade date. Retain the broker's official trade-date field and state the convention used. If a holiday calendar was not checked, mark the date as conditional rather than claiming certainty.",
    "A transaction's financial and operational records may not update at the same instant. Broker screens can show pending or unsettled states while other records reflect execution. Record each source's status wording and time. A status delay is not by itself a failed settlement, and an executed trade can remain subject to later processing. Use the system's official definitions instead of translating unfamiliar labels into a more dramatic term.",
    "A DVP arrangement addresses a particular settlement risk by linking delivery and payment; it is not an all-purpose insurance policy. Infrastructure controls and participant procedures may address credit, liquidity, operational, and legal risks in different ways. Do not infer the health of an entire market from a single service description. Name the system and participant scope, and cite the official infrastructure reference only for functions it actually documents.",
    "A reconciliation process should retain the source value, the normalized value, and the difference. For instance, compare the confirmation's executed notional with the statement's transaction entry and list each fee separately. If the values differ, investigate dates, rounding, corrections, allocations, currency, and status before assigning a cause. Do not force the ledger to balance with an unexplained adjustment; an open variance is a useful finding. Include a reference ID and the date of each statement to make the comparison reproducible.",
    "Escalation depends on the type of unresolved item. Ask the broker about the customer's order or account record; ask the relevant post-trade provider about a system status through an authorized participant; and consult the official authority for general settlement rules. Customers may not have direct access to infrastructure records. Avoid sending funds or credentials in response to an unverified settlement notice, and independently verify any urgent instruction with a known official contact. Keep a dated note of the reply and any promised next action without assuming that a status estimate confirms completion.",
  ],
  4: [
    "An event record should distinguish the notice's publication time from the actual effective time if both are available. A vendor may receive or display the notice later. Preserve the source wording and note whether the time is local or normalized. This helps establish the order of an issuer announcement, exchange status, customer message, and reopening event without assuming that all systems share a clock. Keep separate fields for the event timestamp and retrieval timestamp, and document any conversion from local time to UTC.",
    "Market-wide and security-level controls have different triggers and coverage. FINRA's guide explains specified U.S. market-wide levels tied to an index decline; exchange halt data can identify status for an individual security. Do not infer a broad pause from one ticker's gap or infer a security-specific halt from an index move. Verify the official status and rule applicable to the instrument and date. A precise case should also note whether its data cover one venue, a consolidated feed, or a wider set of markets.",
    "An interruption changes what can be observed, but it does not fill the missing interval with a known price path. If calculating returns across a pause, name the before and after observations and explain the gap. A linear interpolation is a model output, not a trade record. Do not use it as evidence that an order could have executed at an intermediate price. If a visualization connects observations across the gap, label the line as a display choice rather than observed market activity.",
    "A customer order can have its own status during a halt: it might remain open, be canceled, or require another action under the relevant rules and broker procedures. The public halt notice usually does not establish that order status. A real case requires the accepted order, status history, and firm explanation. Avoid telling a customer that a pre-halt order will resume or fill unless the actual record and applicable terms support it. Record the order's own status-change time independently from the venue's halt and resumption times.",
    "A conduct report should use neutral words and cite the observable sequence. For example, identify the displayed orders, their later cancellations, the event time, and the missing order identities or contra-side executions. Then say that the supplied record is insufficient to determine whether a rule-defined pattern occurred. This keeps the concern reviewable while avoiding a public accusation against an unknown person. Provide the official source, symbol, date, and scope so the recipient can locate the same event without exposing unrelated customer details.",
  ],
  5: [
    "The capstone's quote size and exact order receipt time are deliberately absent. A displayed offer for an unknown quantity cannot establish that the full 100-share limit order could have filled at $19.96. If a reviewer wants to assess execution quality, synchronized data and route information are essential. Do not remove these missing fields from the final memo simply because the calculations themselves are straightforward.",
    "The confirmation supports 60 shares at $19.97 and a canceled balance of 40 under the case facts. The total requested amount should not be used to calculate the executed notional. If the trade record later shows several partial fills, calculate each quantity-price product or use the correctly weighted average and show the method. Keep commissions and other charges outside the gross notional until supported by a separate record. Preserve the cancellation status and any user or system action that produced it as a different event from the execution.",
    "A T+1 date depends on a valid trade date and the assumptions specified in the case. Tuesday is only the expected date if it is an eligible business day and no product-specific exception changes the schedule. The date does not prove that the account statement posted funds, that shares were delivered, or that the customer could withdraw proceeds. Those are separate account and settlement questions.",
    "The fictional halt and reopening do not establish an effect on the earlier order. To make that link, the case would need an order status that shows the remainder remained active at the relevant time, plus applicable venue handling rules. The record also lacks enough order-level data to evaluate a manipulative pattern. State these as separate evidence gaps rather than combining them into a single speculative narrative.",
    "A final memo should be understandable to a reader who has not seen the exercise. Define the fictional scope, identify the records, show arithmetic, and label assumptions. Put the unresolved questions in a separate section with the records that could address them. Do not describe the content as a real market event or give a real customer personalized advice. These safeguards make the case reusable without turning its invented values into apparent news.",
  ],
};

function makeLesson(
  lessonNumber: number,
  lessonSources: typeof scopeSources,
  pageDrafts: [PageDraft, PageDraft, PageDraft, PageDraft, PageDraft],
  questionDrafts: QuestionDraft[],
): AuthoredMarketLesson {
  const lessonId = `market-foundations-and-structure-chapter-12-lesson-${lessonNumber}`;
  const pages = pageDrafts.map((draft, index) => ({
    ...draft,
    paragraphs: [
      ...draft.paragraphs,
      integrationNotes[lessonNumber][index],
      analysisNotes[lessonNumber][index],
    ],
    id: `${lessonId}-authored-page-${index + 1}-en`,
    editorialStatus: "research_completed" as const,
    references: lessonSources,
  })) as AuthoredMarketLesson["pages"];
  const questions = questionDrafts.map((question, index) => ({
    ...question,
    id: `${lessonId}-authored-en-q${index + 1}`,
  }));
  return { courseId, lessonId, language: "en", pages, questions };
}

const page = (
  title: string,
  paragraphs: string[],
  exercise: string,
  extras: Pick<PageDraft, "examples" | "tables" | "definitions"> = {},
): PageDraft => ({
  title,
  learningObjectives: [
    "Integrate market, order, session, settlement, and evidence concepts in a bounded case.",
    "Distinguish verified facts, calculations, assumptions, and unresolved questions.",
  ],
  paragraphs,
  exercise,
  ...extras,
});

const choice = (
  prompt: string,
  answer: string,
  firstDistractor: string,
  secondDistractor: string,
  thirdDistractor: string,
  explanation: string,
): QuestionDraft => ({
  type: "multiple-choice",
  prompt,
  options: [answer, firstDistractor, secondDistractor, thirdDistractor],
  answer,
  explanation,
});

const caseScopeLesson = makeLesson(1, scopeSources, [
  page("Define the case question and decision boundary", [
    "An integrated market case brings together facts that usually appear in separate records: the security and its issuer, the venue, the order instruction, a quote or execution, the participant roles, and the post-trade obligation. The purpose is not to collect every available market fact. It is to answer one bounded question with evidence that fits the question. A precise case may ask how a specified order progressed from acceptance through execution and what evidence is still needed to evaluate it.",
    "Start by defining the instrument, jurisdiction, date range, venue or market center if known, account instruction, and intended audience. These attributes determine which schedules, rules, and settlement conventions may be relevant. FINRA investor materials and rules describe U.S. contexts and do not automatically apply to every jurisdiction or asset. If a venue or product feature is unknown, record it as unknown rather than substituting a familiar assumption.",
    "A case can include several separate questions: what the customer ordered, what the venue displayed, what executed, which party handled each stage, when settlement is expected, and whether an interruption affected the sequence. Each question needs its own evidence. A confirmation can support reported execution details but may not show every market the firm considered; a public quote can show displayed interest but not whether the customer order could access it.",
    "Set a decision boundary so the analysis does not become an unsupported recommendation or legal conclusion. An educational review can calculate a spread, trace a fictional order, compare event times, and identify missing records. It cannot determine a real person's intent or promise an investment result. Keep the case fictional or appropriately anonymized and state that a real customer should use official firm and regulator processes for account-specific concerns.",
  ], "Write one answerable case question and list the instrument, jurisdiction, date range, venue, and account details that must be known.", {
    definitions: [
      { term: "Case scope", explanation: "The instrument, jurisdiction, participants, records, time period, and question included in an analysis." },
      { term: "Decision boundary", explanation: "A statement of what the analysis can establish and what it cannot decide or recommend." },
    ],
    examples: [{
      title: "Bounded case question",
      illustrative: true,
      steps: [
        "Broad claim: a broker always gives customers poor prices.",
        "Bounded question: how did this identified fictional limit order move from acceptance to partial execution?",
        "Evidence plan: order ticket, status history, confirmation, synchronized market data, and applicable rule text.",
      ],
      conclusion: "A specific question turns a broad allegation into a reviewable evidence task.",
    }],
  }),
  page("Rank sources by what they can establish", [
    "A source is useful when it is authoritative for the claim being tested. An official rule page can establish the text of a rule; it does not establish that a specific trade complied. A venue calendar can establish its published schedule; it does not establish a broker's customer-access policy. A broker confirmation can establish the transaction details it reports; it may not disclose every routing comparison. Cite each source for the proposition it actually supports.",
    "Primary records include original order instructions, accepted-order confirmations, status messages, execution reports, statements, official notices, and published rules. Secondary sources can explain a concept or provide context, but their scope and update date should be recorded. A chart or social-media post may be useful as an observation to verify, but it should not replace a primary record when a rule, issuer event, or transaction is in question.",
    "Keep provenance with every record: publisher or system, retrieval date, event time, timezone, security identifier, venue if available, and any version or condition code. For a web page, record the official URL and access date. For a customer statement, keep the original file securely and make working copies for analysis. Without provenance, another reviewer cannot tell whether two records refer to the same instrument, date, or market phase.",
    "Sources can conflict because they cover different venues, use different clocks, or report different stages of the transaction. Preserve each version, describe the difference, and determine whether an official correction or later status notice resolves it. Do not silently choose the source that best supports a preferred theory. If the conflict remains, identify it as an unresolved evidence issue and state how it limits the case conclusion.",
  ], "For four fictional records, identify which is primary for the order, market schedule, rule text, and settlement convention.", {
    tables: [{
      title: "Source-purpose map",
      headers: ["Claim", "Best starting source", "Limit to remember"],
      rows: [
        ["What order was accepted?", "Broker order record", "May not show venue-wide interest"],
        ["When did the venue schedule apply?", "Official market calendar", "Does not state broker access"],
        ["What standard applies?", "Current official rule", "Does not decide the facts"],
      ],
    }],
  }),
  page("Separate facts, calculations, assumptions, and conclusions", [
    "Facts are statements directly supported by an identified record. A confirmation may report that 60 shares executed at a stated price; an official notice may report a halt at a stated time. A calculation applies a defined formula to inputs, such as subtracting a bid from an ask. An assumption fills a gap for a hypothetical exercise, and a conclusion interprets the combined evidence. Label these categories so a reader can see where a claim came from.",
    "Calculations should include the values, units, timing, and method. A spread uses ask minus bid for a particular quote. Notional value uses executed quantity times execution price. A return calculation needs defined start and end observations and may need to account for distributions, fees, or currency. If a price is an estimate or a quote is not synchronized to the order, say so. Arithmetic can be exact even when the underlying comparison is incomplete.",
    "Assumptions are acceptable in a fictional exercise when they are explicit and held constant. For example, a case may stipulate that the instrument is a U.S. listed common share and that no market holiday occurs between trade and expected settlement. Those assumptions permit a conditional calculation; they do not prove the same conditions in a real event. Mark assumed values in tables and keep them separate from sourced facts.",
    "Conclusions should not outrun the evidence. A price difference is a measured difference between selected observations; it does not prove why the price changed. A partial fill is an execution outcome; it does not by itself establish that the firm failed to seek best execution. A halted symbol does not prove a market-wide suspension. State what is supported, what is plausible but unverified, and what additional record would be needed to decide the remaining issue.",
  ], "Tag each statement in a short fictional timeline as fact, calculation, assumption, or conclusion, then rewrite any overclaim.", {
    definitions: [
      { term: "Fact", explanation: "A statement supported directly by an identified source or record." },
      { term: "Assumption", explanation: "A condition introduced for analysis that is not independently established by the available evidence." },
    ],
  }),
  page("Build an evidence and uncertainty register", [
    "An evidence register connects each case claim to a source, limitation, and follow-up. Useful columns include claim, record identifier, source, timestamp and timezone, relevant field, confidence, missing information, and next verification step. This makes it possible to review the case without rereading every file. It also reveals when a conclusion relies on a single incomplete source or when a required field is absent.",
    "Uncertainty should be specific. Instead of writing “data are unclear,” state that the quote feed does not identify venue, the order history lacks receipt time, the settlement record has not been supplied, or the halt reason is missing. Each limitation affects a different part of the analysis. A focused description helps the next reviewer request the exact information that could resolve the uncertainty.",
    "Confidence is not a substitute for evidence. A reviewer may rate a source as official or contemporaneous but still note that it covers only one market center. Another record may be a customer screenshot that is authentic but lacks a timezone. Explain both strengths and limits. Do not make a numerical confidence score appear more objective than the evidence actually permits.",
    "Keep original materials intact and make annotations on copies. Preserve retrieval dates, any corrections, and the calculation sheet used to derive values. If an updated official notice changes an event classification, append the update and explain how the analysis changed. This process creates a transparent history instead of replacing earlier records and concealing why a conclusion shifted.",
  ], "Create a four-row register for a fictional order, quote, halt notice, and settlement record, including one limitation for each.", {
    tables: [{
      title: "Minimum evidence register",
      headers: ["Claim", "Source", "Limitation", "Next check"],
      rows: [
        ["Order was accepted", "Order ticket", "Receipt time missing", "Request status history"],
        ["Quote was displayed", "Market-data record", "Venue scope unknown", "Verify feed definition"],
        ["Settlement date applies", "Official cycle guidance", "Holiday calendar not checked", "Check the relevant calendar"],
      ],
    }],
  }),
  page("Plan the sequence of an integrated review", [
    "A reliable workflow proceeds from scope to records, then chronology, calculation, rule comparison, and conclusion. First state the question and jurisdiction. Next gather the relevant primary records and official references. Build a timeline that distinguishes order, market, and post-trade events. Calculate only from defined inputs. Compare those observations with the applicable rule or process, and identify unresolved issues before writing a conclusion.",
    "This sequence reduces confirmation bias. If an analyst begins with a claim of misconduct, they may choose records that support it and overlook mismatched timestamps or a routine order status. A neutral question keeps alternative explanations visible. It does not prevent escalation when evidence raises a concern; it makes any escalation more precise and easier to evaluate.",
    "Use checkpoints between stages. Before calculating, verify instrument, units, and timestamps. Before applying a rule, confirm the rule version and scope. Before stating a settlement date, verify the trade date and relevant business-day calendar. Before making a causal statement, identify the evidence that supports causation rather than mere sequence. A failed checkpoint should narrow the conclusion, not be hidden.",
    "End the review with two outputs: a concise finding and an evidence gap list. The finding states what the records establish and their limits. The gap list identifies the additional source or record needed for further work. If the matter concerns a real customer account, direct them to the official firm process and preserve privacy. An educational capstone should not present its sample conclusion as legal or investment advice.",
  ], "Arrange six analysis steps in order and add one validation checkpoint before each conclusion.", {
    examples: [{
      title: "Review sequence",
      illustrative: true,
      steps: [
        "Define question and scope.",
        "Collect primary records and official rules.",
        "Normalize time and build a chronology.",
        "Calculate outcomes and compare relevant standards.",
        "List gaps and state a bounded conclusion.",
      ],
      conclusion: "Sequencing checks before interpretation helps limit unsupported conclusions.",
    }],
  }),
], [
  choice("What is the best first step in an integrated case?", "Define the question and scope", "Declare a violation", "Calculate an annual return", "Select a broker", "A bounded question determines which records and rules are relevant."),
  choice("What can an official rule page establish?", "The rule text at the cited source", "That a particular trade complied", "The customer's exact route", "The future market price", "Rule text sets a standard but does not prove the facts."),
  choice("What does a broker confirmation usually support most directly?", "Reported execution details", "Every market the firm checked", "The venue's full calendar", "The cause of a price movement", "A confirmation is useful for recorded transaction details, not every market question."),
  choice("How should a missing venue field be treated?", "Record it as unknown and state its effect", "Guess the most likely venue", "Ignore all other records", "Use the issuer's headquarters", "Explicit uncertainty is more reliable than an invented detail."),
  choice("What should a calculation include?", "Inputs, units, timing, and method", "Only the final number", "An unsupported explanation", "A predicted price", "Showing inputs and method makes arithmetic auditable."),
  choice("What is an assumption in a case?", "An analysis condition not independently established by evidence", "An official rule", "A confirmed execution", "A regulator's decision", "Assumptions can be used if they are clearly labeled."),
  choice("Why preserve conflicting sources?", "They may cover different clocks, venues, or transaction stages", "One source is always malicious", "It guarantees a finding", "It removes the need to verify", "A conflict can reveal different scope or timing and should be investigated."),
  choice("What is a useful uncertainty entry?", "The quote record lacks venue and accessible-size fields", "The data are confusing", "The broker is dishonest", "The stock is manipulated", "Specific gaps tell reviewers what evidence is needed."),
  choice("When should a rule be applied?", "After confirming its scope and relevant version", "Before identifying the product", "Only after a public accusation", "Whenever a price moves", "Rule scope and date matter to a valid comparison."),
  choice("What does a bounded conclusion do?", "States what records establish and what remains unknown", "Promises a complaint result", "Explains a stranger's intent", "Forecasts a price", "A bounded conclusion matches the strength of the available evidence."),
]);

const tradeFlowLesson = makeLesson(2, executionSources, [
  page("Trace participants and order responsibilities", [
    "A market transaction can involve an investor, an introducing or executing broker, a venue, a clearing participant, and settlement infrastructure. These roles are not interchangeable. The issuer created or is responsible for the security's contractual features; a secondary-market seller transfers an existing position; a broker receives or routes an instruction; and a venue may display or match trading interest. Identify each party's role from the case record rather than assuming a trading app itself is the exchange.",
    "The order record should show what the customer instructed and what the broker accepted. Capture security, side, quantity, order type, price limit if any, time-in-force, routing direction if supplied, and order receipt time. Subsequent status messages can show partial fills, changes, rejections, or cancellation. A submitted instruction is not necessarily accepted, and acceptance is not execution. Keep those states distinct in both the timeline and the narrative.",
    "Venue activity and broker handling can overlap but answer different questions. A venue book may show displayed interest; it does not show every route or the broker's full handling process. An order confirmation may show an execution; it may not show all accessible markets. FINRA Rule 5310 requires member firms to use reasonable diligence to seek favorable terms under prevailing conditions, considering order terms, market character, and other factors. The customer's record must be matched to the time and size being evaluated.",
    "A route diagram should identify the source record for every known handoff. If the path from broker to venue is missing, label that segment unknown. Do not infer the destination from the fact that a trade printed on a particular consolidated feed. A member can execute in different capacities, and route details may not be fully visible to the customer. Request a firm explanation for account-specific questions and avoid claiming that a missing record proves improper conduct.",
  ], "Draw the participant chain for a fictional order and mark which source establishes each known role or handoff.", {
    definitions: [
      { term: "Executing broker", explanation: "A broker-dealer handling an order for execution; its exact role should be confirmed from transaction records." },
      { term: "Venue", explanation: "A market facility or system where trading interest can interact, distinct from the customer's access application." },
    ],
    examples: [{
      title: "Known and unknown route segments",
      illustrative: true,
      steps: [
        "Customer sends an order through a brokerage interface.",
        "The broker's accepted-order record confirms terms and receipt time.",
        "The confirmation identifies an execution but not every intermediate route.",
      ],
      conclusion: "Show the missing handoff explicitly and request an authorized explanation.",
    }],
  }),
  page("Reconcile quote, order, and execution events", [
    "A quote describes displayed buying and selling interest at a source-defined time; an order is an instruction with terms; an execution is a completed transaction. The three may occur at different times and sizes. A displayed bid or offer does not guarantee that a later order can execute there. When building a chronology, record quote timestamps separately from order receipt, venue acceptance, execution, and reporting times.",
    "Use a quote snapshot only after checking its source, venue coverage, timestamp, timezone, size, and conditions. A consolidated feed and a single-venue display may show different scopes. If a quote is delayed, stale, or unsynchronized, the limitation affects price comparison. Preserve the source record and explain any conversion. Do not call a last-traded price the guaranteed market price for an order that arrived later.",
    "A limit order caps the price for a buy or sets a minimum for a sell, but it may not execute. A market order seeks execution but may trade at a different price from the last display. For either order, use the actual accepted terms and status history. If the order was modified, include each version and timestamp. An analysis based on the original instruction alone may not represent the order the venue received.",
    "A partial fill creates two statuses: the executed quantity and the residual quantity. Calculate notional only for the executed amount, and do not describe the unfilled remainder as a trade. Determine whether it remained active, expired, or was canceled from the status record. If the customer or broker canceled it, distinguish that event from a venue rejection. Status is a record-based question, not an inference from a later empty order screen.",
  ], "Given a fictional quote at 9:59, accepted limit order at 10:00, and partial execution at 10:01, create a labeled three-event timeline.", {
    tables: [{
      title: "Keep market and order events separate",
      headers: ["Event type", "Example field", "Common limitation"],
      rows: [
        ["Quote", "Bid, ask, size, source time", "May be stale or venue-limited"],
        ["Order", "Accepted terms and status", "Submission may differ from acceptance"],
        ["Execution", "Price, quantity, execution time", "Does not show all routes checked"],
      ],
    }],
  }),
  page("Calculate spread, notional, and explicit cost", [
    "A case calculation begins with units and definitions. Quoted spread equals ask minus bid for a given quote. Midpoint equals the average of bid and ask, but may not be a traded value. Execution notional equals executed quantity multiplied by execution price before separate charges. Price difference from a benchmark should name the benchmark and timestamp. These values answer different questions and should not be combined into an unexplained “cost.”",
    "For a fictional quote of $19.90 bid and $19.96 ask, the spread is $0.06 and midpoint is $19.93. If 60 shares execute at $19.97, the notional is $1,198.20. The execution is $0.01 above the earlier ask and $0.04 above the midpoint, but neither comparison proves a poor execution because the quote's exact synchronization, size, accessibility, and market state are not supplied.",
    "Explicit costs such as commissions or transaction fees should be shown separately from implicit measures like spread and price movement. The total economic result can also be affected by delay, partial execution, currency conversion, and the opportunity cost of an unfilled remainder. If a cost is unavailable, state that it was excluded instead of assuming it is zero. Keep gross and net figures distinct and use one currency or explain the conversion.",
    "The proper benchmark depends on the case question. An arrival quote may help assess handling at order receipt; a midpoint can support a defined implementation-shortfall comparison; a prior close may describe a daily price change. They are not interchangeable. State which measure is used, why it is relevant, and what it omits. A transparent calculation can be reproduced even when it does not decide the broader execution-quality question.",
  ], "Calculate the $0.06 spread, $19.93 midpoint, and notional for 60 shares at $19.97; state two reasons the benchmark comparison is incomplete.", {
    examples: [{
      title: "Fictional execution arithmetic",
      illustrative: true,
      steps: [
        "Spread: $19.96 - $19.90 = $0.06.",
        "Midpoint: ($19.90 + $19.96) / 2 = $19.93.",
        "Executed notional: 60 x $19.97 = $1,198.20.",
      ],
      conclusion: "The calculations are exact for the supplied numbers but do not establish quote accessibility or best execution.",
    }],
  }),
  page("Assess liquidity and execution probability", [
    "Liquidity describes how readily an order can be executed without a large delay or price concession; it is not guaranteed by a recent trade or displayed quote. Evidence can include spread, displayed depth, trade frequency, order size, venue availability, and changes over time. Each measure has a limitation. A narrow spread for a small quantity may not support a large order, and low volume in one feed may omit activity elsewhere.",
    "The execution probability of a limit order depends on price, queue position, competing interest, time, and venue rules. A better displayed price may not produce a fill if the quantity is unavailable or the order is behind other interest. A market order can execute more readily but expose the customer to price variation. FINRA's best-execution factors include limit-order execution likelihood, speed, execution size, costs, and customer needs alongside price considerations.",
    "A partial execution should be evaluated as both a fill and a remaining obligation. Report the executed quantity, average price if multiple fills exist, and residual status. If the residual was canceled, identify who or what canceled it and when, if the record permits. Do not estimate that the remainder would have filled at the same price without evidence. If it is not possible to determine the available depth, label it as a limitation.",
    "Session and event conditions can change liquidity. Extended-hours periods may have fewer participants and different safeguards; a pause or fast market can disrupt continuity. NYSE and FINRA publish sources about market hours and extended-hours risks, but a general description does not tell what was accessible for one customer's order. Tie the market condition to a specific venue, product, and timestamp before using it to explain an outcome.",
  ], "Compare two fictional order choices: a market order for 200 shares and a $20.00 limit order for 200 shares, listing execution and price trade-offs.", {
    tables: [{
      title: "Liquidity evidence checklist",
      headers: ["Measure", "Useful for", "Does not establish alone"],
      rows: [
        ["Quoted spread", "Snapshot trading cost context", "Depth or full-order fill"],
        ["Displayed size", "Visible interest at a price", "Hidden or continuing interest"],
        ["Partial fill", "Executed quantity and average price", "Why the remainder did not execute"],
      ],
    }],
  }),
  page("Review order handling without assuming the result", [
    "A structured order review matches the customer's accepted instruction with synchronized market information and the execution record. Identify the instrument, side, size, order type, limit, receipt time, venue coverage, and any explicit costs. Then ask which markets were reasonably accessible and how the order's terms affected the comparison. FINRA Rule 5310 sets a reasonable-diligence standard for members; the rule does not promise a perfect price or a fill for every limit order.",
    "A firm may route an order through another participant or execute it as principal, but the route itself does not establish compliance or noncompliance. Rule 5310's obligations apply when the member acts as agent and principal and include a duty not to interpose a third party inconsistently with the rule. A customer may not have a complete view of every internal handoff. An order-specific question should ask the firm to explain the records it can provide.",
    "Potential conflicts, including internalization or payment-for-order-flow arrangements, are relevant to the member's execution-quality review under the rule's supplementary material. They are not proof that the relationship affected one fill. Compare relevant execution quality, order terms, costs, and expected fill probability. Keep a general disclosure separate from order-specific evidence and avoid assuming that every route with a commercial relationship is unfavorable.",
    "A useful conclusion may be that the available records are insufficient. For example, if the quote is not synchronized to order receipt and accessible size is unknown, the case cannot determine whether that quote was available for the full quantity. Name the missing source and request it through an appropriate firm channel. This is more accurate than either declaring a violation or dismissing the customer's concern without review.",
  ], "Write a bounded execution-quality finding for a fictional order with an earlier quote but missing route and receipt-time records.", {
    examples: [{
      title: "Bounded execution finding",
      illustrative: true,
      steps: [
        "State the fill price and quantity from the confirmation.",
        "Describe the comparison quote and its timestamp limitation.",
        "Identify missing receipt and routing records.",
      ],
      conclusion: "The record supports a price comparison, but not a final best-execution determination.",
    }],
  }),
], [
  choice("What distinguishes an order from an execution?", "An order is an instruction; an execution is a completed transaction", "They are the same event", "An order proves settlement", "An execution is only a displayed quote", "Order acceptance, execution, and settlement are separate stages."),
  choice("What does a quote snapshot require for useful comparison?", "Source, time, venue scope, size, and conditions", "Only a ticker symbol", "Only the last price", "A forecast", "Quote context is needed to evaluate what interest was displayed and when."),
  choice("What is the spread for a $19.90 bid and $19.96 ask?", "$0.06", "$0.03", "$0.26", "$19.93", "The ask minus the bid is $19.96 - $19.90 = $0.06."),
  choice("What is the notional for 60 shares executed at $19.97?", "$1,198.20", "$119.82", "$19.97", "$1,200.00", "Notional is executed quantity multiplied by execution price."),
  choice("Does a $19.97 fill against an earlier $19.96 ask prove poor execution?", "No; timing, accessibility, size, and market conditions remain unknown", "Yes, automatically", "Only if there was a spread", "It proves a halt", "A comparison to an unsynchronized quote does not determine the rule question."),
  choice("What does a partial fill require the analyst to record?", "Executed quantity and residual status separately", "Only the original requested amount", "Only the market close", "The issuer's revenue", "The remainder may be active, expired, or canceled and needs its own status."),
  choice("What is one trade-off of a market order?", "Execution priority with price uncertainty", "Guaranteed price with no fill", "No exposure to liquidity", "Automatic settlement at once", "Market orders seek execution but may receive a different price from the last display."),
  choice("What is one trade-off of a limit order?", "Price constraint but no guarantee of execution", "Guaranteed full fill", "No need for venue access", "Guaranteed best execution", "A limit caps the acceptable price but may remain unfilled."),
  choice("Do routing relationships alone prove an execution was unfair?", "No; order-specific records and review factors matter", "Yes, always", "Only for small orders", "Only after a price increase", "A relationship is a relevant factor but not a verdict about a single fill."),
  choice("What is an acceptable conclusion when key records are missing?", "State the comparison is incomplete and identify the missing evidence", "Invent the route", "Declare misconduct", "Ignore the order", "A transparent limitation is preferable to an unsupported conclusion."),
]);

const settlementReconciliationLesson = makeLesson(3, settlementSources, [
  page("Trace the path from execution to settlement", [
    "Execution establishes that an order or matching interest produced a reported transaction; clearing and settlement are subsequent processes. Clearing can include determining obligations and preparing them for completion. Settlement is the final exchange of securities and funds under the applicable rules and infrastructure. The precise participants and steps depend on the market. A case should not use 'trade completed' to mean both the execution event and final settlement unless it defines the term.",
    "A simplified participant map might include the customer, broker, executing venue or counterparty, clearing participants, central securities depository, and cash settlement system. Some entities perform more than one role, while others are absent from a particular transaction. Use official descriptions for named infrastructure. The Federal Reserve's Fedwire Securities Service describes its own service, not every U.S. security settlement; CPMI-IOSCO principles describe broad infrastructure risk-management principles rather than the details of an individual customer's trade.",
    "The transaction record and settlement record may use different identifiers, dates, and status terms. Link them with reliable fields such as security identifier, trade date, quantity, participant reference, and settlement instruction where available. If identifiers differ, document the mapping. Do not assume that matching amounts alone prove that records refer to the same event. Corrections, allocations, fails, and late status updates can create differences that require a documented explanation.",
    "In the case chronology, record execution time, trade date, clearing or affirmation status if supplied, intended settlement date, actual completion date, and any exception. Keep times and dates in their source formats before normalizing them. A completed execution can have a settlement issue later; that does not undo the reported execution. Conversely, an expected settlement date is not proof that funds and securities were delivered.",
  ], "Create a participant diagram for a fictional stock trade and mark execution, clearing, and settlement as separate events.", {
    definitions: [
      { term: "Clearing", explanation: "Post-trade processes that determine, compare, or prepare obligations for settlement, depending on the market structure." },
      { term: "Settlement", explanation: "Completion of the securities and funds obligations according to the applicable market rules and infrastructure." },
    ],
    examples: [{
      title: "Three distinct stages",
      illustrative: true,
      steps: [
        "An order matches and a trade is reported.",
        "Post-trade records reconcile the parties' obligations.",
        "Securities and payment are delivered under the applicable settlement arrangement.",
      ],
      conclusion: "A reported execution and final settlement are related but separate states.",
    }],
  }),
  page("Calculate a settlement date within its scope", [
    "A settlement date is derived from the transaction date and the cycle that applies to the security and transaction. FINRA's investor guidance describes T+1 for most covered U.S. securities transactions: settlement generally occurs one business day after the trade date. 'T' means the trade date, and weekends and market holidays affect business-day counting. The phrase 'most' matters because exceptions and product-specific arrangements exist.",
    "For a hypothetical eligible U.S. stock trade executed on Monday, if Tuesday is a normal business day and no special exception applies, T+1 points to Tuesday. If a market holiday occurs on Tuesday, the next applicable business day may change the result. A trade executed after a session boundary may also be assigned a trade date under market and firm conventions. Confirm the official trade date and relevant calendar before presenting a live transaction's expected settlement.",
    "Settlement date and trade date should occupy separate fields in a dataset. Do not derive trade date only from the calendar date displayed on a chart, especially for extended-hours activity or sessions crossing midnight. The broker confirmation and applicable rule help determine the transaction's trade date. If only a timestamp is available, state the convention used and identify whether the product and session are within the cited guidance.",
    "A date calculation is conditional. It does not guarantee that settlement will complete on time, that no instruction is needed, or that a customer can use funds immediately. Securities and cash availability can also depend on account processing, restrictions, and other rules. Cite an official source for the general cycle and consult the broker for a transaction-specific status. Avoid giving an individual settlement or tax conclusion from a generic classroom example.",
  ], "Under the explicit assumptions of an eligible U.S. stock trade on Monday and no Tuesday holiday, calculate T+1; then explain how a Tuesday holiday changes the check required.", {
    tables: [{
      title: "Settlement-date inputs",
      headers: ["Input", "Why it matters"],
      rows: [
        ["Official trade date", "Anchors T"],
        ["Security and transaction type", "Determines whether the convention applies"],
        ["Business-day calendar", "Accounts for weekends and market holidays"],
      ],
    }],
  }),
  page("Explain delivery-versus-payment and risk controls", [
    "Delivery-versus-payment links the transfer of securities to the corresponding payment under the rules of the settlement system. This arrangement is designed to reduce principal risk in which one party delivers value without receiving the other side. Its operation depends on the system, participants, and legal framework. It should not be reduced to the statement that a trade is risk-free once a confirmation appears.",
    "Financial-market infrastructures can face credit, liquidity, operational, legal, custody, and other risks. CPMI-IOSCO's Principles for Financial Market Infrastructures describe risk-management standards for relevant infrastructures and arrangements. They support a system-level view of controls; they do not certify every trade or promise that disruptions cannot occur. A case should identify which principle or system feature it invokes and avoid implying that a public summary evaluates a particular participant.",
    "Fedwire Securities Service is one official U.S. infrastructure service that handles securities transfer and related functions for eligible participants and securities. It is not the universal settlement mechanism for every stock, bond, or investor account. When citing the service, identify the covered instrument and participants described by the Federal Reserve. A settlement diagram should distinguish Fedwire from other clearing or depository arrangements rather than using the service name as a synonym for all post-trade processing.",
    "A DVP control does not remove every risk. Parties can still face timing delays, operational errors, liquidity constraints, legal uncertainty, or a failure of a participant or system. Separate the risk that DVP addresses from the risks that remain. If an event appears to involve a settlement delay, consult the specific system status and participant records before calling it a DVP failure or a counterparty default.",
  ], "Name one principal risk DVP is designed to reduce and two other operational or liquidity risks that may remain.", {
    definitions: [
      { term: "Delivery-versus-payment", explanation: "A settlement arrangement that links securities delivery to payment under the applicable system's rules." },
      { term: "Principal risk", explanation: "The risk that one party delivers value but does not receive the corresponding value from the other party." },
    ],
  }),
  page("Reconcile trade, cash, and position records", [
    "Reconciliation compares the execution record with the resulting securities and cash entries. Check the security identifier, quantity, side, price, trade date, settlement date, fees, and status. If the customer has a 60-share fill and a 40-share canceled remainder, the position and cash movement should be traced to the executed 60, not the original 100-share request. Fees and account-level adjustments should be listed separately.",
    "A cash ledger may show a trade-date debit before the securities settlement status is final, depending on account presentation. A position display can show a pending or unsettled amount. Read the broker's labels and terms rather than assuming every screen means final settlement. If the account record and confirmation differ, save both and request a firm explanation. The discrepancy could reflect timing, a correction, a fee, or a processing issue.",
    "A reconciliation table should preserve both source values before calculating a variance. For example, compare confirmed trade notional with the cash ledger entry, then identify commissions or other listed charges. Do not force the numbers to agree by placing an unexplained difference in a miscellaneous category. A visible exception is easier to investigate than a hidden adjustment.",
    "When a settlement exception is reported, record who reported it, the status wording, time, and requested action. A delay is not by itself evidence that a counterparty defaulted or a firm violated a rule. The applicable system may use specific status categories and correction procedures. Ask the responsible provider or consult its official guidance; avoid changing an account position or sending additional funds based only on an unverified message.",
  ], "Reconcile a fictional 60-share execution, $1,198.20 notional, and separately stated fee; leave any unexplained difference visible.", {
    examples: [{
      title: "Trade amount and separate charge",
      illustrative: true,
      steps: [
        "Trade notional: 60 shares x $19.97 = $1,198.20.",
        "Enter any stated commission on a separate line.",
        "Compare the total with the cash ledger and label any remaining variance.",
      ],
      conclusion: "Separate trade value from fees so the reconciliation remains auditable.",
    }],
  }),
  page("Investigate post-trade exceptions with bounded evidence", [
    "An exception can involve a missing confirmation, quantity mismatch, failed instruction, delayed settlement status, or cash discrepancy. Classify the issue before seeking a remedy. A market execution question needs order and trade records; a settlement question needs obligation and status records; a cash question needs ledger entries and fees. Combining them into one broad complaint can make it difficult to identify which organization or process should respond.",
    "Gather the official trade confirmation, order status history, statement, cash ledger, settlement notice, and relevant messages. Note the source, date, and security or transaction reference for each. If an intermediary says an instruction is required, verify that request through an independently known official contact method. Do not act on an unsolicited link or share credentials in response to an urgent message.",
    "A careful reconciliation distinguishes a confirmed fact from a suspected cause. A statement may show that cash was posted on a date; it may not explain why a prior status was delayed. A clearing or settlement status may identify an exception but not the customer's remedy. Ask the responsible firm to explain the specific record and next step. Preserve its response and any case number.",
    "Do not infer a market-conduct violation from an operational mismatch. A late status might arise from an operational process, data delay, or another cause. If the firm's explanation reveals a separate order-handling concern, document that question separately and use the applicable complaint route. A useful case ends with what has been reconciled, what remains unexplained, and who is the appropriate official contact for each unresolved item.",
  ], "For a fictional mismatch between a trade confirmation and account cash ledger, identify three records to request and one inference to avoid.", {
    tables: [{
      title: "Exception triage",
      headers: ["Observed mismatch", "Record to check", "Avoid assuming"],
      rows: [
        ["Quantity", "Execution confirmation and position record", "That the original requested amount all traded"],
        ["Cash", "Trade notional, fees, and cash ledger", "That every difference is an error"],
        ["Status", "Settlement notice and official firm response", "That delay proves default or misconduct"],
      ],
    }],
  }),
], [
  choice("When does settlement occur relative to execution?", "As a later post-trade process under the applicable cycle", "At the same instant in every market", "Before the order is accepted", "Only when a quote appears", "Execution and settlement are distinct transaction stages."),
  choice("What does T+1 mean in the cited U.S. guidance for most covered transactions?", "Settlement generally one business day after trade date", "Settlement one calendar month later", "Execution one day before trade date", "A guaranteed cash-availability time", "T+1 counts one business day after the trade date, subject to scope and exceptions."),
  choice("What should be checked before assigning a settlement date?", "Trade date, security type, applicable cycle, and business-day calendar", "Only the chart date", "Only the closing price", "The issuer's logo", "The expected date depends on transaction scope and calendar."),
  choice("What does DVP link?", "Securities delivery and corresponding payment", "A quote and a market order", "An issuer and a shareholder vote", "A halt and a reopening price", "DVP links the delivery and payment obligations under its system rules."),
  choice("Does DVP eliminate all operational and liquidity risk?", "No", "Yes", "Only for stock trades", "Only on business days", "DVP addresses certain principal risks but does not remove every risk."),
  choice("What is Fedwire Securities Service?", "A specific Federal Reserve securities service, not every settlement system", "The universal market for all assets", "A broker order type", "A quote feed", "The service has defined scope and should not be generalized to all instruments."),
  choice("Which quantity should a case reconcile after a partial fill?", "The executed quantity, with the remainder tracked separately", "The original order amount only", "The daily high", "A predicted fill", "Only executed shares create the reported trade obligation in the example."),
  choice("How should unexplained cash variance be handled?", "Show it separately and request supporting records", "Hide it in a miscellaneous total", "Assume it is a fee", "Change the trade price", "Transparent variances are easier to investigate."),
  choice("Does a delayed status alone prove counterparty default?", "No; consult official status and system records", "Yes, always", "Only if the price moved", "Only for a limit order", "A delay requires evidence and is not itself a default finding."),
  choice("What is the best way to handle an unverified urgent instruction?", "Verify it through an independently known official contact", "Click the supplied link immediately", "Share account credentials", "Ignore all account records", "Independent verification helps protect account information."),
]);

const eventAnalysisLesson = makeLesson(4, eventSources, [
  page("Place interruptions in the event timeline", [
    "A market interruption should be represented as a time-bounded event with a source and status. Distinguish a scheduled session boundary, an individual-security halt, a volatility pause, a market-wide circuit breaker, an opening or closing auction, and a system outage. Each has a different scope and procedure. A missing print or gap on a chart cannot tell which event occurred, whether it applied across venues, or when it began and ended.",
    "Use an official venue status notice where available and preserve its exact wording. NYSE publishes trading-halt information that can identify statuses such as news-related or LULD. FINRA's volatility guidance explains certain U.S. market safeguards. These sources support scoped descriptions; they do not establish a different venue's status or reveal a customer's order state. Record security, venue, timestamps, timezone, status reason, and later updates.",
    "Session context matters. A pre-market quote, core-session execution, and late-session print may have different participant coverage and safeguards. NYSE's hours calendar identifies venue-specific schedules and exceptions, while FINRA describes risks and limits for extended-hours activity. A general schedule does not prove broker access or order eligibility. Label the session and product for each observation before comparing prices or interpreting an interruption.",
    "After a pause, the first available quote or trade may follow an auction or other reopening process. It should not be treated as a continuous quote that existed during the pause. Record whether the source calls the event an indicative quote, auction, or execution. If the type is missing, state that uncertainty rather than inferring a stable price, customer fill, or market-wide reopening.",
  ], "Build a fictional timeline with a core-session order, security halt, and reopening observation; label which fields require official source confirmation.", {
    definitions: [
      { term: "Trading halt", explanation: "A reported interruption in trading for an identified security or market under a stated process." },
      { term: "Reopening event", explanation: "A market-specific process or observation associated with trading resuming after an interruption." },
    ],
    examples: [{
      title: "A pause is not a blank quote",
      illustrative: true,
      steps: [
        "An official notice reports a fictional security halt at 10:10.",
        "No trades appear in a limited feed for a period.",
        "A later record identifies a reopening execution at 11:00.",
      ],
      conclusion: "The notice, feed gap, and reopening execution are separate evidence items.",
    }],
  }),
  page("Distinguish single-security and market-wide events", [
    "A security-specific halt applies to an identified instrument under the stated process; a market-wide circuit breaker applies under a broader index and rule framework. The two events should not be inferred from each other. FINRA's public guidance describes U.S. market-wide levels tied to the S&P 500 decline from a prior close, while exchange halt notices can report individual security statuses. Scope, trigger, and timing must come from the applicable official record.",
    "A halt notice can identify a reason such as news dissemination or a volatility mechanism, but the notice does not necessarily reveal the underlying information or explain every price movement. If a reason is absent, mark it unknown. A chart gap is not a reason code. Keep the official status and any separate issuer announcement as different sources with their own publication times.",
    "A market-wide pause does not assign a fundamental value to each company or guarantee what prices will be after trading resumes. A security-specific halt likewise does not prove a company's wrongdoing. During an interruption, accumulated information and changed order interest may affect the reopening. A later price difference is a descriptive observation; a causal explanation requires additional evidence and analysis.",
    "When a case overlaps a session boundary and a halt, record both. An extended-hours quote before a regular session is not the same as a core-session price; a halt can further interrupt observations. Do not calculate a continuous return as though the market traded through all gaps unless the research method explicitly defines how to handle them. Label the benchmarks and the missing interval.",
  ], "Classify three fictional events as session change, single-security halt, or market-wide event and name a source that would verify each.", {
    tables: [{
      title: "Event classification",
      headers: ["Event", "Likely scope", "Evidence to seek"],
      rows: [
        ["Official LULD status for one symbol", "Identified security", "Venue halt notice and applicable plan"],
        ["Index-based market-wide level", "Broad market", "Official market status and rule source"],
        ["End of regular hours", "Venue session", "Official calendar for date and market"],
      ],
    }],
  }),
  page("Separate event sequence from cause", [
    "A chronology can show that a headline was published before a price changed or that a halt preceded a reopening trade. Sequence is necessary for many causal theories but is not sufficient proof. Other information, market conditions, and orders may have contributed. Identify each source's publication or event time and do not treat a vendor receipt time as the issuer's event time unless the record says so.",
    "A case can test alternative explanations. A quote may have changed because available size was consumed, a data feed updated, or participants revised their orders. A security may be paused for a stated regulatory or exchange process, while a price change after resumption reflects several inputs. List the possible explanations and the additional records that would help distinguish them. Keep unknown causes unresolved.",
    "Market-integrity rules should be applied to their exact scope and factual requirements. FINRA Rule 2020 addresses manipulative or deceptive devices by members; Rule 5210 addresses publications of bona fide transactions and quotations and describes certain disruptive patterns. A chart, social post, or isolated cancellation cannot establish all elements or intent. Record the observed behavior and refer the concern through an appropriate process if the evidence warrants it.",
    "Avoid linking unrelated events merely because they occur in the same security. A disclosed broker routing relationship, a public quote change, a halt, and an individual execution may each require separate records. A causal link should be included only if the evidence supports it. A useful analysis can conclude that the available data do not establish a connection and specify which authorized records would be needed.",
  ], "For a fictional headline followed by a halt and price change, list observed sequence, two alternative explanations, and one missing source.", {
    examples: [{
      title: "Chronology is not causation",
      illustrative: true,
      steps: [
        "A fictional headline appears at 10:05.",
        "A venue notice reports a pause at 10:10.",
        "A reopening execution is reported at 11:00.",
      ],
      conclusion: "The ordered timestamps establish sequence, not that the headline alone caused the pause or later price.",
    }],
  }),
  page("Assess conduct signals without making accusations", [
    "A market-conduct signal is a reason to check a record, not a finding. Repeated displayed orders followed by opposite-side executions and cancellations may resemble features described in FINRA Rule 5210, but a complete pattern, relevant frequency, order origins, and context matter. One cancellation or price swing is not enough. Compare the verified sequence with the current rule wording and state which elements are absent.",
    "Data sources have different coverage. A consolidated quote may omit order-level identity; a single venue book may omit activity elsewhere; a customer screenshot may omit a timestamp or condition. Preserve what is available and record its limitation. Do not attempt to identify a participant through unauthorized access or publish private account data. If a question concerns a customer's own order, request the firm's status and handling explanation.",
    "A conduct assessment can classify an observation as ordinary, unresolved, or worthy of further authorized review, but it should not claim intent where the evidence does not establish it. Use neutral language: 'the supplied records show the following sequence; these fields are missing.' This allows a regulator or compliance function to evaluate the matter while protecting people from unsupported public allegations.",
    "If a customer complaint remains unresolved, FINRA's complaint-program page explains how to submit complaints concerning member firms or employees and says matters beyond its jurisdiction may be referred elsewhere. Verify the firm's status and regulator scope through official sources. A report does not guarantee investigation, discipline, or compensation. Keep a copy and transmit only necessary information through an official secure channel.",
  ], "Rewrite a fictional accusation about quote cancellations as a neutral report that names the observed sequence and missing evidence.", {
    tables: [{
      title: "Signal and conclusion boundaries",
      headers: ["Observation", "Possible next check", "Unsupported leap"],
      rows: [
        ["Quote later canceled", "Order sequence and recurrence", "Intent to deceive"],
        ["Price changed after news", "Source timing and other market data", "News was the sole cause"],
        ["Customer received a partial fill", "Accepted order and route details", "Best-execution violation"],
      ],
    }],
  }),
  page("Represent uncertainty and status correctly", [
    "A case timeline can distinguish confirmed, reported, estimated, and unknown events. 'Confirmed' should be reserved for an authenticated source with the relevant field. 'Reported' can describe a status from a source whose underlying event was not independently verified. 'Estimated' applies to a calculation based on assumptions. 'Unknown' is appropriate when a reason, venue, order owner, or time is missing. These labels help readers avoid treating every cell in a table as equally certain.",
    "Use explicit date and time conventions. Include the source timezone and converted time if normalization is necessary. For sessions that cross midnight, keep calendar date, session date, and trade date separate where the sources provide them. For settlement, identify business-day assumptions and the applied cycle. A neatly formatted timestamp is not more trustworthy than its source; preserve provenance and uncertainty alongside it.",
    "Do not interpolate a market halt or missing record into a synthetic event unless the analysis explicitly requires that method and labels the result. An inferred price through an interruption is not an observed transaction. A missing execution is not proof that no trading interest existed. State the gap and how it limits any return, spread, or causality calculation.",
    "A clear case conclusion can be concise: it should summarize the supported event sequence, the calculations, any applicable source and scope, and the unresolved questions. It should also state what next record or official explanation would change the assessment. This form is useful even when there is no final answer. The goal is traceable reasoning, not false certainty.",
  ], "Label each event in a five-row fictional timeline confirmed, reported, estimated, or unknown and justify one label.", {
    definitions: [
      { term: "Reported event", explanation: "An event described by a source, where the analysis preserves the source and does not claim independent confirmation beyond it." },
      { term: "Estimated value", explanation: "A calculation or approximation based on disclosed inputs and assumptions rather than a directly observed trade." },
    ],
  }),
], [
  choice("What does a chart gap establish by itself?", "That the selected feed has no displayed observation in that interval", "The exact halt reason", "A market-wide pause", "A customer's order state", "A chart gap is not an official event classification."),
  choice("How should a halt be added to a case timeline?", "Use an official status source and preserve its wording and time", "Infer it from a price gap", "Treat it as a settlement event", "Assume all venues stopped", "Official event records identify status and scope more reliably."),
  choice("What is the difference between sequence and cause?", "Sequence orders events; cause explains why one event produced another", "They are identical", "Sequence proves intent", "Cause is always visible in a chart", "Events occurring in order do not alone prove causation."),
  choice("What should be done if a halt reason is missing?", "Mark it unknown and seek an official notice", "Guess the most likely reason", "Call it market-wide", "Delete the event", "An unknown reason should remain explicitly unresolved."),
  choice("Can a security-specific halt be treated as a market-wide circuit breaker?", "No; scope and trigger differ", "Yes, for every listed stock", "Only after a price rise", "Only in extended hours", "The event type must be established from the applicable source."),
  choice("Does one canceled quote prove a disruptive pattern?", "No; the rule describes specified recurring patterns and facts", "Yes, always", "Only if the quote was large", "Only if a customer had an order", "A single cancellation does not establish the full rule-described pattern."),
  choice("What does a reopening execution establish?", "A reported post-event transaction under its stated conditions", "A guaranteed stable value", "The halt's cause", "All orders were filled", "A reopening print is separate from the pause and does not prove broader claims."),
  choice("Why keep source timezone with normalized time?", "To make conversions and event ordering reproducible", "To establish motive", "To remove venue scope", "To guarantee settlement", "Timezone provenance is necessary to compare event records."),
  choice("How should an unknown event cause be reported?", "State the observed sequence and that causation is not established", "Name a likely person", "Assume the headline caused it", "Infer motive from a gap", "The evidence may establish sequence while leaving cause unknown."),
  choice("What is a safe escalation for an unresolved customer order?", "Ask the firm through an official channel and preserve the response", "Publish private account data", "Confront a suspected trader", "Guarantee a refund", "Official channels protect evidence and privacy without making promises."),
]);

const integratedCapstoneLesson = makeLesson(5, capstoneSources, [
  page("Read the fictional Lakeview Instruments case file", [
    "This capstone uses a fictional company and invented market records. On Monday during a stated U.S. regular session, a source displays a $19.90 bid and $19.96 ask for Lakeview Instruments. A customer submits a buy limit order for 100 shares at $20.00. The broker confirmation reports 60 shares executed at $19.97 and a canceled remainder of 40 shares. The supplied records do not state the quote size, exact order-receipt time, or complete route.",
    "A separate official-style fictional notice states that trading in Lakeview Instruments was halted for news at 10:10 and resumed through a reopening event at 11:00, when a trade at $20.30 is reported. The notice applies to this fictional security only. It does not say that the broader market stopped. The case does not identify whether the customer's order was still active at the time of the halt or whether the earlier cancellation occurred before or after it.",
    "The core question is: what can the supplied records establish about the customer's order, the market interruption, and expected post-trade processing? This is not a question about whether the broker or issuer violated a rule. A secondary question can ask what records would be needed to evaluate execution quality or reconcile settlement. Keep all case values hypothetical and distinguish each question in the working notes.",
    "Begin by identifying the records, dates, source clocks, and scope. Preserve the confirmation and quote snapshot as separate sources; do not merge them into one continuous series. Treat the halt notice and reopening trade as later events that need their own timeline rows. This step prevents the visible $20.30 value from being mistaken for the price at which the earlier order executed.",
  ], "Summarize the case in five event rows with each source, timestamp, event type, and one known limitation.", {
    examples: [{
      title: "Capstone source timeline",
      illustrative: true,
      steps: [
        "Record the bid and ask with the quote source and its time.",
        "Record the accepted 100-share limit and its $20.00 ceiling.",
        "Record the 60-share fill and 40-share cancellation separately.",
        "Record the fictional 10:10 halt and 11:00 reopening independently.",
      ],
      conclusion: "The timeline keeps account, quote, and market-status events distinct.",
    }],
  }),
  page("Calculate the supported trading measures", [
    "From the supplied quote, spread equals $19.96 minus $19.90, or $0.06. The midpoint equals ($19.90 plus $19.96) divided by two, or $19.93. The confirmation's executed notional equals 60 shares multiplied by $19.97, or $1,198.20 before any separate fees. Each calculation should identify its input source and avoid presenting the midpoint as an actual execution.",
    "The fill at $19.97 is $0.01 above the earlier ask and $0.04 above the earlier midpoint. Those comparisons are arithmetically correct for the supplied figures. They do not prove that a $19.96 offer was still available when the order arrived, that it supported 100 shares, or that it was accessible through the firm. Rule 5310's reasonable-diligence factors include prevailing market conditions, order terms, market accessibility, and size.",
    "Only 60 shares appear in the execution confirmation. The other 40 shares are described as canceled, not executed. The gross notional should therefore be calculated on 60 shares for this record. A total customer cash impact would need any commissions, fees, or other charges, none of which are supplied. Do not assume zero fees or multiply the original 100-share request by the execution price.",
    "The 11:00 reopening trade at $20.30 is a separate observation. It can be compared descriptively with the earlier fill, but the difference does not show the earlier order would have executed at $20.30 or that the halt caused the move. State the time interval and reference values if calculating a change, and avoid interpreting that arithmetic as a causal or best-execution finding.",
  ], "Show the spread, midpoint, filled notional, and difference from the earlier ask; label each as a calculation rather than a conclusion.", {
    tables: [{
      title: "Case calculations",
      headers: ["Measure", "Calculation", "Result"],
      rows: [
        ["Spread", "$19.96 - $19.90", "$0.06"],
        ["Midpoint", "($19.90 + $19.96) / 2", "$19.93"],
        ["Filled notional", "60 x $19.97", "$1,198.20"],
      ],
    }],
  }),
  page("Reconcile the order and settlement assumptions", [
    "The customer requested 100 shares, but the confirmation reports 60 executed and 40 canceled. Reconcile those quantities first: 60 plus 40 equals the original 100-share request. The order status history is needed to verify when and why the remainder was canceled and whether it was still active at the halt. Without that history, do not claim the halt caused the cancellation or that the customer could have traded the remaining quantity.",
    "Assuming the reported execution is an eligible U.S. stock trade on Monday and Tuesday is a business day with no applicable holiday or exception, FINRA's T+1 guidance points to Tuesday as the expected settlement date for the 60-share fill. This is a conditional calculation, not proof of actual settlement or immediate customer access to funds or shares. Confirm the official trade date and broker statement for a real transaction.",
    "The 40-share canceled remainder is not a second trade and has no settlement obligation in this exercise. A ledger may show the executed notional plus separately listed costs, while settlement records may show status for the completed 60-share transaction. If a cash record differs, compare its date, fees, and transaction reference rather than assuming a discrepancy means an error.",
    "A participant map should show the customer instruction, brokerage handling, execution record, and post-trade processing as distinct points. The case does not identify a clearing participant or settlement platform, so those positions in the diagram should be labeled unknown. Do not insert Fedwire or any named infrastructure merely because it appears in another U.S. securities example; verify whether the instrument and transaction use that service.",
  ], "Complete the quantity reconciliation and state the conditions under which Tuesday is the expected T+1 settlement date.", {
    examples: [{
      title: "Conditional T+1 calculation",
      illustrative: true,
      steps: [
        "Trade date: Monday, as assumed for the fictional eligible stock trade.",
        "Count one business day after Monday.",
        "If Tuesday is not a market holiday and no exception applies, expected date is Tuesday.",
      ],
      conclusion: "The expected date is conditional and does not establish actual settlement completion.",
    }],
  }),
  page("Evaluate the halt and conduct evidence separately", [
    "The fictional notice states a news-related halt for Lakeview Instruments at 10:10 and a reopening event at 11:00. That record supports a security-specific interruption under the stated scenario. It does not establish a market-wide circuit breaker, the underlying news content, or the status of the customer's order. The order history and official status records would be needed to connect those events.",
    "The case includes no complete order book, participant identifiers, or repeated sequence of displayed and canceled orders. It therefore cannot support a conclusion about manipulation under FINRA Rules 2020 or 5210. If a learner sees an unusual quote near the halt, record the source and event time and seek complete, authorized information. Do not infer intent from a price change or assume that a cancellation was part of a deceptive pattern.",
    "The $20.30 reopening trade can be placed after the halt in the event timeline. It is not the earlier order's execution price and does not establish that the 40-share remainder could have filled. A halt can change the market state and information available, but a post-event price alone does not identify the cause of the movement. Keep it as an independent reported transaction.",
    "If the customer is concerned about the 40-share cancellation or execution handling, a focused firm inquiry should request the order-status history and an explanation of the handling. A separate public market-conduct question should identify the notice, the alleged pattern, and missing evidence. These routes should not be collapsed into one accusation. Protect account data and use official channels if a complaint remains unresolved.",
  ], "Write two separate case questions: one about the customer's canceled remainder and one about the fictional halt; identify a source for each.", {
    tables: [{
      title: "Separate questions and evidence",
      headers: ["Issue", "Useful record", "What it cannot prove alone"],
      rows: [
        ["40-share remainder", "Accepted order and status history", "That the halt caused cancellation"],
        ["10:10 interruption", "Official halt notice", "Customer order status or market-wide scope"],
        ["Possible conduct", "Complete order-level sequence", "Intent from one screenshot"],
      ],
    }],
  }),
  page("Write the final integrated case memo", [
    "The final memo should open with the scope: a fictional U.S. stock case with a Monday quote, a 100-share limit order, a reported 60-share execution, a canceled 40-share remainder, and a security-specific halt and reopening. It should state that exact receipt time, quote size, route, cancellation timing, fees, clearing participant, and actual settlement record are not supplied. These limits prevent a false impression that the case contains a complete audit trail.",
    "Report the supported calculations: the earlier quote has a $0.06 spread and $19.93 midpoint; the executed 60 shares have a notional of $1,198.20 before costs. The $19.97 fill is $0.01 above the earlier ask, but the quote's synchronization and accessibility are unknown. Under the stated T+1 assumptions, Tuesday is the expected settlement date; actual completion is unverified.",
    "Describe the fictional halt as a separate status event at 10:10 with a reported reopening at 11:00 and $20.30 trade. The case does not show that the event was market-wide, that the halt caused the reopening price, that it changed the earlier order, or that anyone manipulated the market. Each stronger claim would require additional official or order-level records and a qualified review.",
    "Close with proportionate next steps: obtain the accepted order and status history, request the firm's explanation of the partial fill and cancellation, and compare the relevant market data at the actual order-receipt time if available. Reconcile the executed amount and any listed fees with account and settlement records. If an actual customer complaint is unresolved, consult the official complaint process. Keep the conclusion conditional, preserve source records, and do not promise a result.",
  ], "Write a six-sentence memo that includes scope, two calculations, the conditional settlement date, event status, a limitation, and a safe next step.", {
    examples: [{
      title: "Integrated memo checklist",
      illustrative: true,
      steps: [
        "State the case's fictional and jurisdictional scope.",
        "Separate quote, accepted order, execution, cancellation, halt, and reopening.",
        "Show calculations with units and assumptions.",
        "State which records remain missing.",
        "Offer a neutral firm inquiry rather than an accusation.",
      ],
      conclusion: "An integrated case is complete when its event chain, calculations, and limits are reproducible.",
    }],
  }),
], [
  choice("What is the spread in the fictional quote?", "$0.06", "$0.03", "$0.26", "$19.93", "The ask minus the bid is $19.96 - $19.90 = $0.06."),
  choice("What is the midpoint of the fictional quote?", "$19.93", "$19.90", "$19.96", "$20.30", "The average of $19.90 and $19.96 is $19.93."),
  choice("What notional do the 60 executed shares represent?", "$1,198.20", "$1,997.00", "$2,000.00", "$1,198.80", "The executed notional is 60 x $19.97 = $1,198.20 before separate costs."),
  choice("How should the 40-share remainder be described?", "Canceled and not executed, based on the supplied confirmation", "A completed second trade", "A guaranteed future fill", "A settlement failure", "The case identifies the remainder as canceled, not as an execution."),
  choice("Does the earlier ask prove 100 shares were available at $19.96?", "No; displayed size, timing, and accessibility are not supplied", "Yes, always", "Only after the halt", "Only for market orders", "The scenario omits quote size and exact order-receipt timing."),
  choice("Under which assumptions is Tuesday the expected T+1 date?", "Eligible U.S. stock, Monday trade date, Tuesday business day, no exception", "Every instrument and calendar", "Any order submitted Monday", "When an account screen updates", "T+1 is conditional on scope, trade date, calendar, and exceptions."),
  choice("What does the fictional 10:10 notice establish?", "A reported halt for the specified security under the case facts", "A market-wide circuit breaker", "The customer's order status", "A conduct violation", "The notice is security-specific and does not describe the customer's order."),
  choice("Does the $20.30 reopening trade establish why the price changed?", "No; it is a separate reported post-halt observation", "Yes, it proves the halt caused it", "It proves the earlier order would fill", "It proves manipulation", "A later trade does not establish causation or the prior order's availability."),
  choice("What record best explains the canceled remainder?", "The accepted order and status history", "The issuer's annual report", "A general quote chart", "The market's prior close", "Order-level status records can show when and why the remainder changed."),
  choice("What is the strongest supported overall conclusion?", "State the calculations and event reports, while noting missing order and settlement data", "Declare a rule violation", "Guarantee settlement and recovery", "Attribute the halt to the order", "The supplied case supports bounded facts but not stronger causal or legal findings."),
]);

export const authoredMarketCaseAnalysisLessons: AuthoredMarketLesson[] = [
  caseScopeLesson,
  tradeFlowLesson,
  settlementReconciliationLesson,
  eventAnalysisLesson,
  integratedCapstoneLesson,
];
