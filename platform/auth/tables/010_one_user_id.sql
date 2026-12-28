-- One id for each person: user_id is now the random uuid that used to be public_id, in auth and in every other module.
-- Older files say public_id: that is this id. Existing people keep the uuid that other modules saved.
-- Roles and permissions keep their numbers.

create function auth.uuid_of(old bigint) returns uuid language sql stable as 'select public_id from auth.users where user_id = old';

alter table auth.one_time_codes  drop constraint one_time_codes_user_id_fkey;
alter table auth.linked_accounts drop constraint linked_accounts_user_id_fkey;
alter table auth.sessions        drop constraint sessions_user_id_device_id_fkey, drop constraint sessions_user_id_fkey;
alter table auth.user_devices    drop constraint user_devices_user_id_fkey;
alter table auth.security_events drop constraint security_events_user_id_fkey, drop constraint security_events_done_by_fkey;

alter table auth.one_time_codes  alter column user_id type uuid using auth.uuid_of(user_id);
alter table auth.linked_accounts alter column user_id type uuid using auth.uuid_of(user_id);
alter table auth.sessions        alter column user_id type uuid using auth.uuid_of(user_id);
alter table auth.user_devices    alter column user_id type uuid using auth.uuid_of(user_id);
alter table auth.security_events alter column user_id type uuid using auth.uuid_of(user_id), alter column done_by type uuid using auth.uuid_of(done_by);
drop function auth.uuid_of(bigint);

alter table auth.users alter column user_id drop identity;
alter table auth.users alter column user_id type uuid using public_id;
alter table auth.users alter column user_id set default gen_random_uuid(), drop column public_id;

alter table auth.one_time_codes  add constraint one_time_codes_user_id_fkey  foreign key (user_id) references auth.users (user_id) on delete cascade;
alter table auth.linked_accounts add constraint linked_accounts_user_id_fkey foreign key (user_id) references auth.users (user_id) on delete cascade;
alter table auth.user_devices    add constraint user_devices_user_id_fkey    foreign key (user_id) references auth.users (user_id) on delete cascade;
alter table auth.sessions
  add constraint sessions_user_id_fkey           foreign key (user_id) references auth.users (user_id) on delete cascade,
  add constraint sessions_user_id_device_id_fkey foreign key (user_id, device_id) references auth.user_devices (user_id, device_id) on delete cascade;
alter table auth.security_events
  add constraint security_events_user_id_fkey foreign key (user_id) references auth.users (user_id) on delete set null,
  add constraint security_events_done_by_fkey foreign key (done_by) references auth.users (user_id) on delete set null;
