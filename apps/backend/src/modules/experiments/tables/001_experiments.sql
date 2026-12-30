-- Module: experiments. Switches features on for some users, and A/B tests.
-- Only this module may read or change these tables.
-- The backend asks auth for the person's roles and joining date, then applies these rules.
-- user_id is platform/auth's user_id, with no database link, so this module stands alone.
-- That means deleting an account must also call this module: the database won't do it by itself.

create schema pfg_experiments;

-- One row per feature or test. An empty rule means "everyone".
create table pfg_experiments.features (
  feature_key  text primary key check (feature_key ~ '^[a-z0-9]+(-[a-z0-9]+)*$' and char_length(feature_key) <= 80),
  about        text not null, -- what it is and why, in plain words
  is_on        boolean not null default false,
  roles        text[] check (cardinality(roles) > 0), -- such as {learner}. Same names as PFG's roles in auth
  joined_after timestamptz, -- only people who joined after this, for "new users only"
  percent      smallint not null default 100 check (percent between 0 and 100), -- how many of them get it
  variants     text[] not null default '{on}' check (cardinality(variants) > 0), -- {a,b} for an A/B test
  created_at   timestamptz not null default now(),
  updated_at   timestamptz not null default now()
);

-- Which version someone got, so they see the same one every time.
create table pfg_experiments.assignments (
  feature_key text not null references pfg_experiments.features (feature_key) on delete cascade,
  user_id     uuid not null,
  variant     text not null,
  assigned_at timestamptz not null default now(),
  primary key (feature_key, user_id)
);
create index assignments_by_user on pfg_experiments.assignments (user_id);

-- A second lock: anyone who isn't the owner of the tables sees no rows, even if a host opens the database to the internet.
alter table pfg_experiments.features    enable row level security;
alter table pfg_experiments.assignments enable row level security;
