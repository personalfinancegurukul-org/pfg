-- Fuller records of who did what, from which device and where. Everything here can be empty.

-- Browsers don't tell us these. An Android or iOS app can.
alter table auth.user_devices
  add column platform     text check (platform in ('WEB', 'ANDROID', 'IOS')),
  add column manufacturer text check (char_length(manufacturer) <= 60),
  add column model        text check (char_length(model) <= 60),
  add column app_build    text check (char_length(app_build) <= 20);

-- A copy of how things were at that moment: a device can be updated later, but its old events must not change.
-- device_id and session_id have no link to their tables for the same reason.
alter table auth.security_events
  add column session_id   uuid,
  add column device_id    uuid, -- empty when the browser had no device cookie yet
  add column platform     text check (platform in ('WEB', 'ANDROID', 'IOS')),
  add column manufacturer text check (char_length(manufacturer) <= 60),
  add column model        text check (char_length(model) <= 60),
  add column os           text check (char_length(os) <= 40),
  add column browser      text check (char_length(browser) <= 40),
  add column user_agent   text check (char_length(user_agent) <= 500),
  add column installed    boolean,
  add column app_version  text check (char_length(app_version) <= 20),
  add column app_build    text check (char_length(app_build) <= 20),
  add column country      text check (char_length(country) <= 60), -- a rough guess from the IP
  add column region       text check (char_length(region) <= 60),
  add column city         text check (char_length(city) <= 60);

alter table auth.security_events drop constraint security_events_action_check;
alter table auth.security_events add constraint security_events_action_check check (action in (
  'signed-up', 'email-verified', 'logged-in', 'new-device', 'login-refused', 'logged-out', 'session-ended', 'all-sessions-ended',
  'account-locked', 'password-reset', 'password-changed', 'email-sent', 'code-refused',
  'role-added', 'role-removed', 'role-changed', 'permission-changed', 'account-switched-off', 'account-switched-on'));

-- Nobody edits the log. Two exceptions: a deleted person's id is emptied, and rows older than a year can be deleted.
-- This stops mistakes and bugs. The owner of the database could still remove the rule itself.
create function auth.protect_security_events() returns trigger language plpgsql as $$
begin
  if tg_op = 'DELETE' then
    if old.happened_at < now() - interval '1 year' then return old; end if;
  elsif tg_op = 'UPDATE' then
    if to_jsonb(new) - 'user_id' - 'done_by' = to_jsonb(old) - 'user_id' - 'done_by'
      and (new.user_id is not distinct from old.user_id or (new.user_id is null and not exists (select from auth.users where user_id = old.user_id)))
      and (new.done_by is not distinct from old.done_by or (new.done_by is null and not exists (select from auth.users where user_id = old.done_by)))
    then return new; end if;
  end if;
  raise exception 'The security log can''t be changed';
end $$;
create trigger security_events_protected before update or delete on auth.security_events
  for each row execute function auth.protect_security_events();
create trigger security_events_not_emptied before truncate on auth.security_events
  for each statement execute function auth.protect_security_events();

insert into auth.permissions (permission_code, display_name, description, module)
  values ('USER_SWITCH_OFF', 'Switch people off and on', 'Stop someone from logging in, or let them in again', 'AUTH');
insert into auth.role_permissions (role_id, permission_id)
  select role_id, permission_id from auth.roles, auth.permissions where role_code = 'SUPER_ADMIN' and permission_code = 'USER_SWITCH_OFF';
