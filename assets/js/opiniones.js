/* Tu Tabla Periódica · Opiniones: formulario y lista de las publicadas.
   Se guardan en Supabase (tabla "opiniones_tp"). Ninguna sale en la web hasta que se marca como publicada en el panel; "mejora" nunca se publica. */
(function(){
"use strict";
var SB = "https://syvptabjyzrtevmyawif.supabase.co/rest/v1/rpc/", SBK = "sb_publishable_n-2L1YFi-X6OH9DMfPAxKQ_qZ6g1ETR";
function id(x){ return document.getElementById(x); }
var form = id("opinion-form"), lista = id("opiniones-lista"); if (!form) return;
var msg = id("opinion-msg"), com = id("op-comentario"), mej = id("op-mejora"), bot = form.querySelector("button[type=submit]");
function rpc(f, d){ return fetch(SB + f, { method: "POST", headers: { apikey: SBK, "Content-Type": "application/json" }, body: JSON.stringify(d || {}) }).then(function(r){ if (!r.ok) throw new Error("error " + r.status); return r.json(); }); }
function di(t, c){ msg.hidden = false; msg.className = "op-msg " + c; msg.textContent = t; }
function nota(){ var r = form.querySelector("[name=estrellas]:checked"); return r ? +r.value : null; }
var CURSOS = {}; Array.prototype.forEach.call(id("op-curso").options, function(o){ if (o.value) CURSOS[o.value] = o.textContent; });

/* contador de letras */
[com, mej].forEach(function(t){ var c = id(t.id + "-n"); function n(){ c.textContent = t.value.length + "/" + t.maxLength; } t.addEventListener("input", n); n(); });

var ERR = {
  vacia: "Escribe tu opinión o qué mejorarías.",
  estrellas: "Elige cuántas estrellas le das.",
  larga: "El texto es demasiado largo.",
  curso: "Elige un curso de la lista.",
  contacto: "Quita los correos, teléfonos, enlaces y usuarios de redes: la opinión se puede publicar.",
  limite: "Hoy han llegado muchas opiniones. Prueba otra vez más tarde."
};
form.addEventListener("submit", function(e){
  e.preventDefault();
  var c = com.value.trim(), m = mej.value.trim();
  if (id("op-web").value) return; /* casilla trampa: solo la rellenan los robots */
  if (!c && !m){ di(ERR.vacia, "mal"); com.focus(); return; }
  if (c && !nota()){ di(ERR.estrellas, "mal"); form.querySelector("[name=estrellas]").focus(); return; }
  bot.disabled = true; di("Enviando…", "");
  rpc("enviar_opinion_tp", { p_estrellas: nota(), p_apodo: id("op-apodo").value.trim(), p_curso: id("op-curso").value, p_comentario: c, p_mejora: m }).then(function(r){
    bot.disabled = false;
    if (r !== "ok"){ di(ERR[r] || ERR.limite, "mal"); return; }
    form.reset(); [com, mej].forEach(function(t){ t.dispatchEvent(new Event("input")); });
    di(c ? "¡Gracias! Hemos recibido tu opinión. Saldrá aquí cuando la revisemos." : "¡Gracias! Lo leeremos para mejorar la web.", "ok");
  }).catch(function(){ bot.disabled = false; di("No se ha podido enviar. Comprueba tu conexión e inténtalo más tarde; no has perdido lo que has escrito.", "mal"); });
});

/* opiniones publicadas: todo se escribe como texto, nunca como HTML */
function el(t, c, x){ var n = document.createElement(t); if (c) n.className = c; if (x != null) n.textContent = x; return n; }
function estrellas(n){ var s = el("span", "op-estrellas"); s.setAttribute("role", "img"); s.setAttribute("aria-label", n + " de 5 estrellas"); s.appendChild(el("b", "", "★★★★★".slice(0, n))); s.appendChild(document.createTextNode("★★★★★".slice(n))); return s; }
rpc("leer_opiniones_tp").then(function(L){
  lista.textContent = "";
  if (!L.length){ lista.appendChild(el("p", "", "Todavía no hay opiniones publicadas. ¡Escribe la primera!")); return; }
  if (L.length >= 5) lista.appendChild(el("p", "op-media", (L.reduce(function(s, o){ return s + o.estrellas; }, 0) / L.length).toFixed(1).replace(".", ",") + " de 5 · " + L.length + " opiniones"));
  L.forEach(function(o){
    var a = el("article", "op"), f = new Date(o.fecha + "T12:00:00");
    a.appendChild(estrellas(o.estrellas)); a.appendChild(el("p", "op-texto", o.comentario));
    a.appendChild(el("p", "op-quien", [o.apodo || "Sin nombre", CURSOS[o.curso], f.toLocaleDateString("es-ES", { month: "long", year: "numeric" })].filter(Boolean).join(" · "))); lista.appendChild(a);
  });
}).catch(function(){ lista.textContent = ""; lista.appendChild(el("p", "", "Ahora no se pueden cargar las opiniones. Prueba más tarde.")); });
})();
