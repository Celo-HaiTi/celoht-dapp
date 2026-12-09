import test from "node:test";
import assert from "node:assert/strict";
import { academySchools, courses, academyCourseCount } from "../courses.ts";

test("academy catalog contains no placeholder course expansion", () => {
  assert.equal(courses.length, 1);
  assert.equal(academyCourseCount, 1);
  assert.equal(academySchools.length, 1);
  assert.ok(courses.every((course) => course.publicationStatus === "in_review"));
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
