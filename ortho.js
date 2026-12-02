"use strict";
// Section « Kiné ortho » (cours de Mme Desmet 2024-25) : cours, pathologies, QCM par zone, QCM, questions d'examen, cas, cours d'origine.
// Progression propre (ORTP, clé « revanat-ortho-v1 ») ; récompenses communes (goodAnswer / badAnswer / XP).
(function () {
  const O = window.ORTHO || { zones: [], src: {}, chapitres: [], pathos: [], qcm: [], questions: [], cas: [], remarques: [] };
  const ZN = Object.fromEntries((O.zones.length ? O.zones : [{ id: "gen", nom: "Généralités", ico: "📘" }, { id: "cerv", nom: "Rachis cervical", ico: "🦒" }, { id: "lomb", nom: "Rachis lombaire", ico: "🧍" }]).map(z => [z.id, z]));
  const ZONES = Object.values(ZN);
  const PA = id => O.pathos.find(p => p.id === id);
  const back = (h, l) => `<a class="mback" href="${h}">‹ ${esc(l)}</a>`;
  const shuf = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const sv = () => save(K_ORTHO, ORTP);
  const qst = id => { const r = ORTP["q:" + id]; return !r ? "todo" : r.r ? "ok" : "ko"; };
  const srcLine = k => { const s = O.src[k]; return s ? `<li>${esc(s.t)}${s.doc ? ` · <a href="#/ortho/doc/${s.doc}${s.p ? "/" + s.p : ""}">voir le cours${s.p ? " p. " + s.p : ""}</a>` : ""}</li>` : ""; };
  const srcList = ks => { const L = [...new Set([].concat(ks || []))]; return L.length ? `<details class="msrc"><summary>📚 Sources</summary><ul>${L.map(srcLine).join("")}</ul></details>` : ""; };
  // ---------- Statut d'apprentissage (fiches et chapitres) ----------
  const ST = [["○", "Non ouverte"], ["👀", "Lue"], ["📗", "Apprise"], ["🏆", "Maîtrisée"]];
  const stOf = k => ORTP["s:" + k] || 0;
  const seen = k => { if (!stOf(k)) { ORTP["s:" + k] = 1; sv(); } };
  const stBadge = k => { const s = stOf(k); return `<span class="mst s${s}" title="${ST[s][1]}">${ST[s][0]} ${ST[s][1]}</span>`; };
  const stPick = k => `<div class="chips mstp">${ST.map(([i, l], n) => `<button data-act="orSt" data-k="${k}" data-v="${n}" class="${stOf(k) === n ? "on" : ""}">${i} ${l}</button>`).join("")}</div>`;
  const bar = L => { const s = { ok: 0, ko: 0, todo: 0 }; L.forEach(q => s[qst(q.id)]++); const t = L.length || 1; return `<div class="mbar"><i class="ok" style="width:${s.ok / t * 100}%"></i><i class="ko" style="width:${s.ko / t * 100}%"></i></div><p class="small">${s.ok} réussis · ${s.ko} à revoir · ${s.todo} jamais faits (sur ${L.length})</p>`; };

  // ---------- Accueil ----------
  function home() {
    const st = n => O.pathos.filter(p => stOf("p:" + p.id) === n).length;
    return `${back("#/g", "Accueil")}<section class="card mhero"><h2>🦴 Kiné ortho</h2><p class="small">Cours de Mme Desmet (2024-25) : cervicalgies, lombalgies, radiculalgies. Tout vient de tes 7 documents ; les incohérences sont dans « Remarques ».</p>
      ${bar(O.qcm)}<p class="small">Fiches : ${ST.map(([i, l], n) => `${i} ${st(n)} ${l.toLowerCase()}`).join(" · ")}</p></section>
      <div class="mgrid4">
        <a class="card mtile" href="#/ortho/cours"><span>📖</span><b>Cours</b><span class="small">${O.chapitres.length} chapitres, par zone</span></a>
        <a class="card mtile" href="#/ortho/pathos"><span>🩻</span><b>Pathologies</b><span class="small">${O.pathos.length} fiches</span></a>
        <a class="card mtile" href="#/ortho/qcm"><span>✅</span><b>QCM par zone</b><span class="small">${ZONES.map(z => `${z.ico} ${O.qcm.filter(q => q.zone === z.id).length}`).join(" · ")}</span></a>
        <a class="card mtile" href="javascript:void 0" data-act="orQ" data-z="" data-pool="all"><span>🎲</span><b>QCM tout le cours</b><span class="small">${O.qcm.length} questions mélangées</span></a>
        <a class="card mtile" href="#/ortho/questions"><span>🎤</span><b>Questions d'examen</b><span class="small">${O.questions.length} questions de l'oral</span></a>
        <a class="card mtile" href="#/ortho/cas"><span>🩺</span><b>Cas cliniques</b><span class="small">${O.cas.length} cas</span></a>
        <a class="card mtile" href="#/ortho/docs"><span>📚</span><b>Cours d'origine</b><span class="small">Diapos et documents, page par page</span></a>
        <a class="card mtile" href="#/ortho/remarques"><span>⚠️</span><b>Remarques</b><span class="small">${O.remarques.length} incohérences signalées</span></a>
      </div>`;
  }
  // ---------- Cours ----------
  function cours(z) {
    const L = O.chapitres.filter(c => !z || c.zone === z);
    return `${back("#/ortho", "Kiné ortho")}<section class="card"><h2>📖 Cours${z ? " : " + esc(ZN[z].nom) : ""}</h2><div class="chips"><a class="btn sm ${!z ? "on" : ""}" href="#/ortho/cours">Tout</a>${ZONES.map(x => `<a class="btn sm ${z === x.id ? "on" : ""}" href="#/ortho/cours/${x.id}">${x.ico} ${esc(x.nom)}</a>`).join("")}</div></section>
      ${L.map(c => `<details class="card fold mpro" data-seen="c:${c.id}"><summary>${esc(c.titre)} ${stBadge("c:" + c.id)}</summary><div class="mtxt">${c.html}</div>${srcList(c.src)}${stPick("c:" + c.id)}<div class="actions"><button class="sm" data-act="orQ" data-c="${c.id}" data-pool="all">✅ QCM de ce chapitre (${O.qcm.filter(q => q.chap === c.id).length})</button></div></details>`).join("") || `<section class="card"><p>Rien pour le moment.</p></section>`}`;
  }
  // ---------- Pathologies ----------
  function pathos() {
    return `${back("#/ortho", "Kiné ortho")}<section class="card"><h2>🩻 Pathologies</h2><p class="small">Classe chaque fiche : ○ non ouverte · 👀 lue · 📗 apprise · 🏆 maîtrisée.</p></section>
      ${ZONES.map(z => { const L = O.pathos.filter(p => p.zone === z.id); return L.length ? `<section class="card"><h3>${z.ico} ${esc(z.nom)}</h3>${L.map(p => `<a class="mrow" href="#/ortho/p/${p.id}">${esc(p.titre)} ${stBadge("p:" + p.id)}<span class="go">›</span></a>`).join("")}</section>` : ""; }).join("")}`;
  }
  function patho(p) {
    seen("p:" + p.id); const Q = O.qcm.filter(q => q.patho === p.id);
    return `${back("#/ortho/pathos", "Pathologies")}<section class="card"><h2>${esc(p.titre)}</h2><p class="small">${ZN[p.zone] ? ZN[p.zone].ico + " " + esc(ZN[p.zone].nom) : ""}</p>${stPick("p:" + p.id)}${Q.length ? bar(Q) + `<div class="actions"><button class="primary" data-act="orQ" data-p="${p.id}" data-pool="all">✅ QCM de cette pathologie (${Q.length})</button><button data-act="orQ" data-p="${p.id}" data-pool="ko">Mes échecs</button></div>` : ""}</section>
      <section class="card"><h3>⚡ L'essentiel</h3><ul class="mres">${p.resume.map(x => `<li>${x}</li>`).join("")}</ul></section>
      ${p.sections.map(s => `<details class="card fold mpro"><summary>${esc(s.titre)}</summary><div class="mtxt">${s.html}</div></details>`).join("")}
      <section class="card">${srcList(p.src)}</section>`;
  }
  // ---------- QCM ----------
  let Q = null;
  function qcmMenu() {
    const pool = (L, k) => L.filter(q => k === "all" || qst(q.id) === k).length;
    return `${back("#/ortho", "Kiné ortho")}<section class="card"><h2>✅ QCM par zone</h2></section>
      ${[{ id: "", nom: "Tout le cours", ico: "🎲" }, ...ZONES].map(z => { const L = O.qcm.filter(q => !z.id || q.zone === z.id); return `<section class="card"><h3>${z.ico} ${esc(z.nom)}</h3>${bar(L)}<div class="pools">${[["ko", "Échecs"], ["todo", "Jamais faites"], ["ok", "Déjà eu bon"], ["all", "Tout"]].map(([k, l]) => `<button class="pool ${k === "all" ? "todo" : k}" data-act="orQ" data-z="${z.id}" data-pool="${k}" ${pool(L, k) ? "" : "disabled"}><span class="n">${pool(L, k)}</span><span class="t"><b>${l}</b></span><span class="go">›</span></button>`).join("")}</div></section>`; }).join("")}`;
  }
  function startQ(f, pool, label) {
    const L = O.qcm.filter(f).filter(q => pool === "all" || qst(q.id) === pool);
    if (!L.length) return toast("Aucune question ici pour le moment.");
    Q = { ids: shuf(L.map(q => q.id)).slice(0, SET.len < 100 ? SET.len : 9999), pos: 0, ok: 0, ko: 0, xp: 0, won: [], label, back: location.hash || "#/ortho" };
    nextQ(); location.hash = "#/ortho/quiz"; render();
  }
  const curQ = () => O.qcm.find(q => q.id === Q.ids[Q.pos]);
  function nextQ() { const q = curQ(); if (!q) return; Q.opts = shuf([...q.a, ...q.d]); Q.sel = []; Q.done = false; }
  function quiz() {
    if (!Q) return `<div class="card">Aucune série en cours. <a href="#/ortho">Retour</a></div>`;
    if (Q.pos >= Q.ids.length) return `<section class="card bilan"><h2>Série terminée</h2><p class="big">${Q.ok} / ${Q.ok + Q.ko} bonnes réponses</p>${Q.xp ? `<p class="big">✨ +${Q.xp} XP</p>` : ""}${Q.won.length ? `<p>${Q.won.map(esc).join("<br>")}</p>` : ""}<div class="actions"><a class="btn primary" href="${Q.back}">Retour</a></div></section>`;
    const q = curQ(), multi = q.a.length > 1, s = O.src[q.src];
    const cls = (o, j) => !Q.done ? (Q.sel.includes(j) ? "sel" : "") : q.a.includes(o) ? "good" : Q.sel.includes(j) ? "bad" : "";
    return `<section class="card quiz"><div class="qtop"><span class="tag">${ZN[q.zone] ? ZN[q.zone].ico + " " + esc(ZN[q.zone].nom) : ""}${q.patho && PA(q.patho) ? " · " + esc(PA(q.patho).court || PA(q.patho).titre) : ""}</span><span class="small">${Q.pos + 1} / ${Q.ids.length}</span></div>
      <p class="qtext">${esc(q.q)}</p>${multi ? `<p class="multi-hint">Plusieurs réponses possibles</p>` : ""}
      <div class="opts">${Q.opts.map((o, j) => `<button class="opt ${multi ? "multi" : ""} ${cls(o, j)}" data-act="orAns" data-j="${j}" ${Q.done ? "disabled" : ""}><span class="k">${String.fromCharCode(65 + j)}</span><span>${esc(o)}</span></button>`).join("")}</div>
      ${multi && !Q.done ? `<div class="actions sticky"><button class="primary grow" data-act="orValid" ${Q.sel.length ? "" : "disabled"}>Valider (${Q.sel.length})</button></div>` : ""}
      ${Q.done ? `<div class="mfb ${Q.good ? "ok" : "ko"}"><b>${Q.good ? "Bonne réponse !" : "Pas tout à fait."}</b> Réponse : ${q.a.map(esc).join(" ; ")}${q.expl ? `<p>${esc(q.expl)}</p>` : ""}${s ? `<p class="small">📚 ${esc(s.t)}${s.doc ? ` · <a href="#/ortho/doc/${s.doc}${s.p ? "/" + s.p : ""}">voir le cours${s.p ? " p. " + s.p : ""}</a>` : ""}</p>` : ""}</div>
        <div class="actions sticky"><button class="primary grow" data-act="orNext">${Q.pos + 1 < Q.ids.length ? "Suivante" : "Terminer"}</button></div>` : ""}</section>`;
  }
  function answer() {
    const q = curQ(), sel = Q.sel.map(j => Q.opts[j]), good = Q.good = q.a.length === sel.length && q.a.every(x => sel.includes(x)); Q.done = true;
    const k = "q:" + q.id, r = ORTP[k] || { n: 0, ok: 0 }; r.n++; r.ok += good ? 1 : 0; r.r = good ? 1 : 0; r.t = Date.now(); ORTP[k] = r; sv();
    if (good) { Q.ok++; Q.xp += 10; } else Q.ko++;
    const lv0 = level(xp()), ev = good ? goodAnswer() : badAnswer(), L = [];
    if (ev.pet) L.push(`🐾 Nouvel animal : ${ANIMAL_BY_ID[ev.pet].name} !`); if (ev.kid) L.push(`👶 Un nouvel enfant à la garderie : ${ANIMAL_BY_ID[ev.kid].name} !`); if (ev.kibble) L.push("🥣 +1 croquette"); if (ev.kib50) L.push("🥣 Bonus de croquettes !"); if (ev.gift) L.push("🎁 Cadeau du jour gagné !");
    syncLevel(); const lv1 = level(xp()); if (lv1 > lv0) L.push(`⭐ Niveau ${lv1} atteint !`);
    Q.won.push(...L); L.forEach(t => toast(esc(t), "ok")); render();
  }
  // ---------- Questions d'examen ----------
  function questions(z) {
    const L = O.questions.filter(q => !z || q.zone === z), st = id => ORTP["e:" + id];
    return `${back("#/ortho", "Kiné ortho")}<section class="card"><h2>🎤 Questions d'examen</h2><p class="small">Réponds à voix haute, puis ouvre la réponse modèle et note-toi.</p><div class="chips"><a class="btn sm ${!z ? "on" : ""}" href="#/ortho/questions">Toutes (${O.questions.length})</a>${ZONES.map(x => `<a class="btn sm ${z === x.id ? "on" : ""}" href="#/ortho/questions/${x.id}">${x.ico} ${esc(x.nom)}</a>`).join("")}</div>
      <p class="small">✔ ${L.filter(q => st(q.id) === 2).length} sues · ✗ ${L.filter(q => st(q.id) === 1).length} à revoir · ${L.filter(q => !st(q.id)).length} jamais faites</p></section>
      ${L.map(q => `<details class="card fold"><summary>${st(q.id) === 2 ? "✔" : st(q.id) === 1 ? "✗" : "○"} ${esc(q.q)}</summary><div class="mtxt">${q.r}</div>${srcList(q.src)}<div class="actions"><button class="sm" data-act="orE" data-id="${q.id}" data-v="2">✔ Je savais</button><button class="sm" data-act="orE" data-id="${q.id}" data-v="1">✗ À revoir</button></div></details>`).join("")}`;
  }
  // ---------- Cas cliniques ----------
  function casList() { return `${back("#/ortho", "Kiné ortho")}<section class="card"><h2>🩺 Cas cliniques</h2></section><section class="card">${O.cas.map(c => `<a class="mrow" href="#/ortho/cas/${c.id}">${esc(c.titre)} ${stBadge("k:" + c.id)}<span class="go">›</span></a>`).join("") || "<p>Aucun cas pour le moment.</p>"}</section>`; }
  function casView(c) {
    seen("k:" + c.id);
    return `${back("#/ortho/cas", "Cas cliniques")}<section class="card"><h2>${esc(c.titre)}</h2><div class="mtxt">${c.enonce}</div>${stPick("k:" + c.id)}</section>
      ${c.questions.map((x, i) => `<details class="card fold"><summary>${i + 1}. ${esc(x.q)}</summary><div class="mtxt">${x.r}</div></details>`).join("")}<section class="card">${srcList(c.src)}</section>`;
  }
  // ---------- Cours d'origine (ortho/cours) ----------
  const need = () => { if (window.ORTHOCOURS) return false; loadPack("ortho-cours-index").then(render).catch(() => { window.ORTHOCOURS = { docs: {} }; render(); }); return true; };
  function docs() {
    if (need()) return `<section class="card">⏳ Chargement…</section>`;
    return `${back("#/ortho", "Kiné ortho")}<section class="card"><h2>📚 Cours d'origine</h2></section><section class="card">${Object.entries(ORTHOCOURS.docs).map(([id, d]) => `<a class="mrow" href="#/ortho/doc/${id}">${d.type === "pdf" ? "📄" : "📝"} ${esc(d.t)} <span class="small">${d.type === "pdf" ? d.n + " p." : ""}</span><span class="go">›</span></a>`).join("")}</section>`;
  }
  function doc(id, page) {
    if (need()) return `<section class="card">⏳ Chargement…</section>`;
    const d = ORTHOCOURS.docs[id]; if (!d) return `<div class="card">Document introuvable.</div>`;
    const head = `<a class="mback" href="javascript:history.back()">‹ Retour</a><section class="card"><h2>${esc(d.t)}</h2></section>`;
    if (d.type === "pdf") { if (page) setTimeout(() => { const el = document.getElementById("pg" + page); if (el) el.scrollIntoView(); }, 80);
      return head + `<section class="card mdoc">${Array.from({ length: d.n }, (_, i) => `<figure class="mfig" id="pg${i + 1}"><img loading="lazy" src="oc-${id}-p${String(i + 1).padStart(3, "0")}.webp" alt="Page ${i + 1}"><figcaption>Page ${i + 1} / ${d.n}</figcaption></figure>`).join("")}</section>`; }
    const H = (window.MSPDOCHTML || {})[id];
    if (H === undefined) { loadPack(`oc-${id}-doc`).then(render).catch(() => { (window.MSPDOCHTML ||= {})[id] = "<p>Document introuvable.</p>"; render(); }); return head + `<section class="card">⏳ Chargement…</section>`; }
    return head + `<section class="card mdoc mtxt">${H}</section>`;
  }
  const remarques = () => { const by = {}; O.remarques.forEach(r => (by[r.g] ||= []).push(r));
    return `${back("#/ortho", "Kiné ortho")}<section class="card"><h2>⚠️ Remarques</h2><p class="small">Incohérences entre les diapos, la synthèse et les réponses d'étudiants. En cas de doute : les diapos de Mme Desmet font foi, et vérifie avec elle.</p></section>${Object.entries(by).map(([g, L]) => `<section class="card"><h3>${esc(g)}</h3>${L.map(r => `<details class="fold sub"><summary>${esc(r.t)}</summary><p>${esc(r.txt)}</p>${r.s ? `<ul class="small">${srcLine(r.s)}</ul>` : ""}</details>`).join("")}</section>`).join("")}`; };

  // ---------- Routeur ----------
  function view(r) {
    const [a, b, c] = r;
    if (!a) return { title: "Kiné ortho", html: home() };
    if (a === "cours") return { title: "Cours", html: cours(b || "") };
    if (a === "pathos") return { title: "Pathologies", html: pathos() };
    if (a === "p" && PA(b)) return { title: PA(b).court || "Pathologie", html: patho(PA(b)) };
    if (a === "qcm") return { title: "QCM", html: qcmMenu() };
    if (a === "quiz") return { title: "QCM ortho", html: quiz() };
    if (a === "questions") return { title: "Questions d'examen", html: questions(b || "") };
    if (a === "cas" && b) { const x = O.cas.find(k => k.id === b); if (x) return { title: "Cas", html: casView(x) }; }
    if (a === "cas") return { title: "Cas cliniques", html: casList() };
    if (a === "docs") return { title: "Cours d'origine", html: docs() };
    if (a === "doc") return { title: "Cours", html: doc(b, +c || 0) };
    if (a === "remarques") return { title: "Remarques", html: remarques() };
    return { title: "Kiné ortho", html: home() };
  }
  Object.assign(ACT, {
    orQ: el => { const d = el.dataset; if (d.p) return startQ(q => q.patho === d.p, d.pool, "Pathologie"); if (d.c) return startQ(q => q.chap === d.c, d.pool, "Chapitre"); startQ(q => !d.z || q.zone === d.z, d.pool || "all", d.z ? ZN[d.z].nom : "Tout le cours"); },
    orAns: el => { if (!Q || Q.done) return; const j = +el.dataset.j, q = curQ(); if (q.a.length > 1) { Q.sel = Q.sel.includes(j) ? Q.sel.filter(x => x !== j) : [...Q.sel, j]; render(); } else { Q.sel = [j]; answer(); } },
    orValid: () => { if (Q && !Q.done && Q.sel.length) answer(); },
    orNext: () => { if (!Q) return; Q.pos++; if (Q.pos < Q.ids.length) nextQ(); render(); window.scrollTo(0, 0); },
    orSt: el => { ORTP["s:" + el.dataset.k] = +el.dataset.v; sv(); render(); },
    orE: el => { ORTP["e:" + el.dataset.id] = +el.dataset.v; sv(); render(); }
  });
  // un chapitre déplié = « lu »
  document.addEventListener("toggle", e => { const d = e.target; if (d.open && d.dataset && d.dataset.seen && stOf(d.dataset.seen) === 0) { ORTP["s:" + d.dataset.seen] = 1; sv(); } }, true);
  window.ORTHOV = { view };
})();
