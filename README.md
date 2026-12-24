# Lab Log

**A gamified study tracker I built to run my own path into cybersecurity.** Log a session in seconds, protect a streak, clear daily quests, drill your own notes as flashcards, follow a skills roadmap, and turn all of it into CV material automatically.

**[See my journey](https://therealedo.github.io/lab-log/)** · [Try the tracker](https://therealedo.github.io/lab-log/?app) · [Changelog](CHANGELOG.md) · [Roadmap data](data/roadmap.json)

![Today screen: mission card, streak flame, daily quests and level](docs/today.png)

## Why I built it

I work full time and I have started learning security several times, then dropped it. I didn't lack resources. I lacked a system that kept me coming back on the bad days. Lab Log is that system. It is built around three ideas:

1. **Never zero.** Ten minutes counts. Logging takes under 30 seconds, rest days never break the streak, and every 7-day run earns a streak freeze for the day life gets in the way.
2. **Proof over certificates.** The roadmap is a list of skills to show and pieces to publish, not courses to finish. Any platform counts: HTB, TryHackMe, PortSwigger, a book, a home lab.
3. **The log is the CV.** Every session, solved lab, milestone and shipped project feeds a proof-first Career page. It helps write up sessions for GitHub, and writes resume bullets and a Markdown timeline from real data.

## Features

| Area | What it does |
|---|---|
| **Quick log** | Minute presets, a pre-filled current focus, one "what I learned" line. Details such as platform, lab difficulty, hints used and next step are optional. Press `N` anywhere to log. |
| **Start 10 minutes** | One button on Today opens a short lesson with commands to try, then logs it. Seven Linux lessons are built in and need no AI. After those, your AI writes one for the next check on your path. After a week or more away, a welcome-back screen offers a short lesson, a fresh start date or a lighter plan. |
| **Lab checker** | Paste terminal output or add screenshots, and your AI says whether it shows the skill, with one hint at a time. The answer comes only if you ask. Nothing you paste is saved in Lab Log. |
| **Habit loop** | A streak on your chosen study days that a missed day only cracks until your next session, a weekly streak for hitting your goal, streak freezes, a planned pause, an if-then study plan, 3 daily quests (log, note, and a third quest that rotates every week) with a bonus for clearing all 3, XP levels and 22 badges. Six ranks that unlock only when you finish a roadmap phase. A reward screen after every log. |
| **Recall drill** | Claude turns each note into a specific question. Cards come back after 1, 3, 7, 16 and 35 days, a miss starts a card over, and the drill ends at "Done for today". An optional "harder question" mode asks Claude for a scenario question from one of your notes, set in your first target role, with a hint before the answer. |
| **Roadmap** | 5 phases from foundations to a first job and on to pentesting. 51 required milestones plus 9 optional breadth topics, each with a "Learn this topic" panel (our own explanation, free resources, and AI Explain, Teach me, Quiz me and Check my lab), plus a "done when you can" checklist, minimum practice (hours over study days) and proof before it can be ticked. Auto-counters fed by the log, and a phase exit check: a hands-on challenge plus an 8-question oral exam from a rotating bank. Certifications are optional goals, never gates. |
| **Study chat** | A Chat tab with a study coach that knows your path and current milestone. Chats are saved so you can pick them up later, your Teach me courses are listed there with progress, and you can choose the model: Sonnet 5.6 for chat and Opus 5.6 for writing courses by default. |
| **Job readiness** | 3 realistic entry roles, each scored only from skills with proof attached (a logged session, a writeup, a project or a link). Finishing a milestone suggests the skills it covers. A portfolio list and an application pipeline from Saved to Offer, with applied dates, follow-up reminders and notes. |
| **Interview prep** | Mock interviews run by Claude from your own projects and notes, with feedback after each answer, or from a built-in question bank that you grade yourself. 20 common questions to answer out loud, a story bank with 90-second and 5-minute versions and a timer, and an oral exam at the end of each roadmap phase. |
| **Writeups** | Turn a session or milestone into a short writeup. Claude drafts it from your notes, you edit it and publish it on GitHub. |
| **Career** | Proof first: published writeups, shipped projects and proof milestones with links, then hours, time per skill and a dated timeline. Copy resume bullets, or export `journey.md`. |
| **Public page** | The web address shows a read-only copy of my Career page. It is built only from `data/journey.json`, a file I export from the Career page and upload to this repo. Notes, next steps, quiz cards and applications are never in it. Delete the file to take the page down. |
| **Bring your own AI** | Inside Claude, the AI features use Claude directly. On the web version, anyone can connect their own AI in Me → Settings: Claude with an Anthropic API key, OpenAI, OpenRouter, a local model (Ollama or LM Studio) or any OpenAI-compatible service. The key is held in memory, or saved only encrypted under a passphrase, and never goes into the log or backups. Without one, every feature falls back to a manual version. See [Security](#security). |
| **Your data** | Cloud sync when opened inside Claude. A browser-only tracker at `?app` on the web version. One-click JSON backup and restore either way. |

<p align="center"><img src="docs/path-map-desktop.png" width="70%" alt="Path map: zones as circuit boards with hex milestone nodes, a side-quest branch and a firewall gate"> <img src="docs/path-map-phone.png" width="22%" alt="Path map on a phone"></p>
<p align="center"><img src="docs/roadmap.png" width="49%" alt="Roadmap with phases, exit criteria and CV proof milestones"> <img src="docs/journey.png" width="49%" alt="Journey page with stats, skills practiced and timeline"></p>
<p align="center"><img src="docs/history.png" width="49%" alt="16-week activity calendar"> <img src="docs/mobile.png" width="22%" alt="Phone layout with bottom tab bar"></p>

## How it works

- **One file, no build step.** `index.html` is plain HTML, CSS and JavaScript with no framework and no dependencies beyond Google Fonts. Every derived number, including streaks, freezes, XP, levels, badges, readiness and the journey timeline, is computed from the raw log on every render, so it can never drift out of sync with the data.
- **A storage adapter, two backends.** The app talks to a small document-store interface (`collection().doc().set()`, `onSnapshot`).
  - Inside Claude, that interface is the artifact database, so data syncs to my account, and Claude can read my log for weekly check-ins.
  - On GitHub Pages, the main address shows the read-only journey from `data/journey.json`. At `?app`, the same interface is backed by `localStorage`, so the tracker works for anyone with no server.
  - AI goes through one adapter the same way: the Claude bridge inside Claude, the visitor's own provider (called straight from their browser) on the web, or nothing, in which case each feature shows its manual version.
- **Desktop app.** Inside the Claude desktop app it can be installed with its own window and icon. It draws its own dock icon on a canvas, shows the streak as a badge, and can send a study-time reminder.
- **Data-driven roadmap.** Phases, milestones, roles, skills and suggested goals live in [`data/roadmap.json`](data/roadmap.json) and are built into the page with [`tools/sync-data.py`](tools/sync-data.py). Changing the plan is a data change, not a code change.
- **Safe rendering.** Everything that comes from stored data is escaped before it touches the DOM. Links are only rendered for `https://` URLs.

## Deployment

Every push to `main` runs [`.github/workflows/pages.yml`](.github/workflows/pages.yml), which publishes the web version to GitHub Pages. The private, synced copy I use day to day is published from the same `index.html`, so both always run the same version (shown in the sidebar as `vX.Y.Z`).

## Tests

[`tests/run.js`](tests/run.js) opens the app in headless Chromium with a fake Claude database and a fixed clock, then checks the rules that are easy to break: the streak, repairs and freezes, planned pauses, busy season, fresh start, daily quests, XP, milestone locks, the pace forecast and focus view. [`.github/workflows/tests.yml`](.github/workflows/tests.yml) runs it on every push and pull request.

```bash
npm install --no-save playwright && npx playwright install chromium
node tests/run.js
```

## Run it locally

```bash
git clone https://github.com/therealedo/lab-log.git
cd lab-log
python3 -m http.server 8000   # then open http://localhost:8000/?app (or / for the public journey view)
```

## Security

The web version lets visitors use their own AI key, so it is built to keep that key away from anything but the provider they chose.

- **No readable key at rest.** By default the key lives only in the tab's memory and is gone on close or reload. "Remember on this device" saves only AES-256-GCM ciphertext, encrypted with a key derived from the visitor's passphrase (PBKDF2-SHA256, 600,000 iterations, random salt, passphrase of at least 12 characters). The provider, address and model are bound to the ciphertext as authenticated data. v3.9.0 briefly stored keys in plain text; v3.9.1 deletes that copy the first time it loads.
- **Never in your data.** The key is not written to the log, backups or the public journey page, and requests go straight to the provider with no cookies and no referrer.
- **Content Security Policy.** The GitHub Pages deploy adds a strict CSP ([`tools/add-csp.py`](tools/add-csp.py)): only the app's own script runs, matched by its SHA-256 hash. There are no frames, plugins, workers, base-URL changes or form posts, and connections go only to HTTPS hosts or the visitor's own computer. The copy inside Claude runs in Claude's own sandbox and is not changed.
- **Isolation guards.** The browser lets pages from the same site reach into each other. So Lab Log refuses to take or unlock a key when another page frames it, opened it, or controls it through a service worker.

**Remaining risk.** GitHub Pages serves all of `therealedo.github.io` from one origin. So any other page I publish there could read Lab Log's storage, though it would only find ciphertext. Code there could also try to guess a weak passphrase offline. Keys should always have a spending limit at the provider. The complete fix is to serve Lab Log from its own origin, such as a custom domain.

## Roadmap research

The learning roadmap was researched against current entry-level hiring data, including the ISC2 2025 hiring study, recent SOC job postings and healthcare GRC postings. The sources are listed in [`data/roadmap.json`](data/roadmap.json). The short version: the fastest way in for someone with a healthcare compliance background is a security and compliance analyst role. SOC work is shifting toward reviewing AI-driven triage. Pentesting is a goal for later, built on a first job.

## License

MIT
