import type { LessonQuestion } from "./lessons";

function normalizeShortAnswer(value: string) {
  return value
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLocaleLowerCase()
    .replace(/[^\p{L}\p{N}]+/gu, " ")
    .trim()
    .replace(/\s+/g, " ");
}

export function evaluateLessonAnswer(question: LessonQuestion, value: string | number | boolean) {
  if (question.type === "number") {
    if (typeof value === "string" && value.trim() === "") return false;
    const actual = Number(value);
    const expected = Number(question.answer);
    return Number.isFinite(actual) && Number.isFinite(expected) && actual === expected;
  }

  if (question.type === "true-false") {
    if (typeof question.answer !== "boolean") return false;
    if (typeof value === "boolean") return value === question.answer;
    if (typeof value !== "string") return false;
    const normalized = value.trim().toLocaleLowerCase();
    return (normalized === "true" || normalized === "false") &&
      normalized === String(question.answer);
  }

  if (question.type === "short-answer") {
    if (typeof question.answer !== "string" || typeof value !== "string") return false;
    const expected = normalizeShortAnswer(question.answer);
    const actual = normalizeShortAnswer(value);
    return expected.length > 0 && actual.length > 0 && actual === expected;
  }

  if (typeof question.answer === "number") {
    if (typeof value === "number") return Number.isInteger(value) && value === question.answer;
    return typeof value === "string" && question.options?.[question.answer] === value;
  }
  return typeof question.answer === "string" && value === question.answer;
}

export function lessonRequirementsMet(
  pageIds: readonly string[],
  questionIds: readonly string[],
  readPageIds: readonly string[],
  results: Record<string, { correct: boolean } | undefined>,
) {
  return pageIds.length > 0 &&
    questionIds.length > 0 &&
    pageIds.every((pageId) => readPageIds.includes(pageId)) &&
    questionIds.every((questionId) => results[questionId]?.correct === true);
}
