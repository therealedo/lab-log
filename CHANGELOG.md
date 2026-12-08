# Changelog

## 3.1.0 · 2026-12-08
- Public journey page: the GitHub Pages address now shows a read-only Journey for recruiters instead of an empty tracker. It is built only from `data/journey.json`, which you export from the Journey view in the Claude version and upload to the repo. Notes, next steps, quiz cards and job applications are never exported. The browser-only tracker moved to `?app`.

## 3.0.0 · 2026-12-08
- Platform-agnostic logging: any platform as free text with suggestions, neutral session types, old types mapped automatically.
- New 5-phase roadmap (38 milestones) from research on entry-level hiring: foundations, defend and assess, get hired, offensive core, pentester transition. Exit criteria, suggested resources and CV-proof milestones.
- Optional goals (certifications, a job, a skill) that give XP but never gate a phase.
- Journey view: stats, time per skill, dated timeline, resume bullets, `journey.md` export.
- Activity calendar rebuilt: month and weekday labels, visible empty days, tap a day to see its sessions.
- Content centered on wide screens; JSON backup and restore; browser-only mode for the web version.
- GitHub Pages deployment on every push to `main`.

## 2.0.0 · 2026-12-08
- Rebuilt as an app: tab navigation, phone bottom bar, floating log button, first-run setup.
- Daily quests, streak freezes, reward screen after logging, level and badge progress on the home screen.
- Claude-generated "harder question" mode in the recall drill.
- Installable as a desktop app with its own icon, streak badge and study-time reminders.

## 1.0.0 · 2026-12-07
- First version: session log, 16-week activity grid, weekly goal, roadmap checklist and weekly report.
