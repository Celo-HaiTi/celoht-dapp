import {
  buildCourseLessons,
  type AuthoredCourseProfile,
} from "./authored-crypto-protocol-lessons.ts";

const fraudPonziReferences = [
  {
    id: "investor-ponzi-scheme",
    title: "Ponzi Scheme",
    publisher: "U.S. Securities and Exchange Commission Investor.gov",
    url: "https://www.investor.gov/protect-your-investments/fraud/types-fraud/ponzi-scheme",
    accessedAt: "2026-12-19",
  },
  {
    id: "ftc-report-fraud",
    title: "Report Fraud",
    publisher: "Federal Trade Commission",
    url: "https://reportfraud.ftc.gov/",
    accessedAt: "2026-12-19",
  },
  {
    id: "ic3-home",
    title: "Internet Crime Complaint Center",
    publisher: "Federal Bureau of Investigation",
    url: "https://www.ic3.gov/",
    accessedAt: "2026-12-19",
  },
];

const platformVerificationReferences = [
  {
    id: "finra-brokercheck",
    title: "BrokerCheck",
    publisher: "Financial Industry Regulatory Authority",
    url: "https://brokercheck.finra.org/",
    accessedAt: "2026-12-19",
  },
  {
    id: "investor-research-investments",
    title: "Introduction to Investing",
    publisher: "U.S. Securities and Exchange Commission Investor.gov",
    url: "https://www.investor.gov/introduction-investing",
    accessedAt: "2026-12-19",
  },
  {
    id: "ftc-report-fraud-platform",
    title: "Report Fraud",
    publisher: "Federal Trade Commission",
    url: "https://reportfraud.ftc.gov/",
    accessedAt: "2026-12-19",
  },
  {
    id: "cisa-report-incident",
    title: "Report an Incident",
    publisher: "Cybersecurity and Infrastructure Security Agency",
    url: "https://www.cisa.gov/report",
    accessedAt: "2026-12-19",
  },
];

const rugPullReferences = [
  {
    id: "investor-introduction-investing-rug",
    title: "Introduction to Investing",
    publisher: "U.S. Securities and Exchange Commission Investor.gov",
    url: "https://www.investor.gov/introduction-investing",
    accessedAt: "2026-12-19",
  },
  {
    id: "sec-complaint",
    title: "Submit a Tip or Complaint",
    publisher: "U.S. Securities and Exchange Commission",
    url: "https://www.sec.gov/submit-tip-or-complaint",
    accessedAt: "2026-12-19",
  },
  {
    id: "ftc-report-fraud-rug",
    title: "Report Fraud",
    publisher: "Federal Trade Commission",
    url: "https://reportfraud.ftc.gov/",
    accessedAt: "2026-12-19",
  },
  {
    id: "ic3-rug",
    title: "Internet Crime Complaint Center",
    publisher: "Federal Bureau of Investigation",
    url: "https://www.ic3.gov/",
    accessedAt: "2026-12-19",
  },
];

const phishingReferences = [
  {
    id: "cisa-recognize-phishing",
    title: "Recognize and Report Phishing",
    publisher: "Cybersecurity and Infrastructure Security Agency",
    url: "https://www.cisa.gov/secure-our-world/recognize-and-report-phishing",
    accessedAt: "2026-12-19",
  },
  {
    id: "ftc-report-fraud-phishing",
    title: "Report Fraud",
    publisher: "Federal Trade Commission",
    url: "https://reportfraud.ftc.gov/",
    accessedAt: "2026-12-19",
  },
  {
    id: "identity-theft",
    title: "IdentityTheft.gov",
    publisher: "Federal Trade Commission",
    url: "https://www.identitytheft.gov/",
    accessedAt: "2026-12-19",
  },
  {
    id: "ic3-phishing",
    title: "Internet Crime Complaint Center",
    publisher: "Federal Bureau of Investigation",
    url: "https://www.ic3.gov/",
    accessedAt: "2026-12-19",
  },
];

const investigationReferences = [
  {
    id: "ic3-investigation",
    title: "Internet Crime Complaint Center",
    publisher: "Federal Bureau of Investigation",
    url: "https://www.ic3.gov/",
    accessedAt: "2026-12-19",
  },
  {
    id: "ftc-report-fraud-investigation",
    title: "Report Fraud",
    publisher: "Federal Trade Commission",
    url: "https://reportfraud.ftc.gov/",
    accessedAt: "2026-12-19",
  },
  {
    id: "identity-theft-investigation",
    title: "IdentityTheft.gov",
    publisher: "Federal Trade Commission",
    url: "https://www.identitytheft.gov/",
    accessedAt: "2026-12-19",
  },
  {
    id: "cisa-report-investigation",
    title: "Report an Incident",
    publisher: "Cybersecurity and Infrastructure Security Agency",
    url: "https://www.cisa.gov/report",
    accessedAt: "2026-12-19",
  },
];

const incomeTaxReferences = [
  {
    id: "irs-independent-contractor",
    title: "Independent Contractor (Self-Employed) or Employee",
    publisher: "Internal Revenue Service",
    url: "https://www.irs.gov/businesses/small-businesses-self-employed/independent-contractor-self-employed-or-employee",
    accessedAt: "2026-12-19",
  },
  {
    id: "irs-business-expenses",
    title: "Deducting Business Expenses",
    publisher: "Internal Revenue Service",
    url: "https://www.irs.gov/businesses/small-businesses-self-employed/deducting-business-expenses",
    accessedAt: "2026-12-19",
  },
  {
    id: "irs-self-employment-tax",
    title: "Self-Employment Tax",
    publisher: "Internal Revenue Service",
    url: "https://www.irs.gov/businesses/small-businesses-self-employed/self-employment-tax-social-security-and-medicare-taxes",
    accessedAt: "2026-12-19",
  },
];

const form1099References = [
  ...incomeTaxReferences,
  {
    id: "irs-form-1099-k",
    title: "About Form 1099-K",
    publisher: "Internal Revenue Service",
    url: "https://www.irs.gov/forms-pubs/about-form-1099-k",
    accessedAt: "2026-12-19",
  },
];

const sbaPlanningReferences = [
  {
    id: "sba-business-plan",
    title: "Write Your Business Plan",
    publisher: "U.S. Small Business Administration",
    url: "https://www.sba.gov/counseling/plan-your-business/#business-plan",
    accessedAt: "2026-12-19",
  },
  {
    id: "sba-manage-finances",
    title: "Manage Your Finances",
    publisher: "U.S. Small Business Administration",
    url: "https://www.sba.gov/counseling/manage-your-business/#manage-your-finances",
    accessedAt: "2026-12-19",
  },
  {
    id: "irs-estimated-taxes",
    title: "Estimated Taxes",
    publisher: "Internal Revenue Service",
    url: "https://www.irs.gov/businesses/small-businesses-self-employed/estimated-taxes",
    accessedAt: "2026-12-19",
  },
];

const endorsementReferences = [
  {
    id: "ecfr-endorsement-guides",
    title: "Guides Concerning the Use of Endorsements and Testimonials",
    publisher: "Electronic Code of Federal Regulations, 16 CFR Part 255",
    url: "https://www.ecfr.gov/current/title-16/chapter-I/subchapter-B/part-255",
    accessedAt: "2026-12-19",
  },
  {
    id: "ftc-report-fraud-affiliate",
    title: "Report Fraud",
    publisher: "Federal Trade Commission",
    url: "https://reportfraud.ftc.gov/",
    accessedAt: "2026-12-19",
  },
  {
    id: "irs-form-1099-k-affiliate",
    title: "About Form 1099-K",
    publisher: "Internal Revenue Service",
    url: "https://www.irs.gov/forms-pubs/about-form-1099-k",
    accessedAt: "2026-12-19",
  },
];

const profiles: AuthoredCourseProfile[] = [
  {
    courseId: "fraud-ponzi-basics",
    courseSlug: "ponzi-schemes-and-pyramid-models",
    title: "Ponzi Schemes and Pyramid Models",
    systemSummary: "A Ponzi model routes some apparent returns or withdrawals from later participant funds rather than demonstrated enterprise profits. A pyramid model rewards recruitment or requires purchase of participation and makes expansion of the participant base a central source of payment. Both descriptions are factual classifications, not labels to apply solely because an investment is risky or a marketing plan includes commissions.",
    dataModel: "Compare timing and sources of cash: deposits, reported investment gains, operating revenue, withdrawals, referral bonuses, and owner transfers are different entries. Reported account balances can be internal records that do not prove assets exist or are segregated. A sustainable plan can explain revenue, fees, and liabilities; an unsustainable plan leaves a funding gap when recruitment or new deposits slow.",
    operationalModel: "Red flags include guaranteed or implausible returns, inability to explain the revenue-producing activity, pressure to recruit, false scarcity, repeated rollovers, and withdrawals that work only through added deposits or referral conditions. No single clue proves fraud. Preserve statements and communications, stop further transfers if safe, verify independent records, and use the FTC or FBI IC3 as appropriate. Jurisdiction and legal definitions differ; this is consumer-protection education, not a legal determination.",
    coreAnswer: "a cash-flow source and participant dependency that can explain whether reported returns are supported",
    roleAnswer: "promoters and operators control funds and records, while independent reviewers verify evidence without taking control of devices or accounts",
    references: fraudPonziReferences,
  },
  {
    courseId: "fraud-platform-verification",
    courseSlug: "fraudulent-platform-verification",
    title: "Fraudulent Platform Verification",
    systemSummary: "Platform verification asks whether the entity named to the user, the domain actually used, the operator, the registered service provider, and the custody or trading arrangement are the same. FINRA BrokerCheck is relevant to brokers and broker-dealer records in its covered system; SEC Investor.gov provides securities-fraud and investment-research context. A platform's website, testimonials, or onchain address are not substitutes for independent legal and regulatory records.",
    dataModel: "Build separate records for the corporate name, website and SSL identity, application publisher, claimed license, regulator identifier, physical and customer-service address, bank or custody counterparty, terms, fee schedule, and withdrawal status. DNS age or a document's visual quality is weak evidence alone. Verify registration numbers at the relevant official registry and confirm that a claim refers to the exact legal entity and jurisdiction.",
    operationalModel: "A fraudulent platform may clone branding, misuse an unrelated firm's license, promise guaranteed returns, block withdrawals with taxes or verification fees, or introduce a false \"account manager.\" Test with limited, reversible actions only when recovery and privacy risks are understood. Do not send a seed phrase, password, remote-access approval, or another advance payment to investigate. Preserve URLs, timestamps, account screens, payment trails, and representative communications; report through regulator or cyber channels appropriate to the harm.",
    coreAnswer: "independent confirmation that the legal entity, operator, jurisdiction, service, and custody claim align",
    roleAnswer: "the platform operator makes claims and controls operations, while regulators and independent records provide limited verification",
    references: platformVerificationReferences,
  },
  {
    courseId: "fraud-rug-pulls",
    courseSlug: "rug-pulls-and-fake-token-projects",
    title: "Rug Pulls and Fake Token Projects",
    systemSummary: "A rug pull or fake-token case involves a project that loses promised liquidity or value because of privileged contract powers, misleading promotions, liquidity controls, impersonation, or an abrupt abandonment. Chain records can show a contract event or asset transfer, but they do not prove promoter intent, the identity behind a wallet, or that a token was offered in the jurisdiction described.",
    dataModel: "Record the token contract, chain, deployer, deploy and upgrade transactions, liquidity-pool address, lock or vesting state, holder concentration, trading-pair changes, mint, pause, blacklist, fee, burn, ownership or proxy privileges, and social-domain records. Dated onchain evidence is stronger than screenshots. Contract names and symbols are not identifiers; use the verified contract address and source or deployment record, and explain explorer, indexer, and timestamp limits.",
    operationalModel: "Potential warning patterns include honeypot transfer restrictions, concentrated ownership, mutable fees, unlocked or administrator-controlled liquidity, unverified code, name impersonation, coordinated volume, and promotion disconnected from a functioning product. A warning is not proof of an illicit transfer or fraud. Do not probe a suspicious contract with valuable assets or interact with unsolicited links. Preserve transaction IDs and official contract/source links, avoid unauthorized investigations, and report investment claims or cyber incidents to the appropriate official channel.",
    coreAnswer: "a traceable combination of contract powers, liquidity changes, token distribution, and promotional evidence",
    roleAnswer: "deployers and privileged signers control named contract functions, while public chain and official records provide only bounded evidence",
    references: rugPullReferences,
  },
  {
    courseId: "fraud-phishing-social-engineering",
    courseSlug: "phishing-and-social-engineering",
    title: "Phishing and Social Engineering",
    systemSummary: "Phishing uses deceptive digital or voice messages to obtain information, actions, or access; social engineering can operate through urgency, authority, familiarity, fear, or promised benefit. CISA guidance distinguishes recognizable warning signs and reporting. A message with a misspelling or unusual domain is not automatically malicious, while a polished message may still be fraudulent.",
    dataModel: "Capture the sender address, displayed name, destination domain or number, full URL or link target, message timestamp, attachment hash if the file is already available, account and event identifiers, and exact request. Authentication or authorization details belong in a separate evidence log. Verify requests using a channel the recipient independently selects, not a number or link supplied in the suspicious message.",
    operationalModel: "Common attack paths are credential harvesting, malicious attachments, remote-access requests, wallet seed-phrase requests, fake support, account-recovery coercion, QR-code diversion, and payment redirection. If compromise is possible, use a known-clean device to change credentials, revoke sessions and recovery methods, notify the legitimate provider, and preserve evidence. Do not download software or disclose passwords and recovery phrases for an investigation. Identity-theft, financial-loss, and cyber-incident reporting routes differ by harm and jurisdiction.",
    coreAnswer: "a deceptive request that seeks information, access, payment, or a consequential action",
    roleAnswer: "an attacker manipulates a recipient or channel, while the legitimate organization, platform, or service can independently confirm or deny the request",
    references: phishingReferences,
  },
  {
    courseId: "fraud-investigation",
    courseSlug: "fraud-investigation-and-evidence-review",
    title: "Fraud Investigation and Evidence Review",
    systemSummary: "A fraud investigation separates allegation, observation, hypothesis, corroboration, and conclusion. The process identifies when an event occurred, who controlled relevant accounts or devices within the evidence, what action changed funds or access, and how a conclusion would be falsified. An informal review should not present suspicion as a legal finding or seize a person's accounts, devices, or data.",
    dataModel: "A useful evidence register assigns a source, creator, collection date, time zone, original location, integrity status, and chain-of-custody note to every item. Typical records include transaction receipts, statements, screenshots with context, email headers, URLs, call details, contract addresses, logs, and written timelines. Screenshots lack metadata and can omit important fields; transaction IDs and official statements require independent verification.",
    operationalModel: "Investigate proportionately: contain account compromise, preserve originals, use read-only copies, redact secrets, and obtain appropriate authorization before examining systems or third-party data. Check source reliability and alternative explanations. Record unknowns, conflicting evidence, jurisdiction, reporting status, and the difference between correlation and proven identity or intent. Escalate credible harm to the platform, bank, regulator, law enforcement, or incident-response channel that has authority. This course does not authorize hacking, impersonation, or private enforcement.",
    coreAnswer: "a reproducible record of facts, sources, uncertainties, and actions that can be reviewed without overstating intent",
    roleAnswer: "authorized investigators collect and test evidence, affected institutions act within their authority, and official agencies determine complaints or legal findings",
    references: investigationReferences,
  },
  {
    courseId: "income-freelancing",
    courseSlug: "freelancing-and-remote-professional-services",
    title: "Freelancing and Remote Professional Services",
    systemSummary: "Freelancing is a service-business model in which an independent provider sells a defined outcome, capacity, or deliverable to a client. Whether a worker is an employee or independent contractor depends on facts and applicable law, not only contract wording. Revenue is not profit, and platform gross payments do not establish net earnings after fees, unpaid time, materials, taxes, or reversals.",
    dataModel: "Track gross billings and gross receipts separately from refunds, platform fees, payment fees, direct costs, allocated overhead, taxes collected, and contractor compensation. A contribution margin for a client or project equals revenue after variable costs, including payment, software, subcontractor, and directly attributable expenses. Irregular or unpaid work does not disappear: estimate scope, revision rounds, support, and payment delay in the project model.",
    operationalModel: "A responsible offer defines deliverables, exclusions, acceptance criteria, revision limits, security, confidentiality, data handling, payment timing, and termination terms. Platform terms, client contracts, and export or professional rules vary. Marketing and portfolio claims should be accurate and disclose paid or affiliate relationships where required. IRS pages distinguish independent-contractor and employee concepts and business-expense records in a U.S. tax context; local tax, labor, licensing, insurance, and contract advice requires jurisdiction-specific professionals.",
    coreAnswer: "a documented service offering whose gross revenue, variable cost, margin, and payment terms are measured separately",
    roleAnswer: "the provider controls the offer and delivery, the client purchases a stated scope, and platforms or tax authorities apply separate contract and reporting rules",
    references: incomeTaxReferences,
  },
  {
    courseId: "income-ecommerce",
    courseSlug: "digital-commerce-and-e-commerce",
    title: "Digital Commerce and E-Commerce",
    systemSummary: "E-commerce combines merchandising, supply, fulfillment, payments, customer rights, taxes, data, and support. Gross sales are not contribution profit: discounts, refunds, chargebacks, shipping subsidies, payment fees, product cost, packaging, duties, marketplace fees, support, and returns remain relevant. \"Digital commerce\" can include downloadable or subscription products, for which delivery, license, cancellation, and consumer-law rules differ from physical goods.",
    dataModel: "Maintain a unit economics table with sale price, tax treatment, discounts, payment and platform fees, merchant or fulfillment costs, shipping received and paid, returns reserve, and direct marketing cost. Contribution margin is revenue after variable product and fulfillment costs. Net income also includes fixed overhead and owner compensation. Track inventory separately from sales, and state currency, jurisdiction, period, and whether 1099-K or similar reports are a tax record rather than proof of profit.",
    operationalModel: "Compare supplier lead times, quality, authenticity, stock, return, warranty, privacy, accessibility, import, and substitution terms. Display accurate pricing and material conditions; honor cancellation, refund, recall, and return duties that apply to the seller and jurisdiction. Platform terms can change fees, search, payout, account or product eligibility. Customer-rights outcomes are jurisdiction-specific; general IRS and SBA materials are not legal, tax, or sales-tax advice.",
    coreAnswer: "a unit and period model that reconciles gross sales to contribution margin and operating cost",
    roleAnswer: "a seller controls the offer and operations, platforms control listed service terms, and customers retain rights under the applicable law and transaction terms",
    references: form1099References,
  },
  {
    courseId: "income-affiliate",
    courseSlug: "affiliate-and-content-monetization",
    title: "Affiliate and Content Monetization",
    systemSummary: "Affiliate and content monetization may link audience attention, sales, subscriptions, advertising, sponsorship, licensing, or community access to revenue. Affiliate compensation is variable and often paid after refund, cancellation, fraud review, or attribution windows. Gross link revenue is not net income; platform fees, ad costs, production, taxes, and chargebacks remain.",
    dataModel: "Track clicks, attributable qualified actions, commissions, reversals, payout timing, traffic source, and audience country or privacy category. A contribution-margin table should distinguish a gross commission from a net commission after direct cost and a period margin after fixed production cost. Cookies, mobile measurement, and platform attribution are incomplete; do not infer causation from a reported last-click metric.",
    operationalModel: "In the United States, FTC endorsement guidance requires clear and conspicuous disclosure of material connections in a relevant context, while platform rules may impose separate disclosure, labeling, and prohibited-content requirements. Disclosure must be understandable near the claim and not hidden in a menu or omitted for links. Content should avoid misleading earnings or experience claims and state uncertain outcomes. Tax reporting and sales restrictions vary by jurisdiction; consult a qualified professional for a person's situation.",
    coreAnswer: "transparent, attributable monetization in which disclosures, direct costs, payout timing, and uncertainty are measurable",
    roleAnswer: "the publisher controls content and disclosure, platforms and merchants control attribution or payout, and consumers should be able to identify material relationships",
    references: endorsementReferences,
  },
  {
    courseId: "income-digital-products",
    courseSlug: "digital-products-and-knowledge-businesses",
    title: "Digital Products and Knowledge Businesses",
    systemSummary: "Digital products include files, courses, software, templates, subscriptions, memberships, and access to knowledge or community. A business is not validated merely by sales: price, refunds, support, churn, customer acquisition cost, production, taxes, privacy, intellectual-property rights, accessibility, and delivery continuity determine sustainability.",
    dataModel: "Separate gross sales, discounts, refunds, payment and platform fees, tax collected or remitted, direct production, customer support, and recurring infrastructure. For subscriptions, track new, active, canceled, returned, and renewed accounts by period, and distinguish recurring gross revenue from retained net revenue. Contribution margin is sales after variable cost; a validation cohort should report sample size, period, question, and failure criteria.",
    operationalModel: "Use clear scope and customer rights: what is licensed or sold, prohibited reuse, cancellation and refund terms, update availability, support, privacy, accessibility, and export or deletion options. Avoid guaranteed-income or outcome claims. Results depend on audience fit, platform reach, effort, and changing terms. Treat expert or legal claims by appropriate credentials and jurisdiction. General IRS recordkeeping and SBA planning resources inform a U.S. small-business baseline but do not replace personal tax or legal advice.",
    coreAnswer: "a repeatable validated offer with disclosed scope, costs, customer terms, recurring metrics, and uncertain outcomes",
    roleAnswer: "the creator supplies the offer and service, the platform or distributor supplies its stated delivery and payment layer, and customers obtain the rights expressed in lawful terms",
    references: [...incomeTaxReferences, sbaPlanningReferences[0]],
  },
  {
    courseId: "income-business-planning",
    courseSlug: "online-business-planning-and-sustainability",
    title: "Online Business Planning and Sustainability",
    systemSummary: "An online-business plan states the customer, offer, distribution channel, cost structure, cash cycle, operating risks, and decision rules. It should separate gross revenue, contribution margin, operating expense, tax or compliance reserve, cash flow, debt, owner withdrawals, and uncertain future growth. A forecast is not a promise.",
    dataModel: "Define a period and units. Gross revenue is completed sales before discounts and variable adjustments. Contribution margin equals revenue minus variable costs. Operating margin also subtracts fixed operating costs; net income includes financing and taxes under the chosen accounting method. Cash flow adds timing of customer receipts, refund obligations, payroll, inventory, taxes, platform reserves, and working capital. Show base, downside, and upside assumptions without presenting a range as probability.",
    operationalModel: "Assess platform dependence, account and payout concentration, supplier quality, cyber and privacy risk, data portability, cancellation, customer refunds, payment disputes, terms changes, advertising volatility, capacity, and owner wellbeing. Build trigger points for stopping spend or revising scope. Compare alternatives only with the same period and definitions. U.S. SBA planning and IRS estimated-tax resources provide general planning and recordkeeping context; tax, entity, employment, consumer, and licensing duties vary and may require jurisdiction-specific professional advice.",
    coreAnswer: "a reconciled plan that distinguishes revenue, margin, operating cost, cash timing, reserves, and downside uncertainty",
    roleAnswer: "the owner decides under documented assumptions, platforms and suppliers impose external terms, and qualified professionals address jurisdiction-specific obligations",
    references: sbaPlanningReferences,
  },
];

const ponziChapterThemes = [
  "Ponzi and pyramid definitions and evidence boundaries",
  "Reported returns, operating revenue, and new-fund dependencies",
  "Recruitment incentives and participant-growth pressure",
  "Guaranteed, implausible, and opaque return claims",
  "Withdrawal delays, rollovers, fees, and account restrictions",
  "False scarcity, urgency, testimonials, and social proof",
  "Cash-flow records, statements, and reconciliation",
  "Referral, commission, and multilevel compensation structures",
  "Cryptocurrency and cross-border claim verification",
  "Victim protection, preservation, and safe response",
  "Reporting routes and jurisdictional limits",
  "Integrated Ponzi and pyramid case review",
] as const;

const platformChapterThemes = [
  "Platform identity, legal entity, and operator verification",
  "Domain, application, branding, and impersonation checks",
  "Broker, adviser, and exchange registration evidence",
  "Custody, segregation, wallet, and settlement claims",
  "Licensing scope, jurisdiction, and regulatory cautions",
  "Fee, spread, payout, and withdrawal-term review",
  "Independent registries, official records, and falsifiable checks",
  "Account-manager scripts and advance-payment pressure",
  "Phishing, cloned support, and remote-access controls",
  "Withdrawal testing, reversibility, and consumer harm",
  "Evidence preservation and regulator reporting",
  "Integrated platform verification case and limitations",
] as const;

const rugPullChapterThemes = [
  "Rug-pull categories and proof boundaries",
  "Contract identity, chain, symbol, and source verification",
  "Liquidity ownership, locks, removal, and pool changes",
  "Mint, burn, pause, blacklist, fee, and upgrade privileges",
  "Holder concentration, deployer activity, and vesting",
  "Honeypot restrictions, transfer traps, and price-impact tests",
  "Promotional coordination, impersonation, and pump signals",
  "Onchain timestamps, explorers, indexers, and attribution limits",
  "Misleading audits, self-attestations, and marketing evidence",
  "Safely pausing, preserving records, and avoiding exploitation",
  "Reporting token fraud and cyber harm",
  "Integrated fake-token evidence review",
] as const;

const phishingChapterThemes = [
  "Phishing, smishing, vishing, and social-engineering definitions",
  "Impersonation, authority, urgency, fear, and familiarity tactics",
  "Domains, sender identity, link targets, and attachment risk",
  "Credential harvesting and multi-factor authentication fatigue",
  "Remote-access scams and fake technical support",
  "Seed phrase, recovery code, and wallet-signature requests",
  "QR codes, payment redirection, and account-recovery diversion",
  "Independent-channel verification and safe response",
  "Compromise containment, credential reset, and session review",
  "Evidence capture, secret handling, and privacy",
  "Identity-theft and cyber-incident reporting routes",
  "Integrated social-engineering case and limits",
] as const;

const investigationChapterThemes = [
  "Allegation, observation, hypothesis, and conclusion",
  "Evidence types, provenance, and admissibility limits",
  "Source integrity, timestamps, time zones, and metadata",
  "Transaction trails, statements, and account-role attribution",
  "Screenshots, chat records, URLs, and email headers",
  "Chain-of-custody, read-only copies, and redaction",
  "Identity, intent, correlation, and alternative explanations",
  "Authorization, privacy, consent, and safe investigation boundaries",
  "Controlling devices and accounts without overreach",
  "Conflict checks, unresolved findings, and escalation",
  "Platform, bank, regulator, and law-enforcement reporting",
  "Fraud evidence-review case and written limitation",
] as const;

const freelancingChapterThemes = [
  "Service offers, scope, and buyer value",
  "Gross billings, receipts, refunds, and cash timing",
  "Contribution margin and project-direct costs",
  "Hourly, fixed-fee, retainer, and milestone pricing",
  "Scoping, revision rounds, acceptance, and unpaid work",
  "Client classification and independent-contractor rules",
  "Platform terms, fees, payout holds, and data controls",
  "Customer refunds, disputes, and professional duties",
  "Marketing claims, portfolio evidence, and transparency",
  "Taxes, recordkeeping, and local compliance boundaries",
  "Insurance, security, privacy, and subcontracting",
  "Integrated freelance unit economics case",
] as const;

const ecommerceChapterThemes = [
  "Gross sales, discounts, refunds, and net revenue",
  "Product cost, packaging, freight, duties, and fees",
  "Contribution margin per SKU and operating margin",
  "Marketplace, direct-channel, and payment economics",
  "Inventory, lead time, stockout, and cash cycles",
  "Supplier, quality, authenticity, and recall controls",
  "Pricing, tax, currency, and cross-border disclosures",
  "Shipping, returns, warranties, and customer support",
  "Refund, chargeback, account, and dispute records",
  "Platform rules and account-continuity risk",
  "Customer rights, privacy, and accessibility",
  "Integrated e-commerce sustainability case",
] as const;

const affiliateChapterThemes = [
  "Affiliate, sponsorship, advertising, and licensing models",
  "Gross commission, payout, refund, and reversal timing",
  "Attribution, links, cookies, and mobile measurement limits",
  "Contribution margin and direct content-production cost",
  "Traffic quality, audience, and platform dependency",
  "Material-connection disclosure and placement",
  "Truthful earnings, experience, and product claims",
  "FTC endorsement duties and platform-specific labels",
  "Privacy, consent, tracking, and audience trust",
  "Tax, 1099-K records, and jurisdictional reporting",
  "Alternative traffic and revenue concentration risks",
  "Integrated monetization and disclosure review",
] as const;

const digitalProductChapterThemes = [
  "Digital-product models and customer value",
  "Market validation, cohorts, and failure criteria",
  "Gross sales, discounts, refunds, and platform fees",
  "Variable production, support, hosting, and payment costs",
  "Subscription churn, renewal, and recurring revenue",
  "Price, licensing, scope, updates, and delivery",
  "Privacy, intellectual property, and accessibility",
  "Support, refunds, cancellation, and service continuity",
  "Earnings claims, testimonials, and uncertain outcomes",
  "Tax, recordkeeping, and platform reporting",
  "Customer security and data export or deletion",
  "Integrated digital-business validation case",
] as const;

const businessPlanningChapterThemes = [
  "Customer, offer, channel, and operating-model scope",
  "Gross revenue, discounts, refunds, and net sales",
  "Contribution margin and variable-cost accounting",
  "Operating margin, fixed costs, and owner compensation",
  "Cash flow, receivables, reserves, and payout timing",
  "Base, downside, and upside assumptions",
  "Platform dependence and account-continuity risk",
  "Customer, supplier, privacy, and cyber dependencies",
  "Marketing uncertainty, CAC, and conversion evidence",
  "Decision triggers, stop rules, and funding limits",
  "Tax, estimated payments, records, and jurisdiction",
  "Integrated sustainability plan and limitation statement",
] as const;

export const authoredFraudIncomeLessons =
  buildCourseLessons(profiles[0], ponziChapterThemes)
    .concat(buildCourseLessons(profiles[1], platformChapterThemes))
    .concat(buildCourseLessons(profiles[2], rugPullChapterThemes))
    .concat(buildCourseLessons(profiles[3], phishingChapterThemes))
    .concat(buildCourseLessons(profiles[4], investigationChapterThemes))
    .concat(buildCourseLessons(profiles[5], freelancingChapterThemes))
    .concat(buildCourseLessons(profiles[6], ecommerceChapterThemes))
    .concat(buildCourseLessons(profiles[7], affiliateChapterThemes))
    .concat(buildCourseLessons(profiles[8], digitalProductChapterThemes))
    .concat(buildCourseLessons(profiles[9], businessPlanningChapterThemes));
