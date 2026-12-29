# Learning journey: high-level design

Status: **draft, waiting for approval** (29 December 2026). Nothing here is built, except login and the parts marked "exists".

## 1. What we want

- A learner sees one road: 6 levels, 48 modules, 397 topics.
- After the finance check, they can save a **personal plan**: the same modules, with the most useful ones first.
- Without the check, or if they prefer it, they follow the **standard road**.
- Nothing is locked. They can open any module at any time.

Not in this version: editing the plan by hand, AI recommendations, reminders, leaderboards, admin screens.

## 2. The parts

![The parts](1-parts.png)

```mermaid
flowchart TB
  subgraph browser["In the browser"]
    check["Finance check<br/>works out the findings"]
    learn["Learn page<br/>plan or standard road"]
    lesson["Lesson and quiz pages"]
  end
  subgraph content["Files, the same for everyone"]
    road["packages/content<br/>levels, modules, lessons, quizzes<br/>finding → module list"]
  end
  subgraph backend["Backend, /api/v1"]
    auth["auth (exists)<br/>who is this?"]
    profile["profile<br/>18+ and privacy agreement"]
    plan["plan (new)<br/>findings and module order"]
    progress["progress<br/>lessons done, quiz scores"]
  end
  db[("Postgres<br/>one schema for each module")]
  check -- "findings only, no amounts" --> plan
  learn --> plan
  learn --> progress
  lesson --> progress
  road -.-> learn
  road -.-> lesson
  road -.-> plan
  road -.-> progress
  auth --> db
  profile --> db
  plan --> db
  progress --> db
```

| Part | Its one job | Doesn't know about |
|---|---|---|
| `packages/content` | What we teach, and which finding leads to which module | Users |
| `auth` | Who the person is | Money, lessons |
| `profile` | 18+ and privacy agreement, money style | Lessons |
| `plan` | The order of modules for one person | What they finished |
| `progress` | What one person finished | The plan |

`plan` and `progress` never call each other. The Learn page asks both and puts the answers together, so changing one doesn't break the other.

## 3. From the finance check to a plan

![The flow](2-flow.png)

```mermaid
sequenceDiagram
  actor P as Person
  participant W as Finance check (browser)
  participant A as auth
  participant R as profile
  participant L as plan
  participant G as progress
  P->>W: Answers the questions
  W->>W: Works out the findings
  W->>P: Shows the result
  P->>W: Taps "Save and make my plan"
  opt Not logged in
    W->>A: Sign up or log in
    A-->>W: Logged in
  end
  opt Not agreed yet
    W->>R: 18+ and privacy agreement
  end
  W->>L: Sends the findings, without amounts
  L->>L: Checks them, orders the modules, saves
  L-->>P: Personal plan
  P->>L: Opens Learn: what is my order?
  P->>G: Opens Learn: what have I finished?
```

If the person doesn't save, nothing leaves the browser, as today. While they sign up, the findings (never the answers) wait in that browser tab and are removed once saved.

## 4. How the order is made

1. Take the findings marked `fix-first`, then those marked `needs-care`. Findings marked `good` add nothing.
2. Within each group, use the finance check's own order: month, card, emergency, health, life, loans, goals, invest, work, nominee.
3. Turn each finding into its module, and show each module once.
4. After these, the standard road continues in its usual order.

| Finding | Module | Level |
|---|---|---|
| `month` | Where does your salary go? | Home |
| `card`, `loans` | Understand debt and borrowing | Home |
| `emergency` | Build your emergency fund | Home |
| `health` | Understand health insurance | The Shelter |
| `life` | Understand life insurance | The Shelter |
| `work` | Understand personal accident and disability protection | The Shelter |
| `goals` | Set financial goals | Family House |
| `nominee` | Understand estate and succession planning | Family House |
| `invest` | Understand the investment landscape | Bank Street |

Example: card `fix-first`, emergency `fix-first`, month `needs-care`, loans `needs-care` gives **debt → emergency fund → salary → the standard road**.

These are fixed rules, not AI: we can explain every suggestion ("because your card bill is growing"). Taking the check again makes a new plan; finished lessons stay finished.

## 5. Data

![The tables](3-tables.png)

```mermaid
erDiagram
  finance_checks ||--o{ plans : "made from"
  plans ||--o{ plan_modules : "has"
  finance_checks {
    uuid check_id PK
    uuid user_id
    jsonb findings "finding and status, no amounts"
    smallint rules_version
    timestamptz taken_at
  }
  plans {
    uuid user_id PK "one plan each"
    text path "personal or standard"
    uuid check_id FK
    timestamptz updated_at
  }
  plan_modules {
    uuid user_id PK, FK
    smallint position PK
    text module_id "from packages/content"
    text_array reasons "the findings behind it"
  }
  lesson_progress {
    uuid user_id PK
    text lesson_id PK "from packages/content"
    smallint step
    timestamptz started_at
    timestamptz finished_at
    timestamptz updated_at
  }
  quiz_attempts {
    uuid id PK
    uuid user_id
    text quiz_id "from packages/content"
    smallint correct
    smallint questions
    timestamptz submitted_at
  }
```

- `plan` gets its own schema, `pfg_plan`, with the first three tables. `lesson_progress` and `quiz_attempts` exist in `pfg_progress`.
- `user_id` comes from auth, with no database link between modules.
- No row in `plans` means the standard road. Only the personal modules are saved; the rest comes from the files.
- "Module done", percent and next lesson are worked out, never saved.
- Levels, modules and lessons are files with permanent IDs, such as `emergency-fund` and `emergency-fund-01`. Text may change; an ID never does. Move them to tables only if an admin screen must edit them.

## 6. Addresses

All need login, and only ever return the person's own data.

| Address | Does |
|---|---|
| `POST /api/v1/profile/agreement` | Saves 18+ and the privacy version |
| `POST /api/v1/plan/checks` | Takes the findings, saves them and answers with the plan |
| `GET /api/v1/plan` | The path and the ordered modules with reasons |
| `PUT /api/v1/plan/path` | Switches between `personal` and `standard` |
| `GET /api/v1/progress` | Lessons done and best quiz scores |
| `PUT /api/v1/progress/lessons/:lessonId` | Saves the step, or finishes the lesson |
| `POST /api/v1/progress/quizzes/:quizId/attempts` | Marks the answers and saves the score (70% passes) |

## 7. Safety and privacy

- Salary, loans, savings and other amounts never reach the backend. It accepts only known findings and the three statuses, and refuses anything else.
- Findings still say something private about a person: they are never put in logs, tracking or emails.
- Saving needs a clear button and new privacy text. Today's text says answers aren't saved.
- Deleting an account must also clear `plan` and `progress`.
- The backend marks quizzes; a score from the browser is never trusted.
- Every page says "For learning only. Not investment advice."

## 8. Build order

Each step is tried by the user before the next one starts.

1. Permanent IDs, and the Learn page with the standard road.
2. Save 18+ and the privacy agreement.
3. Bring the finance check into `apps/website-new`. It is only on the old website today, which can't share a login with the new app.
4. `plan` tables and addresses, then "Save and make my plan".
5. Lesson pages, lesson progress and quizzes.

Before launch: a finance expert checks the finance check's rules, the new privacy text is approved, and lessons are written for the 9 modules above (70 of the 397 topics). Unwritten lessons say "coming soon".

## 9. To decide

| Question | Suggestion |
|---|---|
| Is one lesson one topic? | No: a module has its own short list of lessons, and each lesson names the topics it covers. "Where does your salary go?" is planned as 5 lessons for 6 topics. |
| Keep old finance checks? | Yes, so people can later see what improved. They go when the account is deleted. |
| Which path after saving a check? | Personal, with a switch to standard on the Learn page. |
