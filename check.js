// Run: node check.js   Validates the content so a typo can't break the app.
global.window = {};
require("./content/situations.js");
require("./content/kids-extra.js");
require("./content/early-years.js");
require("./content/kids-health.js");
require("./content/kids-safety.js");
require("./content/teens.js");
require("./content/young-adults.js");
require("./content/try-at-home.js");
require("./content/learning.js");
require("./content/feelings.js");
require("./content/extras.js");
const { situations, stages, help } = window.CONTENT;
const errs = [];
const ids = new Set();
const stageIds = new Set(stages.map(g => g.id));
const req = (s, keys) => keys.forEach(k => { if (!s[k]) errs.push(`${s.id}: missing ${k}`); });
const arr = (s, keys) => keys.forEach(k => { if (!Array.isArray(s[k]) || !s[k].length) errs.push(`${s.id}: empty ${k}`); });
for (const s of situations) {
  if (ids.has(s.id)) errs.push("duplicate id " + s.id);
  ids.add(s.id);
  if (!stageIds.has(s.stage)) errs.push(`${s.id}: unknown stage ${s.stage}`);
  req(s, ["title", "emoji", "blurb"]);
  if (s.kind !== "try") req(s, ["tip"]);
  arr(s, ["sources"]);
  if (s.kind === "guide") {
    // Health guides: official guidance + links + a "last checked" date, no quiz.
    req(s, ["checked"]); arr(s, ["guidance", "help_when", "links"]);
    (s.links || []).forEach(l => { if (!l.t || !/^https:\/\//.test(l.url)) errs.push(`${s.id}: bad link ${l.t}`); });
    if (s.scenarios) errs.push(`${s.id}: guides don't have scenarios`);
  } else if (s.kind === "learn") {
    // Learning: what and when. Sections of items, official links, a "last checked" date, no quiz.
    req(s, ["age", "checked"]); arr(s, ["sections", "links"]);
    (s.sections || []).forEach(([h, items], i) => { if (!h || !Array.isArray(items) || !items.length) errs.push(`${s.id}: bad section ${i}`); });
    (s.links || []).forEach(l => { if (!l.t || !/^https:\/\//.test(l.url)) errs.push(`${s.id}: bad link ${l.t}`); });
    if (s.scenarios) errs.push(`${s.id}: learn cards don't have scenarios`);
  } else if (s.kind === "try") {
    // Try this at home: steps, what you'll see, what it shows. No quiz.
    req(s, ["age", "see", "shows"]); arr(s, ["try"]);
    if (s.scenarios) errs.push(`${s.id}: try cards don't have scenarios`);
  } else {
    req(s, ["going_on", "why"]); arr(s, ["say", "avoid", "steps", "scenarios"]);
  }
  (s.scenarios || []).forEach((sc, i) => {
    if (!sc.q) errs.push(`${s.id}#${i}: no question`);
    if (!sc.options || sc.options.length !== 3) errs.push(`${s.id}#${i}: need exactly 3 options`);
    else {
      if (!Number.isInteger(sc.best) || sc.best < 0 || sc.best > 2) errs.push(`${s.id}#${i}: bad best index`);
      sc.options.forEach((o, j) => { if (!o.t || !o.why) errs.push(`${s.id}#${i} option ${j}: missing t/why`); });
    }
  });
}
// Kids cards should each have 3+ scenarios so practice doesn't repeat.
for (const s of situations) if (s.stage === "kids" && !s.kind && s.scenarios.length < 3) errs.push(`${s.id}: only ${s.scenarios.length} scenarios (kids cards need 3+)`);
for (const g of stages) if (!situations.some(s => s.stage === g.id)) errs.push(`stage ${g.id} has no cards`);
if (!help || !help.lines.length || !help.crying.length) errs.push("help page content missing");
// Paths and the same-page check-in must point at real cards and stages.
for (const p of window.CONTENT.paths || []) { if (!p.id || !p.title || !p.when || !p.steps.length) errs.push(`path ${p.id}: incomplete`); if (!stageIds.has(p.stage)) errs.push(`path ${p.id}: unknown stage ${p.stage}`); p.steps.forEach(id => { if (id !== "help" && !ids.has(id)) errs.push(`path ${p.id}: unknown card ${id}`); }); }
// Every card sits on at least one roadmap path.
{ const onPath = new Set((window.CONTENT.paths || []).flatMap(p => p.steps)); for (const id of ids) if (!onPath.has(id)) errs.push(`card ${id}: not on any path`); }
// Related cards must exist.
for (const s of situations) (s.related || []).forEach(id => { if (!ids.has(id) || id === s.id) errs.push(`${s.id}: bad related card ${id}`); });
const T = window.CONTENT.together;
if (!T || !T.general.length) errs.push("same-page check-in missing");
else Object.keys(T.byStage).forEach(k => { if (!stageIds.has(k)) errs.push(`same-page: unknown stage ${k}`); });
const n = situations.reduce((a, s) => a + (s.scenarios || []).length, 0);
if (errs.length) { console.error(errs.join("\n")); process.exit(1); }
console.log(`OK: ${situations.length} cards (${situations.filter(s => s.kind === "guide").length} health guides, ${situations.filter(s => s.kind === "try").length} try-at-home, ${situations.filter(s => s.kind === "learn").length} learning), ${n} scenarios, ${stages.length} stages`);
