import test from "node:test";
import assert from "node:assert/strict";
import { academySchools, courses, academyCourseCount } from "../courses.ts";
import {
  localizedCategoryTitle,
  localizedCourseTitle,
  localizedCourseSummary,
  localizedLevel,
} from "../lib/academy/catalog-i18n.ts";

test("academy catalog contains no placeholder course expansion", () => {
  assert.equal(courses.length, 60);
  assert.equal(academyCourseCount, 60);
  assert.equal(academySchools.length, 12);
  assert.equal(academySchools.reduce((total, school) => total + school.courses.length, 0), 60);
});

test("every course includes academic metadata and progression data", () => {
  const sample = courses[0];
  assert.ok(sample.id);
  assert.ok(sample.title);
  assert.ok(sample.summary);
  assert.ok(sample.level);
  assert.ok(Array.isArray(sample.modules));
  assert.ok(Array.isArray(sample.prerequisites));
  assert.ok(Array.isArray(sample.learningObjectives));
  assert.ok(Array.isArray(sample.syllabus));
  assert.ok(Array.isArray(sample.practicalExercises));
  assert.ok(Array.isArray(sample.commonMistakes));
  assert.ok(Array.isArray(sample.riskConsiderations));
  assert.ok(sample.durationMinutes > 0);
  assert.ok(sample.schoolId);
  assert.ok(!Object.keys(sample).some((key) => key.toLowerCase().includes("video")));
});

test("catalog keeps all courses available for review without claiming publication or completed translations", () => {
  assert.equal(courses.length, 60);
  assert.equal(academySchools.length, 12);
  assert.equal(academySchools.reduce((total, school) => total + school.courses.length, 0), 60);
  for (const course of courses) {
    const expectedLessons = course.id === "crypto-blockchain-foundations" ? 100 : 60;
    assert.equal(course.curriculum.length, expectedLessons / 5);
    assert.equal(course.lessonOutlines.length, expectedLessons);
    assert.deepEqual(course.translations, []);
    assert.deepEqual(course.academicReferences, []);
    assert.ok(course.estimatedReadingPages > 0);
    assert.deepEqual(course.academicLevels, ["Beginner", "Intermediate", "Advanced", "Professional"]);
    assert.equal(Object.keys(course.levelRequirements).length, 4);
    assert.ok(course.references.length >= 1);
    assert.equal(course.estimatedReadingPages, expectedLessons * 5);
    assert.ok(course.sourceLinks.length >= 1);
    assert.ok(course.sourceLinks.every((link) => /^https:\/\/[a-z0-9.-]+\//i.test(link)));
    assert.ok(course.commonMistakes.length >= 3);
    assert.ok(course.riskConsiderations.length >= 3);
    assert.ok(course.curriculum.every((chapter) => chapter.title.length > 15));
    assert.ok(course.lessonOutlines.every((lesson) => lesson.title.length > 30));
    assert.equal(course.publicationStatus, "in_review");
    assert.equal(course.reviewStatus, "not_reviewed");
    assert.equal(course.certificateEligible, false);
    assert.deepEqual(course.professionallyReviewedLanguages, []);
  }
});

test("catalog titles and summaries localize across all five supported languages", () => {
  for (const course of courses) {
    for (const language of ["ht", "en", "es", "fr", "pt-BR"]) {
      assert.ok(localizedCourseTitle(course, language).length > 0);
      assert.ok(localizedCourseSummary(course, language).length > 0);
      assert.ok(localizedLevel(course.level, language).length > 0);
    }
  }
});

test("every existing catalog category has a localized label in all five languages", () => {
  for (const school of academySchools) {
    const labels = ["ht", "en", "es", "fr", "pt-BR"].map((language) =>
      localizedCategoryTitle(school.id, language),
    );
    assert.ok(labels.every((label) => label.length > 0));
    assert.ok(labels.every((label) => label !== school.id));
  }
});

test("Trading courses use distinct subject-specific chapter curricula", () => {
  const tradingCourses = courses.filter((course) => course.schoolId === "trading");
  assert.equal(tradingCourses.length, 10);

  const curriculumSequences = tradingCourses.map((course) =>
    JSON.stringify(course.curriculum.map((chapter) => chapter.title)),
  );
  assert.equal(new Set(curriculumSequences).size, tradingCourses.length);

  const topicChecks = new Map([
    ["trading-market-foundations", /market|venue|participant|settlement/i],
    ["trading-technical-analysis", /technical|chart|indicator|trend/i],
    ["trading-price-action", /candle|price.action|swing|pattern/i],
    ["trading-risk-management", /risk|position|exposure|drawdown/i],
    ["trading-psychology", /decision|bias|emotion|psycholog/i],
    ["trading-forex", /foreign.exchange|currency|forex|fx/i],
    ["trading-indices-commodities", /index|indices|commodity|futures/i],
    ["trading-fundamental-analysis", /fundamental|economic|earnings|valuation/i],
    ["trading-backtesting", /backtest|data|bias|robustness/i],
    ["trading-professional-journal", /journal|recordkeeping|execution|review/i],
  ]);
  for (const course of tradingCourses) {
    const topicPattern = topicChecks.get(course.id);
    assert.ok(topicPattern, `Unexpected Trading course: ${course.id}`);
    assert.ok(
      course.curriculum.some((chapter) => topicPattern.test(chapter.title)),
      `${course.id} is missing a subject-specific chapter`,
    );
    assert.equal(course.curriculum.length, 12);
  }
});
