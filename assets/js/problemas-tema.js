/* Tu Tabla Periódica · Motor común de las páginas de problemas por temas (/estequiometria/, /leyes-de-los-gases/…): enunciado, corrección, pista, solución y ficha para imprimir. */
(function(){
"use strict";
var SUP = "⁰¹²³⁴⁵⁶⁷⁸⁹";
function sup(n){ return String(n).replace("-", "⁻").replace(/\d/g, function(d){ return SUP[+d]; }); }
function cerca(a, b, t){ return Math.abs(a - b) <= t * Math.abs(b); }
function az(a){ return a[Math.floor(Math.random() * a.length)]; }
function esc(s){ return String(s).replace(/[&<>"']/g, function(c){ return "&#" + c.charCodeAt(0) + ";"; }); }
/* número con coma decimal; cif: cifras significativas */
function num(x, cif){
  var v = +x.toPrecision(cif || 7), a = Math.abs(v), e, p;
  if (a === 0 || a >= 1e-3 && a < 1e6){ p = String(v).split("."); if (p[0].length > 4) p[0] = p[0].replace(/\B(?=(\d{3})+$)/g, "\u00a0"); return p.join(","); }
  e = Math.floor(Math.log10(a) + 1e-12); return String(+(v / Math.pow(10, e)).toPrecision(cif || 7)).replace(".", ",") + "·10" + sup(e);
}
/* exacto si cabe en 4 cifras; si no, con 3 cifras (o cif) y ≈ */
function resul(x, cif){ var ex = cerca(+x.toPrecision(4), x, 1e-9); return (ex ? "= " : "≈ ") + "<b>" + num(x, ex ? 4 : cif || 3) + "</b>"; }
/* lee 1,5 · 1.5 · 1,5·10^-3 · 1.5e-3 · 1.500 (dos lecturas posibles) */
function leer(t){
  var x = String(t).replace(/⁻/g, "-").replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹]/g, function(c){ return SUP.indexOf(c); }).replace(/[−–]/g, "-").replace(/[\s\u00a0≈=%]/g, "");
  if (!x) return null;
  x = x.replace(/^10(?:\^\(?([+-]?\d+)|([+-]\d+))\)?$/, function(_, a, b){ return "1·10^" + (a || b); }); /* 10^-3 */
  var c = x.match(/^([+-]?[\d.,]+)(?:[·*x×]10\^?\(?([+-]?\d+)\)?|e([+-]?\d+))$/i), b = c ? c[1] : x, e = c ? +(c[2] || c[3]) : 0, r = [];
  if (/^[+-]?\d{1,3}(\.\d{3})+(,\d+)?$/.test(b)){ r.push(+b.replace(/\./g, "").replace(",", ".")); if (/^[+-]?\d+\.\d+$/.test(b)) r.push(+b); }
  else if (/^[+-]?(\d+([.,]\d*)?|[.,]\d+)$/.test(b)) r.push(+b.replace(",", ".")); else return { mal: 1 };
  return { v: r.map(function(v){ return v * Math.pow(10, e); }) };
}
function frac(a, b){ return '<span class="ttpq-fr"><span>' + a + "</span><span>" + b + "</span></span>"; }
/* cadena de factores: ini = [valor, unidad]; fs = [[valor, unidad], [valor, unidad]]…; sin resultado si no se da R */
function cadena(ini, fs, R, u, cif){
  function c(p, t){ p = p[0] === 1 ? [1, p[1].replace("moléculas", "molécula")] : p; return num(p[0]) + " " + (t ? "<s>" + p[1] + "</s>" : p[1]); }
  return '<div class="ttpq-cad"><span>' + c(ini, true) + "</span>" + fs.map(function(f, i){ return "<span>×</span>" + frac(c(f[0], i < fs.length - 1), c(f[1], true)); }).join("") + "<span>" + resul(R, cif) + " " + u + "</span></div>";
}
function evento(n){ try { window.goatcounter.count({ path: "evento/" + n, title: n, event: true }); } catch(e){} }
/* C: { id, tit, tema, el, niv: [{ t, n, d, k }], tipos: { k: nombre }, crear(niv, tipo), nod: aviso si no se reconoce el fallo, dos: true si los enunciados ocupan dos hojas } */
function iniciar(C){
  var el = document.getElementById(C.el); if (!el) return;
  var E = { niv: 0, tipo: "", ok: 0, tot: 0 }, H = location.hash.slice(1);
  C.niv.forEach(function(n, i){ if (n.h === H) E.niv = i; });
  function bien(f, r){ return r.v.some(function(v){ return f.tol ? Math.abs(v - f.R) <= f.tol : cerca(v, f.R, 0.02); }); }
  function diag(f, r){
    var i, m; for (i = 0; i < f.err.length; i++) if (!cerca(f.err[i][0], f.R, 0.03) && r.v.some(function(v){ return cerca(v, f.err[i][0], 0.012); })) return f.err[i][1];
    if (r.v.some(function(v){ return f.tol ? Math.abs(v - f.R) <= 3 * f.tol : cerca(v, f.R, 0.06); })) return "Estás muy cerca: es cuestión de redondeo. No redondees los pasos intermedios.";
    if (!f.tol) for (i = 0; i < r.v.length; i++){ m = Math.log10(r.v[i] / f.R); if (r.v[i] > 0 && Math.abs(m) > 0.5 && Math.abs(m - Math.round(m)) < 0.006) return "Las cifras están bien, pero la coma no está en su sitio. Revisa las unidades y los ceros."; }
    return C.nod || "Repasa los pasos con la pista y comprueba que en cada factor se tacha la unidad que quieres quitar.";
  }
  function crear(){ var k = C.niv[E.niv].k; return C.crear(E.niv, E.tipo || az(k)); }
  function nueva(){ var a = E.f, g = 0; do { E.f = crear(); } while (a && a.q === E.f.q && g++ < 20); E.v = ""; E.o = null; E.fin = E.pista = E.cont = false; E.int = 0; E.nota = E.msg = ""; E.en = E.eo = null; }
  function apunta(ok){
    try { var a = JSON.parse(localStorage.getItem("ttp_local") || "[]"); if (!Array.isArray(a)) a = []; a.push({ m: "problemas", t: E.f.tema || C.tema, n: C.niv[E.niv].n, a: ok, d: (C.nom || C.tit.toLowerCase()) + ": " + E.f.det, c: Date.now() }); localStorage.setItem("ttp_local", JSON.stringify(a.slice(-300))); } catch(e){}
  }
  function datos(f){ return (f.eq ? '<p class="ttpq-eq">' + f.eq + "</p>" : "") + (f.datos.length ? '<p class="ttpq-d">Datos: ' + f.datos.join(" · ") + "</p>" : ""); }
  function grupo(l, k, et){ return '<div class="ttpq-g" role="group" aria-label="' + et + '">' + l.map(function(x){ return '<button type="button" data-' + k + '="' + x[0] + '" aria-pressed="' + (String(E[k]) === String(x[0])) + '">' + x[1] + "</button>"; }).join("") + "</div>"; }
  function cl(b){ return b === true ? ' class="b"' : b === false ? ' class="m"' : ""; }
  function pinta(){
    var f = E.f, N = C.niv[E.niv];
    el.innerHTML = grupo(C.niv.map(function(n, i){ return [i, n.t]; }), "niv", "Curso") + '<p class="ttpq-d">' + N.d + "</p>" + grupo([["", "Mezclados"]].concat(N.k.map(function(k){ return [k, C.tipos[k]]; })), "tipo", "Tipo de problema") +
      '<div class="ttpq-q"><p class="ttpq-e">' + f.q + "</p>" + datos(f) +
      (f.op ? '<div class="ttpq-l" id="ttpq-ol">' + f.opq + '</div><div class="ttpq-g" role="group" aria-labelledby="ttpq-ol">' + f.op.map(function(o, i){ return '<button type="button" data-o="' + i + '" aria-pressed="' + (E.o === i) + '"' + (E.o === i ? cl(E.eo) : "") + (E.fin || E.eo ? " disabled" : "") + ">" + o + "</button>"; }).join("") + "</div>" : "") +
      (f.R == null ? "" : '<label for="ttpq-n">Resultado</label><div class="ttpq-r"><input id="ttpq-n" type="text" inputmode="decimal" autocomplete="off" spellcheck="false"' + cl(E.en) + (E.fin || E.en ? " disabled" : "") + ' value="' + esc(E.v) + '"><span>' + f.u + "</span></div>") + "</div>" +
      '<div class="ttpq-g">' + (E.fin ? '<button type="button" class="n" data-a="new">Siguiente</button>' : '<button type="button" class="k" data-a="ok">Comprobar</button>' + (E.pista ? "" : '<button type="button" data-a="pis">Pista</button>') + '<button type="button" data-a="ver">Ver solución</button><button type="button" data-a="new">Otro</button>') + '<button type="button" data-a="imp">Ficha para imprimir</button><span class="ttpq-sc">A la primera: <b>' + E.ok + "</b> de " + E.tot + "</span></div>" +
      '<div aria-live="polite">' + (E.nota ? "<p><b>" + E.nota + "</b></p>" : "") + (E.msg ? '<div class="ttpq-n">' + E.msg + "</div>" : "") + (E.fin ? '<div class="ttpq-n s">' + f.sol + "</div>" : E.pista ? '<div class="ttpq-n p">' + f.pista + "</div>" : "") + "</div>";
  }
  function recoge(){ var i = el.querySelector("#ttpq-n"); if (i) E.v = i.value; }
  function comprobar(){
    var f = E.f, r, ok; recoge(); r = f.R == null ? {} : leer(E.v); E.msg = ""; /* sin R: solo hay que elegir una opción */
    if (!r || r.mal || f.op && E.o == null){ E.nota = !r ? "Escribe el resultado para comprobarlo." : r.mal ? "No entiendo ese número. Ejemplos: 12,5 · 0,034 · 3,2·10^-3" : f.R == null ? "Elige una respuesta." : "Contesta también a la primera pregunta."; pinta(); return; }
    E.int++; E.en = f.R == null || bien(f, r); E.eo = !f.op || E.o === f.opr; ok = E.en && E.eo;
    if (!E.cont){ E.cont = true; E.tot++; if (ok) E.ok++; apunta(ok); evento(C.id + "-comprobar"); }
    if (ok || E.int > 2){ E.fin = true; E.nota = !ok ? "Este era difícil. Así se hace:" : E.int === 1 ? "¡Correcto!" : "¡Ahora sí! Bien corregido."; }
    else { E.nota = "Casi. Corrígelo y vuelve a comprobar:"; E.msg = (E.eo ? "" : f.opm + " ") + (E.en ? "" : diag(f, r)); }
    pinta();
  }
  function imprimir(){
    var v = document.querySelector(".ttpq-print"), l = [], g = 0, d = document.createElement("div"), f; if (v) v.remove();
    while (l.length < 8 && g++ < 300){ f = crear(); if (l.every(function(x){ return (x.eq || x.q) !== (f.eq || f.q) || g > 150 && x.q !== f.q; })) l.push(f); }
    d.className = "ttpq-print"; d.innerHTML = "<section><h1>" + C.tit + " · " + C.niv[E.niv].t + '</h1><p>Nombre: ______________________________ &nbsp; Curso: __________ &nbsp; Fecha: __________</p><ol class="h' + (C.dos ? " dos" : "") + '">' + l.map(function(f){ return "<li>" + f.q + (f.op ? " " + f.opq : "") + datos(f) + "</li>"; }).join("") + "</ol><p>tutablaperiodica.com/" + C.id + "</p></section><section><h1>Soluciones</h1><ol>" + l.map(function(f){ return "<li>" + f.sol + "</li>"; }).join("") + "</ol></section>";
    document.body.appendChild(d); document.body.classList.add("ttpq-imp"); evento(C.id + "-imprimir");
    function fin(){ document.body.classList.remove("ttpq-imp"); window.removeEventListener("afterprint", fin); } window.addEventListener("afterprint", fin); window.print();
  }
  el.addEventListener("click", function(e){
    var b = e.target.closest("button"), D, s = "#ttpq-n"; if (!b) return; D = b.dataset;
    if (D.niv != null){ E.niv = +D.niv; if (C.niv[E.niv].k.indexOf(E.tipo) < 0) E.tipo = ""; nueva(); s = '[data-niv="' + D.niv + '"]'; }
    else if (D.tipo != null){ E.tipo = D.tipo; nueva(); s = '[data-tipo="' + D.tipo + '"]'; }
    else if (D.o != null){ recoge(); E.o = +D.o; E.eo = null; s = '[data-o="' + D.o + '"]'; }
    else if (D.a === "ok"){ comprobar(); s = E.fin ? '[data-a="new"]' : E.en ? "[data-o]" : s; }
    else if (D.a === "pis"){ recoge(); E.pista = true; if (E.en) s = '[data-a="ok"]'; }
    else if (D.a === "ver"){ E.fin = true; E.msg = ""; E.nota = "Solución:"; E.en = E.eo = null; E.v = E.f.R == null ? "" : num(E.f.R, 3); E.o = E.f.op ? E.f.opr : null; s = '[data-a="new"]'; }
    else if (D.a === "new"){ nueva(); if (!(window.matchMedia && matchMedia("(pointer:fine)").matches)) s = '[data-a="ok"]'; }
    else if (D.a === "imp"){ recoge(); imprimir(); return; }
    if (D.a !== "ok") pinta(); b = el.querySelector(s); if (b) b.focus({ preventScroll: true });
  });
  el.addEventListener("keydown", function(e){ if (e.key !== "Enter" || e.target.id !== "ttpq-n") return; e.preventDefault(); comprobar(); var b = el.querySelector(E.fin ? '[data-a="new"]' : E.en ? "[data-o]" : "#ttpq-n"); if (b) b.focus({ preventScroll: true }); });
  var css = document.createElement("style"), I = "#" + C.el + " ";
  css.textContent = ".ttpq-g{display:flex;flex-wrap:wrap;gap:8px;margin:10px 0;align-items:center}" + I + "button{font:inherit;font-weight:700;font-size:.9rem;min-height:42px;padding:8px 15px;border-radius:3px;border:1px solid var(--border);background:var(--card2);color:var(--text);cursor:pointer}" + I + "button:hover:not(:disabled){border-color:var(--accent)}" + I + "button:focus-visible," + I + "input:focus-visible{outline:2px solid var(--accent);outline-offset:1px}" + I + "button[aria-pressed=true]{background:var(--sel);color:var(--selt);border-color:transparent}" +
    I + ".k{background:var(--pri);color:#fff}" + I + ".n{background:var(--pri);color:#fff}" + I + ".b{border:3px solid #16a34a}" + I + ".m{border:3px solid #ef4444}.ttpq-d{color:var(--muted);font-size:.92rem;margin:6px 0}.ttpq-sc{margin-left:auto;color:var(--muted);font-size:.9rem}.ttpq-q{border:1px solid var(--border);border-radius:3px;background:var(--card);padding:14px 16px}.ttpq-e{font-size:1.12rem;margin:0 0 8px}.ttpq-eq{font-weight:700;margin:6px 0;overflow-wrap:anywhere}" + I + "label,.ttpq-l{display:block;font-weight:700;font-size:.9rem;margin:12px 0 4px}.ttpq-r{display:flex;align-items:center;gap:10px;font-weight:700}" + I + "input{height:44px;font:inherit;font-size:17px;border-radius:3px;border:1px solid var(--muted);background:var(--bg);color:var(--text);padding:4px 10px;width:180px;max-width:100%}" +
    ".ttpq-n{border-left:3px solid #ef4444;background:var(--card2);padding:8px 12px;border-radius:0;margin:6px 0}.ttpq-n.s{border-color:#16a34a}.ttpq-n.p{border-color:var(--accent)}.ttpq-n p{margin:0 0 6px}.ttpq-n.s b{background:var(--mk);border-radius:3px;padding:1px 5px}@media (max-width:640px){.ttpq-sc{flex:1 1 100%;margin:0}}" +
    ".ttpq-print{display:none}@media print{.ttpq-print .f{background:none;padding:0}body.ttpq-imp{background:#fff!important}body.ttpq-imp>*:not(.ttpq-print){display:none!important}body.ttpq-imp .ttpq-print{display:block;color:#000;font:10.5pt Arial,sans-serif}.ttpq-print h1{font-size:15pt;margin:0 0 4pt}.ttpq-print p{margin:0 0 4pt;color:#000}.ttpq-print li{break-inside:avoid;margin:0 0 8pt}.ttpq-print .h li{padding-bottom:44pt}.ttpq-print .dos li{padding-bottom:112pt}.ttpq-print .dos li:nth-child(5){break-before:page}.ttpq-print .ttpq-cad{font-size:9.5pt;gap:4pt;margin:2pt 0}.ttpq-print .ttpq-cad s{text-decoration-color:#000}.ttpq-print section+section{break-before:page}}";
  document.head.appendChild(css); nueva(); pinta();
}
window.TTP_tema = { num: num, resul: resul, leer: leer, cerca: cerca, az: az, cadena: cadena, iniciar: iniciar };
})();
