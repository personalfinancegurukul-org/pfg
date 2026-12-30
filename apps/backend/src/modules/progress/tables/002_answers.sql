-- The options they picked in their latest try, so a finished lesson can show "your answer" beside the right one.
-- One number for each part of the question: the place of the option in packages/content, from 0. Empty for answers given before this. Never money, never typed text.
alter table pfg_progress.item_progress add column answers smallint[] check (cardinality(answers) <= 50);
