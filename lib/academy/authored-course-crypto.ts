import * as blockchainFoundations from "./authored-blockchain-foundations.ts";
import * as protocols from "./authored-crypto-protocol-lessons.ts";
import { createAuthoredLessonLookup } from "./authored-lesson-lookup.ts";

export const getAuthoredLesson = createAuthoredLessonLookup([
  blockchainFoundations,
  protocols,
]);
