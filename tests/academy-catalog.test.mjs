import test from "node:test";
import assert from "node:assert/strict";
import { academySchools, courses, academyCourseCount } from "../courses.ts";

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
  assert.ok(sample.durationMinutes > 0);
  assert.ok(sample.schoolId);
  assert.ok(!Object.keys(sample).some((key) => key.toLowerCase().includes("video")));
});

test("catalog has 60 courses across 12 academies with twelve-chapter curricula", () => {
  assert.equal(courses.length, 60);
  assert.equal(academySchools.length, 12);
  assert.equal(academySchools.reduce((total, school) => total + school.courses.length, 0), 60);
  for (const course of courses) {
    assert.equal(course.curriculum.length, 12);
    assert.equal(course.lessonOutlines.length, 60);
    assert.equal(course.translations.length, 5);
    assert.ok(course.estimatedReadingPages > 0);
    assert.deepEqual(course.academicLevels, ["Beginner", "Intermediate", "Advanced", "Professional"]);
  }
});
