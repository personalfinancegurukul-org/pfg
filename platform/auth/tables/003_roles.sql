-- Roles and permissions, kept in tables so admins can change them without a release.
-- A user has one role, or none. A role has many permissions. A permission can be in many roles, or in none.
-- The codes are what the backend checks, so they never change. The display names can.
-- Switch off with is_active; don't delete.

create table auth.roles (
  role_id      bigint generated always as identity primary key,
  role_code    varchar(100) not null unique check (role_code ~ '^[A-Z][A-Z0-9_]*$'), -- such as MANAGER
  display_name varchar(150) not null check (btrim(display_name) <> ''),
  description  text,
  is_active    boolean not null default true, -- false: its users lose what it allows
  created_at   timestamptz not null default now(),
  updated_at   timestamptz
);

create table auth.permissions (
  permission_id   bigint generated always as identity primary key,
  permission_code varchar(100) not null unique check (permission_code ~ '^[A-Z][A-Z0-9_]*$'), -- such as REPORT_EXPORT
  display_name    varchar(150) not null check (btrim(display_name) <> ''),
  description     text,
  module          varchar(100), -- the part of the application it belongs to
  is_active       boolean not null default true, -- false: nobody has it, whatever their role
  created_at      timestamptz not null default now(),
  updated_at      timestamptz
);

create table auth.role_permissions (
  id            bigint generated always as identity primary key,
  role_id       bigint not null references auth.roles (role_id),
  permission_id bigint not null references auth.permissions (permission_id),
  created_at    timestamptz not null default now(),
  unique (role_id, permission_id)
);
create index role_permissions_by_permission on auth.role_permissions (permission_id);

alter table auth.users add column role_id bigint references auth.roles (role_id); -- empty for an ordinary user
create index users_by_role on auth.users (role_id) where role_id is not null;

-- users.role_id replaces this table. Stop instead of losing roles someone already has.
do $$ begin
  if exists (select from auth.user_roles) then raise exception 'auth.user_roles is not empty: move its roles to users.role_id first'; end if;
end $$;
drop table auth.user_roles;

alter table auth.security_events drop constraint security_events_action_check;
alter table auth.security_events add constraint security_events_action_check check (action in (
  'signed-up', 'email-verified', 'logged-in', 'login-refused', 'logged-out', 'all-sessions-ended',
  'account-locked', 'password-reset', 'email-sent', 'code-refused',
  'role-added', 'role-removed', 'role-changed', 'permission-changed', 'account-switched-off', 'account-switched-on'));

-- What auth itself needs, so somebody can manage the rest. Each application adds its own roles and permissions.
insert into auth.permissions (permission_code, display_name, description, module) values
  ('ROLE_VIEW', 'View roles', 'See roles, permissions and who has them', 'AUTH'),
  ('ROLE_MANAGE', 'Manage roles', 'Create and change roles and permissions. Whoever has this can give themselves anything', 'AUTH'),
  ('USER_ROLE_ASSIGN', 'Assign roles', 'Give people a role that allows no more than their own', 'AUTH');
insert into auth.roles (role_code, display_name, description) values ('SUPER_ADMIN', 'Super Administrator', 'Manages roles and permissions');
insert into auth.role_permissions (role_id, permission_id) select role_id, permission_id from auth.roles, auth.permissions;
