/* Tu Tabla Periódica · Mini ejercicios de las fichas de /elementos/: preguntas tipo test hechas con los datos de la propia ficha. */
(function(){
"use strict";
var el = document.getElementById("ttpm"); if (!el) return;
var D = {}; document.querySelectorAll(".dat tr").forEach(function(r){ if (r.cells.length > 1) D[r.cells[0].textContent] = r.cells[1].textContent; });
var Z = +D["Número atómico (Z)"], S = D["Símbolo"], G = +D.Grupo || 0, P = +D.Periodo, B = D.Bloque, CF = D["Configuración electrónica abreviada"], tit = el.querySelector("h2").outerHTML;
var OX = (D["Estados de oxidación"] || "").replace(/−/g, "-").split(",").map(Number), nom = document.querySelector("h1").textContent.replace(/ \(.*/, "").toLowerCase();
if (!Z || !CF) return;
var MOE = "1s 2s 2p 3s 3p 4s 3d 4p 5s 4d 5p 6s 4f 5d 6p 7s 5f 6d 7p 8s".split(" "), CAB = { s: 2, p: 6, d: 10, f: 14 }, GAS = [["Rn", 86], ["Xe", 54], ["Kr", 36], ["Ar", 18], ["Ne", 10], ["He", 2]], SUP = "⁰¹²³⁴⁵⁶⁷⁸⁹";
function sup(n){ return String(n).replace(/\d/g, function(d){ return SUP[+d]; }); }
function az(a){ return a[Math.floor(Math.random() * a.length)]; }
function mezcla(a){ return a.map(function(x){ return [Math.random(), x]; }).sort(function(p, q){ return p[0] - q[0]; }).map(function(p){ return p[1]; }); }
/* configuración abreviada según Moeller */
function conf(N){
  var g = GAS.filter(function(x){ return x[1] < N; })[0], n = g ? g[1] : 0, r = [];
  MOE.forEach(function(k){ var c = CAB[k[1]]; if (n > 0){ n -= c; N -= c; return; } if (N > 0){ r.push([k, Math.min(N, c)]); N -= c; } });
  return (g ? "[" + g[0] + "] " : "") + r.sort(function(a, b){ return a[0][0] - b[0][0] || "spdf".indexOf(a[0][1]) - "spdf".indexOf(b[0][1]); }).map(function(x){ return x[0] + sup(x[1]); }).join(" ");
}
/* q: pregunta, r: correcta, m: incorrectas, x: explicación, t: tema para «Mi progreso» */
function preg(q, r, m, x, t){ var v = [r]; mezcla(m).forEach(function(y){ if (v.length < 4 && v.indexOf(y) < 0) v.push(y); }); return { q: q, r: r, o: mezcla(v), x: x, t: t }; }
function carga(){
  if (Z === 1) return -1; if (G === 1) return 1; if (G === 2) return 2; if (G === 17 && Z < 86) return -1; if ([8, 16, 34, 52].indexOf(Z) >= 0) return -2; if (Z === 7 || Z === 15) return -3;
  if (B === "p" && [13, 31, 49, 50, 81, 82, 83].indexOf(Z) < 0 || Z > 100) return 0;
  var c = OX.filter(function(o){ return o > 0 && o < 4; }); return c.length ? az(c) : 0;
}
var F = {
  conf: function(){ var ex = conf(Z), m = [Z - 1, Z + 1, Z + 2, Z - 2, Z + 3].filter(function(n){ return n > 0; }).map(conf).filter(function(c){ return c !== CF; }); if (ex !== CF) m = [ex].concat(m.slice(0, 2)); return preg("¿Cuál es la configuración electrónica del átomo neutro?", CF, m, "Tiene " + Z + (Z > 1 ? " electrones" : " electrón") + ": " + CF + "." + (ex !== CF ? " No sigue exactamente el orden de Moeller, que daría " + ex + "." : ""), "atomo"); },
  ion: function(){ var q = carga(); if (!q) return null; var a = Math.abs(q), s = S + (a > 1 ? sup(a) : "") + (q > 0 ? "⁺" : "⁻"), r = Z - q; return preg("¿Cuántos electrones tiene el ion " + s + "?", String(r), [Z, Z + q, r + 1, r - 1, r + 2].filter(function(n){ return n >= 0 && n !== r; }).map(String), "Z = " + Z + " y la carga es " + (q > 0 ? "+" : "−") + a + ": ha " + (q > 0 ? "perdido " : "ganado ") + a + (a > 1 ? " electrones" : " electrón") + ". " + Z + (q > 0 ? " − " : " + ") + a + " = " + r + ".", "atomo"); },
  capa: function(){ var c = D["Electrones por capa"].split(", ").map(Number).filter(Boolean), r = c[c.length - 1]; return preg("¿Cuántos electrones tiene en su nivel más alto (n = " + c.length + ")?", String(r), [1, 2, 3, 4, 5, 6, 7, 8].filter(function(n){ return n !== r; }).map(String), "Por niveles se reparten así: " + c.join(", ") + ". En el último hay " + r + ".", "atomo"); },
  oxido: function(){
    var P7 = [S + "₂O", S + "O", S + "₂O₃", S + "O₂", S + "₂O₅", S + "O₃", S + "₂O₇"], f = [];
    document.querySelectorAll("main .f").forEach(function(x){ var t = x.closest("tr"); if (t && t.cells.length === 4 && P7.indexOf(x.textContent) >= 0 && /^Óxido de/.test(t.cells[2].textContent)) f.push(t.cells); });
    if (!f.length) return null; var c = az(f), r = c[0].textContent, n = c[2].textContent;
    return preg("¿Cuál es la fórmula del " + n.charAt(0).toLowerCase() + n.slice(1) + "?", r, P7.filter(function(p){ return p !== r; }), S + " actúa con " + c[1].textContent + " y el oxígeno con −2. Se intercambian como subíndices y se simplifican: " + r + ".", "formulacion");
  },
  sitio: function(){
    if (!G) return preg("¿En qué bloque de la tabla periódica está?", "Bloque " + B, ["Bloque s", "Bloque p", "Bloque d", "Bloque f"].filter(function(b){ return b !== "Bloque " + B; }), "Está en el bloque " + B + ", en el periodo " + P + ".", "periodica");
    function t(g, p){ return "Grupo " + g + ", periodo " + p; }
    var m = []; [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [-1, 1]].forEach(function(d){ var g = G + d[0], p = P + d[1]; if (g > 0 && g < 19 && p > 0 && p < 8) m.push(t(g, p)); });
    return preg("¿Dónde está en la tabla periódica?", t(G, P), m, "Está en el grupo " + G + " y el periodo " + P + ". El periodo coincide con el nivel más alto que tiene electrones.", "periodica");
  }
};
var L, R, pasada = 0, avisado = false;
function nuevas(){
  var b = { c: F.conf(), i: F.ion(), n: F.capa(), o: F.oxido(), s: F.sitio() };
  L = pasada++ ? mezcla([b.c, b.i, b.n, b.o, b.s].filter(Boolean)).slice(0, 3) : [b.c, b.i || b.n, b.o || b.s]; R = [];
}
function apunta(p, ok){
  try { var a = JSON.parse(localStorage.getItem("ttp_local") || "[]"); if (!Array.isArray(a)) a = []; a.push({ m: "quiz", t: p.t, n: "2", a: ok, d: "ficha de " + nom + ": " + p.q, c: Date.now() }); localStorage.setItem("ttp_local", JSON.stringify(a.slice(-300))); } catch(e){}
  if (!avisado){ avisado = true; try { window.goatcounter.count({ path: "evento/ficha-responder", title: "ficha-responder", event: true }); } catch(e){} }
}
var css = document.createElement("style");
css.textContent = "#ttpm button{font:inherit;font-weight:700;min-height:42px;padding:8px 14px;border-radius:10px;border:1px solid var(--border);background:var(--card2);color:var(--text);cursor:pointer}#ttpm button:hover:not(:disabled){border-color:var(--accent)}#ttpm button:focus-visible{outline:2px solid var(--accent);outline-offset:1px}#ttpm button:disabled{cursor:default;opacity:.75}#ttpm .b{border:2px solid #16a34a;opacity:1!important}#ttpm .m{border:2px solid #ef4444;opacity:1!important}#ttpm .op{display:flex;flex-wrap:wrap;gap:8px;margin:8px 0}#ttpm .card p{margin:0 0 6px}#ttpm .x{margin-top:8px!important}";
document.head.appendChild(css);
function pinta(){
  var n = R.filter(function(x){ return x != null; }).length, ok = R.filter(function(x, i){ return x != null && L[i].o[x] === L[i].r; }).length;
  el.innerHTML = tit + L.map(function(p, i){
    var h = R[i] != null; return '<div class="card"><p id="ttpm-q' + i + '"><b>' + (i + 1) + ". " + p.q + '</b></p><div class="op" role="group" aria-labelledby="ttpm-q' + i + '">' + p.o.map(function(o, j){ return '<button type="button" data-i="' + i + '" data-j="' + j + '"' + (h ? " disabled" : "") + (h && o === p.r ? ' class="b"' : h && j === R[i] ? ' class="m"' : "") + ">" + o + "</button>"; }).join("") + '</div><div aria-live="polite">' + (h ? '<p class="x"><b>' + (p.o[R[i]] === p.r ? "¡Correcto!" : "No es esa.") + "</b> " + p.x + "</p>" : "") + "</div></div>";
  }).join("") + (n === L.length ? '<p tabindex="-1" id="ttpm-f"><b>Has acertado ' + ok + " de " + L.length + '.</b></p><p><button type="button" data-otra="1">Otras preguntas</button></p><p>Practica más: <a href="/configuracion-electronica/">configuración electrónica</a> · <a href="/protones-neutrones-electrones/">protones, neutrones y electrones</a> · <a href="/fichas-de-formulacion/">fichas de formulación</a></p>' : "");
}
el.addEventListener("click", function(e){
  var b = e.target.closest("button"); if (!b) return;
  if (b.dataset.otra){ nuevas(); pinta(); el.querySelector("button").focus(); return; }
  var i = +b.dataset.i; if (R[i] != null) return; R[i] = +b.dataset.j; apunta(L[i], L[i].o[R[i]] === L[i].r); pinta();
  var s = el.querySelector("button[data-i]:not(:disabled)") || el.querySelector("#ttpm-f"); if (s) s.focus({ preventScroll: true });
});
nuevas(); pinta();
window.TTP_ficha = { F: F, conf: conf, D: D };
})();
