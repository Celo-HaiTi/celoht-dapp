import test from "node:test";
import assert from "node:assert/strict";
import { courses } from "../courses.ts";
import { evaluateLessonAnswer } from "../lib/academy/assessment.ts";
import { buildLessonBlueprint } from "../lib/academy/lessons.ts";

test("household budget lesson contains real educational material and required stages", () => {
  const course = courses.find((item) => item.id === "financial-literacy-household-budget-design");
  assert.ok(course);

  const lesson = buildLessonBlueprint(course);

  assert.equal(lesson.title, "Household Budget Design");
  assert.equal(lesson.stages.length, 60);
  assert.equal(lesson.stages[0].title, "1.1 Household budget foundations: Concepts and definitions");
  assert.ok(lesson.stages[4].title.includes("Knowledge check"));
  assert.ok(lesson.stages[59].title.includes("Knowledge check"));
  assert.ok(lesson.summary.toLowerCase().includes("budget"));
  assert.equal(lesson.stages[0].contentOrigin, "authored");
  assert.ok(lesson.stages[0].pages?.some((page) =>
    page.paragraphs.some((text) => text.toLowerCase().includes("income")),
  ));
  assert.ok(!lesson.stages.some((stage) => stage.body.some((text) => text.includes("This lesson explains a practical idea in clear language."))));
  assert.equal(lesson.stages[0].questions.length, 10);
  assert.equal(lesson.stages[23].contentOrigin, "authored");
  assert.equal(lesson.stages[24].contentOrigin, "authored");
  assert.equal(lesson.stages[25].contentOrigin, "authored");
  assert.ok(lesson.stages.slice(45, 55).every((stage) =>
    stage.contentOrigin === "authored" &&
    stage.questions.length === 10 &&
    stage.pages?.every((page) => page.paragraphs.length > 0),
  ));
  assert.equal(lesson.stages[55].id, "household-budget-design-chapter-12-lesson-1");
  assert.equal(lesson.stages[55].contentOrigin, "authored");
  assert.equal(lesson.stages[55].questions.length, 10);
  assert.ok(lesson.stages[55].pages?.every((page) => page.paragraphs.length > 0 && !!page.exercise));
  assert.equal(lesson.stages[56].id, "household-budget-design-chapter-12-lesson-2");
  assert.equal(lesson.stages[56].contentOrigin, "authored");
  assert.equal(lesson.stages[56].questions.length, 10);
  assert.ok(lesson.stages[56].pages?.every((page) => page.paragraphs.length > 0 && !!page.exercise));
  assert.equal(lesson.stages[57].id, "household-budget-design-chapter-12-lesson-3");
  assert.equal(lesson.stages[57].contentOrigin, "authored");
  assert.equal(lesson.stages[57].questions.length, 10);
  assert.ok(lesson.stages[57].pages?.every((page) => page.paragraphs.length > 0 && !!page.exercise));
  assert.equal(lesson.stages[58].id, "household-budget-design-chapter-12-lesson-4");
  assert.equal(lesson.stages[58].contentOrigin, "authored");
  assert.equal(lesson.stages[58].questions.length, 10);
  assert.equal(lesson.stages[59].id, "household-budget-design-chapter-12-lesson-5");
  assert.equal(lesson.stages[59].contentOrigin, "authored");
  assert.equal(lesson.stages[59].questions.length, 10);
  assert.ok(lesson.stages.slice(57).every((stage) =>
    stage.pages?.every((page) => page.editorialStatus === "research_completed"),
  ));
  assert.equal(lesson.stages.length, 60);
  assert.equal(lesson.stages.reduce((total, stage) => total + (stage.pages?.length ?? 0), 0), 300);
});

test("household budget lesson is localized in all supported languages", () => {
  const course = courses.find((item) => item.id === "financial-literacy-household-budget-design");
  assert.ok(course);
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
    assert.equal(lesson.stages[0].contentOrigin, "authored", language);
    assert.equal(lesson.stages[0].questions.length, 10, language);
    assert.ok(lesson.stages[0].pages?.every((page) => page.paragraphs.length > 0), language);
    const unauthoredStages = language === "en"
      ? lesson.stages.filter((stage) => stage.contentOrigin === "generated")
      : lesson.stages.filter((_, index) =>
          index !== 0 &&
          index !== 1 &&
          index !== 11 &&
          !(["ht", "es"].includes(language) && index === 2) &&
          !(language === "ht" && (index === 3 || index === 4)),
        );
    assert.ok(unauthoredStages.every((stage) =>
      stage.contentOrigin === "generated" &&
      stage.body.length === 0 &&
      (language === "en"
        ? stage.questions.length === 10 && stage.pages?.every((page) => page.editorialStatus === "draft")
        : language === "ht"
          ? stage.questions.length > 0 && stage.pages?.every((page) => page.paragraphs.length > 0)
          : stage.questions.length > 0 && stage.pages?.every((page) => page.paragraphs.length > 0)),
    ), language);
    assert.equal(
      lesson.stages[1].contentOrigin,
      "authored",
      language,
    );
    assert.equal(
      lesson.stages[2].contentOrigin,
      language === "en" || ["ht", "es"].includes(language) ? "authored" : "generated",
      language,
    );
    assert.equal(
      lesson.stages[24].contentOrigin,
      language === "en" ? "authored" : "generated",
      language,
    );
    assert.equal(
      lesson.stages[25].contentOrigin,
      language === "en" ? "authored" : "generated",
      language,
    );
    assert.equal(
      lesson.stages[3].contentOrigin,
      language === "en" || language === "ht" ? "authored" : "generated",
      language,
    );
    assert.equal(
      lesson.stages[4].contentOrigin,
      language === "en" || language === "ht" ? "authored" : "generated",
      language,
    );
    assert.equal(
      lesson.stages[5].contentOrigin,
      language === "en" ? "authored" : "generated",
      language,
    );
    assert.equal(
      lesson.stages[6].contentOrigin,
      language === "en" ? "authored" : "generated",
      language,
    );
    assert.equal(
      lesson.stages[7].contentOrigin,
      language === "en" ? "authored" : "generated",
      language,
    );
    assert.equal(
      lesson.stages[8].contentOrigin,
      language === "en" ? "authored" : "generated",
      language,
    );
    assert.equal(
      lesson.stages[9].contentOrigin,
      language === "en" ? "authored" : "generated",
      language,
    );
    assert.equal(
      lesson.stages[10].contentOrigin,
      language === "en" ? "authored" : "generated",
      language,
    );
    assert.equal(
      lesson.stages[11].contentOrigin,
      "authored",
      language,
    );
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

  const creole = buildLessonBlueprint(course, "ht");
  assert.ok(creole.stages.every((stage) =>
    stage.pages?.length === 5 &&
    stage.questions.length > 0 &&
    stage.pages.every((page) => page.paragraphs.length > 0),
  ));
  assert.ok(creole.stages[0].pages?.every((page) =>
    page.paragraphs.every((paragraph) =>
      !paragraph.includes("This lesson focuses") &&
      !paragraph.includes("Worked case"),
    ),
  ));

  for (const language of ["ht", "es", "fr", "pt-BR"]) {
    const localized = buildLessonBlueprint(course, language);
    assert.ok(localized.stages.every((stage) =>
      stage.pages?.every((page) =>
        page.paragraphs.every((paragraph) =>
          !paragraph.includes("This lesson focuses") &&
          !paragraph.includes("Application prompt") &&
          !paragraph.includes("Worked case"),
        ),
      ),
    ), language);
  }
});

test("catalog blueprints keep authored content and withhold unauthored template lessons", () => {
  const firstLessonTitles = new Set();
  for (const course of courses) {
    const lesson = buildLessonBlueprint(course);
    const expectedLessons = course.id === "crypto-blockchain-foundations" ? 100 : 60;
    assert.equal(lesson.stages.length, expectedLessons, course.id);
    assert.equal(lesson.stages.reduce((total, stage) => total + (stage.pages?.length ?? 0), 0), expectedLessons * 5, course.id);
    assert.ok(lesson.stages.every((stage) =>
      ["authored", "generated"].includes(stage.contentOrigin) &&
      stage.questions.length >= 10 &&
      stage.pages?.length === 5 &&
      stage.pages.every((page) => page.paragraphs.length > 0),
    ), course.id);
    assert.ok(lesson.stages.every((stage) => stage.sourceLinks?.length), course.id);
    assert.ok(lesson.stages.every((stage) =>
      stage.pages?.every((page) => page.paragraphs.length >= 1),
    ), course.id);
    assert.ok(lesson.stages.every((stage) =>
      stage.pages?.[4].exercise?.trim().length > 0,
    ), course.id);
    assert.equal(lesson.stages[0].title, course.lessonOutlines[0].title);
    firstLessonTitles.add(`${course.id}:${lesson.stages[0].title}`);
  }
  assert.equal(firstLessonTitles.size, courses.length);
});

test("all 3,640 catalog lessons have readable editions in all five supported languages", () => {
  const languages = ["ht", "en", "es", "fr", "pt-BR"];
  let totalLessons = 0;

  for (const course of courses) {
    totalLessons += course.lessonOutlines.length;
    for (const language of languages) {
      const lesson = buildLessonBlueprint(course, language);
      assert.equal(lesson.stages.length, course.lessonOutlines.length, `${course.id} ${language}`);
      assert.ok(lesson.stages.every((stage) =>
        stage.pages?.length === 5 &&
        stage.pages.every((page) => page.paragraphs.length > 0) &&
        stage.questions.length > 0,
      ), `${course.id} ${language} contains an empty lesson`);
    }
  }

  assert.equal(totalLessons, 3640);
});

test("Blockchain Foundations has 100 researched authored lessons across 20 chapters", () => {
  const course = courses.find((item) => item.id === "crypto-blockchain-foundations");
  assert.ok(course);
  assert.equal(course.curriculum.length, 20);
  assert.equal(course.lessonOutlines.length, 100);
  const lesson = buildLessonBlueprint(course, "en");
  assert.equal(lesson.stages.length, 100);
  assert.ok(lesson.stages.every((stage) =>
    stage.contentOrigin === "authored" &&
    stage.pages?.length === 5 &&
    stage.questions.length >= 10 &&
    stage.pages.every((page) => page.references?.length && page.exercise?.trim()),
  ));
  for (const language of ["ht", "en", "es", "fr", "pt-BR"]) {
    const localized = buildLessonBlueprint(course, language);
    assert.equal(localized.stages.length, 100, language);
    assert.ok(localized.stages.every((stage, index) =>
      stage.id === course.lessonOutlines[index].id &&
      stage.pages?.length === 5,
    ), language);
  }
});

test("generated lesson pages retain draft or review status until editorial approval", () => {
  const generatedCourse = courses.find((course) => course.id === "trading-risk-management");
  assert.ok(generatedCourse);
  const generatedLesson = buildLessonBlueprint(generatedCourse, "en");
  assert.equal(generatedLesson.stages[0].contentOrigin, "authored");
  assert.equal(generatedLesson.stages[2].contentOrigin, "authored");
  assert.equal(generatedLesson.stages[0].pages?.every((page) => page.editorialStatus === "academic_review_pending"), true);
  assert.equal(generatedLesson.stages[1].pages?.every((page) => page.editorialStatus === "research_completed"), true);
  assert.ok(generatedLesson.stages.every((stage) =>
    stage.contentOrigin === "authored" &&
    stage.pages?.length === 5 &&
    stage.pages.every((page) =>
      page.editorialStatus === "draft" ||
      page.editorialStatus === "academic_review_pending" ||
      page.editorialStatus === "research_completed"
    ),
  ));

  const householdCourse = courses.find((course) => course.id === "financial-literacy-household-budget-design");
  assert.ok(householdCourse);
  const householdLesson = buildLessonBlueprint(householdCourse, "en");
  assert.ok(householdLesson.stages[0].contentOrigin === "authored");
  assert.ok(householdLesson.stages[0].pages?.every((page) =>
    page.editorialStatus === "research_completed",
  ));
  assert.equal(householdLesson.stages[1].contentOrigin, "authored");
  assert.equal(householdLesson.stages[2].contentOrigin, "authored");
  assert.equal(householdLesson.stages[3].contentOrigin, "authored");
  assert.equal(householdLesson.stages[4].contentOrigin, "authored");
  assert.equal(householdLesson.stages[5].contentOrigin, "authored");
  assert.equal(householdLesson.stages[23].contentOrigin, "authored");
  assert.ok(householdLesson.stages[24].pages?.every((page) =>
    page.editorialStatus === "research_completed",
  ));
  assert.ok(householdLesson.stages[25].pages?.every((page) =>
    page.editorialStatus === "research_completed",
  ));
  assert.ok(householdLesson.stages.slice(45, 55).every((stage) =>
    stage.contentOrigin === "authored" &&
    stage.pages?.every((page) => page.editorialStatus === "research_completed"),
  ));
  assert.equal(householdLesson.stages[55].contentOrigin, "authored");
  assert.ok(householdLesson.stages[55].pages?.every((page) =>
    page.editorialStatus === "research_completed",
  ));
  assert.equal(householdLesson.stages[56].contentOrigin, "authored");
  assert.ok(householdLesson.stages[56].pages?.every((page) =>
    page.editorialStatus === "research_completed",
  ));
  assert.ok(householdLesson.stages[57].pages?.every((page) =>
    page.editorialStatus === "research_completed",
  ));
  assert.ok(householdLesson.stages[58].pages?.every((page) =>
    page.editorialStatus === "research_completed",
  ));
  assert.ok(householdLesson.stages[59].pages?.every((page) =>
    page.editorialStatus === "research_completed",
  ));
});

test("Household Budget Design debt worked application compares explicit repayment scenarios", () => {
  const course = courses.find((item) => item.id === "financial-literacy-household-budget-design");
  assert.ok(course);

  const lesson = buildLessonBlueprint(course);
  const stage = lesson.stages.find((item) =>
    item.id === "household-budget-design-chapter-6-lesson-3",
  );
  assert.ok(stage);
  assert.equal(stage.contentOrigin, "authored");
  assert.equal(stage.questions.length, 10);
  assert.equal(stage.pages?.length, 5);
  assert.ok(stage.pages?.every((page) =>
    page.editorialStatus === "research_completed" &&
    page.paragraphs.length >= 3 &&
    page.references?.some((reference) => reference.url.startsWith("https://")),
  ));
  assert.equal(stage.pages?.[3].examples?.length, 1);
});

test("Household Budget Design debt practical exercise keeps unverified claims separate", () => {
  const course = courses.find((item) => item.id === "financial-literacy-household-budget-design");
  assert.ok(course);

  const lesson = buildLessonBlueprint(course);
  const stage = lesson.stages.find((item) =>
    item.id === "household-budget-design-chapter-6-lesson-4",
  );
  assert.ok(stage);
  assert.equal(stage.contentOrigin, "authored");
  assert.equal(stage.questions.length, 10);
  assert.equal(stage.pages?.length, 5);
  assert.ok(stage.pages?.every((page) =>
    page.editorialStatus === "research_completed" &&
    page.paragraphs.length >= 3 &&
    page.references?.some((reference) => reference.url.startsWith("https://")),
  ));
  assert.equal(stage.pages?.[3].examples?.length, 1);
});

test("Household Budget Design debt knowledge check assesses evidence and limits", () => {
  const course = courses.find((item) => item.id === "financial-literacy-household-budget-design");
  assert.ok(course);

  const lesson = buildLessonBlueprint(course);
  const stage = lesson.stages.find((item) =>
    item.id === "household-budget-design-chapter-6-lesson-5",
  );
  assert.ok(stage);
  assert.equal(stage.contentOrigin, "authored");
  assert.equal(stage.questions.length, 10);
  assert.equal(stage.pages?.length, 5);
  assert.ok(stage.pages?.every((page) =>
    page.editorialStatus === "research_completed" &&
    page.paragraphs.length >= 3 &&
    page.references?.some((reference) => reference.url.startsWith("https://")),
  ));
  assert.equal(stage.pages?.[3].examples?.length, 1);
});

test("Household Budget Design scenario lesson models changes without treating them as forecasts", () => {
  const course = courses.find((item) => item.id === "financial-literacy-household-budget-design");
  assert.ok(course);

  const lesson = buildLessonBlueprint(course);
  const stage = lesson.stages.find((item) =>
    item.id === "household-budget-design-chapter-7-lesson-1",
  );
  assert.ok(stage);
  assert.equal(stage.contentOrigin, "authored");
  assert.equal(stage.questions.length, 10);
  assert.equal(stage.pages?.length, 5);
  assert.ok(stage.pages?.every((page) =>
    page.editorialStatus === "research_completed" &&
    page.paragraphs.length >= 3 &&
    page.references?.some((reference) => reference.url.startsWith("https://")),
  ));
  assert.equal(stage.pages?.[3].examples?.length, 1);
});

test("Household Budget Design scenario principles distinguish one-time events and stress cases", () => {
  const course = courses.find((item) => item.id === "financial-literacy-household-budget-design");
  assert.ok(course);

  const lesson = buildLessonBlueprint(course);
  const stage = lesson.stages.find((item) =>
    item.id === "household-budget-design-chapter-7-lesson-2",
  );
  assert.ok(stage);
  assert.equal(stage.contentOrigin, "authored");
  assert.equal(stage.questions.length, 10);
  assert.equal(stage.pages?.length, 5);
  assert.ok(stage.pages?.every((page) =>
    page.editorialStatus === "research_completed" &&
    page.paragraphs.length >= 3 &&
    page.references?.some((reference) => reference.url.startsWith("https://")),
  ));
  assert.equal(stage.pages?.[3].examples?.length, 1);
});

test("Household Budget Design scenario worked application checks dated cash-flow gaps", () => {
  const course = courses.find((item) => item.id === "financial-literacy-household-budget-design");
  assert.ok(course);

  const lesson = buildLessonBlueprint(course);
  const stage = lesson.stages.find((item) =>
    item.id === "household-budget-design-chapter-7-lesson-3",
  );
  assert.ok(stage);
  assert.equal(stage.contentOrigin, "authored");
  assert.equal(stage.questions.length, 10);
  assert.equal(stage.pages?.length, 5);
  assert.ok(stage.pages?.every((page) =>
    page.editorialStatus === "research_completed" &&
    page.paragraphs.length >= 3 &&
    page.references?.some((reference) => reference.url.startsWith("https://")),
  ));
  assert.equal(stage.pages?.[3].examples?.length, 1);
});

test("Household Budget Design scenario practical exercise checks delayed deposits and event costs", () => {
  const course = courses.find((item) => item.id === "financial-literacy-household-budget-design");
  assert.ok(course);

  const lesson = buildLessonBlueprint(course);
  const stage = lesson.stages.find((item) =>
    item.id === "household-budget-design-chapter-7-lesson-4",
  );
  assert.ok(stage);
  assert.equal(stage.contentOrigin, "authored");
  assert.equal(stage.questions.length, 10);
  assert.equal(stage.pages?.length, 5);
  assert.ok(stage.pages?.every((page) =>
    page.editorialStatus === "research_completed" &&
    page.paragraphs.length >= 3 &&
    page.references?.some((reference) => reference.url.startsWith("https://")),
  ));
  assert.equal(stage.pages?.[3].examples?.length, 1);
});

test("Household Budget Design scenario knowledge check assesses cash timing and assumptions", () => {
  const course = courses.find((item) => item.id === "financial-literacy-household-budget-design");
  assert.ok(course);

  const lesson = buildLessonBlueprint(course);
  const stage = lesson.stages.find((item) =>
    item.id === "household-budget-design-chapter-7-lesson-5",
  );
  assert.ok(stage);
  assert.equal(stage.contentOrigin, "authored");
  assert.equal(stage.questions.length, 10);
  assert.equal(stage.pages?.length, 5);
  assert.ok(stage.pages?.every((page) =>
    page.editorialStatus === "research_completed" &&
    page.paragraphs.length >= 3 &&
    page.references?.some((reference) => reference.url.startsWith("https://")),
  ));
  assert.equal(stage.pages?.[3].examples?.length, 1);
});

test("Market Foundations 1.1 defines markets with source-mapped substantive pages", () => {
  const course = courses.find((item) => item.id === "trading-market-foundations");
  assert.ok(course);

  const stage = buildLessonBlueprint(course, "en").stages.find((item) =>
    item.id === "market-foundations-and-structure-chapter-1-lesson-1",
  );
  assert.ok(stage);
  assert.equal(stage.contentOrigin, "authored");
  assert.equal(stage.pages?.length, 5);
  assert.equal(stage.questions.length, 10);
  assert.ok(stage.pages?.every((page) =>
    page.editorialStatus === "research_completed" &&
    page.exercise?.trim() &&
    page.references?.some((reference) => reference.publisher.includes("FINRA")),
  ));
  assert.ok(stage.pages?.every((page) =>
    page.paragraphs.join(" ").trim().split(/\s+/).filter(Boolean).length >= 400,
  ));
  assert.ok(stage.questions.every((question) =>
    question.explanation.trim() && evaluateLessonAnswer(question, question.answer),
  ));
});

test("Market Foundations 1.2 explains transaction stages and quote mechanics", () => {
  const course = courses.find((item) => item.id === "trading-market-foundations");
  assert.ok(course);

  const stage = buildLessonBlueprint(course, "en").stages.find((item) =>
    item.id === "market-foundations-and-structure-chapter-1-lesson-2",
  );
  assert.ok(stage);
  assert.equal(stage.contentOrigin, "authored");
  assert.equal(stage.pages?.length, 5);
  assert.equal(stage.questions.length, 10);
  assert.ok(stage.pages?.every((page) =>
    page.editorialStatus === "research_completed" &&
    page.exercise?.trim() &&
    page.references?.some((reference) => reference.title === "Order Types"),
  ));
  assert.ok(stage.pages?.every((page) =>
    page.paragraphs.join(" ").trim().split(/\s+/).filter(Boolean).length >= 400,
  ));
  assert.ok(stage.questions.every((question) =>
    question.explanation.trim() && evaluateLessonAnswer(question, question.answer),
  ));
});

test("Market Foundations 1.3 reconciles a fictional issuance and secondary trade", () => {
  const course = courses.find((item) => item.id === "trading-market-foundations");
  assert.ok(course);

  const stage = buildLessonBlueprint(course, "en").stages.find((item) =>
    item.id === "market-foundations-and-structure-chapter-1-lesson-3",
  );
  assert.ok(stage);
  assert.equal(stage.contentOrigin, "authored");
  assert.equal(stage.pages?.length, 5);
  assert.equal(stage.questions.length, 10);
  assert.ok(stage.pages?.every((page) =>
    page.editorialStatus === "research_completed" &&
    page.exercise?.trim() &&
    page.references?.some((reference) => reference.title === "Bonds"),
  ));
  assert.ok(stage.pages?.every((page) =>
    page.paragraphs.join(" ").trim().split(/\s+/).filter(Boolean).length >= 400,
  ));
  assert.ok(stage.questions.every((question) =>
    question.explanation.trim() && evaluateLessonAnswer(question, question.answer),
  ));
});

test("Market Foundations 1.4 and 1.5 assess the case with source-mapped pages", () => {
  const course = courses.find((item) => item.id === "trading-market-foundations");
  assert.ok(course);

  for (const lessonNumber of [4, 5]) {
    const stage = buildLessonBlueprint(course, "en").stages.find((item) =>
      item.id === `market-foundations-and-structure-chapter-1-lesson-${lessonNumber}`,
    );
    assert.ok(stage);
    assert.equal(stage.contentOrigin, "authored");
    assert.equal(stage.pages?.length, 5);
    assert.equal(stage.questions.length, 10);
    assert.ok(stage.pages?.every((page) =>
      page.editorialStatus === "research_completed" &&
      page.exercise?.trim() &&
      page.references?.some((reference) => reference.publisher.includes("FINRA")),
    ));
    assert.ok(stage.pages?.every((page) =>
      page.paragraphs.join(" ").trim().split(/\s+/).filter(Boolean).length >= 400,
    ));
    assert.ok(stage.questions.every((question) =>
      question.explanation.trim() && evaluateLessonAnswer(question, question.answer),
    ));
  }
});

test("Market Foundations chapter two teaches participant roles, cases, and evidence", () => {
  const course = courses.find((item) => item.id === "trading-market-foundations");
  assert.ok(course);

  for (const lessonNumber of [1, 2, 3, 4, 5]) {
    const stage = buildLessonBlueprint(course, "en").stages.find((item) =>
      item.id === `market-foundations-and-structure-chapter-2-lesson-${lessonNumber}`,
    );
    assert.ok(stage);
    assert.equal(stage.contentOrigin, "authored");
    assert.equal(stage.pages?.length, 5);
    assert.equal(stage.questions.length, 10);
    assert.ok(stage.pages?.every((page) =>
      page.editorialStatus === "research_completed" &&
      page.paragraphs.length >= 3 &&
      page.exercise?.trim() &&
      page.references?.some((reference) => reference.publisher.includes("FINRA")) &&
      page.paragraphs.join(" ").trim().split(/\s+/).filter(Boolean).length >= 400,
    ));
    assert.ok(stage.pages?.some((page) => page.examples?.length));
    assert.ok(stage.questions.every((question) =>
      question.explanation.trim() && evaluateLessonAnswer(question, question.answer),
    ));
  }
});

test("Market Foundations 3.1 and 3.2 explain venue models and auctions", () => {
  const course = courses.find((item) => item.id === "trading-market-foundations");
  assert.ok(course);

  for (const lessonNumber of [1, 2]) {
    const stage = buildLessonBlueprint(course, "en").stages.find((item) =>
      item.id === `market-foundations-and-structure-chapter-3-lesson-${lessonNumber}`,
    );
    assert.ok(stage);
    assert.equal(stage.contentOrigin, "authored");
    assert.equal(stage.pages?.length, 5);
    assert.equal(stage.questions.length, 10);
    assert.ok(stage.pages?.every((page) =>
      page.editorialStatus === "research_completed" &&
      page.paragraphs.length >= 5 &&
      page.exercise?.trim() &&
      page.references?.some((reference) =>
        reference.publisher.includes("NYSE") || reference.publisher.includes("FINRA"),
      ) &&
      page.paragraphs.join(" ").trim().split(/\s+/).filter(Boolean).length >= 400,
    ));
    assert.ok(stage.pages?.some((page) => page.examples?.length));
    assert.ok(stage.questions.every((question) =>
      question.explanation.trim() && evaluateLessonAnswer(question, question.answer),
    ));
  }
});

test("Market Foundations 3.3–3.5 apply venue evidence to cases, comparison, and assessment", () => {
  const course = courses.find((item) => item.id === "trading-market-foundations");
  assert.ok(course);

  for (const lessonNumber of [3, 4, 5]) {
    const stage = buildLessonBlueprint(course, "en").stages.find((item) =>
      item.id === `market-foundations-and-structure-chapter-3-lesson-${lessonNumber}`,
    );
    assert.ok(stage);
    assert.equal(stage.contentOrigin, "authored");
    assert.equal(stage.pages?.length, 5);
    assert.equal(stage.questions.length, 10);
    assert.ok(stage.pages?.every((page) =>
      page.editorialStatus === "research_completed" &&
      page.paragraphs.length >= 5 &&
      page.exercise?.trim() &&
      page.references?.some((reference) =>
        reference.publisher.includes("NYSE") || reference.publisher.includes("FINRA"),
      ) &&
      page.paragraphs.join(" ").trim().split(/\s+/).filter(Boolean).length >= 400,
    ));
    assert.ok(stage.pages?.some((page) => page.examples?.length));
    assert.ok(stage.questions.every((question) =>
      question.explanation.trim() && evaluateLessonAnswer(question, question.answer),
    ));
  }
});

test("Market Foundations 4.1–4.5 cover instrument claims, bond terms, and evidence practice", () => {
  const course = courses.find((item) => item.id === "trading-market-foundations");
  assert.ok(course);

  for (const lessonNumber of [1, 2, 3, 4, 5]) {
    const stage = buildLessonBlueprint(course, "en").stages.find((item) =>
      item.id === `market-foundations-and-structure-chapter-4-lesson-${lessonNumber}`,
    );
    assert.ok(stage);
    assert.equal(stage.contentOrigin, "authored");
    assert.equal(stage.pages?.length, 5);
    assert.equal(stage.questions.length, 10);
    assert.ok(stage.pages?.every((page) =>
      page.editorialStatus === "research_completed" &&
      page.paragraphs.length >= 5 &&
      page.exercise?.trim() &&
      page.references?.some((reference) => reference.publisher.includes("FINRA")) &&
      page.paragraphs.join(" ").trim().split(/\s+/).filter(Boolean).length >= 400,
    ));
    assert.ok(stage.pages?.some((page) => page.examples?.length));
    assert.ok(stage.questions.every((question) =>
      question.explanation.trim() && evaluateLessonAnswer(question, question.answer),
    ));
  }
});

test("Market Foundations 5.1–5.3 explain order types, mechanics, and a worked case", () => {
  const course = courses.find((item) => item.id === "trading-market-foundations");
  assert.ok(course);

  for (const lessonNumber of [1, 2, 3]) {
    const stage = buildLessonBlueprint(course, "en").stages.find((item) =>
      item.id === `market-foundations-and-structure-chapter-5-lesson-${lessonNumber}`,
    );
    assert.ok(stage);
    assert.equal(stage.contentOrigin, "authored");
    assert.equal(stage.pages?.length, 5);
    assert.equal(stage.questions.length, 10);
    assert.ok(stage.pages?.every((page) =>
      page.editorialStatus === "research_completed" &&
      page.paragraphs.length >= 5 &&
      page.exercise?.trim() &&
      page.references?.some((reference) => reference.publisher.includes("FINRA")) &&
      page.paragraphs.join(" ").trim().split(/\s+/).filter(Boolean).length >= 400,
    ));
    assert.ok(stage.pages?.some((page) => page.examples?.length));
    assert.ok(stage.questions.every((question) =>
      question.explanation.trim() && evaluateLessonAnswer(question, question.answer),
    ));
  }
});

test("Market Foundations 5.4–12.5 teach costs, liquidity, settlement, integrity, and integrated cases", () => {
  const course = courses.find((item) => item.id === "trading-market-foundations");
  assert.ok(course);

  for (const [chapter, lesson] of [
    [5, 4], [5, 5], [6, 1], [6, 2], [6, 3], [6, 4], [6, 5],
    [7, 1], [7, 2], [7, 3], [8, 1], [8, 2], [8, 3], [8, 4], [8, 5],
    [9, 1], [9, 2], [9, 3], [9, 4], [9, 5],
    [10, 1], [10, 2], [10, 3], [10, 4], [10, 5],
    [11, 1], [11, 2], [11, 3], [11, 4], [11, 5],
    [12, 1], [12, 2], [12, 3], [12, 4], [12, 5],
  ]) {
    const stage = buildLessonBlueprint(course, "en").stages.find((item) =>
      item.id === `market-foundations-and-structure-chapter-${chapter}-lesson-${lesson}`,
    );
    assert.ok(stage);
    assert.equal(stage.contentOrigin, "authored");
    assert.equal(stage.pages?.length, 5);
    assert.equal(stage.questions.length, 10);
    assert.ok(stage.pages?.every((page) =>
      page.editorialStatus === "research_completed" &&
      page.paragraphs.length >= 5 &&
      page.exercise?.trim() &&
      page.references?.some((reference) =>
        ["FINRA", "NYSE"].some((publisher) => reference.publisher.includes(publisher)) &&
        reference.url.startsWith("https://"),
      ) &&
      page.paragraphs.join(" ").trim().split(/\s+/).filter(Boolean).length >= 400,
    ));
    assert.ok(stage.pages?.some((page) => page.examples?.length));
    assert.ok(stage.questions.every((question) =>
      question.explanation.trim() && evaluateLessonAnswer(question, question.answer),
    ));
  }
});

test("Technical Analysis 1.1–1.5 teach scoped data and testable chart questions", () => {
  const course = courses.find((item) => item.id === "trading-technical-analysis");
  assert.ok(course);

  for (const lessonNumber of [1, 2, 3, 4, 5]) {
    const stage = buildLessonBlueprint(course, "en").stages.find((item) =>
      item.id === `technical-analysis-chapter-1-lesson-${lessonNumber}`,
    );
    assert.ok(stage);
    assert.equal(stage.contentOrigin, "authored");
    assert.equal(stage.pages?.length, 5);
    assert.equal(stage.questions.length, 10);
    assert.ok(stage.pages?.every((page) =>
      page.editorialStatus === "research_completed" &&
      page.paragraphs.length >= 5 &&
      page.exercise?.trim() &&
      page.references?.some((reference) =>
        ["FINRA", "NYSE"].some((publisher) => reference.publisher.includes(publisher)) &&
        reference.url.startsWith("https://"),
      ) &&
      page.paragraphs.join(" ").trim().split(/\s+/).filter(Boolean).length >= 400,
    ));
    assert.ok(stage.pages?.some((page) => page.examples?.length));
    assert.ok(stage.questions.every((question) =>
      question.explanation.trim() && evaluateLessonAnswer(question, question.answer),
    ));
  }
});

test("Household Budget Design tracking foundations explain actual-versus-plan variance", () => {
  const course = courses.find((item) => item.id === "financial-literacy-household-budget-design");
  assert.ok(course);

  const lesson = buildLessonBlueprint(course);
  const stage = lesson.stages.find((item) =>
    item.id === "household-budget-design-chapter-8-lesson-1",
  );
  assert.ok(stage);
  assert.equal(stage.contentOrigin, "authored");
  assert.equal(stage.questions.length, 10);
  assert.equal(stage.pages?.length, 5);
  assert.ok(stage.pages?.every((page) =>
    page.editorialStatus === "research_completed" &&
    page.paragraphs.length >= 3 &&
    page.references?.some((reference) => reference.url.startsWith("https://")),
  ));
  assert.equal(stage.pages?.[3].examples?.length, 1);
});

test("Household Budget Design tracking principles teach a consistent, privacy-aware routine", () => {
  const course = courses.find((item) => item.id === "financial-literacy-household-budget-design");
  assert.ok(course);

  const lesson = buildLessonBlueprint(course);
  const stage = lesson.stages.find((item) =>
    item.id === "household-budget-design-chapter-8-lesson-2",
  );
  assert.ok(stage);
  assert.equal(stage.contentOrigin, "authored");
  assert.equal(stage.questions.length, 10);
  assert.equal(stage.pages?.length, 5);
  assert.ok(stage.questions.every((question) =>
    question.explanation.trim().length > 0 &&
    evaluateLessonAnswer(question, question.answer),
  ));
  assert.ok(stage.pages?.every((page) =>
    page.editorialStatus === "research_completed" &&
    page.paragraphs.length >= 3 &&
    page.references?.some((reference) =>
      reference.url === "https://www.consumerfinance.gov/consumer-tools/educator-tools/your-money-your-goals/toolkit/",
    ),
  ));
  assert.equal(stage.pages?.[3].examples?.length, 1);
  assert.ok(stage.pages?.[3].paragraphs.some((paragraph) => paragraph.includes("refund")));
  assert.ok(stage.pages?.[4].title.toLowerCase().includes("privacy"));
});

test("Household Budget Design tracking worked application reconciles sources and pending items", () => {
  const course = courses.find((item) => item.id === "financial-literacy-household-budget-design");
  assert.ok(course);

  const lesson = buildLessonBlueprint(course);
  const stage = lesson.stages.find((item) =>
    item.id === "household-budget-design-chapter-8-lesson-3",
  );
  assert.ok(stage);
  assert.equal(stage.contentOrigin, "authored");
  assert.equal(stage.questions.length, 10);
  assert.equal(stage.pages?.length, 5);
  assert.ok(stage.questions.every((question) =>
    question.explanation.trim().length > 0 &&
    evaluateLessonAnswer(question, question.answer),
  ));
  assert.ok(stage.pages?.every((page) =>
    page.editorialStatus === "research_completed" &&
    page.paragraphs.length >= 3 &&
    page.references?.some((reference) =>
      reference.url === "https://www.consumerfinance.gov/consumer-tools/educator-tools/your-money-your-goals/toolkit/",
    ),
  ));
  assert.equal(stage.pages?.[3].examples?.length, 1);
  assert.ok(stage.pages?.[3].paragraphs.some((paragraph) => paragraph.includes("pending")));
  assert.ok(stage.pages?.[4].paragraphs.some((paragraph) => paragraph.includes("review note")));
});

test("Household Budget Design tracking practical exercise checks records, calculations, and privacy", () => {
  const course = courses.find((item) => item.id === "financial-literacy-household-budget-design");
  assert.ok(course);

  const lesson = buildLessonBlueprint(course);
  const stage = lesson.stages.find((item) =>
    item.id === "household-budget-design-chapter-8-lesson-4",
  );
  assert.ok(stage);
  assert.equal(stage.contentOrigin, "authored");
  assert.equal(stage.questions.length, 10);
  assert.equal(stage.pages?.length, 5);
  assert.ok(stage.questions.every((question) =>
    question.explanation.trim().length > 0 &&
    evaluateLessonAnswer(question, question.answer),
  ));
  assert.ok(stage.pages?.every((page) =>
    page.editorialStatus === "research_completed" &&
    page.paragraphs.length >= 3 &&
    page.references?.some((reference) =>
      reference.url === "https://www.consumerfinance.gov/consumer-tools/educator-tools/your-money-your-goals/toolkit/",
    ),
  ));
  assert.equal(stage.pages?.[3].examples?.length, 1);
  assert.ok(stage.pages?.[3].paragraphs.some((paragraph) => paragraph.includes("pending")));
  assert.ok(stage.pages?.[4].paragraphs.some((paragraph) => paragraph.includes("account numbers")));
});

test("Household Budget Design tracking knowledge check assesses records and evidence limits", () => {
  const course = courses.find((item) => item.id === "financial-literacy-household-budget-design");
  assert.ok(course);

  const lesson = buildLessonBlueprint(course);
  const stage = lesson.stages.find((item) =>
    item.id === "household-budget-design-chapter-8-lesson-5",
  );
  assert.ok(stage);
  assert.equal(stage.contentOrigin, "authored");
  assert.equal(stage.questions.length, 10);
  assert.equal(stage.pages?.length, 5);
  assert.ok(stage.questions.every((question) =>
    question.explanation.trim().length > 0 &&
    evaluateLessonAnswer(question, question.answer),
  ));
  assert.ok(stage.pages?.every((page) =>
    page.editorialStatus === "research_completed" &&
    page.paragraphs.length >= 3 &&
    page.references?.some((reference) =>
      reference.url === "https://www.consumerfinance.gov/consumer-tools/educator-tools/your-money-your-goals/toolkit/",
    ),
  ));
  assert.equal(stage.pages?.[3].examples?.length, 1);
  assert.ok(stage.pages?.[3].paragraphs.some((paragraph) => paragraph.includes("pending")));
  assert.ok(stage.pages?.[4].paragraphs.some((paragraph) => paragraph.includes("advice")));
});

test("Household Budget Design fairness foundations distinguish calculation from consent", () => {
  const course = courses.find((item) => item.id === "financial-literacy-household-budget-design");
  assert.ok(course);

  const lesson = buildLessonBlueprint(course);
  const stage = lesson.stages.find((item) =>
    item.id === "household-budget-design-chapter-9-lesson-1",
  );
  assert.ok(stage);
  assert.equal(stage.contentOrigin, "authored");
  assert.equal(stage.questions.length, 10);
  assert.equal(stage.pages?.length, 5);
  assert.ok(stage.questions.every((question) =>
    question.explanation.trim().length > 0 &&
    evaluateLessonAnswer(question, question.answer),
  ));
  assert.ok(stage.pages?.every((page) =>
    page.editorialStatus === "research_completed" &&
    page.paragraphs.length >= 3 &&
    page.references?.some((reference) =>
      reference.url === "https://www.consumerfinance.gov/consumer-tools/educator-tools/your-money-your-goals/toolkit/",
    ),
  ));
  assert.equal(stage.pages?.[3].examples?.length, 1);
  assert.ok(stage.pages?.[3].paragraphs.some((paragraph) => paragraph.includes("voluntarily")));
  assert.ok(stage.pages?.[4].paragraphs.some((paragraph) => paragraph.includes("passwords")));
});

test("Household Budget Design fairness principles compare models without prescribing one", () => {
  const course = courses.find((item) => item.id === "financial-literacy-household-budget-design");
  assert.ok(course);

  const lesson = buildLessonBlueprint(course);
  const stage = lesson.stages.find((item) =>
    item.id === "household-budget-design-chapter-9-lesson-2",
  );
  assert.ok(stage);
  assert.equal(stage.contentOrigin, "authored");
  assert.equal(stage.questions.length, 10);
  assert.equal(stage.pages?.length, 5);
  assert.ok(stage.questions.every((question) =>
    question.explanation.trim().length > 0 &&
    evaluateLessonAnswer(question, question.answer),
  ));
  assert.ok(stage.pages?.every((page) =>
    page.editorialStatus === "research_completed" &&
    page.paragraphs.length >= 3 &&
    page.references?.some((reference) =>
      reference.url === "https://www.consumerfinance.gov/consumer-tools/educator-tools/your-money-your-goals/toolkit/",
    ),
  ));
  assert.equal(stage.pages?.[3].examples?.length, 1);
  assert.ok(stage.pages?.[3].paragraphs.some((paragraph) => paragraph.includes("cannot determine which method")));
  assert.ok(stage.pages?.[4].paragraphs.some((paragraph) => paragraph.includes("passwords")));
});

test("Household Budget Design fairness worked application compares a defined pool transparently", () => {
  const course = courses.find((item) => item.id === "financial-literacy-household-budget-design");
  assert.ok(course);

  const lesson = buildLessonBlueprint(course);
  const stage = lesson.stages.find((item) =>
    item.id === "household-budget-design-chapter-9-lesson-3",
  );
  assert.ok(stage);
  assert.equal(stage.contentOrigin, "authored");
  assert.equal(stage.questions.length, 10);
  assert.equal(stage.pages?.length, 5);
  assert.ok(stage.questions.every((question) =>
    question.explanation.trim().length > 0 &&
    evaluateLessonAnswer(question, question.answer),
  ));
  assert.ok(stage.pages?.every((page) =>
    page.editorialStatus === "research_completed" &&
    page.paragraphs.length >= 3 &&
    page.references?.some((reference) =>
      reference.url === "https://www.consumerfinance.gov/consumer-tools/educator-tools/your-money-your-goals/toolkit/",
    ),
  ));
  assert.equal(stage.pages?.[3].examples?.length, 1);
  assert.ok(stage.pages?.[3].paragraphs.some((paragraph) => paragraph.includes("cannot determine whether caregiving")));
  assert.ok(stage.pages?.[4].paragraphs.some((paragraph) => paragraph.includes("voluntary discussion")));
});

test("Household Budget Design fairness practical exercise checks scope, math, and voluntary choice", () => {
  const course = courses.find((item) => item.id === "financial-literacy-household-budget-design");
  assert.ok(course);

  const lesson = buildLessonBlueprint(course);
  const stage = lesson.stages.find((item) =>
    item.id === "household-budget-design-chapter-9-lesson-4",
  );
  assert.ok(stage);
  assert.equal(stage.contentOrigin, "authored");
  assert.equal(stage.questions.length, 10);
  assert.equal(stage.pages?.length, 5);
  assert.ok(stage.questions.every((question) =>
    question.explanation.trim().length > 0 &&
    evaluateLessonAnswer(question, question.answer),
  ));
  assert.ok(stage.pages?.every((page) =>
    page.editorialStatus === "research_completed" &&
    page.paragraphs.length >= 3 &&
    page.references?.some((reference) =>
      reference.url === "https://www.consumerfinance.gov/consumer-tools/educator-tools/your-money-your-goals/toolkit/",
    ),
  ));
  assert.equal(stage.pages?.[3].examples?.length, 1);
  assert.ok(stage.pages?.[3].paragraphs.some((paragraph) => paragraph.includes("unconfirmed")));
  assert.ok(stage.pages?.[4].paragraphs.some((paragraph) => paragraph.includes("voluntary decision")));
});

test("Household Budget Design fairness knowledge check assesses models and consent boundaries", () => {
  const course = courses.find((item) => item.id === "financial-literacy-household-budget-design");
  assert.ok(course);

  const lesson = buildLessonBlueprint(course);
  const stage = lesson.stages.find((item) =>
    item.id === "household-budget-design-chapter-9-lesson-5",
  );
  assert.ok(stage);
  assert.equal(stage.contentOrigin, "authored");
  assert.equal(stage.questions.length, 10);
  assert.equal(stage.pages?.length, 5);
  assert.ok(stage.questions.every((question) =>
    question.explanation.trim().length > 0 &&
    evaluateLessonAnswer(question, question.answer),
  ));
  assert.ok(stage.pages?.every((page) =>
    page.editorialStatus === "research_completed" &&
    page.paragraphs.length >= 3 &&
    page.references?.some((reference) =>
      reference.url === "https://www.consumerfinance.gov/consumer-tools/educator-tools/your-money-your-goals/toolkit/",
    ),
  ));
  assert.equal(stage.pages?.[3].examples?.length, 1);
  assert.ok(stage.pages?.[3].paragraphs.some((paragraph) => paragraph.includes("unconfirmed")));
  assert.ok(stage.pages?.[4].paragraphs.some((paragraph) => paragraph.includes("passwords")));
});

test("Household Budget Design tools chapter teaches worksheet selection and review", () => {
  const course = courses.find((item) => item.id === "financial-literacy-household-budget-design");
  assert.ok(course);

  const lesson = buildLessonBlueprint(course);
  const stages = lesson.stages.slice(45, 50);
  assert.deepEqual(stages.map((stage) => stage.id), [
    "household-budget-design-chapter-10-lesson-1",
    "household-budget-design-chapter-10-lesson-2",
    "household-budget-design-chapter-10-lesson-3",
    "household-budget-design-chapter-10-lesson-4",
    "household-budget-design-chapter-10-lesson-5",
  ]);
  assert.deepEqual(stages.map((stage) => stage.title), [
    "10.1 Tools and worksheet practice: Concepts and definitions",
    "10.2 Tools and worksheet practice: Principles and theory",
    "10.3 Tools and worksheet practice: Worked application",
    "10.4 Tools and worksheet practice: Practical exercise",
    "10.5 Tools and worksheet practice: Knowledge check and reflection",
  ]);

  for (const stage of stages) {
    assert.equal(stage.contentOrigin, "authored");
    assert.equal(stage.pages?.length, 5);
    assert.equal(stage.questions.length, 10);
    assert.ok(stage.questions.every((question) =>
      question.explanation.trim().length > 0 &&
      evaluateLessonAnswer(question, question.answer),
    ), stage.id);
    assert.ok(stage.pages?.every((page) =>
      page.editorialStatus === "research_completed" &&
      page.paragraphs.length >= 3 &&
      page.references?.some((reference) =>
        reference.url === "https://www.consumerfinance.gov/consumer-tools/educator-tools/your-money-your-goals/toolkit/",
      ),
    ), stage.id);
    assert.equal(stage.pages?.[3].examples?.length, 1, stage.id);
  }

  assert.ok(stages[2].pages?.[2].paragraphs.some((paragraph) => paragraph.includes("$2,750")));
  assert.ok(stages[2].pages?.[3].paragraphs.some((paragraph) => paragraph.includes("$390")));
});

test("Household Budget Design case studies teach evidence-based analysis", () => {
  const course = courses.find((item) => item.id === "financial-literacy-household-budget-design");
  assert.ok(course);

  const lesson = buildLessonBlueprint(course);
  const stages = lesson.stages.slice(50, 55);
  assert.deepEqual(stages.map((stage) => stage.id), [
    "household-budget-design-chapter-11-lesson-1",
    "household-budget-design-chapter-11-lesson-2",
    "household-budget-design-chapter-11-lesson-3",
    "household-budget-design-chapter-11-lesson-4",
    "household-budget-design-chapter-11-lesson-5",
  ]);
  assert.deepEqual(stages.map((stage) => stage.title), [
    "11.1 Case studies and analysis: Concepts and definitions",
    "11.2 Case studies and analysis: Principles and theory",
    "11.3 Case studies and analysis: Worked application",
    "11.4 Case studies and analysis: Practical exercise",
    "11.5 Case studies and analysis: Knowledge check and reflection",
  ]);

  for (const stage of stages) {
    assert.equal(stage.contentOrigin, "authored");
    assert.equal(stage.pages?.length, 5);
    assert.equal(stage.questions.length, 10);
    assert.ok(stage.questions.every((question) =>
      question.explanation.trim().length > 0 &&
      evaluateLessonAnswer(question, question.answer),
    ), stage.id);
    assert.ok(stage.pages?.every((page) =>
      page.editorialStatus === "research_completed" &&
      page.paragraphs.length >= 3 &&
      page.references?.some((reference) => reference.url.startsWith("https://")),
    ), stage.id);
    assert.equal(stage.pages?.[3].examples?.length, 1, stage.id);
  }

  assert.ok(stages[2].pages?.[2].paragraphs.some((paragraph) => paragraph.includes("$1,900")));
  assert.ok(stages[2].pages?.[2].paragraphs.some((paragraph) => paragraph.includes("$300")));
  assert.equal(lesson.stages[55].contentOrigin, "authored");
});

test("Household Budget Design capstone foundations use topic-specific, source-backed pages", () => {
  const course = courses.find((item) => item.id === "financial-literacy-household-budget-design");
  assert.ok(course);

  const stage = buildLessonBlueprint(course).stages.find((item) =>
    item.id === "household-budget-design-chapter-12-lesson-1",
  );
  assert.ok(stage);
  assert.equal(stage.contentOrigin, "authored");
  assert.equal(stage.questions.length, 10);
  assert.ok(stage.questions.every((question) =>
    question.explanation.trim() && evaluateLessonAnswer(question, question.answer),
  ));
  assert.ok(stage.pages?.every((page) =>
    page.editorialStatus === "research_completed" &&
    page.references?.some((reference) => reference.publisher === "Consumer Financial Protection Bureau") &&
    page.references?.some((reference) => reference.publisher === "Federal Deposit Insurance Corporation"),
  ));
  for (const [index, page] of stage.pages.entries()) {
    const wordCount = page.paragraphs.join(" ").trim().split(/\s+/).length;
    assert.ok(wordCount >= 400, `capstone page ${index + 1} has ${wordCount} words`);
  }
});

test("Household Budget Design capstone principles compare options with explicit assumptions", () => {
  const course = courses.find((item) => item.id === "financial-literacy-household-budget-design");
  assert.ok(course);

  const stage = buildLessonBlueprint(course).stages.find((item) =>
    item.id === "household-budget-design-chapter-12-lesson-2",
  );
  assert.ok(stage);
  assert.equal(stage.contentOrigin, "authored");
  assert.equal(stage.questions.length, 10);
  assert.ok(stage.questions.every((question) =>
    question.explanation.trim() && evaluateLessonAnswer(question, question.answer),
  ));
  assert.ok(stage.pages?.every((page) =>
    page.editorialStatus === "research_completed" &&
    page.references?.some((reference) => reference.publisher === "Consumer Financial Protection Bureau") &&
    page.references?.some((reference) => reference.publisher === "Federal Deposit Insurance Corporation"),
  ));
  assert.ok(stage.pages?.[2].examples?.[0].steps.some((step) => step.includes("$450")));
});

test("Household Budget Design capstone application reconciles a fictional monthly plan and cash-flow case", () => {
  const course = courses.find((item) => item.id === "financial-literacy-household-budget-design");
  assert.ok(course);

  const stage = buildLessonBlueprint(course).stages.find((item) =>
    item.id === "household-budget-design-chapter-12-lesson-3",
  );
  assert.ok(stage);
  assert.equal(stage.contentOrigin, "authored");
  assert.equal(stage.questions.length, 10);
  assert.ok(stage.questions.every((question) =>
    question.explanation.trim() && evaluateLessonAnswer(question, question.answer),
  ));
  assert.ok(stage.pages?.every((page) =>
    page.editorialStatus === "research_completed" &&
    page.references?.some((reference) => reference.publisher === "Consumer Financial Protection Bureau") &&
    page.references?.some((reference) => reference.publisher === "Federal Deposit Insurance Corporation"),
  ));
  for (const [index, page] of stage.pages.entries()) {
    const wordCount = page.paragraphs.join(" ").trim().split(/\s+/).length;
    assert.ok(wordCount >= 400, `capstone application page ${index + 1} has ${wordCount} words`);
  }
  assert.ok(stage.pages?.[1].formulas?.[0].workedCalculation?.includes("$390"));
  assert.ok(stage.pages?.[2].tables?.[0].rows.some((row) => row.includes("−$550")));
});

test("Household Budget Design capstone project and final knowledge check are substantive and source-backed", () => {
  const course = courses.find((item) => item.id === "financial-literacy-household-budget-design");
  assert.ok(course);

  for (const [lessonId, keyConcept] of [
    ["household-budget-design-chapter-12-lesson-4", "evidence register"],
    ["household-budget-design-chapter-12-lesson-5", "monthly"],
  ]) {
    const stage = buildLessonBlueprint(course).stages.find((item) => item.id === lessonId);
    assert.ok(stage, lessonId);
    assert.equal(stage.contentOrigin, "authored", lessonId);
    assert.equal(stage.questions.length, 10, lessonId);
    assert.ok(stage.questions.every((question) =>
      question.explanation.trim() && evaluateLessonAnswer(question, question.answer),
    ), lessonId);
    assert.ok(stage.pages?.every((page) =>
      page.editorialStatus === "research_completed" &&
      page.references?.some((reference) => reference.publisher === "Consumer Financial Protection Bureau") &&
      page.references?.some((reference) => reference.publisher === "Federal Deposit Insurance Corporation"),
    ), lessonId);
    for (const [index, page] of stage.pages.entries()) {
      const wordCount = page.paragraphs.join(" ").trim().split(/\s+/).length;
      assert.ok(wordCount >= 400, `${lessonId} page ${index + 1} has ${wordCount} words`);
    }
    assert.ok(stage.pages?.some((page) =>
      page.paragraphs.join(" ").toLowerCase().includes(keyConcept),
    ), lessonId);
  }
});

test("authored trading lesson is complete, cited, and localized without English fallback", () => {
  const course = courses.find((item) => item.id === "trading-risk-management");
  assert.ok(course);
  const editions = new Map(["ht", "en", "es", "fr", "pt-BR"].map((language) => [
    language,
    buildLessonBlueprint(course, language).stages[0],
  ]));
  const english = editions.get("en");
  assert.ok(english);
  assert.equal(english.id, "trading-risk-and-position-sizing-chapter-1-lesson-1");

  for (const [language, lesson] of editions) {
    assert.equal(lesson.pages?.length, 5, language);
    assert.equal(lesson.questions.length, 10, language);
    assert.ok(lesson.questions.every((question) => question.explanation.trim().length > 0), language);
    assert.ok(lesson.questions.every((question) => evaluateLessonAnswer(question, question.answer)), language);
    assert.ok(lesson.pages?.every((page) =>
      page.editorialStatus === "academic_review_pending" &&
      page.exercise?.trim() &&
      page.references?.some((reference) =>
        reference.url === "https://www.finra.org/investors/insights/frequent-intraday-trading" &&
        reference.publishedAt === "2026-06-04",
      ),
    ), language);
    if (language !== "en") {
      assert.notEqual(lesson.pages?.[0].title, english.pages?.[0].title, language);
    }
  }

  for (const language of ["ht", "es", "fr", "pt-BR"]) {
    const translated = editions.get(language);
    assert.ok(translated);
    assert.notEqual(translated.questions[0].prompt, english.questions[0].prompt, language);
    assert.ok(!translated.pages?.some((page) =>
      page.paragraphs.some((paragraph) =>
        paragraph === english.pages?.[0].paragraphs[0] ||
        paragraph === english.pages?.[0].paragraphs[1],
      ),
    ), language);
  }
});

test("researched margin-call lesson has substantive source-mapped editions in all five languages", () => {
  const course = courses.find((item) => item.id === "trading-risk-management");
  assert.ok(course);
  const localizedOpenings = {
    ht: ["Ekite kont lan, garanti ak limit antretyen", "Yon kont sou maj mete byen kliyan an ansanm"],
    en: ["Account equity, collateral, and the maintenance threshold", "A margin account combines customer assets"],
    es: ["Capital de la cuenta, garantía y umbral de mantenimiento", "Una cuenta de margen combina activos del cliente"],
    fr: ["Capitaux du compte, garantie et seuil de maintien", "Un compte sur marge associe les actifs du client"],
    "pt-BR": ["Patrimônio da conta, garantia e margem de manutenção", "Uma conta de margem combina ativos do cliente"],
  };
  const editions = new Map(Object.entries(localizedOpenings).map(([language]) => {
    const lesson = buildLessonBlueprint(course, language).stages.find((stage) =>
      stage.id === "trading-risk-and-position-sizing-chapter-1-lesson-2",
    );
    assert.ok(lesson, language);
    return [language, lesson];
  }));
  const english = editions.get("en");
  assert.ok(english);

  for (const [language, lesson] of editions) {
    const [title, opening] = localizedOpenings[language];
    assert.equal(lesson.pages?.length, 5, language);
    assert.equal(lesson.questions.length, 10, language);
    assert.equal(lesson.pages?.[0].title, title);
    assert.ok(lesson.pages?.[0].paragraphs[0].startsWith(opening), language);
    assert.ok(lesson.questions.every((question) =>
      question.explanation.trim() && evaluateLessonAnswer(question, question.answer),
    ), language);
    assert.ok(lesson.pages?.every((page) =>
      page.editorialStatus === "research_completed" &&
      page.references?.some((reference) =>
        reference.title === "Know What Triggers a Margin Call" &&
        reference.url === "https://www.finra.org/investors/insights/margin-calls" &&
        reference.publishedAt === "2026-06-04",
      ),
    ), language);
    if (language !== "en") {
      assert.notEqual(lesson.pages?.[0].title, english.pages?.[0].title, language);
      assert.notEqual(lesson.questions[0].prompt, english.questions[0].prompt, language);
    }
  }
});

test("Card Networks and Issuing Fundamentals authors the first four cited lessons in English", () => {
  const course = courses.find((item) => item.id === "payments-card-fundamentals");
  assert.ok(course);
  const lessonIds = course.lessonOutlines.slice(0, 4).map((outline) => outline.id);
  const lessons = lessonIds.map((lessonId) =>
    buildLessonBlueprint(course, "en").stages.find((stage) => stage.id === lessonId),
  );

  assert.ok(lessons.every(Boolean));
  for (const lesson of lessons) {
    assert.equal(lesson.pages?.length, 5, lesson.id);
    assert.equal(lesson.questions.length, 10, lesson.id);
    assert.ok(lesson.questions.every((question) =>
      question.explanation.trim() && evaluateLessonAnswer(question, question.answer),
    ), lesson.id);
    assert.ok(lesson.pages?.every((page) =>
      page.editorialStatus === "research_completed" &&
      page.exercise?.trim() &&
      page.references?.some((reference) => reference.url.startsWith("https://")),
    ), lesson.id);
  }
});

test("Virtual Card Operations first lesson has complete substantive editions in all five languages", () => {
  const course = courses.find((item) => item.id === "payments-virtual-cards");
  assert.ok(course);
  const lessonId = "virtual-card-operations-chapter-1-lesson-1";
  const editions = new Map(["ht", "en", "es", "fr", "pt-BR"].map((language) => [
    language,
    buildLessonBlueprint(course, language).stages.find((stage) => stage.id === lessonId),
  ]));
  const english = editions.get("en");
  assert.ok(english);
  assert.ok(english.pages?.[0].paragraphs.some((paragraph) =>
    paragraph.includes("credential") && paragraph.includes("payment rail"),
  ));

  for (const [language, lesson] of editions) {
    assert.ok(lesson, language);
    assert.equal(lesson.contentOrigin, "authored", language);
    assert.equal(lesson.pages?.length, 5, language);
    assert.equal(lesson.questions.length, 10, language);
    assert.ok(lesson.questions.every((question) =>
      question.explanation.trim() && evaluateLessonAnswer(question, question.answer),
    ), language);
    assert.ok(lesson.pages?.every((page) =>
      page.editorialStatus === "research_completed" &&
      page.exercise?.trim() &&
      page.references?.some((reference) => reference.url.startsWith("https://")),
    ), language);
    if (language !== "en") {
      assert.notEqual(lesson.pages?.[0].title, english.pages?.[0].title, language);
      assert.notEqual(lesson.pages?.[0].paragraphs[0], english.pages?.[0].paragraphs[0], language);
      assert.notEqual(lesson.questions[0].prompt, english.questions[0].prompt, language);
    }
  }
});

test("Household Budget Design first lesson has a cited, substantive edition in all five languages", () => {
  const course = courses.find((item) => item.id === "financial-literacy-household-budget-design");
  assert.ok(course);
  const lessonId = "household-budget-design-chapter-1-lesson-1";
  const editions = new Map(["ht", "en", "es", "fr", "pt-BR"].map((language) => [
    language,
    buildLessonBlueprint(course, language).stages.find((stage) => stage.id === lessonId),
  ]));
  const english = editions.get("en");
  assert.ok(english);

  for (const [language, lesson] of editions) {
    assert.ok(lesson, language);
    assert.equal(lesson.contentOrigin, "authored", language);
    assert.equal(lesson.pages?.length, 5, language);
    assert.equal(lesson.questions.length, 10, language);
    assert.ok(lesson.questions.every((question) =>
      question.explanation.trim() && evaluateLessonAnswer(question, question.answer),
    ), language);
    assert.ok(lesson.pages?.every((page) =>
      page.editorialStatus === "research_completed" &&
      page.exercise?.trim() &&
      page.references?.some((reference) => reference.url.startsWith("https://")),
    ), language);
    if (language !== "en") {
      assert.notEqual(lesson.pages?.[0].title, english.pages?.[0].title, language);
      assert.notEqual(lesson.pages?.[0].paragraphs[0], english.pages?.[0].paragraphs[0], language);
      assert.notEqual(lesson.questions[0].prompt, english.questions[0].prompt, language);
    }
  }
});

test("Household Budget Design principles lesson has a researched English source edition", () => {
  const course = courses.find((item) => item.id === "financial-literacy-household-budget-design");
  assert.ok(course);
  const lessonId = "household-budget-design-chapter-1-lesson-2";
  const english = buildLessonBlueprint(course, "en").stages.find((stage) => stage.id === lessonId);
  assert.ok(english);
  assert.equal(english.contentOrigin, "authored");
  assert.equal(english.pages?.length, 5);
  assert.equal(english.questions.length, 10);
  assert.ok(english.questions.every((question) =>
    question.explanation.trim() && evaluateLessonAnswer(question, question.answer),
  ));
  assert.ok(english.pages?.every((page) =>
    page.editorialStatus === "research_completed" &&
    page.exercise?.trim() &&
    page.references?.some((reference) =>
      reference.title === "Your Money, Your Goals toolkit" &&
      reference.url === "https://www.consumerfinance.gov/consumer-tools/educator-tools/your-money-your-goals/toolkit/",
    ),
  ));
  for (const [index, page] of english.pages.entries()) {
    const wordCount = page.paragraphs.join(" ").trim().split(/\s+/).length;
    assert.ok(wordCount >= 400, `page ${index + 1} has ${wordCount} words`);
  }

});

test("Household Budget Design principles lesson has substantive editions in all five languages", () => {
  const course = courses.find((item) => item.id === "financial-literacy-household-budget-design");
  assert.ok(course);
  const lessonId = "household-budget-design-chapter-1-lesson-2";
  const english = buildLessonBlueprint(course, "en").stages.find((stage) => stage.id === lessonId);
  assert.ok(english);

  const expectedTitles = {
    ht: "Bidjè se yon modèl desizyon ki gen limit",
    en: "A budget is a constrained decision model",
    es: "Un presupuesto es un modelo de decisión con restricciones",
    fr: "Un budget est un modèle de décision sous contraintes",
    "pt-BR": "Orçamento é um modelo de decisão com restrições",
  };
  for (const [language, title] of Object.entries(expectedTitles)) {
    const edition = buildLessonBlueprint(course, language).stages.find((stage) => stage.id === lessonId);
    assert.ok(edition, language);
    assert.equal(edition.contentOrigin, "authored", language);
    assert.equal(edition.pages?.length, 5, language);
    assert.equal(edition.questions.length, 10, language);
    assert.ok(edition.pages?.every((page) =>
      page.editorialStatus === "research_completed" &&
      page.exercise?.trim() &&
      page.references?.some((reference) =>
        reference.publisher === "Consumer Financial Protection Bureau",
      ),
    ), language);
    assert.ok(edition.questions.every((question) =>
      question.explanation.trim() && evaluateLessonAnswer(question, question.answer),
    ), language);
    assert.equal(edition.pages?.[0].title, title, language);
    assert.ok(edition.pages?.[3].examples?.length, `${language} dated cash-flow example`);
    for (const [index, page] of edition.pages.entries()) {
      const wordCount = page.paragraphs.join(" ").trim().split(/\s+/).length;
      assert.ok(wordCount >= 400, `${language} page ${index + 1} has ${wordCount} words`);
      if (language !== "en") {
        assert.ok(page.paragraphs.every((paragraph) =>
          !english.pages?.some((englishPage) => englishPage.paragraphs.includes(paragraph)),
        ), `${language} page ${index + 1} contains English fallback text`);
      }
    }
  }
});

test("Household Budget Design worked application is researched in English, Haitian Creole, and Spanish", () => {
  const course = courses.find((item) => item.id === "financial-literacy-household-budget-design");
  assert.ok(course);
  const lessonId = "household-budget-design-chapter-1-lesson-3";
  const english = buildLessonBlueprint(course, "en").stages.find((stage) => stage.id === lessonId);
  assert.ok(english);
  assert.equal(english.contentOrigin, "authored");
  assert.equal(english.pages?.length, 5);
  assert.equal(english.questions.length, 10);
  assert.ok(english.questions.every((question) =>
    question.explanation.trim() && evaluateLessonAnswer(question, question.answer),
  ));
  assert.ok(english.pages?.every((page) =>
    page.editorialStatus === "research_completed" &&
    page.exercise?.trim() &&
    page.references?.some((reference) =>
      reference.title === "Your Money, Your Goals toolkit" &&
      reference.url === "https://www.consumerfinance.gov/consumer-tools/educator-tools/your-money-your-goals/toolkit/",
    ),
  ));
  for (const [index, page] of english.pages.entries()) {
    const wordCount = page.paragraphs.join(" ").trim().split(/\s+/).length;
    assert.ok(wordCount >= 400, `page ${index + 1} has ${wordCount} words`);
  }

  const creole = buildLessonBlueprint(course, "ht").stages.find((stage) => stage.id === lessonId);
  assert.ok(creole);
  assert.equal(creole.contentOrigin, "authored");
  assert.equal(creole.pages?.length, 5);
  assert.equal(creole.questions.length, 10);
  assert.ok(creole.questions.every((question) =>
    question.explanation.trim() && evaluateLessonAnswer(question, question.answer),
  ));
  assert.ok(creole.pages?.every((page) =>
    page.editorialStatus === "research_completed" &&
    page.exercise?.trim() &&
    page.references?.some((reference) => reference.publisher === "Consumer Financial Protection Bureau"),
  ));
  assert.ok(creole.pages?.[3].examples?.length);
  for (const [index, page] of creole.pages.entries()) {
    const wordCount = page.paragraphs.join(" ").trim().split(/\s+/).length;
    assert.ok(wordCount >= 400, `ht page ${index + 1} has ${wordCount} words`);
    assert.ok(page.paragraphs.every((paragraph) =>
      !english.pages?.some((englishPage) => englishPage.paragraphs.includes(paragraph)),
    ), `ht page ${index + 1} contains English fallback text`);
  }

  const spanish = buildLessonBlueprint(course, "es").stages.find((stage) => stage.id === lessonId);
  assert.ok(spanish);
  assert.equal(spanish.contentOrigin, "authored");
  assert.equal(spanish.pages?.length, 5);
  assert.equal(spanish.questions.length, 10);
  assert.ok(spanish.questions.every((question) =>
    question.explanation.trim() && evaluateLessonAnswer(question, question.answer),
  ));
  assert.ok(spanish.pages?.every((page) =>
    page.editorialStatus === "research_completed" &&
    page.exercise?.trim() &&
    page.references?.some((reference) => reference.publisher === "Consumer Financial Protection Bureau"),
  ));
  assert.ok(spanish.pages?.[3].examples?.length);
  for (const [index, page] of spanish.pages.entries()) {
    const wordCount = page.paragraphs.join(" ").trim().split(/\s+/).length;
    assert.ok(wordCount >= 400, `es page ${index + 1} has ${wordCount} words`);
    assert.ok(page.paragraphs.every((paragraph) =>
      !english.pages?.some((englishPage) => englishPage.paragraphs.includes(paragraph)),
    ), `es page ${index + 1} contains English fallback text`);
    assert.ok(page.paragraphs.every((paragraph) =>
      !creole.pages?.some((creolePage) => creolePage.paragraphs.includes(paragraph)),
    ), `es page ${index + 1} contains Haitian Creole text`);
  }

  for (const language of ["fr", "pt-BR"]) {
    const untranslated = buildLessonBlueprint(course, language).stages.find((stage) => stage.id === lessonId);
    assert.ok(untranslated, language);
    assert.equal(untranslated.contentOrigin, "generated", language);
    assert.ok(untranslated.questions.length > 0, language);
    assert.ok(untranslated.pages?.every((page) =>
      page.paragraphs.length > 0,
    ), language);
  }
});

test("Household Budget Design practical exercise is researched in English", () => {
  const course = courses.find((item) => item.id === "financial-literacy-household-budget-design");
  assert.ok(course);
  const lessonId = "household-budget-design-chapter-1-lesson-4";
  const english = buildLessonBlueprint(course, "en").stages.find((stage) => stage.id === lessonId);
  assert.ok(english);
  assert.equal(english.contentOrigin, "authored");
  assert.equal(english.pages?.length, 5);
  assert.equal(english.questions.length, 10);
  assert.ok(english.questions.every((question) =>
    question.explanation.trim() && evaluateLessonAnswer(question, question.answer),
  ));
  assert.ok(english.pages?.every((page) =>
    page.editorialStatus === "research_completed" &&
    page.exercise?.trim() &&
    page.references?.some((reference) =>
      reference.title === "Your Money, Your Goals toolkit" &&
      reference.url === "https://www.consumerfinance.gov/consumer-tools/educator-tools/your-money-your-goals/toolkit/",
    ),
  ));
  for (const [index, page] of english.pages.entries()) {
    const wordCount = page.paragraphs.join(" ").trim().split(/\s+/).length;
    assert.ok(wordCount >= 400, `page ${index + 1} has ${wordCount} words`);
  }

  for (const language of ["es", "fr", "pt-BR"]) {
    const untranslated = buildLessonBlueprint(course, language).stages.find((stage) => stage.id === lessonId);
    assert.ok(untranslated, language);
    assert.equal(untranslated.contentOrigin, "generated", language);
    assert.ok(untranslated.questions.length > 0, language);
    assert.ok(untranslated.pages?.every((page) =>
      page.paragraphs.length > 0,
    ), language);
  }
});

test("Household Budget Design knowledge check is researched in English", () => {
  const course = courses.find((item) => item.id === "financial-literacy-household-budget-design");
  assert.ok(course);
  const lessonId = "household-budget-design-chapter-1-lesson-5";
  const english = buildLessonBlueprint(course, "en").stages.find((stage) => stage.id === lessonId);
  assert.ok(english);
  assert.equal(english.contentOrigin, "authored");
  assert.equal(english.pages?.length, 5);
  assert.equal(english.questions.length, 10);
  assert.ok(english.questions.every((question) =>
    question.explanation.trim() && evaluateLessonAnswer(question, question.answer),
  ));
  assert.ok(english.pages?.every((page) =>
    page.editorialStatus === "research_completed" &&
    page.exercise?.trim() &&
    page.references?.some((reference) =>
      reference.title === "Your Money, Your Goals toolkit" &&
      reference.url === "https://www.consumerfinance.gov/consumer-tools/educator-tools/your-money-your-goals/toolkit/",
    ),
  ));
  for (const [index, page] of english.pages.entries()) {
    const wordCount = page.paragraphs.join(" ").trim().split(/\s+/).length;
    assert.ok(wordCount >= 400, `page ${index + 1} has ${wordCount} words`);
  }

  for (const language of ["es", "fr", "pt-BR"]) {
    const untranslated = buildLessonBlueprint(course, language).stages.find((stage) => stage.id === lessonId);
    assert.ok(untranslated, language);
    assert.equal(untranslated.contentOrigin, "generated", language);
    assert.ok(untranslated.questions.length > 0, language);
    assert.ok(untranslated.pages?.every((page) =>
      page.paragraphs.length > 0,
    ), language);
  }
});

test("Household Budget Design practical exercise and knowledge check have authored Haitian Creole editions", () => {
  const course = courses.find((item) => item.id === "financial-literacy-household-budget-design");
  assert.ok(course);

  for (const lessonId of [
    "household-budget-design-chapter-1-lesson-4",
    "household-budget-design-chapter-1-lesson-5",
  ]) {
    const english = buildLessonBlueprint(course, "en").stages.find((stage) => stage.id === lessonId);
    const creole = buildLessonBlueprint(course, "ht").stages.find((stage) => stage.id === lessonId);
    assert.ok(english, lessonId);
    assert.ok(creole, lessonId);
    assert.equal(creole.contentOrigin, "authored", lessonId);
    assert.equal(creole.pages?.length, 5, lessonId);
    assert.equal(creole.questions.length, 10, lessonId);
    assert.ok(creole.questions.every((question) =>
      question.explanation.trim() && evaluateLessonAnswer(question, question.answer),
    ), lessonId);
    assert.ok(creole.pages?.every((page) =>
      page.editorialStatus === "research_completed" &&
      page.exercise?.trim() &&
      page.references?.some((reference) => reference.publisher === "Consumer Financial Protection Bureau"),
    ), lessonId);
    for (const [index, page] of creole.pages.entries()) {
      const wordCount = page.paragraphs.join(" ").trim().split(/\s+/).length;
      assert.ok(wordCount >= 400, `${lessonId} Creole page ${index + 1} has ${wordCount} words`);
      assert.ok(page.paragraphs.every((paragraph) =>
        !english.pages?.some((englishPage) => englishPage.paragraphs.includes(paragraph)),
      ), `${lessonId} Creole page ${index + 1} contains English fallback text`);
    }
  }
});

test("Household Budget Design income and cash-flow lesson is researched and authored in English only", () => {
  const course = courses.find((item) => item.id === "financial-literacy-household-budget-design");
  assert.ok(course);
  const lessonId = "household-budget-design-chapter-2-lesson-1";
  const english = buildLessonBlueprint(course, "en").stages.find((stage) => stage.id === lessonId);
  assert.ok(english);
  assert.equal(english.contentOrigin, "authored");
  assert.equal(english.pages?.length, 5);
  assert.equal(english.questions.length, 10);
  assert.ok(english.questions.every((question) =>
    question.explanation.trim() && evaluateLessonAnswer(question, question.answer),
  ));
  assert.ok(english.pages?.every((page) =>
    page.editorialStatus === "research_completed" &&
    page.exercise?.trim() &&
    page.references?.some((reference) =>
      reference.title === "Income and benefits tracker" &&
      reference.url === "https://files.consumerfinance.gov/f/documents/cfpb_your-money-your-goals_income_benefits_tool_2018-11_ADA.pdf",
    ),
  ));
  for (const [index, page] of english.pages.entries()) {
    const wordCount = page.paragraphs.join(" ").trim().split(/\s+/).length;
    assert.ok(wordCount >= 400, `page ${index + 1} has ${wordCount} words`);
  }

  for (const language of ["es", "fr", "pt-BR"]) {
    const untranslated = buildLessonBlueprint(course, language).stages.find((stage) => stage.id === lessonId);
    assert.ok(untranslated, language);
    assert.equal(untranslated.contentOrigin, "generated", language);
    assert.ok(untranslated.questions.length > 0, language);
    assert.ok(untranslated.pages?.every((page) =>
      page.paragraphs.length > 0,
    ), language);
  }
});

test("Household Budget Design cash-flow calendar lesson is researched and authored in English only", () => {
  const course = courses.find((item) => item.id === "financial-literacy-household-budget-design");
  assert.ok(course);
  const lessonId = "household-budget-design-chapter-2-lesson-2";
  const english = buildLessonBlueprint(course, "en").stages.find((stage) => stage.id === lessonId);
  assert.ok(english);
  assert.equal(english.contentOrigin, "authored");
  assert.equal(english.pages?.length, 5);
  assert.equal(english.questions.length, 10);
  assert.ok(english.questions.every((question) =>
    question.explanation.trim() && evaluateLessonAnswer(question, question.answer),
  ));
  assert.ok(english.pages?.every((page) =>
    page.editorialStatus === "research_completed" &&
    page.exercise?.trim() &&
    page.references?.some((reference) =>
      reference.title === "Bill calendar" &&
      reference.url === "https://files.consumerfinance.gov/f/documents/cfpb_your-money-your-goals_bill_calendar_tool_2018-11_ADA.pdf",
    ),
  ));
  for (const [index, page] of english.pages.entries()) {
    const wordCount = page.paragraphs.join(" ").trim().split(/\s+/).length;
    assert.ok(wordCount >= 400, `page ${index + 1} has ${wordCount} words`);
  }

  for (const language of ["es", "fr", "pt-BR"]) {
    const untranslated = buildLessonBlueprint(course, language).stages.find((stage) => stage.id === lessonId);
    assert.ok(untranslated, language);
    assert.equal(untranslated.contentOrigin, "generated", language);
    assert.ok(untranslated.questions.length > 0, language);
    assert.ok(untranslated.pages?.every((page) =>
      page.paragraphs.length > 0,
    ), language);
  }
});

test("Household Budget Design cash-flow worked application is researched and authored in English only", () => {
  const course = courses.find((item) => item.id === "financial-literacy-household-budget-design");
  assert.ok(course);
  const lessonId = "household-budget-design-chapter-2-lesson-3";
  const english = buildLessonBlueprint(course, "en").stages.find((stage) => stage.id === lessonId);
  assert.ok(english);
  assert.equal(english.contentOrigin, "authored");
  assert.equal(english.pages?.length, 5);
  assert.equal(english.questions.length, 10);
  assert.ok(english.questions.every((question) =>
    question.explanation.trim() && evaluateLessonAnswer(question, question.answer),
  ));
  assert.ok(english.pages?.every((page) =>
    page.editorialStatus === "research_completed" &&
    page.exercise?.trim() &&
    page.references?.some((reference) =>
      reference.title === "Creating a cash flow budget" &&
      reference.url === "https://files.consumerfinance.gov/f/documents/cfpb_your-money-your-goals_cash_flow_budget_tool_2018-11_ADA.pdf",
    ),
  ));
  for (const [index, page] of english.pages.entries()) {
    const wordCount = page.paragraphs.join(" ").trim().split(/\s+/).length;
    assert.ok(wordCount >= 400, `page ${index + 1} has ${wordCount} words`);
  }

  for (const language of ["es", "fr", "pt-BR"]) {
    const untranslated = buildLessonBlueprint(course, language).stages.find((stage) => stage.id === lessonId);
    assert.ok(untranslated, language);
    assert.equal(untranslated.contentOrigin, "generated", language);
    assert.ok(untranslated.questions.length > 0, language);
    assert.ok(untranslated.pages?.every((page) =>
      page.paragraphs.length > 0,
    ), language);
  }
});

test("Household Budget Design cash-flow practical exercise is researched and authored in English only", () => {
  const course = courses.find((item) => item.id === "financial-literacy-household-budget-design");
  assert.ok(course);
  const lessonId = "household-budget-design-chapter-2-lesson-4";
  const english = buildLessonBlueprint(course, "en").stages.find((stage) => stage.id === lessonId);
  assert.ok(english);
  assert.equal(english.contentOrigin, "authored");
  assert.equal(english.pages?.length, 5);
  assert.equal(english.questions.length, 10);
  assert.ok(english.questions.every((question) =>
    question.explanation.trim() && evaluateLessonAnswer(question, question.answer),
  ));
  assert.ok(english.pages?.every((page) =>
    page.editorialStatus === "research_completed" &&
    page.exercise?.trim() &&
    page.references?.some((reference) =>
      reference.title === "Creating a cash flow budget" &&
      reference.url === "https://files.consumerfinance.gov/f/documents/cfpb_your-money-your-goals_cash_flow_budget_tool_2018-11_ADA.pdf",
    ),
  ));
  for (const [index, page] of english.pages.entries()) {
    const wordCount = page.paragraphs.join(" ").trim().split(/\s+/).length;
    assert.ok(wordCount >= 400, `page ${index + 1} has ${wordCount} words`);
  }

  for (const language of ["es", "fr", "pt-BR"]) {
    const untranslated = buildLessonBlueprint(course, language).stages.find((stage) => stage.id === lessonId);
    assert.ok(untranslated, language);
    assert.equal(untranslated.contentOrigin, "generated", language);
    assert.ok(untranslated.questions.length > 0, language);
    assert.ok(untranslated.pages?.every((page) =>
      page.paragraphs.length > 0,
    ), language);
  }
});

test("Household Budget Design cash-flow knowledge check is researched and authored in English only", () => {
  const course = courses.find((item) => item.id === "financial-literacy-household-budget-design");
  assert.ok(course);
  const lessonId = "household-budget-design-chapter-2-lesson-5";
  const english = buildLessonBlueprint(course, "en").stages.find((stage) => stage.id === lessonId);
  assert.ok(english);
  assert.equal(english.contentOrigin, "authored");
  assert.equal(english.pages?.length, 5);
  assert.equal(english.questions.length, 10);
  assert.ok(english.questions.every((question) =>
    question.explanation.trim() && evaluateLessonAnswer(question, question.answer),
  ));
  assert.ok(english.pages?.every((page) =>
    page.editorialStatus === "research_completed" &&
    page.exercise?.trim() &&
    page.references?.some((reference) =>
      reference.title === "Creating a cash flow budget" &&
      reference.url === "https://files.consumerfinance.gov/f/documents/cfpb_your-money-your-goals_cash_flow_budget_tool_2018-11_ADA.pdf",
    ),
  ));
  for (const [index, page] of english.pages.entries()) {
    const wordCount = page.paragraphs.join(" ").trim().split(/\s+/).length;
    assert.ok(wordCount >= 400, `page ${index + 1} has ${wordCount} words`);
  }

  for (const language of ["es", "fr", "pt-BR"]) {
    const untranslated = buildLessonBlueprint(course, language).stages.find((stage) => stage.id === lessonId);
    assert.ok(untranslated, language);
    assert.equal(untranslated.contentOrigin, "generated", language);
    assert.ok(untranslated.questions.length > 0, language);
    assert.ok(untranslated.pages?.every((page) =>
      page.paragraphs.length > 0,
    ), language);
  }
});

test("Household Budget Design expense-classification lesson is researched and authored in English only", () => {
  const course = courses.find((item) => item.id === "financial-literacy-household-budget-design");
  assert.ok(course);
  const lessonId = "household-budget-design-chapter-3-lesson-1";
  const english = buildLessonBlueprint(course, "en").stages.find((stage) => stage.id === lessonId);
  assert.ok(english);
  assert.equal(english.contentOrigin, "authored");
  assert.equal(english.pages?.length, 5);
  assert.equal(english.questions.length, 10);
  assert.ok(english.questions.every((question) =>
    question.explanation.trim() && evaluateLessonAnswer(question, question.answer),
  ));
  assert.ok(english.pages?.every((page) =>
    page.editorialStatus === "research_completed" &&
    page.exercise?.trim() &&
    page.references?.some((reference) =>
      reference.title === "Spending tracker" &&
      reference.url === "https://files.consumerfinance.gov/f/documents/cfpb_your-money-your-goals_spending_tracker_2018-11_ADA.pdf",
    ),
  ));
  for (const [index, page] of english.pages.entries()) {
    const wordCount = page.paragraphs.join(" ").trim().split(/\s+/).length;
    assert.ok(wordCount >= 400, `page ${index + 1} has ${wordCount} words`);
  }

  for (const language of ["es", "fr", "pt-BR"]) {
    const untranslated = buildLessonBlueprint(course, language).stages.find((stage) => stage.id === lessonId);
    assert.ok(untranslated, language);
    assert.equal(untranslated.contentOrigin, "generated", language);
    assert.ok(untranslated.questions.length > 0, language);
    assert.ok(untranslated.pages?.every((page) =>
      page.paragraphs.length > 0,
    ), language);
  }
});

test("Household Budget Design expense-classification principles has complete editions in all five languages", () => {
  const course = courses.find((item) => item.id === "financial-literacy-household-budget-design");
  assert.ok(course);
  const lessonId = "household-budget-design-chapter-3-lesson-2";
  const english = buildLessonBlueprint(course, "en").stages.find((stage) => stage.id === lessonId);
  assert.ok(english);
  for (const language of ["ht", "en", "es", "fr", "pt-BR"]) {
    const edition = buildLessonBlueprint(course, language).stages.find((stage) => stage.id === lessonId);
    assert.ok(edition, language);
    assert.equal(edition.contentOrigin, "authored", language);
    assert.equal(edition.pages?.length, 5, language);
    assert.equal(edition.questions.length, 10, language);
    assert.ok(edition.questions.every((question) =>
      question.explanation.trim() && evaluateLessonAnswer(question, question.answer),
    ), language);
    assert.ok(edition.pages?.every((page) =>
      page.editorialStatus === "research_completed" &&
      page.exercise?.trim() &&
      page.references?.some((reference) =>
        reference.title === "Spending tracker" &&
        reference.url === "https://files.consumerfinance.gov/f/documents/cfpb_your-money-your-goals_spending_tracker_2018-11_ADA.pdf",
      ),
    ), language);
    for (const [index, page] of edition.pages.entries()) {
      const wordCount = page.paragraphs.join(" ").trim().split(/\s+/).length;
      assert.ok(wordCount >= 400, `${language} page ${index + 1} has ${wordCount} words`);
      if (language !== "en") {
        assert.ok(page.paragraphs.every((paragraph) =>
          !english.pages?.some((englishPage) => englishPage.paragraphs.includes(paragraph)),
        ), `${language} page ${index + 1} contains English fallback text`);
      }
    }
    assert.ok(edition.pages?.[3].examples?.length, `${language} worked example is present`);
    if (language !== "en") {
      assert.notEqual(edition.pages?.[0].title, english.pages?.[0].title, language);
    }
  }
});

test("Household Budget Design expense-classification application is substantive and authored in English only", () => {
  const course = courses.find((item) => item.id === "financial-literacy-household-budget-design");
  assert.ok(course);
  const lessonId = "household-budget-design-chapter-3-lesson-3";
  const english = buildLessonBlueprint(course, "en").stages.find((stage) => stage.id === lessonId);
  assert.ok(english);
  assert.equal(english.contentOrigin, "authored");
  assert.equal(english.pages?.length, 5);
  assert.equal(english.questions.length, 10);
  assert.ok(english.questions.every((question) =>
    question.explanation.trim() && evaluateLessonAnswer(question, question.answer),
  ));
  assert.ok(english.pages?.every((page) =>
    page.editorialStatus === "research_completed" &&
    page.exercise?.trim() &&
    page.references?.some((reference) => reference.publisher === "Consumer Financial Protection Bureau"),
  ));
  for (const [index, page] of english.pages.entries()) {
    const wordCount = page.paragraphs.join(" ").trim().split(/\s+/).length;
    assert.ok(wordCount >= 400, `page ${index + 1} has ${wordCount} words`);
  }
  assert.ok(english.pages?.[3].examples?.length, "worked example is present on page four");
  assert.ok(english.pages?.[0].tables?.length, "fictional source log is present");
  assert.ok(english.pages?.[2].tables?.length, "reconciled totals are present");

  for (const language of ["es", "fr", "pt-BR"]) {
    const untranslated = buildLessonBlueprint(course, language).stages.find((stage) => stage.id === lessonId);
    assert.ok(untranslated, language);
    assert.equal(untranslated.contentOrigin, "generated", language);
    assert.ok(untranslated.questions.length > 0, language);
    assert.ok(untranslated.pages?.every((page) =>
      page.paragraphs.length > 0,
    ), language);
  }
});

test("Household Budget Design expense-classification exercise is substantive and authored in English only", () => {
  const course = courses.find((item) => item.id === "financial-literacy-household-budget-design");
  assert.ok(course);
  const lessonId = "household-budget-design-chapter-3-lesson-4";
  const english = buildLessonBlueprint(course, "en").stages.find((stage) => stage.id === lessonId);
  assert.ok(english);
  assert.equal(english.contentOrigin, "authored");
  assert.equal(english.pages?.length, 5);
  assert.equal(english.questions.length, 10);
  assert.ok(english.questions.every((question) =>
    question.explanation.trim() && evaluateLessonAnswer(question, question.answer),
  ));
  assert.ok(english.pages?.every((page) =>
    page.editorialStatus === "research_completed" &&
    page.exercise?.trim() &&
    page.references?.some((reference) => reference.publisher === "Consumer Financial Protection Bureau"),
  ));
  for (const [index, page] of english.pages.entries()) {
    const wordCount = page.paragraphs.join(" ").trim().split(/\s+/).length;
    assert.ok(wordCount >= 400, `page ${index + 1} has ${wordCount} words`);
  }
  assert.ok(english.pages?.[0].tables?.length, "case source records are present");
  assert.ok(english.pages?.[2].tables?.length, "gross and net reconciliation is present");
  assert.ok(english.pages?.[3].examples?.length, "cash evidence worked example is on page four");
  assert.equal(english.questions[2].answer, 338);
  assert.equal(english.questions[3].answer, 326);
  assert.equal(english.questions[6].answer, 461);

  for (const language of ["es", "fr", "pt-BR"]) {
    const untranslated = buildLessonBlueprint(course, language).stages.find((stage) => stage.id === lessonId);
    assert.ok(untranslated, language);
    assert.equal(untranslated.contentOrigin, "generated", language);
    assert.ok(untranslated.questions.length > 0, language);
    assert.ok(untranslated.pages?.every((page) =>
      page.paragraphs.length > 0,
    ), language);
  }
});

test("Household Budget Design expense-classification knowledge check is substantive and authored in English only", () => {
  const course = courses.find((item) => item.id === "financial-literacy-household-budget-design");
  assert.ok(course);
  const lessonId = "household-budget-design-chapter-3-lesson-5";
  const english = buildLessonBlueprint(course, "en").stages.find((stage) => stage.id === lessonId);
  assert.ok(english);
  assert.equal(english.contentOrigin, "authored");
  assert.equal(english.pages?.length, 5);
  assert.equal(english.questions.length, 10);
  assert.ok(english.questions.every((question) =>
    question.explanation.trim() && evaluateLessonAnswer(question, question.answer),
  ));
  assert.ok(english.pages?.every((page) =>
    page.editorialStatus === "research_completed" &&
    page.exercise?.trim() &&
    page.references?.some((reference) => reference.publisher === "Consumer Financial Protection Bureau"),
  ));
  for (const [index, page] of english.pages.entries()) {
    const wordCount = page.paragraphs.join(" ").trim().split(/\s+/).length;
    assert.ok(wordCount >= 400, `page ${index + 1} has ${wordCount} words`);
  }
  assert.ok(english.pages?.[0].tables?.length, "assessment source records are present");
  assert.ok(english.pages?.[2].tables?.length, "gross and net totals are present");
  assert.ok(english.pages?.[3].examples?.length, "cash evidence example is on page four");
  assert.equal(english.questions[2].answer, 272);
  assert.equal(english.questions[3].answer, 266);
  assert.equal(english.questions[7].answer, 331);

  for (const language of ["es", "fr", "pt-BR"]) {
    const untranslated = buildLessonBlueprint(course, language).stages.find((stage) => stage.id === lessonId);
    assert.ok(untranslated, language);
    assert.equal(untranslated.contentOrigin, "generated", language);
    assert.ok(untranslated.questions.length > 0, language);
    assert.ok(untranslated.pages?.every((page) =>
      page.paragraphs.length > 0,
    ), language);
  }
});

test("Household Budget Design priorities foundations lesson is substantive and authored in English only", () => {
  const course = courses.find((item) => item.id === "financial-literacy-household-budget-design");
  assert.ok(course);
  const lessonId = "household-budget-design-chapter-4-lesson-1";
  const english = buildLessonBlueprint(course, "en").stages.find((stage) => stage.id === lessonId);
  assert.ok(english);
  assert.equal(english.contentOrigin, "authored");
  assert.equal(english.pages?.length, 5);
  assert.equal(english.questions.length, 10);
  assert.ok(english.questions.every((question) =>
    question.explanation.trim() && evaluateLessonAnswer(question, question.answer),
  ));
  assert.ok(english.pages?.every((page) =>
    page.editorialStatus === "research_completed" &&
    page.exercise?.trim() &&
    page.references?.some((reference) => reference.publisher === "Consumer Financial Protection Bureau"),
  ));
  for (const [index, page] of english.pages.entries()) {
    const wordCount = page.paragraphs.join(" ").trim().split(/\s+/).length;
    assert.ok(wordCount >= 400, `page ${index + 1} has ${wordCount} words`);
  }
  assert.ok(english.pages?.[0].tables?.length, "allocation case is present");
  assert.ok(english.pages?.[3].examples?.length, "shortfall example is on page four");
  assert.equal(english.questions[3].answer, 2125);
  assert.equal(english.questions[4].answer, 275);

  for (const language of ["es", "fr", "pt-BR"]) {
    const untranslated = buildLessonBlueprint(course, language).stages.find((stage) => stage.id === lessonId);
    assert.ok(untranslated, language);
    assert.equal(untranslated.contentOrigin, "generated", language);
    assert.ok(untranslated.questions.length > 0, language);
    assert.ok(untranslated.pages?.every((page) =>
      page.paragraphs.length > 0,
    ), language);
  }
});

test("Household Budget Design priorities principles lesson is substantive and authored in English only", () => {
  const course = courses.find((item) => item.id === "financial-literacy-household-budget-design");
  assert.ok(course);
  const lessonId = "household-budget-design-chapter-4-lesson-2";
  const english = buildLessonBlueprint(course, "en").stages.find((stage) => stage.id === lessonId);
  assert.ok(english);
  assert.equal(english.contentOrigin, "authored");
  assert.equal(english.pages?.length, 5);
  assert.equal(english.questions.length, 10);
  assert.ok(english.questions.every((question) =>
    question.explanation.trim() && evaluateLessonAnswer(question, question.answer),
  ));
  assert.ok(english.pages?.every((page) =>
    page.editorialStatus === "research_completed" &&
    page.exercise?.trim() &&
    page.references?.some((reference) => reference.publisher === "Consumer Financial Protection Bureau"),
  ));
  for (const [index, page] of english.pages.entries()) {
    const wordCount = page.paragraphs.join(" ").trim().split(/\s+/).length;
    assert.ok(wordCount >= 400, `page ${index + 1} has ${wordCount} words`);
  }
  assert.ok(english.pages?.[0].tables?.length, "decision framework is present");
  assert.ok(english.pages?.[2].tables?.length, "allocation methods are compared");
  assert.ok(english.pages?.[3].examples?.length, "scenario example is on page four");
  assert.equal(english.questions[3].answer, 2125);
  assert.equal(english.questions[5].answer, 95);
  assert.equal(english.questions[6].answer, 175);
  assert.equal(english.questions[7].answer, 25);

  for (const language of ["es", "fr", "pt-BR"]) {
    const untranslated = buildLessonBlueprint(course, language).stages.find((stage) => stage.id === lessonId);
    assert.ok(untranslated, language);
    assert.equal(untranslated.contentOrigin, "generated", language);
    assert.ok(untranslated.questions.length > 0, language);
    assert.ok(untranslated.pages?.every((page) =>
      page.paragraphs.length > 0,
    ), language);
  }
});

test("Household Budget Design priorities worked application is substantive and authored in English only", () => {
  const course = courses.find((item) => item.id === "financial-literacy-household-budget-design");
  assert.ok(course);
  const lessonId = "household-budget-design-chapter-4-lesson-3";
  const english = buildLessonBlueprint(course, "en").stages.find((stage) => stage.id === lessonId);
  assert.ok(english);
  assert.equal(english.contentOrigin, "authored");
  assert.equal(english.pages?.length, 5);
  assert.equal(english.questions.length, 10);
  assert.ok(english.questions.every((question) =>
    question.explanation.trim() && evaluateLessonAnswer(question, question.answer),
  ));
  assert.ok(english.pages?.every((page) =>
    page.editorialStatus === "research_completed" &&
    page.exercise?.trim() &&
    page.references?.some((reference) => reference.publisher === "Consumer Financial Protection Bureau"),
  ));
  for (const [index, page] of english.pages.entries()) {
    const wordCount = page.paragraphs.join(" ").trim().split(/\s+/).length;
    assert.ok(wordCount >= 400, `page ${index + 1} has ${wordCount} words`);
  }
  assert.ok(english.pages?.[0].tables?.length, "Case E allocation is present");
  assert.ok(english.pages?.[1].tables?.length, "priority review worksheet is present");
  assert.ok(english.pages?.[3].examples?.length, "updated scenario is on page four");
  assert.equal(english.questions[1].answer, 2125);
  assert.equal(english.questions[2].answer, 275);
  assert.equal(english.questions[4].answer, 2225);
  assert.equal(english.questions[5].answer, 175);
  assert.equal(english.questions[6].answer, 75);
  assert.equal(english.questions[7].answer, 2150);

  for (const language of ["es", "fr", "pt-BR"]) {
    const untranslated = buildLessonBlueprint(course, language).stages.find((stage) => stage.id === lessonId);
    assert.ok(untranslated, language);
    assert.equal(untranslated.contentOrigin, "generated", language);
    assert.ok(untranslated.questions.length > 0, language);
    assert.ok(untranslated.pages?.every((page) =>
      page.paragraphs.length > 0,
    ), language);
  }
});

test("Household Budget Design priorities practical exercise is substantive and authored in English only", () => {
  const course = courses.find((item) => item.id === "financial-literacy-household-budget-design");
  assert.ok(course);
  const lessonId = "household-budget-design-chapter-4-lesson-4";
  const english = buildLessonBlueprint(course, "en").stages.find((stage) => stage.id === lessonId);
  assert.ok(english);
  assert.equal(english.contentOrigin, "authored");
  assert.equal(english.pages?.length, 5);
  assert.equal(english.questions.length, 10);
  assert.ok(english.questions.every((question) =>
    question.explanation.trim() && evaluateLessonAnswer(question, question.answer),
  ));
  assert.ok(english.pages?.every((page) =>
    page.editorialStatus === "research_completed" &&
    page.exercise?.trim() &&
    page.references?.some((reference) => reference.publisher === "Consumer Financial Protection Bureau"),
  ));
  for (const [index, page] of english.pages.entries()) {
    const wordCount = page.paragraphs.join(" ").trim().split(/\s+/).length;
    assert.ok(wordCount >= 400, `page ${index + 1} has ${wordCount} words`);
  }
  assert.ok(english.pages?.[0].tables?.length, "Case F resources and uses are present");
  assert.ok(english.pages?.[1].tables?.length, "baseline running-balance ledger is present");
  assert.ok(english.pages?.[2].examples?.length, "delayed-deposit scenario is worked through");
  assert.equal(english.questions[1].answer, 2330);
  assert.equal(english.questions[2].answer, 2700);
  assert.equal(english.questions[3].answer, 370);
  assert.equal(english.questions[4].answer, 180);
  assert.equal(english.questions[5].answer, 980);
  assert.equal(english.questions[6].answer, -90);

  for (const language of ["es", "fr", "pt-BR"]) {
    const untranslated = buildLessonBlueprint(course, language).stages.find((stage) => stage.id === lessonId);
    assert.ok(untranslated, language);
    assert.equal(untranslated.contentOrigin, "generated", language);
    assert.ok(untranslated.questions.length > 0, language);
    assert.ok(untranslated.pages?.every((page) =>
      page.paragraphs.length > 0,
    ), language);
  }
});

test("Household Budget Design priorities knowledge check is substantive and authored in English only", () => {
  const course = courses.find((item) => item.id === "financial-literacy-household-budget-design");
  assert.ok(course);
  const lessonId = "household-budget-design-chapter-4-lesson-5";
  const english = buildLessonBlueprint(course, "en").stages.find((stage) => stage.id === lessonId);
  assert.ok(english);
  assert.equal(english.contentOrigin, "authored");
  assert.equal(english.pages?.length, 5);
  assert.equal(english.questions.length, 10);
  assert.ok(english.questions.every((question) =>
    question.explanation.trim() && evaluateLessonAnswer(question, question.answer),
  ));
  assert.ok(english.pages?.every((page) =>
    page.editorialStatus === "research_completed" &&
    page.exercise?.trim() &&
    page.references?.some((reference) => reference.publisher === "Consumer Financial Protection Bureau"),
  ));
  for (const [index, page] of english.pages.entries()) {
    const wordCount = page.paragraphs.join(" ").trim().split(/\s+/).length;
    assert.ok(wordCount >= 400, `page ${index + 1} has ${wordCount} words`);
  }
  assert.ok(english.pages?.[0].tables?.length, "Case G inputs are present");
  assert.ok(english.pages?.[1].tables?.length, "reconciled baseline ledger is present");
  assert.ok(english.pages?.[3].examples?.length, "assessment review example is present");
  assert.equal(english.questions[1].answer, 2260);
  assert.equal(english.questions[2].answer, 2900);
  assert.equal(english.questions[3].answer, 640);
  assert.equal(english.questions[4].answer, 20);
  assert.equal(english.questions[5].answer, 1270);
  assert.equal(english.questions[6].answer, -400);

  for (const language of ["es", "fr", "pt-BR"]) {
    const untranslated = buildLessonBlueprint(course, language).stages.find((stage) => stage.id === lessonId);
    assert.ok(untranslated, language);
    assert.equal(untranslated.contentOrigin, "generated", language);
    assert.ok(untranslated.questions.length > 0, language);
    assert.ok(untranslated.pages?.every((page) =>
      page.paragraphs.length > 0,
    ), language);
  }
});

test("Household Budget Design savings foundations lesson defines goals and reserves without prescribing a target", () => {
  const course = courses.find((item) => item.id === "financial-literacy-household-budget-design");
  assert.ok(course);
  const lessonId = "household-budget-design-chapter-5-lesson-1";
  const english = buildLessonBlueprint(course, "en").stages.find((stage) => stage.id === lessonId);
  assert.ok(english);
  assert.equal(english.contentOrigin, "authored");
  assert.equal(english.pages?.length, 5);
  assert.equal(english.questions.length, 10);
  assert.ok(english.questions.every((question) =>
    question.explanation.trim() && evaluateLessonAnswer(question, question.answer),
  ));
  assert.ok(english.pages?.every((page) =>
    page.editorialStatus === "research_completed" &&
    page.exercise?.trim() &&
    page.references?.some((reference) => reference.publisher === "Consumer Financial Protection Bureau"),
  ));
  for (const [index, page] of english.pages.entries()) {
    const wordCount = page.paragraphs.join(" ").trim().split(/\s+/).length;
    assert.ok(wordCount >= 400, `page ${index + 1} has ${wordCount} words`);
  }
  assert.ok(english.pages?.[0].definitions?.length, "savings terms are defined");
  assert.ok(english.pages?.[0].tables?.length, "savings-related distinctions are summarized");
  assert.ok(english.pages?.[3].examples?.length, "Case H is worked through");
  assert.equal(english.questions[3].answer, 240);
  assert.equal(english.questions[4].answer, 240);
  assert.equal(english.questions[5].answer, 260);
  assert.equal(english.questions[6].answer, 260);
  assert.equal(english.questions[7].answer, 110);

  for (const language of ["es", "fr", "pt-BR"]) {
    const untranslated = buildLessonBlueprint(course, language).stages.find((stage) => stage.id === lessonId);
    assert.ok(untranslated, language);
    assert.equal(untranslated.contentOrigin, "generated", language);
    assert.ok(untranslated.questions.length > 0, language);
    assert.ok(untranslated.pages?.every((page) =>
      page.paragraphs.length > 0,
    ), language);
  }
});

test("Household Budget Design savings principles lesson applies purpose, evidence, and timing", () => {
  const course = courses.find((item) => item.id === "financial-literacy-household-budget-design");
  assert.ok(course);
  const lessonId = "household-budget-design-chapter-5-lesson-2";
  const english = buildLessonBlueprint(course, "en").stages.find((stage) => stage.id === lessonId);
  assert.ok(english);
  assert.equal(english.contentOrigin, "authored");
  assert.equal(english.pages?.length, 5);
  assert.equal(english.questions.length, 10);
  assert.ok(english.questions.every((question) =>
    question.explanation.trim() && evaluateLessonAnswer(question, question.answer),
  ));
  assert.ok(english.pages?.every((page) =>
    page.editorialStatus === "research_completed" &&
    page.exercise?.trim() &&
    page.references?.some((reference) => reference.publisher === "Consumer Financial Protection Bureau"),
  ));
  for (const [index, page] of english.pages.entries()) {
    const wordCount = page.paragraphs.join(" ").trim().split(/\s+/).length;
    assert.ok(wordCount >= 400, `page ${index + 1} has ${wordCount} words`);
  }
  assert.ok(english.pages?.[1].tables?.length, "time-horizon calculations are present");
  assert.ok(english.pages?.[3].examples?.length, "Case J is worked through");
  assert.equal(english.questions[1].answer, 70);
  assert.equal(english.questions[2].answer, 40);
  assert.equal(english.questions[3].answer, 110);
  assert.equal(english.questions[4].answer, 270);
  assert.equal(english.questions[5].answer, 120);
  assert.equal(english.questions[6].answer, 285);

  for (const language of ["es", "fr", "pt-BR"]) {
    const untranslated = buildLessonBlueprint(course, language).stages.find((stage) => stage.id === lessonId);
    assert.ok(untranslated, language);
    assert.equal(untranslated.contentOrigin, "generated", language);
    assert.ok(untranslated.questions.length > 0, language);
    assert.ok(untranslated.pages?.every((page) =>
      page.paragraphs.length > 0,
    ), language);
  }
});

test("Household Budget Design savings worked application recalculates two goal schedules", () => {
  const course = courses.find((item) => item.id === "financial-literacy-household-budget-design");
  assert.ok(course);
  const lessonId = "household-budget-design-chapter-5-lesson-3";
  const english = buildLessonBlueprint(course, "en").stages.find((stage) => stage.id === lessonId);
  assert.ok(english);
  assert.equal(english.contentOrigin, "authored");
  assert.equal(english.pages?.length, 5);
  assert.equal(english.questions.length, 10);
  assert.ok(english.questions.every((question) =>
    question.explanation.trim() && evaluateLessonAnswer(question, question.answer),
  ));
  assert.ok(english.pages?.every((page) =>
    page.editorialStatus === "research_completed" &&
    page.exercise?.trim() &&
    page.references?.some((reference) => reference.publisher === "Consumer Financial Protection Bureau"),
  ));
  for (const [index, page] of english.pages.entries()) {
    const wordCount = page.paragraphs.join(" ").trim().split(/\s+/).length;
    assert.ok(wordCount >= 400, `page ${index + 1} has ${wordCount} words`);
  }
  assert.ok(english.pages?.[0].tables?.length, "Case K inputs are present");
  assert.ok(english.pages?.[3].examples?.length, "month-eight milestone is worked through");
  assert.equal(english.questions[1].answer, 70);
  assert.equal(english.questions[2].answer, 30);
  assert.equal(english.questions[3].answer, 100);
  assert.equal(english.questions[4].answer, 370);
  assert.equal(english.questions[5].answer, 150);
  assert.equal(english.questions[6].answer, 360);
  assert.equal(english.questions[7].answer, 40);

  for (const language of ["es", "fr", "pt-BR"]) {
    const untranslated = buildLessonBlueprint(course, language).stages.find((stage) => stage.id === lessonId);
    assert.ok(untranslated, language);
    assert.equal(untranslated.contentOrigin, "generated", language);
    assert.ok(untranslated.questions.length > 0, language);
    assert.ok(untranslated.pages?.every((page) =>
      page.paragraphs.length > 0,
    ), language);
  }
});

test("Household Budget Design savings practical exercise is substantive and authored in English only", () => {
  const course = courses.find((item) => item.id === "financial-literacy-household-budget-design");
  assert.ok(course);
  const lessonId = "household-budget-design-chapter-5-lesson-4";
  const english = buildLessonBlueprint(course, "en").stages.find((stage) => stage.id === lessonId);
  assert.ok(english);
  assert.equal(english.contentOrigin, "authored");
  assert.equal(english.pages?.length, 5);
  assert.equal(english.questions.length, 10);
  assert.ok(english.questions.every((question) =>
    question.explanation.trim() && evaluateLessonAnswer(question, question.answer),
  ));
  assert.ok(english.pages?.every((page) =>
    page.editorialStatus === "research_completed" &&
    page.exercise?.trim() &&
    page.references?.some((reference) => reference.publisher === "Consumer Financial Protection Bureau"),
  ));
  for (const [index, page] of english.pages.entries()) {
    const wordCount = page.paragraphs.join(" ").trim().split(/\s+/).length;
    assert.ok(wordCount >= 400, `page ${index + 1} has ${wordCount} words`);
  }
  assert.equal(english.questions[0].answer, "$360");
  assert.equal(english.questions[1].answer, "$30");
  assert.equal(english.questions[2].answer, "$120");
  assert.equal(english.questions[5].answer, "$137.14");
  assert.equal(english.questions[7].answer, "$242.50");

  for (const language of ["es", "fr", "pt-BR"]) {
    const untranslated = buildLessonBlueprint(course, language).stages.find((stage) => stage.id === lessonId);
    assert.ok(untranslated, language);
    assert.equal(untranslated.contentOrigin, "generated", language);
    assert.ok(untranslated.questions.length > 0, language);
  }
});

test("Household Budget Design savings and debt editions are researched in English and withheld in untranslated locales", () => {
  const course = courses.find((item) => item.id === "financial-literacy-household-budget-design");
  assert.ok(course);

  const lessonIds = [
    "household-budget-design-chapter-5-lesson-5",
    "household-budget-design-chapter-6-lesson-1",
  ];
  for (const lessonId of lessonIds) {
    const english = buildLessonBlueprint(course, "en").stages.find((stage) => stage.id === lessonId);
    assert.ok(english, lessonId);
    assert.equal(english.contentOrigin, "authored");
    assert.equal(english.questions.length, 10);
    assert.ok(english.questions.every((question) =>
      question.explanation.trim() && evaluateLessonAnswer(question, question.answer),
    ), lessonId);
    assert.ok(english.pages?.every((page) =>
      page.editorialStatus === "research_completed" &&
      page.exercise?.trim() &&
      page.references?.some((reference) => reference.publisher === "Consumer Financial Protection Bureau"),
    ), lessonId);
    for (const [index, page] of english.pages.entries()) {
      const wordCount = page.paragraphs.join(" ").trim().split(/\s+/).length;
      assert.ok(wordCount >= 400, `${lessonId} page ${index + 1} has ${wordCount} words`);
    }

    for (const language of ["es", "fr", "pt-BR"]) {
      const untranslated = buildLessonBlueprint(course, language).stages.find((stage) => stage.id === lessonId);
      assert.ok(untranslated, `${lessonId} ${language}`);
      assert.equal(untranslated.contentOrigin, "generated", `${lessonId} ${language}`);
      assert.ok(untranslated.questions.length > 0, `${lessonId} ${language}`);
    }
  }
});

test("English Ethereum lesson blueprints include draft educational material", () => {
  const lesson = buildLessonBlueprint({
    id: "crypto-ethereum-smart-contracts",
    title: "Ethereum and Smart Contracts",
    summary: "Understand Ethereum accounts, gas, smart contracts, and contract risk.",
  }, "en");

  assert.equal(lesson.stages.length, 60);
  assert.ok(lesson.stages.every((stage) =>
    stage.contentOrigin === "generated" &&
    stage.questions.length === 10 &&
    stage.pages?.every((page) => page.paragraphs.length > 0 && !!page.exercise),
  ));
});
