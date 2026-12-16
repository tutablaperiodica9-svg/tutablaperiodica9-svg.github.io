/* Tu Tabla Periódica · Tabla de protones, neutrones y electrones (Z, A, carga) con huecos, corrección explicada y ficha para imprimir.
   Funciona en la portada (Extra de estudio) y en /protones-neutrones-electrones/ (elemento #ttpp). */
(function(){
"use strict";
/* símbolo: [Z, nombre, números másicos de isótopos reales, cargas de sus iones habituales] */
var EL = {
  H:[1,"Hidrógeno",[1,2,3],[1]], He:[2,"Helio",[4,3],[]], Li:[3,"Litio",[7,6],[1]], Be:[4,"Berilio",[9],[2]], B:[5,"Boro",[11,10],[]],
  C:[6,"Carbono",[12,13,14],[]], N:[7,"Nitrógeno",[14,15],[-3]], O:[8,"Oxígeno",[16,17,18],[-2]], F:[9,"Flúor",[19],[-1]], Ne:[10,"Neón",[20,22],[]],
  Na:[11,"Sodio",[23],[1]], Mg:[12,"Magnesio",[24,25,26],[2]], Al:[13,"Aluminio",[27],[3]], Si:[14,"Silicio",[28,29,30],[]], P:[15,"Fósforo",[31],[-3]],
  S:[16,"Azufre",[32,34],[-2]], Cl:[17,"Cloro",[35,37],[-1]], Ar:[18,"Argón",[40,36],[]], K:[19,"Potasio",[39,41],[1]], Ca:[20,"Calcio",[40,44],[2]],
  Cr:[24,"Cromo",[52],[3]], Mn:[25,"Manganeso",[55],[2]], Fe:[26,"Hierro",[56,54,57],[2,3]], Co:[27,"Cobalto",[59],[2]], Ni:[28,"Níquel",[58,60],[2]],
  Cu:[29,"Cobre",[63,65],[1,2]], Zn:[30,"Cinc",[64,66],[2]], Br:[35,"Bromo",[79,81],[-1]], Kr:[36,"Kriptón",[84],[]], Rb:[37,"Rubidio",[85],[1]],
  Sr:[38,"Estroncio",[88],[2]], Ag:[47,"Plata",[107,109],[1]], Cd:[48,"Cadmio",[114,112],[2]], Sn:[50,"Estaño",[120,118],[2,4]], I:[53,"Yodo",[127],[-1]],
  Cs:[55,"Cesio",[133],[1]], Ba:[56,"Bario",[138],[2]], Au:[79,"Oro",[197],[3]], Hg:[80,"Mercurio",[202,200],[2]], Pb:[82,"Plomo",[208,206,207],[2]], U:[92,"Uranio",[238,235],[]]
};
var SYM = Object.keys(EL);
var NIV = [
  { t: "1. Átomos neutros", d: "Son átomos neutros: tienen los mismos electrones que protones." },
  { t: "2. Iones e isótopos", d: "Ahora hay iones: fíjate en la carga. Si es positiva, ha perdido electrones; si es negativa, los ha ganado." },
  { t: "3. ¿Qué elemento es?", d: "Deduce también el átomo o el ion. Busca Z en la tabla periódica y escribe el símbolo con su carga, por ejemplo Na, Fe3+ o Cl-." }
];
var COL = { s: ["Átomo o ion", "Átomo o ion"], Z: ["Z", "Número atómico, Z"], A: ["A", "Número másico, A"], p: ["Protones", "Protones"], n: ["Neutrones", "Neutrones"], e: ["Electrones", "Electrones"], q: ["Carga", "Carga"] };
var CORTO = { s: "Átomo o ion", Z: "Z", A: "A", p: "p⁺", n: "n⁰", e: "e⁻", q: "Carga" };
/* datos que se dan en cada fila (con ellos siempre se puede calcular el resto) */
var DAR = [
  [["s","Z","A"], ["s","Z","n"], ["s","A","p"], ["s","p","n"], ["s","n","e"], ["s","A","e"], ["s","A","n"]],
  [["s","Z","A"], ["s","A"], ["s","Z","n"], ["s","n"], ["s","p","n"], ["s","A","e"], ["s","A","n"], ["s","n","e"]],
  [["p","n","e"], ["Z","A","q"], ["Z","n","e"], ["A","n","q"], ["A","n","e"], ["n","e","q"], ["A","e","q"], ["A","p","e"]]
];
var SUP = "⁰¹²³⁴⁵⁶⁷⁸⁹";
function az(a){ return a[Math.floor(Math.random() * a.length)]; }
function mezcla(a){ a = a.slice(); for (var i = a.length - 1; i > 0; i--){ var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
function signo(q){ return q === 0 ? "0" : (q > 0 ? "+" : "−") + Math.abs(q); }
function supra(q){ return q === 0 ? "" : (Math.abs(q) > 1 ? SUP[Math.abs(q)] : "") + (q > 0 ? "⁺" : "⁻"); }
function cols(niv){ return niv === 0 ? ["s","Z","A","p","n","e"] : ["s","Z","A","p","n","e","q"]; }
function fila(sy, A, q, dar, niv){
  var Z = EL[sy][0], v = { s: sy + supra(q), Z: Z, A: A, p: Z, n: A - Z, e: Z - q, q: q }, f = { sy: sy, v: v, dar: dar, c: {}, track: false };
  cols(niv).forEach(function(k){ f.c[k] = { dado: dar.indexOf(k) >= 0, est: "", txt: "" }; });
  return f;
}
function crear(niv, n){
  var out = [], usados = {}, dar = mezcla(DAR[niv]), faciles = SYM.filter(function(s){ return EL[s][0] <= 20 || /^(Fe|Cu|Zn|Ag|Br)$/.test(s); });
  function add(sy, A, q){ var id = sy + A + "/" + q; if (usados[id]) return false; usados[id] = 1; out.push(fila(sy, A, q, dar[out.length % dar.length], niv)); return true; }
  if (niv === 1){
    /* un par de isótopos del mismo elemento y el resto, iones */
    var s = az(SYM.filter(function(x){ return EL[x][2].length > 1; })), iso = mezcla(EL[s][2]); add(s, iso[0], 0); add(s, iso[1], 0);
  }
  var g = 0;
  while (out.length < n && g++ < 500){
    var ion = niv === 1 || (niv === 2 && Math.random() < 0.65);
    var sy = az(niv === 0 ? faciles : SYM.filter(function(x){ return !ion || EL[x][3].length; }));
    if (niv === 2 && sy === "H") continue;
    if (out.some(function(f){ return f.sy === sy; }) && g < 300) continue;
    var A = niv === 0 || Math.random() < 0.6 ? EL[sy][2][0] : az(EL[sy][2]);
    add(sy, A, ion ? az(EL[sy][3]) : 0);
  }
  out = mezcla(out);
  return out;
}

/* ---------- corrección ---------- */
function leerEspecie(t){
  var x = String(t).trim().replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹]/g, function(c){ return SUP.indexOf(c); }).replace(/⁺/g, "+").replace(/[⁻−–—]/g, "-").replace(/[\s^(){}]/g, "");
  var m = x.match(/^([A-Za-z]{1,2})(?:(\d?)([+-])|([+-])(\d))?$/); if (!m) return null;
  var sg = m[3] || m[4], nu = +(m[2] || m[5] || 1);
  return { sy: m[1], q: sg ? (sg === "+" ? nu : -nu) : 0 };
}
function leerNum(t){ var x = String(t).trim().replace(/[−–—]/g, "-"); return /^[+-]?\d{1,3}$/.test(x) ? +x : null; }
function bien(f, k, t){
  if (k === "s"){ var r = leerEspecie(t); return !!r && r.sy === f.sy && r.q === f.v.q; }
  return leerNum(t) === f.v[k];
}
function explica(f, k, t){
  var v = f.v, d = f.dar, hay = function(x){ return d.indexOf(x) >= 0; }, x = leerNum(t), nom = EL[f.sy][1].toLowerCase(), q = v.q;
  var ion = q > 0 ? "ha <b>perdido</b> " + q + (q === 1 ? " electrón" : " electrones") : "ha <b>ganado</b> " + (-q) + (q === -1 ? " electrón" : " electrones");
  var deZ = hay("Z") ? "Z = " + v.Z : hay("p") ? "tiene " + v.p + " protones" : hay("s") ? "el " + nom + " tiene Z = " + v.Z :
    hay("A") && hay("n") ? "Z = A − neutrones = " + v.A + " − " + v.n + " = " + v.Z : "protones = electrones + carga = " + v.e + (q < 0 ? " − " + (-q) : " + " + q) + " = " + v.p;
  if (k === "Z") return (x === v.A ? "Ese es el número másico. " : "") + (hay("p") ? "Z es el número de protones: Z = " + v.p + "." : hay("s") ? "Z es el número de protones. En la tabla periódica, el " + nom + " es el número " + v.Z + "." : deZ.charAt(0).toUpperCase() + deZ.slice(1) + ", y los protones son Z.");
  if (k === "p"){
    if (hay("Z") || hay("s")) return "El número de protones es siempre Z: " + v.p + ". No cambia aunque sea un ion.";
    return deZ.charAt(0).toUpperCase() + deZ.slice(1) + (deZ.charAt(0) === "Z" ? ", y los protones son Z." : ".");
  }
  if (k === "n") return (x === v.A ? "Ese es A, que cuenta protones y neutrones juntos. " : "") + "Neutrones = A − Z = " + v.A + " − " + v.Z + " = " + v.n + ".";
  if (k === "A") return (v.n !== v.e && x === v.p + v.e ? "Los electrones no cuentan en A. " : "") + "A = protones + neutrones = " + v.p + " + " + v.n + " = " + v.A + ".";
  if (k === "e"){
    if (q === 0) return "Es un átomo neutro: electrones = protones = " + v.p + ".";
    return (x === v.p ? "Te has olvidado de la carga. " : x === v.p + q ? "Has aplicado la carga al revés. " : "") + "La carga es " + signo(q) + ": " + ion + ". Electrones = " + v.p + (q > 0 ? " − " + q : " + " + (-q)) + " = " + v.e + ".";
  }
  if (k === "q") return (x === -q && q !== 0 ? "El signo está al revés. " : "") + "Carga = protones − electrones = " + v.p + " − " + v.e + " = " + signo(q) + ".";
  var r = leerEspecie(t), a = "";
  if (r && r.sy === f.sy) a = "El elemento está bien, pero revisa la carga. ";
  else if (r && r.sy.toLowerCase() === f.sy.toLowerCase()) a = "Ojo con las mayúsculas: se escribe " + f.sy + ". ";
  return a + deZ.charAt(0).toUpperCase() + deZ.slice(1) + " → " + nom + " (" + f.sy + "). Carga = " + v.p + " − " + v.e + " = " + signo(q) + ", así que es <b>" + v.s + "</b>.";
}

/* ---------- progreso y eventos ---------- */
function evento(n){ try { if (window.goatcounter && window.goatcounter.count) window.goatcounter.count({ path: "evento/" + n, title: n, event: true }); } catch(e){} }
function apunta(f, ok){
  var det = "partículas: " + f.v.s + " (A = " + f.v.A + ")";
  if (window.TTP && window.TTP.track){ try { window.TTP.track({ modo: "problemas", tema: "atomo", nivel: String(E.niv), acierto: ok, detalle: det }); } catch(e){} return; }
  /* en la página suelta no está la cuenta: se guarda como respuesta local y la portada la pasa a la cuenta al abrirla */
  try {
    var a = JSON.parse(localStorage.getItem("ttp_local") || "[]"); if (!Array.isArray(a)) a = [];
    a.push({ m: "problemas", t: "atomo", n: String(E.niv), a: ok, d: det, c: Date.now() });
    localStorage.setItem("ttp_local", JSON.stringify(a.slice(-300)));
  } catch(e){}
}

/* ---------- pantalla ---------- */
var css = document.createElement("style");
css.textContent =
  ".ttpp{--c1:var(--bg-card,var(--card));--c2:var(--bg-card-2,var(--card2));--in:var(--bg-input,var(--bg));--mu:var(--text-muted,var(--muted));--okc:var(--ok,#22c55e);--erc:var(--err,#ef4444);color:var(--text)}" +
  "@media (prefers-color-scheme:light){.ttpp{--okc:var(--ok,#15803d);--erc:var(--err,#b91c1c)}}" +
  ".ttpp *{box-sizing:border-box}.ttpp-niv,.ttpp-act{display:flex;flex-wrap:wrap;gap:8px;margin:10px 0;align-items:center}" +
  ".ttpp button{font:inherit;font-weight:700;font-size:.9rem;min-height:40px;padding:8px 15px;border-radius:10px;border:1px solid var(--border);background:var(--c2);color:var(--text);cursor:pointer}" +
  ".ttpp button:hover{border-color:var(--accent)}.ttpp button:focus-visible,.ttpp input:focus-visible,.ttpp select:focus-visible{outline:2px solid var(--accent);outline-offset:1px}" +
  ".ttpp .ttpp-niv button{border-radius:999px;font-size:.85rem}.ttpp .ttpp-niv button[aria-pressed=true]{background:linear-gradient(90deg,#22d3ee,#a78bfa);color:#06122b;border-color:transparent}" +
  ".ttpp .ttpp-ok{background:linear-gradient(135deg,#15803d,#047857);color:#fff;border-color:transparent}.ttpp .ttpp-new{background:linear-gradient(135deg,#0369a1,#4f46e5);color:#fff;border-color:transparent}" +
  ".ttpp-d{color:var(--mu);font-size:.9rem;margin:6px 0}.ttpp-sc{margin-left:auto;color:var(--mu);font-size:.9rem}" +
  ".ttpp-w{overflow-x:auto;border:1px solid var(--border);border-radius:12px}.ttpp table{width:100%;border-collapse:collapse;margin:0;font-size:1rem}" +
  ".ttpp th,.ttpp td{border:0;border-bottom:1px solid var(--border);padding:8px 6px;text-align:center;vertical-align:middle}.ttpp tr:last-child td{border-bottom:0}" +
  ".ttpp th{background:var(--c2);font-size:.85rem;font-weight:700}.ttpp th abbr{display:none;text-decoration:none}.ttpp td.s{font-weight:800;font-size:1.1rem;white-space:nowrap}.ttpp td.s small{display:block;font-weight:500;font-size:.72rem;color:var(--mu)}" +
  ".ttpp input,.ttpp select{width:100%;max-width:92px;min-width:0;height:40px;font:inherit;font-size:16px;text-align:center;border-radius:8px;border:1px solid var(--mu);background:var(--in);color:var(--text);padding:2px;margin:0 auto;display:block}" +
  ".ttpp .b{color:var(--okc);font-weight:800}.ttpp .m{color:var(--okc);font-weight:800}.ttpp .m s{display:block;color:var(--erc);font-weight:600;font-size:.82rem}.ttpp .v{color:var(--accent);font-weight:800}" +
  ".ttpp-fb{margin-top:12px}.ttpp-fb p{margin:0 0 8px;font-weight:700}.ttpp-fb ul{margin:0;padding:0;list-style:none}.ttpp-fb li{border-left:3px solid var(--erc);background:var(--c2);padding:8px 12px;border-radius:0 8px 8px 0;margin:6px 0;line-height:1.5;font-size:.94rem}" +
  "@media (max-width:640px){.ttpp th,.ttpp td{padding:6px 2px}.ttpp th{font-size:.78rem}.ttpp th span{display:none}.ttpp th abbr{display:inline}.ttpp td.s{font-size:1rem;padding-left:4px}.ttpp td.s small{font-size:.64rem}.ttpp input,.ttpp select{height:44px}.ttpp select{font-size:15px}.ttpp-act button{flex:1 1 40%}.ttpp-sc{flex:1 1 100%;margin:0}}" +
  ".ttpp-print{display:none}@media print{body.ttpp-imp{background:#fff!important}body.ttpp-imp>*:not(.ttpp-print){display:none!important}body.ttpp-imp:before,body.ttpp-imp:after{display:none!important}" +
  "body.ttpp-imp .ttpp-print{display:block;color:#000;font-family:Arial,sans-serif;font-size:11pt}.ttpp-print h1{font-size:15pt;margin:0 0 4pt;color:#000;background:none;-webkit-text-fill-color:#000}.ttpp-print p{margin:0 0 8pt;color:#000}.ttpp-print table{width:100%;border-collapse:collapse}.ttpp-print th,.ttpp-print td{border:1px solid #000;padding:0 4pt;height:25pt;text-align:center;color:#000;background:#fff}.ttpp-print th{background:#eee}.ttpp-print .h{color:#000;font-weight:700}.ttpp-print section+section{break-before:page}}";
document.head.appendChild(css);

var E = { niv: 0, filas: null, ok: 0, tot: 0, aviso: "", nota: "" }, caja = null;
function nueva(){ E.filas = crear(E.niv, 5); E.nota = ""; }
function cab(){ return "<tr>" + cols(E.niv).map(function(k){ return '<th scope="col"><span>' + COL[k][0] + '</span><abbr title="' + COL[k][1] + '">' + CORTO[k] + "</abbr></th>"; }).join("") + "</tr>"; }
function val(f, k){ return k === "q" ? signo(f.v.q) : String(f.v[k]); }
function esc(s){ return String(s).replace(/[&<>"']/g, function(c){ return { "&":"&amp;", "<":"&lt;", ">":"&gt;", "\"":"&quot;", "'":"&#39;" }[c]; }); }
function celda(f, i, k){
  var c = f.c[k], s = k === "s" ? ' class="s"' : "";
  if (c.dado) return "<td" + s + ">" + val(f, k) + (k === "s" ? "<small>" + EL[f.sy][1] + "</small>" : "") + "</td>";
  if (c.est === "ok") return "<td" + s + '><span class="b">' + val(f, k) + " ✓</span></td>";
  if (c.est === "mal") return "<td" + s + '><span class="m"><s>' + esc(k === "q" ? signo(leerNum(c.txt)) : c.txt) + "</s>" + val(f, k) + "</span></td>";
  if (c.est === "ver") return "<td" + s + '><span class="v">' + val(f, k) + "</span></td>";
  var id = ' data-i="' + i + '" data-k="' + k + '" aria-label="' + COL[k][1] + ", fila " + (i + 1) + '"';
  if (k === "q") return "<td><select" + id + '><option value=""></option>' + [4,3,2,1,0,-1,-2,-3].map(function(q){ return '<option value="' + q + '"' + (c.txt === String(q) ? " selected" : "") + ">" + signo(q) + "</option>"; }).join("") + "</select></td>";
  return "<td><input" + id + ' type="text" autocomplete="off" autocapitalize="' + (k === "s" ? "words" : "off") + '" autocorrect="off" spellcheck="false" maxlength="' + (k === "s" ? 6 : 3) + '"' + (k === "s" ? "" : ' inputmode="numeric"') + ' value="' + esc(c.txt) + '"></td>';
}
function quedan(){ return E.filas.some(function(f){ return cols(E.niv).some(function(k){ return !f.c[k].dado && !f.c[k].est; }); }); }
function pinta(){
  if (!caja) return;
  var err = [], q = quedan();
  E.filas.forEach(function(f, i){ cols(E.niv).forEach(function(k){ if (f.c[k].est === "mal") err.push("<li><b>Fila " + (i + 1) + (f.c.s.dado || f.c.s.est ? " (" + f.v.s + ")" : "") + " · " + COL[k][0] + ":</b> " + explica(f, k, f.c[k].txt) + "</li>"); }); });
  caja.className = "ttpp";
  caja.innerHTML = '<div class="ttpp-niv" role="group" aria-label="Nivel">' + NIV.map(function(n, i){ return '<button type="button" data-niv="' + i + '" aria-pressed="' + (i === E.niv) + '">' + n.t + "</button>"; }).join("") + "</div>" +
    '<p class="ttpp-d">' + NIV[E.niv].d + " Rellena los huecos; puedes comprobar fila a fila.</p>" +
    '<div class="ttpp-w"><table><thead>' + cab() + "</thead><tbody>" + E.filas.map(function(f, i){ return "<tr>" + cols(E.niv).map(function(k){ return celda(f, i, k); }).join("") + "</tr>"; }).join("") + "</tbody></table></div>" +
    '<div class="ttpp-act">' + (q ? '<button type="button" class="ttpp-ok" data-a="ok">Comprobar</button><button type="button" data-a="ver">Ver solución</button>' : "") +
    '<button type="button" class="ttpp-new" data-a="new">Nueva tabla</button><button type="button" data-a="imp">🖨️ Ficha para imprimir</button><span class="ttpp-sc">Casillas correctas: <b>' + E.ok + "</b> de " + E.tot + "</span></div>" +
    '<div class="ttpp-fb" aria-live="polite">' + (E.nota ? "<p>" + E.nota + "</p>" : "") + (err.length ? "<ul>" + err.join("") + "</ul>" : "") + "</div>";
}
function recoge(){ caja.querySelectorAll("[data-k]").forEach(function(x){ E.filas[+x.dataset.i].c[x.dataset.k].txt = x.value.trim(); }); }
function comprobar(){
  recoge();
  var n = 0, ok = 0, filas = [];
  E.filas.forEach(function(f){
    var ks = cols(E.niv).filter(function(k){ return !f.c[k].dado; });
    ks.forEach(function(k){ var c = f.c[k]; if (c.est || !c.txt) return; n++; var b = bien(f, k, c.txt); c.est = b ? "ok" : "mal"; if (b) ok++; });
    if (!f.track && ks.every(function(k){ return f.c[k].est === "ok" || f.c[k].est === "mal"; })){ f.track = true; filas.push([f, ks.every(function(k){ return f.c[k].est === "ok"; })]); }
  });
  E.ok += ok; E.tot += n;
  E.nota = !n ? "Escribe al menos una casilla para comprobar." : ok === n ? (quedan() ? "¡Bien! Sigue con los huecos que faltan." : "¡Tabla completa y sin fallos en esta comprobación! 🎉") : ok + " de " + n + " correctas. Mira por qué:";
  pinta();
  if (n) evento("particulas-comprobar");
  filas.forEach(function(x){ apunta(x[0], x[1]); });
}
function verSol(){ recoge(); E.filas.forEach(function(f){ cols(E.niv).forEach(function(k){ var c = f.c[k]; if (!c.dado && !c.est) c.est = "ver"; }); }); E.nota = "En azul tienes las casillas que faltaban."; pinta(); }
function imprimir(){
  var v = document.querySelector(".ttpp-print"); if (v) v.remove();
  var fs = crear(E.niv, 12), d = document.createElement("div"); d.className = "ttpp-print";
  function tab(sol){ return "<table><tr>" + cols(E.niv).map(function(k){ return "<th>" + COL[k][0] + "</th>"; }).join("") + "</tr>" + fs.map(function(f){ return "<tr>" + cols(E.niv).map(function(k){ return "<td>" + (f.c[k].dado ? val(f, k) : sol ? '<span class="h">' + val(f, k) + "</span>" : "") + "</td>"; }).join("") + "</tr>"; }).join("") + "</table>"; }
  d.innerHTML = "<section><h1>Protones, neutrones y electrones · " + NIV[E.niv].t.slice(3) + "</h1><p>Nombre: ______________________________ &nbsp; Curso: __________ &nbsp; Fecha: __________</p><p>Completa la tabla. Z = protones · A = protones + neutrones" + (E.niv ? " · carga = protones − electrones" : " · átomo neutro: electrones = protones") + '</p>' + tab(false) + "<p style=\"margin-top:8pt\">tutablaperiodica.com/protones-neutrones-electrones</p></section><section><h1>Soluciones</h1>" + tab(true) + "</section>";
  document.body.appendChild(d); document.body.classList.add("ttpp-imp"); evento("particulas-imprimir");
  function fin(){ document.body.classList.remove("ttpp-imp"); window.removeEventListener("afterprint", fin); }
  window.addEventListener("afterprint", fin); window.print();
}
function montar(el){
  if (!E.filas) nueva();
  caja = el; pinta();
  if (el.__ttpp) return; el.__ttpp = true;
  el.addEventListener("click", function(e){
    var b = e.target.closest("button"); if (!b || !el.contains(b)) return;
    if (b.dataset.niv != null){ E.niv = +b.dataset.niv; nueva(); pinta(); }
    else if (b.dataset.a === "ok") comprobar();
    else if (b.dataset.a === "ver") verSol();
    else if (b.dataset.a === "new"){ nueva(); pinta(); var x = el.querySelector("[data-k]"); if (x && window.matchMedia && matchMedia("(pointer:fine)").matches) x.focus(); }
    else if (b.dataset.a === "imp"){ recoge(); imprimir(); }
  });
  el.addEventListener("keydown", function(e){
    if (e.key !== "Enter" || !e.target.dataset.k) return; e.preventDefault();
    var l = Array.prototype.slice.call(el.querySelectorAll("[data-k]")), s = l[l.indexOf(e.target) + 1]; if (s) s.focus(); else comprobar();
  });
}

/* página propia */
var suelto = document.getElementById("ttpp");
if (suelto) montar(suelto);
/* portada: apartado de «Extra de estudio» */
var chip = document.querySelector('#extra-subtab-filters [data-subtab="particulas"]'), cont = document.getElementById("extra-content"), nivs = document.getElementById("extra-level-filters");
if (chip && cont){
  document.querySelectorAll("#extra-subtab-filters .chip-btn").forEach(function(b){
    b.addEventListener("click", function(){
      var mio = b === chip; if (nivs) nivs.style.display = mio ? "none" : "";
      if (!mio) { if (caja){ try { recoge(); } catch(e){} } return; }
      cont.innerHTML = '<div class="section-title" style="font-size:1rem;">Protones, neutrones y electrones</div><div></div><p class="ttpp-d muted"><a href="/protones-neutrones-electrones/" style="color:var(--accent)">Ver la explicación con ejemplos resueltos</a></p>';
      montar(cont.children[1]);
    });
  });
  var ir = function(){
    if (decodeURIComponent(location.hash.slice(1)) !== "protones-neutrones-electrones") return;
    var t = document.querySelector('.tab-btn[data-tab="extra"]'); if (t) t.click();
    chip.click(); setTimeout(function(){ var p = document.getElementById("panel-extra"); if (p) p.scrollIntoView({ behavior: "smooth", block: "start" }); }, 60);
  };
  window.addEventListener("hashchange", ir); ir();
}
window.TTP_particulas = { EL: EL, DAR: DAR, crear: crear, cols: cols, bien: bien, explica: explica };
})();
