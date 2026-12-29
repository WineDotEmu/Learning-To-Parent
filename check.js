// Run: node check.js   Validates the content so a typo can't break the app.
global.window = {};
require("./content/situations.js");
require("./content/kids-extra.js");
require("./content/early-years.js");
require("./content/kids-health.js");
require("./content/kids-safety.js");
require("./content/development-food.js");
require("./content/family-life.js");
require("./content/teens.js");
require("./content/young-adults.js");
require("./content/try-at-home.js");
require("./content/learning.js");
require("./content/library.js");
require("./content/feelings.js");
require("./content/extras.js");
require("./content/look-up.js");
require("./content/topics.js");
require("./content/checks.js");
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
// Look-up cards sit only on look-up paths of 2–7 guides; everyday ideas are kept apart from official guidance.
for (const p of window.CONTENT.paths) if (p.look && (p.steps.length < 2 || p.steps.length > 7 || p.steps.some(id => !(situations.find(s => s.id === id) || {}).look))) errs.push(`path ${p.id}: look-up paths need 2–7 look-up cards`);
for (const s of situations) if (s.ideas && (s.kind !== "guide" || !s.ideas.length || s.ideas.some(x => s.guidance.includes(x)))) errs.push(`${s.id}: bad ideas`);
// Related cards must exist.
for (const s of situations) (s.related || []).forEach(id => { if (!ids.has(id) || id === s.id) errs.push(`${s.id}: bad related card ${id}`); });
// The birth date list must point at real cards, with sensible windows and no gaps in the years at home.
const TL = window.CONTENT.timeline || [];
TL.forEach(x => { if (!ids.has(x.id) || !x.t || !(x.from < x.to)) errs.push(`timeline: bad entry ${x.id} ${x.from}`); });
for (let m = -9; m < 240; m++) if (!TL.some(x => x.from <= m && m < x.to)) errs.push(`timeline: nothing for month ${m}`);
// Search and age sums.
require("./find.js");
const F = window.FIND, top = (q, id, n = 3) => { const r = F.search(q, situations).slice(0, n).map(s => s.id); if (!r.includes(id)) errs.push(`search "${q}": wanted ${id}, got ${r}`); };
top("fussy eating", "eating"); top("lunchbox", "food-lunchbox"); top("stammer", "dev-speech-clear"); top("my son won't go to school", "school-refusal"); top("nits", "kids-lice-worms"); top("my child is choking", "kids-cpr-choking"); top("vomiting", "kids-tummy"); top("biting", "aggression", 5); top("my son hits", "aggression"); top("speech", "dev-speech-clear"); top("sore ears", "kids-chest-ears"); top("car seat", "safe-car-seats"); top("bed wetting", "bedwetting"); top("adhd", "dev-adhd"); top("suicide", "teen-mental-health"); top("burnout", "fam-burnout"); top("moving house", "move-house"); top("coming out", "teen-coming-out"); top("twins", "fam-twins"); top("pimples", "teen-acne"); top("tummy pain", "az-appendicitis", 5); top("pink eye", "az-conjunctivitis"); top("migraine", "az-headaches"); top("seizure", "az-epilepsy", 5); top("nightmares", "sleep-nightmares"); top("limp", "az-limping"); top("uti", "az-uti"); top("period pain", "teen-period-pain"); top("home school", "home-schooling", 5); top("eczema", "kids-eczema-hayfever"); top("fever", "kids-medicines", 6); top("weaning", "bf-weaning"); top("snoring", "sleep-snoring");
// The layout: every card has one topic, one group and an age range, and no group is too long to scan.
const { topics, place, ages, placedTwice } = window.CONTENT;
for (const id of ids) if (!place[id]) errs.push(`${id}: no topic in topics.js`);
for (const id of Object.keys(place)) { const p = place[id]; if (!ids.has(id)) errs.push(`topics.js: unknown card ${id}`); if (!(p.from < p.to)) errs.push(`topics.js: bad ages for ${id}`); if (!ages.some(a => p.from < a.to && p.to > a.from)) errs.push(`topics.js: ${id} never shows`); }
placedTwice.forEach(id => errs.push(`topics.js: ${id} placed twice`));
for (const t of topics) for (const g of t.groups) { g.also.forEach(id => { if (!ids.has(id)) errs.push(`topics.js: unknown card ${id}`); }); for (const a of ages) { const n = [...g.own, ...g.also].filter(id => place[id].from < a.to && place[id].to > a.from).length; if (n > 20) errs.push(`topics.js: ${g.title} has ${n} cards at ${a.t}`); } }
// A card's topic ages must cover the ages written on the card itself.
for (const s of situations) if (s.age && !/all ages/i.test(s.age)) { const n = (s.age.replace(/½/g, ".5").match(/\d*\.?\d+/g) || []).map(Number), unit = /year|\(/i.test(s.age) ? 1 : /week/i.test(s.age) ? 52 : 12, p = place[s.id]; if (n.length && p && (p.from > n[0] / unit + 0.1 || (n[1] && p.to < n[1] / unit - 0.1))) errs.push(`${s.id}: says "${s.age}" but shows ${p.from}–${p.to}`); }
// Safety cards that must never be hidden at these ages.
const must = (id, ...at) => at.forEach(y => { const p = place[id]; if (!(p.from <= y && y < p.to)) errs.push(`${id}: hidden at age ${y}`); });
["kids-anaphylaxis", "kids-burns", "kids-poison-swallowed", "kids-head-injury", "az-epilepsy", "safe-water", "protect-if-told", "az-measles", "az-whooping-cough"].forEach(id => must(id, 0, 2, 4, 6, 10, 14));
["kids-cpr-choking", "kids-sick-signs", "kids-medicines", "kids-asthma", "kids-slow-signs", "az-appendicitis"].forEach(id => must(id, 1, 2, 4, 6, 10, 14)); must("baby-choking", 0); must("unwell-newborn", 0); must("safe-sleep", -0.5, 0, 0.5); must("safe-car-seats", 0, 2, 6); must("teen-mental-health", 10, 14); must("teen-self-harm", 10, 14); must("teen-online-safety", 10, 14);
// Five-minute checks: every age 3-12 is covered, every question is well formed, and every sum is right (worked out again here).
const checks = window.CONTENT.checks;
for (let y = 3; y < 12; y++) if (checks.filter(c => c.from <= y && y < c.to).length !== 1) errs.push(`checks: age ${y} needs exactly one level`);
for (const c of checks) { if (!ids.has(c.learn)) errs.push(`checks ${c.id}: unknown card ${c.learn}`);
  for (const k of ["maths", "words"]) for (const [name, how, make] of c[k]) { const seen = new Set(); if (!how) errs.push(`checks ${c.id} ${name}: no next step`);
    for (let i = 0; i < 300; i++) { const q = make(), o = (q.opts || []).map(String), m = /^(\d+) ([+−×÷]) (\d+) = \?$/.exec(q.ask), bad = why => errs.push(`checks ${c.id} ${name}: ${why} in ${JSON.stringify(q)}`);
      seen.add(q.ask + q.show + (o[0] || q.answer));
      if (!q.ask || (q.opts ? o.length < 2 || new Set(o).size !== o.length : !q.answer) || /undefined|NaN/.test(JSON.stringify(q))) { bad("bad question"); break; }
      if (m) { const a = +m[1], b = +m[3], v = { "+": a + b, "−": a - b, "×": a * b, "÷": a / b }[m[2]]; if (+o[0] !== v) { bad("wrong answer"); break; } } }
    if (seen.size < 2) errs.push(`checks ${c.id} ${name}: only one question`); } }
// The library: every title lands on exactly one age page, with its age on the label, and every collection is real.
{ const lib = window.CONTENT.library, shelves = situations.filter(s => s.shelf), seen = new Set();
  for (const p of lib.picks) { const at = shelves.filter(s => s.shelf.groups.some(g => g[1].includes(p))).length, key = p.kind + p.title;
    if (at !== 1) errs.push(`library: ${p.title} is on ${at} age pages`); if (seen.has(key)) errs.push(`library: ${p.title} listed twice`); seen.add(key);
    if (!p.text || !lib.types[p.kind][p.type] || (p.set && !lib.sets.some(x => x.title === p.set)) || (p.until && p.until <= p.age)) errs.push(`library: bad entry ${p.title}`); }
  for (const x of lib.sets) if (x.picks.length < 2 && !x.picks[0].books) errs.push(`library: collection ${x.title} has ${x.picks.length} titles`);
  // Discworld: all 41 novels, each once. Every series has its list, and no list is left without a series.
  const disc = lib.sets.find(x => x.id === "discworld").picks.filter(p => p.kind === "read").flatMap(p => p.books ? window.CONTENT.bookTitles(p) : [p.title]); if (disc.length !== 41 || new Set(disc).size !== 41) errs.push(`library: Discworld has ${new Set(disc).size} of 41 books`);
  for (const p of lib.picks) if (p.type === "series") { const l = window.CONTENT.bookTitles(p); if (!l.length) errs.push(`library: ${p.title} has no book list`); if (new Set(l).size !== l.length) errs.push(`library: ${p.title} lists a book twice`); }
  for (const t of lib.listed) if (!lib.picks.some(p => p.title === t && p.books)) errs.push(`library: book list for unknown series ${t}`);
  if (/skip/i.test(JSON.stringify(shelves) + JSON.stringify(lib))) errs.push("library: no \"skip these\" lists"); }
// Everyday searches: a section door, or the right card in the top 3.
const door = (q, want) => { const s = F.section(q, topics), got = s ? s.t.id + (s.at === undefined ? "" : "/" + (s.t.groups[s.at] || { title: "?" }).title) : "none"; if (got !== want) errs.push(`search "${q}": wanted section ${want}, got ${got}`); };
door("quiz", "play"); door("test my child", "play"); door("exercises for my 5 year old", "play"); door("learning", "learn/By age"); door("is my child on track", "learn/By age"); door("what should my 6 year old learn", "learn/By age"); door("what to watch", "learn/What to watch"); door("books for a 9 year old", "learn/What to read"); door("what to read", "learn/What to read"); door("times tables", "learn/Maths"); door("how to teach reading", "learn/Reading and talking"); door("not talking yet", "learn/Reading and talking"); door("my child is naughty", "feel/Tantrums, hitting and not listening"); door("first aid", "health/First aid"); door("fever", "none"); door("rash", "none");
top("fever", "kids-medicines"); top("wont poo in the toilet", "toilet-poo", 1); top("only poos in a nappy", "toilet-poo"); top("climbing out of cot", "cot-to-bed", 1); top("camping", "camping-walks", 1); top("bushwalk", "camping-walks", 1); top("hiking", "camping-walks", 1); top("board games", "family-games", 1); top("sore loser", "family-games"); top("keeping secrets", "private-tell"); top("gagging", "solids-allergy"); top("shrek", "shows-7-9"); top("muppets", "shows-5-6", 5); top("ducktales", "shows-5-6", 1); top("disney", "shows-7-9", 3); top("disney movies", "shows-7-9", 3); top("octonauts", "shows-2-4", 1); top("elinor wonders why", "shows-5-6", 1); top("hey warrior", "feel-words", 1); top("charlottes web", "books-7-9", 1); top("books about worry", "feel-words", 3); top("discworld", "books-13-15", 1); top("boy and the heron", "shows-10-12", 1); top("head injury", "kids-head-injury", 1); top("bee sting", "kids-bites-stings", 1); top("roald dahl", "books-7-9", 1); top("the twits", "books-7-9", 1); top("enormous crocodile", "books-5-6", 1); top("narnia", "books-7-9", 1); top("wind in the willows", "shows-5-6", 1); top("studio ghibli", "shows-10-12"); top("studio ghibli", "shows-5-6"); top("peter rabbit", "shows-2-4"); top("winnie the pooh", "shows-2-4"); top("homework", "homework", 1); top("potty training", "toilet-training", 1); top("swallowed a battery", "kids-poison-swallowed", 1); top("bee sting", "kids-bites-stings", 1); top("earache", "kids-chest-ears"); top("wont share", "sharing"); top("depressed", "mind-depression"); top("drugs", "teen-substances", 1); top("divorce", "separation-divorce", 1); top("chickenpox", "az-chickenpox", 1); top("wont eat dinner", "eating", 1); top("bullied", "bullying", 1); top("screen time", "screens"); top("choking", "baby-choking"); top("choking", "kids-cpr-choking");
const named = (q, want) => { const r = F.titles(q, window.CONTENT.library), got = [...r.sets, ...r.picks].map(x => x.title); if (want ? !got.includes(want) : got.length) errs.push(`title "${q}": wanted ${want || "nothing"}, got ${got}`); };
named("harry potter", "Harry Potter"); named("deltora", "Deltora Quest"); named("dahl", "Roald Dahl"); named("roald dahl", "Roald Dahl"); named("frozen", "Frozen"); named("twits", "The Twits"); named("ghibli", "Studio Ghibli"); named("studio ghibli", "Studio Ghibli"); named("muppets", "The Muppets"); named("fever", ""); named("guards guards", "Discworld: The City Watch"); named("mort", "Discworld: Death"); named("discworld", "Discworld"); named("lake of tears", "Deltora Quest"); named("night", ""); named("after", "Once and the Felix books"); named("babies", ""); named("choking", ""); named("", "");
if (F.search("", situations).length || F.search("zzqx", situations).length) errs.push("search: empty or nonsense words should find nothing");
const age = (dob, now, want) => { const got = F.months(dob, new Date(now + "T12:00")); if (got !== want) errs.push(`age ${dob} at ${now}: wanted ${want}, got ${got}`); };
age("2022-12-26", "2026-12-26", 48); age("2022-12-27", "2026-12-26", 47); age("2027-03-01", "2026-12-26", -3); age("2024-02-29", "2025-02-28", 11); age("junk", "2026-12-26", null);
const T = window.CONTENT.together;
if (!T || !T.general.length) errs.push("same-page check-in missing");
else Object.keys(T.byStage).forEach(k => { if (!stageIds.has(k)) errs.push(`same-page: unknown stage ${k}`); });
const n = situations.reduce((a, s) => a + (s.scenarios || []).length, 0);
if (errs.length) { console.error(errs.join("\n")); process.exit(1); }
console.log(`OK: ${situations.length} cards (${situations.filter(s => s.kind === "guide").length} guides, ${situations.filter(s => s.kind === "try").length} try-at-home, ${situations.filter(s => s.kind === "learn").length} learning), ${n} scenarios, ${stages.length} stages`);
