/* Tu Tabla Periódica · Fichas de formulación inorgánica para imprimir (/fichas-de-formulacion/): compuestos al azar por curso, con las soluciones aparte. */
(function(){
"use strict";
var SUB = "₀₁₂₃₄₅₆₇₈₉", SUP = "⁰¹²³⁴⁵⁶⁷⁸⁹", ROM = ["0", "I", "II", "III", "IV", "V", "VI", "VII"], PRE = ["", "", "di", "tri", "tetra", "penta", "hexa", "hepta"];
function sub(n){ return n > 1 ? String(n).replace(/\d/g, function(d){ return SUB[+d]; }) : ""; }
function sup(n){ return n > 1 ? SUP[n] : ""; }
function mcd(a, b){ return b ? mcd(b, a % b) : a; }
/* cationes: símbolo, nombre, estados de oxidación */
var CAT = [["Li", "litio", [1]], ["Na", "sodio", [1]], ["K", "potasio", [1]], ["Ag", "plata", [1]], ["Mg", "magnesio", [2]], ["Ca", "calcio", [2]], ["Ba", "bario", [2]], ["Zn", "cinc", [2]], ["Al", "aluminio", [3]], ["Cu", "cobre", [1, 2]], ["Fe", "hierro", [2, 3]], ["Co", "cobalto", [2, 3]], ["Ni", "níquel", [2, 3]], ["Pb", "plomo", [2, 4]], ["Sn", "estaño", [2, 4]]];
var NM = [["C", "carbono", [2, 4]], ["N", "nitrógeno", [1, 2, 3, 4, 5]], ["S", "azufre", [4, 6]], ["P", "fósforo", [3, 5]], ["Si", "silicio", [4]]];
var BIN = [["F", "fluoruro", 1], ["Cl", "cloruro", 1], ["Br", "bromuro", 1], ["I", "yoduro", 1], ["S", "sulfuro", 2], ["N", "nitruro", 3]];
/* oxoácidos: fórmula, nombre, anión, nombre del anión, carga */
var OXO = [["HClO", "hipocloroso", "ClO", "hipoclorito", 1], ["HClO₂", "cloroso", "ClO₂", "clorito", 1], ["HClO₃", "clórico", "ClO₃", "clorato", 1], ["HClO₄", "perclórico", "ClO₄", "perclorato", 1], ["HBrO₃", "brómico", "BrO₃", "bromato", 1], ["HIO₃", "yódico", "IO₃", "yodato", 1], ["HNO₂", "nitroso", "NO₂", "nitrito", 1], ["HNO₃", "nítrico", "NO₃", "nitrato", 1], ["H₂SO₃", "sulfuroso", "SO₃", "sulfito", 2], ["H₂SO₄", "sulfúrico", "SO₄", "sulfato", 2], ["H₂CO₃", "carbónico", "CO₃", "carbonato", 2], ["H₃PO₄", "fosfórico", "PO₄", "fosfato", 3]];
var OXB = [["HMnO₄", "permangánico", "MnO₄", "permanganato", 1], ["H₂CrO₄", "crómico", "CrO₄", "cromato", 2], ["H₂Cr₂O₇", "dicrómico", "Cr₂O₇", "dicromato", 2]];
var ACI = [["HCO₃", "hidrogenocarbonato", 1], ["HSO₄", "hidrogenosulfato", 1], ["HS", "hidrogenosulfuro", 1], ["H₂PO₄", "dihidrogenofosfato", 1], ["HPO₄", "hidrogenofosfato", 2]];
var HNM = [["HF", "fluoruro de hidrógeno", "ácido fluorhídrico"], ["HCl", "cloruro de hidrógeno", "ácido clorhídrico"], ["HBr", "bromuro de hidrógeno", "ácido bromhídrico"], ["HI", "yoduro de hidrógeno", "ácido yodhídrico"], ["H₂S", "sulfuro de hidrógeno", "ácido sulfhídrico"], ["NH₃", "amoniaco", "azano"], ["PH₃", "fosfano", ""], ["CH₄", "metano", ""], ["SiH₄", "silano", ""]];
var PER = [["Li₂O₂", "peróxido de litio"], ["Na₂O₂", "peróxido de sodio"], ["K₂O₂", "peróxido de potasio"], ["CaO₂", "peróxido de calcio"], ["BaO₂", "peróxido de bario"], ["H₂O₂", "peróxido de hidrógeno"]];
var COM = [["[Cu(NH₃)₄]SO₄", "sulfato de tetraamminacobre(II)"], ["[Ag(NH₃)₂]Cl", "cloruro de diamminaplata(I)"], ["K₄[Fe(CN)₆]", "hexacianidoferrato(II) de potasio"], ["K₃[Fe(CN)₆]", "hexacianidoferrato(III) de potasio"], ["[Co(NH₃)₆]Cl₃", "cloruro de hexaamminacobalto(III)"], ["[Cr(H₂O)₆]Cl₃", "cloruro de hexaacuacromo(III)"], ["[Fe(H₂O)₆]SO₄", "sulfato de hexaacuahierro(II)"], ["[Ni(NH₃)₆]Cl₂", "cloruro de hexaamminaníquel(II)"], ["K₂[PtCl₆]", "hexacloridoplatinato(IV) de potasio"], ["Na₃[AlF₆]", "hexafluoridoaluminato de sodio"], ["Na[Al(OH)₄]", "tetrahidroxidoaluminato de sodio"], ["[Ni(CO)₄]", "tetracarbonilníquel(0)"]];
/* fórmula de un catión y un anión, con los subíndices simplificados */
function une(c, a, an, poli){ var d = mcd(c[1], a), x = a / d, y = c[1] / d; return { f: (x > 1 && c[2] ? "(" + c[0] + ")" : c[0]) + sub(x) + (y > 1 && poli ? "(" + an + ")" : an) + sub(y), x: x, y: y }; }
function romano(k, o){ return k[1] + (k[2].length > 1 ? "(" + ROM[o] + ")" : ""); }
/* nombres: el de Stock y el de prefijos si es distinto */
function binario(k, o, sim, nom, a){ var u = une([k[0], o], a, sim), ox = sim === "O"; return [u.f, nom + " de " + romano(k, o), (u.y > 1 ? PRE[u.y] : ox ? "mon" : "") + nom + " de " + PRE[u.x] + k[1]]; }
function todos(l, g){ var r = []; l.forEach(function(k){ k[2].forEach(function(o){ g(r, k, o); }); }); return r; }
function sales(an){ return todos(CAT.concat([["NH₄", "amonio", [1], 1]]), function(r, k, o){ if (o < 4) an.forEach(function(a){ if (k[0] === "Ag" && a[2] === "ClO") return; r.push([une([k[0], o, k[3]], a[4], a[2], true).f, a[3] + " de " + romano(k, o), ""]); }); }); }
var T = {
  oxi: todos(CAT.concat(NM), function(r, k, o){ r.push(binario(k, o, "O", "óxido", 2)); }),
  hid: todos(CAT, function(r, k, o){ if (k[0] !== "Ag") r.push(binario(k, o, "H", "hidruro", 1)); }).concat(HNM),
  sal: todos(CAT, function(r, k, o){ BIN.forEach(function(b){ if (b[0] === "I" && (k[0] === "Cu" && o === 2 || o > 2 && k[0] !== "Al") || b[0] === "N" && !/^(Li|Mg|Ca|Al|Zn)$/.test(k[0]) || o > 2 && b[0] === "S" && k[0] === "Ni") return; r.push(binario(k, o, b[0], b[1], b[2])); }); }),
  hdx: todos(CAT, function(r, k, o){ if (k[0] !== "Ag") r.push([k[0] + (o > 1 ? "(OH)" + sub(o) : "OH"), "hidróxido de " + romano(k, o), PRE[o] + "hidróxido de " + k[1]]); }),
  aci: OXO.map(function(a){ return [a[0], "ácido " + a[1], ""]; }), acb: OXB.map(function(a){ return [a[0], "ácido " + a[1], ""]; }),
  ion: todos(CAT, function(r, k, o){ r.push([k[0] + sup(o) + "⁺", "ion " + romano(k, o), k[2].length > 1 ? "ion " + k[1] + "(" + o + "+)" : ""]); }).concat([["NH₄⁺", "ion amonio", ""], ["OH⁻", "ion hidróxido", ""]], BIN.map(function(b){ return [b[0] + sup(b[2]) + "⁻", "ion " + b[1], ""]; }), OXO.map(function(a){ return [a[2] + sup(a[4]) + "⁻", "ion " + a[3], ""]; })),
  oxs: sales(OXO), oxb: sales(OXB).filter(function(x){ return /^(K|Na|Ag|\(NH|NH|Ba)/.test(x[0]); }),
  sac: todos([["Li", "litio", [1]], ["Na", "sodio", [1]], ["K", "potasio", [1]], ["NH₄", "amonio", [1], 1], ["Mg", "magnesio", [2]], ["Ca", "calcio", [2]]], function(r, k, o){ ACI.forEach(function(a){ r.push([une([k[0], o, k[3]], a[2], a[0], true).f, a[1] + " de " + k[1], ""]); }); }),
  per: PER.map(function(p){ return [p[0], p[1], ""]; }), com: COM.map(function(p){ return [p[0], p[1], ""]; })
};
[].concat.apply([], Object.keys(T).map(function(k){ return T[k]; })).forEach(function(x){ if (x[2] === x[1]) x[2] = ""; });
/* cursos: el orden de los tipos marca cuántos salen de cada uno */
var NIV = [
  { id: "2-eso", t: "2.º ESO", d: "Compuestos binarios: óxidos, hidruros y sales binarias.", k: ["oxi", "sal", "oxi", "hid", "sal"] },
  { id: "3-eso", t: "3.º ESO", d: "Binarios, hidróxidos y oxoácidos.", k: ["oxi", "hdx", "aci", "sal", "hdx", "aci", "hid"] },
  { id: "4-eso", t: "4.º ESO", d: "Todo lo anterior, iones y oxisales.", k: ["oxs", "ion", "oxs", "aci", "oxi", "hdx", "oxs", "sal"] },
  { id: "bachillerato", t: "Bachillerato", d: "Oxisales, sales ácidas, peróxidos y repaso de todo.", k: ["oxs", "sac", "aci", "per", "oxs", "oxi", "oxb", "ion", "acb", "hdx"] },
  { id: "universidad", t: "Universidad", d: "Repaso avanzado y compuestos de coordinación.", k: ["com", "oxs", "sac", "com", "oxb", "per", "ion"] }
];
var MODO = ["Mezclada", "Formular", "Nombrar"], NUM = [10, 20, 30];
function az(a){ return a[Math.floor(Math.random() * a.length)]; }
function crear(niv, modo, n){
  var k = NIV[niv].k, r = [], vis = {}, i = 0, g = 0, x;
  while (r.length < n && g++ < 3000){ x = az(T[k[i % k.length]]); if (vis[x[0]]){ if (g % 25 === 0) i++; continue; } vis[x[0]] = 1; i++; r.push({ c: x, f: modo === 1 || modo === 0 && r.length % 2 === 0 }); }
  return r;
}
function may(s){ return s.charAt(0).toUpperCase() + s.slice(1); }
function sol(e){ return e.f ? e.c[0] : may(e.c[1]) + (e.c[2] ? " / " + e.c[2] : ""); }
function preg(e){ return e.f ? may(e.c[1]) : e.c[0]; }
var el = document.getElementById("ttpg");
if (el){
  var css = document.createElement("style");
  css.textContent = "#ttpg .g{display:flex;flex-wrap:wrap;gap:8px;margin:10px 0;align-items:center}#ttpg button{font:inherit;font-weight:700;font-size:.9rem;min-height:42px;padding:8px 15px;border-radius:10px;border:1px solid var(--border);background:var(--card2);color:var(--text);cursor:pointer}#ttpg button:hover{border-color:var(--accent)}#ttpg button:focus-visible{outline:2px solid var(--accent);outline-offset:1px}#ttpg .g button[aria-pressed=true]{background:linear-gradient(90deg,#22d3ee,#a78bfa);color:#06122b;border-color:transparent}#ttpg .p{background:linear-gradient(135deg,#15803d,#047857);color:#fff;border-color:transparent}#ttpg ol{columns:2;column-gap:28px;padding-left:1.7em}#ttpg li{break-inside:avoid;margin:0 0 10px;overflow-wrap:anywhere}#ttpg li span{color:#15803d;font-weight:700}@media (prefers-color-scheme:dark){#ttpg li span{color:#4ade80}}@media (max-width:640px){#ttpg ol{columns:1}}" +
    ".ttpg-print{display:none}@media print{body.ttpg-imp{background:#fff!important}body.ttpg-imp>*:not(.ttpg-print){display:none!important}body.ttpg-imp:before,body.ttpg-imp:after{display:none!important}body.ttpg-imp .ttpg-print{display:block;color:#000;font:11pt Arial,sans-serif}.ttpg-print h1{font-size:15pt;margin:0 0 4pt;color:#000;background:none;-webkit-text-fill-color:#000}.ttpg-print p{margin:0 0 8pt;color:#000}.ttpg-print ol{columns:2;column-gap:22pt;padding-left:20pt;margin:0}.ttpg-print li{break-inside:avoid;color:#000;margin:0 0 9pt}.ttpg-print .h li{border-bottom:1px solid #777;padding-bottom:20pt}.ttpg-print section+section{break-before:page}}";
  document.head.appendChild(css);
  var E = { niv: 0, modo: 0, num: 1, sol: false, l: null };
  var evento = function(n){ try { window.goatcounter.count({ path: "evento/" + n, title: n, event: true }); } catch(e){} };
  var grupo = function(l, i, k, et){ return '<div class="g" role="group" aria-label="' + et + '">' + l.map(function(t, n){ return '<button type="button" data-' + k + '="' + n + '" aria-pressed="' + (n === i) + '">' + t + "</button>"; }).join("") + "</div>"; };
  var pinta = function(){
    el.innerHTML = grupo(NIV.map(function(n){ return n.t; }), E.niv, "niv", "Curso") + "<p>" + NIV[E.niv].d + "</p>" + grupo(MODO, E.modo, "modo", "Tipo de ficha") + grupo(NUM.map(function(n){ return n + " compuestos"; }), E.num, "num", "Número de compuestos") +
      '<div class="g"><button type="button" class="p" data-a="imp">🖨️ Imprimir o guardar en PDF</button><button type="button" data-a="otra">Otra ficha</button><button type="button" data-a="sol" aria-pressed="' + E.sol + '">' + (E.sol ? "Ocultar soluciones" : "Ver soluciones") + '</button></div><div class="card"><ol>' + E.l.map(function(e){ return "<li>" + preg(e) + (E.sol ? "<br><span>" + sol(e) + "</span>" : "") + "</li>"; }).join("") + "</ol></div>";
  };
  var nueva = function(){ E.l = crear(E.niv, E.modo, NUM[E.num]); E.sol = false; pinta(); };
  var imprimir = function(){
    var v = document.querySelector(".ttpg-print"); if (v) v.remove(); var d = document.createElement("div"), t = " · " + NIV[E.niv].t + "</h1>"; d.className = "ttpg-print";
    d.innerHTML = "<section><h1>Formulación inorgánica" + t + "<p>Nombre: ______________________________ &nbsp; Curso: __________ &nbsp; Fecha: __________</p><p>" + ["Escribe la fórmula o el nombre, según corresponda.", "Escribe la fórmula de estos compuestos.", "Escribe el nombre de estos compuestos."][E.modo] + '</p><ol class="h">' + E.l.map(function(e){ return "<li>" + preg(e) + "</li>"; }).join("") + "</ol></section><section><h1>Soluciones" + t + "<ol>" + E.l.map(function(e){ return "<li>" + preg(e) + ": <b>" + sol(e) + "</b></li>"; }).join("") + "</ol><p style=\"margin-top:12pt\">tutablaperiodica.com/fichas-de-formulacion</p></section>";
    document.body.appendChild(d); document.body.classList.add("ttpg-imp"); evento("fichas-imprimir");
    var fin = function(){ document.body.classList.remove("ttpg-imp"); window.removeEventListener("afterprint", fin); }; window.addEventListener("afterprint", fin); window.print();
  };
  el.addEventListener("click", function(e){
    var b = e.target.closest("button"); if (!b) return; var D = b.dataset, s;
    ["niv", "modo", "num"].forEach(function(k){ if (D[k] != null){ E[k] = +D[k]; s = "[data-" + k + '="' + D[k] + '"]'; nueva(); } });
    if (D.a === "otra"){ s = '[data-a="otra"]'; nueva(); } if (D.a === "sol"){ E.sol = !E.sol; s = '[data-a="sol"]'; pinta(); } if (D.a === "imp") imprimir();
    if (s) el.querySelector(s).focus();
  });
  NIV.forEach(function(n, i){ if (location.hash === "#" + n.id) E.niv = i; }); nueva();
}
window.TTP_fichas = { T: T, NIV: NIV, crear: crear, sol: sol, preg: preg };
})();
