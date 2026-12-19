import * as academicPayments from "./authored-academic-fintech-payments.ts";
import * as cardFundamentals from "./authored-payments-card-fundamentals.ts";
import * as virtualCards from "./authored-virtual-card-operations.ts";
import * as virtualCardsEs from "./authored-virtual-card-operations-es.ts";
import * as virtualCardsFr from "./authored-virtual-card-operations-fr.ts";
import * as virtualCardsHt from "./authored-virtual-card-operations-ht.ts";
import * as virtualCardsPtBr from "./authored-virtual-card-operations-pt-BR.ts";
import { createAuthoredLessonLookup } from "./authored-lesson-lookup.ts";

export const getAuthoredLesson = createAuthoredLessonLookup([
  academicPayments,
  cardFundamentals,
  virtualCards,
  virtualCardsEs,
  virtualCardsFr,
  virtualCardsHt,
  virtualCardsPtBr,
]);
