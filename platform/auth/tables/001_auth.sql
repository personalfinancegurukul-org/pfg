-- Platform: auth. Who a person is, how they log in, and any extra role they have.
-- It works for any product, so nothing about one product belongs here.
-- Only auth may read or change these tables. The rules for using them are in ../README.md.
-- Plain Postgres (15 or newer), so it runs in Docker, on Supabase and on AWS.
-- The schema isn't called "auth", because Supabase has its own schema with that name.
--
-- Once a file has run on the real database, never edit it. Add the next number.

create schema platform_auth;

-- Roles and permissions are kept in tables, so admins can change them without a release.
-- A user has one role, or none. A role has many permissions. A permission can be in many roles, or in none.
-- The codes are what the backend checks, so they never change. The display names can.
-- Switch off with is_active; don't delete.
create table platform_auth.roles (
  role_id      bigint generated always as identity primary key,
  role_code    text not null unique check (role_code ~ '^[A-Z][A-Z0-9_]*$' and char_length(role_code) <= 100), -- such as MANAGER
  display_name text not null check (char_length(btrim(display_name)) between 1 and 150),
  description  text,
  is_active    boolean not null default true, -- false: its users lose what it allows
  created_at   timestamptz not null default now(),
  updated_at   timestamptz not null default now()
);

create table platform_auth.permissions (
  permission_id   bigint generated always as identity primary key,
  permission_code text not null unique check (permission_code ~ '^[A-Z][A-Z0-9_]*$' and char_length(permission_code) <= 100), -- such as REPORT_EXPORT
  display_name    text not null check (char_length(btrim(display_name)) between 1 and 150),
  description     text,
  module          text check (char_length(module) <= 100), -- the part of the application it belongs to
  is_active       boolean not null default true, -- false: nobody has it, whatever their role
  created_at      timestamptz not null default now(),
  updated_at      timestamptz not null default now()
);

create table platform_auth.role_permissions (
  id            bigint generated always as identity primary key,
  role_id       bigint not null references platform_auth.roles (role_id),
  permission_id bigint not null references platform_auth.permissions (permission_id),
  created_at    timestamptz not null default now(),
  unique (role_id, permission_id)
);
create index role_permissions_by_permission on platform_auth.role_permissions (permission_id);

create table platform_auth.users (
  user_id  uuid primary key default gen_random_uuid(), -- the one id for a person, here and in every other module
  name     text not null check (char_length(btrim(name)) between 1 and 80),
  email    text not null check (email like '%_@_%' and char_length(email) <= 254),
  email_verified_at  timestamptz, -- empty means not verified, and no login until it is
  mobile   text check (mobile ~ '^\+[1-9][0-9]{7,14}$'), -- with the country code: +919876543210. Nothing logs in with it yet
  mobile_verified_at timestamptz, -- empty means nobody has proved the number is theirs
  language text not null default 'en' check (language in ('en', 'hi')),
  -- Where the picture is, never the picture itself: /avatars/3.svg or https://... Empty: show the first letter of their name
  avatar   text check (avatar ~ '^(https://|/)[A-Za-z0-9][^[:space:]"''<>\\]*$' and char_length(avatar) <= 500),
  avatar_background text check (avatar_background ~ '^#[0-9a-f]{6}$'), -- such as #0b7f79
  role_id  bigint references platform_auth.roles (role_id), -- empty for an ordinary user
  is_active     boolean not null default true, -- false blocks login
  password_hash text, -- argon2id. Empty for people who only use Google, later
  failed_logins smallint not null default 0 check (failed_logins between 0 and 3), -- wrong passwords in a row
  locked_until  timestamptz, -- the third wrong password sets this. A password reset clears it
  -- Extra facts, loaded once when the account is set up. No address reads or changes it.
  -- Never put passwords, codes, money amounts or anything the code decides with in here. Those need a real column.
  additional_info jsonb not null default '{}' check (jsonb_typeof(additional_info) = 'object' and octet_length(additional_info::text) <= 10000),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint users_mobile_verified check (mobile_verified_at is null or mobile is not null)
);
create unique index users_email on platform_auth.users (lower(email)); -- A@x.com and a@x.com are the same person
-- Only a verified number belongs to one person. Otherwise anyone could type your number first and block you.
create unique index users_mobile on platform_auth.users (mobile) where mobile_verified_at is not null;
create index users_by_role on platform_auth.users (role_id) where role_id is not null;

-- Short codes sent to check an email or to set a new password. Only the newest one of each kind works.
create table platform_auth.one_time_codes (
  code_id    bigint generated always as identity primary key,
  user_id    uuid not null references platform_auth.users (user_id) on delete cascade,
  purpose    text not null check (purpose in ('verify-email', 'reset-password')),
  code_hash  text not null, -- a keyed hash, never the code itself
  tries      smallint not null default 0 check (tries between 0 and 3), -- after 3 the code is dead
  created_at timestamptz not null default now(),
  expires_at timestamptz not null,
  used_at    timestamptz
);
create index one_time_codes_newest on platform_auth.one_time_codes (user_id, purpose, code_id desc);

-- Links a person to an outside account, such as Google. Not used yet. It is not a list of logins; that is sessions.
create table platform_auth.linked_accounts (
  provider         text not null check (provider in ('google')),
  provider_user_id text not null, -- Google's own id, never the email
  user_id          uuid not null references platform_auth.users (user_id) on delete cascade,
  created_at       timestamptz not null default now(),
  primary key (provider, provider_user_id),
  unique (user_id, provider)
);

-- One row per person per device, so ten logins on one phone are one device.
-- device_id is a random number we keep in a cookie on that device. Clearing browser data makes it a new device.
create table platform_auth.user_devices (
  user_id       uuid not null references platform_auth.users (user_id) on delete cascade,
  device_id     uuid not null, -- the same for everyone who logs in on a shared phone
  device_type   text check (device_type in ('phone', 'tablet', 'computer')),
  platform      text check (platform in ('WEB', 'ANDROID', 'IOS')),
  manufacturer  text check (char_length(manufacturer) <= 60), -- browsers don't tell us this or the model. An app can
  model         text check (char_length(model) <= 60),
  os            text check (char_length(os) <= 40),
  browser       text check (char_length(browser) <= 40),
  installed     boolean, -- last opened as an installed app (PWA). Empty when the app didn't say
  app_version   text check (char_length(app_version) <= 20),
  app_build     text check (char_length(app_build) <= 20),
  -- Facts with no column yet. Never passwords, codes, tokens, coordinates or money amounts. A fact the code uses gets a real column
  additional_info jsonb not null default '{}' check (jsonb_typeof(additional_info) = 'object' and octet_length(additional_info::text) <= 10000),
  first_seen_at timestamptz not null default now(),
  last_seen_at  timestamptz not null default now(),
  primary key (user_id, device_id)
);

create table platform_auth.sessions (
  session_id   uuid primary key default gen_random_uuid(),
  user_id      uuid not null references platform_auth.users (user_id) on delete cascade,
  device_id    uuid not null,
  token_hash   text not null unique,
  ip           inet,
  country      text check (char_length(country) <= 60), -- a rough guess from the IP
  region       text check (char_length(region) <= 60),
  city         text check (char_length(city) <= 60),
  additional_info jsonb not null default '{}' check (jsonb_typeof(additional_info) = 'object' and octet_length(additional_info::text) <= 10000), -- as in user_devices
  created_at   timestamptz not null default now(),
  last_seen_at timestamptz not null default now(),
  expires_at   timestamptz not null,
  ended_at     timestamptz,
  foreign key (user_id, device_id) references platform_auth.user_devices (user_id, device_id) on delete cascade
);
create index sessions_by_user on platform_auth.sessions (user_id, created_at desc);
create index sessions_by_device on platform_auth.sessions (user_id, device_id);

-- Logins, refused logins and important changes. Rows are only added.
-- Each is a copy of how things were at that moment: a device can be updated later, but its old events must not change.
-- device_id and session_id have no link to their tables for the same reason.
create table platform_auth.security_events (
  event_id     bigint generated always as identity primary key,
  user_id      uuid references platform_auth.users (user_id) on delete set null, -- empty when we don't know who
  action       text not null check (action in (
    'signed-up', 'email-verified', 'logged-in', 'new-device', 'login-refused', 'logged-out', 'session-ended', 'all-sessions-ended',
    'account-locked', 'password-reset', 'password-changed', 'email-sent', 'code-refused',
    'role-added', 'role-removed', 'role-changed', 'permission-changed', 'account-switched-off', 'account-switched-on')),
  reason       text check (char_length(reason) <= 80), -- why it was refused, or which email was sent
  done_by      uuid references platform_auth.users (user_id) on delete set null, -- the admin, when it wasn't the user
  session_id   uuid,
  device_id    uuid, -- empty when the browser had no device cookie yet
  device_type  text check (device_type in ('phone', 'tablet', 'computer')),
  platform     text check (platform in ('WEB', 'ANDROID', 'IOS')),
  manufacturer text check (char_length(manufacturer) <= 60),
  model        text check (char_length(model) <= 60),
  os           text check (char_length(os) <= 40),
  browser      text check (char_length(browser) <= 40),
  user_agent   text check (char_length(user_agent) <= 500),
  installed    boolean,
  app_version  text check (char_length(app_version) <= 20),
  app_build    text check (char_length(app_build) <= 20),
  ip           inet,
  country      text check (char_length(country) <= 60), -- a rough guess from the IP
  region       text check (char_length(region) <= 60),
  city         text check (char_length(city) <= 60),
  happened_at  timestamptz not null default now()
);
create index security_events_by_user on platform_auth.security_events (user_id, happened_at desc);
create index security_events_by_admin on platform_auth.security_events (done_by) where done_by is not null;
create index security_events_by_ip on platform_auth.security_events (ip, happened_at desc);
create index security_events_by_time on platform_auth.security_events (happened_at);

-- Nobody edits the log. Two exceptions: a deleted person's id is emptied, and rows older than a year can be deleted.
-- This stops mistakes and bugs. The owner of the database could still remove the rule itself.
create function platform_auth.protect_security_events() returns trigger language plpgsql set search_path = '' as $$
begin
  if tg_op = 'DELETE' then
    if old.happened_at < now() - interval '1 year' then return old; end if;
  elsif tg_op = 'UPDATE' then
    if to_jsonb(new) - 'user_id' - 'done_by' = to_jsonb(old) - 'user_id' - 'done_by'
      and (new.user_id is not distinct from old.user_id or (new.user_id is null and not exists (select from platform_auth.users where user_id = old.user_id)))
      and (new.done_by is not distinct from old.done_by or (new.done_by is null and not exists (select from platform_auth.users where user_id = old.done_by)))
    then return new; end if;
  end if;
  raise exception 'The security log can''t be changed';
end $$;
create trigger security_events_protected before update or delete on platform_auth.security_events
  for each row execute function platform_auth.protect_security_events();
create trigger security_events_not_emptied before truncate on platform_auth.security_events
  for each statement execute function platform_auth.protect_security_events();

-- What auth itself needs, so somebody can manage the rest. Each application adds its own roles and permissions.
insert into platform_auth.permissions (permission_code, display_name, description, module) values
  ('ROLE_VIEW', 'View roles', 'See roles, permissions and who has them', 'AUTH'),
  ('ROLE_MANAGE', 'Manage roles', 'Create and change roles and permissions. Whoever has this can give themselves anything', 'AUTH'),
  ('USER_ROLE_ASSIGN', 'Assign roles', 'Give people a role that allows no more than their own', 'AUTH'),
  ('USER_SWITCH_OFF', 'Switch people off and on', 'Stop someone from logging in, or let them in again', 'AUTH');
insert into platform_auth.roles (role_code, display_name, description) values ('SUPER_ADMIN', 'Super Administrator', 'Manages roles and permissions');
insert into platform_auth.role_permissions (role_id, permission_id) select role_id, permission_id from platform_auth.roles, platform_auth.permissions;

-- A second lock: anyone who isn't the owner of the tables sees no rows, even if a host opens the database to the internet.
alter table platform_auth.roles            enable row level security;
alter table platform_auth.permissions      enable row level security;
alter table platform_auth.role_permissions enable row level security;
alter table platform_auth.users            enable row level security;
alter table platform_auth.one_time_codes   enable row level security;
alter table platform_auth.linked_accounts  enable row level security;
alter table platform_auth.user_devices     enable row level security;
alter table platform_auth.sessions         enable row level security;
alter table platform_auth.security_events  enable row level security;
