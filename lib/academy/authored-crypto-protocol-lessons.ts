import type { LessonPage, LessonQuestion } from "./lessons.ts";

export type AuthoredCourseProfile = {
  courseId: string;
  courseSlug: string;
  title: string;
  systemSummary: string;
  dataModel: string;
  operationalModel: string;
  coreAnswer: string;
  roleAnswer: string;
  references: LessonPage["references"];
};

export type AuthoredCourseLesson = {
  courseId: string;
  lessonId: string;
  language: "en";
  pages: [LessonPage, LessonPage, LessonPage, LessonPage, LessonPage];
  questions: LessonQuestion[];
};

const bitcoinReferences = [
  {
    id: "bitcoin-developer-blockchain",
    title: "Block Chain",
    publisher: "Bitcoin Developer Guide",
    url: "https://developer.bitcoin.org/devguide/block_chain.html",
    accessedAt: "2026-12-19",
  },
  {
    id: "bitcoin-developer-transactions",
    title: "Transactions",
    publisher: "Bitcoin Developer Guide",
    url: "https://developer.bitcoin.org/devguide/transactions.html",
    accessedAt: "2026-12-19",
  },
  {
    id: "bitcoin-developer-wallets",
    title: "Wallets",
    publisher: "Bitcoin Developer Guide",
    url: "https://developer.bitcoin.org/devguide/wallets.html",
    accessedAt: "2026-12-19",
  },
  {
    id: "bitcoin-developer-network",
    title: "P2P Network",
    publisher: "Bitcoin Developer Guide",
    url: "https://developer.bitcoin.org/devguide/p2p_network.html",
    accessedAt: "2026-12-19",
  },
  {
    id: "bitcoin-developer-mining",
    title: "Mining",
    publisher: "Bitcoin Developer Guide",
    url: "https://developer.bitcoin.org/devguide/mining.html",
    accessedAt: "2026-12-19",
  },
];

const ethereumReferences = [
  {
    id: "ethereum-developer-docs",
    title: "Ethereum Developer Documentation",
    publisher: "Ethereum.org",
    url: "https://ethereum.org/en/developers/docs/",
    accessedAt: "2026-12-19",
  },
  {
    id: "ethereum-accounts",
    title: "Accounts",
    publisher: "Ethereum.org",
    url: "https://ethereum.org/en/developers/docs/accounts/",
    accessedAt: "2026-12-19",
  },
  {
    id: "ethereum-transactions",
    title: "Transactions",
    publisher: "Ethereum.org",
    url: "https://ethereum.org/en/developers/docs/transactions/",
    accessedAt: "2026-12-19",
  },
  {
    id: "ethereum-gas",
    title: "Gas and Fees",
    publisher: "Ethereum.org",
    url: "https://ethereum.org/en/developers/docs/gas/",
    accessedAt: "2026-12-19",
  },
  {
    id: "ethereum-pos",
    title: "Proof-of-stake",
    publisher: "Ethereum.org",
    url: "https://ethereum.org/en/developers/docs/consensus-mechanisms/pos/",
    accessedAt: "2026-12-19",
  },
  {
    id: "ethereum-smart-contracts",
    title: "Introduction to Smart Contracts",
    publisher: "Ethereum.org",
    url: "https://ethereum.org/en/developers/docs/smart-contracts/",
    accessedAt: "2026-12-19",
  },
];

const celoReferences = [
  {
    id: "celo-learn",
    title: "Discover Celo",
    publisher: "Celo Documentation",
    url: "https://docs.celo.org/learn/",
    accessedAt: "2026-12-19",
  },
  {
    id: "celo-l2-architecture",
    title: "L2 Architecture",
    publisher: "Celo Documentation",
    url: "https://docs.celo.org/learn/network/architecture",
    accessedAt: "2026-12-19",
  },
  {
    id: "celo-token-duality",
    title: "CELO Token Duality",
    publisher: "Celo Documentation",
    url: "https://docs.celo.org/learn/protocol/celo-token",
    accessedAt: "2026-12-19",
  },
  {
    id: "celo-gas-fees",
    title: "Getting CELO for Gas Fees",
    publisher: "Celo Documentation",
    url: "https://docs.celo.org/learn/gas-fees",
    accessedAt: "2026-12-19",
  },
  {
    id: "celo-governance",
    title: "Celo Governance",
    publisher: "Celo Documentation",
    url: "https://docs.celo.org/learn/protocol/governance/voting-in-governance-using-mondo.md",
    accessedAt: "2026-12-19",
  },
];

const altcoinReferences = [
  {
    id: "ethereum-token-standards-overview",
    title: "Token Standards",
    publisher: "Ethereum.org",
    url: "https://ethereum.org/en/developers/docs/standards/tokens/",
    accessedAt: "2026-12-19",
  },
  {
    id: "erc20-token-standard",
    title: "ERC-20: Token Standard",
    publisher: "Ethereum Improvement Proposals",
    url: "https://eips.ethereum.org/EIPS/eip-20",
    accessedAt: "2026-12-19",
  },
  {
    id: "fsb-crypto-asset-recommendations",
    title: "High-level Recommendations for Crypto-asset Activities and Markets",
    publisher: "Financial Stability Board",
    url: "https://www.fsb.org/2023/07/high-level-recommendations-for-the-regulation-supervision-and-oversight-of-crypto-asset-activities/",
    accessedAt: "2026-12-19",
  },
  {
    id: "bitcoin-developer-blockchain-for-token-comparison",
    title: "Block Chain",
    publisher: "Bitcoin Developer Guide",
    url: "https://developer.bitcoin.org/devguide/block_chain.html",
    accessedAt: "2026-12-19",
  },
];

const stablecoinReferences = [
  {
    id: "fsb-global-stablecoin-recommendations",
    title: "Recommendations for Global Stablecoin Arrangements",
    publisher: "Financial Stability Board",
    url: "https://www.fsb.org/2023/07/high-level-recommendations-for-the-regulation-supervision-and-oversight-of-global-stablecoin-arrangements-final-report/",
    accessedAt: "2026-12-19",
  },
  {
    id: "bis-cpmi-iosco-stablecoin-arrangements",
    title: "Application of the Principles for Financial Market Infrastructures to Stablecoin Arrangements",
    publisher: "Committee on Payments and Market Infrastructures and IOSCO",
    url: "https://www.bis.org/cpmi/publ/d206.htm",
    accessedAt: "2026-12-19",
  },
  {
    id: "ethereum-transaction-documentation-stablecoin",
    title: "Transactions",
    publisher: "Ethereum.org",
    url: "https://ethereum.org/en/developers/docs/transactions/",
    accessedAt: "2026-12-19",
  },
  {
    id: "ethereum-token-standards-stablecoin",
    title: "Token Standards",
    publisher: "Ethereum.org",
    url: "https://ethereum.org/en/developers/docs/standards/tokens/",
    accessedAt: "2026-12-19",
  },
];

const tokenStandardReferences = [
  {
    id: "ethereum-token-standards",
    title: "Token Standards",
    publisher: "Ethereum.org",
    url: "https://ethereum.org/en/developers/docs/standards/tokens/",
    accessedAt: "2026-12-19",
  },
  {
    id: "erc20-token-standard",
    title: "ERC-20: Token Standard",
    publisher: "Ethereum Improvement Proposals",
    url: "https://eips.ethereum.org/EIPS/eip-20",
    accessedAt: "2026-12-19",
  },
  {
    id: "erc721-nft-standard",
    title: "ERC-721: Non-Fungible Token Standard",
    publisher: "Ethereum Improvement Proposals",
    url: "https://eips.ethereum.org/EIPS/eip-721",
    accessedAt: "2026-12-19",
  },
  {
    id: "erc1155-multi-token-standard",
    title: "ERC-1155: Multi Token Standard",
    publisher: "Ethereum Improvement Proposals",
    url: "https://eips.ethereum.org/EIPS/eip-1155",
    accessedAt: "2026-12-19",
  },
];

const cryptoExchangeReferences = [
  {
    id: "finra-crypto-assets",
    title: "Crypto Assets",
    publisher: "Financial Industry Regulatory Authority",
    url: "https://www.finra.org/investors/investing/investment-products/crypto-assets",
    accessedAt: "2026-12-19",
  },
  {
    id: "fsb-crypto-asset-recommendations",
    title: "High-level Recommendations for Crypto-asset Activities and Markets",
    publisher: "Financial Stability Board",
    url: "https://www.fsb.org/2023/07/high-level-recommendations-for-the-regulation-supervision-and-oversight-of-crypto-asset-activities/",
    accessedAt: "2026-12-19",
  },
  {
    id: "ethereum-smart-contracts-exchanges",
    title: "Introduction to Smart Contracts",
    publisher: "Ethereum.org",
    url: "https://ethereum.org/en/developers/docs/smart-contracts/",
    accessedAt: "2026-12-19",
  },
];

const cryptoBridgeReferences = [
  {
    id: "ethereum-bridges",
    title: "Blockchain Bridges",
    publisher: "Ethereum.org",
    url: "https://ethereum.org/en/bridges/",
    accessedAt: "2026-12-19",
  },
  {
    id: "ethereum-smart-contracts-bridges",
    title: "Introduction to Smart Contracts",
    publisher: "Ethereum.org",
    url: "https://ethereum.org/en/developers/docs/smart-contracts/",
    accessedAt: "2026-12-19",
  },
  {
    id: "celo-l2-architecture-bridges",
    title: "L2 Architecture",
    publisher: "Celo Documentation",
    url: "https://docs.celo.org/learn/network/architecture",
    accessedAt: "2026-12-19",
  },
  {
    id: "fsb-crypto-asset-recommendations-bridges",
    title: "High-level Recommendations for Crypto-asset Activities and Markets",
    publisher: "Financial Stability Board",
    url: "https://www.fsb.org/2023/07/high-level-recommendations-for-the-regulation-supervision-and-oversight-of-crypto-asset-activities/",
    accessedAt: "2026-12-19",
  },
];

const cryptoResearchReferences = [
  {
    id: "finra-crypto-assets-research",
    title: "Crypto Assets",
    publisher: "Financial Industry Regulatory Authority",
    url: "https://www.finra.org/investors/investing/investment-products/crypto-assets",
    accessedAt: "2026-12-19",
  },
  {
    id: "fsb-crypto-asset-recommendations-research",
    title: "High-level Recommendations for Crypto-asset Activities and Markets",
    publisher: "Financial Stability Board",
    url: "https://www.fsb.org/2023/07/high-level-recommendations-for-the-regulation-supervision-and-oversight-of-crypto-asset-activities/",
    accessedAt: "2026-12-19",
  },
  {
    id: "ethereum-developer-docs-research",
    title: "Ethereum Developer Documentation",
    publisher: "Ethereum.org",
    url: "https://ethereum.org/en/developers/docs/",
    accessedAt: "2026-12-19",
  },
  {
    id: "bitcoin-developer-guide-research",
    title: "Bitcoin Developer Guide",
    publisher: "Bitcoin Developer Documentation",
    url: "https://developer.bitcoin.org/devguide/",
    accessedAt: "2026-12-19",
  },
];

const profiles: AuthoredCourseProfile[] = [
  {
    courseId: "crypto-bitcoin",
    courseSlug: "bitcoin-protocol-and-use",
    title: "Bitcoin: Protocol and Use",
    systemSummary: "Bitcoin is a peer-to-peer system for transferring bitcoin under shared protocol rules. Wallets construct and sign transactions; nodes relay and independently validate; miners assemble candidate blocks and perform proof of work. These are separate roles, and a miner does not have authority to make invalid transactions acceptable to validating nodes.",
    dataModel: "Bitcoin transactions spend specific earlier outputs and create new outputs. The wallet's displayed balance is a convenient aggregation of outputs that meet its spending and confirmation policy, not a balance stored in a single account field. Amounts are represented in satoshis, while addresses encode a destination or script pattern rather than identifying a person.",
    operationalModel: "Bitcoin's proof-of-work chain orders valid blocks, and full nodes enforce consensus rules locally. A transaction can be observed in a mempool, included in a block, and later receive additional confirmations; these states are not interchangeable. Confirmation depth changes the evidence about reorganization risk but is not a universal instant-finality switch.",
    coreAnswer: "unspent transaction outputs",
    roleAnswer: "miners propose blocks while validating nodes enforce consensus rules",
    references: bitcoinReferences,
  },
  {
    courseId: "crypto-ethereum",
    courseSlug: "ethereum-and-smart-contracts",
    title: "Ethereum and Smart Contracts",
    systemSummary: "Ethereum is a programmable network where transactions update a shared state through the Ethereum Virtual Machine. Externally owned accounts authorize transactions with keys, while contract accounts contain code and state. A contract call is a state transition executed under protocol rules, not a guarantee that the application's design or external data is correct.",
    dataModel: "Ethereum records account state, including balances and nonces, and contract storage. Transactions include a sender, destination or contract creation, value or input data, nonce, gas constraints, and signature. Gas accounts for execution resources; a transaction's maximum fee settings and actual execution cost are distinct values.",
    operationalModel: "Ethereum currently uses proof of stake. Validators check proposed blocks and attest to chain history under consensus rules; execution clients process transactions and consensus clients coordinate the proof-of-stake chain. Inclusion, execution success, and protocol finality are related but distinct states, so interfaces and applications should explain which one they report.",
    coreAnswer: "accounts and shared state",
    roleAnswer: "validators attest to blocks while execution clients check state transitions",
    references: ethereumReferences,
  },
  {
    courseId: "crypto-celo",
    courseSlug: "celo-blockchain-and-mobile-finance",
    title: "Celo Blockchain and Mobile Finance",
    systemSummary: "Celo's current documentation describes Celo as an Ethereum Layer 2 using the OP Stack, with an EVM-compatible execution layer, Ethereum settlement, and a separate data-availability component. Architecture and operational details can change, so learners should check current official specifications before relying on a deployment-specific property.",
    dataModel: "Celo supports EVM-compatible applications and documents CELO token duality: the native currency and ERC-20 interface reflect the same account balance without a wrap-and-unwrap step. Celo documentation also describes fee abstraction for compatible wallets and supported tokens; that capability depends on wallet implementation and network rules rather than applying to every wallet or transaction context.",
    operationalModel: "Celo's L2 architecture has roles and settlement paths that differ from Ethereum L1. Current architecture documentation describes a sequencer gathering transactions and submitting L2 blocks for settlement, with full nodes maintaining state and interacting with Ethereum. Do not equate the L2 sequencer role with Ethereum L1 validators or assume that a wallet's confirmation label describes every settlement stage.",
    coreAnswer: "an Ethereum Layer 2 with EVM-compatible execution",
    roleAnswer: "the L2 sequencer proposes blocks while Ethereum provides the documented settlement layer",
    references: celoReferences,
  },
  {
    courseId: "crypto-altcoins",
    courseSlug: "altcoin-and-token-analysis",
    title: "Altcoin and Token Analysis",
    systemSummary: "An altcoin is a broad market label, not a technical category with one shared design. A project may operate a separate network, issue a token on another chain, or combine governance, access, payment, and incentive functions. Identify the protocol, contract, issuer or maintainers, and the actual rights described by primary sources before assessing claims about purpose, scarcity, adoption, or value.",
    dataModel: "A token's recorded supply, balances, transfer rules, and administrative powers depend on its chain and implementation. An interface such as ERC-20 can standardize common interactions, but the interface does not define the issuer's legal obligations, guarantee a token's economic utility, or prove that every implementation follows the expected behavior safely. Distinguish protocol-level assets from contract-issued tokens and state how supply metrics were obtained.",
    operationalModel: "Network consensus, token governance, contract administration, and offchain issuer decisions are separate control surfaces. A vote-weighted token may influence a defined governance process without granting ownership of a company or unilateral protocol control. Upgrade keys, mint or pause powers, bridge dependencies, and concentrated holdings can create material risks. Analyze each power from source code, governance documents, and dated onchain evidence rather than a project's promotional description.",
    coreAnswer: "a defined protocol or token design with model-specific functions, supply rules, and risks",
    roleAnswer: "token functions and issuer or governance claims must be checked against protocol rules and primary evidence",
    references: altcoinReferences,
  },
  {
    courseId: "crypto-stablecoins",
    courseSlug: "stablecoins-and-digital-money",
    title: "Stablecoins and Digital Money",
    systemSummary: "A stablecoin is designed to maintain a value relative to a reference asset or basket, but the name does not guarantee a peg, redemption right, reserve quality, or legal status. A stablecoin arrangement can include an issuer, reserve manager, custodian, exchanges, wallet providers, smart contracts, and governance. Analyze those functions and dependencies instead of treating the token as equivalent to bank money or central-bank money.",
    dataModel: "A token balance on a blockchain is only one part of the arrangement. The reference price, redemption process, reserve composition, custody, audit or attestation scope, fees, and legal claim may be defined by different entities and documents. Fiat-referenced, crypto-collateralized, and algorithmic designs do not share the same stabilization mechanism. Market-price data and issuer redemption are separate evidence and may diverge during stress.",
    operationalModel: "Stability depends on credible mechanisms and functioning markets, not solely on a smart contract or an issuer's stated target. Redemptions may be limited to eligible users, subject to terms, or unavailable through a given venue; collateral can fall in value and algorithmic feedback can fail. The CPMI-IOSCO and FSB materials emphasize governance, risk management, disclosure, redemption, and cross-border oversight, while actual legal protections remain jurisdiction-specific.",
    coreAnswer: "a design intended to track a reference value, with model-specific backing, rights, and risks",
    roleAnswer: "issuers, reserve custodians, redemption providers, and protocol participants can have distinct responsibilities",
    references: stablecoinReferences,
  },
  {
    courseId: "crypto-token-standards",
    courseSlug: "token-standards-and-digital-assets",
    title: "Token Standards and Digital Assets",
    systemSummary: "A token standard specifies a shared interface and behavioral expectations for contracts in a particular ecosystem. ERC-20 describes fungible-token functions and events; ERC-721 tracks distinct token identifiers; ERC-1155 supports multiple token types through one interface. Standards can improve compatibility, but a familiar interface does not establish that an implementation is secure, that metadata is permanent, or that a token conveys a particular legal right.",
    dataModel: "ERC-20 balances and allowances, ERC-721 ownership by token identifier, and ERC-1155 balances by account and token identifier represent different models. Applications must use the correct events, return values, decimals or identifiers, approval scope, and receiver behavior. Integrators should not infer semantics from a symbol or interface name alone; they should inspect the contract, test edge cases, and handle nonstandard or failed behavior safely.",
    operationalModel: "Token integrations expose users and applications to permission and implementation risks. An allowance can authorize a third party to move a defined token amount, while operator approvals may grant broader control over a collection or token set. Metadata can depend on offchain storage or mutable contract logic. Safe transfer callbacks, interface detection, upgrade mechanisms, and indexing behavior are standard-specific details that must be verified before an application relies on them.",
    coreAnswer: "a shared contract interface with standard-specific transfer, ownership, or balance behavior",
    roleAnswer: "a standard defines interface expectations but does not guarantee implementation safety, metadata permanence, or legal rights",
    references: tokenStandardReferences,
  },
  {
    courseId: "crypto-exchanges",
    courseSlug: "crypto-exchanges-and-market-infrastructure",
    title: "Crypto Exchanges",
    systemSummary: "Crypto-asset trading venues include centralized intermediaries and decentralized protocols, and the term exchange does not by itself identify custody, execution, settlement, or legal status. A centralized service may maintain customer records on its own systems and control withdrawals, while a decentralized exchange commonly executes trades through smart contracts and onchain liquidity. Analyze the venue's actual model and jurisdiction-specific disclosures rather than assuming that a trading interface provides the safeguards of a securities exchange.",
    dataModel: "A displayed account balance at a custodial platform may be an entry in the platform's internal ledger; it is not necessarily a separate onchain asset controlled by the customer. In an onchain swap, the transaction interacts with contracts and changes token balances according to contract rules, fees, and available liquidity. Order books, pool reserves, quotes, trade confirmations, custody statements, and blockchain records represent different evidence and must not be treated as interchangeable.",
    operationalModel: "Venue risks vary with custody, key management, market structure, conflicts, liquidity, smart-contract permissions, and the ability to suspend or reverse service actions. A visible quote does not guarantee execution at that price, and a blockchain transaction does not establish that an offchain venue has settled a customer claim. Regulatory protections depend on the product, activity, operator, and jurisdiction; FINRA and FSB materials describe risks and regulatory principles, not a universal approval of any platform.",
    coreAnswer: "a venue-specific execution and custody model with distinct settlement and counterparty risks",
    roleAnswer: "a platform interface does not establish whether funds are custodied, how a trade executes, or which protections apply",
    references: cryptoExchangeReferences,
  },
  {
    courseId: "crypto-bridges",
    courseSlug: "blockchain-bridges-and-interoperability",
    title: "Crypto Bridges",
    systemSummary: "A blockchain bridge coordinates actions or messages across networks that do not share one state machine. A user-facing transfer may involve a source-chain transaction, confirmation or finality conditions, bridge validators or proof verification, a destination-chain message, and a representation of the asset on the receiving chain. The bridge does not move the original blockchain record; it applies a design-specific process whose trust assumptions and failure handling must be examined.",
    dataModel: "Common designs lock or escrow an asset on one chain and mint a representation on another, then burn that representation and release the original on return; other systems use liquidity pools, message passing, or different verification models. A wrapped token is a distinct contract asset whose value depends on the bridge's backing, redemption, and operational model. Track the source transaction, message identifier, destination event, token contract, and finality policy separately; a source-side success alone does not prove that destination delivery completed.",
    operationalModel: "Bridge security depends on more than the consensus of either connected chain. Relevant assumptions include validator or signer thresholds, proof systems, contract correctness, upgrade authority, relayers, monitoring, liquidity, and how the design responds to reorganizations or outages. Compromise or failure can produce delayed transfers, stuck assets, unbacked representations, or losses. Risk labels such as trusted or trust-minimized are not substitutes for documenting the specific authorities and verification rules.",
    coreAnswer: "a cross-chain coordination design whose asset representation, verification, and trust assumptions must be traced",
    roleAnswer: "a bridge transfer depends on its own verification, custody, and message-delivery model in addition to both chains",
    references: cryptoBridgeReferences,
  },
  {
    courseId: "crypto-research",
    courseSlug: "cryptocurrency-research-and-due-diligence",
    title: "Crypto Research",
    systemSummary: "Responsible crypto-asset research starts with a narrow, answerable question and separates documented facts from interpretation, forecasts, and promotional claims. Evidence can include protocol specifications, versioned developer documentation, governance records, issuer disclosures, onchain data, and independent analysis; each source has a different scope and reliability. A reproducible conclusion records the date, network, contract, data method, assumptions, and limitations instead of implying certainty about future value or safety.",
    dataModel: "Onchain records can establish that a transaction or contract event was recorded under a particular network's rules, but they do not automatically identify a real person, explain an issuer's offchain liabilities, or validate an adoption claim. Metrics such as active addresses, total value locked, token supply, and trading volume depend on definitions, data providers, exclusions, and timestamps. Preserve the query or calculation method, distinguish circulating from maximum or fully diluted supply, and check whether contract migrations or token wrappers affect the count.",
    operationalModel: "Research can be biased by survivorship, selective time windows, self-reported data, opaque token allocations, affiliate incentives, and dependence on a single indexer or rating source. Compare project statements with primary documentation and independently observable evidence, then state any mismatch without filling gaps with assumptions. Legal classification and investor protections vary by jurisdiction and facts; general research cannot replace legal, tax, investment, or security advice. FINRA cautions that crypto-asset sources vary in reliability and that social-media promotion is not a substitute for due diligence.",
    coreAnswer: "a reproducible, question-driven method that triangulates primary evidence and states uncertainty",
    roleAnswer: "promotional statements and social posts are claims to verify, not primary evidence of protocol behavior or legal rights",
    references: cryptoResearchReferences,
  },
];

const lessonTypes = [
  "Concepts and definitions",
  "Mechanisms and evidence",
  "Worked application",
  "Practical exercise",
  "Knowledge check and reflection",
] as const;

const pageTitles = [
  "Set the protocol boundary",
  "Trace participants and data",
  "Work through a fictional case",
  "Compare failure modes and assumptions",
  "State evidence and remaining limits",
] as const;

function makePage(
  profile: AuthoredCourseProfile,
  lessonId: string,
  chapterNumber: number,
  lessonNumber: number,
  chapterTheme: string,
  lessonType: string,
  pageIndex: number,
): LessonPage {
  const pageTitle = pageTitles[pageIndex];
  return {
    id: `${lessonId}-authored-page-${pageIndex + 1}-en`,
    title: pageTitle,
    editorialStatus: "research_completed",
    learningObjectives: [
      `Explain ${chapterTheme.toLowerCase()} using documented rules and terminology from ${profile.title}.`,
      "Distinguish documented rules, observed evidence, interpretation, and assumptions.",
      "Identify what a cited source or record can and cannot establish.",
    ],
    paragraphs: [
      `Chapter ${chapterNumber}, ${chapterTheme}. Lesson ${lessonNumber}, ${lessonType}, begins with "${pageTitle}" by defining the system, organization, rule set, time period, and claim being examined. ${profile.systemSummary} Terms such as "account," "approved," "settled," "compliant," or "secure" can have different meanings across products and jurisdictions. State the definition used, identify who applies it, and separate a general explanation from a conclusion about a particular service, transaction, organization, or person.`,
      `For Chapter ${chapterNumber}'s ${chapterTheme.toLowerCase()}, ${profile.dataModel} In lesson ${lessonNumber}, "${pageTitle.toLowerCase()}", the ${lessonType.toLowerCase()} review separates source data from interpretation: a transaction record, filed statement, policy, contract term, invoice, or measured result supports only claims within its scope and method. Ask who produced the evidence, when it applies, which units or definitions it uses, and what may be missing. A displayed value or summary can reflect a provider's processing choices; it does not by itself establish the underlying event, identity, compliance, or future outcome.`,
      `The fictional case for Chapter ${chapterNumber}, lesson ${lessonNumber}, "${pageTitle.toLowerCase()}", should be reconstructed in an auditable sequence for ${chapterTheme.toLowerCase()}. Identify the actors, decision or request, inputs, applicable rule or process, resulting state, control, and user-facing status. ${profile.operationalModel} Do not jump from an initial request or reported result to a claim that the full process completed as intended. If an event is delayed, reversed, disputed, incomplete, or dependent on another provider, record the evidence and applicable procedure rather than guessing from a notification or summary screen.`,
      `A source review in lesson ${lessonNumber}, the ${lessonType.toLowerCase()} treatment of Chapter ${chapterNumber}'s ${chapterTheme.toLowerCase()}, should cite an authoritative source that supports the exact claim, such as a regulator, standard, official technical document, contract, filing, or documented data method. Check its publication date, version, jurisdiction, scope, and intended audience; a general overview may not establish the terms of a specific product or provider. For "${pageTitle.toLowerCase()}", compare the source with the case evidence and note where a rule describes expected behavior rather than proving what happened in practice.`,
      `The practical conclusion for Chapter ${chapterNumber}, lesson ${lessonNumber}, "${pageTitle.toLowerCase()}", should report the observation, method, assumptions, and unresolved risks for ${chapterTheme.toLowerCase()}. Never treat one record as proof of every external fact, a scenario calculation as a forecast, code as an audit, a marketing claim as independently verified, or a general rule as individualized advice. ${profile.title} has context-specific constraints and operational dependencies; this ${lessonType.toLowerCase()} activity should state what evidence could change the conclusion and avoid turning an educational example into investment, legal, tax, or security advice.`,
    ],
    examples: [{
      title: `Illustrative ${profile.title} evidence review`,
      illustrative: true,
      steps: [
        `Define one question about ${chapterTheme.toLowerCase()} and name the relevant system or process boundary.`,
        "List the actors, evidence, decisions, rules, and outputs needed to answer the question.",
        `Apply the documented model: ${profile.dataModel.slice(0, 130)}`,
        "Compare a base case with one changed assumption using an authoritative source.",
        "Write a conclusion with the strongest assumption and remaining limitation.",
      ],
      conclusion: "This fictional review teaches protocol literacy and does not establish the safety, value, or suitability of an asset or service.",
    }],
    exercise:     `Create an evidence table for ${chapterTheme.toLowerCase()}: claim, scope, source or record, observation, method, assumption, and limitation.`,
    references: profile.references,
  };
}

function makeQuestions(
  profile: AuthoredCourseProfile,
  lessonId: string,
  chapterNumber: number,
  lessonNumber: number,
  chapterTheme: string,
): LessonQuestion[] {
  return [
    {
      id: `${lessonId}-authored-q1`,
      type: "multiple-choice",
      prompt: `What should be defined before analyzing ${chapterTheme.toLowerCase()} in ${profile.title}?`,
      options: ["The scope, claim, time period, evidence source, and relevant rule", "Only a recent headline", "Only the preferred outcome", "Only one reported figure without its method"],
      answer: "The scope, claim, time period, evidence source, and relevant rule",
      explanation: "A defensible analysis states its scope, evidence, method, and applicable rules before drawing a conclusion.",
    },
    {
      id: `${lessonId}-authored-q2`,
      type: "true-false",
      prompt: "A platform screen or summary alone proves every underlying fact, method, and outcome.",
      answer: false,
      explanation: "Interfaces and summaries can omit provider choices, source limitations, or unfinished steps; verify the relevant underlying evidence.",
    },
    {
      id: `${lessonId}-authored-q3`,
      type: "multiple-choice",
      prompt: `Which core model is associated with ${profile.title}?`,
      options: [profile.coreAnswer, "A universal model that applies unchanged in every context", "A result guaranteed by the presence of a written policy", "A conclusion based only on the preferred outcome"],
      answer: profile.coreAnswer,
      explanation: "The cited sources and course material describe a specific model; its meaning and limits should not be generalized without evidence.",
    },
    {
      id: `${lessonId}-authored-q4`,
      type: "true-false",
      prompt: "A reported successful result automatically proves that every required process and control operated correctly.",
      answer: false,
      explanation: "A reported result may not establish each underlying step; verify the process, evidence, and control relevant to the claim.",
    },
    {
      id: `${lessonId}-authored-q5`,
      type: "multiple-choice",
      prompt: `Which statement about responsibilities in ${profile.title} is best supported?`,
      options: [profile.roleAnswer, "One operator removes every risk from the process", "A summary headline establishes every actor's responsibilities", "A written policy proves that every action followed it"],
      answer: profile.roleAnswer,
      explanation: "Responsibilities depend on the actual arrangement and evidence; distinguish stated roles from demonstrated actions.",
    },
    {
      id: `${lessonId}-authored-q6`,
      type: "short-answer",
      prompt: `Name one authoritative source or record that could support an analysis of ${chapterTheme.toLowerCase()}.`,
      answer: "authoritative source",
      explanation: "Accept a relevant regulation, official technical document, contract, filing, reliable record, or documented data methodology.",
    },
    {
      id: `${lessonId}-authored-q7`,
      type: "multiple-choice",
      prompt: "What can a well-scoped primary record or measurement establish?",
      options: ["A limited claim supported by its source, method, and scope", "That every external claim is true", "That all controls always work", "That future outcomes are guaranteed"],
      answer: "A limited claim supported by its source, method, and scope",
      explanation: "Evidence supports only the claims its source and method can establish; it does not remove all uncertainty.",
    },
    {
      id: `${lessonId}-authored-q8`,
      type: "true-false",
      prompt: `A method or rule used in ${profile.title} can be assumed to apply unchanged in every jurisdiction and context.`,
      answer: false,
      explanation: "Rules, terms, and methods can vary by product, institution, date, and jurisdiction; check the relevant scope.",
    },
    {
      id: `${lessonId}-authored-q9`,
      type: "multiple-choice",
      prompt: `What should the conclusion for Chapter ${chapterNumber}, lesson ${lessonNumber} include?`,
      options: ["Observed evidence, protocol scope, assumptions, and remaining uncertainty", "A guarantee of security or price performance", "A real-world identity inferred from an address", "A personal financial recommendation"],
      answer: "Observed evidence, protocol scope, assumptions, and remaining uncertainty",
      explanation: "A sound technical conclusion stays within what the source and record can establish.",
    },
    {
      id: `${lessonId}-authored-q10`,
      type: "short-answer",
      prompt: "Name one limitation or residual risk that can remain even when a documented process is followed.",
      answer: "residual risk",
      explanation: "Accept data quality, implementation, liquidity, provider, governance, privacy, user error, or legal uncertainty.",
    },
  ];
}

export function buildCourseLessons(profile: AuthoredCourseProfile, chapterThemes: readonly string[]): AuthoredCourseLesson[] {
  return chapterThemes.flatMap((chapterTheme, chapterIndex) =>
    lessonTypes.flatMap((lessonType, lessonIndex) => {
      const chapterNumber = chapterIndex + 1;
      const lessonNumber = lessonIndex + 1;
      const lessonId = `${profile.courseSlug}-chapter-${chapterNumber}-lesson-${lessonNumber}`;
      return [{
        courseId: profile.courseId,
        lessonId,
        language: "en" as const,
        pages: [
          makePage(profile, lessonId, chapterNumber, lessonNumber, chapterTheme, lessonType, 0),
          makePage(profile, lessonId, chapterNumber, lessonNumber, chapterTheme, lessonType, 1),
          makePage(profile, lessonId, chapterNumber, lessonNumber, chapterTheme, lessonType, 2),
          makePage(profile, lessonId, chapterNumber, lessonNumber, chapterTheme, lessonType, 3),
          makePage(profile, lessonId, chapterNumber, lessonNumber, chapterTheme, lessonType, 4),
        ],
        questions: makeQuestions(profile, lessonId, chapterNumber, lessonNumber, chapterTheme),
      }];
    }),
  );
}

const bitcoinChapterThemes = [
  "Bitcoin protocol scope, history, and units",
  "Transaction outputs and the UTXO model",
  "Transaction inputs, outputs, and scripts",
  "Keys, addresses, and wallet responsibilities",
  "Peer-to-peer propagation and node operation",
  "Blocks, headers, and transaction commitments",
  "Proof of work, mining, and incentives",
  "Consensus rules, forks, and confirmations",
  "Fees, mempools, and transaction timing",
  "Supply schedule, issuance, and monetary claims",
  "Custody, backups, and operational security",
  "Payment use cases and protocol limitations",
] as const;

const ethereumChapterThemes = [
  "Ethereum scope, history, and network layers",
  "Accounts, keys, and global state",
  "Transactions, signatures, and nonces",
  "Gas, fees, and resource accounting",
  "Blocks, execution, and consensus",
  "Proof of stake and validator roles",
  "Smart contracts, state, and events",
  "EVM execution and developer toolchain",
  "Token standards and application interfaces",
  "Wallets, permissions, and user safety",
  "Scaling, rollups, and data availability",
  "Application case study and risk assessment",
] as const;

const celoChapterThemes = [
  "Celo purpose, users, and ecosystem scope",
  "Network architecture and Ethereum L2 design",
  "Execution, settlement, and data availability",
  "Accounts, addresses, and EVM compatibility",
  "CELO token duality and account balances",
  "Gas fees and fee abstraction",
  "Stable assets, Mento, and currency context",
  "Mobile-first applications and MiniPay",
  "Core contracts and onchain services",
  "Governance, upgrades, and network participation",
  "Bridges, interoperability, and ecosystem risk",
  "Celo use-case analysis and limitations",
] as const;

const altcoinChapterThemes = [
  "Network design, protocol boundaries, and project claims",
  "Native assets, contract tokens, and interoperability",
  "Consensus, security assumptions, and validator incentives",
  "Token functions, access rights, and dependencies",
  "Supply schedules, issuance, burns, and unlocks",
  "Distribution, concentration, and ownership evidence",
  "Governance processes, upgrade powers, and accountability",
  "Adoption metrics, usage data, and measurement limits",
  "Demand narratives, valuation claims, and uncertainty",
  "Security controls, bridges, and administrative privileges",
  "Liquidity, disclosures, and jurisdictional context",
  "Evidence-based token due-diligence case",
] as const;

const stablecoinChapterThemes = [
  "Money concepts, reference assets, and stability targets",
  "Issuers, arrangements, claims, and redemption paths",
  "Reserve assets, custody, and assurance disclosures",
  "Fiat-referenced and e-money arrangements",
  "Crypto-collateralized designs and liquidation mechanisms",
  "Algorithmic stabilization mechanisms and depeg pathways",
  "Secondary markets, liquidity, and arbitrage limits",
  "Onchain payments, transfers, and settlement",
  "Governance, providers, and operational dependencies",
  "Disclosure, regulation, and jurisdictional differences",
  "Redemption stress, runs, and recovery scenarios",
  "Stablecoin model comparison and risk case",
] as const;

const tokenStandardChapterThemes = [
  "Standards, interfaces, and interoperability",
  "ERC-20 balances, transfers, and event semantics",
  "Allowances, approvals, and delegated transfer risk",
  "ERC-721 ownership and unique token identifiers",
  "ERC-1155 multiple token types and batch operations",
  "Metadata, token URIs, and offchain dependencies",
  "Events, indexing, and balance reconstruction",
  "Interface detection and compatibility boundaries",
  "Safe transfers and receiver contract behavior",
  "Extensions, upgrades, and implementation variation",
  "Integration checks, approvals, and user protection",
  "Token-standard comparison and evidence exercise",
] as const;

const cryptoExchangeChapterThemes = [
  "Centralized and decentralized venue roles and custody models",
  "Order books, automated market makers, and execution mechanics",
  "Quotes, liquidity, spreads, and price formation",
  "Order types, routing, and transaction stages",
  "Custodial balances, onchain settlement, and withdrawals",
  "Fees, rebates, listing practices, and conflicts of interest",
  "Decentralized exchange contracts, permissions, and liquidity",
  "Market integrity, surveillance, and manipulation risks",
  "Counterparty, operational, and technology risks",
  "Disclosures, jurisdiction, and consumer protections",
  "Venue due diligence and evidence limitations",
  "Exchange comparison case and risk assessment",
] as const;

const cryptoBridgeChapterThemes = [
  "Cross-chain purpose, scope, and trust boundaries",
  "Lock-and-mint, burn-and-release, and asset representations",
  "Validators, multisigs, proofs, and message relayers",
  "Source and destination chain transaction states",
  "Finality, confirmations, and reorganization handling",
  "Bridge liquidity, fees, limits, and transfer delays",
  "Contract permissions, upgrades, and governance",
  "Failure modes, exploits, and incident evidence",
  "Wrapped assets, canonical assets, and redemption claims",
  "Monitoring, recovery, and user communication",
  "Bridge due diligence and threat-model comparison",
  "Cross-chain transfer case and limitations",
] as const;

const cryptoResearchChapterThemes = [
  "Research questions, scope, and evidence hierarchy",
  "Protocol documentation and version verification",
  "Token functions, supply data, and contract inspection",
  "Onchain records, explorers, and indexing limits",
  "Governance, issuers, and control disclosures",
  "Adoption metrics, data quality, and denominators",
  "Market data, liquidity, and snapshot timing",
  "Incentives, conflicts, and promotional claims",
  "Security, dependencies, and risk documentation",
  "Jurisdiction, investor safeguards, and uncertainty",
  "Reproducible research notes and source citation",
  "Integrated crypto-asset research case",
] as const;

export const authoredBitcoinLessons = buildCourseLessons(profiles[0], bitcoinChapterThemes);
export const authoredEthereumLessons = buildCourseLessons(profiles[1], ethereumChapterThemes);
export const authoredCeloLessons = buildCourseLessons(profiles[2], celoChapterThemes);
export const authoredAltcoinLessons = buildCourseLessons(profiles[3], altcoinChapterThemes);
export const authoredStablecoinLessons = buildCourseLessons(profiles[4], stablecoinChapterThemes);
export const authoredTokenStandardLessons = buildCourseLessons(profiles[5], tokenStandardChapterThemes);
export const authoredCryptoExchangeLessons = buildCourseLessons(profiles[6], cryptoExchangeChapterThemes);
export const authoredCryptoBridgeLessons = buildCourseLessons(profiles[7], cryptoBridgeChapterThemes);
export const authoredCryptoResearchLessons = buildCourseLessons(profiles[8], cryptoResearchChapterThemes);
