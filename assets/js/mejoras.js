/* Tu Tabla Periódica · Repasar mis fallos + eventos de uso + aviso de registro suave */
(function(){
"use strict";
var EN = (document.documentElement.lang || "es").slice(0,2) === "en";
var T = EN ? {
  btn: "🔁 Review my mistakes", title: "Review my mistakes", inorg: "Inorganic", org: "Organic",
  f2n: "Formula → Name", n2f: "Name → Formula", askName: "Write the name:", askForm: "Write the formula:",
  check: "Check", sol: "Show solution", next: "Next", close: "Close", ph: "Your answer…",
  ok: "Correct! Next review in {d}.", okDone: "Correct! You've mastered this one: it leaves your list.",
  bad: "Not quite. Solution:", solIs: "Solution:", days1: "1 day", daysN: "{n} days",
  none: "You don't have any saved mistakes yet. Every time you get one wrong in formulation (inorganic or organic) it is saved here so you can review it later.",
  noneDue: "Nothing to review today. You have {n} saved; the next review is on {date}.",
  done: "Review finished: {ok} of {t} correct. Come back in a few days for the next round.",
  info: "Each mistake comes back after 1, 3 and 7 days. Get it right three times in a row and it leaves the list.",
  infoLocal: "Saved on this device only.", infoAcc: "Saved in your account: you have it on all your devices.", infoCta: "Create a free account to have it on all your devices",
  prog: "{i} of {t}", nudge: "You're doing great! Create a free account so you don't lose your progress.", nudgeBtn: "Create account", later: "Later"
} : {
  btn: "🔁 Repasar mis fallos", title: "Repasar mis fallos", inorg: "Inorgánica", org: "Orgánica",
  f2n: "Fórmula → Nombre", n2f: "Nombre → Fórmula", askName: "Escribe el nombre:", askForm: "Escribe la fórmula:",
  check: "Comprobar", sol: "Ver solución", next: "Siguiente", close: "Cerrar", ph: "Tu respuesta…",
  ok: "¡Correcto! Volverá a salir dentro de {d}.", okDone: "¡Correcto! Este ya lo dominas: sale de tu lista.",
  bad: "No es correcto. Solución:", solIs: "Solución:", days1: "1 día", daysN: "{n} días",
  none: "Aún no tienes fallos guardados. Cada vez que falles un ejercicio de formulación (inorgánica u orgánica) se guardará aquí para repasarlo más tarde.",
  noneDue: "Hoy no tienes nada pendiente. Tienes {n} guardados; el próximo repaso es el {date}.",
  done: "Repaso terminado: {ok} de {t} correctos. Vuelve dentro de unos días para la siguiente ronda.",
  info: "Cada fallo vuelve a salir al cabo de 1, 3 y 7 días. Si lo aciertas tres veces seguidas, sale de la lista.",
  infoLocal: "Solo se guarda en este dispositivo.", infoAcc: "Se guarda en tu cuenta: lo tienes en todos tus dispositivos.", infoCta: "Crea una cuenta gratis para tenerlo en todos tus dispositivos",
  prog: "{i} de {t}", nudge: "¡Vas muy bien! Crea una cuenta gratis para no perder tu progreso.", nudgeBtn: "Crear cuenta", later: "Más tarde"
};
function fill(s, o){ return s.replace(/\{(\w+)\}/g, function(_, k){ return o[k] != null ? o[k] : ""; }); }
function esc(s){ return String(s).replace(/[&<>"']/g, function(c){ return {"&":"&amp;","<":"&lt;",">":"&gt;","\"":"&quot;","'":"&#39;"}[c]; }); }
var DAY = 864e5, STEPS = [1, 3, 7], KEY = "ttp_fallos";

/* ---------- eventos (GoatCounter) ---------- */
function ev(name){
  try {
    var path = "evento/" + name + (EN ? "-en" : "");
    if (window.goatcounter && window.goatcounter.count) window.goatcounter.count({ path: path, title: name, event: true });
  } catch(e){}
}
window.TTP_ev = ev;
document.addEventListener("click", function(e){
  var t = e.target; if (!t || !t.closest) return;
  if (t.closest(".ttpd-btn")) ev("dibujar-molecula");
  else if (t.closest("#ttpc-open")) ev("comparar-elementos");
  else if (t.closest(".ttpc-mbtn")) ev("comparar-desde-ficha");
  else if (t.closest(".ttpf-btn")) ev("repasar-fallos");
}, true);

/* ---------- almacén de fallos ---------- */
function load(){ try { var o = JSON.parse(localStorage.getItem(KEY) || "{}"); return o && typeof o === "object" ? o : {}; } catch(e){ return {}; } }
function save(o, silent){
  try {
    var ids = Object.keys(o);
    if (ids.length > 150){ ids.sort(function(a, b){ return (o[a].t || 0) - (o[b].t || 0); }); ids.slice(0, ids.length - 150).forEach(function(k){ delete o[k]; }); }
    localStorage.setItem(KEY, JSON.stringify(o));
  } catch(e){}
  updateBtns();
  if (!silent) schedulePush();
}
function addFail(it){
  var o = load(), id = it.k + "|" + it.d + "|" + it.p, old = o[id];
  it.b = 0; it.due = Date.now(); it.t = Date.now(); it.u = Date.now(); it.n = (old && old.n || 0) + 1;
  o[id] = it; save(o);
}
function dueList(o){ var now = Date.now(); return Object.keys(o).filter(function(k){ return o[k].due <= now; }).sort(function(a, b){ return o[a].due - o[b].due; }); }

/* normalización para comprobar: nombres sin tildes, espacios ni signos; fórmulas conservando paréntesis */
var SUB = "₀₁₂₃₄₅₆₇₈₉", SUP = "⁰¹²³⁴⁵⁶⁷⁸⁹";
function base(s){ return String(s).toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[₀-₉]/g, function(c){ return SUB.indexOf(c); }).replace(/[⁰-⁹]/g, function(c){ return SUP.indexOf(c); }).replace(/⁺/g, "+").replace(/[⁻−]/g, "-").replace(/#/g, "≡"); }
function nName(s){ return base(s).replace(/[\s\-–.,()\[\]'·_]/g, ""); }
function nForm(s){ return base(s).replace(/[\s–.·_*]/g, "").replace(/\[/g, "(").replace(/\]/g, ")").replace(/-(?=[a-z(])/g, ""); }
function isRight(it, ans){
  var f = it.d === "f2n" ? nName : nForm, a = f(ans);
  return !!a && it.a.some(function(x){ return f(x) === a; });
}

/* ---------- captura de fallos: formulación inorgánica ---------- */
var fBtn = document.getElementById("btn-check-form"), fIn = document.getElementById("form-answer-input");
function grabInorg(){
  setTimeout(function(){
    try {
      var box = document.querySelector("#form-feedback .result-box.err"); if (!box || box.__ttpf) return; box.__ttpf = 1;
      var st = box.querySelectorAll("strong"); if (st.length < 3) return;
      var formula = st[1].textContent.trim(), names = st[2].textContent.split(" / ").map(function(s){ return s.trim(); }).filter(Boolean);
      var pm = document.querySelector("#form-exercise-box .prompt-main"); if (!pm) return;
      var prompt = pm.textContent.trim(), f2n = prompt === formula;
      var divs = box.querySelectorAll(":scope > div"), expl = divs.length ? divs[divs.length - 1].textContent.slice(0, 300) : "";
      addFail({ k: "i", d: f2n ? "f2n" : "n2f", p: prompt, a: f2n ? names : [formula], s: f2n ? names.filter(function(x, i){ return names.indexOf(x) === i; }).slice(0, 3).join(" / ") : formula, f: formula, nm: names, x: expl });
      if (box.querySelector(".ttp-why")) ev("por-que-esta-mal");
    } catch(e){}
  }, 40);
}
if (fBtn){ fBtn.addEventListener("click", grabInorg); }
if (fIn){ fIn.addEventListener("keydown", function(e){ if (e.key === "Enter") grabInorg(); }); }

/* ---------- captura de fallos: formulación orgánica ---------- */
var oBtn = document.getElementById("org-check"), oIn = document.getElementById("org-input"), oSol = document.getElementById("org-solution");
function grabOrg(){
  setTimeout(function(){
    try {
      var fb = document.getElementById("org-feedback"), err = fb && fb.querySelector(".result-box.err"); if (!err || !oSol) return;
      var pm = document.querySelector("#org-box .prompt-main"); if (!pm) return;
      var prompt = pm.textContent.trim(), f2n = !/[a-záéíóúñ]{3}/.test(prompt.replace(/^[omp]-/, ""));
      var keep = fb.innerHTML;
      oSol.click();
      var sb = fb.querySelector("b"), main = sb ? sb.textContent.trim() : "", txt = fb.textContent, also = [];
      var m = txt.match(/(?:también válido|also valid)[^:]*:\s*([^\n]*)/i);
      if (m){ also = m[1].replace(/\s+$/, "").split(/,\s+(?=\S)/).map(function(s){ return s.trim(); }).filter(Boolean); var h = fb.querySelector(".muted"); if (h){ var ht = h.textContent.trim(); also = also.map(function(s){ return s.replace(ht, "").trim(); }).filter(Boolean); } }
      fb.innerHTML = keep;
      if (!main) return;
      addFail({ k: "o", d: f2n ? "f2n" : "n2f", p: prompt, a: [main].concat(also), s: main });
    } catch(e){}
  }, 40);
}
if (oBtn){ oBtn.addEventListener("click", grabOrg); }
if (oIn){ oIn.addEventListener("keydown", function(e){ if (e.key === "Enter") grabOrg(); }); }

/* ---------- estilos ---------- */
var css = document.createElement("style");
css.textContent =
  ".ttpf-btn .ttpf-n{display:inline-block;min-width:1.4em;padding:0 5px;margin-left:4px;border-radius:999px;background:#f97316;color:#fff;font-size:.8em;font-weight:700}" +
  ".ttpf-ov{position:fixed;inset:0;z-index:9600;background:rgba(2,6,23,.7);display:flex;align-items:center;justify-content:center;padding:14px}" +
  ".ttpf-box{width:100%;max-width:560px;background:var(--bg-card);border:1px solid var(--border);border-radius:var(--radius);box-shadow:var(--shadow);padding:16px;color:var(--text)}" +
  ".ttpf-top{display:flex;justify-content:space-between;align-items:center;gap:10px}.ttpf-top h2{margin:0;font-size:1.1rem}" +
  ".ttpf-x{background:none;border:none;color:var(--text-muted);font-size:1.6rem;cursor:pointer;line-height:1}" +
  ".ttpf-meta{display:flex;gap:6px;flex-wrap:wrap;margin:10px 0 6px;align-items:center}.ttpf-meta .muted{margin-left:auto;font-size:.85rem}" +
  ".ttpf-p{font-size:1.5rem;font-weight:700;margin:6px 0 10px;word-break:break-word}" +
  ".ttpf-in{width:100%;box-sizing:border-box}.ttpf-act{display:flex;gap:8px;flex-wrap:wrap;margin-top:10px;justify-content:flex-end}" +
  ".ttpf-fb{margin-top:10px}.ttpf-info{font-size:.8rem;color:var(--text-muted);margin-top:12px}" +
  ".ttpf-nudge{position:fixed;left:50%;bottom:18px;transform:translateX(-50%);z-index:9500;max-width:min(92vw,440px);background:var(--bg-card);border:1px solid var(--border);border-radius:var(--radius);box-shadow:0 10px 40px rgba(0,0,0,.55);-webkit-backdrop-filter:blur(14px);backdrop-filter:blur(14px);padding:12px 14px;color:var(--text);display:flex;gap:10px;align-items:center;flex-wrap:wrap}" +
  ".ttpf-nudge div{flex:1 1 100%;font-size:.92rem}.ttpf-nudge .btn{flex:1}" +
  "@media (max-width:640px){.ttpf-nudge{left:10px;right:10px;transform:none;max-width:none;bottom:70px}.ttpf-ov{padding:0;align-items:stretch}.ttpf-box{border-radius:0}.ttpf-p{font-size:1.3rem}}";
document.head.appendChild(css);

/* ---------- botones ---------- */
var btns = [];
function mkBtn(after){
  if (!after) return;
  var b = document.createElement("button"); b.type = "button"; b.className = "btn btn-secondary ttpf-btn"; b.style.display = "none";
  b.addEventListener("click", openReview);
  after.insertAdjacentElement("afterend", b); btns.push(b);
}
mkBtn(document.getElementById("btn-next-exercise"));
mkBtn(document.getElementById("org-next"));
function updateBtns(){
  var o = load(), n = Object.keys(o).length, d = dueList(o).length;
  btns.forEach(function(b){ b.style.display = n ? "" : "none"; b.innerHTML = esc(T.btn) + (d ? '<span class="ttpf-n">' + d + '</span>' : ""); });
}
updateBtns();
window.addEventListener("storage", function(e){ if (e.key === KEY) updateBtns(); });
setInterval(updateBtns, 60000);

/* ---------- ventana de repaso ---------- */
function openReview(){
  var o = load(), ids = dueList(o).slice(0, 10), total = Object.keys(o).length;
  var ov = document.createElement("div"); ov.className = "ttpf-ov";
  ov.innerHTML = '<div class="ttpf-box" role="dialog" aria-modal="true"><div class="ttpf-top"><h2>' + esc(T.title) + '</h2><button type="button" class="ttpf-x" aria-label="' + esc(T.close) + '">×</button></div><div class="ttpf-body"></div><div class="ttpf-info">' + esc(T.info) + ' ' + (session() ? esc(T.infoAcc) : esc(T.infoLocal) + ' <a href="#" class="ttpf-cta">' + esc(T.infoCta) + '</a>') + '</div></div>';
  document.body.appendChild(ov);
  var body = ov.querySelector(".ttpf-body"), i = 0, okN = 0;
  function close(){ ov.remove(); document.removeEventListener("keydown", onKey); updateBtns(); }
  function onKey(e){ if (e.key === "Escape") close(); }
  document.addEventListener("keydown", onKey);
  ov.addEventListener("click", function(e){
    if (e.target === ov || e.target.closest(".ttpf-x")) close();
    else if (e.target.closest(".ttpf-cta")){ e.preventDefault(); close(); ev("repaso-crear-cuenta"); if (window.TTP && window.TTP.abrir) window.TTP.abrir(); }
  });
  if (!total){ body.innerHTML = '<p>' + esc(T.none) + '</p>'; return; }
  if (!ids.length){
    var next = Math.min.apply(null, Object.keys(o).map(function(k){ return o[k].due; }));
    body.innerHTML = '<p>' + esc(fill(T.noneDue, { n: total, date: new Date(next).toLocaleDateString(EN ? "en-GB" : "es-ES", { weekday: "long", day: "numeric", month: "long" }) })) + '</p>';
    return;
  }
  function show(){
    if (i >= ids.length){ body.innerHTML = '<p>' + esc(fill(T.done, { ok: okN, t: ids.length })) + '</p>'; return; }
    var all = load(), id = ids[i], it = all[id];
    if (!it){ i++; show(); return; }
    var answered = false;
    body.innerHTML = '<div class="ttpf-meta"><span class="badge">' + esc(it.k === "i" ? T.inorg : T.org) + '</span><span class="badge">' + esc(it.d === "f2n" ? T.f2n : T.n2f) + '</span><span class="muted">' + esc(fill(T.prog, { i: i + 1, t: ids.length })) + '</span></div>' +
      '<div class="ttpf-p"></div><div class="muted">' + esc(it.d === "f2n" ? T.askName : T.askForm) + '</div>' +
      '<input type="text" class="ttpf-in" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="' + esc(T.ph) + '">' +
      '<div class="ttpf-act"><button type="button" class="btn btn-secondary ttpf-sol">' + esc(T.sol) + '</button><button type="button" class="btn btn-ok ttpf-chk">' + esc(T.check) + '</button></div><div class="ttpf-fb"></div>';
    body.querySelector(".ttpf-p").textContent = it.p;
    var inp = body.querySelector(".ttpf-in"), fb = body.querySelector(".ttpf-fb"), chk = body.querySelector(".ttpf-chk"), sol = body.querySelector(".ttpf-sol");
    inp.focus();
    function finish(right){
      answered = true;
      var a2 = load(), cur = a2[id];
      if (cur){
        cur.u = Date.now();
        if (right){ cur.b = (cur.b || 0) + 1; if (cur.b >= STEPS.length){ delete a2[id]; markDel(id); } else cur.due = Date.now() + STEPS[cur.b - 1] * DAY; }
        else { cur.b = 0; cur.due = Date.now() + DAY; }
        save(a2);
      }
      if (right) okN++;
      ev(right ? "repaso-acierto" : "repaso-fallo");
      chk.textContent = T.next; sol.style.display = "none";
    }
    function check(){
      if (answered){ i++; show(); return; }
      var v = inp.value.trim(); if (!v) return;
      if (isRight(it, v)){
        var b = (it.b || 0) + 1;
        fb.innerHTML = '<div class="result-box ok"><strong>' + esc(b >= STEPS.length ? T.okDone : fill(T.ok, { d: STEPS[b - 1] === 1 ? T.days1 : fill(T.daysN, { n: STEPS[b - 1] }) })) + '</strong></div>';
        finish(true);
      } else {
        var why = "";
        try { if (it.k === "i" && window.TTP_why){ why = it.d === "f2n" ? window.TTP_why.name(v, it.f, it.nm || []) : window.TTP_why.formula(v, it.f, it.nm || [], it.x || ""); } } catch(e){}
        fb.innerHTML = '<div class="result-box err">' + (why ? '<div class="ttp-why">🔎 ' + why + '</div>' : '') + '<strong>' + esc(T.bad) + '</strong> ' + esc(it.s) + '</div>';
        finish(false);
      }
    }
    chk.addEventListener("click", check);
    inp.addEventListener("keydown", function(e){ if (e.key === "Enter") check(); });
    sol.addEventListener("click", function(){ if (answered) return; fb.innerHTML = '<div class="result-box warn"><strong>' + esc(T.solIs) + '</strong> ' + esc(it.s) + '</div>'; finish(false); });
  }
  show();
}
window.TTP_repaso = openReview;

/* ---------- sincronización con la cuenta (Supabase, tabla "repaso") ----------
   Usa la sesión que ya guarda la web (no crea otro cliente de Supabase).
   Cada fallo lleva "u" (última modificación); los que se dominan quedan anotados
   en "ttp_fallos_del" para que no reaparezcan desde otro dispositivo. */
var SB = "https://syvptabjyzrtevmyawif.supabase.co", SBK = "sb_publishable_n-2L1YFi-X6OH9DMfPAxKQ_qZ6g1ETR";
var AUTH = "sb-syvptabjyzrtevmyawif-auth-token", OWN = "ttp_fallos_uid", DELK = "ttp_fallos_del";
var syncUid = null, ready = false, pushT = null, lastPull = 0, busy = false;
function session(){
  try {
    var s = JSON.parse(localStorage.getItem(AUTH) || "null"); if (s && s.currentSession) s = s.currentSession;
    if (!s || !s.access_token || !s.user || !s.user.id) return null;
    if (s.expires_at && s.expires_at * 1000 < Date.now() + 30000) return null; /* la web lo renovará; se reintenta después */
    return { uid: s.user.id, tok: s.access_token };
  } catch(e){ return null; }
}
function loadDel(){ try { var d = JSON.parse(localStorage.getItem(DELK) || "{}"); return d && typeof d === "object" ? d : {}; } catch(e){ return {}; } }
function saveDel(d){
  var lim = Date.now() - 60 * DAY; Object.keys(d).forEach(function(k){ if (d[k] < lim) delete d[k]; });
  try { localStorage.setItem(DELK, JSON.stringify(d)); } catch(e){}
}
function markDel(id){ var d = loadDel(); d[id] = Date.now(); saveDel(d); }
function stamp(x){ return x ? (x.u || x.t || 0) : 0; }
function api(s, method, path, body){
  var h = { apikey: SBK, Authorization: "Bearer " + s.tok, "Content-Type": "application/json" };
  if (method === "POST") h.Prefer = "resolution=merge-duplicates,return=minimal";
  return fetch(SB + "/rest/v1/" + path, { method: method, headers: h, body: body ? JSON.stringify(body) : undefined })
    .then(function(r){ if (!r.ok) throw new Error(r.status); return method === "GET" ? r.json() : null; });
}
function pull(force){
  var s = session();
  if (!s){ syncUid = null; ready = false; return; }
  if (busy || (!force && s.uid === syncUid && Date.now() - lastPull < 60000)) return;
  busy = true;
  api(s, "GET", "repaso?select=fallos&user_id=eq." + encodeURIComponent(s.uid)).then(function(rows){
    var rem = rows && rows[0] && rows[0].fallos || {}, ri = rem.items || {}, rd = rem.del || {};
    var owner = null; try { owner = localStorage.getItem(OWN); } catch(e){}
    var other = !!owner && owner !== s.uid, li = other ? {} : load(), ld = other ? {} : loadDel();
    var del = {}, items = {};
    [ld, rd].forEach(function(d){ Object.keys(d).forEach(function(k){ if (!(del[k] >= d[k])) del[k] = d[k]; }); });
    Object.keys(li).concat(Object.keys(ri)).forEach(function(k){
      if (items[k]) return;
      var a = li[k], b = ri[k], w = stamp(a) >= stamp(b) ? a : b;
      if (w && !(del[k] >= stamp(w))) items[k] = w;
    });
    saveDel(del); save(items, true);
    try { localStorage.setItem(OWN, s.uid); } catch(e){}
    var changed = JSON.stringify(load()) !== JSON.stringify(ri) || JSON.stringify(loadDel()) !== JSON.stringify(rd);
    syncUid = s.uid; ready = true; lastPull = Date.now();
    if (changed) push();
  }).catch(function(){}).then(function(){ busy = false; });
}
function push(){
  var s = session(); if (!s || !ready || s.uid !== syncUid) return;
  api(s, "POST", "repaso?on_conflict=user_id", { user_id: s.uid, fallos: { v: 1, items: load(), del: loadDel() }, actualizado_en: new Date().toISOString() }).catch(function(){});
}
function schedulePush(){ clearTimeout(pushT); pushT = setTimeout(push, 1500); }
window.addEventListener("storage", function(e){ if (e.key === AUTH) pull(true); });
document.addEventListener("visibilitychange", function(){ if (!document.hidden) pull(false); });
setInterval(function(){ var s = session(); if ((s && s.uid || null) !== syncUid) pull(true); }, 5000);
setTimeout(function(){ pull(true); }, 800);

/* ---------- aviso de registro sin interrumpir ---------- */
window.TTP_avisoSuave = function(){
  var tries = 0;
  (function wait(){
    if (document.querySelector(".ttpd-ov,.ttpc-ov,.ttpf-ov,.ttp-ov") && tries++ < 120){ setTimeout(wait, 2000); return; }
    if (document.querySelector(".ttpf-nudge")) return;
    var d = document.createElement("div"); d.className = "ttpf-nudge"; d.setAttribute("role", "status");
    d.innerHTML = '<div>' + esc(T.nudge) + '</div><button type="button" class="btn btn-ok ttpf-yes">' + esc(T.nudgeBtn) + '</button><button type="button" class="btn btn-secondary ttpf-no">' + esc(T.later) + '</button>';
    d.querySelector(".ttpf-yes").addEventListener("click", function(){ d.remove(); ev("aviso-registro-si"); if (window.TTP && window.TTP.abrir) window.TTP.abrir(); });
    d.querySelector(".ttpf-no").addEventListener("click", function(){ d.remove(); });
    document.body.appendChild(d);
    setTimeout(function(){ if (d.parentNode) d.remove(); }, 15000);
  })();
};
})();
