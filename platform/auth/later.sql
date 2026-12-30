-- NOT USED. The bigger login design from 27 December 2026, kept for its password, code and product tables.
-- Never run this file. When one of these is needed, copy that part into a new numbered file in tables/.

-- Platform: auth. Who a person is, how they log in, and what they may do in each product.
-- It works for any product, so nothing about one product (such as a money style) belongs here.
-- Only auth may read or change these tables.
-- (Old design. The real one has a single uuid, user_id.) Products know a person only by public_id. user_id stays inside auth, because its numbers are easy to guess.
-- Plain Postgres (15 or newer), so it runs in Docker and on AWS.
--
-- Once a file has run on the real database, never edit it. Add the next number.

create schema platform_auth;

create table platform_auth.users (
  user_id            bigint generated always as identity primary key,
  public_id          uuid not null unique default gen_random_uuid(),
  name               text not null check (char_length(btrim(name)) between 1 and 80),
  email              text not null check (email like '%_@_%' and char_length(email) <= 254),
  mobile             text unique check (mobile ~ '^\+[1-9][0-9]{7,14}$'), -- with country code: +919876543210
  password_hash      text, -- argon2id. Empty for people who only use Google
  is_active          boolean not null default true, -- false blocks login to every product
  failed_logins      smallint not null default 0 check (failed_logins between 0 and 3), -- wrong passwords in a row
  locked_until       timestamptz, -- the third wrong password sets this. Google and a password reset still work
  language           text not null default 'en' check (language in ('en', 'hi')),
  email_verified_at  timestamptz, -- empty means not verified
  mobile_verified_at timestamptz check (mobile_verified_at is null or mobile is not null),
  created_at         timestamptz not null default now(),
  updated_at         timestamptz not null default now()
);
create unique index users_email on platform_auth.users (lower(email)); -- A@x.com and a@x.com are the same person

-- Every product that uses this login.
create table auth.products (
  product_key text primary key check (product_key ~ '^[a-z0-9]+(-[a-z0-9]+)*$' and char_length(product_key) <= 40),
  name        text not null,
  is_active   boolean not null default true,
  created_at  timestamptz not null default now()
);

-- Which products a person has joined. One account works for all of them.
create table auth.memberships (
  user_id     bigint not null references platform_auth.users (user_id) on delete cascade,
  product_key text not null references auth.products (product_key),
  is_active   boolean not null default true, -- false blocks them in this product only
  joined_at   timestamptz not null default now(),
  primary key (user_id, product_key)
);
create index memberships_by_product on auth.memberships (product_key);

-- Each product has its own roles, such as learner, editor and admin.
create table platform_auth.roles (
  product_key text not null references auth.products (product_key),
  role_key    text not null check (role_key ~ '^[a-z]+(-[a-z]+)*$' and char_length(role_key) <= 40),
  about       text not null,
  is_default  boolean not null default false, -- the role people get when they join
  primary key (product_key, role_key)
);
create unique index roles_one_default on platform_auth.roles (product_key) where is_default;

-- What a role may do, such as lesson.edit or user.block. The product decides what each one protects.
create table platform_auth.role_permissions (
  product_key text not null,
  role_key    text not null,
  permission  text not null check (permission ~ '^[a-z-]+\.[a-z-]+$' and char_length(permission) <= 80),
  primary key (product_key, role_key, permission),
  foreign key (product_key, role_key) references platform_auth.roles (product_key, role_key) on delete cascade
);

-- The roles a person has. They must be a member of that product first. Never take a role from the browser.
create table auth.member_roles (
  user_id     bigint not null,
  product_key text not null,
  role_key    text not null,
  given_by    bigint references platform_auth.users (user_id) on delete set null, -- the admin; empty at sign-up
  given_at    timestamptz not null default now(),
  primary key (user_id, product_key, role_key),
  foreign key (user_id, product_key) references auth.memberships (user_id, product_key) on delete cascade,
  foreign key (product_key, role_key) references platform_auth.roles (product_key, role_key)
);

-- Sign in with Google. Find people by Google's own id, never by email, because an email can change.
-- Add Google to an existing account only if the email is verified on both sides.
create table platform_auth.user_logins (
  provider         text not null check (provider in ('google')),
  provider_user_id text not null,
  user_id          bigint not null references platform_auth.users (user_id) on delete cascade,
  created_at       timestamptz not null default now(),
  primary key (provider, provider_user_id),
  unique (user_id, provider)
);

-- One row per login, with the device and rough place. The row made at sign-up has is_sign_up = true.
create table platform_auth.sessions (
  session_id   uuid primary key default gen_random_uuid(),
  user_id      bigint not null references platform_auth.users (user_id) on delete cascade,
  token_hash   text not null unique, -- the browser holds the real token; we keep only its hash
  login_method text not null check (login_method in ('password', 'google')),
  product_key  text references auth.products (product_key), -- where this login started
  is_sign_up   boolean not null default false,
  device_type  text check (device_type in ('phone', 'tablet', 'computer')),
  os           text check (char_length(os) <= 40),
  browser      text check (char_length(browser) <= 40),
  ip           inet, -- for spotting stolen accounts. The backend empties it after one year
  country      text check (char_length(country) <= 60), -- worked out from the IP, so only a rough guess
  region       text check (char_length(region) <= 60),
  city         text check (char_length(city) <= 60),
  created_at   timestamptz not null default now(),
  last_seen_at timestamptz not null default now(),
  expires_at   timestamptz not null,
  ended_at     timestamptz -- logged out, or ended by us
);
create index sessions_by_user on platform_auth.sessions (user_id, created_at desc);
create index sessions_ip_to_empty on platform_auth.sessions (created_at) where ip is not null;

-- Every try to log in, right or wrong. Used to lock accounts, slow down one IP trying many accounts, and look into attacks.
-- Never save the password that was typed. Rows stay when an account is deleted, but no longer say whose they were.
-- Delete rows after one year.
create table auth.login_attempts (
  attempt_id   bigint generated always as identity primary key,
  user_id      bigint references platform_auth.users (user_id) on delete set null, -- empty when no account matched
  email_hash   text, -- a keyed hash of what was typed, only when no account matched: people sometimes type a password there
  login_method text not null check (login_method in ('password', 'google')),
  product_key  text references auth.products (product_key), -- where they were logging in
  succeeded    boolean not null,
  reason       text check (reason in ('wrong-password', 'unknown-email', 'locked', 'inactive', 'too-many-from-ip', 'google-refused')),
  ip           inet not null,
  device_type  text check (device_type in ('phone', 'tablet', 'computer')),
  os           text check (char_length(os) <= 40),
  browser      text check (char_length(browser) <= 40),
  user_agent   text check (char_length(user_agent) <= 400), -- the browser's full description of itself
  country      text check (char_length(country) <= 60),
  region       text check (char_length(region) <= 60),
  city         text check (char_length(city) <= 60),
  tried_at     timestamptz not null default now(),
  check (succeeded = (reason is null)) -- every failure says why
);
create index login_attempts_by_user on auth.login_attempts (user_id, tried_at desc);
create index login_attempts_by_ip on auth.login_attempts (ip, tried_at desc);
create index login_attempts_by_time on auth.login_attempts (tried_at);

-- Important things that happen to an account while someone uses it. Ordinary page visits belong to the tracking module.
-- Rows are only added, never changed. Delete them after one year.
create table platform_auth.security_events (
  event_id    bigint generated always as identity primary key,
  user_id     bigint references platform_auth.users (user_id) on delete set null,
  product_key text references auth.products (product_key), -- empty when it is about the whole account
  session_id  uuid references platform_auth.sessions (session_id) on delete set null, -- the login it happened in
  action      text not null check (action in (
    'account-locked', 'account-unlocked', 'new-device', 'ip-changed', 'logged-out', 'all-sessions-ended',
    'password-changed', 'password-reset', 'email-changed', 'mobile-changed', 'google-added', 'google-removed',
    'role-added', 'role-removed', 'product-blocked', 'product-unblocked', 'account-switched-off', 'account-switched-on')),
  done_by     bigint references platform_auth.users (user_id) on delete set null, -- the admin, when it wasn't the user
  ip          inet,
  device_type text check (device_type in ('phone', 'tablet', 'computer')),
  os          text check (char_length(os) <= 40),
  browser     text check (char_length(browser) <= 40),
  happened_at timestamptz not null default now()
);
create index security_events_by_user on platform_auth.security_events (user_id, happened_at desc);
create index security_events_by_time on platform_auth.security_events (happened_at);

-- Short codes sent to check an email or mobile, or to set a new password.
create table platform_auth.one_time_codes (
  code_id    bigint generated always as identity primary key,
  user_id    bigint not null references platform_auth.users (user_id) on delete cascade,
  purpose    text not null check (purpose in ('verify-email', 'verify-mobile', 'reset-password')),
  sent_to    text not null, -- the email or mobile being checked
  code_hash  text not null, -- never the code itself
  tries      smallint not null default 0 check (tries between 0 and 3), -- after 3 the code is dead
  created_at timestamptz not null default now(),
  expires_at timestamptz not null,
  used_at    timestamptz
);
create index one_time_codes_newest on platform_auth.one_time_codes (user_id, purpose, created_at desc);
