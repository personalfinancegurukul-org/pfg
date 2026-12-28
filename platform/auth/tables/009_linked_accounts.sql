-- A clearer name: this table links a person to an outside account, such as Google. It is not a list of logins; that is sessions.
alter table auth.user_logins rename to linked_accounts;
alter table auth.linked_accounts rename constraint user_logins_pkey to linked_accounts_pkey;
alter table auth.linked_accounts rename constraint user_logins_user_id_provider_key to linked_accounts_user_id_provider_key;
alter table auth.linked_accounts rename constraint user_logins_provider_check to linked_accounts_provider_check;
alter table auth.linked_accounts rename constraint user_logins_user_id_fkey to linked_accounts_user_id_fkey;
