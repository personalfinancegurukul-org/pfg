-- Module: profile. What PFG itself knows about a learner. Only this module may read or change these tables.
-- Name, email and login belong to platform/auth, which knows nothing about money styles.
-- user_id is platform/auth's user_id, with no database link, so this module stands alone.
-- That means deleting an account must also call this module: the database won't do it by itself.

create schema pfg_profile;

create table pfg_profile.profiles (
  user_id            uuid primary key,
  -- The result of the Money Style Quiz. Empty until they take it. Their answers are not saved.
  money_style        text check (money_style in ('free-spirit', 'steady-keeper', 'bold-builder', 'long-planner')),
  adult_confirmed_at timestamptz not null, -- when they said they are 18 or over
  created_at         timestamptz not null default now(),
  updated_at         timestamptz not null default now()
);

-- Which PFG privacy page they agreed to when they joined, and again if it changes.
create table pfg_profile.privacy_agreements (
  user_id         uuid not null references pfg_profile.profiles (user_id) on delete cascade,
  privacy_version date not null, -- the "last updated" date on the privacy page
  agreed_at       timestamptz not null default now(),
  primary key (user_id, privacy_version)
);

-- A second lock: anyone who isn't the owner of the tables sees no rows, even if a host opens the database to the internet.
alter table pfg_profile.profiles           enable row level security;
alter table pfg_profile.privacy_agreements enable row level security;
