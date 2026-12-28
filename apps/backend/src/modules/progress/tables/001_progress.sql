-- Module: progress. Lessons done and quiz scores. Only this module may read or change these tables.
-- user_id is the public_id from platform/auth, with no database link, so this module stands alone.
-- That means deleting an account must also call this module: the database won't do it by itself.
-- lesson_id and quiz_id are the permanent IDs in packages/content, such as 'salary-01'. The lessons are files,
-- so the database can't check that an ID exists: the backend must.
-- Percent complete, the next lesson, passed (70%) and streaks are worked out from these rows, never saved.

create schema pfg_progress;

create table pfg_progress.lesson_progress (
  user_id     uuid not null,
  lesson_id   text not null check (lesson_id ~ '^[a-z0-9]+(-[a-z0-9]+)*$' and char_length(lesson_id) <= 80),
  step        smallint not null default 1 check (step >= 1), -- the step to open next time
  started_at  timestamptz not null default now(),
  finished_at timestamptz, -- empty until the lesson is finished
  updated_at  timestamptz not null default now(),
  primary key (user_id, lesson_id),
  check (finished_at >= started_at)
);

-- Every try is kept. The backend marks the answers; a score from the browser is never trusted.
create table pfg_progress.quiz_attempts (
  id           uuid primary key, -- made by the app, so sending the same try twice saves it once
  user_id      uuid not null,
  quiz_id      text not null check (quiz_id ~ '^[a-z0-9]+(-[a-z0-9]+)*$' and char_length(quiz_id) <= 80),
  correct      smallint not null check (correct >= 0),
  questions    smallint not null check (questions > 0), -- how many the quiz had that day
  submitted_at timestamptz not null default now(),
  check (correct <= questions)
);
create index quiz_attempts_by_user on pfg_progress.quiz_attempts (user_id, quiz_id, submitted_at desc);

