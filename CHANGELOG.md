# Changelog

## 3.22.0 · 2026-12-24
- "Start 10 minutes" on Today opens a short lesson with commands to try, one question to check yourself, and a button that logs it. Seven Linux starter lessons are built in and work without AI. After them, your AI writes one 10-minute lesson for the next check you have not practiced.
- Restart screen: after a week or more away, Lab Log offers a 10-minute lesson, a fresh start date, or a lighter plan for 3 weeks. It stays quiet during a pause or busy season, and for 7 days after you answer it. Today also says so when a fresh start is planned.
- Lab checker: a Check tab in the study panel. Paste terminal output or add up to 3 screenshots, and your AI says whether it shows the skill and gives one hint at a time. The answer comes only when you ask. Nothing you paste is saved in Lab Log.
- Fixed: the log form opened on "Something else" when your last session was not linked to a milestone. It now opens on your current milestone.
- Fixed: "10 minutes" on Today opened the form with 45 minutes selected.
- Models: Sonnet 5.6 for chat, Explain and quizzes, and Opus 5.6 for courses and lab checks. Choices saved on 5.5 move to 5.6. Explain, follow-ups and quizzes no longer use the lightest model.
- The AI now coaches toward a first security job, with healthcare security as the fastest door, instead of a pentest exam. In chat it gives one hint at a time when you are stuck in a lab.
- When a safety filter stops an answer, Lab Log says so and links free resources for the topic, instead of "Try again".
- With your own Anthropic key, streamed answers use the same refusal fallback as other requests.
- Numbered steps keep counting after a code block.

## 3.21.0 · 2026-12-12
- Busy season mode, in Me → Settings: a lighter plan for up to 8 weeks. Two sessions of 10 minutes or more a week keep your week streak, missed study days don't count, there is one daily quest, and Today shows only the log button and your next step. It ends by itself, then Today asks how it went: it went well, it was hard (fresh start), or 2 more weeks.
- Fresh start day: pick a restart date. That day a restart screen redoes your if-then plan and study days, and missed days before it stop counting as misses. Sessions, XP and progress stay.
- Focus view: the Path map folds the zones after the one you are in ("Show this zone" opens one), and Loadout, Missions and Interview prep stay hidden until Phase 3. "Show everything" in Jobs or Me → Settings turns it off.
- Pace forecast: phases now say how many weeks are left and roughly when you finish, based on your last 4 weeks of logged minutes (or your weekly goal until you have 2 weeks of history). The old fixed week ranges ran about 20% short of the hour estimates.
- "Fastest door only" on the Path shows just the milestones behind the healthcare security / compliance analyst skills, in order.
- New session type "Security at work". It counts toward the milestone "Take on a security task at your current job".
- When you log "Something else", a typed title suggests the matching milestone, for example "Updated VMware workstation" suggests "Lab VM and a notes system set up".
- Tests: `tests/run.js` checks the streak, repair, freezes, pause, busy season, fresh start, quests, XP, milestone locks, the forecast and focus view, and runs in GitHub Actions on every push.
- Moved the course screenshots from the repo root into `docs/course`.

## 3.20.0 · 2026-12-09
- New Chat tab: a study coach you can reach from the main navigation, without opening the Path. Ask about a command, a concept, a box you are stuck on, or what to study next. The coach knows your path, your current milestone and your latest sessions, and you can tie a chat to one milestone. Answers stream in, code blocks have a Copy button, and Stop ends an answer early.
- Chats are saved, so you can pick one up later: in your Claude account inside Claude, or in this browser on the web version. Delete any chat with a double tap.
- Your Teach me courses are listed in the Chat tab with their progress and next lesson. Tap one to resume it in the study panel, or start a course on any topic from there. On a wide screen the course docks beside the chat.
- Model choice: chat defaults to Sonnet 5.5 and new courses and lessons default to Opus 5.5. You can switch either one (Sonnet, Opus, Haiku or Fable). Inside Claude, each answer says which model wrote it; if your plan can't use the model you picked, Claude answers with the closest one it can and says so. On the web version, model choice works with the Claude (Anthropic) provider; other providers always use the model you connected in Settings.

## 3.19.0 · 2026-12-09
- The Jobs tab plays like the rest of the game. A status strip up top shows skills proven, your closest door, missions in play and follow-ups due; tap any of them to jump to that section.
- The three roles are now doors with a gate meter: one segment per skill (filled when proven, striped when ticked without proof) and a 70% line. Each door says Locked and how many proven skills are left, and opens with "Apply now" at 70%. Same readiness rule as before.
- Skills is now your Loadout: each skill is a hex slot (proven, needs proof, or empty), with pips per group and tags for the doors it opens. Ticking, proof and Copy CV skills work as before.
- Applications are now Missions: a stage track (Saved, Applied, Interview, Offer) with counts, a stage bar on every mission, and overdue follow-ups pinned to the top in red. The tab shows a badge when a follow-up is due. Your saved applications, dates and notes are unchanged.

## 3.18.1 · 2026-12-09
- Fixed: lessons written by Teach me were not being saved inside Claude, so a lesson was written again each time you opened it. Lessons, your answers, "done" ticks and your place in the course now stick. "Rewrite this lesson" is the only thing that writes a lesson again.

## 3.18.0 · 2026-12-09
- Teach me is now a real course. For each milestone, Claude (or your own AI on the web version) plans 4 to 7 short lessons around the milestone's "Done when you can" checks. Each lesson is written live the first time you open it: the idea, the real commands with what their output means, a walkthrough you can follow in your lab, and the gotchas. It ends with a three-question check and a hands-on lab task, with the matching checks to tick on the Path and a "Log this as a session" button that fills in the milestone and checks. Lessons are kept, so the course resumes where you left off, on any device inside Claude, or in this browser on the web version. "Rewrite this lesson" and "Start over" are there when a lesson misses.
- Explain, Teach me and Quiz me open in a study panel instead of inside the milestone. On a wide screen it docks to the right and the page stays usable beside it; on a tablet it slides in from the side; on a phone it is a full sheet you swipe down to close. Explain now answers follow-up questions, and "Explain it another way" gives a fresh angle. Code blocks have a Copy button.
- With no AI connected, Teach me gives a guided course built from the checks and free resources, with a lab task per lesson, and progress is saved the same way.
- Your own AI on the web version now streams its answers (Anthropic and OpenAI-compatible providers), with a plain request as the fallback.

## 3.17.0 · 2026-12-09
- Phase 4 now follows the HTB Penetration Tester path, so it covers what the CPTS exam tests. Six new required milestones: footprinting and attacking common services, web recon and fuzzing, shells, payloads, file transfers and Metasploit, password attacks and credential hunting, pivoting and tunneling, and attacking common applications. Web attacks in depth adds sqlmap, XSS, file inclusion, command injection, XXE and verb tampering. Active Directory adds LLMNR poisoning, password spraying, ACL abuse and DCSync. The methodology note adds the stages of a pentest. Phase 4 is reordered to match: the solo boxes come after privilege escalation, and AD comes after pivoting. In Phase 5 the multi-machine lab now comes before the report.
- Minimum practice that matches the work: web attacks 40 h, Active Directory 40 h, Linux and Windows privilege escalation 20 h each, vocabulary 2 12 h and vocabulary 3 8 h. Phase 4 is now about 320 h (weeks 45 to 110).
- "GRC around you" is now required, because compliance work is the fastest way in. "Exploit development and reverse engineering basics" stays optional, now that Metasploit and cracking have required milestones. "Active Directory basics" swaps the two checks that repeated Windows fundamentals for lab-domain checks. Vulnerability scanning adds CVSS, EPSS and the CISA KEV list. A new "Penetration testing" career skill, and four new Phase 4 oral exam questions.
- Links checked one by one. Fixed: flaws.cloud and flaws2.cloud (http only), PTES (now its Read the Docs copy), NIST SP 800-61 (rev 3), picoCTF (now CyLab Security Academy), the TryHackMe Windows Fundamentals module, Hack The Box machines for the box counters, and the new addresses of GTFOBins, Ghidra, Linux Journey, MDN and the OWASP Top 10:2025. Added OpenVAS, since Nessus Essentials is now a 30-day licence, plus free links for each new milestone.

## 3.16.0 · 2026-12-09
- The Path is now a map. Each phase is a zone on a circuit board: required milestones are hex nodes on a trace that lights up in the zone's colour as you finish them, optional topics hang off a dashed "side quests" branch, and every zone ends at a firewall gate that opens when you pass its exit check. Nodes show Done, Learning, Up next (with a "You are here" pin), Not started, Skipped and Ahead.
- Tap a node to open its card in a sheet: the same checkbox, "Done when you can" list, proof and "Learn this topic" panel as the list, plus Previous and Next to walk the path. Tap a gate for the exit check.
- Map and List toggle at the top of the Path. The choice is remembered on this device. Animations are skipped when the device asks for reduced motion.
## 3.15.0 · 2026-12-09
- Windows gets its own step. "Windows fundamentals" (file system, users and UAC, processes and services, registry, PowerShell, networking, Defender and hardening, Windows versus Windows Server) joins Phase 1 right after Linux. The Phase 2 milestone is renamed "Active Directory basics and Windows event logs", with the same checks, so your progress carries over.
- Coverage re-check: added checks for PKI, key exchange and TLS (vocabulary 1), log sources and the Diamond Model (vocabulary 2), CSRF and directory traversal (web attacks in depth), and hex editors (forensics tools). Widened a few checks to name host and network IDS/IPS, isolation, CIDR and the default gateway, more social engineering types, and more sandboxes. Added WADComs to the Active Directory resources.

## 3.14.0 · 2026-12-09
- Full topic coverage. Three new "security vocabulary" milestones (crypto, identity and network terms; defender controls and frameworks; common attacks, malware, wireless and rules of engagement) and a cloud basics milestone join the required path. Ten optional breadth topics (IT basics, network design, command-line network tools, secure protocols and Wi-Fi, forensics tools, GRC and resilience, more languages, exploit frameworks and reverse engineering, the cert landscape, deeper cloud) sit at the end of their phase, tagged Optional. They never block a phase, a rank or Today's step.
- Every milestone has a "Learn this topic" panel: Learning, Done and Skip status, a short explanation written for Lab Log, free resources we picked, and Explain, Teach me and Quiz me. With no AI connected, those buttons show Lab Log's own notes built from the milestone's checks. Marking a topic as Learning makes it Today's step.
- Career skills are grouped into CV sections, with eight new skills (crypto, identity and access, security concepts and frameworks, defensive controls, attack types, forensics, plus optional IT support and exploit basics). The Cloud skill now has milestones behind it. "Copy CV skills" copies your proven skills, grouped, ready to paste.
- Phases 1 to 3 gained a required milestone or two, so a phase you had finished may show one new step to do.
- New `tools/sync-data.py` copies `data/roadmap.json` into the page constants.

## 3.13.0 · 2026-12-08
- The log sheet feels like the rest of the app. Its sections settle in one after another when it opens.
- "What did you practice?" is now an easy-to-scan checklist with large rows, animated checkmarks and a count of what you picked. A new "Something else" row lets you write your own, and it is saved with the session. Your session list shows what you practiced.
- Tap the step card to change the milestone. A searchable list grouped by phase slides open, with the current step highlighted and each milestone's progress. The phone's plain dropdown is gone. Arrow keys, Enter and Esc work in the list.
- Reduced-motion settings turn the animations off, as everywhere else.

## 3.12.0 · 2026-12-08
- Simpler logging: the log sheet opens on today's Path step. Tap what you practiced, pick a length, and log it. The title fills itself from the milestone, and "Change" picks another milestone or "Something else". The duplicate milestone chips and dropdown are gone.
- Clear "done" rules: every milestone lists what you must be able to do without notes, and the minimum practice (hours over study days). The tick unlocks once both are met, then asks for proof. The Path explains this under "When can I mark a milestone done?". Milestones ticked before this version stay done.
- Practice checks are ticked by tapping them when you log, or on the Path.
- Stronger phase exit checks: a hands-on challenge in your lab (two to pick from per phase, with pass criteria and proof), plus an 8-question oral exam (pass with 7). The built-in bank grew to 12 questions per phase and rotates, so each try is different.
- Fixed a typo in a roadmap resource ("Wireshark sample captures").

## 3.11.0 · 2026-12-08
- One app for everyone: the "Connect your own AI" card in Me → Settings now shows inside Claude too, with "Claude (built-in)" as the connected provider and the same provider list the web version has. Other providers explain that they work in the web version, because pages inside Claude can't reach outside AI services.
- In the web version the card says "Not connected" until you add a key, and tells you to unlock when a locked copy is saved. Key handling is unchanged: memory only by default, passphrase-locked when remembered.

## 3.10.1 · 2026-12-08
- Today reminds you to refresh your public journey page once you have proof (or after 4 weeks of logging), and again 30 days after each export. Career shows when you last exported.
- A tap outside the log sheet, or Esc, no longer throws away what you typed: the first one warns, the second discards. The × button still closes right away.
- First-run setup has "Have a backup? Restore it", so a new browser or device can start from your backup.
- Daily quests count only sessions logged at most 2 days late, the same rule as the streak, so backdating can't clear old days for quest XP.

## 3.10.0 · 2026-12-08
- Smoother everywhere: switching tabs slides toward the tab you picked and the cards settle in one after another, and the Jobs and Me sections fade in when you switch.
- Tabs have an animated highlight: a pill that slides along the left rail on desktop and pops in behind the icon on the phone tab bar. Tap the current tab again to jump back to the top.
- Sheets (log, proof, writeup, exams) slide up like a native phone sheet and slide away when closed. On a phone, drag the handle down to close one. The page behind no longer scrolls while a sheet is open.
- Logging a session is more rewarding: the XP counts up, a short confetti burst plays and a phone vibrates briefly. The streak, freezes, level, XP and weekly minutes count to their new values.
- A slim bar with the page title and your streak appears when you scroll down. Tap it to go back up.
- Buttons, chips and cards respond to presses and hover. New focus rings on inputs, softer shadows, a frosted phone tab bar, chevrons on roadmap phases, and phases open smoothly in browsers that support it.
- While your log loads, Today shows a shimmer instead of an empty "first session" screen.
- Fix: opening the app no longer shows a "Level up!" or "Badge unlocked" toast for progress you already had.
- Respects "reduce motion": with it on, every animation, the confetti and the count-ups are off.

## 3.9.2 · 2026-12-08
- Web version: two open tabs no longer overwrite each other's sessions, and a full browser storage now says so instead of showing the reward screen for a session it never saved.
- Restoring a backup can't write outside its own collections, and numbers read from a backup can't inject markup.
- A published writeup that already counts toward "Publish 2 writeups" (or the box writeups milestone) can't be added again as proof to count twice, and the same proof can't be attached twice.
- Reset everything also stops a running study timer.

## 3.9.1 · 2026-12-08
- Security fix for "Connect your own AI": the key is no longer stored readable in the browser. By default it is held in the tab's memory only. "Remember on this device" now saves it encrypted with a passphrase (AES-256-GCM, PBKDF2 with 600,000 iterations), and you unlock it each visit. The plain-text copy saved by 3.9.0 is deleted on load.
- The GitHub Pages copy now ships a strict Content Security Policy: only the app's own script can run.
- Lab Log refuses to take or unlock a key when it is framed by, or opened from, another page, or controlled by a service worker.
- README has a Security section, with the remaining shared-origin risk.

## 3.9.0 · 2026-12-08
- Connect your own AI on the web version (Me → Settings): Claude with an Anthropic API key, OpenAI, OpenRouter, a local model (Ollama or LM Studio) or any OpenAI-compatible service. It turns on quiz questions, harder questions, writeup and story drafts, mock interviews and oral exams with feedback.
- Every AI feature now goes through one adapter: the Claude bridge inside Claude, the visitor's own provider on the web, or the manual version when neither is there.
- The key stays in the visitor's browser only, never in the log, backups or journey page. "Remember on this device" can be turned off to keep it for the current tab only, and Disconnect deletes it.
- Exams graded by a non-Claude AI are labelled "graded by AI" on the Career timeline.

## 3.8.0 · 2026-12-08
- Interview prep in Jobs: mock interviews with feedback from Claude, built from your projects and notes, 20 common questions to answer out loud, and a story bank with 90-second and 5-minute versions and a timer. Progress counts toward the "Interview prep" milestone.
- Oral exam at the end of each roadmap phase, on that phase's exit test. Passing adds a dated event to your Career timeline.
- Works without Claude: mock interviews draw from the built-in question bank and each phase has 5 stored exam questions. You compare your answer with what a good one covers and grade yourself, and self-graded passes are labelled as such.
- Applications keep the date you applied, get a follow-up date (a week after applying by default) and notes. Due follow-ups show on Today.
- The third daily quest now rotates every Monday: recall every other week, and in between an interview question, a hands-on lab or writing your next step. Past quest clears keep their XP.

## 3.7.0 · 2026-12-08
- Forgiving streaks: a missed study day cracks the streak and your next session repairs it; two misses in a row reset it. Sessions logged more than 2 days after their date no longer count toward the streak (older entries keep their credit).
- Weekly streak: weeks in a row that hit your weekly goal, shown under the day streak and in the weekly report.
- If-then plan: a cue and a backup ("After coffee at 6:15 I open Linux Fundamentals. If I miss it: 10 minutes at lunch") in setup and Settings, shown on the mission card. An hour past your study time the card switches to the backup.
- Reward screen asks for the first thing next session; it shows as "Next:" on the mission card.
- Planned pause: pause streaks, freezes and reminders for up to 14 days with a set return date.
- Calmer study-day card ("Today's session: 6:15 AM"); red is kept for a cracked streak or missed days.

## 3.6.0 · 2026-12-08
- Study timer: tap Start timer, study, tap Stop and log. The log opens with the exact minutes filled in. A running timer syncs across devices and survives a reload, and stopped minutes wait to be logged instead of being lost.
- Add to calendar (Me → Settings → Study days): downloads a repeating `.ics` event on your study days at your study time, with an alert and a link to Lab Log, so the reminder works when the app is closed.
- The log's exact-minutes field accepts any whole number of minutes.

## 3.5.0 · 2026-12-08
- Public journey page: the GitHub Pages address now shows a read-only Journey for recruiters instead of an empty tracker. It is built only from `data/journey.json`, which you export from the Career page in the Claude version and upload to the repo. Notes, next steps, quiz cards and job applications are never exported. The browser-only tracker moved to `?app`.

## 3.4.0 · 2026-12-08
- Ranks follow the roadmap, not minutes: six ranks from Newbie to Junior Pentester, each unlocked by finishing a phase. The XP level stays a plain number.
- Readiness needs proof: ticking a skill or a CV proof milestone asks for a logged session, a writeup, a portfolio project or a link. Only skills with proof count toward a role's score and "Apply now".
- Finishing a milestone suggests the skills it covers. Earlier ticks are kept and marked "No proof yet" until you add some.

## 3.3.0 · 2026-12-08
- Writeup builder: start from a session or milestone, let Claude draft "what I did, found, learned, would improve" from your notes, edit it, copy or download the Markdown, then paste the published link. Published writeups count toward the writeup milestones.
- Career page, proof first: Journey moves into Jobs as "Career". Writeups, shipped projects and proof milestones with links come first, hours are one supporting line, and streak and level are gone from the bullets and `journey.md`. The Lab Log bullet now says it was built with AI assistance.
- New phase 3 milestone: walk through the Lab Log code until you can explain it.
- Five tabs on the phone instead of six, with larger labels. Styled "CV proof" label. Keyboard focus stays inside the log sheet and other dialogs.

## 3.2.0 · 2026-12-08
- Real quiz questions: Claude turns each "learned" note into one specific question, stored with the card. Editing the note writes a new one, and "New question" asks for another.
- Real spacing: each card is due 1, 3, 7, 16, then 35 days after each nail, and a miss starts it over. The quiz shows how many are due today, stops at "Done for today" (10 cards at most), and gives XP only for due cards. Existing cards get a due date from their old scores.
- The daily recall quest counts any due card you review, or Claude's harder question.
- Claude's harder question is set in your first target role.
- Works without Claude: "Write question" lets you set any card's question yourself, and the harder question falls back to role-based prompts from your notes instead of an error.

## 3.1.0 · 2026-12-08
- Link each session to a roadmap milestone: the log sheet shows the current phase's milestones as one-tap chips and remembers the last one. Older sessions are matched to a milestone from their title and tags until you edit them.
- Hours roll up per milestone, per phase ("6.5 of about 50 hours", week and pace) and per skill in the Journey view.
- Today shows the milestone you are working toward and the phase progress. The level card is smaller.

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
