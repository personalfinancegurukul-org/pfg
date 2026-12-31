# Clean-up

Written on 31 December 2026, to go on in a new session. Do one item at a time, and ask the user before deleting anything. When all is done, delete this file and its line in `TODO.md`.

## Where things stand
- The site is live at https://personalfinancegurukul.com with all three apps, and sign-up with a real email works. `master` is the only working branch.
- What to build next is in `TODO.md`, under "Now, before we invite people". This file is only about cleaning.

## Still to clean
- [ ] **Two stashes** (unfinished work saved in git, only on the user's computer). See them with `git stash list` and `git stash show -p "stash@{0}"`. Compare each with `master`, tell the user what is not there yet, and drop one only after a yes: a dropped stash is hard to get back.
  - `stash@{0}`: "WIP on master: 928c92f Add the folders of the Rule of 72 and SIP vs lump sum videos"
  - `stash@{1}`: "Jhamman road page work, before pull 27 Dec 2026"
- [ ] **`../pfg-app`** (174 MB): the backup from before 27 December 2026. Keep it until the live site has run well for a few weeks. Look for private files such as `.env` before deleting it.
- [ ] **New Year videos** in `docs/Lessons/Basic/Other/PFG_New_Year_Video` (about 64 MB): `new-year-video.mp4`, `new-year.mp4` and `new-year-opening.mp4`. Ask the teammate which are still needed. `TODO.md` says the final one is `videos/new-year/final/youtube.mp4`. Deleting them makes the folder smaller, but not git's history.
- [ ] **Old branches on GitHub**: `new-platform`, `nominee-guide` and `website-fixes`. On 31 December 2026 everything in them was in `master`; check again with `git rev-list --count master..origin/NAME` (it must say 0). The user deletes them on GitHub's Branches page.
- [ ] **`master-backup-2026-12-30`** (on GitHub and this computer): `master` before the big change. Keep it for a few weeks, then ask.
- [ ] **Unused code and pictures** in `apps/`: not checked properly yet. Many file names are put together in the code, so a plain search wrongly calls them unused. Check each one, then run `npm run check`.

## Keep
- `docs/design/v1` to `v9`, `docs/design/finance-check-play.html`, and the user's originals `docs/product-flow/overall_roadmap.html` and `module_phase_1.html`.
- Four branches on GitHub hold the teammate's work that isn't in `master`: `m01-1-video`, `worktree-catch-the-coin`, `worktree-how-we-help-script` and `worktree-m01-1-economy-script`. Ask the teammate about them.

## Done on 31 December 2026
- Deleted `Jhamman-TODO.md`, `Akash-TODO.md` (its ideas are in `TODO.md` under Videos), `netlify.toml` and `apps/website/vercel.json`.
- Moved `docs/roadmap/module-1.1.csv` to the Mac's Trash as `pfg-module-1.1.csv`. It was never in git.
- Removed the branches `new-platform` and `learning-content` on this computer, and the old working copy `.claude/worktrees/learning-content` (378 MB).
- Sorted `TODO.md`, and took old folders out of `CLAUDE.md`, `docs/architecture.html` and the HLD.
