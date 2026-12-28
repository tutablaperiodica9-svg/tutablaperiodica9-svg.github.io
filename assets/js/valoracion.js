/* Tu Tabla Periódica · «¿Te ha servido?»: valoración anónima al final de cada tema y de cada examen.
   Los votos y las sugerencias van a Supabase (tabla "valoraciones"): la web solo puede leer el recuento total, nunca las sugerencias.
   No guarda nada en el navegador ni envía datos de la cuenta. */
(function(){
"use strict";
var SB = "https://syvptabjyzrtevmyawif.supabase.co/rest/v1/rpc/", SBK = "sb_publishable_n-2L1YFi-X6OH9DMfPAxKQ_qZ6g1ETR";
var OPC = [["mucho", "🤩", "Mucho"], ["poco", "🙂", "Un poco"], ["no", "😕", "No"]], MOT = [["muy-dificil", "Muy difícil"], ["muy-facil", "Muy fácil"], ["no-lo-entiendo", "No lo entiendo"], ["hay-un-error", "Hay un error"]];
function cuenta(n){ try { window.goatcounter.count({ path: "evento/valora/" + n, title: "valora/" + n, event: true }); } catch(e){} }
function pide(f, d){ return fetch(SB + f, { method: "POST", headers: { apikey: SBK, "Content-Type": "application/json" }, body: JSON.stringify(d || {}) }).then(function(r){ if (!r.ok) throw new Error(r.status); return r.json(); }); }
function botones(l, d){ return '<div class="ttpv-g">' + l.map(function(o){ return '<button type="button" data-' + d + '="' + o[0] + '">' + (o[2] ? '<span aria-hidden="true">' + o[1] + "</span> " + o[2] : o[1]) + "</button>"; }).join("") + "</div>"; }
/* opinión de toda la web, a la vista de todos */
function resumen(c){
  pide("valora_resumen").then(function(r){
    var p = c.querySelector(".ttpv-r"), t = r.mucho + r.poco + r.no; if (!p || !t) return;
    p.innerHTML = "<b>Lo que opináis de la web</b> (" + t + (t === 1 ? " voto" : " votos") + "): " + OPC.map(function(o){ return '<span class="ttpv-n"><span aria-hidden="true">' + o[1] + "</span> " + o[2] + ": <b>" + Number(r[o[0]]) + "</b></span>"; }).join(" · ");
  }).catch(function(){});
}
function pinta(c, h, foco){ c.innerHTML = h + '<p class="ttpv-r"></p>'; if (foco) c.firstChild.focus({ preventScroll: true }); resumen(c); }
/* n: qué se valora; m: número de modelo del examen, para poder encontrar un error */
function valorar(c, n, m){
  var voto = null;
  if (!document.getElementById("ttpv-css")){ var s = document.createElement("style"); s.id = "ttpv-css"; s.textContent = ".ttpv{margin:28px 0;padding:16px 18px;border:2px solid var(--linea,#b9c6d8)}.ttpv p{margin:0 0 10px;outline:0}.ttpv p:last-child{margin:0}.ttpv-g{display:flex;flex-wrap:wrap;gap:8px}.ttpv button{font:inherit;font-weight:700;min-height:44px;padding:8px 16px;border:2px solid var(--linea,#b9c6d8);background:transparent;color:inherit;cursor:pointer;border-radius:0}.ttpv button:hover,.ttpv button:focus-visible{border-color:currentColor}.ttpv button span{font-size:1.25em;vertical-align:-.08em}.ttpv textarea{display:block;box-sizing:border-box;width:100%;min-height:88px;margin:0 0 6px;padding:10px;font:inherit;font-size:16px;color:inherit;background:transparent;border:2px solid var(--linea,#b9c6d8);border-radius:0;resize:vertical}.ttpv .ttpv-s{font-size:.88em}.ttpv p.ttpv-r{margin:14px 0 0;font-size:.94em}.ttpv p.ttpv-r:empty{display:none}.ttpv p .ttpv-n,.ttpv p .ttpv-n *{font-family:inherit;font-size:1em;font-style:normal;color:inherit}.ttpv-n{white-space:nowrap}@media print{.ttpv{display:none}}"; document.head.appendChild(s); }
  function detalle(d){ return Promise.resolve(voto).then(function(id){ if (!id) throw new Error("sin voto"); return pide("valora_detalle", { p_id: id, p_motivo: d.motivo || null, p_modelo: d.modelo || null, p_mejora: d.mejora || null }); }).then(function(ok){ if (!ok) throw new Error("no guardado"); }); }
  function fin(){ pinta(c, '<p tabindex="-1"><b>¡Gracias! Tu opinión nos ayuda a mejorar.</b></p><p><a href="/opiniones/">Leer opiniones o escribir la tuya</a></p>', true); }
  function mejora(){
    pinta(c, '<p tabindex="-1"><b>¡Gracias! ¿Mejorarías algo? ¿Qué sería?</b> (opcional)</p><textarea maxlength="500" aria-label="¿Qué mejorarías?"></textarea><p class="ttpv-s">Es anónimo y no se publica: solo lo leemos quienes hacemos la web. No escribas tu nombre ni otros datos personales.</p><p class="ttpv-s" role="status"></p><div class="ttpv-g"><button type="button" data-e="1">Enviar</button><button type="button" data-e="0">Ahora no</button></div>', true);
  }
  c.className = "ttpv"; c.setAttribute("role", "group"); c.setAttribute("aria-label", "Valoración");
  pinta(c, "<p><b>¿Te ha servido?</b></p>" + botones(OPC, "v"));
  c.onclick = function(e){
    var b = e.target.closest("button"), v, t, a; if (!b) return; e.stopPropagation();
    if ((v = b.getAttribute("data-v"))){
      cuenta(n + "/" + v); voto = pide("valora_voto", { p_pagina: n, p_voto: v }).catch(function(){ return null; });
      voto.then(function(){ resumen(c); });
      if (v !== "no") return mejora();
      return pinta(c, '<p tabindex="-1"><b>¿Qué ha fallado?</b></p>' + botones(MOT, "w"), true);
    }
    if ((v = b.getAttribute("data-w"))){
      cuenta(n + "/no/" + v + (m && v === "hay-un-error" ? "/modelo-" + m : ""));
      detalle({ motivo: v, modelo: m ? String(m) : null }).catch(function(){}); return mejora();
    }
    t = c.querySelector("textarea").value.trim(); a = c.querySelector("[role=status]");
    if (b.getAttribute("data-e") === "0") return fin();
    if (!t){ a.textContent = "Escribe qué mejorarías o pulsa «Ahora no»."; return; }
    b.disabled = true; a.textContent = "Enviando…";
    detalle({ mejora: t }).then(fin, function(){ b.disabled = false; a.textContent = "No se ha podido enviar. Comprueba tu conexión y prueba otra vez."; });
  };
}
window.TTP_valorar = valorar;
/* en las páginas de temas se pone solo, antes de «Otros temas» o al final */
var y = document.querySelector("script[data-valora]"), z = document.querySelector("main");
if (y && z){ var c = document.createElement("div"), r = z.querySelector(".rel"), h = r && r.previousElementSibling; r = r && (h && /^H[23]$/.test(h.tagName) ? h : r); if (r) r.parentNode.insertBefore(c, r); else z.appendChild(c); valorar(c, y.getAttribute("data-valora")); }
})();
