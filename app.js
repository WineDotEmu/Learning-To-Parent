(function () {
  const C = window.CONTENT;
  const app = document.getElementById("app");
  document.getElementById("age").textContent = "· " + (C.tagline || "ages " + C.ageRange);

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
  const advice = s => !s.kind;
  const plural = (n, w) => `${n} ${w}${n === 1 ? "" : "s"}`;

  const allScenarios = () => C.situations.flatMap(s => (s.scenarios || []).map((sc, i) => ({ s, sc, i })));
  const practisable = () => C.situations.filter(s => s.scenarios && s.scenarios.length);

  // The chosen life stage is remembered per browser; defaults to the 3-12 cards.
  const SKEY = "parenting-toolkit-stage";
  const stageById = id => C.stages.find(g => g.id === id);
  const getStage = () => { try { const v = localStorage.getItem(SKEY); if (stageById(v)) return v; } catch (e) {} return "kids"; };
  const setStage = v => { try { localStorage.setItem(SKEY, v); } catch (e) {} };

  // One child's birth (or due) date, kept in this browser only. shortcut: one child, add a list if families ask for more.
  const DKEY = "parenting-toolkit-dob", F = window.FIND;
  const getDob = () => { try { return localStorage.getItem(DKEY) || ""; } catch (e) { return ""; } };
  const setDob = v => { try { if (v) localStorage.setItem(DKEY, v); else localStorage.removeItem(DKEY); return true; } catch (e) { return false; } };
  const childMonths = () => F.months(getDob(), new Date());

  const links = ls => `<div class="linkbtns">${ls.map(l => `<a class="pbtn soft" href="${esc(l.url)}" target="_blank" rel="noopener">${esc(l.t)} <span aria-hidden="true">↗</span></a>`).join("")}</div>`;
  const tel = n => `<a class="pbtn call" href="tel:${n.replace(/\s/g, "")}">📞 ${esc(n)}</a>`;

  function home(stageId) {
    if (stageById(stageId)) setStage(stageId);
    const g = stageById(getStage());
    const all = C.situations.filter(s => s.stage === g.id);
    const list = all.filter(s => s.kind !== "try" && s.kind !== "learn"), tries = all.filter(s => s.kind === "try"), learns = all.filter(s => s.kind === "learn" && !s.topic), feels = all.filter(s => s.topic === "feelings");
    const learnTiles = (h, intro, l) => l.length ? `<h2>${h}</h2><p class="sub">${esc(intro)}</p>
      <div class="grid learns">${l.map(s => `<a class="tile" href="#/s/${s.id}"><div class="e">${s.emoji}</div><b>${esc(s.title)}</b><span>${esc(s.blurb)}</span><span class="pill learn">${esc(s.age)}</span></a>`).join("")}</div>` : "";
    const i = C.stages.indexOf(g), prev = C.stages[i - 1], next = C.stages[i + 1];
    const cm = childMonths();
    const stagePaths = (C.paths || []).filter(p => p.stage === g.id);
    app.innerHTML = `<nav class="journey" aria-label="Life stage"><ol>${C.stages.map((x, j) => `<li class="${j < i ? "past" : j === i ? "on" : ""}"><a href="#/stage/${x.id}"${j === i ? ' aria-current="step"' : ""}><span class="node">${x.emoji}</span><b>${esc(x.title)}</b><small>${esc(x.ages)}</small></a></li>`).join("")}</ol></nav>
      <p class="kicker">Stage ${i + 1} of ${C.stages.length} · ${esc(g.ages)}</p>
      <h1>${g.emoji} ${esc(g.title)}</h1><p class="sub">${esc(g.intro)}</p>
      <a class="searchbox" href="#/search">🔍 Search: fever, lunchbox, bullying…</a>
      ${stagePaths.length ? `<div class="row paths-here"><a class="btn" href="#/paths">🗺️ ${plural(stagePaths.length, "path")} for this stage on the roadmap</a></div>` : ""}
      <div class="quick">
        <button class="tile" data-sheet="today"><span class="kicker">☀️ Try this today</span><b class="clamp">${esc(todayPick(g).s.tip)}</b><span>Plus today's experiment →</span></button>
        <button class="tile" data-sheet="together"><span class="kicker">🤝 Same-page check-in</span><b>Five minutes for both parents, once a week</b><span id="together-count"></span></button>
        <a class="tile" href="#/next"><span class="kicker">🎂 What's next</span><b>${cm === null ? "Add your child's birth date" : `Your child is ${esc(F.ageText(cm))}`}</b><span>${cm === null ? "See what matters at their age →" : "What matters now, and what's coming →"}</span></a>
      </div>
      <dialog id="sheet" aria-labelledby="sheet-title"><div class="sheet-head"><b id="sheet-title"></b><button class="x" aria-label="Close">✕</button></div><div id="sheet-body"></div></dialog>
      ${list.some(advice) ? `<p><a class="pbtn soft" href="#/fridge/${g.id}">🖨️ Print fridge cards for this stage</a></p>` : ""}
      <h2>📖 Guides and advice</h2><p class="sub">${plural(list.filter(x => x.kind === "guide").length, "guide")} (the official facts, with links) and ${plural(list.filter(advice).length, "advice card")} (what to say and do, with scenarios to practise).</p>
      <div class="grid">${list.map(s => `<a class="tile" href="#/s/${s.id}"><div class="e">${s.emoji}</div><b>${esc(s.title)}</b><span>${esc(s.blurb)}</span>${s.kind === "guide" ? '<span class="pill">📘 Guide</span>' : `<span class="pill advice">💬 Advice · ${s.scenarios.length} to practise</span>`}</a>`).join("")}</div>
      ${learnTiles("💛 Feelings: what and when", C.feelIntro, feels)}
      ${learnTiles("🎓 Learning: what and when", C.learnIntro, learns)}
      ${tries.length ? `<h2>🔬 Try this at home</h2><p class="sub">${esc(C.tryIntro)}</p>
      <div class="grid tries">${tries.map(s => `<a class="tile" href="#/s/${s.id}"><div class="e">${s.emoji}</div><b>${esc(s.title)}</b><span>${esc(s.blurb)}</span><span class="pill">${esc(s.age)}</span></a>`).join("")}</div>` : ""}
      <nav class="nextstop" aria-label="Previous and next stage">${prev ? `<a class="btn" href="#/stage/${prev.id}">← Before this: ${prev.emoji} ${esc(prev.title)}</a>` : "<span></span>"}${next ? `<a class="btn primary" href="#/stage/${next.id}">Next stop: ${next.emoji} ${esc(next.title)} →</a>` : ""}</nav>`;
    quickCounts(g);
    app.querySelectorAll("[data-sheet]").forEach(b => b.onclick = () => openSheet(b.dataset.sheet));
    const d = document.getElementById("sheet");
    d.querySelector(".x").onclick = () => d.close();
    d.onclick = e => { if (e.target === d) d.close(); }; // tap outside the sheet to close
    // Keep the current stop in view on narrow screens, where the track scrolls sideways.
    const track = app.querySelector(".journey ol"), on = track.querySelector(".on");
    if (track.scrollWidth > track.clientWidth) track.scrollLeft = on.offsetLeft - (track.clientWidth - on.offsetWidth) / 2;
  }

  function guide(s) {
    app.innerHTML = `<p><a class="pbtn soft back" href="#/stage/${s.stage}">← ${esc(stageById(s.stage).title)}</a></p>
      <h1>${s.emoji} ${esc(s.title)}</h1><p class="sub">${esc(s.blurb)}</p>
      <div class="card"><h2>The official guidance</h2><ul>${li(s.guidance)}</ul></div>
      ${s.partner ? `<div class="card"><h2>For the partner</h2><ul>${li(s.partner)}</ul></div>` : ""}
      <div class="warn"><b>Get help when:</b><ul>${li(s.help_when)}</ul></div>
      <div class="tip"><b>Try this week:</b> ${esc(s.tip)}</div>
      <div class="card"><h2>Check the source</h2>${links(s.links)}
        <p class="src">Last checked ${esc(s.checked)}. Guidance changes, so check the links, and talk to your GP, midwife or child health nurse about your own situation.</p></div>`;
  }

  function tryCard(s) {
    app.innerHTML = `<p><a class="pbtn soft back" href="#/stage/${s.stage}">← ${esc(stageById(s.stage).title)}</a></p>
      <h1>${s.emoji} ${esc(s.title)}</h1><p class="sub">${esc(s.blurb)} <span class="pill">${esc(s.age)}</span></p>
      <div class="card"><h2>Try this</h2><ol>${li(s.try)}</ol></div>
      <div class="card"><h2>What you might see</h2><p>${esc(s.see)}</p><h2>What it shows</h2><p>${esc(s.shows)}</p></div>
      ${s.note ? `<div class="warn"><b>Note:</b> ${esc(s.note)}</div>` : ""}
      <div class="tip">A game, not a test. Ages are averages, and children vary by months either way. If they're not interested, try again in a month or two.</div>
      <p class="src">Based on: ${esc(s.sources.join(" · "))}</p>`;
  }

  function learnCard(s) {
    app.innerHTML = `<p><a class="pbtn soft back" href="#/stage/${s.stage}">← ${esc(stageById(s.stage).title)}</a></p>
      <h1>${s.emoji} ${esc(s.title)}</h1><p class="sub">${esc(s.blurb)} <span class="pill learn">${esc(s.age)}</span></p>
      ${s.sections.map(([h, items]) => `<div class="card"><h2>${esc(h)}</h2><ul>${li(items)}</ul></div>`).join("")}
      <div class="tip"><b>Try this week:</b> ${esc(s.tip)}</div>
      <div class="tip">${s.topic === "feelings" ? "Ages are rough guides, not tests. Children who feel things strongly often need more time and help, and that's not a failure of theirs or yours." : "Ages are ranges, not deadlines. Follow your child's interest, and if it stops being fun, ease off and come back later."}</div>
      ${s.related ? `<div class="card"><h2>Related cards</h2><div class="linkbtns">${s.related.map(byId).map(x => `<a class="pbtn soft" href="#/s/${x.id}">${x.emoji} ${esc(x.title)}</a>`).join("")}</div></div>` : ""}
      <div class="card"><h2>Find out more</h2>${links(s.links)}
        <p class="src">Based on: ${esc(s.sources.join(" · "))}. Last checked ${esc(s.checked)}.</p></div>`;
  }

  const tile = s => `<a class="tile" href="#/s/${s.id}"><div class="e">${s.emoji}</div><b>${esc(s.title)}</b><span>${esc(s.blurb)}</span><span class="pill">${esc(stageById(s.stage).title)}</span></a>`;

  function searchPage(q) {
    try { q = decodeURIComponent(q || ""); } catch (e) { q = ""; }
    app.innerHTML = `<h1>🔍 Search</h1><p class="sub">Every guide, advice card and activity.</p>
      <input id="q" type="search" value="${esc(q)}" placeholder="Try: fever, lunchbox, bullying" aria-label="Search all cards" autocomplete="off" enterkeyhint="search">
      <div class="warn"><b>Emergency?</b> Call 000. <a href="#/help">Other phone lines</a></div>
      <p class="src" id="found" role="status"></p><div class="grid" id="hits"></div>`;
    const box = document.getElementById("q"), max = 30;
    const show = () => {
      const all = box.value.trim() ? F.search(box.value, C.situations) : [];
      document.getElementById("found").textContent = !box.value.trim() ? "" : all.length ? (all.length > max ? `Best ${max} of ${all.length} cards` : plural(all.length, "card")) : "Nothing found. Try one simpler word, like \"sleep\" or \"school\".";
      document.getElementById("hits").innerHTML = all.slice(0, max).map(tile).join("");
    };
    // Keep the words in the address, so Back returns to the same results.
    box.oninput = () => { history.replaceState(null, "", "#/search/" + encodeURIComponent(box.value.trim())); show(); };
    show(); if (!q) box.focus();
  }

  function nextPage() {
    const dob = getDob(), m = childMonths();
    const entry = (x, when) => { const s = byId(x.id); return `<li><a class="card stop" href="#/s/${s.id}">${when ? `<span class="kicker">${esc(when)}</span>` : ""}<b>${s.emoji} ${esc(x.t)}</b><span class="src">${esc(s.title)}</span></a></li>`; };
    let body = "";
    if (m !== null) {
      const { now, next } = F.upcoming(C.timeline, m, 6), g = stageById(F.stageFor(m));
      const away = x => { const d = x.from - m; return d < 12 ? `In about ${plural(d, "month")}` : `In about ${plural(Math.round(d / 12), "year")}`; };
      body = `<h2>What matters now</h2>${now.length ? `<ul class="nextlist">${now.map(x => entry(x)).join("")}</ul>` : ""}
        ${next.length ? `<h2>What's coming up</h2><ul class="nextlist">${next.map(x => entry(x, away(x))).join("")}</ul>` : ""}
        <p><a class="btn primary" href="#/stage/${g.id}">Everything for this stage: ${g.emoji} ${esc(g.title)}</a></p>
        <p class="src">Ages are a guide, and every child is different. Born early? Go by the due date for development until at least 2, but by the birth date for vaccines.</p>`;
    }
    app.innerHTML = `<p><a class="pbtn soft back" href="#/">← Topics</a></p><h1>🎂 What's next</h1>
      <p class="sub">${m === null ? "Add your child's birth date, or your due date, to see what matters at their age." : `Your child is ${esc(F.ageText(m))}.`}</p>
      <form class="card" id="dobform"><label for="dob"><b>Birth date or due date</b></label>
        <div class="row"><input id="dob" type="date" required value="${esc(dob)}"><button class="primary">Save</button>${dob ? '<button type="button" id="forget">Remove</button>' : ""}</div>
        <p class="src" id="dobnote" role="status">It's saved on this device only, and isn't sent anywhere.</p></form>${body}`;
    document.getElementById("dobform").onsubmit = e => {
      e.preventDefault();
      const v = document.getElementById("dob").value, mm = F.months(v, new Date()), note = document.getElementById("dobnote");
      if (mm === null || mm < -10 || mm > 1200) { note.textContent = "That date doesn't look right. Check the year."; return; }
      if (!setDob(v)) { note.textContent = "This browser is blocking storage, so the date can't be saved."; return; }
      setStage(F.stageFor(mm)); nextPage();
    };
    const f = document.getElementById("forget"); if (f) f.onclick = () => { setDob(""); nextPage(); };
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
    if (s.kind === "learn") return learnCard(s);
    app.innerHTML = `<p><a class="pbtn soft back" href="#/stage/${s.stage}">← ${esc(stageById(s.stage).title)}</a></p>
      <h1>${s.emoji} ${esc(s.title)}</h1><p class="sub">${esc(s.blurb)}</p>
      <div class="card"><h2>What's likely going on</h2><p>${esc(s.going_on)}</p></div>
      <div class="card"><h2><span class="pill">Say</span></h2><ul class="say">${li(s.say)}</ul>
        <h2><span class="pill bad">Avoid</span></h2><ul class="avoid">${li(s.avoid)}</ul></div>
      <div class="card"><h2>What to do</h2><ol>${li(s.steps)}</ol><h2>Why it works</h2><p>${esc(s.why)}</p></div>
      <div class="tip"><b>Try this week:</b> ${esc(s.tip)}</div>
      <p class="src">Sources: ${esc(s.sources.join(" · "))}</p>
      <p><a class="pbtn soft" href="#/fridge/${s.stage}/${s.id}">🖨️ Print as a fridge card</a></p>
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
        <div class="row"><button class="primary" id="next">Next scenario</button><a class="pbtn" href="#/s/${s.id}">Read the full card</a></div>`;
      document.getElementById("next").onclick = () => practice(id);
    };
  }

  // The part of a card a path stop shows, so the stop teaches something before you tick it. Health guides always keep their warning signs.
  const gist = s => {
    const [h, items] = s.sections ? s.sections.find(([t]) => /^(What to do|In the moment|The five steps)/.test(t)) || s.sections[0] : s.try ? ["Try this", s.try] : s.guidance ? ["The official guidance", s.guidance] : ["What to do", s.steps];
    return `<details><summary>${esc(h)}</summary><ul>${li(items)}</ul>${s.help_when ? `<div class="warn"><b>Get help when:</b><ul>${li(s.help_when)}</ul></div>` : ""}${s.tip ? `<p><b>Try this week:</b> ${esc(s.tip)}</p>` : ""}<a class="pbtn soft" href="#/s/${s.id}">Read the full card →</a></details>`;
  };

  // Paths: the index is one roadmap through family life; each path is a road of numbered stops.
  function paths(id) {
    const p = C.paths.find(x => x.id === id), t = ticks();
    if (!p) {
      const cur = getStage();
      // Group the paths under a signpost for their stage; each stage gets its own pastel so its paths read as a set.
      const tones = ["mint", "butter", "sky", "peach", "lilac"];
      let side = 0;
      const stop = (x, tone) => { const done = x.steps.filter(sid => t["path:" + x.id + ":" + sid]).length, all = done === x.steps.length;
        return `<li class="${all ? "done" : x.stage === cur ? "here" : ""}${side++ % 2 ? " r" : ""}" style="--tone:var(--${tone})"><span class="node" aria-hidden="true">${all ? "✓" : x.emoji}</span>
          <a class="card stop" href="#/paths/${x.id}"><span class="kicker">${esc(x.when)}${x.steps.every(sid => (byId(sid) || {}).kind === "try") ? " · 🧪 Try at home" : ""}</span><b>${x.emoji} ${esc(x.title)}</b><span class="src">${esc(x.intro)}</span>
          <span class="meter" role="img" aria-label="${done} of ${x.steps.length} done"><span style="width:${100 * done / x.steps.length}%"></span></span><span class="src">${done} of ${x.steps.length} done</span></a></li>`; };
      app.innerHTML = `<h1>🗺️ Your roadmap</h1><p class="sub">Short paths for the big moments, grouped by stage, in the order life brings them. Each one is a few cards to read in order; tick them off as you go.</p>
        <ol class="road zig">${C.stages.filter(g => C.paths.some(x => x.stage === g.id)).map((g, i) => { const tone = tones[i % tones.length];
          return `<li class="sign${g.id === cur ? " cur" : ""}" style="--tone:var(--${tone})"><span class="node" aria-hidden="true">${g.emoji}</span>
            <a class="signlabel" href="#/stage/${g.id}"><b>${esc(g.title)}</b> <span>${esc(g.ages)}${g.id === cur ? " · your stage" : ""}</span></a></li>`
            + C.paths.filter(x => x.stage === g.id).map(x => stop(x, tone)).join(""); }).join("")}
          <li class="end"><span class="node" aria-hidden="true">🏁</span><div class="stop"><b>And beyond</b><span class="src">Come back to any path when you need it.</span></div></li></ol>`;
      // Open the map at "you are here" rather than at the top.
      const here = app.querySelector(".sign.cur"); if (here && here !== app.querySelector(".sign")) here.scrollIntoView({ block: "start" });
      return;
    }
    const n = p.steps.length;
    app.innerHTML = `<p><a class="pbtn soft back" href="#/paths">← The whole roadmap</a></p><p class="kicker">${esc(p.when)}</p><h1>${p.emoji} ${esc(p.title)}</h1><p class="sub">${esc(p.intro)}</p>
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
    const list = id && byId(id) ? [byId(id)] : C.situations.filter(s => s.stage === g.id && advice(s));
    app.innerHTML = `<div class="noprint"><p><a class="pbtn soft back" href="#/stage/${g.id}">← ${esc(g.title)}</a></p><h1>🖨️ Fridge cards</h1>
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

  // Today: one tip and one experiment from the chosen stage, the same all day.
  function todayPick(g) {
    const day = Math.floor(Date.now() / 864e5), inStage = C.situations.filter(x => x.stage === g.id);
    const list = inStage.filter(x => x.kind !== "try"), tries = inStage.filter(x => x.kind === "try");
    return { s: list[day % list.length], e: tries.length ? tries[day % tries.length] : null };
  }
  function today(body, g) {
    const { s, e } = todayPick(g);
    body.innerHTML = `<p class="sub">One small thing. No need to do it perfectly.</p>
      <div class="card"><span class="pill">${s.emoji} ${esc(s.title)}</span><p><b>${esc(s.tip)}</b></p>
      ${s.why ? `<p>Why it works: ${esc(s.why)}</p>` : ""}<a class="pbtn" href="#/s/${s.id}">See the full card →</a></div>
      ${e ? `<div class="card"><span class="pill">🔬 Experiment of the day · ${esc(e.age)}</span><p><b>${e.emoji} ${esc(e.title)}</b>: ${esc(e.blurb)}</p><a class="pbtn" href="#/s/${e.id}">How to try it →</a></div>` : ""}
      <div class="tip"><b>Tonight, ask yourself:</b> What went well? What would I try differently? (You're good inside, even on a hard day.)</div>`;
  }

  // Opens Today or Same page as a dialog over the stage page (a bottom sheet on phones).
  function openSheet(which) {
    const g = stageById(getStage()), d = document.getElementById("sheet"), body = document.getElementById("sheet-body");
    document.getElementById("sheet-title").textContent = which === "today" ? `☀️ Try this today · ${g.title}` : `🤝 On the same page · ${g.title}`;
    (which === "today" ? today : together)(body, g);
    d.showModal(); body.scrollTop = 0;
  }

  function route() {
    const [, page, arg] = location.hash.split("/");
    const key = ["s", "stage", "today", "together"].includes(page) ? "home" : page || "home";
    document.querySelectorAll("nav a").forEach(a => a.classList.toggle("on", a.dataset.nav === key));
    window.scrollTo(0, 0);
    if (page === "s") situation(arg);
    else if (page === "practice") practice(arg);
    else if (page === "today" || page === "together") { home(null); openSheet(page); }
    else if (page === "help") help();
    else if (page === "search") searchPage(arg);
    else if (page === "next") nextPage();
    else if (page === "paths") paths(arg);
    else if (page === "fridge") fridge(arg, location.hash.split("/")[3]);
    else home(page === "stage" ? arg : null);
  }
  window.addEventListener("hashchange", route);
  route();
})();
