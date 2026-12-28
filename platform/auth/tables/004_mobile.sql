-- A mobile number, if the person gives one. The country code is inside it: +919876543210.
-- Nothing logs in with it yet.

alter table auth.users
  add column mobile text check (mobile ~ '^\+[1-9][0-9]{7,14}$'),
  add column mobile_verified_at timestamptz, -- empty means nobody has proved the number is theirs
  add constraint users_mobile_verified check (mobile_verified_at is null or mobile is not null);

-- Only a verified number belongs to one person. Otherwise anyone could type your number first and block you.
create unique index users_mobile on auth.users (mobile) where mobile_verified_at is not null;
