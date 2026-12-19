import type { LessonPage, LessonQuestion } from "./lessons.ts";

const references = [
  {
    id: "cfpb-your-money-your-goals-capstone-final",
    title: "Your Money, Your Goals toolkit",
    publisher: "Consumer Financial Protection Bureau",
    url: "https://www.consumerfinance.gov/consumer-tools/educator-tools/your-money-your-goals/toolkit/",
    accessedAt: "2026-12-19",
  },
  {
    id: "fdic-money-smart-capstone-final",
    title: "Money Smart",
    publisher: "Federal Deposit Insurance Corporation",
    url: "https://www.fdic.gov/consumer-resource-center/money-smart",
    accessedAt: "2026-12-19",
  },
];

const exerciseId = "household-budget-design-chapter-12-lesson-4";
const reviewId = "household-budget-design-chapter-12-lesson-5";

const exercisePages: LessonPage[] = [
  {
    id: "",
    title: "Practical project: define the question and submission",
    editorialStatus: "research_completed",
    learningObjectives: [
      "Create a bounded, fictional household-budget project.",
      "Define the period, units, scope, and evidence requirements.",
      "Separate the learning task from individualized financial advice.",
    ],
    paragraphs: [
      "This practical project asks the learner to analyze a fictional household budget and submit a short, reproducible case memo. The goal is to demonstrate evidence handling, arithmetic, cash-flow timing, scenario comparison, and clear limitations. It is not to diagnose a real family's finances or prescribe which bills to pay. Start with one bounded question, such as: “Under the stated assumptions, how does a three-day delay in one expected deposit affect the dated balance before a listed bill?” The question should specify a period and output so a reviewer can tell what the exercise does and does not answer.",
      "Use only invented household names, account labels, and amounts. State the currency, time horizon, opening balance assumption, and whether values represent posted transactions, bills, forecasts, or planned allocations. Do not copy sensitive bank records into the assignment. A learner can practice the method with a fictional case; collecting personal credentials or full account numbers would add risk without improving the arithmetic. The CFPB's Your Money, Your Goals toolkit provides educator-facing tools for financial conversations and topics such as income, bills, savings, goals, and debt. Use it as a source for learning methods, not as evidence about the invented case.",
      "Define the project deliverables before constructing a table: a scope note, input register, period budget, dated cash-flow schedule, one baseline and two conditional scenarios, evidence references, a peer-check record, and a conclusion with a next evidence question. If the assignment has a strict word or page limit, preserve the source and assumption labels rather than removing them. The work should be compact enough to review but detailed enough that another learner can recalculate the material results. A neat visual layout is not a substitute for auditable inputs or consistent units.",
      "Set explicit exclusions. The project does not assess creditworthiness, legal obligations, tax eligibility, benefit qualification, bank safety, or a particular product's terms. Such questions require current records and relevant jurisdiction-specific sources, which this fictional assignment does not supply. If the learner encounters one, mark it as outside scope and name the type of authoritative information needed to investigate it. FDIC Money Smart is a financial-education program, not a substitute for current institution agreements or professional advice. Cite public sources only for the claims they support.",
      "Create a project header that identifies the question, author, version date, fictional status, period, currency, and scope. Add a short note that all values are invented for instruction. Keep the final conclusion conditional, for example: “Using the supplied dates, the modeled balance is lower during the delay scenario; this does not establish that a real payment will fail.” The assignment is successful when readers can trace inputs to calculations and recognize unresolved evidence—not when the answer claims certainty or selects a supposedly universal household choice.",
    ],
    exercise: "Draft the project header and one bounded question. List two excluded questions that your invented case cannot answer.",
    references,
  },
  {
    id: "",
    title: "Practical project: assemble the evidence register",
    editorialStatus: "research_completed",
    learningObjectives: [
      "Record source, date, unit, period, and status for each input.",
      "Identify missing or conflicting evidence without guessing.",
      "Use educational sources only for supported claims.",
    ],
    paragraphs: [
      "Build the evidence register before calculating. Include a row for each resource, use, balance, and event date that materially affects the question. Useful fields are item, amount or date, currency, period, source, source date, evidence status, and limitation. Status labels may include supplied assumption, documented, expected, planned, estimated, pending, or unknown. Define the labels in the project note so a reader understands them. A pay record may support a historical net amount but not prove that the next deposit will recur. A bill may list an amount and due date but not prove payment cleared.",
      "Match evidence to the claim. If the project states a fictional bill amount, mark it as an invented input. If the project explains what a budget calendar is, cite an educational source that discusses planning tools. If it makes a real-world claim about fees, legal protections, benefits, or account processing, a general toolkit may not be sufficiently specific; the correct authority and jurisdiction must be identified. The CFPB toolkit lists different tools for tracking income, paying bills, getting through the month, dealing with debt, and choosing financial products. That organization supports using a source suitable to the particular question instead of treating one webpage as proof for every claim.",
      "Do not fill gaps just to complete the table. If the date of a variable utility bill is unknown, record “date not supplied.” If two fictional records conflict, preserve both and create a follow-up question. Averaging the values without a method does not resolve the conflict. If an amount is a forecast, describe its basis and uncertainty rather than labeling it verified. An evidence register should make the limits visible; a blank or unknown cell can be academically stronger than a precise but invented number.",
      "For this project, use two source categories. Case inputs are fictional and supplied by the assignment; education references explain general learning methods. Keep them separate in the memo. The FDIC Money Smart site offers financial education resources and learning activities; it does not verify household-specific account details. The CFPB toolkit is also educational and does not establish a learner's legal rights or a person's actual financial status. A reviewer should be able to identify which paragraph uses a source and which calculation uses a supplied assumption without searching through uncited general links.",
      "Before moving on, have a peer audit the register. Ask the peer to pick three rows, locate each cited source or supplied-case instruction, and state what the evidence can and cannot establish. Ask them to flag missing dates, mismatched currencies, and any value that is described as both expected and available. Record the correction or unresolved question. Do not include private data in the peer copy. The purpose of source checking is not to collect more information than the project requires; it is to make the reasoning transparent and appropriately limited.",
    ],
    tables: [{
      title: "Evidence-register review prompts",
      headers: ["Field", "Check", "Example limitation"],
      rows: [
        ["Source", "Can a reader locate it?", "A general toolkit cannot prove a personal bill"],
        ["Date and period", "Does it match the question?", "A prior bill does not guarantee a future amount"],
        ["Status", "Is it fact, forecast, or assumption?", "An expected deposit is not yet available"],
        ["Unit and currency", "Are comparisons consistent?", "Do not sum different currencies without a method"],
      ],
    }],
    exercise: "Create an eight-row evidence register for a fictional case and label one item unknown. Add a limitation to every row.",
    references,
  },
  {
    id: "",
    title: "Practical project: calculate and compare scenarios",
    editorialStatus: "research_completed",
    learningObjectives: [
      "Reconcile a monthly budget using a stated sign convention.",
      "Build a dated cash-flow schedule without double counting.",
      "Compare scenarios while isolating changed assumptions.",
    ],
    paragraphs: [
      "Create a baseline table in one currency and one defined period. List resources separately from uses and label expected amounts. Show the formula for the period remainder as resources minus listed uses. If you include a planned savings transfer, say whether it is an allocation in the plan or a transaction in an account ledger. Do not treat it as both an expense and an available balance. Record every category once. A peer should be able to reproduce the sum with a calculator and identify how each value entered the total. If the question is date-specific, do not stop after the monthly arithmetic.",
      "Build the dated schedule in chronological order. Begin with the opening balance, then add or subtract each expected event on its stated date. Mark events whose dates are unknown and do not assign them convenient dates merely to obtain a complete-looking table. Use one sign convention throughout and check that each event is counted only once. A positive period remainder may coexist with a low interim balance because the timing of inflows and uses differs. The CFPB's cash-flow and bill-calendar tools can inform the educational method of organizing dates; they cannot guarantee the posting time of a real transaction.",
      "Construct Scenario A by changing exactly one stated input from the baseline, such as moving one expected deposit by three days. Keep all other values unchanged and show the affected running balances. Then build Scenario B by changing a different single input, such as a variable-cost estimate, again returning to the baseline before changing it. This design allows the reader to see the contribution of each assumption. If you combine changes, label the scenario as combined and do not attribute its full effect to one factor. These are sensitivity tests, not predictions or probability estimates.",
      "Compare options using the same period and criteria. Potential criteria for this fictional exercise include period remainder, lowest dated modeled balance, and whether an unverified cost is included. Do not choose criteria after seeing which option appears best without disclosing that choice. Explain what the comparison cannot decide. For example, a larger arithmetic remainder does not reveal the household's priorities, the actual location of funds, or whether the changed allocation is acceptable to everyone affected. The assignment should describe the numerical result and separate it from values-based decisions.",
      "Reconcile totals after scenario work. Check that the event schedule does not add a resource or cost already included in the monthly budget a second time. Check that moving an event date changes timing but not the monthly total unless the amount or period actually changes. If a cost is omitted from the case, keep it unknown; do not silently make the reported remainder seem definitive. Write a short calculation note that names the baseline, changed assumption, output, and limitation. This is the evidence trail a reviewer needs to reproduce the exercise and challenge an unsupported conclusion.",
    ],
    formulas: [{
      expression: "Running balance after event = prior running balance + dated inflows − dated uses",
      explanation: "Use only events with stated dates and keep expected, planned, and posted statuses distinct.",
      variables: [
        { symbol: "prior running balance", meaning: "The modeled amount after the preceding dated event." },
        { symbol: "dated inflows", meaning: "Resources assigned to the event date under the scenario assumptions." },
        { symbol: "dated uses", meaning: "Costs assigned to that date; unknown dates must remain marked unknown." },
      ],
    }],
    examples: [{
      title: "Illustrative one-input scenario",
      illustrative: true,
      steps: [
        "Retain the baseline with an expected $1,200 deposit on day 5.",
        "Create a separate scenario moving only that deposit to day 8.",
        "Keep all amounts and other dates fixed, and recalculate affected running balances.",
        "Mark any bills without dates as unknown instead of assigning convenient dates.",
        "Report the modeled difference without calling it a prediction.",
      ],
      conclusion: "The exercise isolates a timing assumption; it does not establish that a real deposit will be delayed.",
    }],
    exercise: "Submit one baseline and two one-input scenarios. For each, report one result, the changed assumption, and one limitation.",
    references,
  },
  {
    id: "",
    title: "Practical project: peer review the method and conclusion",
    editorialStatus: "research_completed",
    learningObjectives: [
      "Use a checklist to test reproducibility and scope.",
      "Separate a reviewer correction from a household decision.",
      "Preserve privacy while requesting useful feedback.",
    ],
    paragraphs: [
      "The peer reviewer should test the work, not choose a household's priorities. Begin by reading the question and scope note. Confirm the currency, dates, period, and whether the case is fictional. Trace a sample of material inputs to the evidence register. Recalculate the monthly total independently and verify the sign convention in the dated schedule. Check that the scenario changes only the declared assumption. The reviewer should record a specific correction or say that no arithmetic correction was identified; broad praise such as “looks good” is not a reproducible review record.",
      "Next, test whether the conclusion follows from the evidence. Does it describe a conditional calculation or overstate certainty? Does it distinguish expected funds from available funds? Does it name omitted costs and missing dates? Does it use general education references only for claims they support? If the conclusion makes a legal, tax, benefits, or account-protection claim, the reviewer should flag the missing jurisdiction-specific authority rather than treating an educational site as enough. FDIC Money Smart and CFPB Your Money, Your Goals are learning resources, not peer review of the submitted case or proof of a real financial position.",
      "Use a fixed review protocol: (1) restate the question, (2) check units and period, (3) reproduce one subtotal, (4) inspect one dated balance, (5) verify the scenario change, (6) trace a source claim, and (7) identify one limitation or next evidence request. This protocol makes the task manageable and helps different reviewers examine the same core features. Record the review date and version of the fictional assignment. If the learner revises a calculation, note what changed so the final memo does not hide the review history.",
      "Protect privacy throughout the review. The case is fictional, so personal account access is neither needed nor appropriate. Do not ask the learner to disclose passwords, recovery phrases, account numbers, names of family members, or documents that identify them. If a real educational program separately approves a de-identified case, follow its secure handling policy and collect only what is necessary. A reviewer's role is to challenge assumptions and check calculations, not to gain authority over a household's decisions or to provide individualized financial, legal, or tax advice.",
      "Finish by separating three review outcomes: calculation correction, evidence question, and interpretation limitation. A correction might change a sum; an evidence question might request the date for an unspecified bill; a limitation might state that the exercise cannot determine a personal choice. These are not interchangeable. The project memo should show each outcome and the learner's response. A peer review can improve clarity and reproducibility, but it does not constitute formal academic approval, professional certification, translation review, or publication authorization. Those require a separate accountable process.",
    ],
    exercise: "Complete the seven-step peer protocol on a fictional submission and record one correction, evidence question, or limitation.",
    references,
  },
  {
    id: "",
    title: "Practical project: submit a qualified final memo",
    editorialStatus: "research_completed",
    learningObjectives: [
      "Present a result with an auditable calculation trail.",
      "Name a limitation and a next evidence question.",
      "Avoid turning an educational scenario into personal advice.",
    ],
    paragraphs: [
      "The final memo should be understandable without oral explanation. Use a short title, question, period, currency, fictional-case notice, and version date. Include a compact evidence register or link each material input to one. Present the baseline formula and a dated schedule, then compare the scenarios under the same criteria. Keep inputs and calculations visible enough for a reviewer to reproduce them. If a value is unknown or estimated, show its status instead of hiding it in a footnote. The CFPB's toolkit and FDIC Money Smart can be listed as educational references, but they do not verify the learner's invented amounts.",
      "A strong result sentence states the conditional finding and its assumptions. For example: “Under the supplied 30-day values, listed resources exceed listed uses by the calculated amount; this result excludes costs without evidence and does not show availability on every due date.” Then state the main limit and next evidence question. Avoid language such as “the family should” unless the assignment specifically involves analyzing a recommendation and identifies who has authority and what evidence supports it. A more cautious sentence can be academically more rigorous than a confident directive.",
      "Use the final review checklist: Is the question bounded? Are the dates and currency consistent? Are expected, planned, documented, and unknown values distinguished? Can another learner reproduce the sums? Are monthly and dated results separated? Does each scenario identify its changed assumption? Are references matched to claims? Are privacy safeguards observed? Does the conclusion name a limitation? If any answer is no, revise the memo or state why the missing piece cannot be supplied. Do not treat a polished worksheet as proof that the underlying case is complete.",
      "Include a short reflection on method. Identify one assumption that most affected the result, one source or case input that required clarification, and one thing the exercise cannot establish. Explain how you would change the analysis if reliable evidence altered that input. This reflection demonstrates learning without turning the exercise into prediction. The FDIC and CFPB resources are designed for financial education; they do not guarantee that any plan will work, determine a universal budget ratio, or replace local professional guidance where that is needed.",
      "Submit only the information the course requires. Do not attach real statements or personal identifiers to improve the appearance of evidence. A fictional example is enough to demonstrate the skill. Label any educational conclusion as such and avoid claiming academic approval, professional review, or certification unless an authorized reviewer actually recorded that status. The capstone is complete as a learning submission when its method, sources, assumptions, calculations, feedback, and limits are clear. It is not a personal financial plan and does not make a learner responsible for decisions affecting real household members.",
    ],
    exercise: "Submit the final memo, evidence register, baseline, two scenarios, peer-check record, and a reflection naming one limitation.",
    references,
  },
];

const exerciseQuestions: Omit<LessonQuestion, "id">[] = [
  {
    type: "multiple-choice",
    prompt: "What is the practical project's central purpose?",
    options: [
      "Practice a reproducible method with fictional inputs",
      "Diagnose a real household's character",
      "Choose bills for a learner's family",
      "Predict future income with certainty",
    ],
    answer: "Practice a reproducible method with fictional inputs",
    explanation: "The project practices evidence handling, calculation, cash-flow analysis, and qualified communication without making personal decisions.",
  },
  {
    type: "multiple-choice",
    prompt: "Which label best describes a deposit that is expected next week?",
    options: ["Already available", "Expected", "Paid", "Verified recurring"],
    answer: "Expected",
    explanation: "An expected future deposit should not be described as already received or guaranteed to recur.",
  },
  {
    type: "multiple-choice",
    prompt: "What should the learner do when a bill date is not provided?",
    options: [
      "Mark the date unknown and request evidence",
      "Assign it to month end without disclosure",
      "Remove the bill",
      "Assume it was already paid",
    ],
    answer: "Mark the date unknown and request evidence",
    explanation: "Unknown timing must remain visible; an invented date would make the schedule appear more complete than the evidence allows.",
  },
  {
    type: "true-false",
    prompt: "A peer reviewer should choose which household priority is most important.",
    answer: false,
    explanation: "A peer can test the method and evidence; household priorities and decisions belong to the people affected.",
  },
  {
    type: "multiple-choice",
    prompt: "How should a one-input scenario be constructed?",
    options: [
      "Change one stated input and hold the baseline's other inputs fixed",
      "Change many values without recording them",
      "Replace the baseline",
      "Describe the scenario as a prediction",
    ],
    answer: "Change one stated input and hold the baseline's other inputs fixed",
    explanation: "Isolating a single change helps show which assumption drives the modeled difference.",
  },
  {
    type: "multiple-choice",
    prompt: "What should a reviewer do with a claim about a specific account's fees?",
    options: [
      "Verify current account terms and applicable authority",
      "Assume a general education page confirms the fee",
      "Treat a prior bill as a current contract",
      "Ignore the jurisdiction",
    ],
    answer: "Verify current account terms and applicable authority",
    explanation: "General educational materials do not establish an individual's current product terms or jurisdiction-specific rights.",
  },
  {
    type: "true-false",
    prompt: "A positive monthly remainder proves that money is available on every bill date.",
    answer: false,
    explanation: "A monthly total does not show the timing of deposits and uses; a dated schedule is needed for that question.",
  },
  {
    type: "multiple-choice",
    prompt: "Which item belongs in a reproducible final memo?",
    options: [
      "Question, assumptions, calculations, limitations, and source notes",
      "Only the preferred option",
      "A personal account password",
      "An unsupported guarantee",
    ],
    answer: "Question, assumptions, calculations, limitations, and source notes",
    explanation: "A reader needs the scope and evidence trail to reproduce and evaluate a conditional finding.",
  },
  {
    type: "multiple-choice",
    prompt: "Which item should a budgeting project not request?",
    options: ["Account password", "Fictional bill amount", "Stated period", "Source-status label"],
    answer: "Account password",
    explanation: "Passwords, recovery phrases, full account numbers, and unnecessary identifying documents are sensitive and not needed for this exercise.",
  },
  {
    type: "multiple-choice",
    prompt: "What does peer review of the exercise establish?",
    options: [
      "That a method was checked for reproducibility, not that a household choice is certified",
      "That every assumption is true",
      "That the course has academic approval",
      "That results will occur in reality",
    ],
    answer: "That a method was checked for reproducibility, not that a household choice is certified",
    explanation: "Peer review can identify corrections and limitations but does not confer academic approval or predict real outcomes.",
  },
];

const reviewPages: LessonPage[] = [
  {
    id: "",
    title: "Knowledge check: interpret the course's central model",
    editorialStatus: "research_completed",
    learningObjectives: [
      "Explain a budget as a model built from defined inputs.",
      "Distinguish a calculation from a value judgment.",
      "State why assumptions and scope must be visible.",
    ],
    paragraphs: [
      "A household budget is a structured representation of resources and planned or recorded uses over a defined period. It is not the household itself. Its result depends on the categories, dates, currency, status of each amount, and evidence supplied. A learner should be able to state the period and scope before interpreting a balance. If the worksheet combines expected deposits with actual transactions, that difference must be labeled. If costs are missing, the model is incomplete for questions those costs could affect. A correct sum cannot repair an undefined question or an unsupported input.",
      "The course has repeatedly separated description, calculation, and choice. A description reports what a source records. A calculation applies an explicit operation to stated values. A choice weighs goals, needs, constraints, and authority. The first two may inform the third, but they do not replace it. A positive remainder is not proof of financial security; a negative result does not explain why a household has a shortfall or what response is possible. Avoid moral conclusions based on a table. Ask what the model can show and what it leaves unknown.",
      "Evidence must match the claim. A current bill or agreement may support a listed amount and due date within its scope. A pay record may support a historical deposit or net amount but not guarantee a future one. A public financial-education resource may explain a method or learning tool but cannot verify an individual balance, legal status, or product term. The CFPB's Your Money, Your Goals toolkit offers tools across goals, income, bills, savings, and debt; the FDIC's Money Smart program provides learning resources. Neither is a substitute for case-specific current records.",
      "A strong model also distinguishes time. A monthly budget compares totals for a period. A dated cash-flow schedule places events in order and calculates a running amount. The monthly total may be positive even when an early bill precedes an expected deposit. Conversely, an intermediate negative number in an invented case does not prove a real payment will fail. Learners must label expected dates, include only supplied events, and keep missing dates visible. If a dated result depends on an assumption, identify that assumption rather than presenting the output as a verified account balance.",
      "The model's purpose is clarity, not certainty. Before accepting a conclusion, check the question, time horizon, units, category rules, source status, and omitted information. Then ask whether the conclusion uses language proportionate to the evidence. If it does not, revise it. A clear limitation is part of good analysis. It lets another reader understand what is supported and what additional evidence would be required. This is an academic skill: transparency, reproducibility, and appropriate scope matter as much as the final number.",
    ],
    exercise: "For one result in your case memo, classify it as a description, calculation, or choice and explain its limit.",
    references,
  },
  {
    id: "",
    title: "Knowledge check: verify arithmetic and classification",
    editorialStatus: "research_completed",
    learningObjectives: [
      "Recompute a period remainder from listed values.",
      "Avoid double counting transfers and allocations.",
      "Explain why arithmetic results remain conditional.",
    ],
    paragraphs: [
      "When evaluating a budget calculation, first confirm the units and period. Resources and uses must refer to compatible dates and currency. Add each included use once, show the operation, and verify the result independently. If a line is an allocation rather than a transaction, label it. If the assignment excludes a category, say so. A reviewer should be able to trace every number to a supplied input or source. When evidence is incomplete, it is valid to calculate a conditional result while clearly stating that it covers only the listed values.",
      "Classification choices affect totals. An internal transfer between accounts is not new household income solely because money moved. A planned savings allocation may be included as a budget use, while an account ledger may record an actual transfer on a date. Count it consistently for the question. Do not subtract the same amount as a planned allocation and again as a later expense if that double counts it. Similarly, do not treat a planned reserve as an existing liquid balance unless the case provides evidence of its location and availability. State the convention and apply it throughout.",
      "A simple example shows the reasoning. If stated period resources are $3,000 and the listed uses total $2,610, the conditional remainder is $390. The equation answers what remains under those inputs and categories. It does not show that the resource deposits will arrive, that no cost is missing, or that the $390 is available on a specific date. If one utility estimate changes, recalculate by replacing the old value rather than adding the new one on top. Mark the changed input and keep the baseline available for comparison.",
      "A numerical check should also confirm signs and order. A dated running balance adds an inflow and subtracts a use on the event date. If an expected deposit occurs after a bill, it should not be included earlier in the schedule. A positive month-end remainder does not erase an earlier timing gap. Conversely, a temporary modeled deficit does not establish an inevitable missed payment. Account terms, additional resources, holds, and payment dates are not known unless the case provides them. Keep those unknowns separate from what the calculation actually establishes.",
      "Explain corrections explicitly. If a peer finds that the same bill appears twice, update the total and record the reason. If the original amount is unsupported, the learner should not silently replace it with a guess. If a transfer classification changes, revise the method and recalculate all affected outputs. The aim is not to preserve the first answer; it is to produce a transparent result that another learner can inspect. Arithmetic is necessary for a reliable budget exercise, but it is only one part of evidence-based financial reasoning.",
    ],
    formulas: [{
      expression: "Remainder = defined resources − each included use counted once",
      explanation: "The result is conditional on the category rules, period, units, and status of the inputs.",
      workedCalculation: "$3,000 − $2,610 = $390 for the stated fictional case.",
    }],
    examples: [{
      title: "Check the conditional remainder",
      illustrative: true,
      steps: [
        "Confirm that the case defines $3,000 of resources for one period.",
        "Confirm that the listed uses total $2,610 and are counted once.",
        "Subtract uses from resources: $3,000 − $2,610 = $390.",
        "Keep the period remainder separate from date-specific availability.",
        "State that omitted costs and uncertain deposits may change interpretation.",
      ],
      conclusion: "The calculation is reproducible under its inputs, but does not prove that the case includes every obligation.",
    }],
    exercise: "Recompute the example after increasing one included cost by $40. State the new result and the exact changed input.",
    references,
  },
  {
    id: "",
    title: "Knowledge check: evaluate evidence and uncertainty",
    editorialStatus: "research_completed",
    learningObjectives: [
      "Match evidence to the claim it can support.",
      "Report unresolved conflicts and unknown values.",
      "Use scenarios without overstating predictive certainty.",
    ],
    paragraphs: [
      "A source is useful only in relation to a claim. A current account statement may support a recorded balance at its date, but pending transactions or later changes may affect current availability. A bill can show an amount and due date without showing that payment cleared. A historical pay record can support a prior deposit without proving that the next deposit is certain. An estimate can inform a scenario if labeled as such. A source map should identify publisher, title, date checked, relevant detail, and the precise claim it supports.",
      "When records conflict, preserve the discrepancy and describe what would resolve it. Do not average two different values just to remove uncertainty, and do not discard the less convenient figure without a reason. If a required date is absent, mark it unknown. If a source is outdated for a current product or rule, seek an authoritative current source for the relevant jurisdiction. A general education toolkit can teach how to organize a budget or ask questions; it cannot establish a household-specific transaction, legal right, tax result, benefit, or contract term.",
      "A scenario changes one or more assumptions for analysis. It is not automatically a prediction or a probability statement. A useful one-variable test keeps the baseline, changes one identified value, and shows which results change. If multiple assumptions change together, name the scenario as combined and explain the purpose. Do not attach probabilities without a defensible dataset and method. The CFPB and FDIC resources cited in this course are educational sources; they do not forecast a particular deposit date or recommend a household's response to a shortfall.",
      "Uncertainty can be expressed without invented precision. Use a range when sources support a range; otherwise identify the unknown input and its effect on the conclusion. For example, if the date of a utility bill is not provided, say that the cash-flow schedule cannot determine its impact before a deposit. Do not assume it falls after payday. A clear statement of missing information can guide the next evidence request and protect the reader from mistaking a simplified scenario for a complete forecast.",
      "Before accepting an evidence-based conclusion, ask whether the source is authoritative for the claim, current enough for the purpose, and within the relevant scope. Ask whether the source proves the value itself or only explains a method. Record limits in plain language. This habit supports careful learning across budgeting, debt, savings, and product comparisons. It also shows academic integrity: citations must support claims, not merely decorate a lesson. If the source cannot answer the question, say so and identify what evidence would be needed.",
    ],
    exercise: "Choose one fictional claim, name a suitable source, and state one important thing that source cannot establish.",
    references,
  },
  {
    id: "",
    title: "Knowledge check: apply fairness, privacy, and scope",
    editorialStatus: "research_completed",
    learningObjectives: [
      "Separate financial analysis from moral judgment.",
      "Use data minimization in a learning exercise.",
      "Respect decision authority and differences among household members.",
    ],
    paragraphs: [
      "A budget worksheet cannot reveal the full context behind a household's choices. It may show a difference between listed resources and uses, but it does not establish carelessness, consent, or which need matters most. Avoid moral labels and universal rules unless a clearly identified source and context support them. A useful educational analysis describes trade-offs, asks what facts are missing, and leaves personal decisions with the people affected. This is not a reason to avoid difficult questions; it is a reason to frame them accurately and respectfully.",
      "Privacy is a core part of sound financial education. Use fictional cases whenever they can teach the same method. Do not ask learners to provide passwords, recovery phrases, full account numbers, or identifying documents for a budgeting exercise. If an authorized program uses a de-identified real case, follow the program's secure handling and consent rules and collect only the necessary fields. A public worksheet does not need sensitive data to teach addition, category classification, evidence mapping, or cash-flow timing.",
      "Households may include people with different needs, goals, access, or decision authority. Do not infer that one person may move shared funds, stop a payment, take on debt, or change another person's allocation. An educational exercise can identify affected parties and list questions for a discussion, but it does not establish agreement. If a case supplies a chosen goal, use it as a case input; if it does not, avoid inventing consensus. Present options under consistent criteria rather than ranking them based on the learner's personal preference.",
      "Fair comparison requires transparent methods. Apply the same period, currency, categories, and evidence standards to each option. Identify who selected the criteria and what information is missing. A lower expense total is not automatically better if the case leaves out consequences or priorities. A larger reserve is not automatically feasible if the amount, timing, or account access is unknown. The numerical analysis can show conditional differences, while the ethical analysis explains whose choices and interests remain outside the worksheet.",
      "A responsible response combines accuracy and care. State the finding, avoid unnecessary personal data, acknowledge varied circumstances, and identify the proper decision owner. If a learner asks for individualized legal, tax, investment, or financial advice, explain that the course is educational and direct them to a qualified source in the relevant jurisdiction. The CFPB and FDIC resources listed here support financial education; their general materials do not settle personal eligibility or suitability. Respectful boundaries improve both learner safety and the academic quality of the analysis.",
    ],
    exercise: "Rewrite one judgmental statement as a neutral finding and a separate, privacy-respecting question.",
    references,
  },
  {
    id: "",
    title: "Knowledge check: synthesize and identify next steps",
    editorialStatus: "research_completed",
    learningObjectives: [
      "Select a conclusion that matches the evidence.",
      "Name one limitation and one verification step.",
      "Explain what a course completion does not certify.",
    ],
    paragraphs: [
      "Synthesis means connecting the question, evidence, calculation, and limitation without allowing any one part to overstate the others. A conclusion should be no broader than the input set. If the evidence supports only a conditional monthly calculation, do not state that the household is secure or that a particular decision is best. If a dated analysis lacks bill dates, say that it cannot evaluate those events. If a source is educational rather than case-specific, identify that boundary. The reader should understand what the result means and what it does not.",
      "Use a final verification sequence: restate the question; confirm dates, units, and categories; check evidence status; reproduce the calculation; compare the baseline and scenarios; inspect privacy and decision authority; review source fit; and write one limitation with a next evidence request. If one of these checks fails, revise the analysis or clearly mark the unresolved issue. The sequence is not a certification checklist for a real household; it is a learning scaffold for transparent reasoning.",
      "The assessment questions test definitions, arithmetic, timing, evidence quality, scenario design, fairness, and privacy. A correct answer should be supported by the lesson explanation, not merely guessed from a phrase. When an answer is wrong, identify whether the misunderstanding concerns a value, a date, an evidence source, or a decision boundary. Revisit the corresponding page and recalculate using the stated inputs. A knowledge check can diagnose learning needs; it does not prove that a learner can manage another person's finances or that a course has received external accreditation.",
      "Academic status must also be described precisely. Research completed means an author has mapped the lesson to identified sources and produced a substantive educational draft. It does not mean a subject-matter expert or academic committee has independently approved every claim. Translation completion and professional language review are separate. Publication approval requires the accountable review process and supporting records. A lesson should not claim a reviewer, certification, or approval that has not been documented. Clear status labels help learners and administrators understand what assurance is actually present.",
      "Finish by naming one next step that is proportionate to the gap. It might be to verify an input, find a current jurisdictional source, revise a confusing calculation, obtain an authorized academic review, or request professional translation review. The next step should not imply that an unresolved financial decision has been made. The purpose of this course is to teach methods for organizing information and reasoning about trade-offs. Learners should leave able to question assumptions, reproduce a calculation, protect privacy, and communicate uncertainty without mistaking a classroom exercise for individualized advice.",
    ],
    exercise: "Write a three-line synthesis: supported finding, principal limitation, and the next verification or review step.",
    references,
  },
];

const reviewQuestions: Omit<LessonQuestion, "id">[] = [
  {
    type: "multiple-choice",
    prompt: "What does a household budget calculation establish?",
    options: [
      "A conditional result under defined inputs and categories",
      "A universal financial rule",
      "That no cost was omitted",
      "A household's priorities",
    ],
    answer: "A conditional result under defined inputs and categories",
    explanation: "A calculation supports only the result implied by its defined inputs, scope, period, and assumptions.",
  },
  {
    type: "number",
    prompt: "What is $3,000 in stated resources minus $2,610 in listed uses?",
    answer: 390,
    explanation: "$3,000 − $2,610 = $390 for the supplied case.",
  },
  {
    type: "true-false",
    prompt: "A positive month-end remainder proves funds are available before every bill due date.",
    answer: false,
    explanation: "A period total does not show the order or date-specific availability of resources and uses.",
  },
  {
    type: "multiple-choice",
    prompt: "Which source best supports the stated amount on a particular current bill?",
    options: [
      "The current bill or agreement",
      "A general educator toolkit",
      "A social media post",
      "An unrelated past budget",
    ],
    answer: "The current bill or agreement",
    explanation: "A current case-specific document is more suitable evidence for that bill detail than a general learning source.",
  },
  {
    type: "multiple-choice",
    prompt: "What should a learner do when two records disagree?",
    options: [
      "Preserve the discrepancy and identify a follow-up check",
      "Average the values without explanation",
      "Delete the less convenient record",
      "Call both values verified",
    ],
    answer: "Preserve the discrepancy and identify a follow-up check",
    explanation: "An unresolved conflict should be visible until evidence supports a defensible reconciliation.",
  },
  {
    type: "multiple-choice",
    prompt: "How should a stress scenario be described?",
    options: [
      "As a conditional test of stated assumptions",
      "As a prediction",
      "As a guaranteed outcome",
      "As proof that all other inputs will remain fixed",
    ],
    answer: "As a conditional test of stated assumptions",
    explanation: "A scenario explores how results change under chosen inputs; it is not necessarily a forecast.",
  },
  {
    type: "true-false",
    prompt: "A planned savings allocation is proof of an existing accessible account balance.",
    answer: false,
    explanation: "A plan does not establish that funds were transferred, remain available, or are accessible.",
  },
  {
    type: "multiple-choice",
    prompt: "Which practice best protects learner privacy?",
    options: [
      "Use fictional inputs and avoid collecting unnecessary account details",
      "Request recovery phrases to verify arithmetic",
      "Publish names with balances",
      "Store all account numbers in the project",
    ],
    answer: "Use fictional inputs and avoid collecting unnecessary account details",
    explanation: "Fictional cases teach the method without collecting sensitive identifiers or credentials.",
  },
  {
    type: "multiple-choice",
    prompt: "Which is an appropriate limitation to identify in a final case memo?",
    options: ["Dates missing for some listed costs", "A guaranteed future outcome", "A household's presumed priorities", "An unsupported legal conclusion"],
    answer: "Dates missing for some listed costs",
    explanation: "Missing dates limit a dated cash-flow conclusion and should be stated rather than replaced with guesses.",
  },
  {
    type: "multiple-choice",
    prompt: "What does `research_completed` mean for these lesson drafts?",
    options: [
      "Sources were mapped to substantive content; formal academic approval is still separate",
      "A committee approved every claim",
      "Translations are professionally certified",
      "The course is accredited",
    ],
    answer: "Sources were mapped to substantive content; formal academic approval is still separate",
    explanation: "Research status records authorship and source mapping, not external academic approval, certification, or accreditation.",
  },
];

function makeAuthoredLesson(
  lessonId: string,
  pages: LessonPage[],
  questions: Omit<LessonQuestion, "id">[],
) {
  return {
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
}

export const authoredHouseholdCapstoneExerciseLesson =
  makeAuthoredLesson(exerciseId, exercisePages, exerciseQuestions);
export const authoredHouseholdCapstoneReviewLesson =
  makeAuthoredLesson(reviewId, reviewPages, reviewQuestions);
