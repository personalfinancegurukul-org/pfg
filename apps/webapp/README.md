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
| `src/styles/learn.css` | The app's own basics. Colours and fonts come from `packages/brand` |

`src/routeTree.gen.ts` is made by the build: don't edit it.

## Lessons

- The words, numbers and answers are in `packages/content/src/modules`, not here. After a change there, run `python3 packages/content/sync.py`.
- To open a lesson, add `"open": true` to it in its module's JSON.
- Steps: Watch, Practise, Quiz, Your numbers. `Lesson.tsx` puts them together; the games are in `story/`.
- Every screen has a top, a middle and a bottom. The main button goes inside `<Bottom>`, and the layout is at the start of `lesson.css`. A test checks this.
- Money amounts people type stay on the screen. Never send or save them.

## Menu

The list is `PAGES` in `LearnBar.tsx`. A page without an address shows “Coming soon”. Home, the dashboard, is hidden until it is built.

## Build

`npm run build` writes the files to `dist/client`, then copies them to `dist/site/learn`, because Vercel keeps `/learn` in the address. The build tools must be in this folder's own `package.json`.
