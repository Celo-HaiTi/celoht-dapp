import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const migration = readFileSync(
  new URL("../supabase/migrations/20261220000000_academy_core.sql", import.meta.url),
  "utf8",
);

test("Academy migration enables RLS for learner and review records", () => {
  for (const table of [
    "academy_enrollments",
    "academy_lesson_progress",
    "academy_assessment_attempts",
    "academy_course_completions",
    "academy_student_preferences",
    "academy_quality_reviews",
    "academy_translation_reviews",
  ]) {
    assert.match(migration, new RegExp(`alter table ${table} enable row level security;`));
  }
});

test("Academy migration keeps direct attempt and completion writes blocked", () => {
  assert.doesNotMatch(
    migration,
    /create policy[\s\S]*?academy_assessment_attempts[\s\S]*?for insert/,
  );
  assert.doesNotMatch(
    migration,
    /create policy[\s\S]*?academy_course_completions[\s\S]*?for insert/,
  );
});

test("Academy migration does not include frontend service-role credentials", () => {
  assert.doesNotMatch(migration, /SUPABASE_SERVICE_ROLE_KEY|PRIVATE_KEY|SECRET_KEY/);
});

test("Academy migration adds server-side assessment and completion functions", () => {
  assert.match(migration, /function academy_submit_assessment/);
  assert.match(migration, /function academy_complete_course/);
  assert.match(migration, /passing_score smallint/);
  assert.match(migration, /attempt_id uuid primary key/);
});

test("Academy migration guards publication and certificate issuance", () => {
  assert.match(migration, /quality_score <> 100/);
  assert.match(migration, /all five approved translations are required/);
  assert.match(migration, /function academy_issue_certificate/);
  assert.match(migration, /p_verification_hash/);
});
