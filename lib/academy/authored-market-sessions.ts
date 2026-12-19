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
  references.nyseHoursCalendars,
  references.finraExtendedHours,
  references.nyseTradingHalts,
  references.finraVolatilityGuardrails,
];

const sessionNotes: Record<number, [string, string, string, string, string]> = {
  1: [
    "A schedule should be described at the venue and product level, not as one universal clock for every security. NYSE publishes separate session details for different markets and tapes, including pre-opening, early, core, late, and overnight periods where offered. A broker may expose only some of those sessions to customers. The exchange schedule explains when its own market is operating; it does not prove that every broker, venue, or order type is available at the same time.",
    "For an observation table, include both local market time and a normalized timestamp with the timezone shown. Eastern Time changes its UTC offset during daylight-saving transitions, so a fixed offset should not be assumed for every calendar date. Preserve the source timestamp and document any conversion. If the source provides only a display time without an event timestamp, avoid sequencing it precisely against records from a different data feed.",
    "NYSE's published calendars identify full holidays and selected early closes, and the details vary by year and market. A generic weekday calendar cannot substitute for the applicable exchange schedule. The same calendar date can also contain an overnight session that began on the previous evening. State the session's start date convention as well as its displayed time, and verify any special schedule from the official source for that market and year.",
    "A session timeline should make transitions explicit: pre-opening, auction or opening process, core session, closing process, and any post-close or overnight session. A quote captured just before a boundary may not be comparable with a quote after the boundary because order eligibility, liquidity, reporting, and safeguards can differ. Keep session labels with the observations instead of grouping records only by calendar date.",
    "A timestamp can be correct while its interpretation is wrong. A trade stamped after 8 p.m. ET may be assigned to the next trade date under the FINRA-described U.S. 23/5 convention, even though its calendar timestamp remains on the earlier evening. When studying settlement, reports, or daily returns, record both the event's wall-clock date and the market's assigned trade date. Do not silently substitute one for the other.",
  ],
  2: [
    "Extended-hours conditions are not a single uniform market state. Pre-market, late trading, overnight sessions, and off-exchange activity can have different participants, venue availability, data coverage, and safeguards. FINRA notes that some exchanges offer 23/5 activity and some off-exchange platforms may operate at other times. It also describes an exchange pause from 8 to 9 p.m. ET on weeknights while other venues, including some ATSs, may continue. Identify the venue and period before generalizing.",
    "Lower participation can mean fewer displayed buyers and sellers, wider spreads, partial execution, or no execution. A visible quote for a small amount does not show that a larger order can trade at that price. A marketable order can interact with limited interest and receive a different result than expected; a limit order can remain unfilled. These are risks described by FINRA, not predictions that every extended-hours trade will have poor execution.",
    "Prices in an extended session can react to news when fewer participants are active, then move again when the core session opens. The prior regular-session close remains a reference from that session; it is not overwritten by later extended-hours prints. The opening auction or first core-session trades can establish different observations. When comparing them, label the time, venue, session, and price type rather than treating every displayed value as the same official close.",
    "Broker policies can restrict customer access to particular hours, securities, order types, or order durations. Some firms may offer only limit instructions during certain periods or may route orders to selected venues. Those procedures are provider-specific and can change. A lesson should direct learners to current broker disclosures for an actual account rather than imply that all customers can enter the same order during every session.",
    "The FINRA article explains that extended-hours trading carries distinct risks and that firms provide risk disclosures before allowing customers to participate. An educational analysis should focus on the mechanism, limitations, and data. It should not turn longer access into a recommendation to trade, promise that an order can be canceled, or imply that price continuity is guaranteed between sessions. Provider rules and accepted-order confirmations govern the actual customer experience.",
  ],
  3: [
    "Trading can be interrupted for more than one reason. A news-related halt or delayed opening can provide time for significant information to be disseminated and for the market to process it; a Limit Up-Limit Down event is a separate volatility safeguard defined by the plan. Both can pause activity, but their triggers, scope, and restart procedures differ. Use the source's stated reason code and market notice rather than calling every interruption a “circuit breaker.”",
    "FINRA describes LULD price bands as based on a rolling reference calculation and explains that a security can enter a Limit State before a trading pause. The mechanics and parameters depend on the security's tier, price, and time of day. The plan applies during regular trading hours, with separate static overnight bands described for the 23/5 environment. Do not apply a regular-session formula to an overnight event without checking the current plan and applicable source.",
    "A pause does not necessarily mean that all related activity stops in every channel. For listed stocks, FINRA explains that an applicable pause is observed across markets, including off-exchange trading in that listed stock, under the described plan. Other instruments and event types can have different scope. Check the security, listing venue, pause type, start time, and official status before describing what could or could not trade.",
    "An interruption changes what can be inferred from a price series. The last trade before a pause is not a continuous quote during the pause, and the first post-pause print may follow a reopening process. Missing trades during the interval do not prove that no interest existed. Keep the halt interval, quote states, and reopening events in separate fields; avoid interpolating a synthetic path unless a stated research method requires it.",
    "NYSE's trading-halts page publishes current halt information and identifies news-pending, news-dissemination, and LULD data availability. Use the official listing-market notice to establish the reported status and time. A third-party chart may display a gap or label, but it may not expose the reason or the precise event semantics. Save the source, retrieval time, security identifier, and any subsequent status updates for a reproducible event record.",
  ],
  4: [
    "A market-wide circuit breaker is distinct from a single-security halt. FINRA's current volatility guide describes the U.S. market-wide levels using declines in the S&P 500 from the prior day's close: 7%, 13%, and 20%. The guide also explains that timing within the trading day affects the action associated with the first two levels, while the third can suspend trading for the remainder of the day. These are current U.S. rules as described by the source, not a universal global procedure.",
    "A threshold calculation needs the reference close, current index value, formula, and timestamp. Do not infer a trigger solely from a percentage shown by an unrelated chart or from a security's own decline. A market-wide circuit breaker uses an index-based condition and its published rules. If the reference value is adjusted, delayed, or sampled at a different time, the result may not correspond to the official trigger calculation.",
    "FINRA describes different consequences for Level 1 and Level 2 events depending on whether the decline occurs before or after 3:25 p.m. ET, and a distinct treatment for Level 3. Because this timing is operationally important and can be amended, a historical or live analysis should consult the current official rule and source timestamp. The lesson's summary is educational; it should not be used as an alerting system or as a substitute for exchange notices.",
    "A broad market pause affects listed stocks across exchanges and, as FINRA describes, listed stocks trading off-exchange in the OTC market. This differs from a security-specific halt, whose trigger may be news or a volatility band for one instrument. Label the scope in any data set. A series for one company can be affected by both a market-wide event and an individual halt, so an analyst should preserve each status separately.",
    "A circuit breaker temporarily changes the trading environment; it does not determine the fundamental value of every security or guarantee how prices will move after trading resumes. The pause creates a period in which participants can assess information, but subsequent prices can still be volatile. Describe the trigger and official status first, then analyze later observations with a clearly stated session and benchmark.",
  ],
  5: [
    "This scenario is entirely fictional. The invented Maple Systems security, quote values, broker messages, and interruption times are supplied only for a data-classification exercise. They should never be described as actual exchange records or as a real issuer's trading history. Use the specified timestamps and session labels as assumptions; do not infer missing events or populate the gaps with imagined prints.",
    "A timeline table should separate observations from assumptions and calculations. The supplied items can include an exchange-hours calendar, a pre-market quote, a core-session trade, a halt notice, and a reopening event. The session, source, event timestamp, and status should appear on each row. A calculated price difference can then reference the exact observations without blending pre-market and core-session prices.",
    "If the fictional date falls near a holiday or early close, consult the specific year's official calendar before assigning the core-session end time. The scenario may stipulate a shortened session, but that is an assumption, not a general rule for every Friday or holiday eve. Keep the source's official schedule separate from the case's invented values so a learner can distinguish researched rules from fictional inputs.",
    "When a halt occurs, identify whether the notice says news-related, LULD, or another category. The case may not contain enough information to determine a cause. If the cause is missing, mark it unknown and request the listing-market notice. The existence of a pause alone does not establish a circuit-breaker trigger, an issuer disclosure, or a particular participant's behavior.",
    "The final narrative should state what the records establish and what remains unknown. It might describe the last supplied pre-halt trade, the reported interruption, and the first documented reopening event. It should not claim a continuous price path during the pause, a market-wide cause, or guaranteed execution for a pending order. A transparent limitation is a valid result when the records do not support a stronger conclusion.",
  ],
};

const sessionDepthNotes: Record<number, [string, string, string, string, string]> = {
  1: [
    "A session's name alone may not indicate whether orders are accepted, queued, matched, or canceled. NYSE's holiday and trading-hours page distinguishes pre-opening order entry from the core trading session and lists auction events for specified markets. When recording a session, include the activity permitted in that phase if it matters to the question. A queued order is not an execution, and an open exchange schedule does not prove that a particular customer's broker accepted the instruction.",
    "For research, capture the date and source version of the calendar. NYSE publishes schedules for several future years, and early-close exceptions can apply to specific products or late sessions. Avoid manually extending a prior year's schedule. If the calendar has a correction or special notice, preserve it with the analysis. This is especially important when comparing a holiday-adjacent day to a normal core session, because both the duration and available market phases may differ.",
    "Time conversion should be tested around daylight-saving changes, midnight boundaries, and sessions spanning two calendar dates. An event at 9 p.m. ET Sunday can belong to an overnight session that is treated operationally as Monday activity. A UTC timestamp can fall on another calendar date. Keep the source time, timezone, normalized time, and assigned trading date as separate fields so no conversion silently rewrites the meaning of the event.",
    "A venue's core hours do not necessarily describe the full market day. Some venues offer earlier or later sessions; off-exchange systems may have other hours; and specific securities can have different eligibility. When a report says “outside market hours,” clarify which market and which session definition is intended. FINRA's current extended-hours information notes that trading outside the regular session can occur on exchanges and off-exchange platforms at different times.",
    "A robust comparison uses a session key in addition to the calendar date. This key can identify pre-market, early auction, core, closing auction, late, overnight, or a paused interval. The exact categories should match the source. When multiple products use different session labels, document the mapping rather than assuming equivalent names represent equivalent trading conditions. That step makes later calculations easier to reproduce and limits accidental mixing of unlike observations.",
  ],
  2: [
    "A larger displayed spread during an extended session is an observation about the sampled quote, not proof that every available order would receive the same cost. The quote may represent limited size, one venue, or a particular moment. Similarly, a tight snapshot does not establish that depth will remain available. Record bid, ask, sizes, venue, time, and feed scope before comparing with the core session.",
    "Extended-hours price movement can be influenced by news released when fewer participants are active. A price change after a headline can be described as occurring after the event, but causal claims require more evidence. The following regular session may open at a different level because additional participants and new information enter. A gap between sessions should not be filled with a continuous line that implies trades occurred at every intermediate price.",
    "Order duration and cancellation rights depend on the accepted order and provider rules. A customer might assume a day order expires at the same boundary across firms, but brokers can define extended-hours eligibility and expiration differently. Verify the order ticket, confirmation, and disclosure. Do not rely on an old order preview or general exchange schedule to determine whether a live order remains active or can be canceled.",
    "Risk disclosures help explain that extended-hours trading can have lower liquidity, higher volatility, wider spreads, and prices that differ from the regular close. These are risks, not guaranteed outcomes. A course should present them as conditions to understand and measure, not as a reason to trade or avoid trading for every participant. Suitability and account rules are individual and should be addressed with qualified providers.",
    "When comparing an extended-hours trade with an official closing value, label the source and session of each price. FINRA explains that the official closing price is established at the regular-session close and is not changed by later extended-hours prints. A later trade may provide additional market evidence, but it is a separate observation. This distinction prevents a chart's latest value from being mistaken for the official close.",
  ],
  3: [
    "A halt notice should be read with its exact security symbol, listing market, status code, start time, and reason where supplied. Similar labels can correspond to different procedures. A news-pending status does not establish what the undisclosed news is, and a LULD pause does not necessarily indicate an issuer event. Keep the record's language rather than replacing it with an assumed explanation.",
    "LULD safeguards are tied to the plan's reference calculations and time periods. FINRA's public explanation describes the regular-session process and the existence of overnight static bands in the expanded trading environment. Percentages, tiers, and time windows should be checked against the current plan before operational use. In a historical study, use the rules applicable on that date rather than retroactively applying a newer parameter.",
    "A post-halt reopening can involve an auction or other market-specific process. The first subsequent print should not automatically be treated as an ordinary continuous quote or as a final valuation. Record whether the exchange reports a reopening event, the time it occurs, and any relevant auction information. If only a chart is available, the learner may be unable to distinguish a reopening trade from the next ordinary trade.",
    "A pending order during an interruption can have a status that depends on its type, venue, broker, and applicable rule. It may remain open, be canceled, be rejected, or require customer action. Do not promise that it will execute at the pre-halt price or automatically resume. The accepted-order record and the responsible provider's current instructions are needed to determine what happened to a specific order.",
    "For a research dataset, encode the interruption as a state interval rather than a missing-price value. Store start and end times, source, reason code, and confidence in the classification. If the end time is not known, leave it open or mark it unresolved. This prevents a blank chart region from being interpreted as no trading interest or from being interpolated into a fabricated price path.",
  ],
  4: [
    "A market-wide circuit-breaker event should be verified from an official market status source, not inferred from a large decline in one stock. The cited FINRA guide defines the reference as the S&P 500 decline from the prior close and describes thresholds and timing conditions. Keep the index input, prior close, calculation time, and official notice together. A delayed or vendor-adjusted value may differ from the official trigger record.",
    "The three U.S. levels have different operational consequences. FINRA describes 7% and 13% declines as Level 1 and Level 2 and a 20% decline as Level 3; it also notes the time condition for the first two levels and the full-day suspension associated with Level 3. Report the source date because rule details can change. Do not restate a threshold without its measurement base and time-of-day qualification.",
    "A market-wide halt and a single-stock pause can overlap. A security can have its own halt status at the same time the broader market is paused, or it can enter a separate LULD state before or after a market-wide event. Store each status with its scope and source. If analyzing one stock, determine which rule accounts for the observed interruption rather than assigning the broader event by coincidence.",
    "After a market-wide interruption, the market's return to trading does not mean all securities immediately have identical liquidity or price continuity. Orders may have changed, information may have accumulated, and reopening conditions can differ by venue. A post-event analysis should restart its measurement window from a documented resumption and report any auction or opening phase separately. Do not treat the first resumed print as proof that all prior uncertainty has disappeared.",
    "A circuit-breaker summary is not a live alert or a trading instruction. It helps learners recognize the scope and structure of a market safeguard. For an actual event, consult the exchanges, FINRA, and the relevant official notices, and follow the broker's procedures. A classroom page can become stale as rules evolve; date its source and remind readers to verify current requirements before relying on thresholds.",
  ],
  5: [
    "Start the Maple Systems analysis by sorting each supplied event into a row and checking whether it is a calendar fact, a market observation, a status notice, or a calculation. The listed holiday calendar comes from an official source; the invented quote and trade values are scenario inputs; the spread difference is derived; and any claim about cause remains a hypothesis. This classification keeps evidence and narrative separate.",
    "If the scenario gives a pre-market bid and ask, calculate the spread only from that matched quote. If a later core-session quote is supplied, calculate a second spread and compare them as two observations. Do not call the change an execution cost unless an actual order and fill are described. A hypothetical quote is not evidence that the learner could trade the displayed quantity.",
    "When mapping an early close or holiday, use the session schedule for the specific NYSE market in the scenario. The NYSE calendar distinguishes tape and product schedules and may specify early closes that do not apply uniformly to every market. If the scenario does not identify a venue, state that the exact market schedule cannot be confirmed and avoid inventing a closure time.",
    "A halt classification requires the official reason or a clearly specified scenario assumption. If the case only says “trading paused,” the correct response is to request the market notice, not guess between news, LULD, or market-wide circuit breaker. The source may also show the time display in ET; preserve that timezone when aligning it with quote or trade records.",
    "The final case report should state the session and interruption scope in its opening sentence, then present calculations with exact inputs and units. It should identify gaps and avoid claiming what happened to orders during the pause if no order records are supplied. A precise description is useful even when it cannot identify why the market moved. The next evidence request should name the official status record or missing event data needed to go further.",
  ],
};

const sessionApplicationNotes: Record<number, [string, string, string, string, string]> = {
  1: [
    "For an observation captured near a session change, record the schedule that was effective on that date and the precise time field used by the source. If an event falls outside the expected window, do not immediately conclude that the market violated its schedule. First check whether the timestamp is local or normalized, whether the product has a special session, and whether the record marks receipt rather than event time. Retain the source record and explain any classification decision so a second reviewer can reproduce it.",
    "A session label should be assigned from evidence, not from assumptions about typical hours. A broker's feed may include an overnight print from a different venue while the named exchange is closed. Conversely, an open venue does not mean every security or order type is eligible. Keep the venue, product, instrument, and source in the record. If one is missing, use an \"unknown scope\" label and request documentation rather than treating the most familiar schedule as universal.",
    "When comparing a core-session result with an early or late observation, consider both the price and the sampling design. A quote captured at a fixed clock time in each session may still represent different auction phases or different amounts of activity. State whether the sample is a snapshot, interval average, last quote, or trade. If the goal is a like-for-like comparison, define what “like” means and why the chosen observations reasonably match.",
    "A calendar date can include a late session that continues after the regular close, then an overnight session associated with the following trading date. This creates ambiguity for daily reports if only one date field is retained. Use explicit local timestamp, session date, and trade date fields. If the source provides only one date, note the limitation before aggregating. This is especially important when returns or settlement expectations depend on how the market assigns a trade date.",
    "Session calendars should be treated as maintained reference data. Save the access date and the specific schedule used, and update it when an official market notice changes the normal hours. Analysts should not rely on an old chart caption or a copied calendar spreadsheet without verifying its source. A small version-control note can explain why a particular session was assigned, what exceptions were considered, and how the analysis would change if the schedule were different.",
  ],
  2: [
    "The number of trading hours does not describe the quality or quantity of liquidity available during those hours. A longer schedule can spread activity across more time without creating the same depth at every moment. Compare quoted prices and sizes by session, and do not assume that continuous venue availability means continuous two-sided interest. If a data product omits off-exchange activity or some venues, identify that boundary before summarizing a broader market.",
    "A quote can move in response to information even when few trades occur. The resulting price may be based on limited visible interest and can change when more participants return. A researcher should report trade counts, quote updates, and spread separately if those measures are relevant. A price series alone may conceal sparse activity, and a low trade count does not itself tell whether a particular order could have executed.",
    "Broker order restrictions are part of the execution pathway. Before describing a customer-access problem, distinguish a venue schedule from broker acceptance, route selection, and accepted order status. A customer may see a session listed in an exchange calendar but be unable to use it through a particular account. The applicable disclosures and order records resolve that question. A course should direct learners to those sources without assuming a specific brokerage policy.",
    "Comparisons should consider order duration and cancellation events as well as fills. A limit order that remains open across session boundaries may face changing rules or provider procedures. The record should show when it was accepted, which sessions it was eligible for, whether its time-in-force carried forward, and whether it was canceled or expired. Without those fields, a later non-fill cannot be attributed to the market session alone.",
    "Extended-hours risks are not identical at every time. Pre-market, late trading, and overnight windows can have distinct venue coverage and safeguards. Use FINRA's article for broad risk education, then consult the relevant venue and broker for specific mechanics. Explain that a market can be active on one platform while another venue is paused or closed. A market-wide sentence should be supported by sources that cover the full stated scope.",
  ],
  3: [
    "Status records should be retained in their original wording before translating them into a common classification. A “halt,” “pause,” “limit state,” or “news pending” field can refer to a different stage or cause. Maintain a crosswalk only when the official documentation supports it. If two systems use similar names differently, keep separate categories rather than forcing them into one label that hides important distinctions.",
    "A public announcement and a halt notice are separate records with separate timestamps. The exchange may pause trading before or after a public release, and vendor receipt times may lag both. Build an event table with source, event time, publication time, timezone, and status. If the exact sequence remains uncertain, say so. A chronology based on screen arrival times can otherwise incorrectly imply that one event caused the other.",
    "The applicable LULD process can depend on security tier, reference price, time window, and current plan parameters. Use the official plan for exact thresholds and event handling. A general investor explainer is useful for understanding the sequence but is not a complete operational calculation guide. When writing a historical case, date the source and verify what rules applied on the date being studied.",
    "A halt's effect on one venue and the broader market should not be inferred from a missing print. The official status notice and applicable plan determine which markets must observe an interruption. For research, identify whether other venues are covered and whether off-exchange activity is subject to the same status. If only one venue's data are supplied, restrict the conclusion to that feed unless broader coverage is documented.",
    "Post-resumption data can include a price discontinuity because the pre-pause quote may be stale and information may have accumulated. A market reopening can involve a distinct process, so label the first event precisely. Do not equate the first trade with a stable equilibrium or assume that all participants had equal access. A descriptive analysis can compare prices, but a causal interpretation requires evidence about the interruption and alternative influences.",
  ],
  4: [
    "Before calculating a market-wide threshold, verify that the index and prior-close values are from the appropriate official sources and use the stated time. If the index is reported with rounding, a displayed value near a trigger may not be enough to establish the official calculation. Retain the unrounded or authoritative value when available. Clearly label an estimate as an estimate until the market status notice confirms activation.",
    "A percentage threshold is sensitive to its denominator. Using an intraday high instead of the prior close would answer a different question from the FINRA-described circuit-breaker calculation. Show the prior close, current level, decline in points, percentage formula, and timestamp. This transparent arithmetic helps a reviewer distinguish a genuine threshold calculation from a visually large but differently based movement.",
    "The trigger level alone is not the full rule. Level, time of day, remaining session, and official status determine what action occurs in the cited framework. If a threshold is reached near a close or special schedule, consult the current rule and notice rather than extrapolating from a normal-day example. In teaching material, present rule values with a source date so readers know they may need verification.",
    "A market-wide interruption can create multiple data boundaries: no eligible trades during the pause, stale quotes, queued or changed orders, and reopening events. Treat these as separate conditions in a dataset. If the analysis measures returns, define the pre-event and post-event prices and how the suspended period is handled. This is more defensible than calculating a return as though the market traded continuously.",
    "When communicating an event, distinguish official facts from analytic interpretation. The notice can establish that a broad trading pause occurred; it does not explain the behavior of every security or the reason a particular investor acted. Cite the source and time of the notice, then separately present any measured price or volume changes. This division makes it harder for readers to mistake correlation with a market-wide event for proof of causation.",
  ],
  5: [
    "The Maple Systems timeline should retain the source's exact venue identifier. If the fictional case names NYSE but not the tape or product, the analyst can use the general official calendar only as a starting point and should mark product-specific hours as unverified. A schedule for one NYSE market does not automatically apply to every other market or off-exchange platform. This qualification belongs beside the early-close claim, not only in a general note.",
    "Keep the pre-market quote, core-session print, halt notice, and post-resumption observation in separate rows. A spread calculation uses matched bid and ask values from one quote record; a trade price is a distinct event. If the case asks for a price change, identify the two inputs and their session labels. This prevents a midpoint or trade from being silently substituted for the official close or another reference.",
    "If the pause notice lacks a reason, record the exact missing field and the source to consult. A chart gap cannot distinguish news dissemination from LULD or a market-wide breaker. The analyst should not assign the most likely category merely to complete the table. An unknown classification is a valid result, and it indicates which official record would make the case more informative.",
    "The reopening observation needs its own context: whether it is an indicative quote, an auction result, or a continuous trade; which venue reported it; and what time the event occurred. A first post-pause print may not represent every venue or a durable price. If the source does not label the process, state that the event type remains uncertain and do not infer an order's execution from the print.",
    "A final audit can check that each sentence uses the correct category: venue calendar, customer access, quote, execution, halt status, or interpretation. Verify every timestamp and calculation against the fictional inputs. Mark all invented values as hypothetical in tables and summaries. This simple review protects the educational example from being mistaken for real market news and ensures the conclusion remains within the supplied evidence.",
  ],
};

function makeLesson(
  lessonNumber: number,
  pageDrafts: [PageDraft, PageDraft, PageDraft, PageDraft, PageDraft],
  questionDrafts: QuestionDraft[],
): AuthoredMarketLesson {
  const lessonId = `market-foundations-and-structure-chapter-10-lesson-${lessonNumber}`;
  const pages = pageDrafts.map((draft, index) => ({
    ...draft,
    paragraphs: [
      ...draft.paragraphs,
      sessionNotes[lessonNumber][index],
      sessionDepthNotes[lessonNumber][index],
      sessionApplicationNotes[lessonNumber][index],
    ],
    id: `${lessonId}-authored-page-${index + 1}-en`,
    editorialStatus: "research_completed" as const,
    references: sources,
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
    "Identify the trading session, time convention, or interruption relevant to the evidence.",
    "State what the available source establishes and what remains unknown.",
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

const sessionFoundationsLesson = makeLesson(1, [
  page("Define sessions and market hours", [
    "Market hours describe when a particular venue or market session operates. They are not necessarily identical to the hours a brokerage application is visible, the times a customer can submit an order, or the period in which every security trades. NYSE's official calendar gives different session information for multiple markets and tapes. Start an analysis by naming the venue, product, security, and session rather than referring to one generic “market open.”",
    "A trading day can include pre-opening activity, an opening auction, a core continuous session, a closing process, and sessions before or after the core period. Some markets also offer overnight trading. These phases can allow different activities and apply different order eligibility or reporting conventions. An order queued before an auction is not the same as an executed trade. Record whether a timestamp identifies order entry, the auction, continuous trading, or a later publication.",
    "Regular trading hours are a useful reference but do not describe all current access. FINRA's December 2026 extended-hours guidance describes new 23/5 activity at some U.S. exchanges and activity on other platforms. It distinguishes pre-market, post-market, and overnight trading while warning that availability and conditions vary. Those labels should be applied to the source and product being studied, not assumed for every venue or account.",
    "A session boundary can change the interpretation of a quote or trade. A last price before the core close, a late-session print, and an overnight observation may all have different participation and safeguards. If a chart joins them without labels, it can create an impression of a continuous market that did not exist in that source. Preserve session and venue metadata as part of the observation rather than adding them only in a footnote.",
  ], "Label five fictional records as pre-opening, core session, late session, overnight session, or unknown; explain which source field you need for each label.", {
    definitions: [
      { term: "Core session", explanation: "The venue-defined main trading period, distinct from any pre-opening, late, or overnight session." },
      { term: "Session boundary", explanation: "A transition between defined market phases that may alter order eligibility, data interpretation, or safeguards." },
    ],
    examples: [{
      title: "Same security, different sessions",
      illustrative: true,
      steps: [
        "A quote appears at 9:15 a.m. ET in a pre-market feed.",
        "A regular-session trade is reported at 10:00 a.m. ET.",
        "A later extended-hours print appears after 4:00 p.m. ET.",
      ],
      conclusion: "Each observation needs a source and session label before prices are compared.",
    }],
  }),
  page("Read a venue's published schedule", [
    "An official schedule is the starting point for identifying when a venue plans to operate. NYSE's Holidays & Trading Hours page lists market-specific sessions, auctions, and special dates. It distinguishes Tape A from Tapes B and C, and describes early, core, late, and overnight schedules for eligible products. A schedule for one venue should not be copied as the hours for all U.S. exchanges or every security.",
    "Session calendars can include periods when orders are accepted but held for a later event. Such a period is operationally different from continuous matching. NYSE notes that some pre-opening orders queue until an opening auction. If a dataset records a quote or instruction during that period, determine whether it was executable, displayed, or merely queued under the relevant system's rules.",
    "Market schedule and customer access are separate. A venue may be open while a brokerage does not accept a particular customer's order, security, or instruction. A broker may impose its own cutoff, order-duration, or routing policy. The exchange calendar answers the venue's schedule question; an account agreement or broker disclosure answers customer access. Do not use one document to infer the other.",
    "Schedules should be versioned because hours and market eligibility can change. Preserve the official page or date consulted and the applicable year. If a special notice supersedes a general schedule, use the notice for the affected date and explain the exception. In a historical study, reconstruct the calendar in effect on the event date instead of applying today's page retroactively.",
  ], "Compare a venue's core-session hours with a fictional broker's customer-access window; state which source verifies each and why they are not interchangeable.", {
    tables: [{
      title: "Schedule versus access",
      headers: ["Question", "Appropriate source", "What it does not establish"],
      rows: [
        ["When does the venue operate?", "Official market calendar", "Customer order eligibility at a broker"],
        ["Can this account submit this order?", "Broker terms and accepted-order record", "Other venues' trading schedules"],
      ],
    }],
  }),
  page("Align time zones and trade dates", [
    "Market schedules commonly state local time, such as Eastern Time for NYSE. An event-time comparison requires knowing that timezone and converting it carefully if the analysis uses UTC or another local clock. Daylight-saving changes mean the UTC offset is not constant across the year. Keep the original value and timezone, then store a normalized timestamp in a separate field so the conversion can be checked.",
    "The date shown by a wall clock can differ from a market-assigned trade date. FINRA's current explanation of U.S. 23/5 trading states that a trade date begins at 8 p.m. ET and ends at 8 p.m. ET the following day. It gives the example that a trade after the evening boundary generally receives the next calendar day's trade date. That convention is tied to the cited U.S. context and should not be applied to other markets without verification.",
    "An overnight session may start on one calendar evening and continue into the next morning. A Sunday-evening trade can therefore belong operationally to a Monday session even though its timestamp is Sunday. When computing daily statistics, settlement dates, or event windows, specify whether grouping follows local calendar date, session date, or assigned trade date. The choice should match the question and the applicable market rule.",
    "Clock precision and timestamp meaning also matter. One source may report event time, another may report receipt time, and a customer screen may show display time. Converting all values to the same timezone does not make their event semantics equivalent. Record the timestamp field and source definition. If the available field cannot establish the sequence, describe the limitation instead of claiming a precise lead or lag.",
  ], "For an invented trade at 8:30 p.m. ET, record the wall-clock date, the generally assigned trade date under FINRA's cited convention, and the information still needed to verify it.", {
    examples: [{
      title: "Wall-clock date and trade date",
      illustrative: true,
      steps: [
        "Assume a fictional trade occurs Monday at 8:30 p.m. ET.",
        "The wall-clock date is Monday.",
        "Under FINRA's cited U.S. convention, the trade date generally begins at 8 p.m. ET, so the assigned trade date may be Tuesday.",
      ],
      conclusion: "The assignment is conditional on the applicable market and transaction rules.",
    }],
  }),
  page("Interpret holidays and early closes", [
    "A holiday schedule identifies days when specified markets are closed and may identify sessions that do not run on the surrounding evenings. NYSE publishes calendars for multiple years and marks early-close exceptions for particular dates. A holiday's observed date can differ from its calendar date when it falls on a weekend. Use the official year-specific schedule rather than a generic list or an assumed weekday pattern.",
    "An early close shortens a session and may also alter late-session hours or eligible products. The exact schedule can vary by venue and instrument. A market's regular 4 p.m. close on most days does not prove the same close on the day after a holiday or on a special date. If an analysis uses closing prices or volume, annotate early closes so the observation window is understood.",
    "Overnight sessions require extra care around holidays. NYSE's calendar describes overnight session cancellations and resumption times for specific dates and venues. A date shown as a holiday may still have activity beginning on the evening of that holiday on some schedules, while the preceding evening may not run. Record session start and end, not just the holiday date.",
    "Holiday calendars also affect business-day computations outside trading. Banking and payment systems may follow schedules that differ from a particular securities venue. A settlement or funding timeline should cite the relevant business calendar, not just the exchange's trading hours. For a live transaction, confirm the applicable broker and settlement-system calendar because settlement obligations are not determined solely by whether a chart shows market activity.",
  ], "Given a fictional early-close notice, identify what should change in a daily-volume comparison and which calendar establishes the session end.", {
    definitions: [
      { term: "Early close", explanation: "A venue- or product-specific schedule that ends a session earlier than its usual time." },
      { term: "Trading calendar", explanation: "An official schedule of market sessions, holidays, and special hours for a defined venue or product." },
    ],
  }),
  page("Build a session-aware data record", [
    "A session-aware record carries enough information to interpret a market observation later: security, source, venue, event type, local timestamp, timezone, normalized timestamp, session label, market date, assigned trade date when available, and status. Not every dataset supplies all fields. Mark missing values explicitly and document how session labels were assigned. This is more reliable than inferring the session from a calendar date alone.",
    "When comparing two observations, state whether both belong to the same session and data scope. A pre-market quote and a core-session trade can be compared for a defined question, but they are not interchangeable observations. A late-session price should not silently replace the official core close. The report should show why the comparison is relevant and what differences in participation, liquidity, or rules may matter.",
    "Session metadata should be retained through transformations. Aggregating daily records without preserving session can erase the distinction between an auction, continuous trading, and an overnight feed. If the dataset is resampled, state whether the bar uses first, last, high, low, or average observations and how empty intervals are treated. Do not interpret an empty interval as zero trading activity unless the data definition supports that conclusion.",
    "A final quality check should verify that session timestamps fall within the source's published schedule, while allowing documented auction or pre-opening events. An out-of-range record can indicate a timezone conversion error, a special schedule, or an incorrect source label. Investigate rather than automatically deleting it. Keep the original record and a note explaining any correction so the analysis can be reproduced.",
  ], "Design a session-aware schema for a quote feed, including the minimum fields needed to compare overnight and core-session observations.", {
    tables: [{
      title: "Session-aware market-data fields",
      headers: ["Field", "Purpose"],
      rows: [
        ["Source, venue, product", "Defines coverage and operating schedule."],
        ["Local time, timezone, normalized time", "Supports correct event ordering."],
        ["Session, event type, trade date", "Keeps market phases distinct."],
      ],
    }],
  }),
], [
  choice("What does a venue's official-hours page establish?", "The published schedule for the specified venue or market", ["Every broker's customer access", "A guarantee that every security is eligible", "A final settlement status"], "Venue schedules do not automatically define broker policies or product eligibility."),
  choice("Why distinguish a queued order from an executed trade?", "A queued order may await a later matching event", ["They are always identical", "A queued order proves settlement", "Execution happens only on holidays"], "A queued instruction is not proof of execution."),
  choice("What is a session boundary?", "A transition between defined market phases", ["An issuer's fiscal year end", "A settlement fee", "A securities identifier"], "Session boundaries may change participation, rules, and data interpretation."),
  choice("Why preserve original timezone and normalized time?", "To make conversions auditable without losing the source timestamp", ["To guarantee trade execution", "To eliminate holidays", "To change the trade date manually"], "Keeping both values allows timestamp conversion to be checked."),
  choice("Under FINRA's cited U.S. 23/5 convention, when does the trade date generally begin?", "8 p.m. Eastern Time", ["9:30 a.m. local time in every market", "Midnight UTC", "4 p.m. Eastern Time"], "The cited article describes the U.S. trade-date boundary at 8 p.m. ET."),
  choice("What should be consulted for a special early close?", "The official year- and venue-specific calendar", ["A typical weekday schedule", "A broker advertisement", "A price chart"], "Special hours can vary by year and market."),
  choice("Does an NYSE schedule establish a broker's order acceptance rules?", "No; broker policies are a separate source", ["Yes, for all accounts", "Only for market orders", "Only on weekends"], "Venue operation and customer access are distinct."),
  choice("What is important for comparing overnight and core-session prices?", "Label the session, source, time, and data scope", ["Join them without metadata", "Treat all prints as an official close", "Ignore timestamps"], "Session-aware labels are needed for meaningful comparison."),
  choice("What may an empty interval in a resampled feed mean?", "Missing data or no qualifying event, depending on the source", ["Always zero trading", "Always a halt", "A guaranteed stable price"], "Empty intervals must be interpreted using data definitions."),
  choice("How should an out-of-schedule timestamp be handled?", "Investigate timezone, special schedule, or source-label issues", ["Delete it automatically", "Assume it is a market-wide halt", "Change it to the core close"], "An anomaly should be investigated and documented."),
]);

const extendedHoursLesson = makeLesson(2, [
  page("Define pre-market, late, and overnight trading", [
    "Extended-hours trading takes place outside the regular session defined for a market. FINRA's current investor article describes pre-market trading before 9:30 a.m. ET, post-market trading after 4 p.m., and overnight trading in the evening and early morning. It also notes the development of 23/5 trading at some U.S. exchanges and activity on other platforms. These terms describe broad periods, not a promise that every instrument can trade on every venue.",
    "The operating schedule can include gaps. FINRA describes an exchange pause from 8 to 9 p.m. ET on weeknights as part of the 23/5 arrangement, while some off-exchange venues may continue. NYSE Arca's calendar lists an overnight session from 9 p.m. to 4 a.m. ET for eligible products, while other NYSE markets have different schedules. Use the specific venue calendar instead of combining these schedules into a universal clock.",
    "A trading venue, broker, and data vendor can each define a different practical window. A venue's session may be open while a broker does not accept customer orders; a broker may accept an order but route it to a subset of venues; and a vendor may publish only some trades or quotes. For any record, preserve which actor and source the time describes.",
    "Extended-hours labels are useful in data analysis because they identify different participation and market conditions. They should not be used as a claim about a particular customer's access or an order's accepted status. Before interpreting an instruction, check its confirmation, venue, order type, duration, and broker terms. A general timetable cannot substitute for those transaction-specific records.",
  ], "Classify three hypothetical timestamps as core or extended-hours under the stated NYSE/FINRA examples, and identify where venue-specific confirmation is needed.", {
    examples: [{
      title: "Session labels require venue scope",
      illustrative: true,
      steps: [
        "A 10 a.m. ET trade is within the commonly described U.S. core session.",
        "A 6 p.m. ET observation is after that core close and may be late-session activity.",
        "A 8:30 p.m. ET record may be off-exchange during an exchange pause under FINRA's described 23/5 context.",
      ],
      conclusion: "The actual venue and instrument schedule must be checked for each observation.",
    }],
  }),
  page("Assess liquidity and quote conditions outside core hours", [
    "FINRA warns that extended-hours trading may have fewer buyers and sellers, making it more difficult to complete a transaction. The potential results include a partial execution, no execution, or a less favorable price than during regular hours. These outcomes depend on actual orders and market conditions; they are not inevitable. A learner should describe them as risks and measure the supplied data rather than predict an individual result.",
    "Spreads can be wider and displayed quantities smaller during an extended session, but a single snapshot may not represent the whole market. Check the feed coverage, venue, side, size, timestamp, and order conditions. If a quote is venue-specific, do not claim it represents every available trading interest. If a quote has no displayed size, avoid inferring that a large quantity was executable.",
    "Volatility can be higher when news arrives outside core hours and fewer participants are active. A sharp price move in one observation can reverse after regular trading resumes. Compare like sessions and use a defined window. Avoid interpreting an overnight price as a guaranteed opening price or as evidence that the market has reached a stable valuation.",
    "A useful report separates spread, visible depth, observed trade size, and execution outcomes. These measures answer different questions. A wider spread may indicate a larger displayed gap at that time, but it does not reveal the price of an unsubmitted order. A trade record documents an execution, but without an order record it may not reveal the full available depth or customer outcome.",
  ], "Compare a fictional core-session quote with an overnight quote; report one measurable difference and one reason it cannot guarantee an order's execution.", {
    tables: [{
      title: "Extended-hours measures and limits",
      headers: ["Measure", "Can describe", "Does not guarantee"],
      rows: [
        ["Quoted spread", "Gap between matched bid and ask", "Price for a larger order"],
        ["Displayed size", "Reported quantity at a level", "Persistence or execution"],
        ["Trade record", "A reported completed transaction", "Customer-specific outcome"],
      ],
    }],
  }),
  page("Check order conditions and broker rules", [
    "Customer access to extended sessions is shaped by the broker's policies and the order terms. A firm may restrict eligible securities, accepted order types, duration, or hours; some firms may not offer extended-hours access. FINRA advises investors to review the firm's policies and disclosures. These are provider-specific details and should not be guessed from an exchange schedule or a general description of the market.",
    "An order ticket should be read for session eligibility and duration. A day order may expire according to a provider-defined boundary; an instruction may be eligible only during a specific extended period; and cancellation access can differ by channel. The accepted confirmation is stronger evidence than a draft ticket. If the confirmation is unavailable, the order's active status cannot be established from a general class lesson.",
    "Order types can have different effects in thinner markets. A limit instruction constrains price but can remain unexecuted; a market instruction prioritizes execution but can encounter changing prices and limited displayed interest. The exact order handling depends on the broker, venue, and rule. Do not assume that a pre-market instruction works exactly like the same named order in a core session.",
    "Before a real order, the customer should review current broker risk disclosures and consult official support if terms are unclear. This lesson explains market structure rather than providing a trading recommendation. It cannot determine whether a specific trade is appropriate, whether an order can be canceled, or what price will be obtained.",
  ], "Review a fictional extended-hours order confirmation and list the fields that establish session eligibility, order duration, and accepted status.", {
    definitions: [
      { term: "Accepted order", explanation: "An instruction acknowledged under the broker or venue's process, with terms and status documented in its record." },
      { term: "Order duration", explanation: "The period or conditions under which an accepted order remains active, as defined by its terms and provider." },
    ],
  }),
  page("Compare extended-hours observations with regular closes", [
    "The official closing price is tied to a defined regular-session process. FINRA explains that extended-hours prices do not change the stock's official close, which is established at the exchange's regular-session close. A later print is a separate event and may be useful for other analyses, but it should not be relabeled as the official close.",
    "A comparison between the close and a later trade must name both values, times, sessions, and sources. If the later trade occurred on a different venue, note the scope. A difference may reflect new information, lower participation, venue-specific activity, or other factors. The values alone do not identify a cause or imply that the next regular-session opening will match the late price.",
    "Charts often connect observations across time even when trading was limited or paused. A straight line between a closing price and a later overnight print is a visual interpolation, not a record of continuous executions. A robust chart labels the session transition and leaves gaps where no observations are supplied. If a vendor fills bars or carries forward prices, document that construction.",
    "For a daily return calculation, determine whether the intended endpoint is the official close, the last extended-hours trade, or a specified reference value. Each choice creates a different return series. State the formula, session, and benchmark. Do not compare one security's core close with another security's late trade and call the result a like-for-like daily return without justifying the method.",
  ], "Calculate the difference between a fictional $20.00 regular close and $20.35 extended-hours trade; explain why the latter does not replace the official close.", {
    examples: [{
      title: "Separate the official close from a later print",
      illustrative: true,
      steps: [
        "Official regular close: $20.00.",
        "Later extended-hours trade: $20.35.",
        "Arithmetic difference: $0.35, with separate session labels.",
      ],
      conclusion: "The later trade is a separate observation and does not change the official regular-session close.",
    }],
  }),
  page("Write a bounded extended-hours assessment", [
    "An assessment should report the relevant session, security, venue scope, and observation period. It might say that a sampled venue displayed a wider spread at a specified overnight timestamp than in a specified core-session sample. That statement is descriptive. It should not claim that all investors faced the same quote, that a particular order would have filled, or that a later price was more accurate.",
    "Disclose the data boundary: whether the feed includes top quotes, depth, trades, a consolidated source, or selected venues. If an off-exchange platform is not covered, the sample cannot establish conditions there. If a broker's order records are not available, no customer-specific execution result can be calculated. A precise statement of missing information helps identify the next evidence needed.",
    "Extended-hours conditions can differ across the evening, overnight, and pre-market windows. A single average may hide this variation. If the analysis combines periods, justify the grouping and report session-specific measures when possible. Keep weekends and holidays distinct where the provider's schedule differs. Use current official calendars, since overnight access and safeguards may evolve.",
    "A final paragraph should separate observation, risk, and advice. The lesson can explain that lower liquidity or wider spreads are possible risks, but a general result is not individualized advice. For a real account, follow the current broker disclosures and applicable rules. If a record does not establish venue, order status, or final execution, state that limitation explicitly.",
  ], "Write a two-sentence assessment of a fictional overnight spread sample that includes source scope and one execution limitation.", {
    definitions: [
      { term: "Extended-hours trading", explanation: "Trading outside a market's defined regular session, with session availability and conditions varying by venue and product." },
      { term: "Official closing price", explanation: "The close established by the relevant regular-session process, distinct from later extended-hours prints." },
    ],
  }),
], [
  choice("What is an extended-hours session?", "Trading outside a market's defined regular session", ["A guarantee of overnight execution", "The settlement day", "Only a closing auction"], "Extended hours cover periods outside regular trading, with venue-specific availability."),
  choice("What does FINRA say may occur in extended hours?", "Lower liquidity, wider spreads, and partial or no execution are possible", ["Every order fills immediately", "Prices cannot move", "All securities are available"], "FINRA identifies these as risks, not inevitable outcomes."),
  choice("What does an NYSE hours page establish?", "The schedule for specified NYSE markets and products", ["All brokers' order policies", "Every off-exchange venue", "An investor's suitable strategy"], "Official venue schedules are scoped to the named markets."),
  choice("Does a late-hours print replace the official regular close?", "No, it is a separate observation", ["Yes, always", "Only if it is higher", "Only for liquid securities"], "FINRA distinguishes the official close from later extended-hours prices."),
  choice("Why label each session in a comparison?", "Participation, availability, and safeguards may differ by period", ["All sessions are identical", "Labels determine investment value", "It guarantees execution"], "Session labels keep observations with different conditions distinct."),
  choice("Where should a customer verify order-duration rules?", "The broker's current policies and accepted order record", ["A generic market calendar only", "A chart caption", "An unrelated venue"], "Broker rules are customer-specific and can differ."),
  choice("What does a tight overnight quote guarantee?", "Nothing about a later or larger order's execution", ["A full-size fill", "A stable opening price", "The next day's closing value"], "A snapshot does not guarantee persistence or execution."),
  choice("Can an extended-hours price predict the next core opening exactly?", "No; the opening may differ", ["Yes, by definition", "Only if a news item occurred", "Only during holidays"], "FINRA notes that prices can change when regular trading resumes."),
  choice("What should be done with a visual gap between sessions?", "Preserve the gap unless observations establish intervening trades", ["Interpolate a continuous market path", "Assume no change", "Call it a trading halt"], "A line between observations is not proof of intervening executions."),
  choice("What should an extended-hours report disclose?", "Session, source scope, time, and execution limitations", ["Only the latest price", "A recommendation", "Unverified venue assumptions"], "A bounded report makes the data and its limits clear."),
]);

const individualHaltLesson = makeLesson(3, [
  page("Distinguish a trading halt from a market-wide pause", [
    "An individual-security halt affects a specified instrument or listing process, while a market-wide circuit breaker applies to a broad set of listed securities under its rules. The two events have different triggers and scope. FINRA describes news-related halts and LULD pauses for individual stocks, and separately explains market-wide circuit breakers. Do not use “the market halted” when only one security's trading status changed.",
    "A halt notice can be associated with news dissemination, regulatory reasons, volatility safeguards, or other exchange procedures. The reason code matters. A news-pending state does not establish the content of an announcement, and a LULD pause does not prove that an issuer event occurred. Use the listing exchange's current status record to identify the stated reason and event time.",
    "A halt interval is not a period of ordinary continuous price formation for that security on the affected markets. The last pre-halt trade remains a historical observation; it is not a quote that guarantees a reopening price. Orders and interests may change according to applicable rules, and the next execution may occur through a reopening process. Record the interruption as a distinct state rather than treating it as a missing bar.",
    "NYSE provides a Trading Halts page with current halt information and describes availability of news-pending, news-dissemination, and LULD records. A research file should capture the security, listing market, stated status, time zone, start time, and any resumption record. A third-party chart can help locate a gap, but an official source is needed to verify the reported status.",
  ], "Given a fictional halt notice for one listed security, identify its scope and state why it does not prove a market-wide halt.", {
    definitions: [
      { term: "Individual-security halt", explanation: "An interruption that applies to a specified security under the relevant listing or market rules." },
      { term: "Market-wide circuit breaker", explanation: "A broad trading suspension triggered by the applicable market-wide threshold rules." },
    ],
  }),
  page("Explain the LULD process at a high level", [
    "The Limit Up-Limit Down Plan is a volatility safeguard for specified listed stocks. FINRA explains that rolling price bands are calculated using a reference based on the immediately preceding trading period, and that reaching a band can place a security into a Limit State. If the state is not resolved within the plan's interval, trading can be paused. The exact calculations and thresholds depend on security classification, price, and time, so use the current plan for operational detail.",
    "A Limit State and a trading pause are not interchangeable labels. A security can reach the limit band and enter a defined state before a pause begins. A data source may report a transition or only the resulting pause. Record the exact label, timestamp, source, and plan definition. Do not compress several steps into one event if the research asks how the interruption unfolded.",
    "FINRA describes the LULD Plan as applying to listed stocks during regular trading hours from 9:30 a.m. to 4:00 p.m. ET, with specified treatment near the close. It also describes static overnight bands for the expanded 23/5 environment. Those parameters are time-sensitive and security-specific. Avoid carrying an older formula into a current period or assuming the same bands govern every trading venue and time.",
    "LULD is intended to moderate volatility by restricting executions outside specified price bands and pausing some trading states. It does not fix a security's fundamental value, guarantee a fair price, or ensure that every order executes. A pause can give participants time to assess conditions, but the eventual reopening can still involve changing prices and order interest.",
  ], "Describe the sequence from an upper or lower band event to a possible pause, and list the official fields needed to classify a real event.", {
    examples: [{
      title: "LULD state and pause are separate events",
      illustrative: true,
      steps: [
        "A fictional price reaches a plan-defined band.",
        "The security enters a documented Limit State.",
        "If the stated condition persists under the plan, a pause may follow.",
      ],
      conclusion: "Use the plan's actual event labels and timings; this simplified sequence is not an operational rule.",
    }],
  }),
  page("Understand halts for news and dissemination", [
    "Exchanges can halt or delay trading in an individual stock to allow significant new information to be disseminated and evaluated. The exchange's status may identify a news-pending or news-dissemination reason. That status does not disclose the full information, predict the reopening price, or prove that all participants received the same information at the same time.",
    "During a news-related halt, analysts should preserve the official status and any public announcement with their timestamps. The announcement time and the halt time may come from different sources and may not be identical. Align the records before describing a sequence. If the announcement was not available in the sample, do not infer its contents from the halt label.",
    "A reopening can involve an exchange process designed to resume trading under its rules. The first post-halt trade can reflect accumulated interest and new information, but one print does not establish the entire market's valuation or participant intent. Quote and auction fields may be useful if documented and available. Keep reopening observations distinct from the last pre-halt trade.",
    "The halt's duration and reopening procedures can depend on the reason, market, and current rules. A generic educational summary cannot tell a customer whether an order remains active or what will happen next. A specific order's status depends on its accepted terms and broker and venue procedures. For operational questions, verify current instructions with the responsible provider.",
  ], "For a fictional news-pending halt, create a timeline with separate fields for halt notice, public release, reopening indication, and first trade.", {
    tables: [{
      title: "News-halt event log",
      headers: ["Event", "Evidence to retain", "Inference to avoid"],
      rows: [
        ["Halt status", "Listing-market notice and timestamp", "Assuming the news content"],
        ["Public information", "Authoritative release and publication time", "Assuming every participant saw it simultaneously"],
        ["Resumption", "Official reopening status and first trade", "Treating one print as a guaranteed fair value"],
      ],
    }],
  }),
  page("Analyze order and quote data around an interruption", [
    "A halt creates a discontinuity in market observations. The last quote before the halt may become stale, and the absence of trades during the interval does not establish that no orders or interests exist. Data products can show different states or omit some messages. A researcher should record the source and whether it reports quotes, trades, depth, halt messages, or order-level events.",
    "Do not fill an interruption with a straight line or carry forward the last price without labeling the method. Such a transformation creates values that were not observed and can distort returns, spreads, volatility, and volume. If a model requires imputation, specify its purpose, formula, and sensitivity, and keep imputed values separate from actual records.",
    "Order records need their own status history. An instruction can remain open, be canceled, be rejected, or be handled under a venue's interruption rules. A market-level halt notice alone does not reveal an individual order's status. To assess a customer outcome, link the accepted order, status messages, route, fills, and final disposition using their identifiers and timestamps.",
    "A post-event study can report the interval length, pre-halt observations, reopening process, and post-resumption measures. It should define its outcome and avoid attributing the price change to the halt itself without a design that accounts for news, market-wide movement, and other factors. State whether the sample is venue-specific and whether all relevant markets are represented.",
  ], "List the data needed to determine whether a fictional order filled before a halt, remained active, or was canceled during the interruption.", {
    definitions: [
      { term: "Stale quote", explanation: "A quote that is no longer current for the intended comparison because of age, status, or intervening market events." },
      { term: "Reopening observation", explanation: "A price or status recorded as the market resumes after an interruption, distinct from the pre-halt observation." },
    ],
  }),
  page("Write a bounded interruption analysis", [
    "An interruption analysis should name the security, listing market, date, reported reason, start and end status, and source. If the reason is not provided, use “reason not established in the supplied records.” This wording is more accurate than guessing. Keep the exact official status code alongside the plain-language summary so another analyst can check the classification.",
    "Separate the halt event from the price response. A spread, midpoint, or trade price can change around the halt, but that change may also reflect public news, broader conditions, or order imbalance. Describe measured differences first. State what additional evidence would be required to support a causal explanation, such as event-level order data or an appropriate comparison design.",
    "If the available evidence ends before trading resumes, report that the reopening outcome is unknown. If a reopening event exists, identify whether it was an auction or another process and use the official record. Do not assume that a pending order executes at the reopening price or that the pre-halt quote remains available.",
    "A final report can state the evidence boundary and next step. For example, it can identify a NYSE halt status and timestamp, note that the public announcement or order-level history was unavailable, and request the missing record from an official source. This provides a useful outcome without exceeding the data. A general lesson does not replace current exchange procedures or account-specific support.",
  ], "Draft a three-sentence report for a fictional halt with an unknown reason and no order-level data.", {
    examples: [{
      title: "Bounded halt report",
      illustrative: true,
      steps: [
        "State the security and official halt status.",
        "Report the observed start time and source timezone.",
        "Identify the missing reason or order history without inferring it.",
      ],
      conclusion: "A precise status report can be useful even when cause and customer outcome remain unknown.",
    }],
  }),
], [
  choice("What is the scope of an individual-security halt?", "A specified security under the relevant market rules", ["Every security worldwide", "Only a settlement bank", "A broker's entire customer base"], "An individual halt is limited to the specified instrument and applicable rules."),
  choice("What does a news-pending status establish?", "That the market source reported that status", ["The content of the news", "The future reopening price", "That every investor saw the news"], "A status label does not disclose all information or outcomes."),
  choice("What is a LULD Limit State?", "A defined state after a security reaches a plan price band", ["The same thing as every news halt", "A settlement failure", "A guaranteed execution"], "FINRA distinguishes the Limit State from a later trading pause."),
  choice("What does LULD not guarantee?", "A fair price or execution for every order", ["A defined safeguard process", "A status record", "That price bands exist"], "The plan moderates certain volatility conditions but cannot guarantee outcomes."),
  choice("What should be used to verify a current halt?", "The listing market's official status record", ["A chart gap alone", "An unrelated stock's quote", "A broker advertisement"], "Official halt records establish the reported status and time."),
  choice("What does a blank interval during a halt prove?", "Only that no observations appear in that sampled record", ["That no interest existed", "That the price stayed constant", "That every order was canceled"], "Missing observations do not establish the absence of orders or interest."),
  choice("Can the last pre-halt quote guarantee a reopening price?", "No; the reopening is a separate market event", ["Yes, always", "Only for limit orders", "Only if the halt is news-related"], "Pre-halt observations do not guarantee later execution prices."),
  choice("What data determine a customer's order status?", "The accepted order, status history, route, fills, and final disposition", ["The halt label alone", "A public announcement alone", "A price chart"], "Customer-level status requires order records linked to the event."),
  choice("Why keep a reason code with the halt record?", "Different causes can have different scope and procedures", ["It predicts price", "It proves intent", "It replaces a timestamp"], "The exact reported reason is important for classification."),
  choice("What should be stated if the halt reason is unavailable?", "The reason is not established by the supplied records", ["Assume LULD", "Assume news", "Assign blame"], "Report the evidence boundary rather than invent a cause."),
]);

const circuitBreakerLesson = makeLesson(4, [
  page("Differentiate single-stock safeguards from market-wide breakers", [
    "Market safeguards operate at different scopes. A single-stock halt or LULD pause concerns an individual listed security under its applicable rules. A market-wide circuit breaker can suspend trading in listed stocks across the market when a broad index decline reaches a defined threshold. FINRA describes both mechanisms and their distinct purposes. A study should retain scope and reason codes so one event is not mislabeled as another.",
    "A market-wide circuit breaker uses an index-based reference in the cited U.S. framework. FINRA explains that the trigger is measured against the S&P 500's previous closing value, not against one company's prior close. The index value, prior reference, time, and official notice should be recorded together. A decline in an individual security does not by itself establish that a broad-market trigger occurred.",
    "The current FINRA guide describes three levels at 7%, 13%, and 20% declines. It further explains that Level 1 and 2 have a 15-minute halt when reached before 3:25 p.m. ET, while a similar decline at or after that time does not trigger a halt; Level 3 suspends trading until at least 4 a.m. the next trading day. These details are time- and rule-specific and must be checked against current official sources.",
    "A circuit breaker interrupts trading; it does not determine the ultimate market value or eliminate volatility. When activity resumes, participants may respond to accumulated information and changed orders. The first resumed observation should be labeled with its time and process. A market-wide pause can coincide with security-specific news or other events, so the broader halt should not be used as the sole explanation for one instrument's price behavior.",
  ], "Classify three fictional interruption notices by scope: one security-specific LULD pause, one news halt, and one market-wide index-based breaker.", {
    definitions: [
      { term: "Market-wide circuit breaker", explanation: "A market-wide trading suspension tied to a defined broad-index decline and the applicable rule." },
      { term: "Reference close", explanation: "The prior closing index value used as the baseline for a specified trigger calculation." },
    ],
    examples: [{
      title: "Scope is the first classification step",
      illustrative: true,
      steps: [
        "A single issuer's symbol is paused under a LULD notice.",
        "A different issuer's symbol is halted pending news.",
        "A broad-index threshold notice suspends trading across listed stocks.",
      ],
      conclusion: "Similar-looking pauses can have different triggers, scope, and resumption rules.",
    }],
  }),
  page("Calculate a market-wide threshold carefully", [
    "A percentage decline uses a defined reference value. In a simplified calculation, if the prior S&P 500 close is 5,000, a 7% decline corresponds to a value 350 points below that close, or 4,650. This arithmetic illustrates a threshold; it does not establish that an official market-wide breaker has triggered. The actual event depends on the applicable rules, index observation, time, and official status.",
    "A calculation should show the base, percentage, formula, resulting threshold, index source, and timestamp. If the prior close is corrected or the live index observation is delayed, the arithmetic may not align with the official trigger. Use the values specified by the rule and source. Do not derive a live operational alert from a chart that has not been verified.",
    "Thresholds can be easy to misapply because the decline is measured from the previous close, not from an intraday high or a particular stock's opening price. State the baseline explicitly. If a report says that the index “fell 7%,” explain whether it means from the prior close and whether the official source confirmed a trigger or only a calculated proximity.",
    "The threshold level and the action are related but distinct. A threshold can be approached without a halt being triggered if time-of-day or other rule conditions are not met. The FINRA guide provides timing distinctions for Levels 1 and 2 and a separate Level 3 treatment. Always report the condition and action separately: measured decline, qualifying time, official trigger, and halt duration or resumption status.",
  ], "Using a hypothetical prior index close of 5,000, calculate the 7% decline level and explain why the arithmetic alone does not verify a circuit-breaker event.", {
    examples: [{
      title: "Threshold arithmetic",
      illustrative: true,
      steps: [
        "Prior close: 5,000 index points.",
        "Seven percent of 5,000 is 350 points.",
        "The corresponding 7% decline level is 5,000 - 350 = 4,650.",
      ],
      conclusion: "Official trigger status requires the applicable live index value, time condition, and official notice.",
    }],
  }),
  page("Read timing conditions and resumption notices", [
    "Market-wide thresholds can have time-dependent consequences. The cited FINRA guide states that Level 1 or Level 2 declines before 3:25 p.m. ET trigger a 15-minute halt, while the same decline at or after 3:25 p.m. does not trigger that halt. It describes Level 3 as suspending trading for the rest of the day, until at least 4 a.m. the following trading day. These are specific U.S. rules and should be verified before live use.",
    "A halt start, expected duration, and actual resumption are separate events. An announcement that a pause should last a certain time does not prove that all markets resumed at the exact same instant or under identical conditions. Record the source, timezone, scope, and actual resumption notice. If a session is near its close or a holiday schedule changes hours, verify how the rule interacts with that schedule.",
    "After a pause, exchanges may have reopening procedures and orders can be handled under relevant rules. An index-level resumption does not establish that every security has completed its own reopening. A security might also be subject to a separate halt. Keep market-wide status and individual-security status as distinct fields, and use official notices for each.",
    "A timeline analysis should record threshold observation, official breaker activation, expected halt interval, any extension or update, and actual resumption. It should also distinguish the date and time zone used by the source. This sequence allows a reviewer to determine whether a long interruption reflects the initial rule, a separate event, a delayed update, or a market-specific condition.",
  ], "Create a timeline for a fictional Level 1 decline at 2:00 p.m. ET, then list which official events are needed to establish when trading actually resumed.", {
    tables: [{
      title: "Circuit-breaker timeline fields",
      headers: ["Field", "Purpose"],
      rows: [
        ["Index value and baseline", "Check the measured decline."],
        ["Threshold and event time", "Determine the applicable level and timing condition."],
        ["Halt and resumption notices", "Verify actual scope and status changes."],
      ],
    }],
  }),
  page("Examine market-wide effects without overclaiming", [
    "A market-wide interruption affects the observation process for many securities, but the resulting price response can differ across instruments. Securities can have different liquidity, news, trading status, and reopening conditions. A broad halt does not imply that every company's value changed for the same reason or by the same amount. Compare the scope of the event with the scope of the conclusion.",
    "Market-wide and individual-security safeguards can overlap. A stock may have a separate LULD or news halt before a broad breaker, and it may not resume at the same time as all other securities. Record each event separately. If a dataset contains only a general market status, it may not answer whether a particular symbol was open, paused, or in a reopening process.",
    "A study of returns around a circuit breaker should define the reference prices, sampling intervals, treatment of halted periods, and event window. A missing price during the pause is not a zero return, and carrying forward the last value can conceal the interruption. Report the method and consider whether conclusions change with the chosen pre- and post-event observations.",
    "The circuit-breaker event is a market state, not a causal explanation for all subsequent movements. A post-resumption decline could reflect news, order imbalance, broad conditions, or other factors. To attribute a specific move to the breaker, a research design would need to distinguish these possibilities. Start with descriptive findings and label causal hypotheses clearly.",
  ], "Outline a descriptive study of prices before and after a market-wide pause, including how you would handle the interruption interval.", {
    definitions: [
      { term: "Interruption interval", explanation: "The time during which a market or security is formally paused under a specified status." },
      { term: "Event window", explanation: "A chosen measurement interval around a defined event, with stated time and sampling rules." },
    ],
  }),
  page("Communicate a circuit-breaker event responsibly", [
    "A public summary should identify the market, index reference, threshold, official activation time, timezone, affected scope, and current status. If the evidence comes from FINRA's general educational guide rather than a live exchange notice, say so. A general rule description is not proof that a particular event happened. For current conditions, consult official market-status publications.",
    "Avoid dramatic or imprecise language such as “all markets shut down” unless the official notice confirms the precise scope. FINRA's explanation concerns listed stocks and describes the relationship to off-exchange trading in listed stocks. Other asset classes and products may have different hours and safeguards. Name the affected instruments and venues as established by the source.",
    "Communications should distinguish an official trigger from a calculated threshold estimate. An analyst can report that an index is near a level, but should not call it a circuit-breaker halt until the applicable trigger and notice are confirmed. If data are delayed, state the timestamp and delay. This prevents readers from mistaking a model estimate or chart alert for an exchange status.",
    "A responsible conclusion explains what the event does and does not tell us. It establishes a temporary change in trading conditions under a rule; it does not guarantee prices after reopening, resolve participant obligations, or determine the value of an individual security. Maintain a link to the current source, date the summary, and revise it if the official rule or event status changes.",
  ], "Write a brief, sourced notice for a hypothetical market-wide pause; separate official facts from a calculated estimate.", {
    examples: [{
      title: "Fact versus estimate in an alert",
      illustrative: true,
      steps: [
        "Calculated estimate: index appears near a stated threshold using a timestamped feed.",
        "Official fact: a market status notice confirms whether a breaker was activated.",
        "Report the source, timestamp, scope, and current status separately.",
      ],
      conclusion: "A threshold estimate must not be presented as an official trading halt.",
    }],
  }),
], [
  choice("What reference does FINRA describe for U.S. market-wide breakers?", "The prior closing value of the S&P 500 Index", ["A single stock's opening price", "The last trade on any exchange", "A brokerage account balance"], "The cited FINRA guide describes thresholds measured from the S&P 500 prior close."),
  choice("What are the three cited threshold levels?", "7%, 13%, and 20%", ["5%, 10%, and 15%", "1%, 2%, and 3%", "8%, 16%, and 24%"], "FINRA's current guide lists 7%, 13%, and 20% levels."),
  choice("Does a 7% arithmetic calculation alone prove a breaker was triggered?", "No; timing and official status must also be verified", ["Yes, always", "Only if one stock also fell", "Only after market close"], "The official event depends on the rule conditions and status record."),
  choice("How does the cited guide describe Level 1 or 2 timing?", "Before 3:25 p.m. ET, they trigger a 15-minute halt; at or after, not under that condition", ["They halt for a full day at any time", "They never halt", "They apply only overnight"], "FINRA describes a time condition for Levels 1 and 2."),
  choice("What does the cited guide say about Level 3?", "It suspends trading for the rest of the day until at least 4 a.m. the next trading day", ["It pauses one stock for five seconds", "It changes the official close", "It guarantees a reopening price"], "The source describes Level 3 as a full-day suspension."),
  choice("What is the first step when classifying a pause?", "Determine its scope and official reason", ["Assume it is market-wide", "Infer the reason from a chart", "Ignore the security identifier"], "Scope and reason distinguish individual safeguards from market-wide breakers."),
  choice("Can an individual stock halt overlap with a market-wide breaker?", "Yes; they are distinct statuses that should be recorded separately", ["No, by definition", "Only after settlement", "Only on weekends"], "Multiple status layers can apply and should not be collapsed."),
  choice("What does a market-wide breaker guarantee about later prices?", "Nothing about the direction or exact reopening price", ["A fixed closing price", "A return to the prior close", "An immediate fill"], "A pause changes conditions but does not guarantee subsequent values."),
  choice("What is needed to verify that a breaker activated?", "An official status notice and its applicable rule conditions", ["A single-stock quote", "A broker's app visibility", "A computed estimate alone"], "An estimate and official activation are different evidence."),
  choice("How should a post-breaker study handle missing pause prices?", "State a method and do not treat missing values as observed zero returns", ["Carry forward silently", "Interpolate without disclosure", "Assume no change"], "Interruption periods need explicit treatment in the analysis."),
]);

const integratedSessionsCaseLesson = makeLesson(5, [
  page("Set up the fictional Maple Systems timeline", [
    "This case uses the fictional Maple Systems security and invented market observations. Assume the scenario occurs on a day when the official NYSE calendar specifies an early close for the relevant market. The case provides a pre-market quote, one core-session trade, a later reported individual-security pause, and a post-resumption observation. It does not provide complete order messages or every venue's feed. Keep each assumption and observation visibly separate.",
    "The research question is descriptive: how do the supplied quote and trade observations differ across the named sessions, and what interruption status was reported? It is not a question about whether a particular person should trade, what price is fair, or whether the pause caused a price change. A narrow question helps keep the calculations reproducible and limits the temptation to infer intent from a few records.",
    "For each row, record the security, venue or source, local timestamp, timezone, session, event type, price, quantity if supplied, and status. The early-close date should be verified from the official calendar. The fictional pause should be classified from its specified notice; if the reason is omitted, mark it unknown. The case intentionally leaves some fields unavailable so the analyst must state where evidence ends.",
    "A session transition can affect comparability. A pre-market quote and a core-session trade are different observation types; a post-resumption print follows a pause and may reflect a reopening process. Any comparison should state those conditions. Do not group all Maple Systems values into one uninterrupted intraday path simply because the records share a calendar date.",
  ], "Build a time-ordered table for the case and mark each entry as an assumption, observation, or calculated value.", {
    tables: [{
      title: "Maple Systems case record types",
      headers: ["Record", "Category", "Required context"],
      rows: [
        ["Early-close schedule", "Official calendar fact", "Venue, market, date, source"],
        ["Pre-market quote", "Fictional observation", "Bid/ask, size, venue, timestamp"],
        ["Pause notice", "Fictional status", "Scope, reason if supplied, timestamp"],
        ["Post-resumption print", "Fictional observation", "Event type, session, source"],
      ],
    }],
  }),
  page("Calculate and label session-specific observations", [
    "Suppose the case gives a pre-market bid of $30.10 and ask of $30.30. The absolute quoted spread is $0.20, calculated as ask minus bid. That result applies to this fictional quote at its specified time and source. It does not show the quantity available unless sizes are supplied, and it does not establish that an order could execute at the midpoint.",
    "Suppose a later core-session trade is recorded at $30.25. It is a trade observation, not another quote. A comparison with the pre-market midpoint of $30.20 would show a five-cent difference, but the calculation does not establish that the transaction was caused by the session change. It also does not tell whether the trade represented the entire market or a particular venue.",
    "A post-resumption trade could be compared with the last pre-pause observation, but the interval contains an interruption and potentially new information. Identify the chosen reference, the pause duration if documented, and the exact event type. If the records do not include a reopening auction or official status, do not assume one occurred.",
    "The case should keep prices to their given precision and report units per share. If a percentage change is requested, show the base and formula. Avoid rounding away small changes or comparing a rounded midpoint with an unrounded trade without explanation. A calculation table should retain inputs so a second reviewer can reproduce each result.",
  ], "Calculate the $30.10/$30.30 spread and midpoint, then state why neither calculation proves an executable price for a later trade.", {
    examples: [{
      title: "Fictional Maple Systems quote",
      illustrative: true,
      steps: [
        "Bid $30.10 and ask $30.30 produce a $0.20 spread.",
        "The midpoint is ($30.10 + $30.30) / 2 = $30.20.",
        "The supplied later $30.25 trade is a separate execution observation.",
      ],
      conclusion: "The arithmetic compares supplied values but does not link a particular order to the quote.",
    }],
  }),
  page("Verify the early close and interruption scope", [
    "Before analyzing the case, verify which NYSE market and product the early-close schedule covers. The official calendar can list several tapes and products with different hours. If the case does not identify the exact market, state that the close time cannot be verified precisely. Do not assume that all exchanges, instruments, or off-exchange venues ended activity at the same time.",
    "The fictional pause is described as applying to Maple Systems only. That makes it an individual-security interruption in the scenario, not a market-wide circuit breaker. If the reason field is absent, mark it unknown. A named halt can be classified only from the actual notice or a clearly stated assumption; a price gap alone is not enough to determine whether the cause was news, LULD, or another procedure.",
    "The pause's start and end times should be aligned to the same timezone and source convention. A status message might indicate the time it was published rather than the instant trading stopped. Record the original time field and any normalization. If the exact event interval is not available, report its duration as unknown instead of estimating from chart gaps.",
    "An early close and an individual halt can occur on the same day but are separate facts. The early close defines a scheduled market boundary for an applicable venue; the halt interrupts one security under a stated process. The case report should identify each separately and avoid treating the halt as the reason for the early close.",
  ], "Write two separate status statements: one about the fictional venue's early close, and one about the single-security pause with its reason marked unknown.", {
    definitions: [
      { term: "Scheduled early close", explanation: "A calendar-defined earlier end to a specified market session." },
      { term: "Security-specific pause", explanation: "An interruption reported for one security under a defined market status." },
    ],
  }),
  page("Analyze what the pause does not reveal", [
    "A pause notice establishes a reported status and scope, not necessarily its full cause or a participant's experience. Without order-level records, the case cannot establish whether a specific order remained open, was canceled, or was executed before the interruption. The broker's accepted-order history and the relevant venue status would be needed to answer a customer-level question.",
    "The last pre-pause quote can become stale during the interruption. It should not be treated as an active price or as a guaranteed reopening level. A post-resumption observation is a new event. If the source does not identify the reopening process, state that the observation type is not established. Do not interpolate a synthetic price path across the pause.",
    "A price difference before and after the pause can be measured if the case supplies compatible values, but the cause is not identified by that difference. New information, market-wide conditions, changed orders, or the interruption itself could be relevant. A causal study would need a design and further observations that distinguish these explanations. The current case supports a bounded descriptive statement only.",
    "Preserve event states in a table: last known pre-pause observation, official pause notice, any updates, official resumption, and first documented post-resumption trade. If one item is absent, label it missing. The absence of a record is not proof that the event did not occur; it may reflect the limited fictional dataset.",
  ], "List three unknowns the Maple Systems dataset cannot resolve and name one record that could answer each.", {
    tables: [{
      title: "Evidence limits around a pause",
      headers: ["Unknown", "Potential evidence"],
      rows: [
        ["Why trading paused", "Official notice or reason code"],
        ["What happened to a customer order", "Accepted order and status history"],
        ["How trading resumed", "Listing-market resumption or auction record"],
      ],
    }],
  }),
  page("Write the final session-aware conclusion", [
    "A useful conclusion identifies the session, data source, calculation, and status. It might state that the fictional pre-market quote had a $0.20 spread and $30.20 midpoint, that a separate core-session trade was reported at $30.25, and that a single-security pause was later reported. Each clause should be traceable to a supplied row and should keep the fictional status clear.",
    "The conclusion should state whether the early-close schedule was verified for the relevant venue. If the market or tape was not identified, qualify the date calculation and request the missing scope. A calendar reference should include year and source. This is especially important because trading hours and overnight availability can change over time.",
    "Do not claim that the pause caused the later trade price, that all markets were halted, or that a customer order executed at the earlier quote. These claims require evidence not included in the case. A report can note that session conditions and the interruption make direct comparisons limited, and can propose what additional records would support a deeper study.",
    "The follow-up request should be specific: official market calendar for the identified product and date, exchange halt notice with reason and timestamps, order and execution status for a particular transaction if relevant, and synchronized quote or trade data across the intended venues. Keep personal or account information out of a general market-data request unless it is necessary and properly authorized.",
  ], "Write a four-sentence conclusion separating the verified calendar, calculated quote, reported pause, and unresolved causal question.", {
    examples: [{
      title: "A bounded conclusion",
      illustrative: true,
      steps: [
        "State that the pre-market spread and midpoint are calculated from the fictional quote.",
        "Identify the later core trade as a separate observation.",
        "Report the pause as security-specific and its reason as unknown.",
        "Name the additional official records needed for further analysis.",
      ],
      conclusion: "A session-aware conclusion does not imply causality or customer-specific execution.",
    }],
  }),
], [
  choice("What is the spread for the fictional $30.10 bid and $30.30 ask?", "$0.20", ["$0.10", "$0.40", "$30.20"], "The ask minus the bid is $30.30 - $30.10 = $0.20."),
  choice("What is the midpoint of the fictional quote?", "$30.20", ["$30.10", "$30.25", "$30.30"], "The average of $30.10 and $30.30 is $30.20."),
  choice("What does the $30.25 later trade represent?", "A separate reported execution observation", ["The pre-market ask", "A guaranteed midpoint fill", "The official early close"], "A trade is distinct from a quote and does not establish how it interacted with earlier quotes."),
  choice("What is established by the fictional single-security pause?", "A reported interruption for that security under the stated scenario", ["A market-wide circuit breaker", "The reason if omitted", "A guaranteed reopening value"], "The scenario limits the pause to one security and leaves its reason unknown."),
  choice("What source verifies a special early close?", "The official venue- and year-specific calendar", ["A regular-day schedule", "An unrelated broker screen", "A price chart"], "Special schedules vary and should be verified for the specific market and date."),
  choice("Can the last quote before the pause guarantee the reopening price?", "No; reopening is a separate event", ["Yes, always", "Only if the spread was narrow", "Only for an overnight session"], "A pre-pause quote is not a guaranteed post-resumption execution price."),
  choice("What data determine an individual order's status during a pause?", "The accepted order and its status history", ["The pause notice alone", "The prior close", "A market-wide index value"], "Customer-specific status requires order records, not only market status."),
  choice("What does a price difference before and after a pause establish alone?", "A difference between selected observations", ["The cause of the difference", "The market's intent", "A guaranteed execution"], "Descriptive arithmetic does not identify the cause."),
  choice("How should an unknown halt reason be reported?", "State that the supplied record does not establish the reason", ["Assume the most common reason", "Infer it from a gap", "Assign blame"], "Unknown evidence should remain explicitly unknown."),
  choice("What should the case's final report separate?", "Calendar facts, calculations, status reports, and unknowns", ["One causal narrative", "Only closing prices", "Broker rules not supplied"], "Separating these categories keeps the conclusion auditable."),
]);

export const authoredMarketSessionLessons: AuthoredMarketLesson[] = [
  sessionFoundationsLesson,
  extendedHoursLesson,
  individualHaltLesson,
  circuitBreakerLesson,
  integratedSessionsCaseLesson,
];
