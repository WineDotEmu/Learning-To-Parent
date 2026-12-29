// Search and "what's next by age". No page code in here, so check.js can test it.
(function () {
  const norm = s => String(s).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[’']/g, "").replace(/[^a-z0-9]+/g, " ").trim();
  const STOP = new Set("a an and are at be can do does for from get have how i if in is it kid kids child children my of on or our should the their they to toddler we what when why wont with you your son daughter".split(" "));
  // Words parents type → words the cards use. Matched from the start of a word; words of 3 letters or fewer must match whole, so "ear" doesn't find "early".
  const SAME = { puke: ["vomit"], throw: ["vomit", "throw"], spew: ["vomit"], temp: ["temperature", "fever"], temperature: ["fever", "temperature"], poo: ["poo", "constipat", "diarrh"], runs: ["diarrh"], wee: ["wee", "wet"], pee: ["wee", "wet"], nap: ["nap", "sleep"], meltdown: ["meltdown", "tantrum"], nit: ["lice"], epipen: ["adrenaline"], allergic: ["allerg"], allergy: ["allerg"], allergies: ["allerg"], ipad: ["screen"], tv: ["screen"], phone: ["phone", "screen"], gay: ["lgbt", "comes out"], lesbian: ["lgbt", "comes out"], trans: ["gender", "trans"], transgender: ["gender", "trans"], stepdad: ["step famil", "step parent"], stepmum: ["step famil", "step parent"], stammer: ["stutter"], biting: ["bite", "biting"], bites: ["bite", "biting"], hits: ["hit"], hitting: ["hit"], dentist: ["teeth", "dentist"], tooth: ["teeth", "tooth"], kinder: ["preschool", "kinder"], kindy: ["preschool", "kinder"], daycare: ["childcare", "care"], prep: ["school"], maths: ["math", "number"], suicidal: ["suicid"], plane: ["plane", "fly"], flight: ["plane", "fly"], holiday: ["travel", "holiday"], picky: ["fussy"], jab: ["vaccin"], immunisation: ["immunis", "vaccin"], exhausted: ["exhausted", "burnout"], chatgpt: ["chatbot"], dyspraxia: ["coordination"], vape: ["vape", "vaping"], vaping: ["vape", "vaping"], drown: ["drown", "water"], pimples: ["acne", "pimple"], zits: ["acne"], pink: ["conjunctivit"], uti: ["urine infection"], homeschool: ["homeschool"], seizure: ["seizure", "fit"], fits: ["seizure", "fit"], weaning: ["wean", "stopping breastfeed"], worm: ["worm"], ex: ["ex", "co parent"], pump: ["express", "pump"], pumping: ["express", "pump"], share: ["sharing"], movie: ["movie", "film"], movies: ["movie", "film"], hike: ["bushwalk"], hiking: ["bushwalk"], earache: ["ear", "ears"], depression: ["depress"], depressed: ["depress"] };
  // Light stemming so "biting" finds "bite" and "swimming" finds "swim".
  const stem = w => { const m = w.match(/^(.{3,}?)(ing|ies|ed|es|s)$/); return m && w.length > 3 ? m[1].replace(/([^aeiou])\1$/, "$1") : w; };
  const words = o => typeof o === "string" ? o : Array.isArray(o) ? o.map(words).join(" ") : o && typeof o === "object" ? Object.entries(o).filter(([k]) => !["url", "id", "kind", "stage", "checked", "sources", "related", "emoji", "best", "shelf", "sets"].includes(k)).map(([, v]) => words(v)).join(" ") : "";

  function search(q, items) {
    let terms = norm(q).split(" ").filter(Boolean);
    if (terms.some(w => !STOP.has(w))) terms = terms.filter(w => !STOP.has(w));
    if (!terms.length) return [];
    // The exact phrase is a strong sign, so "wind in the willows" doesn't lose to "windows". Three words or more: with two, "head injury" found headaches first.
    const phrase = norm(q).split(" ").length > 2 ? " " + norm(q) + " " : "";
    // norm() leaves only a-z, 0-9 and spaces, so these are safe to put in a pattern.
    const rx = w => new RegExp(" " + w + (w.length > 3 ? "" : "(?:s|es|[a-z]?ing|[a-z]?ed)?(?= |$)"), "g");
    const alts = terms.map(w => (SAME[w] || [stem(w)]).map(rx));
    const scored = items.map((s, i) => {
      s = { item: s, title: " " + norm(s.title), blurb: " " + norm(s.blurb || s.intro || ""), body: " " + norm(words(s)) };
      const per = alts.map(a => Math.max(...a.map(r => s.title.search(r) === 0 ? 14 : s.title.search(r) > 0 ? 12 : s.blurb.search(r) >= 0 ? 5 : Math.min(4, (s.body.match(r) || []).length))));
      return { item: s.item, i, hits: per.filter(Boolean).length, score: per.reduce((a, b) => a + (b && b + 6), 0) + (phrase && (s.title + s.blurb + s.body + " ").includes(phrase) ? 6 : 0) };
    }).filter(x => x.hits);
    // Each word found counts for more than a word repeated, and a card may miss one word ("sore ears" finds "earache").
    const most = Math.max(0, ...scored.map(x => x.hits));
    return scored.filter(x => x.hits >= most - 1).sort((a, b) => b.score - a.score || a.i - b.i).map(x => x.item);
  }

  // Everyday phrases that mean a whole section, not one card. First match wins; the group title must match one in topics.js.
  const SECTIONS = [
    [/\b(not talking|talking yet|late talk(er|ing)?|speech)\b/, "learn", "Reading and talking"],
    [/\b(naughty|misbehav\w*|behaviou?r|playing up|acting up|discipline)\b/, "feel", "Tantrums, hitting and not listening"],
    [/\b(maths?|numbers?|count(ing)?|times tables?|adding|addition|subtraction|multiplication|division|fractions?)\b/, "learn", "Maths"],
    [/\bbooks?\b|\b(what|something) to read\b/, "learn", "What to read"],
    [/\b(read(ing)?|phonics|spell(ing)?|writ(e|ing)|alphabet|abcs?|letters)\b/, "learn", "Reading and talking"],
    [/\b(shows?|watch(ing)?|movies?|films?|cartoons?|bluey)\b/, "learn", "What to watch"],
    [/\b(quiz(zes)?|exercises?|activit(y|ies)|experiments?|games?|puzzles?|challenges?|things to do|bored)\b|\btest(ing)? (my|your|a|the|his|her|if)\b|^tests?$/, "play"],
    [/\b(learn(ing)?|teach(ing)?|curriculum|milestones?|on track|should (he|she|they|my .*) (know|be able)|smart|behind)\b/, "learn", "By age"],
    [/\b(first aid|emergency)\b/, "health", "First aid"],
    [/\bschool\b/, "learn", "School"]
  ];
  // Returns { t: topic, at: group number, or undefined for the whole topic }, or null.
  function section(q, topics) {
    const hit = SECTIONS.find(x => x[0].test(norm(q))); if (!hit) return null;
    const t = topics.find(x => x.id === hit[1]);
    return { t, at: hit[2] ? t.groups.findIndex(g => g.title === hit[2]) : undefined };
  }

  // Shows, films, books and collections by name: the start of the title, or two or more words found anywhere in it.
  function titles(q, lib) {
    const bare = s => norm(s).replace(/^the /, ""), v = bare(q); if (v.length < 3) return { sets: [], picks: [] };
    const hit = t => (bare(t) + " ").startsWith(v + " ") || (v.includes(" ") && (" " + bare(t)).includes(" " + v)) || (v.length > 4 && bare(t).startsWith(v));
    const sets = lib.sets.filter(x => hit(x.title) || (v.length > 3 && (" " + bare(x.title)).includes(" " + v)));
    return { sets, picks: lib.picks.filter(p => (hit(p.title) || Object.values(p.books || {}).flat().some(t => bare(t) === v || (v.includes(" ") && hit(t)))) && !sets.some(x => x.title === p.set)) };
  }

  // Whole months between two dates; negative before the due date. dob is "YYYY-MM-DD".
  function months(dob, now) {
    const m = /^(\d{4})-(\d\d)-(\d\d)$/.exec(dob || ""); if (!m) return null;
    return (now.getFullYear() - m[1]) * 12 + now.getMonth() + 1 - m[2] - (now.getDate() < +m[3] ? 1 : 0);
  }
  const n = (x, w) => `${x} ${w}${x === 1 ? "" : "s"}`;
  const ageText = m => m < 0 ? "on the way" : m < 1 ? "under a month old" : m < 24 ? n(m, "month") + " old" : n(Math.floor(m / 12), "year") + (m % 12 && m < 144 ? " and " + n(m % 12, "month") : "") + " old";
  const stageFor = m => m < 0 ? "expecting" : m < 3 ? "newborn" : m < 12 ? "baby" : m < 36 ? "toddler" : m < 144 ? "kids" : m < 240 ? "teens" : "adults";
  // Now: entries whose window holds this age. Next: the closest ones that haven't started yet.
  const upcoming = (list, m, count) => ({ now: list.filter(x => x.from <= m && m < x.to), next: list.filter(x => x.from > m).sort((a, b) => a.from - b.from).slice(0, count) });

  window.FIND = { search, section, titles, months, ageText, stageFor, upcoming };
})();
