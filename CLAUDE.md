# Lab Log: notes for Claude

The whole app is `index.html`: one file with no build step. Roadmap data comes from `data/roadmap.json` and is copied into the `PHASES`, `ROLES`, `SKILLS`, `IDEAS`, `GOAL_SUGG` and `RANKS` constants in the page.

## Every change ships to both places

1. Edit `index.html`. Bump `APP_VERSION` and add a line to `CHANGELOG.md`. Run `node tests/run.js` (CI runs it too) and add a test when you change a rule.
2. Commit and push to `main`. GitHub Actions deploys the public web version to GitHub Pages.
3. Publish the same `index.html` to the owner's private Claude artifact "Lab Log" with `publish_files`. That copy syncs to the owner's Claude account.

If a change adds a page capability (db, sample, downloads, desktop and so on), declare it on the artifact before publishing.

## Data rules

- Keep the db document shapes backward compatible: `entries/*`, `projects/*`, `apps/*`, `goals/*`, plus `progress/{settings,roadmap,career,quiz}`. Old session types are mapped through `TYPE_ALIAS`.
- Keep milestone and skill ids stable, so ticked progress carries over.
- Optional settings fields: `busy` (busy seasons, `[{from, to, min, how}]`), `fresh` (`{date, done}`), `showAll` (focus view off). Old settings without them must keep loading.
- Optional since v3.22: `settings.qs` (`{done:{lessonId:date}, cur}`, quick lessons; keep the `STARTS` ids stable) and `settings.backAt` (last day the restart screen was answered).
- Lab checker input (`LC`) stays in memory. Never save pasted output or screenshots.
- `tests/run.js` reaches the app's state through `window.__labTest`, which only exists when the test runner sets it before load.
- Never commit the owner's real log data. The one exception is `data/journey.json`: the owner exports it from the Journey view and uploads it on purpose, and the public page reads it. Leave it as it is, and never generate it yourself.
- Outside Claude, the page shows the read-only journey (`renderPublic`). The browser-only tracker is at `?app`.
- Screenshots in `docs/` use sample data only.
