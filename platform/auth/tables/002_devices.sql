-- One row per person per device, so ten logins on one phone are one device.
-- device_id is a random number we keep in a cookie on that device. Clearing browser data makes it a new device.
create table auth.user_devices (
  user_id       bigint not null references auth.users (user_id) on delete cascade,
  device_id     uuid not null, -- the same for everyone who logs in on a shared phone
  device_type   text check (device_type in ('phone', 'tablet', 'computer')),
  os            text check (char_length(os) <= 40),
  browser       text check (char_length(browser) <= 40),
  installed     boolean, -- last opened as an installed app (PWA). Empty when the app didn't say
  app_version   text check (char_length(app_version) <= 20), -- empty when the app didn't say
  first_seen_at timestamptz not null default now(),
  last_seen_at  timestamptz not null default now(),
  primary key (user_id, device_id)
);

-- Logins made before this file: each becomes its own device.
alter table auth.sessions add column device_id uuid;
update auth.sessions set device_id = gen_random_uuid();
insert into auth.user_devices (user_id, device_id, device_type, os, browser, first_seen_at, last_seen_at)
  select user_id, device_id, device_type, os, browser, created_at, last_seen_at from auth.sessions;

alter table auth.sessions
  alter column device_id set not null,
  add foreign key (user_id, device_id) references auth.user_devices (user_id, device_id) on delete cascade,
  drop column device_type, -- these three are in user_devices now
  drop column os,
  drop column browser;
create index sessions_by_device on auth.sessions (user_id, device_id);
