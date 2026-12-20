import test from "node:test";
import assert from "node:assert/strict";
import {
  createMemoryStorage,
  enrollCourse,
  getAcademyState,
  getCertificateRecords,
  markCourseComplete,
  studentKey,
  setActiveLesson,
  getActiveLesson,
  markLessonComplete,
  getReadPageIds,
  markLessonPageRead,
  getAssessmentProgress,
  saveAssessmentProgress,
  toggleLessonBookmark,
  saveLessonNote,
  setAcademyLanguage,
} from "../lib/academy/state.ts";
import { courses } from "../courses.ts";

test("academy state can enroll and track completion without creating unverified certificates", () => {
  const targetCourse = courses.find((course) => course.schoolId === "financial-literacy") ?? courses[0];
  const storage = createMemoryStorage();
  const enrolled = enrollCourse(targetCourse.id, storage, "student-1");
  assert.equal(enrolled, true);

  const afterEnrollment = getAcademyState(storage, "student-1");
  assert.ok(afterEnrollment.enrolledCourseIds.includes(targetCourse.id));

  const completed = markCourseComplete(targetCourse.id, storage, "student-1");
  assert.equal(completed, true);

  const state = getAcademyState(storage, "student-1");
  assert.ok(state.completedCourseIds.includes(targetCourse.id));
  assert.equal(getCertificateRecords(storage, "student-1").length, 0);
});

test("academy state snapshots are stable for external-store subscriptions", () => {
  const storage = createMemoryStorage();
  const first = getAcademyState(storage, "student-2");
  const second = getAcademyState(storage, "student-2");

  assert.equal(first, second);
  assert.equal(first.completedCourseIds, second.completedCourseIds);
  assert.equal(first.enrolledCourseIds, second.enrolledCourseIds);
  assert.equal(first.certificateRecords, second.certificateRecords);
});

test("academy state persists lesson resume, completion, bookmarks, and notes", () => {
  const storage = createMemoryStorage();
  setActiveLesson("course-1", "chapter-1-lesson-2", storage, "student-3");
  markLessonComplete("course-1", "chapter-1-lesson-1", storage, "student-3");
  toggleLessonBookmark("course-1", "chapter-1-lesson-2", storage, "student-3");
  saveLessonNote("course-1", "chapter-1-lesson-2", "Review this calculation.", storage, "student-3");

  const state = getAcademyState(storage, "student-3");
  assert.equal(getActiveLesson("course-1", storage, "student-3"), "chapter-1-lesson-2");
  assert.deepEqual(state.completedLessonIds["course-1"], ["chapter-1-lesson-1"]);
  assert.deepEqual(state.bookmarkedLessonIds["course-1"], ["chapter-1-lesson-2"]);
  assert.equal(state.lessonNotes["course-1"]["chapter-1-lesson-2"], "Review this calculation.");
});

test("academy state persists read page IDs without duplicates", () => {
  const storage = createMemoryStorage();
  markLessonPageRead("course-1", "lesson-page-1-en", storage, "student-pages");
  markLessonPageRead("course-1", "lesson-page-1-en", storage, "student-pages");
  markLessonPageRead("course-1", "lesson-page-2-en", storage, "student-pages");

  assert.deepEqual(getReadPageIds("course-1", storage, "student-pages"), [
    "lesson-page-1-en",
    "lesson-page-2-en",
  ]);
});

test("academy state persists assessment answers, corrections, and authoritative final attempts", () => {
  const storage = createMemoryStorage();
  const progress = saveAssessmentProgress(
    "course-1",
    { question1: 1, question2: "answer", question3: true },
    { question1: { correct: true, feedback: "Correct." } },
    storage,
    "student-4",
    {
      attemptId: "attempt-1",
      assessmentId: "course-1",
      score: 85,
      passed: true,
      submittedAt: "2025-01-01T00:00:00.000Z",
    },
  );

  assert.equal(progress.results.question1.correct, true);
  assert.equal(getAssessmentProgress("course-1", storage, "student-4").answers.question2, "answer");
  assert.deepEqual(getAssessmentProgress("course-1", storage, "student-4").finalAttempt, {
    attemptId: "attempt-1",
    assessmentId: "course-1",
    score: 85,
    passed: true,
    submittedAt: "2025-01-01T00:00:00.000Z",
  });
  assert.equal(getAssessmentProgress("course-1", storage, "student-4").attemptHistory.length, 1);
});

test("academy state preserves lesson progress language preference across locale switches", () => {
  const storage = createMemoryStorage();
  setAcademyLanguage("pt-BR", storage, "student-language");
  const state = getAcademyState(storage, "student-language");
  assert.equal(state.selectedLanguage, "pt-BR");
  assert.equal(state.studentId, "student-language");
});

test("legacy household lesson progress migrates to canonical catalog lesson ids", () => {
  const storage = createMemoryStorage();
  const courseId = "financial-literacy-household-budget-design";
  const studentId = "student-5";
  storage.setItem(studentKey(studentId), JSON.stringify({
    studentId,
    activeLessonIds: { [courseId]: "household-budget-chapter-2-lesson-3" },
    completedLessonIds: { [courseId]: ["household-budget-chapter-2-lesson-3"] },
    bookmarkedLessonIds: { [courseId]: ["household-budget-chapter-2-lesson-3"] },
    lessonNotes: { [courseId]: { "household-budget-chapter-2-lesson-3": "Continue here." } },
  }));

  const expectedLessonId = courses[0].curriculum[1].lessonIds[2];
  const state = getAcademyState(storage, studentId);
  assert.equal(getActiveLesson(courseId, storage, studentId), expectedLessonId);
  assert.deepEqual(state.completedLessonIds[courseId], [expectedLessonId]);
  assert.deepEqual(state.bookmarkedLessonIds[courseId], [expectedLessonId]);
  assert.equal(state.lessonNotes[courseId][expectedLessonId], "Continue here.");
});
