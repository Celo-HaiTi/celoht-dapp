import type { LessonPage, LessonQuestion } from "./lessons.ts";

type AuthoredBlockchainLesson = {
  courseId: "crypto-blockchain-foundations";
  lessonId: string;
  language: "en";
  pages: [LessonPage, LessonPage, LessonPage, LessonPage, LessonPage];
  questions: LessonQuestion[];
};

const courseId = "crypto-blockchain-foundations";
const chapterThemes = [
  "Blockchain terminology, scope, and use cases",
  "Distributed ledgers and conventional databases",
  "Hash functions, integrity, and linked records",
  "Public-key cryptography and digital signatures",
  "Addresses, accounts, and identity boundaries",
  "Transaction structure and lifecycle",
  "Blocks, headers, and transaction commitments",
  "Peer-to-peer networks and node roles",
  "Consensus rules and independent validation",
  "Proof of work and mining incentives",
  "Proof of stake and validator responsibilities",
  "Forks, reorganizations, and finality models",
  "Wallets, signing, custody, and recovery",
  "Fees, throughput, and scaling trade-offs",
  "Ethereum accounts, execution, and gas",
  "Smart contracts, state, and events",
  "Tokens, standards, and asset representation",
  "Celo as an Ethereum Layer 2 case study",
  "Privacy, transparency, and identity",
  "Security, governance, and risk assessment",
] as const;

const lessonTypes = [
  "Concepts and definitions",
  "Mechanisms and evidence",
  "Worked application",
  "Practical exercise",
  "Knowledge check and reflection",
] as const;

const pageTitles = [
  "Define the question and system boundary",
  "Trace the mechanism and evidence",
  "Apply concepts to a worked case",
  "Evaluate failure modes and alternatives",
  "Synthesize findings and limitations",
] as const;

const references = [
  {
    id: "nist-ir-8202-blockchain-overview",
    title: "Blockchain Technology Overview",
    publisher: "National Institute of Standards and Technology",
    url: "https://csrc.nist.gov/pubs/ir/8202/final",
    accessedAt: "2026-12-19",
  },
  {
    id: "ethereum-developer-documentation",
    title: "Ethereum Developer Documentation",
    publisher: "Ethereum.org",
    url: "https://ethereum.org/en/developers/docs/",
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
    id: "bitcoin-developer-blockchain-guide",
    title: "Block Chain",
    publisher: "Bitcoin Developer Guide",
    url: "https://developer.bitcoin.org/devguide/block_chain.html",
    accessedAt: "2026-12-19",
  },
  {
    id: "bitcoin-developer-transactions-guide",
    title: "Transactions",
    publisher: "Bitcoin Developer Guide",
    url: "https://developer.bitcoin.org/devguide/transactions.html",
    accessedAt: "2026-12-19",
  },
  {
    id: "celo-learn-documentation",
    title: "Learn About Celo",
    publisher: "Celo Documentation",
    url: "https://docs.celo.org/learn/",
    accessedAt: "2026-12-19",
  },
];

function makePage(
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
      `Define the terms needed to analyze ${chapterTheme.toLowerCase()} without assuming all networks work alike.`,
      "Trace which participants create, transmit, validate, and observe a record.",
      "Identify the evidence, trust assumptions, and limitations that apply to the selected protocol.",
    ],
    paragraphs: [
      `Chapter ${chapterNumber}: ${chapterTheme}. Lesson ${lessonNumber}, ${lessonType}, opens with "${pageTitle}" by naming the system, the question, and the boundary of the example. A blockchain is one design for maintaining records across a set of participants; the label alone does not establish decentralization, privacy, immutability, or suitability. State whether the case concerns a public or permissioned network, a protocol rule, an application, a wallet, or a service provider. Keep those layers distinct because a failure or control in one layer does not automatically describe every other layer.`,
      `To study ${chapterTheme.toLowerCase()}, distinguish protocol rules from software behavior, service policies, and user expectations. In lesson ${lessonNumber}, "${pageTitle.toLowerCase()}", the ${lessonType.toLowerCase()} approach asks the learner to trace a specific claim through its source and system layer. A node can independently check records against the rules its software implements; a hosted explorer or wallet may present a convenient view but can rely on third-party infrastructure. A transaction request, a network broadcast, inclusion in a block, execution, and later confirmation are different events. Record which event the evidence demonstrates rather than using "sent," "settled," or "final" interchangeably.`,
      `In the worked case for lesson ${lessonNumber}, "${pageTitle.toLowerCase()}", use a fictional network and label each assumption about ${chapterTheme.toLowerCase()}. Identify the actor, data, cryptographic operation, message path, validation rule, and state change. If the case compares Bitcoin's transaction-output model with an account-based execution environment, name each protocol and avoid transferring a property from one design to the other. A ${lessonType.toLowerCase()} analysis should also test whether the evidence is direct or inferred. A validator, miner, sequencer, node, or application operator has protocol-specific duties and is not automatically a synonym for another role.`,
      `For Chapter ${chapterNumber}'s ${chapterTheme.toLowerCase()} and the ${lessonType.toLowerCase()} task "${pageTitle.toLowerCase()}", identify a primary specification or official developer guide, its scope, publication or access date, and any relevant implementation version. A general overview helps with definitions but may not establish current deployment behavior, the status of one contract, or a third-party service's terms. Separate an illustrative diagram from a verified on-chain record. When comparing systems, use the same question and explicitly account for different definitions, threat models, and finality assumptions before interpreting a difference.`,
      `A responsible conclusion for lesson ${lessonNumber}, "${pageTitle.toLowerCase()}", states what the evidence supports, what remains an assumption, and what could change the result for ${chapterTheme.toLowerCase()}. Do not equate cryptographic integrity with truth of the input, network agreement with legal ownership, a public address with a person's identity, or software execution with application safety. The ${lessonType.toLowerCase()} activity should leave the learner able to explain one mechanism while remaining alert to protocol, governance, operational, legal, and user-level risks.`,
    ],
    examples: [{
      title: `Illustrative ${chapterTheme} review`,
      illustrative: true,
      steps: [
        `Write one bounded question about ${chapterTheme.toLowerCase()} and name the network or system.`,
        "List the actors, records, and rules that must be checked to answer it.",
        "Separate documented protocol behavior from assumptions about a wallet, provider, or user.",
        "Compare one alternative design or failure scenario using the same evidence standard.",
        "Record the uncertainty and the additional source needed for verification.",
      ],
      conclusion: "The case explains a system mechanism but does not establish that a specific network, application, or asset is safe or appropriate.",
    }],
    exercise: `Prepare a short evidence map for ${chapterTheme.toLowerCase()}: question, system boundary, actors, primary source, observed behavior, assumptions, and two limitations.`,
    references,
  };
}

function makeQuestions(
  lessonId: string,
  chapterNumber: number,
  lessonNumber: number,
  chapterTheme: string,
): LessonQuestion[] {
  return [
    {
      id: `${lessonId}-authored-q1`,
      type: "multiple-choice",
      prompt: `What should be defined before investigating ${chapterTheme.toLowerCase()}?`,
      options: ["The network, system layer, question, and evidence boundary", "Only the token symbol", "Only the user interface", "Only the expected outcome"],
      answer: "The network, system layer, question, and evidence boundary",
      explanation: "A blockchain label does not specify a protocol, application, provider, or the evidence needed for a claim.",
    },
    {
      id: `${lessonId}-authored-q2`,
      type: "true-false",
      prompt: "All blockchain networks use the same transaction model and consensus mechanism.",
      answer: false,
      explanation: "Protocols differ in data models, validation rules, consensus, and execution; claims must be scoped to the system.",
    },
    {
      id: `${lessonId}-authored-q3`,
      type: "multiple-choice",
      prompt: "Which description best distinguishes a transaction request from settlement evidence?",
      options: ["A request is an instruction; inclusion and protocol-specific confirmation are later events", "A request proves final settlement", "A wallet screen proves every validator agreed", "A signature proves the recipient received funds"],
      answer: "A request is an instruction; inclusion and protocol-specific confirmation are later events",
      explanation: "Submission, propagation, inclusion, execution, and confirmation should not be treated as the same event.",
    },
    {
      id: `${lessonId}-authored-q4`,
      type: "true-false",
      prompt: "A cryptographic signature can prove that the real-world information in a transaction is true.",
      answer: false,
      explanation: "A signature can authenticate authorization under a key model; it does not independently validate the truth of external claims.",
    },
    {
      id: `${lessonId}-authored-q5`,
      type: "multiple-choice",
      prompt: `Which evidence is strongest for a protocol claim about ${chapterTheme.toLowerCase()}?`,
      options: ["A relevant primary specification or official developer guide", "An unattributed social post", "A token price chart", "A promotional slogan"],
      answer: "A relevant primary specification or official developer guide",
      explanation: "Primary technical sources are better suited to support a scoped claim about protocol behavior.",
    },
    {
      id: `${lessonId}-authored-q6`,
      type: "short-answer",
      prompt: "Name one system layer that should be distinguished from the base protocol.",
      answer: "wallet",
      explanation: "Accept wallet, application, explorer, exchange, RPC provider, bridge, sequencer, or custody service.",
    },
    {
      id: `${lessonId}-authored-q7`,
      type: "multiple-choice",
      prompt: "What does a node's independent validation establish?",
      options: ["Whether records satisfy the rules implemented by that node", "That every off-chain statement is true", "That a service provider is solvent", "That a user has legal title in every jurisdiction"],
      answer: "Whether records satisfy the rules implemented by that node",
      explanation: "Protocol validation checks rule compliance; it does not establish all external, legal, or service-level claims.",
    },
    {
      id: `${lessonId}-authored-q8`,
      type: "true-false",
      prompt: "Publicly visible data automatically identifies the person behind an address.",
      answer: false,
      explanation: "A public address is a pseudonymous identifier unless additional reliable evidence connects it to a person.",
    },
    {
      id: `${lessonId}-authored-q9`,
      type: "multiple-choice",
      prompt: `What should the conclusion for Chapter ${chapterNumber}, lesson ${lessonNumber} include?`,
      options: ["Supported findings, assumptions, protocol scope, and remaining risks", "A guarantee of security", "A forecast of token value", "A claim that no operator is trusted"],
      answer: "Supported findings, assumptions, protocol scope, and remaining risks",
      explanation: "A sound technical conclusion stays within the source and makes unresolved trust assumptions explicit.",
    },
    {
      id: `${lessonId}-authored-q10`,
      type: "short-answer",
      prompt: "Name one property that a blockchain label alone does not guarantee.",
      answer: "privacy",
      explanation: "Accept privacy, decentralization, availability, correctness of inputs, legal ownership, or application security.",
    },
  ];
}

export const authoredBlockchainFoundationsLessons: AuthoredBlockchainLesson[] =
  chapterThemes.flatMap((chapterTheme, chapterIndex) =>
    lessonTypes.flatMap((lessonType, lessonIndex) => {
      const chapterNumber = chapterIndex + 1;
      const lessonNumber = lessonIndex + 1;
      const lessonId = `blockchain-and-cryptocurrency-foundations-chapter-${chapterNumber}-lesson-${lessonNumber}`;
      return [{
        courseId,
        lessonId,
        language: "en" as const,
        pages: [
          makePage(lessonId, chapterNumber, lessonNumber, chapterTheme, lessonType, 0),
          makePage(lessonId, chapterNumber, lessonNumber, chapterTheme, lessonType, 1),
          makePage(lessonId, chapterNumber, lessonNumber, chapterTheme, lessonType, 2),
          makePage(lessonId, chapterNumber, lessonNumber, chapterTheme, lessonType, 3),
          makePage(lessonId, chapterNumber, lessonNumber, chapterTheme, lessonType, 4),
        ],
        questions: makeQuestions(lessonId, chapterNumber, lessonNumber, chapterTheme),
      }];
    }),
  );
