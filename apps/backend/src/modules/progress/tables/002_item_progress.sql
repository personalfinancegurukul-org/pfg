-- One row for each thing a person finished in a lesson, instead of the two tables of 001, which were never used.
-- lesson_id and item_id are the permanent IDs in packages/content, such as 'net-worth' and 'q1'. Never rename one there:
-- its rows would be lost. Lesson done, module done, what's next and passed (70%) are worked out from these rows, never saved.
-- user_id has no link to auth's table, so deleting an account must also clear this one.

drop table pfg_progress.lesson_progress;
drop table pfg_progress.quiz_attempts;

create table pfg_progress.item_progress (
  user_id    uuid not null,
  lesson_id  text not null check (lesson_id ~ '^[a-z0-9]+(-[a-z0-9]+)*$' and char_length(lesson_id) <= 80),
  item_id    text not null check (item_id ~ '^[a-z0-9]+(-[a-z0-9]+)*$' and char_length(item_id) <= 80),
  score      smallint check (score between 0 and 100), -- percent, the best try. Empty for things without a score. Never money
  done_at    timestamptz not null default now(), -- the first time
  updated_at timestamptz not null default now(), -- the last time
  primary key (user_id, lesson_id, item_id)
);
