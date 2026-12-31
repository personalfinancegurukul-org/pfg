# Web app

Where people sign up, learn and see their progress, at `/learn`. Built with TanStack Start and Query. It saves nothing itself: it asks the backend through `/api`. The look is in `docs/standards.html`.

## Pages

| Address | File | Login? |
|---|---|---|
| `/learn/sign-up`, `/learn/log-in`, `/learn/forgot-password` | `src/routes/` | No |
| `/learn/copy#123456` | `src/routes/copy.tsx`: the “Copy code” button in our emails opens it | No |
| `/learn` (the road) | `src/routes/_in/index.tsx` | Yes |
| `/learn/lesson/ID` | `src/routes/_in/lesson.$slug.tsx` | Yes |
| `/learn/progress`, `/learn/profile`, `/learn/change-password` | `src/routes/_in/` | Yes |

A page in `routes/_in` sends people to log in first. That only guides them: the backend protects the data.

## Folders

| Where | What |
|---|---|
| `src/routes/` | One small file for each address. It only shows a feature |
| `src/features/NAME/` | One feature: its screens, styles and calls to the backend. Features never import each other |
| `src/components/` | What several features use: the menu (`LearnBar.tsx`) and the road (`road/`) |
| `src/lib/` | Small rules used in several places, such as points |
| `src/art/` | Drawings several pages use. From 900px, log in, sign up and forgot password stand on `street.svg` with `friends.svg`; phones keep `scene.svg` |
| `src/styles/learn.css` | The app's own basics. Colours and fonts come from `packages/brand` |

`src/routeTree.gen.ts` is made by the build: don't edit it.

## Lessons

- The words, numbers and answers are in `packages/content/src/modules`, not here. After a change there, run `python3 packages/content/sync.py`.
- A lesson can have a second, smaller title line: `subtitle`. On a phone only the first step and the road show it.
- When a video is ready, put its link in `video` and the name of our own cover in `picture` (1000 x 562, in `src/features/lesson/art/covers`). YouTube is asked for nothing until someone taps play.
- When a question changes, give it a new ID. Never reuse an old one: people’s answers are saved under it.
- A question can have a `clue`: a hint shown only when someone tries it again. “Try these again” asks only the questions missed in the latest try (`missedIn` in `Quiz.tsx`).
- Lesson 1's game is example news (`story/News.tsx`). The dominoes (`story/Chain.tsx`) are not in any lesson now.
- To open a lesson, add `"open": true` to it in its module's JSON.
- Steps: Watch, Practise, Quiz, Your numbers. `Lesson.tsx` puts them together; the games are in `story/`. Your numbers is a water tank (`tank/`: a guess first, then two amounts, then the answer), sliders (`TwoBars.tsx`) or a link to My Finance Check, whichever the lesson's JSON has. What people type there is never saved or sent. Meera's moods in `art/moods` come from the video puppet in `docs/design/source`.
- Every screen has a top, a middle and a bottom. The main button goes inside `<Bottom>`, and the layout is at the start of `lesson.css`. A test checks this.
- Money amounts people type stay on the screen. Never send or save them.

## Menu

The list is `PAGES` in `LearnBar.tsx`. A page without an address shows “Coming soon”. Home, the dashboard, is hidden until it is built.

## Build

`npm run build` writes the files to `dist/client`, then copies them to `dist/site/learn`, because Vercel keeps `/learn` in the address. The build tools must be in this folder's own `package.json`.
