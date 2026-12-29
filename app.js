(function () {
  const C = window.CONTENT;
  const app = document.getElementById("app");

  // Light/dark button: follows the device until tapped, then remembers the choice in this browser.
  const themeBtn = document.getElementById("theme"), dark = () => (document.documentElement.dataset.theme || (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light")) === "dark";
  const showTheme = () => {
    const d = dark(); themeBtn.textContent = d ? "☀️" : "🌙"; themeBtn.setAttribute("aria-label", d ? "Switch to light mode" : "Switch to dark mode"); themeBtn.title = themeBtn.getAttribute("aria-label");
    const m = document.querySelector('meta[name="theme-color"]'); if (m) m.content = d ? "#172019" : "#3d7356";
  };
  if (themeBtn) {
    themeBtn.onclick = () => { const t = dark() ? "light" : "dark"; document.documentElement.dataset.theme = t; try { localStorage.setItem("parenting-toolkit-theme", t); } catch (e) {} showTheme(); };
    matchMedia("(prefers-color-scheme: dark)").addEventListener("change", showTheme);
    showTheme();
  }

  const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const byId = id => C.situations.find(s => s.id === id);
  const li = a => a.map(x => `<li>${esc(x)}</li>`).join("");
  const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

  // Progress lives in this browser only; the app works fine if storage is blocked.
  const KEY = "parenting-toolkit-progress";
  const load = () => { try { return JSON.parse(localStorage.getItem(KEY)) || { answered: 0, correct: 0 }; } catch (e) { return { answered: 0, correct: 0 }; } };
  const save = p => { try { localStorage.setItem(KEY, JSON.stringify(p)); } catch (e) { /* ignore */ } };

  // Ticks for paths and the same-page check-in: per browser, optional.
  const TKEY = "parenting-toolkit-ticks";
  const ticks = () => { try { return JSON.parse(localStorage.getItem(TKEY)) || {}; } catch (e) { return {}; } };
  const setTick = (k, v) => { const t = ticks(); if (v) t[k] = 1; else delete t[k]; try { localStorage.setItem(TKEY, JSON.stringify(t)); } catch (e) {} };
  const plural = (n, w) => `${n} ${w}${n === 1 ? "" : "s"}`;

  const allScenarios = () => C.situations.flatMap(s => (s.scenarios || []).map((sc, i) => ({ s, sc, i })));
  const practisable = () => C.situations.filter(s => s.scenarios && s.scenarios.length);

  const stageById = id => C.stages.find(g => g.id === id), topicById = id => C.topics.find(t => t.id === id), topicOf = s => topicById(C.place[s.id].topic);

  // One child's birth (or due) date, kept in this browser only. shortcut: one child, add a list if families ask for more.
  const DKEY = "parenting-toolkit-dob", F = window.FIND;
  const getDob = () => { try { return localStorage.getItem(DKEY) || ""; } catch (e) { return ""; } };
  const setDob = v => { try { if (v) localStorage.setItem(DKEY, v); else localStorage.removeItem(DKEY); return true; } catch (e) { return false; } };
  const childMonths = () => F.months(getDob(), new Date());

  const links = ls => `<div class="linkbtns">${ls.map(l => `<a class="pbtn soft" href="${esc(l.url)}" target="_blank" rel="noopener">${esc(l.t)} <span aria-hidden="true">↗</span></a>`).join("")}</div>`;
  const tel = n => `<a class="pbtn call" href="tel:${n.replace(/\s/g, "")}">📞 ${esc(n)}</a>`;

  // The child's age: the button tapped last, else the birth date, else the old saved stage. Null means "not chosen", which shows every age.
  const AKEY = "parenting-toolkit-age", SKEY = "parenting-toolkit-stage", STAGE_AGE = { trying: 0, expecting: 0, newborn: 1, baby: 1, toddler: 2, teens: 6, adults: 7 };
  const read = k => { try { return localStorage.getItem(k); } catch (e) { return null; } };
  const keep = (k, v) => { try { if (v === null) localStorage.removeItem(k); else localStorage.setItem(k, v); } catch (e) {} };
  const ageAt = m => C.ages.findIndex(a => m / 12 < a.to);
  let picked = C.ages[read(AKEY)] && read(AKEY) !== null ? +read(AKEY) : null, wide = false; // wide: "show all ages", until an age is tapped
  const age = () => { if (picked !== null) return picked; const m = childMonths(); if (m !== null) return ageAt(Math.min(m, 1187)); const g = STAGE_AGE[read(SKEY)]; return g === undefined ? null : g; };
  const setAge = i => { picked = i; wide = false; keep(AKEY, i); };
  // The story chapter for that age. Trying/expecting and newborn/baby share an age button, so the saved stage decides between them.
  const getStage = () => { const i = age(), g = read(SKEY); return i === null ? (stageById(g) ? g : "kids") : STAGE_AGE[g] === i ? g : C.ages[i].stage; };
  const fits = (s, i = age()) => { const c = C.place[s.id], a = C.ages[i]; return i === null || (c.from < a.to && c.to > a.from); };
  const short = n => n < 2 && n % 1 ? Math.round(n * 12) + " months" : n + (n === 1 ? " year" : " years");
  const ageLabel = s => { const { from, to } = C.place[s.id]; return s.age || (to <= 0 ? "Pregnancy" : to === 99 ? (from >= 20 ? "20 and up" : from < 1 ? "Any age" : `From ${short(from)}`) : from < 0 ? `Pregnancy to ${short(to)}` : from === 0 ? `Birth to ${short(to)}` : from % 1 && from < 2 ? `${short(from)} to ${short(to)}` : `${from}–${short(to)}`); };

  const row = (s, small) => `<a class="row2" href="#/s/${s.id}"><span class="e" aria-hidden="true">${s.emoji}</span><span class="t">${esc(s.title)}<small>${esc(small || ageLabel(s))}</small></span><span aria-hidden="true">›</span></a>`;
  const door = t => `<a class="door" style="--tone:var(--${t.tone})" href="#/t/${t.id}"><b><span aria-hidden="true">${t.emoji}</span> ${esc(t.title)}</b><small>${esc(t.blurb)}</small></a>`;
  const ageChips = () => `<div class="chips" role="group" aria-label="Your child's age">${C.ages.map((a, i) => `<button data-age="${i}" aria-pressed="${!wide && i === age()}">${esc(a.t)}</button>`).join("")}</div>`;
  // Tapping an age redraws the page it sits on and keeps the keyboard focus there.
  const wireAges = draw => {
    app.querySelectorAll("[data-age]").forEach(b => b.onclick = () => { setAge(+b.dataset.age); draw(); app.querySelector(`[data-age="${b.dataset.age}"]`).focus({ preventScroll: true }); });
    const on = app.querySelector('.chips [aria-pressed="true"]'); if (on) on.parentElement.scrollLeft = on.offsetLeft - on.parentElement.offsetLeft - 60;
  };

  // Folded lists you opened stay open while you look at a card and come back.
  const opened = new Set(["learn:0"]);
  const wireFolds = () => app.querySelectorAll("details[data-k]").forEach(d => d.ontoggle = () => opened[d.open ? "add" : "delete"](d.dataset.k));

  // Can they do it yet? The five-minute checks from content/checks.js.
  const checksFor = i => C.checks.filter(c => i === null || (c.from < C.ages[i].to && c.to > C.ages[i].from));
  const checkBtns = c => `<a class="pbtn soft" href="#/check/${c.id}/maths" aria-label="${esc(c.t)}: numbers">🔢 Numbers</a><a class="pbtn soft" href="#/check/${c.id}/words" aria-label="${esc(c.t)}: words">📖 Words</a>`;
  const checkBox = i => {
    const l = checksFor(i);
    if (i !== null && C.ages[i].to <= 3 && C.ages[i].to > 0) return `<div class="box"><h2>✅ Can they do it yet?</h2>${row(byId("milestones"), "What most babies and toddlers can do, and when to ask for help")}</div>`;
    return l.length ? `<div class="box"><h2>✅ Can they do it yet?</h2><p class="src">Five minutes, side by side. You'll see what they know and what to try next.</p>${l.map(c => `<div class="lvl"><b>${esc(c.t)}${/^Ages/.test(c.t) ? "" : ` <span class="src">ages ${c.from}–${c.to}</span>`}</b><div class="linkbtns">${checkBtns(c)}</div></div>`).join("")}</div>` : "";
  };
  // The child's exact age if we know it, else the middle of the chosen range. Used to choose what comes first, never to hide anything.
  const aboutAge = () => { const m = childMonths(), i = age(); return i === null ? null : picked === null && m !== null ? m / 12 : (C.ages[i].from + C.ages[i].to) / 2; };

  function checkPage(id, subj) {
    const c = C.checks.find(x => x.id === id), k = C.checks.indexOf(c);
    if (!c || !["maths", "words"].includes(subj)) return topicPage("play");
    const skills = c[subj], got = skills.map(() => 0), asked = skills.map(() => 0), seen = new Set(), total = skills.length * 2;
    const name = subj === "maths" ? "Numbers" : "Words", other = subj === "maths" ? "words" : "maths", easier = C.checks[k - 1], harder = C.checks[k + 1];
    const head = `<p><a class="pbtn soft back" href="#/t/play">← Play and test</a></p><h1>${subj === "maths" ? "🔢" : "📖"} ${name}: ${esc(c.t)}</h1>`;
    let n = 0;
    const next = () => {
      if (n === total) return done();
      const at = n % skills.length; let q, key, tries = 0;
      do { q = skills[at][2](); key = [q.ask, q.show, (q.opts || [q.answer])[0]].join("|"); } while (seen.has(key) && ++tries < 30); // no repeats in one check
      seen.add(key); n++;
      app.innerHTML = `${head}${n === 1 ? `<p class="sub">${c.from < 7 ? "Read each question out loud." : "Let them read, or read it together."} Stop whenever it isn't fun.</p>` : ""}
        <p class="src">Question ${n} of ${total}</p><span class="meter"><span style="width:${100 * (n - 1) / total}%"></span></span>
        <div class="card ask"><h2 id="ask" tabindex="-1">${esc(q.ask)}</h2>${q.show ? `<p class="show${/[.!?]/.test(q.show) ? " text" : ""}">${esc(q.show)}</p>` : ""}
        ${q.opts ? `<div class="opts" id="opts">${shuffle(q.opts.map((o, i) => ({ o, i }))).map(x => `<button data-i="${x.i}">${esc(x.o)}</button>`).join("")}</div>`
          : `${q.answer && q.answer !== q.show ? `<p><b>Look for:</b> ${esc(q.answer)}</p>` : ""}<div class="opts" id="opts"><button data-i="0">✓ They did it</button><button data-i="1">Not yet</button></div>`}
        <div id="after" role="status"></div></div>
        <div class="row"><button id="stop">Finish now</button>${easier ? `<a class="pbtn soft" href="#/check/${easier.id}/${subj}">Too hard? Go easier</a>` : ""}</div>`;
      if (n > 1) document.getElementById("ask").focus({ preventScroll: true });
      window.scrollTo(0, 0);
      document.getElementById("stop").onclick = done;
      document.getElementById("opts").onclick = e => {
        const b = e.target.closest("button"); if (!b || b.disabled) return;
        const right = b.dataset.i === "0"; asked[at]++; if (right) got[at]++;
        if (!q.opts) return next();
        document.querySelectorAll("#opts button").forEach(x => { x.disabled = true; if (x.dataset.i === "0") x.classList.add("good"); });
        document.getElementById("after").innerHTML = `<p><b>${right ? "Yes, that's it!" : "Good try. The right answer is green."}</b></p><button class="primary" id="go">${n === total ? "See how they went" : "Next question"}</button>`;
        const go = document.getElementById("go"); go.onclick = next; go.focus({ preventScroll: true }); go.scrollIntoView({ block: "nearest" });
      };
    };
    const done = () => {
      const res = skills.map(([t, how], i) => ({ t, how, s: !asked[i] ? 0 : got[i] === asked[i] ? 3 : got[i] ? 2 : 1 })).filter(x => x.s);
      const learning = res.filter(x => x.s < 3), all = res.length === skills.length && !learning.length;
      app.innerHTML = `${head}<h2 id="ask" tabindex="-1">${!res.length ? "No questions done yet" : all ? "They know all of this" : "How they went"}</h2>
        ${res.length ? `<div class="box"><ul class="res">${res.map(x => `<li><span class="pill${x.s === 3 ? "" : " wait"}">${["", "Not yet", "Getting there", "Got it"][x.s]}</span> ${esc(x.t)}</li>`).join("")}</ul></div>` : ""}
        ${learning.length ? `<div class="card"><h2>What to try next</h2><ul>${learning.slice(0, 3).map(x => `<li><b>${esc(x.t)}:</b> ${esc(x.how)}</li>`).join("")}</ul></div>` : ""}
        <div class="linkbtns">${all && harder ? `<a class="pbtn" href="#/check/${harder.id}/${subj}">Try the next step: ${esc(harder.t)}</a>` : ""}${easier && learning.length > 2 ? `<a class="pbtn" href="#/check/${easier.id}/${subj}">Try the step before: ${esc(easier.t)}</a>` : ""}<button class="btn" id="again">New questions</button><a class="pbtn soft" href="#/check/${c.id}/${other}">Now try ${other === "maths" ? "numbers" : "words"}</a></div>
        <div class="box">${row(byId(c.learn), "What's taught at this age, and how to help")}</div>
        <div class="tip">This is a quick look, not a school test. Children learn at different times, and two questions can't settle anything. If you've been worried for a while, talk to their teacher or your GP. ${c.from >= 5 ? '<a href="#/s/dev-learning">Dyslexia and trouble with numbers</a>' : '<a href="#/s/dev-assessment">Getting an assessment</a>'}</div>`;
      window.scrollTo(0, 0); document.getElementById("ask").focus({ preventScroll: true });
      document.getElementById("again").onclick = () => checkPage(id, subj);
    };
    next();
  }

  function home() {
    wide = false;
    const i = age(), g = stageById(getStage()), cm = childMonths(), day = Math.floor(Date.now() / 864e5);
    const inTopic = id => C.situations.filter(s => C.place[s.id].topic === id && fits(s));
    const y = aboutAge(), hit = s => { const p = C.place[s.id]; return p.from <= y && y < p.to; };
    const span = s => C.place[s.id].to - C.place[s.id].from;
    const plays = inTopic("play"), play = plays[day % plays.length], learn = inTopic("learn").filter(s => s.kind === "learn").sort((a, b) => hit(b) - hit(a) || span(a) - span(b))[0], check = y === null ? null : C.checks.find(c => c.from <= y && y < c.to);
    app.innerHTML = `<h1>How old is your child?</h1>${ageChips()}
      <a class="searchbox" href="#/search">🔍 Try "fever" or "times tables"</a>
      <div class="doors">${C.topics.filter(t => inTopic(t.id).length).map(door).join("")}</div>
      ${i === null ? "" : `<div class="box"><h2>Good for right now</h2>${learn ? row(learn, "What to learn · " + learn.age) : ""}${check ? `<a class="row2" href="#/check/${check.id}/${day % 2 ? "words" : "maths"}"><span class="e" aria-hidden="true">✅</span><span class="t">Can they do it yet? ${day % 2 ? "Words" : "Numbers"}<small>5-minute check · ${esc(check.t)}</small></span><span aria-hidden="true">›</span></a>` : ""}${play ? row(play, "Game for today · " + play.blurb) : ""}
        <button class="row2" data-sheet="today"><span class="e" aria-hidden="true">☀️</span><span class="t">Today's tip<small class="clamp">${esc(todayPick().tip)}</small></span><span aria-hidden="true">›</span></button></div>`}
      <details class="box" data-k="home:parents"${opened.has("home:parents") ? " open" : ""}><summary>For parents <span class="src">What's next, practice, weekly check-in</span></summary>
        <a class="row2" href="#/next"><span class="e" aria-hidden="true">🎂</span><span class="t">What's next<small>${cm === null ? "Add a birth date to see what's coming" : `Your child is ${esc(F.ageText(cm))}`}</small></span><span aria-hidden="true">›</span></a>
        <a class="row2" href="#/practice"><span class="e" aria-hidden="true">💬</span><span class="t">Practise what to say<small>Tricky moments, for you to try</small></span><span aria-hidden="true">›</span></a>
        <button class="row2" data-sheet="together"><span class="e" aria-hidden="true">🤝</span><span class="t">Same-page check-in<small id="together-count"></small></span><span aria-hidden="true">›</span></button></details>
      <dialog id="sheet" aria-labelledby="sheet-title"><div class="sheet-head"><b id="sheet-title"></b><button class="x" aria-label="Close">✕</button></div><div id="sheet-body"></div></dialog>`;
    quickCounts(g); wireFolds(); wireAges(home);
    app.querySelectorAll("[data-sheet]").forEach(b => b.onclick = () => openSheet(b.dataset.sheet));
    const d = document.getElementById("sheet");
    d.querySelector(".x").onclick = () => d.close();
    d.onclick = e => { if (e.target === d) d.close(); }; // tap outside the sheet to close
  }

  // One topic: its groups, folded, for the chosen age.
  function topicPage(id, at) {
    const t = topicById(id); if (!t) return home();
    if (t.groups[at]) opened.add(`${id}:${at}`);
    const draw = () => {
      const i = wide ? null : age(), of = g => [...g.own, ...g.also].map(byId).filter(s => fits(s, i));
      const all = t.groups.flatMap(g => g.own), here = all.filter(x => fits(byId(x), i)).length, a = C.ages[i];
      const pool = t.groups.flatMap(g => g.own.map(byId).filter(s => fits(s, i)));
      app.innerHTML = `<h1>${t.emoji} ${esc(t.title)}</h1>${ageChips()}
        ${id === "play" ? `${checkBox(i)}<h2>🧪 Games that show how they think</h2>` : id === "learn" && checksFor(i).length ? `<p><a class="pbtn soft" href="#/t/play">✅ Can they do it yet? 5-minute checks</a></p>` : ""}
        <p class="sub">${id === "play" ? `Any answer is a good answer here. ` : ""}${plural(here, id === "play" ? "game" : "card")} ${a ? (i === 0 ? "for pregnancy" : a.from >= 12 ? "for " + a.t.toLowerCase() : "for ages " + a.t) : "for all ages"}.</p>
        ${id === "play" && pool.length ? `<p><button class="btn primary" id="pick">🎲 Pick one for me</button></p>` : ""}
        ${t.groups.map((g, k) => [g, k, of(g)]).filter(x => x[2].length).map(([g, k, l]) => `<details class="box" data-k="${id}:${k}"${opened.has(`${id}:${k}`) ? " open" : ""}><summary>${g.emoji} ${esc(g.title)} <span class="src">${l.length}</span></summary>${l.map(s => row(s, id === "play" || id === "learn" ? `${s.blurb} · ${ageLabel(s)}` : "")).join("")}</details>`).join("")}
        ${here < all.length ? `<p><button class="btn" id="wide">Show all ages (${all.length - here} more)</button></p>` : ""}
        ${id === "feel" ? `<p><a class="pbtn soft" href="#/practice">💬 Practise what to say</a> <a class="pbtn soft" href="#/fridge">🖨️ Print fridge cards</a></p>` : ""}`;
      wireFolds();
      const w = document.getElementById("wide"); if (w) w.onclick = () => { wide = true; draw(); window.scrollTo(0, 0); };
      const pick = document.getElementById("pick"); if (pick) pick.onclick = () => { location.hash = "#/s/" + pool[Math.floor(Math.random() * pool.length)].id; };
      wireAges(draw);
    };
    draw();
    const target = app.querySelector(`[data-k="${id}:${at}"]`); if (target) target.scrollIntoView({ block: "start" });
  }

  // Shared top and bottom of every card: back to its topic, and what to look at next.
  const cardTop = (s, extra) => { const t = topicOf(s); return `<p><a class="pbtn soft back" href="#/t/${t.id}">← ${esc(t.title)}</a></p>
      <h1>${s.emoji} ${esc(s.title)}</h1><p class="sub">${esc(s.blurb)} ${extra || ""}</p>`; };
  const cardNext = s => {
    const g = topicOf(s).groups.find(x => x.own.includes(s.id)), k = g.own.indexOf(s.id);
    const near = [...new Set([...(s.related || []), ...g.own.slice(k + 1), ...g.own.slice(0, k)])].map(byId).filter(x => (s.related || []).includes(x.id) || fits(x)).slice(0, Math.max(3, (s.related || []).length));
    return near.length ? `<div class="box"><h2>Next</h2>${near.map(x => row(x)).join("")}</div>` : "";
  };

  function guide(s) {
    const warn = `<div class="warn"><b>Get help when:</b><ul>${li(s.help_when)}</ul></div>`, c = C.place[s.id];
    const first = c.topic === "health" && !["First aid", "Frightening moments"].includes(c.group); // in first aid, what to do comes first
    app.innerHTML = `${cardTop(s)}${first ? warn : ""}
      <div class="card"><h2>${s.look ? "What to know and do" : "The official guidance"}</h2><ul>${li(s.guidance)}</ul></div>
      ${s.ideas ? `<div class="card"><h2>Everyday ideas</h2><p class="src">General tips, not from the official pages linked below.</p><ul>${li(s.ideas)}</ul></div>` : ""}
      ${s.partner ? `<div class="card"><h2>For the partner</h2><ul>${li(s.partner)}</ul></div>` : ""}
      ${first ? "" : warn}
      <div class="tip"><b>Try this week:</b> ${esc(s.tip)}</div>
      <div class="card"><h2>Check the source</h2>${links(s.links)}
        <p class="src">Last checked ${esc(s.checked)}. Guidance changes, so check the links, and talk to your GP, midwife or child health nurse about your own situation.</p></div>${cardNext(s)}`;
  }

  function tryCard(s) {
    app.innerHTML = `${cardTop(s, `<span class="pill">${esc(s.age)}</span>`)}
      <div class="card"><h2>Try this</h2><ol>${li(s.try)}</ol></div>
      <div class="card"><h2>What you might see</h2><p>${esc(s.see)}</p><h2>What it shows</h2><p>${esc(s.shows)}</p></div>
      ${s.note ? `<div class="warn"><b>Note:</b> ${esc(s.note)}</div>` : ""}
      <div class="tip">A game, not a test. Ages are averages, and children vary by months either way. If they're not interested, try again in a month or two.</div>
      <p class="src">Based on: ${esc(s.sources.join(" · "))}</p>${cardNext(s)}`;
  }

  // What to watch and read. A title looks the same everywhere: age, what it is, what it teaches, what to know first, and its collection.
  const LIB = C.library, setById = id => LIB.sets.find(x => x.id === id);
  const pickItem = (p, inSet) => { const set = !inSet && LIB.sets.find(x => x.title === p.set); return `<li id="pick-${LIB.picks.indexOf(p)}"><div class="pick"><b>${esc(p.title)}</b><span class="pill learn">${C.pickAge(p)}</span></div>${esc(p.text)}
      ${p.teaches ? `<small>🎓 <b>Teaches:</b> ${esc(p.teaches)}</small>` : ""}${p.note || p.until ? `<small>👀 <b>Know first:</b> ${p.until ? `Watch together until ${p.until}. ` : ""}${esc(p.note || "")}</small>` : ""}
      ${p.books ? `<details class="books"${inSet && C.library.sets.find(x => x.title === p.set).picks.length < 15 ? " open" : ""}><summary>See the books (${C.bookTitles(p).length})</summary>${Object.entries(p.books).map(([h, l]) => `<b>${esc(h)}</b><ol>${li(l)}</ol>`).join("")}</details>` : ""}
      ${set ? `<a class="set" href="#/set/${set.id}">${set.emoji} ${esc(set.title)}</a>` : ""}</li>`; };
  const setBox = kind => `<div class="box"><h2>Or pick a favourite</h2><div class="linkbtns">${LIB.sets.filter(x => x.picks.some(p => p.kind === kind)).map(x => `<a class="pbtn soft" href="#/set/${x.id}">${x.emoji} ${esc(x.title)}</a>`).join("")}</div></div>`;
  const shelfTop = s => { const all = C.situations.filter(x => x.shelf), to = (kind, end) => all.find(x => x.shelf.kind === kind && x.shelf.to === end) || all.findLast(x => x.shelf.kind === kind), { kind, to: end } = s.shelf;
    const tab = (x, t, on) => `<a href="#/s/${x.id}"${on ? ' aria-current="page"' : ""}>${t}</a>`;
    return `<nav class="chips" aria-label="Watch or read">${tab(to("watch", end), "🍿 Watch", kind === "watch")}${tab(to("read", end), "📚 Read", kind === "read")}</nav>
      <nav class="chips" aria-label="Age">${all.filter(x => x.shelf.kind === kind).map(x => tab(x, `${x.shelf.from}–${x.shelf.to}`, x === s)).join("")}</nav>`; };
  function setPage(id) {
    const x = setById(id); if (!x) return home();
    const part = (kind, title) => { const l = x.picks.filter(p => p.kind === kind).sort((a, b) => a.age - b.age); return l.length ? `<div class="box"><h2>${title}</h2><ul class="picks">${l.map(p => pickItem(p, true)).join("")}</ul></div>` : ""; };
    app.innerHTML = `<p><a class="pbtn soft back" href="#/t/learn">← Learning and school</a></p><h1>${x.emoji} ${esc(x.title)}</h1><p class="sub">${esc(x.intro)}</p>
      ${part("watch", "🍿 Watch, youngest first")}${part("read", "📚 Read, youngest first")}${setBox(x.picks[0].kind)}`;
  }

  function learnCard(s, pick) {
    app.innerHTML = `${cardTop(s, `<span class="pill learn">${esc(s.age)}</span>`)}
      ${C.checks.filter(c => c.learn === s.id).map(c => `<div class="box"><h2>✅ Can they do it yet? ${esc(c.t)}</h2><div class="linkbtns">${checkBtns(c)}</div></div>`).join("")}
      ${s.shelf ? shelfTop(s) + s.shelf.groups.map(([h, l], i) => `<details class="box" data-k="${s.id}:${i}"${!i || opened.has(`${s.id}:${i}`) ? " open" : ""}><summary>${esc(h)} <span class="src">${l.length}</span></summary><ul class="picks">${l.map(p => pickItem(p)).join("")}</ul></details>`).join("") : ""}
      ${(s.shelf ? s.sections.slice(-1) : s.sections).map(([h, items], i) => `<details class="box"${!i || /what to do|help at home/i.test(h) ? " open" : ""}><summary>${esc(h)}</summary><ul>${li(items)}</ul></details>`).join("")}
      ${s.shelf || s.sets ? setBox(s.sets || s.shelf.kind) : ""}
      <div class="tip"><b>Try this week:</b> ${esc(s.tip)}</div>
      <div class="tip">${s.topic === "feelings" ? "Ages are rough guides, not tests. Children who feel things strongly often need more time and help, and that's not a failure of theirs or yours." : "Ages are ranges, not deadlines. Follow your child's interest, and if it stops being fun, ease off and come back later."}</div>
      <div class="card"><h2>Find out more</h2>${links(s.links)}
        <p class="src">Based on: ${esc(s.sources.join(" · "))}. Last checked ${esc(s.checked)}.</p></div>${cardNext(s)}`;
    if (s.shelf) wireFolds();
    const at = pick && document.getElementById("pick-" + pick); // a title tapped in search: unfold its section and go to it
    if (at) { at.closest("details").open = true; at.scrollIntoView({ block: "start" }); }
  }

  function searchPage(q) {
    try { q = decodeURIComponent(q || ""); } catch (e) { q = ""; }
    app.innerHTML = `<h1>🔍 Find anything</h1>
      <input id="q" type="search" value="${esc(q)}" placeholder="Try: rash, maths, bullying" aria-label="Search all cards" autocomplete="off" enterkeyhint="search">
      <p class="src" id="found" role="status"></p><div id="hits"></div>`;
    const box = document.getElementById("q"), max = 20;
    const show = () => {
      const v = box.value.trim(), all = v ? F.search(v, C.situations) : [], sec = v && F.section(v, C.topics), named = F.titles(v, LIB), found = named.sets.length + named.picks.length;
      document.getElementById("found").textContent = !v ? "Or browse a topic:" : all.length ? (all.length > max ? `Best ${max} of ${all.length} cards` : plural(all.length, "card")) : sec || found ? "" : "Nothing found. Try one simpler word, like \"sleep\" or \"school\".";
      document.getElementById("hits").innerHTML = !v ? `<div class="doors">${C.topics.map(door).join("")}</div>`
        : (sec ? `<a class="door" style="--tone:var(--${sec.t.tone})" href="#/t/${sec.t.id}${sec.at === undefined ? "" : "/" + sec.at}"><b>${sec.t.emoji} ${esc(sec.t.title)}${sec.at === undefined ? "" : ": " + esc(sec.t.groups[sec.at].title.toLowerCase())}</b><small>Open the whole section</small></a>${sec.t.id === "learn" && /Maths|Reading|By age/.test((sec.t.groups[sec.at] || {}).title) ? `<a class="door" style="--tone:var(--mint)" href="#/t/play"><b>✅ Can they do it yet?</b><small>5-minute checks for numbers and words, ages 3–12</small></a>` : ""}` : "")
        + (v && found ? `<div class="box">${named.sets.map(x => `<a class="row2" href="#/set/${x.id}"><span class="e" aria-hidden="true">${x.emoji}</span><span class="t">${esc(x.title)}<small>${plural(x.picks.length, "title")} to watch or read</small></span><span aria-hidden="true">›</span></a>`).join("")}${named.picks.slice(0, 5).map(p => { const at = C.situations.find(s => s.shelf && s.shelf.groups.some(g => g[1].includes(p))); return `<a class="row2" href="#/s/${at.id}/${LIB.picks.indexOf(p)}"><span class="e" aria-hidden="true">${p.kind === "watch" ? "🍿" : "📚"}</span><span class="t">${esc(p.title)} · ${C.pickAge(p)}<small>${esc(p.text)}</small></span><span aria-hidden="true">›</span></a>`; }).join("")}</div>` : "")
        + (all.length ? `<div class="box">${all.slice(0, max).map(s => row(s, `${topicOf(s).title} · ${ageLabel(s)}`)).join("")}</div>` : "");
    };
    // Keep the words in the address, so Back returns to the same results.
    box.oninput = () => { history.replaceState(null, "", "#/search/" + encodeURIComponent(box.value.trim())); show(); };
    show(); if (!q) box.focus({ preventScroll: true });
  }

  function nextPage() {
    const dob = getDob(), m = childMonths();
    const entry = (x, when) => { const s = byId(x.id); return `<li><a class="card stop" href="#/s/${s.id}">${when ? `<span class="kicker">${esc(when)}</span>` : ""}<b>${s.emoji} ${esc(x.t)}</b><span class="src">${esc(s.title)}</span></a></li>`; };
    let body = "";
    if (m !== null) {
      const { now, next } = F.upcoming(C.timeline, m, 6), a = C.ages[ageAt(Math.min(m, 1187))];
      const away = x => { const d = x.from - m; return d < 12 ? `In about ${plural(d, "month")}` : `In about ${plural(Math.round(d / 12), "year")}`; };
      body = `<h2>What matters now</h2>${now.length ? `<ul class="nextlist">${now.map(x => entry(x)).join("")}</ul>` : ""}
        ${next.length ? `<h2>What's coming up</h2><ul class="nextlist">${next.map(x => entry(x, away(x))).join("")}</ul>` : ""}
        <p><a class="btn primary" id="see" href="#/">See everything for this age: ${esc(a.t)}</a></p>
        <p class="src">Ages are a guide, and every child is different. Born early? Go by the due date for development until at least 2, but by the birth date for vaccines.</p>`;
    }
    app.innerHTML = `<p><a class="pbtn soft back" href="#/">← Home</a></p><h1>🎂 What's next</h1>
      <p class="sub">${m === null ? "Add your child's birth date, or your due date, to see what matters at their age." : `Your child is ${esc(F.ageText(m))}.`}</p>
      <form class="card" id="dobform"><label for="dob"><b>Birth date or due date</b></label>
        <div class="row"><input id="dob" type="date" required value="${esc(dob)}"><button class="primary">Save</button>${dob ? '<button type="button" id="forget">Remove</button>' : ""}</div>
        <p class="src" id="dobnote" role="status">It's saved on this device only, and isn't sent anywhere.</p></form>${body}`;
    document.getElementById("dobform").onsubmit = e => {
      e.preventDefault();
      const v = document.getElementById("dob").value, mm = F.months(v, new Date()), note = document.getElementById("dobnote");
      if (mm === null || mm < -10 || mm > 1200) { note.textContent = "That date doesn't look right. Check the year."; return; }
      if (!setDob(v)) { note.textContent = "This browser is blocking storage, so the date can't be saved."; return; }
      picked = null; keep(AKEY, null); keep(SKEY, F.stageFor(mm)); nextPage();
    };
    const see = document.getElementById("see"); if (see) see.onclick = () => { picked = null; keep(AKEY, null); }; // follow the birth date again
    const f = document.getElementById("forget"); if (f) f.onclick = () => { setDob(""); nextPage(); };
  }

  function help() {
    const h = C.help;
    const line = (num, when) => `<li>${tel(num)} ${esc(when)}</li>`;
    app.innerHTML = `<h1>🆘 Help now</h1><div class="warn"><ul class="lines">${line("000", "In danger, can't breathe, or won't wake up")}${line("13 11 26", "Swallowed something: Poisons Information")}${line("1800 022 222", "Not sure if it's serious: healthdirect nurses")}${line("1800 55 1800", "A child or teen needs to talk: Kids Helpline")}</ul></div>
      ${topicById("health").groups.slice(0, 3).map(g => `<details class="box"><summary>${g.emoji} ${esc(g.title)}</summary>${g.own.map(byId).map(s => row(s)).join("")}</details>`).join("")}
      <p class="sub">${esc(h.intro)}</p>
      <div class="card"><h2>Phone lines (Australia)</h2><ul class="lines">${h.lines.map(l => `<li>${tel(l.num)} <b>${esc(l.name)}</b>: ${esc(l.note)}</li>`).join("")}</ul></div>
      ${h.baby ? `<div class="warn"><h2>Worried about your baby</h2><ul>${li(h.baby)}</ul></div>` : ""}
      ${h.pregnancy ? `<div class="warn"><h2>Worried in pregnancy</h2><ul>${li(h.pregnancy)}</ul></div>` : ""}
      <div class="warn"><h2>When the crying won't stop</h2><ol>${li(h.crying)}</ol></div>
      ${h.teen ? `<div class="warn"><h2>Worried about your teen</h2><ol>${li(h.teen)}</ol></div>` : ""}
      <div class="card"><h2>More</h2>${links(h.links)}<p class="src">Last checked ${esc(h.checked)}.</p></div>`;
  }

  function situation(id, pick) {
    const s = byId(id);
    if (!s) return home();
    if (s.kind === "guide") return guide(s);
    if (s.kind === "try") return tryCard(s);
    if (s.kind === "learn") return learnCard(s, pick);
    app.innerHTML = `${cardTop(s)}
      <div class="card"><h2><span class="pill">Say</span></h2><ul class="say">${li(s.say)}</ul>
        <h2><span class="pill bad">Avoid</span></h2><ul class="avoid">${li(s.avoid)}</ul></div>
      <div class="card"><h2>What to do</h2><ol>${li(s.steps)}</ol></div>
      <details class="box"><summary>What's going on, and why this works</summary><p>${esc(s.going_on)}</p><p>${esc(s.why)}</p></details>
      <div class="tip"><b>Try this week:</b> ${esc(s.tip)}</div>
      <p class="src">Sources: ${esc(s.sources.join(" · "))}</p>
      <p><a class="pbtn soft" href="#/fridge/${s.stage}/${s.id}">🖨️ Print as a fridge card</a></p>
      <a class="btn primary" href="#/practice/${s.id}">Practise this (${s.scenarios.length} scenario${s.scenarios.length > 1 ? "s" : ""})</a>${cardNext(s)}`;
  }

  function practice(id) {
    let pool = id && byId(id) && byId(id).scenarios ? allScenarios().filter(x => x.s.id === id) : allScenarios().filter(x => fits(x.s));
    if (!pool.length) pool = allScenarios();
    const pick = pool[Math.floor(Math.random() * pool.length)];
    const { s, sc } = pick;
    const p = load();
    const opts = shuffle(sc.options.map((o, i) => ({ ...o, i })));
    const filter = `<select id="f" aria-label="Choose topic"><option value="">All topics</option>${C.stages.map(g => `<optgroup label="${esc(g.title)}">${practisable().filter(x => x.stage === g.id).map(x => `<option value="${x.id}"${x.id === id ? " selected" : ""}>${esc(x.title)}</option>`).join("")}</optgroup>`).join("")}</select>`;
    app.innerHTML = `<div class="row"><h1 style="flex:1">💬 Practise what to say</h1>${filter}</div>
      <p class="sub">Tricky moments for you to try, not a test for your child.</p>
      <p class="score">Score so far: ${p.correct} of ${p.answered} best answers</p>
      <div class="card"><span class="pill">${s.emoji} ${esc(s.title)}</span><p><b>${esc(sc.q)}</b></p>
      <p>What do you do?</p><div class="opts" id="opts">${opts.map((o, k) => `<button data-k="${k}">${esc(o.t)}</button>`).join("")}</div>
      <div id="after"></div></div>`;
    document.getElementById("f").onchange = e => { location.hash = e.target.value ? "#/practice/" + e.target.value : "#/practice"; };
    const box = document.getElementById("opts");
    box.onclick = e => {
      const b = e.target.closest("button"); if (!b || b.disabled) return;
      const chosen = opts[+b.dataset.k];
      const right = chosen.i === sc.best;
      p.answered++; if (right) p.correct++; save(p);
      document.querySelector(".score").textContent = `Score so far: ${p.correct} of ${p.answered} best answers`;
      [...box.children].forEach((btn, k) => {
        const o = opts[k]; btn.disabled = true;
        if (o.i === sc.best) btn.classList.add("good"); else if (btn === b) btn.classList.add("bad");
        btn.insertAdjacentHTML("beforeend", `<span class="fb">${o.i === sc.best ? "✓ " : ""}${esc(o.why)}</span>`);
      });
      document.getElementById("after").innerHTML = `<p><b>${right ? "Nice, that's the best option." : "Not quite. The best option is highlighted."}</b></p>
        <div class="row"><button class="primary" id="next">Next scenario</button><a class="pbtn" href="#/s/${s.id}">Read the full card</a></div>`;
      document.getElementById("next").onclick = () => practice(id);
    };
  }

  // The part of a card a path stop shows, so the stop teaches something before you tick it. Health guides always keep their warning signs.
  const gist = s => {
    const [h, items] = s.sections ? s.sections.find(([t]) => /^(What to do|In the moment|The five steps)/.test(t)) || s.sections[0] : s.try ? ["Try this", s.try] : s.guidance ? [s.look ? "What to know and do" : "The official guidance", s.guidance] : ["What to do", s.steps];
    return `<details><summary>${esc(h)}</summary><ul>${li(items)}</ul>${s.help_when ? `<div class="warn"><b>Get help when:</b><ul>${li(s.help_when)}</ul></div>` : ""}${s.tip ? `<p><b>Try this week:</b> ${esc(s.tip)}</p>` : ""}<a class="pbtn soft" href="#/s/${s.id}">Read the full card →</a></details>`;
  };

  // The story: eight chapters of family life, folded. Inside, the paths sit under the topic most of their cards belong to.
  const pathTopic = p => { const n = {}; p.steps.forEach(x => { if (byId(x)) { const k = C.place[x].topic; n[k] = (n[k] || 0) + 1; } }); return Object.keys(n).sort((a, b) => n[b] - n[a])[0]; };
  function story(t) {
    const cur = age() === null ? null : getStage();
    app.innerHTML = `<h1>🗺️ The story</h1><p class="sub">Eight chapters of raising a child. Open one to see its short paths, and tick cards off as you go.</p>
      <ol class="story">${C.stages.map(g => {
        const ps = C.paths.filter(p => p.stage === g.id && !p.look), done = p => p.steps.filter(x => t[`path:${p.id}:${x}`]).length, full = ps.filter(p => done(p) === p.steps.length).length;
        return `<li${g.id === cur ? ' class="here"' : ""}><span class="node" aria-hidden="true">${g.emoji}</span><div>${g.id === cur ? '<p class="kicker">You are here</p>' : ""}
          <details class="box" data-k="story:${g.id}"${opened.has("story:" + g.id) ? " open" : ""}><summary>${esc(g.title)} <span class="src">${esc(g.ages)} · ${full ? `${full} of ${ps.length} paths done` : plural(ps.length, "path")}</span></summary><p class="src">${esc(g.intro)}</p>
          ${C.topics.map(x => [x, ps.filter(p => pathTopic(p) === x.id)]).filter(x => x[1].length).map(([x, l]) => `<h3 class="kicker">${x.emoji} ${esc(x.title)}</h3>${l.map(p => `<a class="row2" href="#/paths/${p.id}"><span class="e" aria-hidden="true">${p.emoji}</span><span class="t">${esc(p.title)}<small>${esc(p.when)} · ${done(p) ? `${done(p)} of ${p.steps.length} done` : plural(p.steps.length, "card")}</small></span><span aria-hidden="true">${done(p) === p.steps.length ? "✓" : "›"}</span></a>`).join("")}`).join("")}</details></div></li>`; }).join("")}</ol>`;
    wireFolds();
  }

  // Each path is a road of numbered stops.
  function paths(id) {
    const p = C.paths.find(x => x.id === id), t = ticks();
    if (!p) return story(t);
    const n = p.steps.length;
    app.innerHTML = `<p><a class="pbtn soft back" href="#/paths">← The story</a></p><p class="kicker">${esc(p.when)}</p><h1>${p.emoji} ${esc(p.title)}</h1><p class="sub">${esc(p.intro)}</p>
      <p class="src" id="count"></p><span class="meter"><span id="bar"></span></span>
      <ol class="road">${p.steps.map((sid, i) => { const s = sid === "help" ? { id: "help", emoji: "🆘", title: "Get help: phone lines and the crying plan", blurb: "Save the numbers before you need them." } : byId(sid); const k = "path:" + p.id + ":" + sid;
        return `<li><span class="node" aria-hidden="true" data-n="${i + 1}"></span><div class="card stop">
          <a class="stop-title" href="${sid === "help" ? "#/help" : "#/s/" + s.id}"><b>${s.emoji} ${esc(s.title)}</b></a><span class="src">${esc(s.blurb)}</span>${sid === "help" ? "" : gist(s)}
          <label class="row"><input type="checkbox" data-k="${k}"${t[k] ? " checked" : ""}> <span>Done</span></label></div></li>`; }).join("")}
        <li class="end"><span class="node" aria-hidden="true">🏁</span><div class="stop"><b>End of the path</b><span class="src">Come back to any stop when you need it.</span></div></li></ol>`;
    const boxes = [...app.querySelectorAll("input[data-k]")];
    const mark = () => {
      const firstOpen = boxes.findIndex(b => !b.checked);
      boxes.forEach((b, i) => { const li = b.closest("li"), node = li.querySelector(".node");
        li.className = b.checked ? "done" : i === firstOpen ? "here" : ""; node.textContent = b.checked ? "✓" : node.dataset.n; });
      const done = boxes.filter(b => b.checked).length;
      app.querySelector("#count").textContent = done === n ? `All ${n} stops done.` : `${done} of ${n} stops done.` + (firstOpen >= 0 ? ` You're up to stop ${firstOpen + 1}.` : "");
      app.querySelector("#bar").style.width = 100 * done / n + "%";
    };
    // Open the stop you're up to; the rest stay folded.
    const openHere = () => app.querySelectorAll(".road details").forEach(d => { d.open = d.closest("li").className === "here"; });
    boxes.forEach(b => b.onchange = () => { setTick(b.dataset.k, b.checked); mark(); openHere(); });
    mark(); openHere();
  }

  // Same page: the weekly check-in, drawn into the stage page's dialog.
  function together(body, g) {
    const T = C.together, t = ticks();
    const items = [...T.general, ...(T.byStage[g.id] || [])];
    body.innerHTML = `<p class="sub">${esc(T.intro)}</p>
      <ul class="checks">${items.map((q, i) => `<li><label><input type="checkbox" data-k="together:${i}"${t["together:" + i] ? " checked" : ""}> ${esc(q)}</label></li>`).join("")}</ul>
      <button id="reset">Start a new week</button>`;
    body.querySelectorAll("input[data-k]").forEach(b => b.onchange = () => { setTick(b.dataset.k, b.checked); quickCounts(g); });
    body.querySelector("#reset").onclick = () => { items.forEach((q, i) => setTick("together:" + i, false)); together(body, g); quickCounts(g); };
  }
  const togetherCount = g => { const t = ticks(), n = C.together.general.length + (C.together.byStage[g.id] || []).length;
    let d = 0; for (let i = 0; i < n; i++) if (t["together:" + i]) d++; return [d, n]; };
  const quickCounts = g => { const el = document.getElementById("together-count"); if (el) { const [d, n] = togetherCount(g); el.textContent = `${d} of ${n} talked about this week`; } };

  function fridge(stageId, id) {
    const g = stageById(stageId) || stageById(getStage());
    const list = id && byId(id) ? [byId(id)] : C.situations.filter(s => s.stage === g.id && !s.kind);
    app.innerHTML = `<div class="noprint"><p><a class="pbtn soft back" href="${id && byId(id) ? `#/s/${id}` : "#/t/feel"}">← Back</a></p><h1>🖨️ Fridge cards</h1>
      <p class="sub">The key points from each card, sized to print. Untick any you don't want, then print (or save as PDF).</p>
      <button class="primary" id="print">Print</button></div>
      <div class="fridge">${list.map(s => `<section class="fcard"><label class="noprint"><input type="checkbox" checked> Include</label>
        <h2>${s.emoji} ${esc(s.title)}</h2>
        <p><b>Say:</b></p><ul>${li(s.say.slice(0, 2))}</ul>
        <p><b>Avoid:</b></p><ul>${li(s.avoid.slice(0, 2))}</ul>
        <p><b>Do:</b></p><ol>${li(s.steps.slice(0, 3))}</ol>
        <p class="src">Parenting Toolkit · ${esc(g.title)}</p></section>`).join("")}</div>`;
    app.querySelectorAll(".fcard input").forEach(b => b.onchange = () => b.closest(".fcard").classList.toggle("skip", !b.checked));
    document.getElementById("print").onclick = () => window.print();
  }

  // Today: one tip for the chosen age, the same all day. The day's activity sits next to it on Home.
  function todayPick() { const l = C.situations.filter(x => x.kind !== "try" && !x.look && fits(x)); return l[Math.floor(Date.now() / 864e5) % l.length]; }
  function today(body) {
    const s = todayPick();
    body.innerHTML = `<p class="sub">One small thing. No need to do it perfectly.</p>
      <div class="card"><span class="pill">${s.emoji} ${esc(s.title)}</span><p><b>${esc(s.tip)}</b></p>
      ${s.why ? `<p>Why it works: ${esc(s.why)}</p>` : ""}<a class="pbtn" href="#/s/${s.id}">See the full card →</a></div>
      <div class="tip"><b>Tonight, ask yourself:</b> What went well? What would I try differently? (You're good inside, even on a hard day.)</div>`;
  }

  // Opens Today or Same page as a dialog over the stage page (a bottom sheet on phones).
  function openSheet(which) {
    const g = stageById(getStage()), d = document.getElementById("sheet"), body = document.getElementById("sheet-body");
    document.getElementById("sheet-title").textContent = which === "today" ? "☀️ Today's tip" : `🤝 On the same page · ${g.title}`;
    (which === "today" ? today : together)(body, g);
    d.showModal(); body.scrollTop = 0;
  }

  // Back returns to where you were on the page; a tapped link starts at the top.
  const spot = {}; let tapped = false;
  history.scrollRestoration = "manual";
  document.addEventListener("click", e => { if (e.target.closest('a[href^="#"], #pick')) { spot[location.hash] = window.scrollY; tapped = true; } }, true);
  function route() {
    const [, page, arg, more] = location.hash.split("/");
    const topic = page === "check" ? "play" : page === "set" ? "learn" : page === "t" ? arg : page === "s" && byId(arg) ? C.place[arg].topic : "";
    const key = { paths: "story", search: "find" }[page] || (["learn", "play"].includes(topic) ? topic : !page || ["stage", "today", "together"].includes(page) ? "home" : "");
    document.querySelectorAll("nav a").forEach(a => { const on = a.dataset.nav === key; a.classList.toggle("on", on); if (on) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current"); });
    window.scrollTo(0, 0);
    if (page === "s") situation(arg, more);
    else if (page === "set") setPage(arg);
    else if (page === "t") topicPage(arg, more);
    else if (page === "check") checkPage(arg, more);
    else if (page === "practice") practice(arg);
    else if (page === "today" || page === "together") { home(); openSheet(page); }
    else if (page === "help") help();
    else if (page === "search") searchPage(arg);
    else if (page === "next") nextPage();
    else if (page === "paths") paths(arg);
    else if (page === "fridge") fridge(arg, more);
    else {
      // Old links to a stage pick the matching age. "Kids" covers three ages, so it only moves someone who isn't in one of them.
      if (page === "stage" && stageById(arg) && getStage() !== arg) { if (arg !== "kids") setAge(STAGE_AGE[arg]); else if (age() !== null) setAge(3); keep(SKEY, arg); }
      home();
    }
    if (!tapped && spot[location.hash]) window.scrollTo(0, spot[location.hash]);
    tapped = false;
  }
  window.addEventListener("hashchange", route);
  route();
})();
