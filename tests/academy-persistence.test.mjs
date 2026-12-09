import test from "node:test";
import assert from "node:assert/strict";
import {
  createMemoryStorage,
  enrollCourse,
  getAcademyState,
  getCertificateRecords,
  markCourseComplete,
  setActiveLesson,
  getActiveLesson,
  markLessonComplete,
  toggleLessonBookmark,
  saveLessonNote,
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
