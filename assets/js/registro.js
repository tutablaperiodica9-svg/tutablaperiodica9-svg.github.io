
/* Tu Tabla Periódica · Ventajas del registro + progreso de invitado */
(function(){
  "use strict";
  var EN = (document.documentElement.lang || "es").slice(0,2) === "en";
  var T = EN ? {
    title: "Create your free account and keep everything",
    sub: "Takes 20 seconds. Just an email and a password.",
    b1: "Your progress saved on phone and computer",
    b2: "See which topics you master and which you miss",
    b3: "Chart of your improvement day by day",
    b4: "Practise with no daily limit (guests: 25 questions a day)",
    have: "You already have <b>{n}</b> answers ({p}% correct). If you sign up now, they are saved to your account.",
    cta: "Create free account",
    later: "Not now",
    pill: "My progress: {n} answers · {p}%",
    t10: "You have {n} answers. Create your free account so you don't lose them.",
    t20: "{n} answers already! As a guest you have 25 a day. Sign up to keep going with no limit.",
    tbtn: "Sign up",
    moved: "Done! We saved your {n} previous answers to your account. Open “My progress” to see them.",
    see: "See my progress",
    pTitle: "Your progress on this device",
    pAns: "answers", pOk: "correct", pStreak: "day streak", pToday: "today",
    pBy: "By section", pWeak: "Topics to review", pNoWeak: "Answer at least 3 questions of a topic to see which ones you should review.",
    pEmpty: "You haven't answered anything yet. Try the quiz, the blank table or the nomenclature exercises: your progress will appear here.",
    pWarn: "⚠️ It is only saved in this browser. If you clear your data or change device, you will lose it.",
    pSave: "Save it to my free account", close: "Close",
    wTitle: "Welcome to Tu Tabla Periódica! 🎉", wSub: "From now on everything you answer is saved in your account, on any device. Choose how to start:",
    w1: "⚗️ Inorganic nomenclature", w1s: "Choose your level and practise with the explanation of every mistake", w2: "🧩 Fill in the blank periodic table", w2s: "Group by group, perfect for memorising it", w3: "✏️ Organic nomenclature", w3s: "Name compounds and draw the molecule", wLater: "Later",
    modes: { tabla: "Periodic table", formulacion: "Inorganic nomenclature", organica: "Organic nomenclature", isomeria: "Isomerism", ajuste: "Balancing equations", quiz: "Quiz", problemas: "Problems", otro: "Other" }
  } : {
    title: "Crea tu cuenta gratis y no pierdas nada",
    sub: "Tardas 20 segundos. Solo un correo y una contraseña.",
    b1: "Tu progreso guardado en el móvil y en el ordenador",
    b2: "Descubre qué temas dominas y cuáles fallas",
    b3: "Gráfica de tu evolución día a día",
    b4: "Practica sin límite diario (los invitados tienen 25 preguntas al día)",
    have: "Ya llevas <b>{n}</b> respuestas ({p}% de aciertos). Si te registras ahora, se guardan en tu cuenta.",
    cta: "Crear cuenta gratis",
    later: "Ahora no",
    pill: "Mi progreso: {n} respuestas · {p}%",
    t10: "Llevas {n} respuestas. Crea tu cuenta gratis para no perderlas.",
    t20: "¡Ya van {n} respuestas! Como invitado tienes 25 al día. Regístrate para seguir sin límite.",
    tbtn: "Registrarme",
    moved: "¡Listo! Hemos guardado tus {n} respuestas anteriores en tu cuenta. Ábrelas en «Mi progreso».",
    see: "Ver mi progreso",
    pTitle: "Tu progreso en este dispositivo",
    pAns: "respuestas", pOk: "aciertos", pStreak: "días seguidos", pToday: "hoy",
    pBy: "Por apartado", pWeak: "Temas para repasar", pNoWeak: "Responde al menos 3 preguntas de un tema para ver cuáles te conviene repasar.",
    pEmpty: "Todavía no has respondido nada. Prueba el test, la tabla en blanco o la formulación: aquí irá apareciendo tu progreso.",
    pWarn: "⚠️ Solo se guarda en este navegador. Si borras los datos o cambias de móvil, se pierde.",
    pSave: "Guardarlo en mi cuenta gratis", close: "Cerrar",
    wTitle: "¡Bienvenido/a a Tu Tabla Periódica! 🎉", wSub: "Desde ahora todo lo que respondas se guarda en tu cuenta, en cualquier dispositivo. Elige por dónde empezar:",
    w1: "⚗️ Formulación inorgánica", w1s: "Elige tu curso y practica con la explicación de cada fallo", w2: "🧩 Rellena la tabla periódica en blanco", w2s: "Grupo a grupo, ideal para memorizarla", w3: "✏️ Formulación orgánica", w3s: "Nombra compuestos y dibuja la molécula", wLater: "Más tarde",
    modes: { tabla: "Tabla periódica", formulacion: "Formulación inorgánica", organica: "Formulación orgánica", isomeria: "Isomería", ajuste: "Ajuste de ecuaciones", quiz: "Test", problemas: "Problemas", otro: "Otros" }
  };
  var KEY = "ttp_local", HIDE = "ttp_banner_hide", TOK = "sb-syvptabjyzrtevmyawif-auth-token";

  function get(k){ try { return localStorage.getItem(k); } catch(e){ return null; } }
  function set(k,v){ try { localStorage.setItem(k,v); } catch(e){} }
  function del(k){ try { localStorage.removeItem(k); } catch(e){} }
  function fmt(s,o){ return s.replace(/\{(\w)\}/g,function(_,k){ return o[k]; }); }
  function loggedIn(){
    var t = get(TOK); if(!t) return false;
    try { var j = JSON.parse(t); return !!(j && (j.access_token || (j.currentSession && j.currentSession.access_token))); } catch(e){ return false; }
  }
  function local(){ try { return JSON.parse(get(KEY)) || []; } catch(e){ return []; } }
  function stats(){
    var a = local(), ok = 0; a.forEach(function(r){ if(r.a) ok++; });
    return { n: a.length, p: a.length ? Math.round(100*ok/a.length) : 0 };
  }
  function openAuth(){
    if (window.TTP && window.TTP.abrir) window.TTP.abrir();
    else { var b = document.getElementById("ttp-auth-btn"); if (b) b.click(); }
  }

  /* ---------- estilos ---------- */
  var css = document.createElement("style");
  css.textContent =
    ".ttpr-ban{max-width:1400px;margin:14px auto 0;padding:16px 18px;border-radius:var(--radius);border:1px solid var(--accent);background:linear-gradient(135deg,rgba(34,211,238,.10),rgba(217,70,239,.10)),var(--bg-card);box-shadow:var(--shadow);display:flex;flex-wrap:wrap;gap:14px 22px;align-items:center}" +
    ".ttpr-ban .ttpr-txt{flex:1 1 420px;min-width:0}" +
    ".ttpr-ban h2{margin:0 0 4px;font-size:1.15rem;color:var(--text)}" +
    ".ttpr-ban p{margin:0;color:var(--text-muted);font-size:.9rem}" +
    ".ttpr-ban ul{list-style:none;margin:10px 0 0;padding:0;display:grid;grid-template-columns:repeat(auto-fit,minmax(230px,1fr));gap:6px 16px;font-size:.9rem;color:var(--text)}" +
    ".ttpr-ban li:before{content:'✓';color:var(--ok);font-weight:800;margin-right:7px}" +
    ".ttpr-have{margin-top:10px!important;color:var(--text)!important;background:var(--ok-bg);border-radius:var(--radius-sm);padding:7px 10px}" +
    ".ttpr-act{display:flex;flex-direction:column;gap:6px;align-items:stretch;flex:0 0 auto}" +
    ".ttpr-cta{padding:12px 22px;border:none;border-radius:var(--radius-sm);font:inherit;font-weight:800;cursor:pointer;background:linear-gradient(135deg,var(--accent),var(--accent-2));color:#04121f;font-size:1rem}" +
    ".ttpr-no{background:none;border:none;color:var(--text-muted);font:inherit;font-size:.85rem;cursor:pointer;text-decoration:underline}" +
    ".ttpr-pill{position:fixed;left:50%;transform:translateX(-50%);bottom:14px;z-index:9000;padding:9px 16px;border-radius:999px;border:1px solid var(--accent);background:var(--bg-card);color:var(--text);font:inherit;font-size:.88rem;font-weight:700;cursor:pointer;box-shadow:var(--shadow);max-width:calc(100% - 24px);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}" +
    ".ttpr-toast{position:fixed;right:14px;bottom:64px;z-index:9001;max-width:330px;padding:12px 14px;border-radius:var(--radius-sm);background:var(--bg-card);border:1px solid var(--accent);color:var(--text);box-shadow:var(--shadow);font-size:.9rem}" +
    ".ttpr-toast button{margin-top:8px;padding:7px 14px;border:none;border-radius:var(--radius-sm);font:inherit;font-weight:700;cursor:pointer;background:linear-gradient(135deg,var(--accent),var(--accent-2));color:#04121f}" +
    ".ttpr-see{background:none;border:1px solid var(--border);color:var(--text);border-radius:var(--radius-sm);padding:7px 12px;font:inherit;font-size:.85rem;font-weight:700;cursor:pointer}" +
    ".ttpr-ov{position:fixed;inset:0;z-index:9500;background:rgba(2,6,23,.65);display:flex;align-items:center;justify-content:center;padding:14px}" +
    ".ttpr-pm{width:100%;max-width:520px;max-height:90vh;overflow:auto;background:var(--bg-card);border:1px solid var(--border);border-radius:var(--radius);box-shadow:var(--shadow);padding:18px;color:var(--text)}" +
    ".ttpr-pm h2{margin:0 0 12px;font-size:1.15rem;display:flex;justify-content:space-between;gap:10px;align-items:center}" +
    ".ttpr-pm h3{margin:16px 0 8px;font-size:.95rem;color:var(--text-muted)}" +
    ".ttpr-x{background:none;border:none;color:var(--text-muted);font-size:1.4rem;cursor:pointer;line-height:1}" +
    ".ttpr-kp{display:grid;grid-template-columns:repeat(4,1fr);gap:8px}" +
    ".ttpr-kp div{background:var(--bg-soft,rgba(255,255,255,.04));border:1px solid var(--border);border-radius:var(--radius-sm);padding:8px;text-align:center}" +
    ".ttpr-kp b{display:block;font-size:1.3rem}.ttpr-kp span{font-size:.75rem;color:var(--text-muted)}" +
    ".ttpr-row{display:grid;grid-template-columns:1fr 2fr auto;gap:8px;align-items:center;font-size:.88rem;margin:5px 0}" +
    ".ttpr-bar{height:8px;border-radius:99px;background:var(--border);overflow:hidden}.ttpr-bar i{display:block;height:100%;background:linear-gradient(90deg,var(--accent),var(--accent-2))}" +
    ".ttpr-weak{margin:0;padding-left:18px;font-size:.9rem}.ttpr-weak li{margin:3px 0}" +
    ".ttpr-note{font-size:.82rem;color:var(--text-muted);margin:14px 0 10px}" +
    ".ttpr-pm .ttpr-cta{width:100%}" +
    ".ttpr-wopt{display:block;width:100%;text-align:left;margin:8px 0;padding:12px 14px;border:1px solid var(--border);border-radius:var(--radius-sm);background:var(--bg-soft,rgba(255,255,255,.04));color:var(--text);font:inherit;cursor:pointer}" +
    ".ttpr-wopt:hover,.ttpr-wopt:focus{border-color:var(--accent)}.ttpr-wopt b{display:block;font-size:1rem}.ttpr-wopt span{display:block;font-size:.85rem;color:var(--text-muted);margin-top:2px}" +
    "@media (max-width:640px){.ttpr-kp{grid-template-columns:repeat(2,1fr)}}" +
    "@media (max-width:640px){.ttpr-ban{margin:10px 8px 0}.ttpr-act{flex:1 1 100%}.ttpr-toast{left:12px;right:12px;max-width:none}}";
  document.head.appendChild(css);

  /* ---------- banner de ventajas ---------- */
  var ban = null, pill = null;
  function renderBanner(){
    var show = !loggedIn() && (+get(HIDE) || 0) < Date.now();
    if (!show){ if (ban){ ban.remove(); ban = null; } return; }
    var s = stats();
    var html = '<div class="ttpr-txt"><h2>🎓 ' + T.title + '</h2><p>' + T.sub + '</p><ul><li>' + T.b1 + '</li><li>' + T.b2 + '</li><li>' + T.b3 + '</li><li>' + T.b4 + '</li></ul>' +
      (s.n ? '<p class="ttpr-have">' + fmt(T.have, s) + ' <button type="button" class="ttpr-see">📊 ' + T.see + '</button></p>' : '') +
      '</div><div class="ttpr-act"><button type="button" class="ttpr-cta">' + T.cta + '</button><button type="button" class="ttpr-no">' + T.later + '</button></div>';
    if (!ban){
      ban = document.createElement("section");
      ban.className = "ttpr-ban";
      ban.setAttribute("aria-label", T.title);
      var hdr = document.querySelector("header.topbar");
      if (hdr && hdr.parentNode) hdr.parentNode.insertBefore(ban, hdr.nextSibling); else document.body.insertBefore(ban, document.body.firstChild);
      ban.addEventListener("click", function(e){
        if (e.target.closest(".ttpr-cta")) openAuth();
        else if (e.target.closest(".ttpr-see")) openPanel();
        else if (e.target.closest(".ttpr-no")){ set(HIDE, Date.now() + 3*864e5); renderBanner(); renderPill(); }
      });
    }
    ban.innerHTML = html;
  }

  /* ---------- píldora flotante (invitados con respuestas) ---------- */
  function renderPill(){
    var s = stats();
    if (loggedIn() || !s.n){ if (pill){ pill.remove(); pill = null; } return; }
    if (!pill){
      pill = document.createElement("button");
      pill.type = "button"; pill.className = "ttpr-pill";
      pill.addEventListener("click", openPanel);
      document.body.appendChild(pill);
    }
    pill.textContent = "📊 " + fmt(T.pill, s);
  }


  /* ---------- panel de progreso del invitado ---------- */
  function esc(x){ return String(x == null ? "" : x).replace(/[&<>"]/g, function(c){ return {"&":"&amp;","<":"&lt;",">":"&gt;","\"":"&quot;"}[c]; }); }
  function pretty(x){ x = String(x || "").replace(/_/g," "); return x.charAt(0).toUpperCase() + x.slice(1); }
  function dayKey(ms){ var d = new Date(ms); return d.getFullYear() + "-" + (d.getMonth()+1) + "-" + d.getDate(); }
  function streak(a){
    var days = {}; a.forEach(function(r){ if (r.c) days[dayKey(r.c)] = 1; });
    var n = 0, t = new Date(); t.setHours(12,0,0,0);
    if (!days[dayKey(t.getTime())]) t.setDate(t.getDate()-1);
    while (days[dayKey(t.getTime())]){ n++; t.setDate(t.getDate()-1); }
    return n;
  }
  function openPanel(){
    var old = document.querySelector(".ttpr-ov"); if (old) old.remove();
    var a = local(), s = stats(), today = dayKey(Date.now()), nToday = 0, by = {}, tem = {};
    a.forEach(function(r){
      if (r.c && dayKey(r.c) === today) nToday++;
      var k = r.m || "otro"; by[k] = by[k] || {n:0,ok:0}; by[k].n++; if (r.a) by[k].ok++;
      if (r.t){ var tk = k + "|" + r.t; tem[tk] = tem[tk] || {m:k,t:r.t,n:0,ok:0}; tem[tk].n++; if (r.a) tem[tk].ok++; }
    });
    var h = '<div class="ttpr-pm" role="dialog" aria-modal="true" aria-label="' + esc(T.pTitle) + '"><h2>📊 ' + esc(T.pTitle) + '<button type="button" class="ttpr-x" aria-label="' + esc(T.close) + '">×</button></h2>';
    if (!a.length){ h += '<p>' + esc(T.pEmpty) + '</p>'; }
    else {
      h += '<div class="ttpr-kp"><div><b>' + s.n + '</b><span>' + T.pAns + '</span></div><div><b>' + s.p + '%</b><span>' + T.pOk + '</span></div><div><b>🔥 ' + streak(a) + '</b><span>' + T.pStreak + '</span></div><div><b>' + nToday + '</b><span>' + T.pToday + '</span></div></div>';
      h += '<h3>' + T.pBy + '</h3>';
      Object.keys(by).sort(function(x,y){ return by[y].n - by[x].n; }).forEach(function(k){
        var p = Math.round(100*by[k].ok/by[k].n);
        h += '<div class="ttpr-row"><span>' + esc(T.modes[k] || pretty(k)) + '</span><div class="ttpr-bar"><i style="width:' + p + '%"></i></div><span>' + p + '% · ' + by[k].n + '</span></div>';
      });
      var weak = Object.keys(tem).map(function(k){ return tem[k]; }).filter(function(x){ return x.n >= 3 && x.ok < x.n; })
        .sort(function(x,y){ return (x.ok/x.n) - (y.ok/y.n); }).slice(0,3);
      h += '<h3>' + T.pWeak + '</h3>';
      h += weak.length ? '<ul class="ttpr-weak">' + weak.map(function(x){ return '<li><b>' + esc(pretty(x.t)) + '</b> (' + esc(T.modes[x.m] || pretty(x.m)) + ') — ' + Math.round(100*x.ok/x.n) + '% · ' + x.n + '</li>'; }).join("") + '</ul>' : '<p class="ttpr-note" style="margin:0">' + esc(T.pNoWeak) + '</p>';
    }
    h += '<p class="ttpr-note">' + esc(T.pWarn) + '</p><button type="button" class="ttpr-cta">' + esc(T.pSave) + '</button></div>';
    var ov = document.createElement("div"); ov.className = "ttpr-ov"; ov.innerHTML = h;
    function close(){ ov.remove(); document.removeEventListener("keydown", onKey); }
    function onKey(e){ if (e.key === "Escape") close(); }
    ov.addEventListener("click", function(e){
      if (e.target === ov || e.target.closest(".ttpr-x")) close();
      else if (e.target.closest(".ttpr-cta")){ close(); openAuth(); }
    });
    document.addEventListener("keydown", onKey);
    document.body.appendChild(ov);
    var x = ov.querySelector(".ttpr-x"); if (x) x.focus();
  }

  /* ---------- avisos no bloqueantes ---------- */
  function toast(msg, withBtn){
    var old = document.querySelector(".ttpr-toast"); if (old) old.remove();
    var d = document.createElement("div"); d.className = "ttpr-toast"; d.setAttribute("role","status");
    d.innerHTML = '<div>' + msg + '</div>' + (withBtn ? '<button type="button">' + T.tbtn + '</button>' : '');
    if (withBtn) d.querySelector("button").addEventListener("click", function(){ d.remove(); openAuth(); });
    document.body.appendChild(d);
    setTimeout(function(){ if (d.parentNode) d.remove(); }, 9000);
  }

  /* ---------- guardar respuestas de invitado ---------- */
  var orig = window.TTP && window.TTP.track;
  if (orig){
    window.TTP.track = function(r){
      try {
        if (!loggedIn()){
          r = r || {};
          var a = local();
          a.push({ m: r.modo || "otro", t: r.tema || null, n: r.nivel == null ? null : r.nivel, a: !!r.acierto, d: String(r.detalle || "").slice(0,200), c: Date.now() });
          if (a.length > 300) a = a.slice(-300);
          set(KEY, JSON.stringify(a));
          var n = a.length;
          if (n === 10) toast(fmt(T.t10, {n:n}), true);
          else if (n === 20) toast(fmt(T.t20, {n:n}), true);
          renderPill(); if (ban) renderBanner();
        }
      } catch(e){}
      return orig.apply(this, arguments);
    };
  }

  /* ---------- al iniciar sesión: pasar lo hecho como invitado a la cuenta ---------- */
  var moving = false;
  function migrate(){
    if (moving || !orig || !loggedIn()) return;
    var btn = document.getElementById("ttp-auth-btn");
    var userLabel = EN ? "My progress" : "Mi progreso";
    if (!btn || btn.textContent.trim() !== userLabel) return; /* la web aún no ha cargado la sesión */
    var a = local(); if (!a.length) return;
    moving = true; del(KEY);
    a.forEach(function(r){ try { orig({ modo: r.m, tema: r.t, nivel: r.n, acierto: r.a, detalle: r.d }); } catch(e){} });
    toast(fmt(T.moved, {n: a.length}), false);
    moving = false;
  }

  /* ---------- bienvenida justo después de registrarse ---------- */
  function sessUser(){ try { var j = JSON.parse(get(TOK)); if (j && j.currentSession) j = j.currentSession; return j && j.user; } catch(e){ return null; } }
  function count(path){ try { if (window.goatcounter && window.goatcounter.count) window.goatcounter.count({ path: path + (EN ? "-en" : ""), title: path, event: true }); } catch(e){} }
  function welcome(){
    if (!loggedIn()) return;
    var u = sessUser(); if (!u || !u.id || !u.created_at) return;
    var k = "ttp_bienvenida_" + u.id;
    if (get(k)) return;
    if (Date.now() - new Date(u.created_at).getTime() > 30 * 60 * 1000){ set(k, "1"); return; } /* cuenta antigua: no se muestra */
    set(k, "1");
    setTimeout(showWelcome, 700);
  }
  function showWelcome(){
    if (document.querySelector(".ttpr-wel")) return;
    var opts = [["w1", EN ? "nomenclature" : "formulacion", "panel-formulation"], ["w2", EN ? "blank-table" : "tabla-en-blanco", "panel-exam"], ["w3", EN ? "organic-exercises" : "ejercicios-organica", "acc-orgex"]];
    var ov = document.createElement("div"); ov.className = "ttpr-ov ttpr-wel";
    ov.innerHTML = '<div class="ttpr-pm" role="dialog" aria-modal="true" aria-label="' + T.wTitle + '"><h2>' + T.wTitle + '<button type="button" class="ttpr-x" aria-label="' + T.close + '">×</button></h2>' +
      '<p class="ttpr-note" style="margin-top:0">' + T.wSub + '</p>' +
      opts.map(function(o, i){ return '<button type="button" class="ttpr-wopt" data-i="' + i + '"><b>' + T[o[0]] + '</b><span>' + T[o[0] + "s"] + '</span></button>'; }).join("") +
      '<button type="button" class="ttpr-no" style="margin-top:10px">' + T.wLater + '</button></div>';
    function close(){ ov.remove(); document.removeEventListener("keydown", onKey); }
    function onKey(e){ if (e.key === "Escape") close(); }
    ov.addEventListener("click", function(e){
      var b = e.target.closest(".ttpr-wopt");
      if (b){ var o = opts[+b.dataset.i]; count("evento/bienvenida-" + o[1]); close(); if (location.hash === "#" + o[1]) window.dispatchEvent(new HashChangeEvent("hashchange")); else location.hash = o[1];
        setTimeout(function(){ var el = document.getElementById(o[2]); if (el && el.scrollIntoView) el.scrollIntoView({ behavior: "smooth", block: "start" }); }, 450); return; }
      if (e.target === ov || e.target.closest(".ttpr-x") || e.target.closest(".ttpr-no")){ count("evento/bienvenida-luego"); close(); }
    });
    document.addEventListener("keydown", onKey);
    document.body.appendChild(ov);
    count("evento/bienvenida");
  }

  function refresh(){ renderBanner(); renderPill(); migrate(); welcome(); }
  var authBtn = document.getElementById("ttp-auth-btn");
  if (authBtn && window.MutationObserver) new MutationObserver(refresh).observe(authBtn, { childList: true, characterData: true, subtree: true });
  window.addEventListener("storage", refresh);
  refresh();
  setTimeout(refresh, 1500);
})();
