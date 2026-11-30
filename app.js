(function () {
  const C = window.CONTENT;
  const app = document.getElementById("app");
  document.getElementById("age").textContent = "· " + (C.tagline || "ages " + C.ageRange);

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
  const advice = s => !s.kind;

  const allScenarios = () => C.situations.flatMap(s => (s.scenarios || []).map((sc, i) => ({ s, sc, i })));
  const practisable = () => C.situations.filter(s => s.scenarios && s.scenarios.length);

  // The chosen life stage is remembered per browser; defaults to the 3-12 cards.
  const SKEY = "parenting-toolkit-stage";
  const stageById = id => C.stages.find(g => g.id === id);
  const getStage = () => { try { const v = localStorage.getItem(SKEY); if (stageById(v)) return v; } catch (e) {} return "kids"; };
  const setStage = v => { try { localStorage.setItem(SKEY, v); } catch (e) {} };
  const links = ls => `<ul>${ls.map(l => `<li><a href="${esc(l.url)}" target="_blank" rel="noopener">${esc(l.t)}</a></li>`).join("")}</ul>`;
  const tel = n => `<a href="tel:${n.replace(/\s/g, "")}">${esc(n)}</a>`;

  function home(stageId) {
    if (stageById(stageId)) setStage(stageId);
    const g = stageById(getStage());
    const all = C.situations.filter(s => s.stage === g.id);
    const list = all.filter(s => s.kind !== "try"), tries = all.filter(s => s.kind === "try");
    app.innerHTML = `<nav class="stages" aria-label="Life stage">${C.stages.map(x => `<a href="#/stage/${x.id}"${x.id === g.id ? ' class="on" aria-current="true"' : ""}>${x.emoji} ${esc(x.title)} <small>${esc(x.ages)}</small></a>`).join("")}</nav>
      <h1>${g.emoji} ${esc(g.title)} <small class="sub">${esc(g.ages)}</small></h1><p class="sub">${esc(g.intro)}</p>
      ${list.some(advice) ? `<p><a href="#/fridge/${g.id}">🖨️ Print fridge cards for this stage</a></p>` : ""}
      <div class="grid">${list.map(s => `<a class="tile" href="#/s/${s.id}"><div class="e">${s.emoji}</div><b>${esc(s.title)}</b><span>${esc(s.blurb)}</span>${s.kind === "guide" ? '<span class="pill">Health guide</span>' : ""}</a>`).join("")}</div>
      ${tries.length ? `<h2>🔬 Try this at home</h2><p class="sub">${esc(C.tryIntro)}</p>
      <div class="grid">${tries.map(s => `<a class="tile" href="#/s/${s.id}"><div class="e">${s.emoji}</div><b>${esc(s.title)}</b><span>${esc(s.blurb)}</span><span class="pill">${esc(s.age)}</span></a>`).join("")}</div>` : ""}`;
  }

  function guide(s) {
    app.innerHTML = `<p><a href="#/stage/${s.stage}">← ${esc(stageById(s.stage).title)}</a></p>
      <h1>${s.emoji} ${esc(s.title)}</h1><p class="sub">${esc(s.blurb)}</p>
      <div class="card"><h2>The official guidance</h2><ul>${li(s.guidance)}</ul></div>
      ${s.partner ? `<div class="card"><h2>For the partner</h2><ul>${li(s.partner)}</ul></div>` : ""}
      <div class="warn"><b>Get help when:</b><ul>${li(s.help_when)}</ul></div>
      <div class="tip"><b>Try this week:</b> ${esc(s.tip)}</div>
      <div class="card"><h2>Check the source</h2>${links(s.links)}
        <p class="src">Last checked ${esc(s.checked)}. Guidance changes, so check the links, and talk to your GP, midwife or child health nurse about your own situation.</p></div>`;
  }

  function tryCard(s) {
    app.innerHTML = `<p><a href="#/stage/${s.stage}">← ${esc(stageById(s.stage).title)}</a></p>
      <h1>${s.emoji} ${esc(s.title)}</h1><p class="sub">${esc(s.blurb)} <span class="pill">${esc(s.age)}</span></p>
      <div class="card"><h2>Try this</h2><ol>${li(s.try)}</ol></div>
      <div class="card"><h2>What you might see</h2><p>${esc(s.see)}</p><h2>What it shows</h2><p>${esc(s.shows)}</p></div>
      ${s.note ? `<div class="warn"><b>Note:</b> ${esc(s.note)}</div>` : ""}
      <div class="tip">A game, not a test. Ages are averages, and children vary by months either way. If they're not interested, try again in a month or two.</div>
      <p class="src">Based on: ${esc(s.sources.join(" · "))}</p>`;
  }

  function help() {
    const h = C.help;
    app.innerHTML = `<h1>Get help</h1><p class="sub">${esc(h.intro)}</p>
      <div class="card"><h2>Phone lines (Australia)</h2><ul class="lines">${h.lines.map(l => `<li>${tel(l.num)} <b>${esc(l.name)}</b>: ${esc(l.note)}</li>`).join("")}</ul></div>
      ${h.baby ? `<div class="warn"><h2>Worried about your baby</h2><ul>${li(h.baby)}</ul></div>` : ""}
      ${h.pregnancy ? `<div class="warn"><h2>Worried in pregnancy</h2><ul>${li(h.pregnancy)}</ul></div>` : ""}
      <div class="warn"><h2>When the crying won't stop</h2><ol>${li(h.crying)}</ol></div>
      ${h.teen ? `<div class="warn"><h2>Worried about your teen</h2><ol>${li(h.teen)}</ol></div>` : ""}
      <div class="card"><h2>More</h2>${links(h.links)}<p class="src">Last checked ${esc(h.checked)}.</p></div>`;
  }

  function situation(id) {
    const s = byId(id);
    if (!s) return home();
    if (s.kind === "guide") return guide(s);
    if (s.kind === "try") return tryCard(s);
    app.innerHTML = `<p><a href="#/stage/${s.stage}">← ${esc(stageById(s.stage).title)}</a></p>
      <h1>${s.emoji} ${esc(s.title)}</h1><p class="sub">${esc(s.blurb)}</p>
      <div class="card"><h2>What's likely going on</h2><p>${esc(s.going_on)}</p></div>
      <div class="card"><h2><span class="pill">Say</span></h2><ul class="say">${li(s.say)}</ul>
        <h2><span class="pill bad">Avoid</span></h2><ul class="avoid">${li(s.avoid)}</ul></div>
      <div class="card"><h2>What to do</h2><ol>${li(s.steps)}</ol><h2>Why it works</h2><p>${esc(s.why)}</p></div>
      <div class="tip"><b>Try this week:</b> ${esc(s.tip)}</div>
      <p class="src">Sources: ${esc(s.sources.join(" · "))}</p>
      <p><a href="#/fridge/${s.stage}/${s.id}">🖨️ Print as a fridge card</a></p>
      <a class="btn primary" href="#/practice/${s.id}">Practise this (${s.scenarios.length} scenario${s.scenarios.length > 1 ? "s" : ""})</a>`;
  }

  function practice(id) {
    const pool = id && byId(id) && byId(id).scenarios ? allScenarios().filter(x => x.s.id === id) : allScenarios();
    const pick = pool[Math.floor(Math.random() * pool.length)];
    const { s, sc } = pick;
    const p = load();
    const opts = shuffle(sc.options.map((o, i) => ({ ...o, i })));
    const filter = `<select id="f" aria-label="Choose topic"><option value="">All topics</option>${C.stages.map(g => `<optgroup label="${esc(g.title)}">${practisable().filter(x => x.stage === g.id).map(x => `<option value="${x.id}"${x.id === id ? " selected" : ""}>${esc(x.title)}</option>`).join("")}</optgroup>`).join("")}</select>`;
    app.innerHTML = `<div class="row"><h1 style="flex:1">Practice</h1>${filter}</div>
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
        <div class="row"><button class="primary" id="next">Next scenario</button><a href="#/s/${s.id}">Read the full card</a></div>`;
      document.getElementById("next").onclick = () => practice(id);
    };
  }

  function paths(id) {
    const p = C.paths.find(x => x.id === id);
    if (!p) {
      app.innerHTML = `<h1>Learning paths</h1><p class="sub">A few cards in order, for a moment in family life. Tick them off as you go.</p>
        <div class="grid">${C.paths.map(x => { const done = x.steps.filter(id => ticks()["path:" + x.id + ":" + id]).length;
          return `<a class="tile" href="#/paths/${x.id}"><div class="e">${x.emoji}</div><b>${esc(x.title)}</b><span>${esc(x.intro)}</span><span class="pill">${done} of ${x.steps.length} done</span></a>`; }).join("")}</div>`;
      return;
    }
    const t = ticks();
    app.innerHTML = `<p><a href="#/paths">← All paths</a></p><h1>${p.emoji} ${esc(p.title)}</h1><p class="sub">${esc(p.intro)}</p>
      <ol class="path">${p.steps.map(sid => { const s = sid === "help" ? { id: "help", emoji: "🆘", title: "Get help: phone lines and the crying plan", blurb: "Save the numbers before you need them." } : byId(sid); const k = "path:" + p.id + ":" + sid;
        return `<li class="card"><label class="row"><input type="checkbox" data-k="${k}"${t[k] ? " checked" : ""}> <span>Done</span></label>
          <a href="${sid === "help" ? "#/help" : "#/s/" + s.id}"><b>${s.emoji} ${esc(s.title)}</b></a><br><span class="src">${esc(s.blurb)}</span></li>`; }).join("")}</ol>`;
    app.querySelectorAll("input[data-k]").forEach(b => b.onchange = () => setTick(b.dataset.k, b.checked));
  }

  function together() {
    const g = stageById(getStage()), T = C.together, t = ticks();
    const items = [...T.general, ...(T.byStage[g.id] || [])];
    app.innerHTML = `<h1>On the same page</h1><p class="sub">${esc(T.intro)}</p>
      <div class="card"><h2>This week's check-in <small class="sub">(${esc(g.title)})</small></h2>
      <ul class="checks">${items.map((q, i) => `<li><label><input type="checkbox" data-k="together:${i}"${t["together:" + i] ? " checked" : ""}> ${esc(q)}</label></li>`).join("")}</ul>
      <button id="reset">Start a new week</button></div>
      <p class="src">Pick a different stage on the Topics page to get questions for that age.</p>`;
    app.querySelectorAll("input[data-k]").forEach(b => b.onchange = () => setTick(b.dataset.k, b.checked));
    document.getElementById("reset").onclick = () => { items.forEach((q, i) => setTick("together:" + i, false)); together(); };
  }

  function fridge(stageId, id) {
    const g = stageById(stageId) || stageById(getStage());
    const list = id && byId(id) ? [byId(id)] : C.situations.filter(s => s.stage === g.id && advice(s));
    app.innerHTML = `<div class="noprint"><p><a href="#/stage/${g.id}">← ${esc(g.title)}</a></p><h1>🖨️ Fridge cards</h1>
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

  function today() {
    const day = Math.floor(Date.now() / 864e5);
    const inStage = C.situations.filter(x => x.stage === getStage());
    const list = inStage.filter(x => x.kind !== "try"), tries = inStage.filter(x => x.kind === "try");
    const s = list[day % list.length], e = tries.length ? tries[day % tries.length] : null;
    app.innerHTML = `<h1>Try this today</h1><p class="sub">${esc(stageById(getStage()).title)} · One small thing. No need to do it perfectly.</p>
      <div class="card"><span class="pill">${s.emoji} ${esc(s.title)}</span><p><b>${esc(s.tip)}</b></p>
      ${s.why ? `<p>Why it works: ${esc(s.why)}</p>` : ""}<a href="#/s/${s.id}">See the full card</a></div>
      ${e ? `<div class="card"><span class="pill">🔬 Experiment of the day · ${esc(e.age)}</span><p><b>${e.emoji} ${esc(e.title)}</b>: ${esc(e.blurb)}</p><a href="#/s/${e.id}">How to try it</a></div>` : ""}
      <div class="tip"><b>Tonight, ask yourself:</b> What went well? What would I try differently? (You're good inside, even on a hard day.)</div>`;
  }

  function route() {
    const [, page, arg] = location.hash.split("/");
    const key = page === "s" || page === "stage" ? "home" : page || "home";
    document.querySelectorAll("nav a").forEach(a => a.classList.toggle("on", a.dataset.nav === key));
    window.scrollTo(0, 0);
    if (page === "s") situation(arg);
    else if (page === "practice") practice(arg);
    else if (page === "today") today();
    else if (page === "help") help();
    else if (page === "paths") paths(arg);
    else if (page === "together") together();
    else if (page === "fridge") fridge(arg, location.hash.split("/")[3]);
    else home(page === "stage" ? arg : null);
  }
  window.addEventListener("hashchange", route);
  route();
})();
