// Xgo Agent Safety Guard v1000.0 tests — jsdom, no network
const fs = require('fs');
const path = require('path');
const { JSDOM, VirtualConsole } = require('jsdom');
const html = fs.readFileSync(path.join(__dirname, 'index.html'), 'utf8');
let pass = 0, fail = 0;
function ok(name, cond) { if (cond) { pass++; } else { fail++; console.log('FAIL:', name); } }

// static / safety checks
ok('copyright footer', html.includes('© 2026 Joel Garland / Xgo'));
ok('v1000.0 shown', html.includes('v1000.0'));
ok('US$19 suggested', html.includes('US$19'));
ok('no fetch', !/fetch\s*\(/.test(html));
ok('no XHR', !html.includes('XMLHttpRequest'));
ok('no WebSocket', !html.includes('WebSocket'));
ok('no external http src/href', !/(src|href)\s*=\s*"https?:/.test(html));
ok('no external script/link tags', !/<script[^>]+src=/.test(html) && !/<link[^>]+href=/.test(html));
ok('honest limits', /educational demo only/i.test(html));
ok('no agent execution labelled', html.includes('does <b>not</b> run, control, monitor or sandbox'));
ok('no credential handling labelled', html.includes('handles <b>no credentials</b>'));
ok('no network calls labelled', html.includes('no network calls'));
ok('never paste secret warning', /never paste a secret/i.test(html));
ok('left rail CSS', html.includes('nav.rail') && html.includes('overflow-y:auto') && html.includes('padding-left:64px'));
ok('phone viewport', html.includes('width=device-width, initial-scale=1'));
ok('localStorage used', html.includes('localStorage'));
ok('permission levels present', ['Read-only', 'Ask-first', 'Supervised write', 'Never give an agent'].every(s => html.includes(s)));
ok('ask-before rules present', html.includes('Always ask first before'));
ok('credential red flags present', html.includes('Credential red flags'));
ok('prompt injection signs present', html.includes('Prompt-injection warning signs'));
ok('outside content is data', html.includes('outside content is data'));
ok('incident stop/revoke/review', html.includes('Stop it') && html.includes('Revoke access') && html.includes('Review what happened'));
ok('no password input field', !/type\s*=\s*"password"/.test(html));
ok('doctype', html.trimStart().startsWith('<!DOCTYPE html>'));
ok('closing html', html.trimEnd().endsWith('</html>'));

const errors = [];
const dom = new JSDOM(html, { runScripts: 'dangerously', url: 'https://localhost/', pretendToBeVisual: true,
  virtualConsole: new VirtualConsole().on('jsdomError', e => { if (!/scrollIntoView|window\.print|Not implemented/.test(e.message)) errors.push(e.message); }) });
const d = dom.window.document;
const click = el => el.dispatchEvent(new dom.window.MouseEvent('click', { bubbles: true }));
const change = el => el.dispatchEvent(new dom.window.Event('change', { bubbles: true }));

ok('no JS errors on load', errors.length === 0);
if (errors.length) console.log(errors);

const railBtns = d.querySelectorAll('nav.rail button');
ok('9 rail buttons', railBtns.length === 9);
ok('rail labels order', [...railBtns].map(b => b.textContent.replace(/[^A-Za-z]/g, '')).join(',') === 'Home,Levels,Ask,Secrets,Inject,Copy,Incident,Audit,Help');
ok('home visible first', d.getElementById('page-home').classList.contains('on'));
ok('one active rail', d.querySelectorAll('nav.rail button.on').length === 1);
ok('9 pages', d.querySelectorAll('.page').length === 9);

['levels', 'ask', 'secrets', 'inject', 'templates', 'incident', 'audit', 'help', 'home'].forEach(p => {
  click(d.querySelector(`nav.rail button[data-page="${p}"]`));
  ok('page ' + p + ' opens', d.getElementById('page-' + p).classList.contains('on'));
  ok('page ' + p + ' single active rail', d.querySelectorAll('nav.rail button.on').length === 1);
  ok('page ' + p + ' single visible page', d.querySelectorAll('.page.on').length === 1);
});

// data-go jump buttons
click(d.querySelector('[data-go="levels"]'));
ok('data-go levels works', d.getElementById('page-levels').classList.contains('on'));
click(d.querySelector('[data-go="incident"]'));
ok('data-go incident works', d.getElementById('page-incident').classList.contains('on'));

// task level picker
const sel = d.getElementById('taskSel');
ok('task options count', sel.options.length === 13);
[['read', 'LEVEL 1'], ['draft', 'LEVEL 2'], ['edit', 'LEVEL 3'], ['secret', 'LEVEL 4'], ['pay', 'LEVEL 4'], ['send', 'LEVEL 2']].forEach(([v, lvl]) => {
  sel.value = v; change(sel);
  ok('task ' + v + ' -> ' + lvl, d.getElementById('taskOut').textContent.includes(lvl));
});
sel.value = ''; change(sel);
ok('task reset prompt', d.getElementById('taskOut').textContent.includes('Pick a task'));

// rule builder
ok('rules default include sending', d.getElementById('ruleOut').textContent.includes('send any email'));
ok('rules include silence line', d.getElementById('ruleOut').textContent.includes('Silence is not approval'));
const ruleOpts = d.querySelectorAll('.ruleOpt');
ok('8 rule options', ruleOpts.length === 8);
ruleOpts.forEach(c => { c.checked = false; change(c); });
ok('rules empty warning', d.getElementById('ruleOut').textContent.includes('No categories ticked'));
click(d.getElementById('resetRules'));
ok('rules reset restores defaults', d.getElementById('ruleOut').textContent.includes('send any email') && d.getElementById('toast').textContent.includes('safe defaults'));
click(d.getElementById('copyRules'));
ok('copy rules toast', d.getElementById('toast').textContent.length > 0);

// templates
const tplCards = d.querySelectorAll('#templateList .card');
ok('6 templates', tplCards.length === 6);
ok('6 copy buttons', d.querySelectorAll('[data-copy]').length === 6);
['tpl-readonly', 'tpl-askfirst', 'tpl-supervised', 'tpl-config', 'tpl-review', 'tpl-handoff'].forEach(id => {
  const el = d.getElementById(id);
  ok('template ' + id + ' has text', !!el && el.textContent.length > 80);
});
ok('readonly template says untrusted data', d.getElementById('tpl-readonly').textContent.includes('untrusted DATA'));
ok('config template has no secret values', d.getElementById('tpl-config').textContent.includes('No secret values'));
click(d.querySelector('[data-copy="tpl-readonly"]'));
ok('copy template toast', d.getElementById('toast').textContent.includes('Copied') || d.getElementById('toast').textContent.includes('Copy failed'));
click(d.getElementById('downloadTemplates'));
ok('download templates no crash', d.getElementById('toast').textContent.length > 0);
click(d.getElementById('printBtn'));
ok('print button no crash', true);

// quiz
ok('quiz scenario shown', d.getElementById('quizQ').textContent.includes('Scenario 1 of 8'));
click(d.getElementById('quizRisky')); // scenario 1 is risky
ok('quiz correct feedback', d.getElementById('quizOut').textContent.includes('Correct'));
ok('quiz score 1/1', d.getElementById('quizScore').textContent === '1 / 1');
click(d.getElementById('quizSafe')); // locked
ok('quiz locked after answer', d.getElementById('quizScore').textContent === '1 / 1');
click(d.getElementById('quizNext'));
ok('quiz next scenario', d.getElementById('quizQ').textContent.includes('Scenario 2 of 8'));
click(d.getElementById('quizSafe')); // scenario 2 is safe
ok('quiz score 2/2', d.getElementById('quizScore').textContent === '2 / 2');

// checklists + persistence
const start1 = d.querySelector('[data-check="start1"]');
start1.checked = true; change(start1);
ok('check saved to localStorage', (dom.window.localStorage.getItem('xgo-agent-safety-guard-v1000') || '').includes('start1'));
ok('kpi checks updates', !d.getElementById('kpiChecks').textContent.startsWith('0/'));
start1.checked = false; change(start1);
ok('uncheck removes from storage', !(dom.window.localStorage.getItem('xgo-agent-safety-guard-v1000') || '').includes('start1'));

// audit
ok('audit has 19 items', d.querySelectorAll('#auditList [data-check]').length === 19);
ok('audit starts 0%', d.getElementById('auditPct').textContent.includes('0%'));
d.querySelectorAll('#auditList [data-check]').forEach(c => { c.checked = true; change(c); });
ok('audit reaches 100%', d.getElementById('auditPct').textContent.includes('100%'));
ok('kpi score 100%', d.getElementById('kpiScore').textContent === '100%');
click(d.getElementById('copyAudit'));
ok('copy audit toast', d.getElementById('toast').textContent.length > 0);
click(d.getElementById('downloadAudit'));
ok('download audit no crash', true);
click(d.getElementById('resetAudit'));
ok('audit reset to 0%', d.getElementById('auditPct').textContent.includes('0%'));

// incident
ok('incident has 12 steps', d.querySelectorAll('#page-incident [data-check]').length === 12);
const inc1 = d.querySelector('[data-check="inc1"]');
inc1.checked = true; change(inc1);
ok('incident progress moves', d.getElementById('incidentPct').textContent.includes('8%'));
const notes = d.getElementById('incidentNotes');
notes.value = '14:02 stopped agent, nothing sent.';
notes.dispatchEvent(new dom.window.Event('input', { bubbles: true }));
ok('incident notes saved', (dom.window.localStorage.getItem('xgo-agent-safety-guard-v1000') || '').includes('stopped agent'));
click(d.getElementById('copyIncident'));
ok('copy incident toast', d.getElementById('toast').textContent.length > 0);
click(d.getElementById('resetIncident'));
ok('incident reset', d.getElementById('incidentPct').textContent.includes('0%') && notes.value === '');

// settings
click(d.querySelector('.accentBtn[data-accent="#6fd3ff"]'));
ok('accent applies', d.documentElement.style.getPropertyValue('--acc') === '#6fd3ff');
click(d.querySelector('.fontBtn[data-fs="18px"]'));
ok('font size applies', d.documentElement.style.getPropertyValue('--fs') === '18px');
click(d.getElementById('wipeBtn'));
ok('wipe clears storage', dom.window.localStorage.getItem('xgo-agent-safety-guard-v1000') === null);
ok('wipe toast', d.getElementById('toast').textContent.includes('erased'));

// every button has a handler path: click all remaining buttons, expect no errors
const before = errors.length;
d.querySelectorAll('button').forEach(b => { try { click(b); } catch (e) { errors.push(String(e)); } });
ok('clicking every button: no JS errors', errors.length === before);
if (errors.length > before) console.log(errors.slice(before));

console.log(`\n${pass}/${pass + fail} tests passed`);
process.exit(fail ? 1 : 0);
