-- Platform: auth. Who a person is, how they log in, and any extra role they have.
-- It works for any product, so nothing about one product belongs here.
-- Only auth may read or change these tables. The rules for using them are in ../README.md.
-- Plain Postgres (15 or newer), so it runs in Docker and on AWS.
--
-- Once a file has run on the real database, never edit it. Add the next number.

create schema auth;

create table auth.users (
  user_id    bigint generated always as identity primary key, -- stays inside auth
  public_id  uuid not null unique default gen_random_uuid(),  -- the only id other modules see
  name       text not null check (char_length(btrim(name)) between 1 and 80),
  email      text not null check (email like '%_@_%' and char_length(email) <= 254),
  language   text not null default 'en' check (language in ('en', 'hi')),
  is_active  boolean not null default true, -- false blocks login
  password_hash     text, -- argon2id. Empty for people who only use Google, later
  email_verified_at timestamptz, -- empty means not verified, and no login until it is
  failed_logins     smallint not null default 0 check (failed_logins between 0 and 3), -- wrong passwords in a row
  locked_until      timestamptz, -- the third wrong password sets this. A password reset clears it
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create unique index users_email on auth.users (lower(email)); -- A@x.com and a@x.com are the same person

-- Short codes sent to check an email or to set a new password. Only the newest one of each kind works.
create table auth.one_time_codes (
  code_id    bigint generated always as identity primary key,
  user_id    bigint not null references auth.users (user_id) on delete cascade,
  purpose    text not null check (purpose in ('verify-email', 'reset-password')),
  code_hash  text not null, -- a keyed hash, never the code itself
  tries      smallint not null default 0 check (tries between 0 and 3), -- after 3 the code is dead
  created_at timestamptz not null default now(),
  expires_at timestamptz not null,
  used_at    timestamptz
);
create index one_time_codes_newest on auth.one_time_codes (user_id, purpose, code_id desc);

-- Other ways to log in, such as Google. Not used yet: passwords are in users. A second way to log in is a new row, not a new column.
create table auth.user_logins (
  provider         text not null check (provider in ('google')),
  provider_user_id text not null, -- Google's own id, never the email
  user_id          bigint not null references auth.users (user_id) on delete cascade,
  created_at       timestamptz not null default now(),
  primary key (provider, provider_user_id),
  unique (user_id, provider)
);

-- Extra roles only, such as admin. No row means an ordinary user.
create table auth.user_roles (
  user_id     bigint not null references auth.users (user_id) on delete cascade,
  product_key text not null check (product_key ~ '^[a-z0-9]+(-[a-z0-9]+)*$'), -- such as shop
  role_key    text not null check (role_key ~ '^[a-z]+(-[a-z]+)*$'),
  given_by    bigint references auth.users (user_id) on delete set null, -- empty when the command made the first admin
  given_at    timestamptz not null default now(),
  primary key (user_id, product_key, role_key)
);

create table auth.sessions (
  session_id   uuid primary key default gen_random_uuid(),
  user_id      bigint not null references auth.users (user_id) on delete cascade,
  token_hash   text not null unique,
  device_type  text check (device_type in ('phone', 'tablet', 'computer')),
  os           text check (char_length(os) <= 40),
  browser      text check (char_length(browser) <= 40),
  ip           inet,
  country      text check (char_length(country) <= 60), -- a rough guess from the IP
  region       text check (char_length(region) <= 60),
  city         text check (char_length(city) <= 60),
  created_at   timestamptz not null default now(),
  last_seen_at timestamptz not null default now(),
  expires_at   timestamptz not null,
  ended_at     timestamptz
);
create index sessions_by_user on auth.sessions (user_id, created_at desc);

-- Logins, refused logins and important changes. Rows are only added.
create table auth.security_events (
  event_id    bigint generated always as identity primary key,
  user_id     bigint references auth.users (user_id) on delete set null, -- empty when we don't know who
  action      text not null check (action in (
    'signed-up', 'email-verified', 'logged-in', 'login-refused', 'logged-out', 'all-sessions-ended',
    'account-locked', 'password-reset', 'email-sent', 'code-refused',
    'role-added', 'role-removed', 'account-switched-off', 'account-switched-on')),
  reason      text check (char_length(reason) <= 80), -- why it was refused, or which email was sent
  done_by     bigint references auth.users (user_id) on delete set null, -- the admin, when it wasn't the user
  ip          inet,
  device_type text check (device_type in ('phone', 'tablet', 'computer')),
  happened_at timestamptz not null default now()
);
create index security_events_by_user on auth.security_events (user_id, happened_at desc);
create index security_events_by_ip on auth.security_events (ip, happened_at desc);
create index security_events_by_time on auth.security_events (happened_at);
