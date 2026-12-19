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
const sources = [
  references.finraSettlementCycles,
  references.bisFinancialMarketInfrastructures,
  references.fedwireSecurities,
];

const pageExtensions: Record<number, [string, string, string, string, string]> = {
  1: [
    "A useful way to test the lifecycle distinction is to ask what evidence would disprove each claim. An execution claim should point to a trade record; a clearing claim should point to the system's obligation or processing record; a settlement claim should point to evidence that the required transfer completed under the applicable service. One record may support more than one stage, but that relationship must be explained. Record the system name, event time, transaction identifier, and status definition. If a data source combines stages in one status, consult its documentation before splitting that status into separate events for analysis.",
    "For an operational review, compare the trade confirmation with the later settlement record using a stable identifier and compatible security and quantity fields. A customer confirmation may omit information present in an infrastructure message, while a settlement report may contain net obligations spanning multiple trades. Do not compare gross customer trade amounts directly with a net settlement value without reconciling the aggregation. Preserve the conversion between units, such as shares and monetary value, and check whether fees or other adjustments appear on one record but not the other.",
    "Netting must be examined as a defined legal and operational process, not merely arithmetic performed by an analyst. The eligible trades, participant accounts, cutoff time, settlement date, and enforceability of the arrangement all affect the result. If one trade is corrected or excluded, the net amount can change. A participant may owe a net delivery even after offsetting other activity. Therefore, a netting report is evidence about calculation under a specified rule set, but the separate settlement record is needed to show whether the resulting obligation was completed.",
    "Status names should be quoted exactly before being translated into plain language. For example, a system's “complete” label may refer to a message-processing step, while a separate field may indicate final transfer. Check whether a transfer can still be reversed, corrected, or disputed under the system's terms. If the documentation is ambiguous, report the label and say that the exact legal effect was not independently established. This practice avoids turning an interface convention into a legal conclusion and gives operations staff a precise issue to escalate.",
    "A lifecycle map is most useful when it includes both the expected path and exception branches. Mark who sends each instruction, who acknowledges receipt, and who reports a final status. Add possible points for mismatch, rejection, delay, or correction and identify where a human review may be needed. The map should be dated and tied to a specific product and provider arrangement; otherwise, a later change in service design can make it misleading. Treat the map as a working description, not a guarantee that every transaction follows the same sequence.",
  ],
  2: [
    "Use the settlement-cycle notation only after assigning the correct trade date. A transaction executed around a time boundary can be assigned a trade date according to the market's convention, so a learner should not count from the wall-clock calendar date without checking that rule. FINRA's current guidance describes a U.S. convention tied to extended trading and gives specific examples. The concept is important because one mistaken trade date shifts the entire T+ calculation. Preserve the original timestamp and the rule used to assign T.",
    "To count business days, write the date sequence explicitly and cross out dates that the applicable calendar treats as non-business days. If a Thursday trade has a Friday business day, Friday is the next business day in a simple T+1 example. If Friday is a relevant holiday, the next eligible business day may be Monday, subject to the actual calendar and any market-specific rules. The worksheet should state the calendar rather than assume that weekends alone explain every closure.",
    "The scope of a settlement standard is as important as the number of days. FINRA describes T+1 for most securities transactions in its U.S. investor guidance, and lists several product categories while qualifying some categories. That is not evidence that every fund, foreign instrument, private trade, or derivative settles on the same schedule. When an instrument cannot be classified from the supplied information, mark the cycle as unverified and consult the relevant regulator, market, or provider documentation.",
    "Funding readiness should be evaluated using actual posting and availability, not only the initiation time of a transfer. Payment rails can have their own processing schedules, cutoffs, and return conditions. A buyer should identify the amount required, the account terms, and the provider's acceptable funding methods. If a settlement date is near, a pending transfer can create uncertainty even if the investor has sufficient funds elsewhere. The exact customer obligation and consequences are provider- and jurisdiction-specific; avoid giving account-specific advice from a general cycle description.",
    "A cross-market portfolio should preserve local rules rather than compressing all dates into one assumed schedule. A transaction may involve a local security calendar, a separate currency payment system, a foreign custodian, and a broker operating in another time zone. Each link can have a different cutoff or holiday schedule. A comparison table should include local trade and settlement dates, time zone, currency, cycle convention, and source. If a normalized global date is also shown, retain the original local values so analysts can trace how the result was derived.",
  ],
  3: [
    "DVP should be described at the level of the service that implements it. Confirm which security and payment assets are covered, what event links the two legs, and when each transfer is considered complete. The Federal Reserve's Fedwire Securities Service describes simultaneous exchange of payment for securities for most of its transfers, while allowing that securities may be sent free of payment. That is a service-specific description, not a rule that every market uses identical mechanisms. A report should name the service and avoid claiming broader coverage.",
    "A gross-versus-net analysis needs a defined population and unit. Determine whether the amounts are shares, contracts, currencies, or monetary claims; specify the settlement date and participant account; and identify which obligations are eligible for offset. A numerical net can be computed only after the rule-defined set is known. If a learner nets transactions across different dates or accounts, the arithmetic may be correct but the operational conclusion wrong. Show gross inputs, eligibility assumptions, and the resulting amount so each step can be reviewed.",
    "Netting can reduce the size of transfers without removing the need for intraday liquidity. A participant may have a net payment due before expected receipts become available, or a system may require resources to cover a stressed scenario. Liquidity planning therefore examines timing and contingency, not only end-of-day net values. Credit exposure and liquidity exposure are different: one concerns potential loss from nonperformance, while the other concerns meeting a due obligation at the required time. A single risk score can hide that distinction.",
    "A settlement exception should be measured from the expected due event and defined status, not from an arbitrary screen-refresh interval. Record when the obligation was due, when the first exception appeared, which party or system acknowledged it, and when resolution was confirmed. A late message can reflect communications delay rather than failure to transfer, while a “pending” label may continue after the scheduled date. The system specification and final transfer evidence should govern classification. If the reason is not established, report the event without assigning fault.",
    "A finality claim should state the legal and system boundary. The Fedwire source describes finality for transfers in that service, but other services can use different assets, rules, and reversal procedures. Ask whether the record indicates settlement, irrevocability, or merely successful processing. Also distinguish final transfer at the infrastructure layer from later account posting at a broker or custodian. Those processes may have separate timing. A narrow, accurate finality statement is more useful than a broad claim that a transaction is “done” everywhere.",
  ],
  4: [
    "Role mapping should use documentation rather than familiar industry labels alone. A firm might execute orders for one account, clear for another, and outsource custody elsewhere. Check account agreements, trade confirmations, clearing disclosures, and the infrastructure's participant list where available. Note whether an entity's role is direct or provided through a correspondent. If a function is unknown, record it as unknown rather than filling the gap based on the firm's brand or a general market diagram.",
    "CCP involvement changes the structure of counterparty exposures under the applicable rules, but it does not eliminate risk. Verify eligibility, clearing acceptance, when the CCP becomes counterparty, how margin is calculated, and how default procedures operate. The CPMI-IOSCO principles provide an international standards framework for financial market infrastructures, including CCPs; they do not replace the institution's rulebook or establish the terms of a specific trade. A sound explanation separates the general function from the actual legal arrangement.",
    "A custody review should distinguish the investor's beneficial interest, the intermediary's customer ledger, and the depository's participant records. The terminology and rights vary by market and account structure. A screenshot showing a share balance is evidence of what an interface displayed at that time, but it may not answer whether the investor is directly registered, whether a position is pledged, or which institution holds the underlying record. Use account documents and current official disclosures to answer those questions.",
    "The payment leg should identify the settlement asset and its issuer or system where relevant. Central-bank money and commercial-bank money have different institutional relationships and risk profiles. A bank statement, payment message, and securities transfer record may each show part of the process, but they must be linked to the same obligation. Verify identifiers, timestamps, currency, and status. If the payment system has an official finality definition, cite it and keep the claim within that service's scope.",
    "An infrastructure map should record dependencies as well as direct responsibilities. A broker can depend on a clearing member; a clearing member can depend on a CCP and settlement bank; a custodian can rely on a depository and technology provider. A disruption can travel across these links even when each organization has its own controls. Record critical dependencies, escalation contacts, and backup procedures. This is a risk-management exercise, not a claim that one party is legally liable for every failure along the chain.",
  ],
  5: [
    "The date calculation depends on each scenario assumption. Tuesday at 2 p.m. Eastern is explicitly before the FINRA-described 8 p.m. convention, and Wednesday is explicitly assumed to be a business day. If either fact changes, the assigned trade date or settlement date may change. The example uses an eligible transaction covered by the cited U.S. T+1 context. State these conditions each time the calculation is reused, and do not generalize it to a product whose cycle has not been verified.",
    "Reconcile the $2,500 calculation with the exact quantity and price in the hypothetical trade record. If the account statement shows a different cash debit, investigate fees, taxes, accrued amounts, currency conversion, or other activity rather than assuming an error. If multiple trades are netted, the final cash amount may not equal this isolated trade consideration. The teaching case intentionally excludes such items so learners can focus on the core obligation before adding more realistic account details.",
    "When a transfer is pending, the first question is what the provider's status field means and which event it timestamps. Ask whether the payment instruction was accepted, whether the funds were received, whether they are available for settlement, and whether any return or hold exists. Do not infer the result from a generic progress bar. Use official provider support and preserve the transaction reference. A pending state is a reason to verify, not a reason to assume either completion or failure.",
    "The 98-share display and two-share pending amount must be assessed at a specific time and record layer. Confirm the security identifier, trade reference, as-of time, and whether the two shares are pending delivery, restricted, or awaiting a separate ledger update. Compare the broker record with the relevant custody or settlement record only when identifiers and definitions align. A discrepancy log should record the original values and each subsequent response. This supports a factual inquiry without prematurely assigning fault.",
    "A clear case conclusion can separate four labels: assumption, calculation, observation, and unresolved evidence. For example, the expected date follows the stated T+1 assumptions; the simplified consideration is $2,500; the interface shows a pending payment; and no final settlement record is supplied. This wording is intentionally more limited than saying that settlement failed or succeeded. It identifies exactly what is known and what the responsible provider must confirm.",
  ],
};

const pageDepthNotes: Record<number, [string, string, string, string, string]> = {
  1: [
    "For an operational example, imagine that a customer receives a trade confirmation shortly after execution, while the infrastructure's final transfer message arrives later. Both records can be correct because they refer to different stages. A report should show the confirmation time and settlement time separately, then explain which one supports each statement. If the settlement message is delayed, that delay is not by itself proof of a missed obligation; check the scheduled date and the system's status definitions before classifying it.",
    "A settlement instruction may carry details that were not visible on the original order ticket, including participant accounts and delivery instructions. These details matter because the parties must identify where securities and payment are to move. A mismatch can arise even when price and quantity were correct at execution. For analysis, distinguish commercial terms of the trade from processing instructions and retain the record that verifies each. Do not treat a customer-facing summary as a full technical settlement message.",
    "Netting is meaningful only when the transactions share an eligible set under the applicable arrangements. Different settlement dates, accounts, currencies, or security types may prevent a simple offset. A system can define inclusion rules and cutoff times that are not apparent from a list of trades. Therefore, a learner's arithmetic example should be labeled as a demonstration, and any operational net amount should come from the authoritative clearing or settlement record rather than a hand calculation.",
    "When a trade status is disputed, compare records from the parties involved and confirm their event timestamps. A broker's message may show that an instruction was sent, while a settlement system shows whether it was accepted and processed. A custodian's book may update after the infrastructure event. Each record answers a different question. A timeline that preserves all three can locate a delay without assuming that one status automatically overrides every other system's evidence.",
    "A lifecycle map should also specify the intended endpoint. For a customer inquiry, the relevant endpoint may be the account position and cash posting; for an infrastructure analysis, it may be final transfer between participant accounts. These are related but not identical. Write the endpoint in the study question before evaluating records. Otherwise, a technically completed infrastructure transfer can be mistaken for an immediately visible customer ledger update, or a displayed account balance can be mistaken for proof of infrastructure finality.",
  ],
  2: [
    "A settlement calendar is part of the measurement method. Save the calendar source and the dates used rather than relying on memory or a generic online calculator. If a market publishes a special holiday schedule, record the version applicable to the transaction. This is particularly important for historical analysis because an old trade should be evaluated using the rules and calendars that applied then, not necessarily today's schedule. Reproducible date calculations need both the convention and the calendar.",
    "The notation T+1 is compact, but a reader still needs to know what counts as T and which business-day calendar is being applied. A transaction executed near a cutoff may have a trade date different from its calendar timestamp. A holiday can also cause two transactions executed on adjacent days to settle on dates that appear farther apart. Show the actual dates alongside the notation and name the time zone, especially when comparing records from international providers.",
    "A product's common name may not fully identify its settlement terms. FINRA's list of covered categories includes qualifications for certain mutual funds and other products. That means the general standard should not be summarized as applying to every transaction in a familiar product class. When rules contain exceptions, preserve them in the explanation. State that the cycle applies only to the described eligible transaction and direct operational questions to current official requirements.",
    "Cash availability and settlement funding are related but not always equivalent. A brokerage may display buying power, settled cash, unsettled proceeds, and cash-transfer status as separate values. Their definitions and account restrictions differ. A learner should not infer that a positive balance can be withdrawn or used to satisfy every obligation. Check the firm's definitions, the trade date, and any pending transfer. If the account terms are unavailable, explain that the funding state cannot be determined from the display alone.",
    "Cross-border transactions can involve multiple currencies and bank holidays in addition to securities-market calendars. A transaction may settle in one currency while the customer account reports another; conversion can have separate rates and timing. A local date can roll over before a counterparty's operating day begins. Keep currency, timezone, and calendar explicit in any comparison. Avoid adding dates across markets until the relevant business-day definition and payment route are established for each leg.",
  ],
  3: [
    "A DVP arrangement should be evaluated using evidence for both legs and the service's legal rules. A message showing that securities were delivered does not, alone, establish that the linked payment completed, and a payment message does not prove that the correct securities were transferred. Check the participant accounts, asset identifiers, amount, and final status. If the system reports a linked completion event, cite that event and avoid extending its meaning to unrelated account postings.",
    "In a gross settlement example, each obligation remains identifiable; in a net example, many gross obligations may be represented by a smaller net amount. The distinction can affect intraday liquidity and operational workload. It also affects how a participant reconstructs an individual trade from aggregate records. Analysts should retain the gross trade details for customer-level reconciliation even when the infrastructure settles net positions, and should not mistake a net settlement amount for the exact consideration of one customer transaction.",
    "Risk controls can be layered. Participants may manage exposures through limits, collateral, monitoring, and contingency funding, while an infrastructure applies its own membership, margin, and default procedures. These controls address different points in the chain. The CPMI-IOSCO principles provide a common standards framework for important infrastructures but do not evaluate every control in a particular firm. A risk assessment should name the control owner and evidence, then identify residual risks rather than treating a control as a guarantee.",
    "Exception timing should be measured against the scheduled process. If an obligation is due at a defined cutoff, a status observed before that cutoff can still be pending in the normal course; an identical status after the cutoff may warrant escalation. The applicable system's rules determine that distinction. Record observation time, due time, and final outcome. A report that says “late” without defining the deadline or source status is difficult to audit and may confuse normal processing with a genuine exception.",
    "Finality should be separated from operational reconciliation. A transfer can be final in a settlement system while a broker or custodian is still updating its books. Conversely, an account display may look complete while the infrastructure status is still provisional. Identify which record is authoritative for the claim being made and whether downstream updates remain. The service's official rules and disclosure define finality; user-interface wording should be treated as evidence only for the display state unless otherwise documented.",
  ],
  4: [
    "Role mapping should separate functional descriptions from legally defined capacity. A firm might be an executing broker for one transaction and a clearing participant for another. A group of affiliated companies can provide several services while remaining distinct legal entities. Record the contracting entity, the performed function, and the source of evidence. If the question concerns customer rights or liability, generic industry labels are not enough; the account documents and applicable law must be reviewed by qualified professionals.",
    "A CCP's risk controls depend on its rulebook, membership, collateral framework, and default-management arrangements. Analysts should ask how margin is calculated, which resources are available after a member default, and how liquidity needs are managed under stress. The answers are specific to the infrastructure. International standards provide a framework for evaluation, but they do not prove that any particular CCP is adequately resourced for every scenario or that participants face no residual risk.",
    "A depository, custodian, and transfer agent can maintain records at different layers. To trace a holding, identify whether the record is at issuer level, depository participant level, intermediary account level, or customer display level. The same quantity may appear at several layers with different as-of times. A reconciliation should use identifiers and documented relationships to avoid counting the same position multiple times or assuming a mismatch where timing differences explain it.",
    "Payment-system analysis should identify settlement asset, account type, payment finality, and the institution that can access the system. The Federal Reserve's Fedwire Securities Service has a specific participant and service scope; it is not a consumer payment app. If a transaction uses a different system, its own disclosures govern. A statement that payment moved “through the bank” is too vague for an operational analysis unless the account, system, and status are identified.",
    "Dependencies can be mapped as a directed chain: customer instruction, broker, clearing service if used, depository or custodian, and payment system. Add a backup route only if documented and tested. A contingency that exists on paper may not be usable during a widespread outage or participant default. Record assumptions about recovery time and who communicates with whom. This helps an analyst understand resilience without promising that the chain will remain available under every disruption.",
  ],
  5: [
    "Before using this case in a calculation, make a fact sheet that separates supplied data from assumptions. Supplied facts include the quantity, price, timestamp, and fictional entity names; assumptions include eligibility for T+1, the calendar, and absence of charges. Derived facts include the $2,500 consideration and expected date. Unavailable facts include the actual settlement service, provider cutoffs, payment receipt, and final transfer. Keeping these categories separate prevents a learner from treating an assumption as evidence.",
    "Reconcile the $2,500 calculation with the exact quantity and price in the hypothetical trade record. If the account statement shows a different cash debit, investigate fees, taxes, accrued amounts, currency conversion, or other activity rather than assuming an error. If multiple trades are netted, the final cash amount may not equal this isolated trade consideration. The teaching case intentionally excludes such items so learners can focus on the core obligation before adding more realistic account details.",
    "A payment status can change without a new customer action as banking messages are processed. Therefore, a screen captured at one moment is a snapshot, not a complete transfer history. Request an official trace or status tied to the payment reference, and confirm the amount, origin, destination, and settlement availability. Do not send sensitive account information through an unverified channel. Follow the provider's secure process and retain only records necessary for the inquiry.",
    "For a securities mismatch, compare the account position with a source that can establish the transfer status and the source that maintains the customer ledger. Check whether two pending shares are due to an incomplete instruction, a separate restriction, or a timing convention, but treat each as a question until evidence supports it. A clear discrepancy report records what is expected, what is displayed, when it was observed, and which institution has been asked to resolve it.",
    "A conclusion should not exceed the strongest verified record. If a transaction is scheduled for Wednesday but only a processing message is supplied, say that settlement is scheduled and the status remains pending in that record. If later documentation confirms both legs, update the conclusion and cite the service status and account posting separately. This careful distinction is useful in an educational case and in real operations because it avoids premature claims of success, failure, or fault. Keep the case's fictional values labeled in any copied table or summary.",
  ],
};

function makeLesson(
  lessonNumber: number,
  pageDrafts: [PageDraft, PageDraft, PageDraft, PageDraft, PageDraft],
  questionDrafts: QuestionDraft[],
): AuthoredMarketLesson {
  const lessonId = `market-foundations-and-structure-chapter-9-lesson-${lessonNumber}`;
  const pages = pageDrafts.map((draft, index) => {
    return {
      ...draft,
      paragraphs: [
        ...draft.paragraphs,
        pageExtensions[lessonNumber][index],
        pageDepthNotes[lessonNumber][index],
      ],
      id: `${lessonId}-authored-page-${index + 1}-en`,
      editorialStatus: "research_completed" as const,
      references: sources,
    };
  }) as AuthoredMarketLesson["pages"];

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
    "Trace how a securities transaction moves from execution toward final settlement.",
    "Distinguish general market concepts from product- and jurisdiction-specific rules.",
  ],
  paragraphs,
  exercise,
  ...extras,
});

const choice = (
  prompt: string,
  answer: string,
  distractors: [string, string, string],
  explanation: string,
): QuestionDraft => ({
  type: "multiple-choice",
  prompt,
  options: [answer, ...distractors],
  answer,
  explanation,
});

const lifecycleLesson = makeLesson(1, [
  page("Separate execution, clearing, and settlement", [
    "A securities transaction passes through several related stages. Execution is the point at which eligible orders interact and a trade is formed under the applicable market rules. Clearing follows execution and helps establish, compare, or manage the obligations that result. Settlement is the completion of those obligations through delivery of securities and payment, as applicable. The labels describe different functions; a trade confirmation is not the same event as final settlement.",
    "The trade date is commonly labeled T. It identifies the date on which the transaction is executed under the governing convention, but it does not necessarily mean that all money and securities move at that moment. The settlement date is the date by which the transaction is scheduled to be finalized under the applicable cycle. FINRA's investor guidance explicitly distinguishes execution date from the later date when funds and securities must be delivered.",
    "Clearing activities can include comparing trade details, calculating obligations, netting eligible transactions, and managing counterparty or settlement exposures according to the market's infrastructure. The exact activities and responsible organizations differ across products and markets. Some processes are centralized; others use different arrangements. For an introductory analysis, identify the function being performed rather than assuming every trade passes through the same institution or follows one universal processing model.",
    "Settlement concerns the transfer that discharges the relevant obligations. A buyer may owe funds and receive securities, while a seller may deliver securities and receive funds. The movement may occur on an account system rather than through physical certificates or cash. A record showing that a trade was executed or confirmed does not alone prove that the later delivery and payment completed. Check the system's status and definitions before describing an obligation as settled.",
  ], "Draw four boxes for order execution, clearing, settlement, and account recordkeeping; place one event in each and note which event confirms final completion.", {
    definitions: [
      { term: "Execution", explanation: "The formation of a trade when eligible orders interact under applicable rules." },
      { term: "Clearing", explanation: "Post-trade processes that establish, compare, net, or manage obligations, depending on the market arrangement." },
      { term: "Settlement", explanation: "Completion of the relevant securities and payment obligations under the applicable system." },
    ],
    examples: [{
      title: "A transaction is not settled just because it traded",
      illustrative: true,
      steps: [
        "A buyer and seller agree to a trade on Tuesday.",
        "Post-trade processing identifies the obligations due under the applicable cycle.",
        "The securities and funds are delivered on the scheduled settlement date.",
      ],
      conclusion: "Execution creates a trade; settlement later completes the resulting obligations.",
    }],
  }),
  page("Identify the obligations created by a trade", [
    "A trade can be represented as linked obligations. In a simple purchase of shares for cash, one side is expected to deliver the agreed quantity of securities and the other to deliver the agreed payment. The contract, fees, taxes, accrued amounts, currency, and market rules can affect the complete amount. A classroom example can isolate a purchase price, but a real account statement may contain additional items that should not be confused with the core trade consideration.",
    "The buyer and seller should be identified from the trade record, but the participants visible to a customer may not be the only institutions involved in completing it. A broker can route or execute an order while another entity performs clearing, custody, payment, or recordkeeping functions. The customer should not infer the full operational chain merely from the app that displayed a confirmation. The chain depends on the security, venue, intermediaries, and settlement model.",
    "A post-trade record typically needs enough information to identify the instrument, side, quantity, price, trade date, settlement date, and relevant status or reference. The exact fields depend on the source. When comparing a confirmation with a later account record, check whether they use the same transaction identifier and whether the later record shows a posted, pending, reversed, or otherwise adjusted state. A matching amount without a matching identifier may refer to a different transaction.",
    "Trade matching and confirmation are controls that can help detect inconsistent details before settlement. An incorrect security identifier, quantity, price, or settlement instruction can create a dispute or delay. A confirmation documents selected trade details; it does not necessarily prove that every downstream obligation has completed. Keep the distinction between agreeing on what was traded and proving that what was due was ultimately delivered.",
  ], "For a hypothetical purchase, list the security, quantity, price, trade date, expected settlement date, cash obligation, and one field needed to match a later status record.", {
    tables: [{
      title: "Trade facts and post-trade status",
      headers: ["Record item", "Question it answers"],
      rows: [
        ["Instrument and quantity", "What security and amount were traded?"],
        ["Trade date and price", "When did execution occur and on what terms?"],
        ["Settlement date and status", "When are obligations due and what is their current state?"],
      ],
    }],
  }),
  page("Explain netting without confusing it with settlement", [
    "Netting combines eligible obligations according to an agreed process so that participants may have fewer or smaller amounts to deliver than if every transaction were settled separately. For example, a participant that buys and sells the same security in a period may have a net securities obligation after eligible transactions are compared. Whether a particular trade can be netted, how the calculation works, and when it becomes binding depend on the system rules and product.",
    "Netting changes the amount or number of obligations presented for settlement; it does not itself mean that securities and funds have moved. The participant can still owe a net delivery or payment, and that obligation must be completed under the settlement arrangement. A report that says “netted” should not be interpreted as “settled” unless the source explicitly defines the status that way.",
    "A central counterparty may interpose itself between original counterparties for cleared transactions, subject to its rules and legal framework. If it does, the original bilateral relationship is transformed according to that system's process. This can support multilateral risk management, but it also concentrates obligations and dependencies in the clearing infrastructure. Not every product or transaction uses a central counterparty, and a learner should not infer one from the presence of a broker.",
    "A simple netting example must state the eligible set, instrument, time horizon, and units. If a participant buys 100 shares and sells 60 eligible shares in the same defined netting process, an arithmetic net of 40 shares may be a useful illustration. The example does not prove that the trades qualify for actual netting or specify any cash, fees, collateral, or guarantee. Label the calculation as simplified and consult system rules for operational use.",
  ], "Using a hypothetical participant that buys 100 and sells 60 eligible shares, calculate the simplified net quantity and explain why it is not proof of completed settlement.", {
    examples: [{
      title: "A simplified net securities amount",
      illustrative: true,
      steps: [
        "Assume, only for the illustration, that both transactions qualify in one netting set.",
        "Purchases: 100 shares; sales: 60 shares.",
        "Simplified net position: 100 - 60 = 40 shares to receive.",
      ],
      conclusion: "The arithmetic illustrates netting; actual eligibility and settlement depend on system rules.",
    }],
  }),
  page("Read trade, clearing, and settlement statuses carefully", [
    "Statuses are meaningful only within the system that defines them. “Accepted,” “matched,” “cleared,” “pending,” “settled,” “failed,” and “reversed” can refer to distinct processing states. A broker's interface may show customer-facing language that is not identical to an infrastructure message. Read the field definitions and do not assume that a status with a familiar label has the same finality everywhere.",
    "A transaction can be confirmed to a customer while downstream settlement remains pending. It can also be partially processed, corrected, or subject to an exception. A reliable timeline preserves both event time and status time when available. If a status changes, record the sequence rather than overwriting the earlier record. This allows an analyst to distinguish a temporary processing delay from an unresolved failure or an account-level adjustment.",
    "A settlement record should be evaluated against the actual obligations and expected date. Did the specified quantity of securities move? Was the corresponding payment delivered? Did the system mark the transfer final or are there conditions or reversals? The answers depend on the settlement service. The Federal Reserve's Fedwire Securities Service, for example, describes final and irrevocable transfers in its own service context; that statement should not be generalized to every system or asset.",
    "Operational reconciliation compares expected and recorded obligations using consistent identifiers and units. Differences can arise from fees, netting, corporate actions, currency conversion, corrections, or timing. Record the discrepancy and investigate its source instead of forcing the values to match. A robust reconciliation process distinguishes a confirmed exception from a mere display mismatch and escalates unresolved items according to the responsible institution's procedures.",
  ], "Create a status timeline for an imagined trade that is confirmed Tuesday, pending Wednesday morning, and later marked settled; identify the event that supports the final claim.", {
    definitions: [
      { term: "Trade confirmation", explanation: "A record of trade details; it is not automatically proof that settlement has completed." },
      { term: "Reconciliation", explanation: "A comparison of expected and recorded details to identify and resolve differences." },
    ],
  }),
  page("Map the full post-trade lifecycle", [
    "A lifecycle map follows one transaction from order through final records. Start with the customer's instruction, show routing and execution, then note confirmation, clearing or other obligation-processing steps, settlement, and the resulting account or custody record. Some steps may be combined, automated, outsourced, or performed by the same firm. The map is a way to ask who performs each function, not an assertion that all markets use an identical sequence.",
    "For every handoff, identify the information or asset passed, the sending and receiving party, the expected time, and the evidence of completion. A break in an identifier or instruction can cause downstream problems even when the execution itself was valid. A diagram that records handoffs can help distinguish market risk from operational risk and reveal where a customer or intermediary needs a status update.",
    "Include exception paths in the map. A mismatch can require repair; a funding shortfall can delay payment; a securities delivery issue can prevent completion; and a system outage can interrupt a normal process. Exception handling is not an optional footnote: it determines how pending obligations are managed. Keep a normal path and an exception path separate so the expected lifecycle is understandable without hiding operational contingencies.",
    "No single lifecycle diagram should imply that one intermediary guarantees every stage. A broker, clearing organization, custodian, depository, settlement bank, and market operator can have distinct roles and responsibilities. The legal relationship and service agreement matter. For a real dispute, account records and the responsible provider's explanation are more relevant than a generic diagram. The educational map should state its product and jurisdiction scope and direct readers to current official requirements.",
  ], "Draw a lifecycle for a hypothetical exchange-traded share and label one organization or system that may perform each post-trade function, while marking the architecture as illustrative.", {
    tables: [{
      title: "Lifecycle checkpoints",
      headers: ["Stage", "Evidence to retain", "Question"],
      rows: [
        ["Execution", "Trade record", "What was agreed and when?"],
        ["Post-trade processing", "Matched or obligation record", "What must each side deliver?"],
        ["Settlement and account update", "Final transfer and account record", "Were both obligations completed?"],
      ],
    }],
  }),
], [
  choice("What is settlement?", "Completion of the relevant delivery and payment obligations", ["The original order entry", "A price quote", "A chart update"], "Settlement is the completion of obligations after the trade is executed and processed."),
  choice("What does trade date T usually identify?", "The date the transaction is executed under the applicable convention", ["The date all obligations always complete", "A universal calendar date across markets", "The date an account is opened"], "Trade date and settlement date are distinct concepts."),
  choice("Does netting itself move securities or funds?", "No; netting calculates obligations that still require settlement", ["Yes, it always completes delivery", "Only if the buyer sees a confirmation", "Yes, without any system"], "Netting changes obligations but does not itself prove their transfer."),
  choice("What does a trade confirmation establish by itself?", "Selected details of the trade", ["Final settlement in every system", "That a security is risk-free", "That all fees are zero"], "Confirmation and final settlement are separate records and events."),
  choice("Why check status definitions?", "Processing labels can have system-specific meanings", ["Every system uses identical status semantics", "Statuses identify participant motives", "A label guarantees legal finality"], "Statuses need to be interpreted using the source's definitions."),
  choice("What is the simplified net of 100 shares bought and 60 sold?", "40 shares to receive, assuming both qualify in one netting set", ["160 shares to receive", "60 shares to deliver", "No position can be calculated"], "100 less 60 gives a simplified net receipt, subject to the stated assumption."),
  choice("Does every trade use a central counterparty?", "No; clearing arrangements vary by product and market", ["Yes, by definition", "Only when the account is online", "Only if the trade is confirmed"], "A CCP is used in some arrangements, not universally."),
  choice("What evidence supports a settlement claim?", "Records of the relevant completed transfers under the system's rules", ["An order ticket alone", "A quote screenshot", "A market commentary"], "Settlement requires evidence tied to the obligations and applicable system."),
  choice("Why preserve a status timeline?", "It shows processing changes and helps resolve exceptions", ["It guarantees no failures", "It replaces source definitions", "It creates a new trade"], "A timeline allows status history and event sequence to be reviewed."),
  choice("What is a lifecycle map for?", "Showing functions, handoffs, and evidence in a specified arrangement", ["Proving all markets use one structure", "Predicting security prices", "Certifying a participant"], "Maps explain an architecture and should be bounded to their scope."),
]);

const cycleLesson = makeLesson(2, [
  page("Define T and the settlement date", [
    "Settlement-cycle notation counts eligible business days from the trade date. T identifies the trade date under the applicable market convention; T+1 generally means the next business day after that date, not simply the next calendar date. A weekend or market holiday can change the calendar date on which the next business day falls. The instrument, jurisdiction, and rule determine which cycle applies, so notation should always be tied to a source and product.",
    "FINRA's investor guidance distinguishes the execution date from the settlement date and describes the U.S. T+1 standard for most securities transactions. The guidance also identifies categories of transactions covered and notes that the standard is not a universal rule for every product or market. A learner should cite the current official explanation and verify any product-specific exception before applying the timeline operationally.",
    "The interval between trade date and settlement date is not idle time. Brokers, clearing systems, custodians, banks, and investors may need to confirm details, arrange funds or securities, manage exceptions, and update records. A shorter cycle compresses the time available for these tasks. The exact operations vary, but the general lesson is that cycle length affects both liquidity needs and operational readiness.",
    "A settlement date should be computed from the trade date and the applicable calendar, not guessed from a weekday rule alone. Calendars can include exchange holidays, banking holidays, and market-specific schedules. Cross-border transactions may involve different local calendars or cutoffs. The analyst should state which calendar controls and whether time-of-day or trade-date conventions affect the assignment of T.",
  ], "For a hypothetical U.S. stock trade executed Tuesday before 8 p.m. Eastern Time with no holiday, identify the trade date and general T+1 settlement date; state the assumption.", {
    examples: [{
      title: "A simple T+1 calendar example",
      illustrative: true,
      steps: [
        "Assume an eligible U.S. securities transaction occurs Tuesday at 2 p.m. Eastern Time.",
        "Tuesday is T under the stated convention.",
        "If Wednesday is a business day and no special rule applies, the general T+1 date is Wednesday.",
      ],
      conclusion: "The example is conditional; product rules, calendars, and trade-date conventions must be checked.",
    }],
  }),
  page("Count business days rather than calendar days", [
    "A settlement cycle measured in business days does not count every intervening calendar date as a settlement day. If a trade occurs immediately before a weekend, the next business day may be Monday, subject to the relevant holiday calendar and instrument rules. This is why a verbal shortcut such as “tomorrow” can be misleading. Write the actual date and calendar assumption rather than relying only on T+ notation.",
    "Holidays can differ among markets, banks, and countries. A securities market may be closed while a payment service or another jurisdiction operates on a different schedule. A cross-border transaction can therefore require coordination across calendars. The settlement date shown by a broker or market infrastructure should be checked against the governing rules and service calendars; a generic calendar calculation may not be sufficient.",
    "Time-of-day conventions can affect which trade date applies. FINRA's current investor article explains a U.S. trade-date convention related to extended trading and gives examples around an 8 p.m. Eastern boundary. That convention is tied to the described U.S. context and should not be imported into another product or jurisdiction. When an example concerns a trade near a cutoff, state the time zone, applicable rule, and source date.",
    "A calendar worksheet should include trade timestamp, time zone, assigned trade date, market and bank holidays, cycle rule, and expected settlement date. It should also note whether the source date is estimated, scheduled, or confirmed. This is especially important around weekends, holidays, and special trading schedules. Retaining the assumptions makes a date calculation reproducible and helps identify whether a mismatch is arithmetic or a rule interpretation issue.",
  ], "Calculate a hypothetical T+1 date for a Thursday trade when Friday is a business day, then recalculate if Friday is a market holiday.", {
    tables: [{
      title: "Calendar inputs for a settlement date",
      headers: ["Input", "Why it matters"],
      rows: [
        ["Trade timestamp and timezone", "May determine the assigned trade date near a cutoff."],
        ["Applicable business calendar", "Determines which dates count in the cycle."],
        ["Instrument and jurisdiction", "Identify the governing settlement convention."],
      ],
    }],
  }),
  page("Distinguish standard cycles from exceptions", [
    "A stated standard cycle applies only within its defined scope. FINRA describes T+1 for most securities transactions and lists categories such as stocks, bonds, options, municipal securities, exchange-traded funds, certain mutual funds, U.S. government securities, and exchange-traded limited partnerships. The wording “most” and the listed qualifications matter: a reader should not assume that every instrument, transaction, or fund uses the same date convention.",
    "Products can have specialized settlement arrangements, including transactions that settle on a different schedule or require additional steps. Foreign securities, certain fund transactions, private securities, derivatives, and digital assets can involve distinct rules and intermediaries. Even where a standard cycle exists, corporate actions, financing arrangements, or corrections may affect what a customer sees. Verify the product's current documentation instead of extrapolating from a familiar common-stock example.",
    "A bilateral agreement or market practice may specify terms, but that does not make the terms universal. The parties' contract, market rules, and regulatory requirements all matter. If a transaction has a negotiated settlement date, record the agreed term and check how the system processes it. Do not change the expected date in an analysis merely to make it fit the standard-cycle assumption.",
    "When comparing settlement performance, classify transactions by product and cycle before summarizing. Mixing T+1 and other schedules can make an apparent delay look like a failure when the date was expected, or hide a real exception when the wrong rule was applied. Report the rule used for each group and the number of records that could not be classified. Unknown classification should remain unknown, not be assigned to the most common category by default.",
  ], "Select three hypothetical instrument types and state what authoritative source or provider documentation you would consult to verify each cycle.", {
    definitions: [
      { term: "Standard cycle", explanation: "The generally applicable settlement interval for a defined class of transactions under a stated rule." },
      { term: "Exception", explanation: "A transaction or product whose settlement terms differ from the stated standard and require separate verification." },
    ],
  }),
  page("Plan funding and securities delivery", [
    "A buyer and seller have complementary settlement responsibilities. The buyer needs to provide the required funds under the applicable account terms, while the seller or its intermediary must deliver the required security. FINRA's investor guidance explains these general obligations for U.S. securities under T+1. The precise timing and process may depend on the broker, account type, payment method, security, and market rules.",
    "A payment instruction initiated is not always the same as funds received and available for settlement. FINRA cautions that initiating an ACH transfer may not satisfy a payment requirement if the funds have not posted to the brokerage firm's bank account by the required date. This example shows why settlement readiness must be assessed using actual availability and provider requirements, not only a pending transfer screen.",
    "Securities may be held electronically through a broker or intermediary rather than delivered as a paper certificate. The investor may not personally transmit the security, but the account arrangement still has delivery obligations. Electronic custody simplifies some steps but does not erase the need to identify the security, confirm the account position, and meet the scheduled delivery. The responsible intermediary's procedures and current account terms should be checked.",
    "A practical readiness check identifies amount due, currency, funding source, availability date, security quantity, custody location, and any cutoff. If an item is unavailable, the next step is to contact the responsible provider and understand the exception process. Do not assume that an app balance equals settled cash, or that a displayed holding is free of restrictions. Labels vary by firm and jurisdiction, so confirm their meaning before making an operational decision.",
  ], "Create a buyer-side checklist for a hypothetical T+1 stock purchase, distinguishing an initiated payment from funds confirmed available.", {
    examples: [{
      title: "Funding readiness check",
      illustrative: true,
      steps: [
        "Identify the trade's settlement date and required cash amount.",
        "Confirm the payment method and the provider's posting cutoff.",
        "Verify that funds are received and available by the required date.",
      ],
      conclusion: "A pending payment instruction is not proof that settlement funds are available.",
    }],
  }),
  page("Compare cycles across products and jurisdictions", [
    "The T+1 example is rooted in the U.S. securities context described by FINRA. Other jurisdictions may use different standard cycles, calendars, payment systems, and custody arrangements. A global portfolio can therefore contain transactions with different expected settlement dates even when the trade date is the same. Always identify where the instrument trades, which legal and operational arrangements apply, and whether a cross-border leg introduces a separate timeline.",
    "A single transaction can involve several parties and time zones. A broker may route an order in one market, a clearing entity may process obligations, a custodian may hold the asset, and a settlement bank may transfer cash. Cutoffs can differ. This creates operational dependencies that are not visible in the ticker or trade price alone. A robust plan treats the complete chain as relevant without assuming every service uses the same calendar or timestamp convention.",
    "Comparing markets requires normalized definitions but not forced uniformity. Record trade date, settlement date, cycle notation, calendar, currency, and source for each market. If the settlement status field differs between providers, explain the difference before aggregating. A portfolio report can show both local dates and a normalized view, but it should preserve local-market context so cross-border timing is not obscured.",
    "Rules and industry practices can change. FINRA's settlement-cycle article is dated and describes the U.S. move to T+1, while its current version also includes later operational context. A learning resource should cite the source and access date, then advise checking current rules when the question concerns a live transaction. A static course paragraph is not a substitute for an up-to-date broker or regulator instruction.",
  ], "Build a comparison table for two fictional markets with different settlement cycles; list the fields required before comparing their dates.", {
    definitions: [
      { term: "Settlement calendar", explanation: "The applicable business-day schedule used to determine when a settlement obligation is due." },
      { term: "Cross-border settlement", explanation: "Settlement involving more than one jurisdiction, currency, intermediary, or local operating calendar." },
    ],
  }),
], [
  choice("What does T+1 generally mean in the cited U.S. context?", "Settlement on the next business day after the trade date", ["Settlement one calendar month later", "Execution one day after settlement", "A universal rule for every asset"], "FINRA describes T+1 as next-business-day settlement for most U.S. securities transactions."),
  choice("Does T+1 always mean the next calendar day?", "No; weekends and applicable holidays affect business-day counting", ["Yes, for every market", "Only for bonds", "Only when the broker is open"], "T+1 counts business days under the applicable calendar."),
  choice("What does a settlement date identify?", "The date obligations are scheduled to be completed under applicable rules", ["The time a quote is displayed", "The day an investor opened an account", "A guaranteed price"], "Settlement date differs from trade date and follows the governing cycle."),
  choice("What should be checked for a product-specific settlement cycle?", "Current authoritative rules and provider documentation", ["A generic weekday calculator only", "A social media post", "A different asset's cycle"], "Product and jurisdiction can affect the applicable settlement convention."),
  choice("Why may a pending ACH not satisfy a payment deadline?", "The funds may not yet be posted and available", ["ACH is always prohibited", "The trade date is irrelevant", "A quote is not a payment"], "FINRA notes that initiating a transfer does not itself establish that funds arrived."),
  choice("How can a holiday affect T+1?", "It can shift the next business day and settlement date", ["It makes the trade invalid", "It changes the agreed price", "It always cancels the transaction"], "Business-day calendars affect the date counted as T+1."),
  choice("What is the right approach when an instrument's cycle is unknown?", "Classify it as unknown until verified from a relevant source", ["Assume the most common cycle", "Treat it as same-day", "Ignore the settlement date"], "Avoid assigning a default without evidence."),
  choice("Why record time zone near a cutoff?", "The time convention may affect which trade date applies", ["It determines the instrument's value", "It removes all exceptions", "It proves payment finality"], "Trade-date conventions can depend on time and timezone."),
  choice("What is useful for cross-market comparison?", "Record each market's cycle, calendar, currency, and source", ["Force every market into one cycle", "Compare dates without calendars", "Omit local conventions"], "Comparable analysis requires explicit local rules and calendars."),
  choice("What should a learner do before a live settlement decision?", "Check current rules and the responsible provider's requirements", ["Rely only on a static lesson", "Assume all accounts work alike", "Use an old date without verification"], "Educational material does not replace current operational guidance."),
]);

const settlementMechanicsLesson = makeLesson(3, [
  page("Understand delivery versus payment", [
    "Delivery versus payment, often abbreviated DVP, links the transfer of a security with the related payment under a settlement arrangement. The objective is to reduce the risk that one side delivers while the corresponding payment is not completed. The precise legal and operational design depends on the system. The Federal Reserve describes DVP in the context of its Fedwire Securities Service, which handles eligible U.S. government and certain other securities.",
    "DVP is an arrangement, not a guarantee that every transaction across every market is risk-free. Participants must still meet their obligations, systems must be available, instructions must be correct, and the applicable service rules determine when a transfer becomes final. A learner should identify the service and its terms before describing the protection. A payment leg and a securities leg can have different records and operational paths even when linked.",
    "The phrase “against payment” distinguishes a transfer in which securities and funds are exchanged from a free-of-payment delivery in which securities move without a simultaneous payment leg in that transfer. Free-of-payment movements may be appropriate for certain purposes, but they have different exposure and should not be treated as equivalent to DVP. The transaction's purpose and contract determine which arrangement is appropriate.",
    "A DVP record should be checked for security identifier, quantity, cash amount, currency, counterparties or participant accounts, settlement date, and status. If the system reports that both legs completed and became final under its rules, the analyst can make a bounded finality statement. If only one leg's status is supplied, the analyst should not infer the other. The source's definitions determine whether the message means submitted, matched, completed, or irrevocable.",
  ], "Explain how DVP links security delivery and payment in one fictional transaction, and name two fields needed to reconcile both legs.", {
    definitions: [
      { term: "Delivery versus payment", explanation: "A settlement arrangement that links securities delivery to the related payment under the system's rules." },
      { term: "Finality", explanation: "The point at which a transfer is considered complete and irrevocable under the applicable system and legal framework." },
    ],
    examples: [{
      title: "Linked cash and security legs",
      illustrative: true,
      steps: [
        "A participant is due to receive 100 shares and deliver $2,500.",
        "The settlement service processes the securities and payment legs under its DVP rules.",
        "The final status is checked for both legs and the relevant service definition.",
      ],
      conclusion: "The linkage reduces principal-risk exposure in the defined arrangement but does not remove every operational or participant risk.",
    }],
  }),
  page("Distinguish gross and net settlement", [
    "Gross settlement processes obligations individually, while net settlement combines eligible obligations into net amounts under a defined process. The distinction concerns how obligations are calculated and processed, not whether the transaction is valid. Gross processing can require more frequent or larger individual transfers; netting can reduce the number or value of transfers but leaves participants with obligations to meet under the system's rules.",
    "Netting can create operational and liquidity efficiencies, but it introduces dependencies on the netting set, timing, participant records, and the system's rules. A participant may owe a net amount even if its gross activity included both purchases and sales. If the system's eligibility or calculation is not known, an analyst should not construct a net amount from unrelated rows and label it a settlement obligation.",
    "Gross and net arrangements can coexist across markets or within different stages of a process. Payment may be netted while securities are processed under another arrangement, or a service may use distinct models for different instruments. Consult the infrastructure's rules rather than assuming that a market is wholly gross or wholly net. The arrangement can have implications for liquidity, exposures, and failure management.",
    "A classroom calculation should make its assumptions explicit. If all trades in a defined set qualify, arithmetic can show how gross obligations offset. For example, a participant that owes $10,000 and is due $7,000 could have a simplified net cash obligation of $3,000, assuming the system permits that netting. This is not a claim about a real account or settlement service. Fees, collateral, timing, and legal enforceability are outside the simplified calculation unless stated.",
  ], "Calculate the simplified net of a $10,000 payment due and $7,000 receivable, then list two assumptions needed before calling it an actual settlement obligation.", {
    tables: [{
      title: "Gross and net concepts",
      headers: ["Approach", "Simplified description", "Question to verify"],
      rows: [
        ["Gross", "Process individual obligations", "Which transactions are processed separately?"],
        ["Net", "Offset eligible obligations into a net amount", "What rules define the netting set and enforceability?"],
      ],
    }],
  }),
  page("Analyze settlement exposure and liquidity needs", [
    "Settlement risk includes the possibility that an expected transfer does not complete as scheduled or that one party incurs loss while waiting for the other leg. The type and magnitude of exposure depend on the product, system, legal arrangements, timing, and safeguards. DVP is designed to link delivery and payment in specified systems, but it does not eliminate every risk associated with participant default, operations, liquidity, cyber events, or legal uncertainty.",
    "Liquidity risk concerns the ability to make required payments or deliveries when due, even if a participant may ultimately have sufficient resources. A firm can face a timing shortfall because incoming funds arrive after outgoing obligations are due. Netting may reduce gross transfers but can still produce a concentrated payment deadline. Risk analysis should therefore examine intraday timing, funding sources, collateral, and contingency arrangements where relevant.",
    "A central counterparty can manage certain exposures through membership standards, margin, default resources, and procedures defined by its rules. These mechanisms do not make a CCP failure impossible or remove the need to assess concentration and interdependencies. The BIS-CPMI and IOSCO Principles for Financial Market Infrastructures discuss standards for payment, clearing, and settlement systems, including central counterparties. The principles are a framework, not a guarantee about any specific institution's performance.",
    "Risk analysis should separate credit, liquidity, operational, legal, custody, and technology concerns. A participant may have enough assets overall but still miss a deadline because an instruction is wrong or a system is unavailable. Conversely, an operational delay may create liquidity pressure. Map the risk to the point in the lifecycle where it arises and identify the evidence or control that addresses it. Avoid using “settlement risk” as an undifferentiated label for every post-trade problem.",
  ], "For a hypothetical participant expecting $5 million inbound before a $4 million payment deadline, list the timing evidence needed to assess liquidity risk without assuming the incoming transfer will arrive.", {
    definitions: [
      { term: "Settlement risk", explanation: "The risk that a transfer or related obligation does not complete as expected under the settlement arrangement." },
      { term: "Liquidity risk", explanation: "The risk that an entity cannot meet a payment or delivery when due, even if it may have resources over a longer horizon." },
    ],
  }),
  page("Recognize fails, repairs, and exception handling", [
    "A settlement fail occurs when a scheduled delivery or payment is not completed as expected, according to the relevant system or market definition. A late status message is not automatically a fail; nor does a pending record prove that an obligation will fail. Use the source's status terms, scheduled date, and final event records to classify the outcome. The reason might involve insufficient securities, funding, mismatched instructions, operational outages, or other circumstances.",
    "A repair process can correct details such as an identifier, account, quantity, or instruction, but a repair does not erase the original record. Preserve the sequence: original instruction, detected exception, correction, resubmission, and final status. This makes it possible to measure how long an issue remained unresolved and to distinguish a control that caught an error from a system that failed to process a valid instruction.",
    "A contingency plan should identify responsible contacts, escalation timing, alternate communication channels, and controls for avoiding duplicate instructions. During an outage, blindly resubmitting an instruction can create duplication if the original status is uncertain. Verify whether the first message was accepted, rejected, or still pending before acting. Procedures differ by provider and should be sourced from current official instructions rather than inferred from a generic lesson.",
    "Exceptions should be categorized without implying blame. A matched trade can fail to settle for different reasons, and the available records may not identify which party or system caused the issue. Describe the observed status and evidence, then identify what would be needed to assign a cause. An operational review should preserve data access controls and avoid exposing customer details beyond those who need them to resolve the matter.",
  ], "Create an exception timeline for a fictional unmatched settlement instruction, including the original record, investigation, correction, and confirmation steps.", {
    examples: [{
      title: "A controlled repair sequence",
      illustrative: true,
      steps: [
        "An instruction is submitted and remains unmatched at the expected checkpoint.",
        "The operations team compares instrument, quantity, account, and reference fields.",
        "A verified correction is submitted and tracked to its final status.",
      ],
      conclusion: "Keep the original event and repair history so the cause and duration remain auditable.",
    }],
  }),
  page("Interpret finality within the service that defines it", [
    "Finality concerns when a transfer is considered complete and irrevocable under applicable rules and law. It is not a generic label that can be assigned from a user-interface status without checking the service definition. The Federal Reserve states that Fedwire Securities transfers and related funds, when applicable, are final and irrevocable when made within that service. That description is scoped to the Fedwire service and should not be generalized to all securities or payment systems.",
    "A settlement system may distinguish instruction receipt, validation, matching, processing, completion, and finality. These statuses can occur at different times. Record which event a timestamp represents and whether a transfer can still be reversed or corrected under the governing rules. If the interface omits these distinctions, seek the official product documentation or provider's explanation before making a legal or operational claim.",
    "Finality reduces certain uncertainties but does not mean that every related account, custody, tax, or corporate-action record is instantly updated everywhere. Reconciliation and downstream posting can continue after an infrastructure transfer. A customer-facing balance may therefore display a pending or updated state at a different time from the settlement service. State which layer is being described: infrastructure settlement, intermediary books, or customer interface.",
    "When comparing systems, ask about settlement asset, timing, irrevocability, reversibility, and legal framework. A transfer of securities against central-bank money differs from a transfer involving commercial bank money or a different settlement asset. The settlement arrangement should be described using the relevant system's disclosure. Do not infer the nature of the asset or finality from a ticker symbol or the phrase “settled” alone.",
  ], "Write a bounded finality statement for a fictional transfer when the service confirms completion but the broker account display has not updated.", {
    tables: [{
      title: "Layers of post-trade evidence",
      headers: ["Layer", "Possible evidence", "What not to infer automatically"],
      rows: [
        ["Settlement infrastructure", "Service completion message", "That every customer-facing book updated simultaneously."],
        ["Intermediary records", "Broker or custodian posting", "That the infrastructure event was legally final without the service definition."],
        ["Customer interface", "Account display", "That a pending display means the underlying transfer failed."],
      ],
    }],
  }),
], [
  choice("What does DVP link?", "Securities delivery and the related payment under a system's rules", ["An order and a chart", "A quote and a forecast", "Two unrelated account balances"], "DVP links the security and payment legs in a defined settlement arrangement."),
  choice("What does gross settlement generally process?", "Individual obligations separately", ["Only net values", "Only orders", "Every obligation as canceled"], "Gross settlement processes obligations individually under the relevant arrangement."),
  choice("What does net settlement do?", "Offsets eligible obligations into net amounts", ["Guarantees all payments arrive", "Removes the need for settlement", "Changes the trade price"], "Netting changes the amount due but still leaves a settlement obligation."),
  choice("Does DVP remove every settlement risk?", "No; other participant, liquidity, operational, legal, and system risks remain", ["Yes, completely", "Only if a broker confirms", "It eliminates the need for records"], "DVP addresses linked delivery/payment exposure in scope but is not risk-free."),
  choice("What is a settlement fail?", "A scheduled obligation not completed as expected under the relevant definition", ["Any pending screen", "A quote change", "A canceled order before execution"], "A fail classification relies on the applicable status definition and due date."),
  choice("What should be preserved during a repair?", "The original instruction and the full correction history", ["Only the latest display", "No audit record", "Only a verbal explanation"], "A complete history helps establish what happened and when."),
  choice("What does finality depend on?", "The applicable service rules and legal framework", ["A familiar interface label alone", "A trade confirmation only", "The security's price"], "Finality is defined by the relevant system and law."),
  choice("Can a CCP guarantee all market outcomes?", "No; it manages specified risks under rules but remains a critical dependency", ["Yes, by definition", "Only during T+1", "Only for online accounts"], "A CCP's risk controls do not make failure or interdependency risk impossible."),
  choice("What is liquidity risk in settlement?", "Inability to meet a payment or delivery when due", ["Any price decline", "A delayed chart", "A change to the issuer"], "Liquidity risk concerns timing of required obligations."),
  choice("Why scope a finality claim to Fedwire?", "Its finality description applies to that service, not every system", ["Fedwire settles all securities", "No other settlement system exists", "Finality is unrelated to services"], "Official statements should not be generalized beyond their stated scope."),
]);

const participantsLesson = makeLesson(4, [
  page("Distinguish executing and clearing brokers", [
    "A broker that accepts or routes an order may perform execution-related services, while another firm can perform clearing or custody functions. Some organizations combine multiple roles; others use correspondent arrangements. The label shown to a customer does not automatically reveal which legal entity performs each task. To map an actual relationship, review account disclosures, trade confirmations, service agreements, and the firm's current explanation.",
    "An executing broker handles an order's path to a trading venue or counterparty, subject to its routing arrangements and applicable rules. A clearing firm may process post-trade obligations, maintain records, or coordinate settlement for one or more introducing or executing firms. These are general functional descriptions, not legal conclusions about a particular provider. Roles and responsibilities depend on agreements, regulation, and market infrastructure.",
    "A customer may interact with one brand while several entities support the transaction. This operational chain can include an introducing firm, carrying firm, executing venue, clearing organization, custodian, depository, and payment bank. The chain is not necessarily identical for every asset or account. A clear map should identify each entity's function and the source supporting that identification rather than assigning a role based on a company name alone.",
    "When a transaction has a problem, knowing which entity owns each function helps route questions. A trade-price dispute may concern execution records; a position discrepancy may involve custody or account books; a late cash movement may involve a payment provider or settlement process. The customer should use the provider's formal support and dispute channels. An educational role map is not a determination of legal liability.",
  ], "Draw a two-firm example where one firm executes and another clears; label the evidence you would need to confirm each role.", {
    definitions: [
      { term: "Executing broker", explanation: "A broker performing order-handling or execution functions under its arrangements and applicable rules." },
      { term: "Clearing firm", explanation: "An entity performing specified post-trade processing or clearing services, according to its agreements and system rules." },
    ],
  }),
  page("Explain the conditional role of a central counterparty", [
    "A central counterparty, or CCP, can interpose itself between counterparties for transactions that it clears. The CCP's rules define how this occurs, the obligations it assumes, membership conditions, margin, default management, and other risk controls. The arrangement can reduce bilateral exposures among participants, but it concentrates important functions and dependencies in the CCP. Not all transactions are centrally cleared, and a CCP should not be assumed simply because a security trades on an exchange.",
    "The BIS-CPMI and IOSCO Principles for Financial Market Infrastructures set international standards for relevant infrastructures, including central counterparties. These principles address risk management and resilience at a framework level. They are not a guarantee that any institution will never fail, nor do they identify the legal terms for an individual customer's transaction. For a specific market, consult the infrastructure's own rulebook, disclosures, and relevant regulatory materials.",
    "A CCP's financial resources and procedures are designed for defined scenarios and member obligations. Margin and default resources can help manage losses and liquidity needs, but they have limits and depend on models, collateral, governance, and orderly operations. A risk assessment should consider concentration, correlated member exposures, liquidity demands, and links to banks, custodians, and settlement systems. Avoid reducing the analysis to “the CCP guarantees it.”",
    "If a CCP is involved, an analyst should identify what transaction types are eligible, when the clearing relationship becomes effective, how positions are recorded, and what happens after a member default. The precise answers are rule-specific. The educational point is to distinguish bilateral exposure from centrally managed obligations and to recognize that risk is transformed rather than erased.",
  ], "Create a role map for a centrally cleared hypothetical transaction and list two questions that must be answered from the CCP's rules.", {
    examples: [{
      title: "Conditional CCP interposition",
      illustrative: true,
      steps: [
        "Two participants execute an eligible transaction.",
        "The applicable clearing service applies its rule-defined process to the transaction.",
        "Participants manage resulting obligations under the service's membership, margin, and settlement rules.",
      ],
      conclusion: "The process depends on the specific service and is not universal to every trade.",
    }],
  }),
  page("Separate depositories, custodians, and transfer agents", [
    "A central securities depository, or CSD, maintains securities accounts or supports securities transfers for participating institutions, subject to its rules and jurisdiction. A custodian safeguards assets or maintains records for clients under a service relationship. A transfer agent maintains issuer or shareholder records for certain securities and corporate actions. The functions can interact, but the terms are not interchangeable. In some markets an organization may perform multiple functions; in others they are separated.",
    "The investor-facing account is often an intermediary record rather than a direct view into every infrastructure layer. A customer may see a beneficial position recorded by a broker or custodian while securities are held or transferred through a depository arrangement. The legal form, nominee structure, and investor rights vary. Do not infer direct registration or ownership mechanics from a mobile-app display; verify the account documents and jurisdictional framework.",
    "Custody and settlement are related but distinct. A custodian can hold assets and maintain records, while settlement infrastructure processes transfers between participants. A successful transfer at one layer may require later account updates at another. When reconciling positions, identify which book is being read, the as-of time, and whether the quantity is settled, pending, pledged, or otherwise restricted. Field definitions matter.",
    "A transfer agent may record ownership or administer issuer-related records, but it is not automatically the broker, trading venue, or settlement bank. The issuer, security type, and local rules determine whether the role is present. For a specific security, consult its official documentation and the relevant provider. A functional map should distinguish who holds, who records, who transfers, and who communicates with the investor.",
  ], "Choose a hypothetical electronic shareholding and identify one question for a custodian, one for a depository, and one for a transfer agent.", {
    tables: [{
      title: "Related but distinct infrastructure roles",
      headers: ["Function", "General role", "Scope check"],
      rows: [
        ["Depository", "Supports securities accounts or transfers for participants", "Which system and participants are covered?"],
        ["Custodian", "Safeguards assets or maintains client-facing records", "Which account and legal arrangement apply?"],
        ["Transfer agent", "Maintains issuer/shareholder records for relevant securities", "Is this entity appointed for the instrument?"],
      ],
    }],
  }),
  page("Identify settlement banks and payment systems", [
    "A settlement bank or payment system supports the movement of money associated with transactions, according to its access and settlement rules. The cash leg may use central-bank money, commercial bank money, or another defined settlement asset. The choice affects participants, timing, credit exposure, liquidity, and finality. Do not assume that every securities settlement uses the same payment asset or that a bank shown in an account interface is the settlement agent.",
    "The Federal Reserve's Fedwire Securities Service processes eligible securities transfers and related funds, and describes finality for transfers in its service context. It also states that most transfers involve simultaneous payment for securities, known as delivery versus payment, while some securities may be transferred free of payment. This example demonstrates a particular service; it should not be generalized to all U.S. or international settlement systems.",
    "Payment messages have their own fields, timestamps, and status meanings. A payment instruction can be created, submitted, accepted, queued, rejected, or completed depending on the system. The securities record may use a separate reference. To reconcile the two legs, use unique identifiers or documented matching fields and the applicable processing sequence. Similar amounts alone do not prove that two messages refer to the same transaction.",
    "Liquidity planning requires attention to when funds are available and when they are required. A participant can be solvent but unable to make a payment at the required time. Payment-system cutoffs, bank holidays, intraday credit, and operational outages can affect the cash leg. A good process identifies funding sources and escalation steps in advance and uses current service documentation for real transactions.",
  ], "Compare a hypothetical DVP cash leg settled in central-bank money with one settled through a commercial bank arrangement; list the questions needed to characterize each accurately.", {
    definitions: [
      { term: "Settlement asset", explanation: "The form of money or claim used to discharge a payment obligation in a settlement system." },
      { term: "Payment system", explanation: "A set of arrangements and rules through which payment instructions and funds are processed." },
    ],
  }),
  page("Map responsibility without assuming a single guarantor", [
    "A complex transaction can depend on multiple organizations, each with a defined function and its own rules. A broker may owe customer-facing duties, a clearing entity may manage post-trade obligations, a depository may support securities records, a custodian may maintain client positions, and a bank or payment system may move funds. The exact chain varies. A participant's responsibility should be established from contracts, disclosures, rules, and applicable law, not inferred from a diagram.",
    "Financial market infrastructures are interdependent. A participant can rely on a CCP, CSD, payment system, custodian, telecom provider, and other services. An outage or default at one point can affect downstream processes. The BIS-CPMI and IOSCO principles emphasize that infrastructure resilience and risk management concern entire systems and connections. An analyst should therefore identify critical dependencies rather than assume that one institution removes all risk from the chain.",
    "Operational responsibility and legal liability are not identical. A firm may perform a task without being responsible for every downstream outcome, and agreements can allocate duties differently. If an exception occurs, preserve facts first: what instruction was sent, by whom, at what time, which system accepted it, and which status was returned. Avoid assigning fault until relevant evidence and rules are reviewed by qualified personnel.",
    "A responsibility matrix can name each function, accountable party, supporting record, expected timing, escalation contact, and fallback. The matrix should be reviewed when providers, securities, or settlement arrangements change. It is especially useful for an institutional operations team, but a consumer can also use a simplified version to know which provider to contact. It should never be represented as a legal opinion or a guarantee of performance.",
  ], "Build a responsibility matrix for a hypothetical trade with a broker, CCP, depository, custodian, and settlement bank; add one unresolved question for each.", {
    examples: [{
      title: "Responsibility matrix fields",
      illustrative: true,
      steps: [
        "List each entity and the function it is documented to perform.",
        "Attach the record or status used to verify that function.",
        "Name the escalation route and fallback for an unresolved exception.",
      ],
      conclusion: "A matrix clarifies dependencies but does not itself determine legal liability.",
    }],
  }),
], [
  choice("Can the executing and clearing broker be different firms?", "Yes; firms may divide execution and post-trade functions", ["No, never", "Only for government bonds", "Only if there is no settlement"], "Different firms can perform execution and clearing functions under their arrangements."),
  choice("When does a CCP interpose itself?", "For transactions eligible under its specific rules and process", ["For every security trade automatically", "Only after a customer complains", "Whenever a quote appears"], "CCP involvement is governed by the relevant service's rules."),
  choice("What do CPMI-IOSCO principles provide?", "International standards for relevant financial market infrastructures", ["A guarantee against all defaults", "A customer-specific contract", "A universal settlement date"], "The principles are standards, not guarantees or individual contracts."),
  choice("What is a custodian's general function?", "Safeguarding assets or maintaining records under a service relationship", ["Matching every order", "Setting market prices", "Guaranteeing all trades"], "Custody is distinct from execution and market pricing."),
  choice("How does a depository differ from a broker?", "It supports securities accounts or transfers for participants under its rules", ["It always gives customer investment advice", "It determines every quote", "It is necessarily the issuer"], "Depository functions are distinct from brokerage services."),
  choice("What is a transfer agent generally associated with?", "Issuer or shareholder records for relevant securities", ["Order routing in every market", "Currency conversion", "A universal CCP guarantee"], "Transfer agents maintain records under their appointments and applicable rules."),
  choice("What does a settlement bank or payment system support?", "Movement of the payment leg under its rules", ["Security price discovery", "Every corporate record", "A guaranteed investment return"], "Payment systems process money transfers, not market prices."),
  choice("Why identify the settlement asset?", "It affects the payment arrangement, risk, and finality context", ["It determines the security's issuer", "It replaces the trade record", "It guarantees zero liquidity needs"], "The form of money used is relevant to settlement risk and system design."),
  choice("Does a responsibility matrix establish legal liability?", "No; legal duties depend on contracts, rules, and law", ["Yes, by itself", "Only when signed by a broker", "Only for a CCP"], "A matrix organizes operations but is not a legal determination."),
  choice("Why consider infrastructure dependencies?", "A disruption at one service can affect connected processes", ["Every entity is independent", "They eliminate all participant risks", "They make records unnecessary"], "Settlement systems and participants can depend on one another."),
]);

const integratedSettlementCaseLesson = makeLesson(5, [
  page("Set up the fictional Cedar Grove trade", [
    "This integrated case uses fictional Cedar Grove Industries and invented account and settlement records. Assume a hypothetical investor buys 100 shares for $25 each in an eligible U.S. securities transaction on Tuesday at 2 p.m. Eastern Time. The example assumes Wednesday is a business day, there is no relevant holiday or special processing exception, and the transaction falls within the T+1 convention described by FINRA. It is an educational calculation, not account advice.",
    "The simple trade consideration is 100 shares multiplied by $25 per share, or $2,500. The case deliberately excludes commissions, taxes, interest, currency conversion, and other adjustments so that the core amount is visible. A real statement may include additional charges or netting. The simplified amount should not be presented as the exact cash debit for an actual customer without checking account terms and transaction records.",
    "Under the assumptions, Tuesday is the trade date and Wednesday is the general T+1 settlement date. The buyer is expected to provide the required funds under the applicable arrangement, and the seller side is expected to deliver the shares through its intermediaries. The trade's confirmation and the settlement's final record are distinct evidence. The case supplies no actual transfer status yet, so the learner should not describe it as settled.",
    "The case participants are fictional: Cedar Grove's investor, a broker, an executing venue, a clearing service if applicable, a custody or depository arrangement, and a payment provider. Their exact roles are not defined by the names alone. The assignment is to map functions conditionally and state which provider record would be needed to verify each function.",
  ], "Write the trade date, assumed settlement date, share quantity, and simplified cash consideration; list the assumptions that make the date calculation valid.", {
    examples: [{
      title: "Cedar Grove purchase arithmetic",
      illustrative: true,
      steps: [
        "Quantity: 100 shares.",
        "Price: $25 per share.",
        "Simplified trade consideration: 100 × $25 = $2,500.",
      ],
      conclusion: "The amount excludes all other charges and is not automatically the customer's final cash debit.",
    }],
  }),
  page("Map participants and evidence for each leg", [
    "For the securities leg, identify the party responsible for delivering 100 shares and the record that verifies the transfer. Depending on the arrangement, a broker, clearing service, custodian, or depository can perform or record different functions. The case does not specify which architecture Cedar Grove uses. A student should mark each role as “to verify” until a service document, account disclosure, or status record supports the mapping.",
    "For the cash leg, identify the amount due, currency, payment channel, expected availability time, and the system status that indicates receipt or completion. A transfer marked initiated is not necessarily available funds. The investor's broker may have account-specific funding cutoffs. The case supplies none, so the correct conclusion is that current provider terms would be needed before making a real funding decision.",
    "DVP can link securities delivery and payment in a defined settlement service. If the case used a DVP arrangement, the learner would verify both legs and the service's finality status. Do not assume that every transaction uses the Fedwire service or that the Fedwire description applies to this fictional stock. Fedwire's own material describes its service for eligible U.S. government and certain other securities; the case needs a separate applicable service definition.",
    "A reconciliation table should connect quantity and payment with the transaction identifier, trade date, settlement date, counterparty or participant accounts, and final status. A matching cash amount by itself is not enough if several trades occurred. Similarly, a position increase may reflect another transaction. Keep event evidence linked to the original trade rather than inferring completion from a convenient account balance.",
  ], "Create a table with separate security and cash legs for the fictional transaction; include one status source and one unknown for each leg.", {
    tables: [{
      title: "Cedar Grove settlement evidence",
      headers: ["Leg", "Expected obligation", "Evidence to verify"],
      rows: [
        ["Securities", "Deliver 100 shares", "Matched transfer and final position record"],
        ["Cash", "Pay simplified $2,500 consideration", "Provider status showing funds received/completed"],
      ],
    }],
  }),
  page("Evaluate a hypothetical funding delay", [
    "Suppose the investor initiates an electronic payment on Tuesday evening and the brokerage screen shows “processing” on Wednesday morning. This status does not establish that the funds have arrived or that the payment obligation is satisfied. FINRA's settlement-cycle guidance warns that initiating an ACH transfer alone may not meet a requirement if the funds have not posted by the settlement date. The student should check the broker's exact terms and the payment's authoritative status.",
    "A delayed payment can create a timing problem even if the investor expects money to arrive later. Settlement obligations follow the applicable schedule, while a payment rail may have its own cutoffs and processing time. The case does not state whether the broker provides credit, permits a grace period, or takes any specific action. Do not invent a consequence. Record the outstanding amount, status, due date, and provider instructions, then escalate through the broker's official channel.",
    "The securities leg may be processed even while a customer funding question is unresolved, depending on the arrangements and applicable rules. Conversely, a customer may see a provisional position before all settlement steps are final. The two legs and the customer-facing display must be checked separately. Do not assume that a visible share balance proves final delivery, or that a pending cash display proves a settlement fail.",
    "The operational response should avoid duplicate transfers. Before retrying a payment, verify whether the original instruction was accepted, queued, rejected, or completed. A repeated instruction could create an overpayment if the first one later posts. Preserve confirmation numbers and timestamps and follow the provider's documented escalation procedure. This case is designed to teach status interpretation, not to instruct a real customer how to handle a specific account.",
  ], "Classify the “processing” payment as pending rather than complete and write three verification questions for the broker.", {
    definitions: [
      { term: "Pending status", explanation: "A processing state that is not equivalent to a confirmed completed or final transfer unless the system defines it that way." },
      { term: "Funding shortfall", explanation: "A timing or amount gap between funds available and payment obligations due." },
    ],
  }),
  page("Investigate a hypothetical securities mismatch", [
    "Suppose the expected delivery is 100 shares but the account record shows 98 shares as settled and two as pending. The difference is an exception to investigate, not proof of a loss or a completed fail. Check the transaction identifier, instrument, delivery status, as-of time, and any corrections or restrictions. The account display may update on a different schedule from the settlement infrastructure.",
    "A mismatch can arise from partial processing, an incorrect instruction, a separate transaction, a corporate action, a data delay, or an account posting convention. These are possible explanations, not conclusions about Cedar Grove. Request the records that discriminate among them: the transfer instruction, settlement status, custody record, and broker account history. If a source cannot provide a field, record that limitation and use the official escalation path.",
    "The investigator should preserve a timeline: trade executed Tuesday, settlement scheduled Wednesday, initial status received, mismatch identified, inquiry sent, response received, correction if any, and final verified quantity. Each event needs a timestamp and source. Do not overwrite the initial 98-share display with a later value without retaining the earlier state. The sequence helps establish whether the difference was temporary or remains unresolved.",
    "Only a source with appropriate coverage can establish the final result. A customer-facing interface can be useful but may not expose every clearing or custody event. An infrastructure record may show a transfer but not all customer ledger adjustments. Reconcile across relevant layers with transaction identifiers and documented definitions. Avoid assigning responsibility until the provider records and governing arrangements have been reviewed.",
  ], "Create a discrepancy log for the 98-settled / 2-pending example with fields for evidence, owner, next action, and resolution.", {
    examples: [{
      title: "Bounded discrepancy assessment",
      illustrative: true,
      steps: [
        "Expected: 100 shares; displayed settled: 98; displayed pending: 2.",
        "Record the source and as-of time for both values.",
        "Request transfer and account records linked to the same trade identifier.",
      ],
      conclusion: "The display shows a two-share status difference; its cause and final outcome remain unverified.",
    }],
  }),
  page("Write a bounded settlement conclusion", [
    "A careful case conclusion states the assumptions, scheduled date, obligations, observed statuses, and unresolved questions. It should say that the hypothetical trade occurred Tuesday and was expected to settle Wednesday under the stated U.S. T+1 assumptions. It can state a simplified consideration of $2,500. It cannot say that the transaction settled unless the records show the relevant securities and payment obligations completed under the applicable service.",
    "Separate customer-level status from infrastructure-level status. If a broker's screen says processing, report that exact status and its timestamp. If a settlement service confirms completion, name that service and the scope of its record. If the two disagree, explain that the records represent different layers and seek reconciliation. Do not turn either record into a universal conclusion before checking field definitions and transaction linkage.",
    "The report should disclose that Cedar Grove is fictional, fees and other adjustments are omitted, and the participant architecture is unspecified. It should identify which facts are given, which are calculated, and which require provider verification. This distinction prevents a training example from being mistaken for customer-specific legal, tax, or investment guidance.",
    "A next-step plan should assign a question to the responsible provider: confirm the applicable cycle and calendar, verify cash receipt, verify security delivery, explain any status difference, and provide the final transaction record. Use current official support channels and preserve documentation. If the real transaction remains unresolved, follow applicable dispute procedures and seek qualified advice as needed; a generic educational exercise cannot resolve an account-specific matter.",
  ], "Write a four-sentence conclusion that separates the assumed settlement schedule, calculated amount, observed status, and unresolved evidence.", {
    tables: [{
      title: "Cedar Grove reporting framework",
      headers: ["Category", "Case statement"],
      rows: [
        ["Assumption", "Eligible U.S. transaction, Tuesday 2 p.m. ET, no holiday."],
        ["Calculation", "100 shares × $25 = $2,500 before other amounts."],
        ["Status", "No final settlement record is supplied in the case."],
        ["Next evidence", "Linked securities and cash completion records from relevant providers."],
      ],
    }],
  }),
], [
  choice("What is Cedar Grove's simplified trade consideration?", "$2,500", ["$250", "$2,502", "$25,000"], "100 shares multiplied by $25 per share equals $2,500 before other charges."),
  choice("What is the assumed general settlement date?", "Wednesday, under the stated T+1 assumptions", ["Tuesday", "Friday regardless of calendar", "No date can ever be estimated"], "The case specifies Tuesday execution and assumes Wednesday is the next business day."),
  choice("What does a payment marked “processing” establish?", "That its status is pending, not necessarily completed", ["That funds are final and available", "That settlement failed", "That the trade was canceled"], "A processing label does not prove receipt or final completion."),
  choice("What should be checked for the 98-settled / 2-pending display?", "Linked transfer and account records with timestamps", ["Only a price chart", "A company press release", "A different security's balance"], "Records linked to the same trade help establish the source and final status."),
  choice("Does the case prove Cedar Grove uses Fedwire Securities?", "No; the actual settlement service is unspecified", ["Yes, every U.S. stock uses it", "Yes, because the shares are electronic", "Only if the buyer pays by ACH"], "Fedwire's official description is service-specific and does not establish this fictional stock's infrastructure."),
  choice("Why should a payment not be resubmitted without status checks?", "A prior instruction might later complete and create a duplicate payment", ["Payments always fail twice", "The settlement date changes", "A quote becomes stale"], "Check the original instruction's status before retrying to avoid duplication."),
  choice("What proves the trade is settled in the exercise?", "Relevant records show completion of the applicable obligations", ["The trade confirmation alone", "The original order entry", "A processing screen"], "Trade confirmation is distinct from final settlement evidence."),
  choice("Which values in the case are fictional?", "The company and all account and settlement records", ["Only the trade date", "Only the source reference", "None of the data"], "The scenario explicitly labels the company and records as invented."),
  choice("What does the account display's two-share difference establish?", "A status discrepancy requiring verification", ["A confirmed loss", "Which party is at fault", "A final market-wide failure"], "The display alone does not determine the cause or final outcome."),
  choice("What should a final report distinguish?", "Assumptions, calculations, observed statuses, and missing evidence", ["Only a single conclusion", "A predicted price", "Unverified participant identities"], "Separating these categories keeps the report bounded and auditable."),
]);

export const authoredMarketSettlementLessons: AuthoredMarketLesson[] = [
  lifecycleLesson,
  cycleLesson,
  settlementMechanicsLesson,
  participantsLesson,
  integratedSettlementCaseLesson,
];
