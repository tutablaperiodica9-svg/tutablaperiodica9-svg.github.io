/* Tu Tabla Periódica · app instalable: registro del service worker, botón «Instalar app» y respuestas sin conexión */
(function(){
"use strict";
var EN = (document.documentElement.lang || "es").slice(0,2) === "en";
var T = EN ? {
  btn: "Install app", title: "Install the app", close: "Close",
  sub: "You will have it as one more app on your phone, and it also works without internet.",
  ios: ["Tap the <b>Share</b> button " + "{i}" + " (a square with an arrow pointing up). If you can't see it, tap the <b>•••</b> button first.", "Scroll down and tap <b>Add to Home Screen</b>.", "Tap <b>Add</b>. Done: open it from its icon."],
  inapp: ["Tap the menu <b>•••</b> or <b>⋮</b> of this window.", "Choose <b>Open in browser</b> (Safari or Chrome).", "There, tap <b>Install app</b> again."],
  off: "You are offline: you can keep practising. ", offAcc: "Your answers will be saved to your account when you are back online."
} : {
  btn: "Instalar app", title: "Instalar la app", close: "Cerrar",
  sub: "La tendrás como una app más en el móvil y también funciona sin internet.",
  ios: ["Toca el botón <b>Compartir</b> " + "{i}" + " (un cuadrado con una flecha hacia arriba). Si no lo ves, toca antes el botón <b>•••</b>.", "Baja y toca <b>Añadir a pantalla de inicio</b>.", "Toca <b>Añadir</b>. Listo: ábrela desde su icono."],
  inapp: ["Toca el menú <b>•••</b> o <b>⋮</b> de esta ventana.", "Elige <b>Abrir en el navegador</b> (Safari o Chrome).", "Allí, toca otra vez <b>Instalar app</b>."],
  off: "Estás sin conexión: puedes seguir practicando. ", offAcc: "Tus respuestas se guardarán en tu cuenta cuando vuelva internet."
};
var UA = navigator.userAgent || "";
var IOS = /iPhone|iPad|iPod/.test(UA) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
var INAPP = /Instagram|FBAN|FBAV|TikTok|musical_ly|BytedanceWebview/i.test(UA);
var APP = navigator.standalone === true || !!(window.matchMedia && (matchMedia("(display-mode: standalone)").matches || matchMedia("(display-mode: minimal-ui)").matches));
function get(k){ try { return localStorage.getItem(k); } catch(e){ return null; } }
function set(k, v){ try { if (v == null) localStorage.removeItem(k); else localStorage.setItem(k, v); } catch(e){} }
function ev(n){ if (window.TTP_ev) window.TTP_ev(n); }

/* ---------- service worker ---------- */
var DIA = 864e5, instalada = APP;
function enviar(m, cb){
  navigator.serviceWorker.ready.then(function(r){
    if (!r.active) return;
    var c = new MessageChannel(); c.port1.onmessage = function(e){ if (cb) cb(e.data); };
    r.active.postMessage(m, [c.port2]);
  });
}
function guardarTodo(){
  if (!("serviceWorker" in navigator) || !navigator.onLine) return;
  var k = "ttp_pwa_todo" + (EN ? "_en" : "");
  if ((+get(k) || 0) > Date.now() - 7 * DIA) return;
  enviar({ t: "todo", en: EN }, function(n){ if (n) set(k, Date.now()); });
}
if ("serviceWorker" in navigator){
  window.addEventListener("load", function(){
    navigator.serviceWorker.register("/sw.js").then(function(){
      /* la primera visita aún no pasaba por el service worker: se guarda lo cargado que todavía falte */
      var l = [location.origin + location.pathname];
      document.querySelectorAll("script[src],link[rel=stylesheet],link[rel=icon]").forEach(function(x){
        var u = x.src || x.href; if (u.indexOf(location.origin + "/") === 0 || u.indexOf("https://cdn.jsdelivr.net/") === 0) l.push(u);
      });
      if (navigator.onLine) enviar({ t: "guardar", urls: l });
      if (instalada) setTimeout(guardarTodo, 4000);
    }).catch(function(){});
  });
}

/* ---------- botón «Instalar app» ---------- */
var css = document.createElement("style");
css.textContent =
  ".ttpi-ov{position:fixed;inset:0;z-index:9700;background:rgba(2,6,23,.7);display:flex;align-items:center;justify-content:center;padding:14px}" +
  ".ttpi-box{width:100%;max-width:440px;max-height:92vh;overflow:auto;background:var(--bg-card);border:1px solid var(--border);border-radius:var(--radius);box-shadow:var(--shadow);padding:18px;color:var(--text)}" +
  ".ttpi-top{display:flex;justify-content:space-between;align-items:center;gap:10px}.ttpi-top h2{margin:0;font-size:1.15rem}" +
  ".ttpi-x{background:none;border:none;color:var(--text-muted);font-size:1.6rem;line-height:1;cursor:pointer;min-width:44px;min-height:44px}" +
  ".ttpi-box p{color:var(--text-muted);margin:4px 0 12px}.ttpi-box ol{margin:0;padding-left:1.4em;line-height:1.6}.ttpi-box li{margin:8px 0}" +
  ".ttpi-box svg{width:1.2em;height:1.2em;vertical-align:-.2em}" +
  ".ttpi-off{position:fixed;left:50%;transform:translateX(-50%);top:10px;z-index:9400;width:max-content;max-width:calc(100% - 24px);padding:9px 16px;border-radius:var(--radius-sm);background:var(--bg-card);border:1px solid var(--warn);color:var(--text);box-shadow:var(--shadow);font-size:.88rem;text-align:center}";
document.head.appendChild(css);

var aviso = null, btns = [];
function boton(clase, antes, dentro){
  if (!dentro) return;
  var b = document.createElement("button"); b.type = "button"; b.className = clase + " ttpi-btn"; b.textContent = T.btn; b.style.display = "none";
  b.addEventListener("click", instalar);
  (antes ? antes.parentNode : dentro).insertBefore(b, antes || null); btns.push(b);
}
boton("theme-toggle", document.getElementById("lang-sel"), document.querySelector(".top-actions"));
boton("btn btn-secondary", document.getElementById("share-msg"), document.querySelector(".share-row"));
function pintar(){ var v = !instalada && (aviso || IOS || INAPP); btns.forEach(function(b){ b.style.display = v ? "" : "none"; }); }
pintar();
window.addEventListener("beforeinstallprompt", function(e){ e.preventDefault(); aviso = e; pintar(); });
window.addEventListener("appinstalled", function(){ instalada = true; aviso = null; pintar(); ev("app-instalada"); guardarTodo(); });

function instalar(){
  ev("instalar-app");
  if (aviso){ var a = aviso; aviso = null; a.prompt(); a.userChoice.then(function(){ pintar(); }, pintar); return; }
  var foco = document.activeElement, ov = document.createElement("div"); ov.className = "ttpi-ov";
  var ic = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 15V3M8 7l4-4 4 4M7 11H5v10h14V11h-2"/></svg>';
  ov.innerHTML = '<div class="ttpi-box" role="dialog" aria-modal="true" aria-label="' + T.title + '"><div class="ttpi-top"><h2>' + T.title + '</h2><button type="button" class="ttpi-x" aria-label="' + T.close + '">×</button></div><p>' + T.sub + '</p><ol>' +
    (INAPP ? T.inapp : T.ios).map(function(s){ return "<li>" + s.replace("{i}", ic) + "</li>"; }).join("") + '</ol></div>';
  function cerrar(){ ov.remove(); document.removeEventListener("keydown", tecla); if (foco && foco.focus) foco.focus(); }
  function tecla(e){ if (e.key === "Escape") cerrar(); }
  ov.addEventListener("click", function(e){ if (e.target === ov || e.target.closest(".ttpi-x")) cerrar(); });
  document.addEventListener("keydown", tecla);
  document.body.appendChild(ov); ov.querySelector(".ttpi-x").focus();
}
if (APP){ try { if (!sessionStorage.getItem("ttp_app")){ sessionStorage.setItem("ttp_app", "1"); window.addEventListener("load", function(){ setTimeout(function(){ ev("app-abierta"); }, 1500); }); } } catch(e){} }

/* ---------- respuestas sin conexión ----------
   Con la sesión iniciada y sin internet, las respuestas se guardan aquí y, al volver la conexión,
   pasan a "ttp_local", desde donde registro.js las sube a la cuenta. */
var COLA = "ttp_sinred", TOK = "sb-syvptabjyzrtevmyawif-auth-token";
function usuario(){ try { var j = JSON.parse(get(TOK)); if (j && j.currentSession) j = j.currentSession; return j && j.access_token && j.user && j.user.id || null; } catch(e){ return null; } }
function leer(k){ try { var a = JSON.parse(get(k)); return Array.isArray(a) ? a : []; } catch(e){ return []; } }
var orig = window.TTP && window.TTP.track;
if (orig) window.TTP.track = function(r){
  var u = !navigator.onLine && usuario();
  if (!u) return orig.apply(this, arguments);
  r = r || {};
  var a = leer(COLA);
  a.push({ u: u, m: r.modo || "otro", t: r.tema || null, n: r.nivel == null ? null : r.nivel, a: !!r.acierto, d: String(r.detalle || "").slice(0,200), c: Date.now() });
  set(COLA, JSON.stringify(a.slice(-500)));
};
function volcar(){
  var u = usuario(), a = leer(COLA); if (!navigator.onLine || !u || !a.length) return;
  var mias = a.filter(function(x){ return x.u === u; }), otras = a.filter(function(x){ return x.u !== u; });
  if (!mias.length) return;
  set(COLA, otras.length ? JSON.stringify(otras) : null);
  set("ttp_local", JSON.stringify(leer("ttp_local").concat(mias.map(function(x){ return { m: x.m, t: x.t, n: x.n, a: x.a, d: x.d, c: x.c }; }))));
  window.dispatchEvent(new Event("storage"));
}
var cartel = null, reloj = null;
function estado(){
  clearTimeout(reloj); if (cartel){ cartel.remove(); cartel = null; }
  if (navigator.onLine){ setTimeout(volcar, 1500); return; }
  cartel = document.createElement("div"); cartel.className = "ttpi-off"; cartel.setAttribute("role", "status");
  cartel.textContent = T.off + (usuario() ? T.offAcc : ""); document.body.appendChild(cartel);
  reloj = setTimeout(function(){ if (cartel){ cartel.remove(); cartel = null; } }, 7000);
}
window.addEventListener("online", estado); window.addEventListener("offline", estado);
estado();
})();
