-- CeloHT Academy persistence. This migration adds no public/certificate
-- objects and does not grant frontend service-role access.

create table if not exists academy_enrollments (
  user_id uuid not null references auth.users(id) on delete cascade,
  course_id text not null,
  status text not null default 'active'
    check (status in ('active', 'completed', 'suspended')),
  enrolled_at timestamptz not null default now(),
  primary key (user_id, course_id)
);

create table if not exists academy_lesson_progress (
  user_id uuid not null references auth.users(id) on delete cascade,
  course_id text not null,
  lesson_id text not null,
  completed boolean not null default false,
  read_page_ids jsonb not null default '[]'::jsonb,
  completed_at timestamptz,
  updated_at timestamptz not null default now(),
  primary key (user_id, course_id, lesson_id)
);

create table if not exists academy_assessment_attempts (
  attempt_id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  course_id text not null,
  assessment_id text not null,
  answers jsonb,
  score smallint not null check (score >= 0 and score <= 100),
  passed boolean not null,
  submitted_at timestamptz not null default now()
);

create table if not exists academy_course_completions (
  completion_id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  course_id text not null,
  passed_attempt_id uuid not null references academy_assessment_attempts(attempt_id),
  completed_at timestamptz not null default now(),
  unique (user_id, course_id)
);

create table if not exists academy_assessments (
  course_id text not null,
  assessment_id text primary key,
  passing_score smallint not null default 80
    check (passing_score >= 0 and passing_score <= 100),
  updated_at timestamptz not null default now()
);

create table if not exists academy_student_preferences (
  user_id uuid primary key references auth.users(id) on delete cascade,
  selected_language text not null
    check (selected_language in ('ht', 'en', 'es', 'fr', 'pt-BR')),
  updated_at timestamptz not null default now()
);

create table if not exists academy_quality_reviews (
  course_id text primary key,
  content_version text not null,
  academic_status text not null
    check (academic_status in ('not_submitted', 'in_review', 'changes_requested', 'approved')),
  academic_reviewer_id uuid references auth.users(id),
  academic_reviewed_at timestamptz,
  quality_scores jsonb not null default '{}'::jsonb,
  quality_score smallint not null default 0
    check (quality_score >= 0 and quality_score <= 100),
  critical_defects boolean not null default false,
  publication_status text not null default 'draft'
    check (publication_status in ('draft', 'in_review', 'approved', 'published')),
  revision_history jsonb not null default '[]'::jsonb,
  updated_at timestamptz not null default now()
);

create table if not exists academy_translation_reviews (
  course_id text not null,
  language text not null
    check (language in ('ht', 'en', 'es', 'fr', 'pt-BR')),
  content_version text not null,
  status text not null default 'not_started'
    check (status in ('not_started', 'drafted', 'specialist_review', 'approved')),
  translator_id uuid references auth.users(id),
  reviewer_id uuid references auth.users(id),
  reviewed_at timestamptz,
  notes text,
  primary key (course_id, language, content_version)
);

create table if not exists academy_assessment_questions (
  course_id text not null,
  assessment_id text not null,
  language text not null
    check (language in ('ht', 'en', 'es', 'fr', 'pt-BR')),
  question_id text not null,
  question_type text not null
    check (question_type in ('multiple-choice', 'true-false', 'number', 'short-answer')),
  correct_answer jsonb,
  passing_answer boolean not null default false,
  explanation text,
  primary key (course_id, assessment_id, language, question_id)
);

create table if not exists academy_course_requirements (
  course_id text not null,
  lesson_id text not null,
  required boolean not null default true,
  primary key (course_id, lesson_id)
);

create table if not exists academy_certificates (
  certificate_id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  course_id text not null,
  completion_id uuid,
  verification_hash text not null,
  issued_at timestamptz not null,
  unique (user_id, course_id)
);

create index if not exists academy_lesson_progress_user_course_idx
  on academy_lesson_progress (user_id, course_id);
create index if not exists academy_assessment_attempts_user_course_idx
  on academy_assessment_attempts (user_id, course_id, submitted_at desc);
create index if not exists academy_translation_reviews_course_idx
  on academy_translation_reviews (course_id, content_version);
create index if not exists academy_assessment_questions_lookup_idx
  on academy_assessment_questions (course_id, assessment_id, language);

alter table academy_enrollments enable row level security;
alter table academy_lesson_progress enable row level security;
alter table academy_assessment_attempts enable row level security;
alter table academy_course_completions enable row level security;
alter table academy_student_preferences enable row level security;
alter table academy_quality_reviews enable row level security;
alter table academy_translation_reviews enable row level security;
alter table academy_assessments enable row level security;
alter table academy_assessment_questions enable row level security;
alter table academy_course_requirements enable row level security;
alter table academy_certificates enable row level security;

create policy "students read own enrollments"
  on academy_enrollments for select
  using (auth.uid() = user_id);
create policy "students manage own enrollments"
  on academy_enrollments for insert with check (auth.uid() = user_id);

create policy "students read own lesson progress"
  on academy_lesson_progress for select
  using (auth.uid() = user_id);

create policy "students read own assessment attempts"
  on academy_assessment_attempts for select
  using (auth.uid() = user_id);

create policy "students read own course completions"
  on academy_course_completions for select
  using (auth.uid() = user_id);

create policy "students manage own language preference"
  on academy_student_preferences for all
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

create policy "published quality reviews are readable"
  on academy_quality_reviews for select
  using (publication_status in ('approved', 'published'));

create policy "approved translation reviews are readable"
  on academy_translation_reviews for select
  using (status = 'approved');

create policy "academy reviewers manage quality reviews"
  on academy_quality_reviews for all
  using (
    coalesce(auth.jwt() -> 'app_metadata' ->> 'academy_reviewer', 'false') = 'true'
    or auth.jwt() ->> 'role' = 'service_role'
  )
  with check (
    coalesce(auth.jwt() -> 'app_metadata' ->> 'academy_reviewer', 'false') = 'true'
    or auth.jwt() ->> 'role' = 'service_role'
  );

create policy "academy reviewers manage translation reviews"
  on academy_translation_reviews for all
  using (
    coalesce(auth.jwt() -> 'app_metadata' ->> 'academy_reviewer', 'false') = 'true'
    or auth.jwt() ->> 'role' = 'service_role'
  )
  with check (
    coalesce(auth.jwt() -> 'app_metadata' ->> 'academy_reviewer', 'false') = 'true'
    or auth.jwt() ->> 'role' = 'service_role'
  );

create policy "students read own certificates"
  on academy_certificates for select
  using (auth.uid() = user_id);

create policy "course requirements are readable"
  on academy_course_requirements for select
  using (required = true);

create or replace function academy_submit_assessment(
  p_course_id text,
  p_assessment_id text,
  p_language text,
  p_answers jsonb
)
returns table(attempt_id uuid, score smallint, passed boolean)
language plpgsql
security definer
set search_path = public
as $$
declare
  v_user_id uuid := auth.uid();
  v_attempt_id uuid;
  v_total integer := 0;
  v_correct integer := 0;
  v_passing_score integer;
  v_score integer;
  v_answer record;
begin
  if v_user_id is null then
    raise exception 'authentication required';
  end if;
  if p_language not in ('ht', 'en', 'es', 'fr', 'pt-BR') then
    raise exception 'unsupported language';
  end if;
  if p_answers is null or jsonb_typeof(p_answers) <> 'object' then
    raise exception 'answers must be a JSON object';
  end if;

  select a.passing_score into v_passing_score
  from academy_assessments a
  where a.assessment_id = p_assessment_id
    and a.course_id = p_course_id;
  if not found then
    raise exception 'assessment is not configured';
  end if;

  for v_answer in
    select q.question_id, q.correct_answer, q.question_type
    from academy_assessment_questions q
    where q.course_id = p_course_id
      and q.assessment_id = p_assessment_id
      and q.language = p_language
  loop
    v_total := v_total + 1;
    case v_answer.question_type
      when 'multiple-choice', 'true-false' then
        if p_answers -> v_answer.question_id = v_answer.correct_answer then
          v_correct := v_correct + 1;
        end if;
      when 'number' then
        begin
          if jsonb_typeof(p_answers -> v_answer.question_id) = 'number'
            and abs((p_answers ->> v_answer.question_id)::numeric
              - trim(v_answer.correct_answer::text, '"')::numeric) < 0.000001 then
            v_correct := v_correct + 1;
          end if;
        exception when others then
          null;
        end;
      when 'short-answer' then
        if v_answer.correct_answer is not null
          and lower(regexp_replace(p_answers ->> v_answer.question_id, '[[:punct:][:space:]]+', '', 'g'))
            = lower(regexp_replace(trim(v_answer.correct_answer::text, '"'), '[[:punct:][:space:]]+', '', 'g')) then
          v_correct := v_correct + 1;
        end if;
      else
        null;
    end case;
  end loop;

  if v_total = 0 then
    raise exception 'assessment is not configured';
  end if;

  v_attempt_id := gen_random_uuid();
  v_score := ((v_correct::numeric / v_total::numeric) * 100)::integer;
  insert into academy_assessment_attempts (
    attempt_id, user_id, course_id, assessment_id, answers, score, passed
  )
  values (
    v_attempt_id,
    v_user_id,
    p_course_id,
    p_assessment_id,
    p_answers,
    v_score,
    v_score >= v_passing_score
  );

  return query
  select
    v_attempt_id,
    v_score::smallint,
    v_score >= v_passing_score;
end;
$$;

revoke all on function academy_submit_assessment(text, text, text, jsonb) from public;
grant execute on function academy_submit_assessment(text, text, text, jsonb) to authenticated;

create or replace function academy_complete_course(
  p_course_id text,
  p_attempt_id uuid
)
returns boolean
language plpgsql
security definer
set search_path = public
as $$
declare
  v_user_id uuid := auth.uid();
  v_attempt academy_assessment_attempts%rowtype;
  v_missing_count integer;
begin
  if v_user_id is null then
    raise exception 'authentication required';
  end if;

  select * into v_attempt
  from academy_assessment_attempts
  where attempt_id = p_attempt_id
    and user_id = v_user_id
    and course_id = p_course_id
    and passed = true;
  if not found then
    raise exception 'a passing assessment attempt is required';
  end if;

  select count(*) into v_missing_count
  from academy_course_requirements r
  where r.course_id = p_course_id
    and r.required = true
    and not exists (
      select 1
      from academy_lesson_progress lp
      where lp.user_id = v_user_id
        and lp.course_id = p_course_id
        and lp.lesson_id = r.lesson_id
        and lp.completed = true
    );

  if v_missing_count > 0 then
    raise exception 'course lessons are incomplete';
  end if;

  insert into academy_course_completions (user_id, course_id, passed_attempt_id)
  values (v_user_id, p_course_id, p_attempt_id)
  on conflict (user_id, course_id) do nothing;

  update academy_enrollments
  set status = 'completed'
  where user_id = v_user_id and course_id = p_course_id;

  return true;
end;
$$;

revoke all on function academy_complete_course(text, uuid) from public;
grant execute on function academy_complete_course(text, uuid) to authenticated;

create or replace function academy_issue_certificate(
  p_course_id text,
  p_verification_hash text
)
returns uuid
language plpgsql
security definer
set search_path = public
as $$
declare
  v_user_id uuid := auth.uid();
  v_completion academy_course_completions%rowtype;
  v_review academy_quality_reviews%rowtype;
  v_translation_count integer;
  v_certificate_id uuid;
begin
  if v_user_id is null then
    raise exception 'authentication required';
  end if;
  if p_verification_hash is null or length(trim(p_verification_hash)) < 32 then
    raise exception 'a verification hash is required';
  end if;

  select * into v_completion
  from academy_course_completions
  where user_id = v_user_id and course_id = p_course_id;
  if not found then
    raise exception 'course completion is required';
  end if;

  select * into v_review
  from academy_quality_reviews
  where course_id = p_course_id;
  if not found
    or v_review.quality_score <> 100
    or v_review.critical_defects
    or v_review.publication_status <> 'published'
  then
    raise exception 'academic publication requirements are not satisfied';
  end if;

  select count(*) into v_translation_count
  from academy_translation_reviews
  where course_id = p_course_id
    and status = 'approved';
  if v_translation_count <> 5 then
    raise exception 'all five language reviews are required';
  end if;

  insert into academy_certificates (
    user_id, course_id, completion_id, verification_hash, issued_at
  )
  values (
    v_user_id,
    p_course_id,
    (select completion_id from academy_course_completions
     where user_id = v_user_id and course_id = p_course_id),
    p_verification_hash,
    now()
  )
  on conflict (user_id, course_id) do nothing
  returning certificate_id into v_certificate_id;

  if v_certificate_id is null then
    select certificate_id into v_certificate_id
    from academy_certificates
    where user_id = v_user_id and course_id = p_course_id;
  end if;

  return v_certificate_id;
end;
$$;

revoke all on function academy_issue_certificate(text, text) from public;
grant execute on function academy_issue_certificate(text, text) to authenticated;

create or replace function academy_guard_publication()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
declare
  v_translation_count integer;
begin
  if new.publication_status <> 'published' then
    return new;
  end if;

  if new.academic_status <> 'approved'
    or new.quality_score <> 100
    or new.critical_defects
  then
    raise exception 'academic approval and a 100/100 quality score are required';
  end if;

  select count(*) into v_translation_count
  from academy_translation_reviews
  where course_id = new.course_id
    and status = 'approved';
  if v_translation_count <> 5 then
    raise exception 'all five approved translations are required';
  end if;

  return new;
end;
$$;

drop trigger if exists academy_guard_publication_trigger on academy_quality_reviews;
create trigger academy_guard_publication_trigger
  before insert or update of publication_status, quality_score, academic_status, critical_defects
  on academy_quality_reviews
  for each row
  execute function academy_guard_publication();
