import type { LessonPage, LessonQuestion } from "./lessons.ts";

type CryptoCourseProfile = {
  courseId: string;
  courseSlug: string;
  title: string;
  systemSummary: string;
  dataModel: string;
  consensusModel: string;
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

const profiles: CryptoCourseProfile[] = [
  {
    courseId: "crypto-bitcoin",
    courseSlug: "bitcoin-protocol-and-use",
    title: "Bitcoin: Protocol and Use",
    systemSummary: "Bitcoin is a peer-to-peer system for transferring bitcoin under shared protocol rules. Wallets construct and sign transactions; nodes relay and independently validate; miners assemble candidate blocks and perform proof of work. These are separate roles, and a miner does not have authority to make invalid transactions acceptable to validating nodes.",
    dataModel: "Bitcoin transactions spend specific earlier outputs and create new outputs. The wallet's displayed balance is a convenient aggregation of outputs that meet its spending and confirmation policy, not a balance stored in a single account field. Amounts are represented in satoshis, while addresses encode a destination or script pattern rather than identifying a person.",
    consensusModel: "Bitcoin's proof-of-work chain orders valid blocks, and full nodes enforce consensus rules locally. A transaction can be observed in a mempool, included in a block, and later receive additional confirmations; these states are not interchangeable. Confirmation depth changes the evidence about reorganization risk but is not a universal instant-finality switch.",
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
    consensusModel: "Ethereum currently uses proof of stake. Validators check proposed blocks and attest to chain history under consensus rules; execution clients process transactions and consensus clients coordinate the proof-of-stake chain. Inclusion, execution success, and protocol finality are related but distinct states, so interfaces and applications should explain which one they report.",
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
    consensusModel: "Celo's L2 architecture has roles and settlement paths that differ from Ethereum L1. Current architecture documentation describes a sequencer gathering transactions and submitting L2 blocks for settlement, with full nodes maintaining state and interacting with Ethereum. Do not equate the L2 sequencer role with Ethereum L1 validators or assume that a wallet's confirmation label describes every settlement stage.",
    coreAnswer: "an Ethereum Layer 2 with EVM-compatible execution",
    roleAnswer: "the L2 sequencer proposes blocks while Ethereum provides the documented settlement layer",
    references: celoReferences,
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
      `The fictional case for Chapter ${chapterNumber}, lesson ${lessonNumber}, "${pageTitle.toLowerCase()}", should be reconstructed one event at a time for ${chapterTheme.toLowerCase()}. Identify the sender or initiating actor, signed instruction, network path, validation rule, state change, and user-facing status. ${profile.consensusModel} Do not skip from a submitted request to a claim of completed settlement. If a transaction fails, is replaced, is reorganized, or depends on a third-party service, record the relevant evidence and protocol-specific state rather than guessing from a notification or screenshot.`,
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

export const authoredBitcoinLessons = buildCourseLessons(profiles[0], bitcoinChapterThemes);
export const authoredEthereumLessons = buildCourseLessons(profiles[1], ethereumChapterThemes);
export const authoredCeloLessons = buildCourseLessons(profiles[2], celoChapterThemes);
