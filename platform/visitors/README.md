# Visitors

Which browser came, what it did, and what the person agreed to, for any application. It knows nothing about PFG and runs inside an application's backend, like `platform/auth`.

PFG connects it in `apps/backend/src/modules/visitors` and `apps/website/lib/visitors.ts`. PFG's own visit count (`modules/tracking`) still runs. See "Still to do".

## What it can and can't know

| ID | Means | Made by |
|---|---|---|
| `visitor_id` | One browser. Not a person: Safari and Brave on one computer are two visitors, and a family can share one | Backend, after a yes |
| `visit_id` | One visit. Ends after 30 quiet minutes, or when another person logs in | Backend |
| `user_id` | The person, from the application's login. Kept on the visit, never on the visitor, because browsers are shared | Application |
| `page_id`, `event_id` | One opened page, one thing that happened | Browser |

The browser never makes or sends a visit ID. There is no fingerprinting: `profile_hash` only saves space.

## Folders

| Path | What it does |
|---|---|
| `src/index.ts` | The front door, `createVisitors()`. Applications import only this |
| `src/settings.ts` | What the application passes in |
| `src/consent` | Yes, no, and changing your mind |
| `src/visits` | Addresses, reading requests safely, visits and events |
| `src/ip` | Empties old IPs, and scrambles the keys that stop double counting |
| `src/limit` | How many requests one IP may send |
| `src/place` | Country, state and city from ipgeolocation.io |
| `src/config` | Live settings |
| `tables`, `tests` | Six tables in the schema `platform_visitors`; tests that need no Docker or internet |

## Use it

```ts
import { createIpgeolocation, createVisitors } from '@platform/visitors'

const visitors = createVisitors({
  product: 'shop',
  origin: 'https://shop.example.com',
  secret: process.env.VISITORS_SECRET!, // at least 32 characters, not the login's secret
  database,
  saveIp: true, // the IP as it is. false: not saved
  events: {
    page_view: { from: 'frontend', oncePerPage: true },
    video_progress: { from: 'frontend', properties: ['lesson_id', 'percent'] },
    signup_completed: { from: 'backend', properties: ['method'] },
  },
  clientIp, placeOf, userIdOf, finishLater,
  lookUpPlace: createIpgeolocation({ apiKey: process.env.IPGEO_KEY! }),
})
app.route('/visitors', visitors.routes)
await visitors.record({ name: 'signup_completed', once: user.id, properties: { method: 'email' } }, c)
```

| Address | What it does |
|---|---|
| `GET /config` | The live settings |
| `POST /consent` | `{ agreed, policy_version }`. A yes sets the cookie, a no removes it |
| `POST /pulse` | `{ data }`: the JSON `{ config_version, profile, visit, events }` in base64 (UTF-8). Base64 isn't encryption: HTTPS protects it on the way. Answers `{ accepted, config }`. The browser forgets the accepted events and tries the others again. 403 `no-consent`: ask first |

| Function | What it does |
|---|---|
| `record(event, c?)` | Saves something the backend knows is true. With `once`, it counts one time. With `userId`, the visit is linked to that person at once: use it during a login, when the request has no login cookie yet. Without a yes it is saved with no visit |
| `forgetUser(userId)` | Call it when an account is deleted |
| `newestVisits(most)` | The newest visits with their events, and the IP |
| `deleteIps(olderThanDays)` | Empties the IP of old visits. It can't be undone |
| `changeConfig({...})` | `tracking_enabled`, `allowed_events`, `batch_size`, `flush_seconds`. Works within about 30 seconds, without a release |

The application must check who may call the last three.

## Turn tracking on or off, without a deploy

Run this in Supabase's SQL Editor: `false` turns it off, `true` turns it on.

```sql
insert into platform_visitors.tracking_config (product, settings)
values ('pfg', '{"tracking_enabled": false}')
on conflict (product) do update
set settings = tracking_config.settings || excluded.settings,
    version = tracking_config.version + 1,
    updated_at = now();
```

- **Check it** after about 30 seconds at `/api/v1/visitors/config`, which shows `tracking_enabled` and `version`.
- Always change it this way: browsers notice a change only when `version` goes up. `0` means nothing was ever changed.
- After turning it on, pages that were already open start again only after a refresh.
- What happens while it is off isn't saved, and can't be recovered. The website and login aren't affected.
- To switch everything off for longer, take `VISITORS_SECRET` out of Vercel and deploy again.

To see the newest visits:

```sql
select v.started_at, v.country, v.region, v.city, v.place_source, v.ip, v.user_id is not null as logged_in,
       d.device_type, d.os, d.browser,
       (select string_agg(e.name || ' ' || coalesce(e.path, ''), ', ' order by e.occurred_at) from platform_visitors.events e where e.visit_id = v.visit_id) as events
from platform_visitors.visits v left join platform_visitors.device_profiles d using (device_profile_id)
order by v.started_at desc limit 20;
```

## Country, state and city

1. The hosting's answer (`placeOf`) is used if it has all three.
2. If not, `lookUpPlace` runs after the reply, so nobody waits. It looks in memory (a `Map`) first and calls ipgeolocation.io v3 only for an IP it doesn't know.
3. If that fails, the visit is saved all the same, and `place_source` says why.

| `place_source` | Means |
|---|---|
| `hosting` | The place came from the hosting, such as Vercel |
| `lookup` | It came from ipgeolocation.io |
| `error` | The lookup failed: no answer, a wrong key, or today's free calls are used up. The reason is in the backend's log. A country that is there came from the hosting |
| `unidentified` | Nobody knows the place, such as a home address, or there is no lookup |

Country, state and city stay empty then, never the word “Error”, so that counts by city stay right.

The memory holds 5,000 IPs for 24 hours. **Each running copy of the backend has its own, and it is empty after a restart**, so on Vercel the same IP is sometimes asked again. The free plan has 1,000 credits a day. After a 429 that copy stops asking until midnight UTC. Home addresses such as 127.0.0.1 are never sent.

This gives the visitor's IP to another company, which `platform/auth` doesn't allow for logins. Here it was the user's choice (1 January 2027).

## Rules

1. With `consent: 'ask'`, the normal setting, nothing about a browser is saved before a yes, except the answer itself. **PFG uses `assumed`**: everyone is counted without being asked. No consent record is written then, because nobody agreed.
2. The cookie is random and `HttpOnly`. The database holds only its SHA-256 hash.
3. Everything from a browser is untrusted: only known keys are kept, never the part of an address after `?` or `#`, except `ref` (the code of a link), `utm_` values and ad click IDs. `utm_source`, `utm_medium` and `utm_campaign` have their own columns. The rest, whatever their names, go in the JSON column `info`, under `attribution`, if they are simple codes (at most 8 unknown names, no emails or phone numbers).
4. Never money amounts, typed words, passwords, tokens or coordinates. An event carries only the properties on its list.
5. Sign-ups and finished courses are `backend` events. A browser can't claim one.
6. The database stops duplicates (`product` with `dedupe_key`). The browser only reduces them. An event with `oncePerPage` is saved once for each `page_id` in a visit: the browser keeps a page's `page_id` in `localStorage` until it is unused for 30 minutes, so refreshes, new tabs and coming back are one `page_view` and one `page_leave` with the total time.
7. Keys stay in the environment, never in code, logs or the browser.
8. If `secret` changes, old `once` events could be counted again.
9. One IP may send 300 requests a minute (`requestsPerMinute`; PFG reads it from `VISITORS_REQUESTS_PER_MINUTE`), then gets 429 and `retry-after`. The count is in memory (the user, 2 January 2027), so each copy of the backend counts alone: it slows a flood down, but isn't exact. No IP is saved for this.
10. The IP of a visit is saved as it is, in `ip`. It is personal data: never show it in a browser.

## Cleaning up

By hand for now, once a month. IPs stay: PFG keeps them with no end date (the user, 2 January 2027), so don't run `deleteIps()` without a yes. Suggested: delete `page_view` and `video_progress` events after 90 days. Keep sign-up and course events, because their `dedupe_key` stops them from being counted twice.

## Still to do

- [ ] **After the release with `002_plain_ip.sql` is live:** add `003_remove_old_ips.sql` with `alter table platform_visitors.visits drop column ip_encrypted, drop column ip_hash;`, and take the two columns out of the test. Not before: the code that is live now still writes `ip_hash`.
- [ ] **Urgent, as it is live without this (the user, 2 January 2027):** the privacy page names the cookie, the IP, the link to the account and ipgeolocation.io, and the user approves the words.
- [ ] A lawyer confirms that PFG may count people without asking (`consent: 'assumed'`). India's data protection law (DPDP Act) is built on a clear yes. If not, use `ask` and add the question.
- [ ] A way to say no, such as a switch on the privacy page: send `{ agreed: false }` to `/consent`, and save `no` as `pfg-visitors` in `localStorage`, so the browser stops sending.
- [ ] Decide if page views in the web app (`/learn`) are needed. Now it has only sign-up, login, logout and lesson events.
- [ ] Call `forgetUser()` when an account is deleted.
- [ ] If a real flood ever comes, add a rate limit in Vercel's Firewall too: it stops requests before they reach the backend.
- [ ] Compare the numbers with `modules/tracking`, then retire that one.
- [ ] Decide what happens to old visits when someone changes yes to no. Now they stay, and the browser can't be recognised again.
