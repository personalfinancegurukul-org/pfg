-- Module: progress. What each person finished in a lesson. Only this module may read or change this table.
-- user_id is platform/auth's user_id, with no database link, so this module stands alone.
-- That means deleting an account must also call this module: the database won't do it by itself.
-- lesson_id and item_id are the permanent IDs in packages/content, such as 'net-worth' and 'q1'. Never rename one there:
-- its rows would be lost. The lessons are files, so the database can't check that an ID exists: the backend must.
-- Lesson done, module done, what's next and passed (70%) are worked out from these rows, never saved.

create schema pfg_progress;

create table pfg_progress.item_progress (
  user_id    uuid not null,
  lesson_id  text not null check (lesson_id ~ '^[a-z0-9]+(-[a-z0-9]+)*$' and char_length(lesson_id) <= 80),
  item_id    text not null check (item_id ~ '^[a-z0-9]+(-[a-z0-9]+)*$' and char_length(item_id) <= 80),
  score      smallint check (score between 0 and 100), -- percent, the best try. Empty for things without a score. Never money
  done_at    timestamptz not null default now(), -- the first time
  updated_at timestamptz not null default now(), -- the last time
  primary key (user_id, lesson_id, item_id)
);

-- A second lock: anyone who isn't the owner of the tables sees no rows, even if a host opens the database to the internet.
alter table pfg_progress.item_progress enable row level security;
