/* Lab Log rules tests: streak, repair, freeze, pause, busy season, fresh start, quests, XP, milestone locks and the
   pace forecast. They load index.html in a headless browser with a fake Claude db and a fixed clock, set the app's
   data directly, and check what its own functions return.
   Run: node tests/run.js   (set PW to a Playwright install path if it isn't resolvable as "playwright") */
const path = require('path');
const assert = require('assert/strict');
const { chromium } = require(process.env.PW || 'playwright');

const FILE = 'file://' + path.resolve(__dirname, '..', 'index.html');
const NOW = '2026-12-17T12:00:00'; // a Thursday
const MON_FRI = [1, 2, 3, 4, 5];

/* one session; created on its own date so it counts toward the streak */
const S = (date, minutes = 30, extra = {}) => ({ date, minutes, type: 'Course / module', title: 'Study', status: 'done', ms: '', learned: '', stuck: '', tags: '', platform: '', difficulty: '', help: '', createdAt: date + 'T12:00:00.000Z', updatedAt: date + 'T12:00:00.000Z', ...extra });

const fakeClaude = () => {
  const store = { 'progress/settings': { onboarded: true, planDays: [1, 2, 3, 4, 5], weeklyGoal: 300, slot: '06:15', focus: 'Linux' }, 'progress/roadmap': { done: {} } };
  const subs = [], fire = () => subs.forEach(f => f());
  const docRef = p => ({ set: async d => { store[p] = JSON.parse(JSON.stringify(d)); setTimeout(fire, 1) }, update: async d => { store[p] = { ...store[p], ...d }; setTimeout(fire, 1) }, delete: async () => { delete store[p]; setTimeout(fire, 1) },
    get: async () => ({ exists: !!store[p], data: () => store[p] }), onSnapshot(cb) { const f = () => cb({ exists: !!store[p], data: () => store[p] }); subs.push(f); setTimeout(f, 1); return () => {} } });
  const col = c => ({ doc: id => docRef(c + '/' + (id || Math.random().toString(36).slice(2))), orderBy() { return this }, where() { return this }, limit() { return this },
    onSnapshot(cb) { const f = () => cb({ metadata: { fromCache: false }, docs: Object.keys(store).filter(k => k.startsWith(c + '/')).map(k => ({ id: k.split('/')[1], data: () => store[k] })) }); subs.push(f); setTimeout(f, 1); return () => {} } });
  window.claude = { use: async n => { if (n === 'db') return { collection: col, doc: docRef }; if (n === 'user') return { can: async () => true, id: async () => 'u1' }; throw new Error('not here') } };
};

const tests = [];
const test = (name, fn) => tests.push({ name, fn });

/* set the app's state, then run fn inside the page and return its result */
/* evaluated inside the app's own scope through window.__labTest.ev, so the names below are the app's variables */
function setState(st) {
  entries = (st.entries || []).map((e, i) => ({ id: 'e' + i, ...e })).sort((a, b) => a.date < b.date ? 1 : -1);
  settings = { ...DEF, ...(st.settings || {}) }; done = st.done || {}; counts = {}; checks = st.checks || {}; rproof = st.proof || {};
  iv = { qs: {}, days: {}, stories: [], mocks: [], ...(st.iv || {}) }; quiz = { cards: {}, days: {}, ...(st.quiz || {}) };
  projects = []; apps = []; goals = []; career = {}; writeups = [];
}
const ev = (page, src) => page.evaluate(s => window.__labTest.ev(s), src);
const run = async (page, state, fn) => { await ev(page, '(' + setState + ')(' + JSON.stringify(state) + ')'); return ev(page, '(' + fn + ')()') };

test('streak counts consecutive study days', async p => {
  const st = await run(p, { settings: { planDays: MON_FRI }, entries: [S('2026-12-14'), S('2026-12-15'), S('2026-12-16')] }, () => streakInfo());
  assert.equal(st.cur, 3); assert.equal(st.crack, null); assert.equal(st.miss, 0);
});

test('a missed study day cracks the streak and the next session repairs it', async p => {
  const st = await run(p, { settings: { planDays: MON_FRI }, entries: [S('2026-12-14'), S('2026-12-16')] }, () => ({ ...streakInfo(), rep: [...streakInfo().repDays] }));
  assert.equal(st.cur, 2); assert.deepEqual(st.rep, ['2026-12-16']);
});

test('two missed study days in a row reset the streak', async p => {
  const st = await run(p, { settings: { planDays: MON_FRI }, entries: [S('2026-12-11')] }, () => streakInfo());
  assert.equal(st.cur, 0); assert.equal(st.miss, 3);
});

test('a 7-day run banks a freeze that covers a missed day', async p => {
  const days = ['07', '08', '09', '10', '11', '12', '13', '15', '16'].map(d => S('2026-12-' + d));
  const st = await run(p, { settings: { planDays: [0, 1, 2, 3, 4, 5, 6] }, entries: days }, () => ({ ...streakInfo(), frz: [...streakInfo().frzDays] }));
  assert.equal(st.cur, 9); assert.deepEqual(st.frz, ['2026-12-14']); assert.equal(st.fr, 0);
});

test('paused days are never misses', async p => {
  const st = await run(p, { settings: { planDays: MON_FRI, pauses: [{ from: '2026-12-14', to: '2026-12-17' }] }, entries: [S('2026-12-11')] }, () => streakInfo());
  assert.equal(st.cur, 1); assert.equal(st.crack, null); assert.equal(st.miss, 0);
});

test('busy season: missed study days do not count, and there is one daily quest', async p => {
  const r = await run(p, { settings: { planDays: MON_FRI, busy: [{ from: '2026-12-14', to: '2026-12-31', min: 2, how: '' }] }, entries: [S('2026-12-11')] },
    () => ({ st: streakInfo(), q: questsFor('2026-12-17'), qOut: questsFor('2026-12-11'), on: !!busyNow() }));
  assert.equal(r.st.crack, null); assert.equal(r.st.miss, 0); assert.equal(r.on, true);
  assert.equal(r.q.length, 1); assert.equal(r.qOut.length, 3);
});

test('busy season: the week streak counts weeks with 2 sessions of 10+ minutes', async p => {
  const busy = [{ from: '2026-11-30', to: '2026-12-31', min: 2, how: '' }];
  const a = await run(p, { settings: { planDays: MON_FRI, busy }, entries: [S('2026-11-30', 15), S('2026-12-02', 15), S('2026-12-08', 60), S('2026-12-09', 5), S('2026-12-14', 10), S('2026-12-15', 10)] }, () => streakInfo());
  assert.equal(a.wk, 1, 'week of Dec 7 had one 10+ minute session, so the run restarts'); assert.equal(a.wkBest, 1);
  const b = await run(p, { settings: { planDays: MON_FRI, busy }, entries: [S('2026-11-30', 15), S('2026-12-02', 15), S('2026-12-08', 20), S('2026-12-10', 20), S('2026-12-14', 10), S('2026-12-15', 10)] }, () => streakInfo());
  assert.equal(b.wk, 3);
});

test('busy season: Today keeps only the mission and the next step', async p => {
  const r = await run(p, { settings: { planDays: MON_FRI, busy: [{ from: '2026-12-14', to: '2026-12-31', min: 2, how: '' }] }, entries: [S('2026-12-15', 20)] }, () => {
    render(); const vis = el => !!el && getComputedStyle(el).display !== 'none';
    return { busy: document.documentElement.classList.contains('busy'), mission: vis($('mission')), next: vis($('nowMs')), quests: vis($('quests').closest('.card')), txt: $('mission').innerText };
  });
  assert.equal(r.busy, true); assert.equal(r.mission, true); assert.equal(r.next, true); assert.equal(r.quests, false);
  assert.match(r.txt, /1 of 2 sessions this week/);
});

test('busy season ends by itself and asks how it went', async p => {
  const r = await run(p, { settings: { planDays: MON_FRI, busy: [{ from: '2026-11-01', to: '2026-12-10', min: 2, how: '' }] }, entries: [S('2026-12-16')] }, () => {
    render(); return { on: !!busyNow(), due: !!busyDue(), busy: document.documentElement.classList.contains('busy'), btns: $('mission').querySelectorAll('[data-bzhow]').length };
  });
  assert.deepEqual(r, { on: false, due: true, busy: false, btns: 3 });
});

test('a fresh start forgives missed days before it, not after it', async p => {
  const base = { settings: { planDays: MON_FRI }, entries: [S('2026-12-01')] };
  const none = await run(p, base, () => streakInfo().miss);
  const fresh = await run(p, { ...base, settings: { ...base.settings, fresh: { date: '2026-12-16', done: '2026-12-16' } } }, () => streakInfo().miss);
  const future = await run(p, { ...base, settings: { ...base.settings, fresh: { date: '2026-12-20', done: '' } } }, () => streakInfo().miss);
  assert.ok(none > 5); assert.equal(fresh, 1, 'only Wed Dec 16 counts'); assert.equal(future, none);
});

test('daily quests: all three clear for +25 XP', async p => {
  const r = await run(p, { entries: [S('2026-12-16', 45, { learned: 'chmod 750' })], iv: { days: { '2026-12-16': 1 } } }, () => ({ q: questsFor('2026-12-16'), xp: totalXP(), one: xpOf(entries[0]) }));
  assert.deepEqual(r.q, [true, true, true]); assert.equal(r.one, 60); assert.equal(r.xp, 85);
});

test('XP for labs depends on difficulty and help', async p => {
  const lab = (help) => S('2026-12-16', 60, { type: 'Lab / box / CTF', difficulty: 'Easy', help });
  const r = await run(p, { entries: [] }, () => 0);
  const xs = await ev(p, JSON.stringify([lab('none'), lab('hint'), lab('writeup')]) + '.map(e => xpOf(e))');
  assert.deepEqual(xs, [110, 85, 70]); assert.equal(r, 0);
});

test('milestone lock: f1 needs its hours, study days and checks before it can be ticked', async p => {
  const locked = await run(p, { entries: [S('2026-12-16', 45, { ms: 'f1', did: ['f1:nav'] })] }, () => { const N = msNeed(msById('f1')); return { ready: N.ready, h: N.hOk, s: N.sOk, c: N.cOk } });
  assert.deepEqual(locked, { ready: false, h: false, s: false, c: false });
  const all = ['nav', 'perm', 'proc', 'pipe', 'ssh', 'bandit'].map(k => 'f1:' + k);
  const days = ['01', '02', '03', '04', '05'].map((d, i) => S('2026-12-' + d, 130, { ms: 'f1', did: i ? [] : all }));
  const ready = await run(p, { entries: days }, () => ({ ready: msNeed(msById('f1')).ready, done: msDone(msById('f1')) }));
  assert.deepEqual(ready, { ready: true, done: false });
});

test('pace forecast uses the weekly goal until there are 2 weeks of history', async p => {
  const g = await run(p, { settings: { weeklyGoal: 300 }, entries: [] }, () => { const f = forecast(); return { src: f.P.src, min: f.P.min, len: f.ph[0].len, h: phaseH(PHASES[0]) } });
  assert.equal(g.src, 'goal'); assert.equal(g.min, 300); assert.equal(g.len, g.h * 60 / 300);
  const e = ['2026-11-27', '2026-12-04', '2026-12-11'].map(d => S(d, 400));
  const r = await run(p, { settings: { weeklyGoal: 300 }, entries: e }, () => forecast().P);
  assert.equal(r.src, 'pace'); assert.equal(r.min, 400, '1200 minutes over the 3 weeks since the first session');
});

test('fastest door lists the first role\'s milestones', async p => {
  const r = await run(p, {}, () => ({ role: ROLES[0].id, f1: doorSet().has('f1'), n: doorSet().size }));
  assert.equal(r.role, 'grc'); assert.equal(r.f1, true); assert.ok(r.n > 3);
});

test('a typed title suggests a milestone', async p => {
  const r = await run(p, {}, () => [sugMs('Updated VMware workstation')?.id, sugMs('Security at work: vendor review')?.id, sugMs('ok')]);
  assert.deepEqual(r, ['f3', 'h1', null]);
});

test('focus view hides Loadout, Missions and Interview until Phase 3, unless you show everything', async p => {
  const src = () => { render(); return ['skills', 'apps', 'interview', 'folio'].map(n => !document.querySelector(`[data-seg="${n}"]`).classList.contains('hide')) };
  assert.deepEqual(await run(p, { settings: {} }, src), [false, false, false, true]);
  assert.deepEqual(await run(p, { settings: { showAll: true } }, src), [true, true, true, true]);
});

test('focus view folds the Path zones after the current one', async p => {
  await p.evaluate(() => { location.hash = '#path' }); await p.waitForTimeout(300);
  const r = await run(p, { settings: {} }, () => { setPathView('map'); return [...document.querySelectorAll('#pmap .zone')].map(z => z.classList.contains('fold')) });
  const all = await run(p, { settings: { showAll: true } }, () => { renderMap(); return [...document.querySelectorAll('#pmap .zone.fold')].length });
  await p.evaluate(() => { location.hash = '#home' });
  assert.equal(r.length, 5); assert.equal(r[0], false); assert.ok(r.slice(1).every(Boolean)); assert.equal(all, 0);
});

test('the log opens on the current milestone, even after a session that was not linked to one', async p => {
  const r = await run(p, { entries: [S('2026-12-16', 23, { title: 'Read a blog post', ms: '' })] }, () => [defMs(), nowMs().id]);
  assert.equal(r[0], r[1]);
});

test('after missed days the log starts at 10 minutes, otherwise at your usual length', async p => {
  const f = () => { openLog(); const v = $('fMin').value; closeLog(); return v };
  assert.equal(await run(p, { settings: { planDays: MON_FRI }, entries: [S('2026-12-08')] }, f), '10');
  assert.equal(await run(p, { settings: { planDays: MON_FRI }, entries: [S('2026-12-16')] }, f), '45');
});

test('Start 10 minutes walks the Linux starters in order, then moves to the first unpracticed check', async p => {
  const f = () => { const n = nextQuick(); return [n.m.id, n.l.id, n.l.k] };
  assert.deepEqual(await run(p, {}, f), ['f1', 's1', 'nav']);
  assert.deepEqual(await run(p, { settings: { qs: { done: { s1: '2026-12-16' } } } }, f), ['f1', 's2', 'nav']);
  const all = Object.fromEntries(['s1', 's2', 's3', 's4', 's5', 's6', 's7'].map(k => [k, '2026-12-16']));
  assert.deepEqual(await run(p, { settings: { qs: { done: all } }, checks: { 'f1:nav': '2026-12-16' } }, f), ['f1', 'new', 'perm']);
});

test('every starter lesson points at a real check and closes its code blocks', async p => {
  const bad = await run(p, {}, () => STARTS.filter(l => !msById('f1').can.some(c => c[0] === l.k) || (l.md.match(/```/g) || []).length % 2 || /undefined|```/.test(md(l.md))).map(l => l.id));
  assert.deepEqual(bad, []);
});

test('Today starts a lesson first and keeps logging one tap away', async p => {
  const r = await run(p, { settings: { planDays: MON_FRI, onboarded: true, backAt: '2026-12-16' }, entries: [S('2026-12-08')] }, () => { render(); return [...$('mission').querySelectorAll('button')].map(b => b.textContent) });
  assert.deepEqual(r, ['Start 10 minutes', 'Log a session']);
});

test('the restart screen comes after a week away, and stays quiet when it should', async p => {
  const f = () => backInfo(), old = [S('2026-12-08')], base = { planDays: MON_FRI, onboarded: true };
  const on = async (settings, entries = old) => run(p, { settings: { ...base, ...settings }, entries }, f);
  assert.deepEqual(await on({}), { days: 9 });
  assert.equal(await on({}, [S('2026-12-14')]), null, 'recent session');
  assert.equal(await on({}, []), null, 'never logged');
  assert.equal(await on({ backAt: '2026-12-15' }), null, 'answered this week');
  assert.deepEqual(await on({ backAt: '2026-12-10' }), { days: 9 }, 'answered over a week ago');
  assert.equal(await on({ busy: [{ from: '2026-12-10', to: '2026-12-31', min: 2, how: '' }] }), null, 'busy season');
  assert.equal(await on({ pauses: [{ from: '2026-12-10', to: '2026-12-20' }] }), null, 'paused');
  assert.equal(await on({ fresh: { date: '2027-01-04', done: '' } }), null, 'fresh start planned');
});

test('the suggested fresh start is the first Monday after New Year in late December', async p => {
  assert.equal(await run(p, {}, () => nextFresh()), '2027-01-04');
});

test('model choices saved on 5.5 move to 5.6', async p => {
  const r = await run(p, { settings: { chatModel: 'claude-opus-5-5', courseModel: 'claude-haiku-5-5' } }, () => [prefModel('chat'), prefModel('course'), CH_DEF.chat, CH_DEF.course]);
  assert.deepEqual(r, ['claude-opus-5-6', 'claude-haiku-5-5', 'claude-sonnet-5-6', 'claude-opus-5-6']);
});

test('a blocked answer explains itself and links free resources; other errors do not', async p => {
  const r = await run(p, {}, () => [errP(aiErr({ code: 'refused' }), msById('f1')), errP(aiErr({ code: 'timeout' }), msById('f1'))]);
  assert.match(r[0], /safety filter/); assert.match(r[0], /overthewire/); assert.doesNotMatch(r[0], /Try again/); assert.doesNotMatch(r[1], /<a /);
});

test('the lab checker reads the verdict line and hides it from the answer', async p => {
  const r = await run(p, {}, () => [lcRes('RESULT: pass\nGood.'), lcRes('**RESULT: notyet**\nHm'), lcRes('The RESULT: pass is mine'), lcTxt('RESULT: partial\nTry ls.')]);
  assert.deepEqual(r, ['pass', 'notyet', '', 'Try ls.']);
});

test('numbered steps keep counting after a code block', async p => {
  assert.match(await run(p, {}, () => md('1. a\n```\nx\n```\n2. b')), /<ol start="2"><li>b/);
});

test('own Anthropic key: streams ask for a fallback, send screenshots, and report a refusal', async p => {
  const r = await run(p, {}, async () => {
    const real = window.fetch, sent = [], sse = x => new Response('data: ' + JSON.stringify(x) + '\n\n', { headers: { 'content-type': 'text/event-stream' } });
    let next = { type: 'content_block_delta', delta: { type: 'text_delta', text: 'hi' } };
    window.fetch = async (u, o) => { sent.push({ h: o.headers, b: JSON.parse(o.body) }); return sse(next) };
    try {
      const a = byoAI({ prov: 'anthropic', base: 'https://api.anthropic.com/v1', key: 'k', model: 'claude-opus-5-6' });
      const text = await a.stream('q', () => {}, { imgs: [{ url: 'data:image/jpeg;base64,QUJD' }] });
      next = { type: 'message_delta', delta: { stop_reason: 'refusal' } };
      const code = await a.stream('q', () => {}).then(() => 'none', e => e.code);
      return { text, code, fb: sent[0].b.fallbacks, beta: sent[0].h['anthropic-beta'], img: sent[0].b.messages[0].content[0].source.data };
    } finally { window.fetch = real }
  });
  assert.deepEqual(r, { text: 'hi', code: 'refused', fb: 'default', beta: 'server-side-fallback-2026-07-01', img: 'QUJD' });
});

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  await page.clock.setFixedTime(new Date(NOW));
  await page.route('**/*', r => r.request().url().startsWith('file:') ? r.continue() : r.abort());
  await page.addInitScript(fakeClaude);
  await page.addInitScript(() => { window.__labTest = {} });
  await page.goto(FILE);
  try { await page.waitForFunction(() => window.__labTest.ev && window.__labTest.ev('loaded'), null, { timeout: 15000 }) } catch (e) { console.log('page did not load', errors, await page.evaluate(() => [typeof window.__labTest.ev, document.title]).catch(x => x.message)); throw e }
  let failed = 0, bad = 0;
  for (const t of tests) {
    try { await t.fn(page); console.log('ok   ' + t.name) }
    catch (e) { failed++; bad++; console.log('FAIL ' + t.name + '\n     ' + String(e.message).split('\n').join('\n     ')) }
  }
  if (errors.length) { failed++; console.log('FAIL page errors:\n     ' + errors.join('\n     ')) }
  await browser.close();
  console.log(`\n${tests.length - bad} of ${tests.length} passed${errors.length ? ', with page errors' : ''}`);
  process.exit(failed ? 1 : 0);
})();
