import type { LessonPage, LessonQuestion } from "./lessons.ts";

type CryptoCourseProfile = {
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

type AuthoredCryptoLesson = {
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

const profiles: CryptoCourseProfile[] = [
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
  profile: CryptoCourseProfile,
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
      `Explain ${chapterTheme.toLowerCase()} using the documented rules and terminology of ${profile.title}.`,
      "Distinguish protocol behavior from wallet, application, custodian, or market-provider behavior.",
      "Identify what the cited evidence does and does not establish about an onchain event.",
    ],
    paragraphs: [
      `Chapter ${chapterNumber}, ${chapterTheme}. Lesson ${lessonNumber}, ${lessonType}, begins with "${pageTitle}" by stating which network, protocol layer, time, and claim the learner is examining. ${profile.systemSummary} A label such as "coin," "account," "validator," or "final" can mean different things across systems. Use the definition in the selected protocol's current documentation and name any software or service that adds its own policy. This scope prevents a general explanation from being mistaken for proof about a specific wallet, transaction, token, or provider.`,
      `For Chapter ${chapterNumber}'s ${chapterTheme.toLowerCase()}, ${profile.dataModel} In lesson ${lessonNumber}, "${pageTitle.toLowerCase()}", the ${lessonType.toLowerCase()} review separates recorded data from interpretation: a transaction identifier or block reference is evidence of a protocol record, while a displayed account value may be an indexer's or wallet's interpretation. Ask which source produced the value, whether the record was included, and what confirmation or settlement rule applies. A cryptographic signature can show authorization under a key model; it does not prove that the external purpose, recipient identity, or associated claim is truthful.`,
      `The fictional case for Chapter ${chapterNumber}, lesson ${lessonNumber}, "${pageTitle.toLowerCase()}", should be reconstructed one event at a time for ${chapterTheme.toLowerCase()}. Identify the sender or initiating actor, signed instruction, network path, validation rule, state change, and user-facing status. ${profile.operationalModel} Do not skip from a submitted request to a claim of completed settlement. If a transaction fails, is replaced, is reorganized, or depends on a third-party service, record the relevant evidence and protocol-specific state rather than guessing from a notification or screenshot.`,
      `A source review in lesson ${lessonNumber}, the ${lessonType.toLowerCase()} treatment of Chapter ${chapterNumber}'s ${chapterTheme.toLowerCase()}, should cite official developer or protocol documentation that supports the exact claim. Check the source's date, version, network, and scope; a general overview may not document the latest deployment or the rules of an exchange, wallet, bridge, or custody provider. For "${pageTitle.toLowerCase()}", compare a primary record or specification with the learner-facing explanation. Note where documentation describes intended behavior rather than proving that a particular real-world event occurred.`,
      `The practical conclusion for Chapter ${chapterNumber}, lesson ${lessonNumber}, "${pageTitle.toLowerCase()}", should report the observation, method, assumption, and unresolved risk for ${chapterTheme.toLowerCase()}. Never treat a public address as verified real-world identity, consensus as proof of offchain truth, code execution as an audit, or a token as a guaranteed claim on an issuer. ${profile.title} has protocol-specific trade-offs and operational dependencies; this ${lessonType.toLowerCase()} activity should state what evidence would change the conclusion and avoid turning an educational example into investment, legal, or security advice.`,
    ],
    examples: [{
      title: `Illustrative ${profile.title} protocol review`,
      illustrative: true,
      steps: [
        `Define one question about ${chapterTheme.toLowerCase()} and name the relevant network layer.`,
        "List the actors, records, state changes, and rules needed to answer the question.",
        `Apply the documented model: ${profile.dataModel.slice(0, 130)}`,
        "Compare a pending, included, failed, or otherwise different state using a primary source.",
        "Write a conclusion with the strongest assumption and remaining limitation.",
      ],
      conclusion: "This fictional review teaches protocol literacy and does not establish the safety, value, or suitability of an asset or service.",
    }],
    exercise: `Create an evidence table for ${chapterTheme.toLowerCase()}: claim, protocol layer, record or source, observed state, interpretation, assumption, and limitation.`,
    references: profile.references,
  };
}

function makeQuestions(
  profile: CryptoCourseProfile,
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
      options: ["The network, protocol layer, claim, data source, and confirmation rule", "Only the displayed token price", "Only an address copied from a chat", "Only the preferred outcome"],
      answer: "The network, protocol layer, claim, data source, and confirmation rule",
      explanation: "Protocol claims depend on the specific network, evidence source, and state being described.",
    },
    {
      id: `${lessonId}-authored-q2`,
      type: "true-false",
      prompt: "A wallet or explorer screen alone proves every underlying protocol and settlement detail.",
      answer: false,
      explanation: "Interfaces can rely on indexers, providers, and their own policies; verify the relevant primary record and protocol state.",
    },
    {
      id: `${lessonId}-authored-q3`,
      type: "multiple-choice",
      prompt: `Which core model is associated with ${profile.title}?`,
      options: [profile.coreAnswer, "A centralized spreadsheet controlled by every wallet", "A universal model identical across all blockchains", "An account balance guaranteed by an exchange"],
      answer: profile.coreAnswer,
      explanation: "The cited protocol documentation describes a specific data and execution model; it should not be generalized to all networks.",
    },
    {
      id: `${lessonId}-authored-q4`,
      type: "true-false",
      prompt: "Submission, inclusion, execution, and finality can be treated as identical events.",
      answer: false,
      explanation: "These are distinct protocol or service states; an accurate explanation names the state and evidence being shown.",
    },
    {
      id: `${lessonId}-authored-q5`,
      type: "multiple-choice",
      prompt: "Which statement about the network role is best supported?",
      options: [profile.roleAnswer, "One operator can freely change all valid protocol rules", "Wallets determine consensus for every node", "An explorer guarantees transaction execution"],
      answer: profile.roleAnswer,
      explanation: "Roles are defined by the particular architecture; distinguish protocol participants and their responsibilities.",
    },
    {
      id: `${lessonId}-authored-q6`,
      type: "short-answer",
      prompt: `Name one piece of evidence that could support an analysis of ${chapterTheme.toLowerCase()}.`,
      answer: "official documentation",
      explanation: "Accept a protocol specification, official developer guide, transaction record, block reference, or versioned service disclosure.",
    },
    {
      id: `${lessonId}-authored-q7`,
      type: "multiple-choice",
      prompt: "What can a valid digital signature establish?",
      options: ["Authorization under the associated key and signature scheme", "That every offchain claim is true", "That an account belongs to a named person", "That a transaction cannot ever be reorganized"],
      answer: "Authorization under the associated key and signature scheme",
      explanation: "A signature supports an authorization claim, not external identity, truth, or a universal finality guarantee.",
    },
    {
      id: `${lessonId}-authored-q8`,
      type: "true-false",
      prompt: `The data model for ${profile.title} can be assumed to apply unchanged to every other blockchain.`,
      answer: false,
      explanation: "Networks differ in state representation, transaction validation, consensus, and application interfaces.",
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
      prompt: "Name one risk that can remain even when a protocol record is valid.",
      answer: "custody risk",
      explanation: "Accept custody, application defects, provider failure, governance, privacy, user error, or legal uncertainty.",
    },
  ];
}

function buildCourseLessons(profile: CryptoCourseProfile, chapterThemes: readonly string[]): AuthoredCryptoLesson[] {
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

export const authoredBitcoinLessons = buildCourseLessons(profiles[0], bitcoinChapterThemes);
export const authoredEthereumLessons = buildCourseLessons(profiles[1], ethereumChapterThemes);
export const authoredCeloLessons = buildCourseLessons(profiles[2], celoChapterThemes);
export const authoredAltcoinLessons = buildCourseLessons(profiles[3], altcoinChapterThemes);
export const authoredStablecoinLessons = buildCourseLessons(profiles[4], stablecoinChapterThemes);
export const authoredTokenStandardLessons = buildCourseLessons(profiles[5], tokenStandardChapterThemes);
