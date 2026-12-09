import test from "node:test";
import assert from "node:assert/strict";
import { courses } from "../courses.ts";
import { buildLessonBlueprint } from "../lib/academy/lessons.ts";

test("household budget lesson contains real educational material and required stages", () => {
  const course = {
    id: "financial-literacy-household-budget-design",
    title: "Household Budget Design",
    summary: "Plan monthly income, allocate spending, and build a resilient household budget.",
    schoolId: "financial-literacy",
    program: "Financial Literacy",
    modules: ["Academic introduction", "Core concepts", "Worked examples", "Practical exercises", "Assessment and reflection"],
    learningObjectives: ["Understand income and expense planning", "Apply the 50/30/20 rule"],
  };

  const lesson = buildLessonBlueprint(course);

  assert.equal(lesson.title, "Household Budget Design");
  assert.equal(lesson.stages.length, 60);
  assert.equal(lesson.stages[0].title, "1.1 Household budget foundations — Concepts and definitions");
  assert.ok(lesson.stages[4].title.includes("Knowledge check"));
  assert.ok(lesson.stages[59].title.includes("Knowledge check"));
  assert.ok(lesson.summary.toLowerCase().includes("budget"));
  assert.ok(lesson.stages.some((stage) => stage.body.some((text) => text.toLowerCase().includes("income"))));
  assert.ok(!lesson.stages.some((stage) => stage.body.some((text) => text.includes("This lesson explains a practical idea in clear language."))));
  assert.ok(lesson.stages.some((stage) => stage.questions.length > 0));
  assert.equal(lesson.stages.length, 60);
  assert.equal(lesson.stages.reduce((total, stage) => total + (stage.pages?.length ?? 0), 0), 300);
});

test("household budget lesson is localized in all supported languages", () => {
  const course = {
    title: "Household Budget Design",
    summary: "Build a realistic household budget.",
  };
  const expectedTitles = {
    ht: "Desen Bidjè Kay",
    en: "Household Budget Design",
    es: "Diseño de presupuesto familiar",
    fr: "Conception du budget familial",
    "pt-BR": "Elaboração do orçamento familiar",
  };

  for (const [language, title] of Object.entries(expectedTitles)) {
    const lesson = buildLessonBlueprint(course, language);
    assert.equal(lesson.title, title);
    assert.equal(lesson.stages.length, 60);
    assert.ok(lesson.stages.every((stage) => stage.body.length > 0));
    assert.ok(lesson.stages.every((stage) => stage.questions.length >= 1 || stage.id === "knowledge-check-and-completion"));
  }
});

test("generic catalog courses receive a 60-lesson, 300-page learning structure", () => {
  const course = {
    title: "Blockchain and Cryptocurrency Foundations",
    summary: "Understand distributed ledgers and digital assets.",
  };
  for (const language of ["ht", "en", "es", "fr", "pt-BR"]) {
    const lesson = buildLessonBlueprint(course, language);
    assert.equal(lesson.stages.length, 60);
    assert.equal(lesson.stages.reduce((total, stage) => total + (stage.pages?.length ?? 0), 0), 300);
  }
});

test("all 60 catalog courses generate distinct, substantive lessons with five assessments", () => {
  const firstLessonSummaries = new Set();
  for (const course of courses) {
    const lesson = buildLessonBlueprint(course);
    assert.equal(lesson.stages.length, 60, course.id);
    assert.equal(lesson.stages.reduce((total, stage) => total + (stage.pages?.length ?? 0), 0), 300, course.id);
    assert.ok(lesson.stages.every((stage) => stage.questions.length === 5), course.id);
    assert.ok(lesson.stages.every((stage) => stage.commonMistakes?.length && stage.riskConsiderations?.length), course.id);
    assert.ok(lesson.stages.every((stage) => stage.sourceLinks?.length && stage.pages?.every((page) => page.paragraphs.length >= 3)), course.id);
    assert.ok(lesson.stages.every((stage) => stage.pages?.[3].paragraphs.some((text) => /mistake|error/i.test(text))), course.id);
    assert.ok(lesson.stages.every((stage) => stage.pages?.[4].paragraphs.some((text) => text.includes("https://"))), course.id);
    assert.equal(lesson.stages[0].title, course.lessonOutlines[0].title);
    firstLessonSummaries.add(lesson.stages[0].pages?.[0].paragraphs[0]);
  }
  assert.equal(firstLessonSummaries.size, courses.length);
});

test("Ethereum course provides verified account, gas, and security knowledge checks", () => {
  const lesson = buildLessonBlueprint({
    title: "Ethereum and Smart Contracts",
    summary: "Understand Ethereum accounts, gas, smart contracts, and contract risk.",
  }, "en");

  assert.equal(lesson.stages.length, 60);
  assert.equal(lesson.stages.every((stage) => stage.questions.length === 5), true);
  const accountQuestion = lesson.stages[0].questions[0];
  assert.equal(accountQuestion.answer, 0);
  assert.match(accountQuestion.prompt, /private key/i);
  assert.deepEqual(accountQuestion.options?.[0], "Externally owned account");
  assert.match(lesson.stages[0].pages?.[0].paragraphs[1] ?? "", /Ethereum Virtual Machine/i);
  assert.match(lesson.stages[0].pages?.[2].paragraphs[1] ?? "", /Gas/i);
});
