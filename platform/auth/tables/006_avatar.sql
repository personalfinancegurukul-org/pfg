-- The person's picture and the colour behind it. Both empty: show the first letter of their name.

alter table auth.users
  -- Where the picture is, never the picture itself: /avatars/3.svg or https://...
  add column avatar text check (avatar ~ '^(https://|/)[A-Za-z0-9][^[:space:]"''<>\\]*$' and char_length(avatar) <= 500),
  add column avatar_background text check (avatar_background ~ '^#[0-9a-f]{6}$'); -- such as #0b7f79
