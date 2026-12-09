import test from "node:test";
import assert from "node:assert/strict";
import { evaluateLessonAnswer, lessonRequirementsMet } from "../lib/academy/assessment.ts";

test("lesson completion requires every page read and every question correct", () => {
  const pageIds = ["page-1", "page-2"];
  const questionIds = ["question-1", "question-2"];
  const results = {
    "question-1": { correct: true },
    "question-2": { correct: true },
  };

  assert.equal(lessonRequirementsMet(pageIds, questionIds, ["page-1"], results), false);
  assert.equal(lessonRequirementsMet(pageIds, questionIds, pageIds, {
    ...results,
    "question-2": { correct: false },
  }), false);
  assert.equal(lessonRequirementsMet(pageIds, questionIds, pageIds, results), true);
});

test("multiple-choice answers use the selected option index", () => {
  const question = { type: "multiple-choice", answer: 1, options: ["one", "two"] };
  assert.equal(evaluateLessonAnswer(question, 1), true);
  assert.equal(evaluateLessonAnswer(question, 0), false);
  assert.equal(evaluateLessonAnswer(question, "1"), false);
  assert.equal(evaluateLessonAnswer(question, "two"), true);
  assert.equal(evaluateLessonAnswer(question, "one"), false);
});

test("short answers reject empty and partial answers but normalize accents and punctuation", () => {
  const question = { type: "short-answer", answer: "Gestión del riesgo." };
  assert.equal(evaluateLessonAnswer(question, ""), false);
  assert.equal(evaluateLessonAnswer(question, "gestión"), false);
  assert.equal(evaluateLessonAnswer(question, "Gestion del riesgo"), true);
});

test("numeric answers reject blank and non-finite values", () => {
  const question = { type: "number", answer: 0 };
  assert.equal(evaluateLessonAnswer(question, ""), false);
  assert.equal(evaluateLessonAnswer(question, Number.NaN), false);
  assert.equal(evaluateLessonAnswer(question, 0), true);
});

test("true-false answers require a valid boolean value", () => {
  const question = { type: "true-false", answer: false };
  assert.equal(evaluateLessonAnswer(question, false), true);
  assert.equal(evaluateLessonAnswer(question, "false"), true);
  assert.equal(evaluateLessonAnswer(question, "not false"), false);
});
