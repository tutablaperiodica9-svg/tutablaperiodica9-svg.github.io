/* Tu Tabla Periódica · Ejercicios de configuración electrónica por cursos (3.º ESO a 2.º de Bachillerato): se escribe la configuración
   y se corrige con pistas. Desde 1.º de Bachillerato hay también ejercicios de números cuánticos, y Universidad solo tiene de estos. Funciona en la portada (Extra de estudio) y en /configuracion-electronica/ (elemento #ttpc). */
(function(){
"use strict";
var SIM = "H He Li Be B C N O F Ne Na Mg Al Si P S Cl Ar K Ca Sc Ti V Cr Mn Fe Co Ni Cu Zn Ga Ge As Se Br Kr Rb Sr Y Zr Nb Mo Tc Ru Rh Pd Ag Cd In Sn Sb Te I Xe Cs Ba".split(" ");
var NOM = "Hidrógeno Helio Litio Berilio Boro Carbono Nitrógeno Oxígeno Flúor Neón Sodio Magnesio Aluminio Silicio Fósforo Azufre Cloro Argón Potasio Calcio Escandio Titanio Vanadio Cromo Manganeso Hierro Cobalto Níquel Cobre Cinc Galio Germanio Arsénico Selenio Bromo Kriptón Rubidio Estroncio Itrio Circonio Niobio Molibdeno Tecnecio Rutenio Rodio Paladio Plata Cadmio Indio Estaño Antimonio Telurio Yodo Xenón Cesio Bario".split(" ");
SIM[81] = "Pb"; NOM[81] = "Plomo"; SIM[82] = "Bi"; NOM[82] = "Bismuto";
function zDe(s){ return SIM.indexOf(s) + 1; }
var L = "spdf", CABEN = { s: 2, p: 6, d: 10, f: 14 }, ORB = { s: 1, p: 3, d: 5, f: 7 };
var MOE = "1s 2s 2p 3s 3p 4s 3d 4p 5s 4d 5p 6s 4f 5d 6p 7s 5f 6d 7p".split(" ");
var EXC = { 24: { "3d": 5, "4s": 1 }, 29: { "3d": 10, "4s": 1 }, 42: { "4d": 5, "5s": 1 }, 47: { "4d": 10, "5s": 1 } };
var FUERA = [24, 29, 41, 42, 44, 45, 46, 47]; /* llenado irregular: solo Cr, Cu, Mo y Ag, y solo en 2.º de Bachillerato */
var GAS = { He: 2, Ne: 10, Ar: 18, Kr: 36, Xe: 54 };
var SUP = "⁰¹²³⁴⁵⁶⁷⁸⁹";
function sup(n){ return String(n).replace(/\d/g, function(d){ return SUP[+d]; }); }
function az(a){ return a[Math.floor(Math.random() * a.length)]; }
function rango(a, b){ var r = []; for (; a <= b; a++) r.push(a); return r; }
function llenar(N){ var c = {}; MOE.forEach(function(k){ if (N > 0){ c[k] = Math.min(N, CABEN[k[1]]); N -= c[k]; } }); return c; }
function atomo(Z){ var c = llenar(Z), x = EXC[Z]; if (x) Object.keys(x).forEach(function(k){ c[k] = x[k]; }); return c; }
function orden(c){ return Object.keys(c).filter(function(k){ return c[k]; }).sort(function(a, b){ return a[0] - b[0] || L.indexOf(a[1]) - L.indexOf(b[1]); }); }
function config(Z, q){
  if (q < 0) return llenar(Z - q);
  var c = atomo(Z); for (; q > 0; q--){ var o = orden(c), k = o[o.length - 1]; if (!--c[k]) delete c[k]; }
  return c;
}
function total(c){ return Object.keys(c).reduce(function(t, k){ return t + c[k]; }, 0); }
function igual(a, b){ return orden(a).map(function(k){ return k + a[k]; }).join() === orden(b).map(function(k){ return k + b[k]; }).join(); }
function texto(c){ return orden(c).map(function(k){ return k + sup(c[k]); }).join(" "); }
function corta(c){
  var N = total(c), g = null; Object.keys(GAS).forEach(function(x){ if (GAS[x] < N) g = x; });
  if (!g) return texto(c);
  var b = llenar(GAS[g]), r = {}; orden(c).forEach(function(k){ if (c[k] !== b[k]) r[k] = c[k] - (b[k] || 0); });
  return "[" + g + "] " + texto(r);
}
function ultimoN(c){ return Math.max.apply(null, orden(c).map(function(k){ return +k[0]; })); }
function capa(c){ var n = ultimoN(c); return orden(c).reduce(function(t, k){ return t + (+k[0] === n ? c[k] : 0); }, 0); }
function desap(c){ return orden(c).reduce(function(t, k){ var o = ORB[k[1]]; return t + (c[k] <= o ? c[k] : 2 * o - c[k]); }, 0); }
function ult(c){ var r = ""; MOE.forEach(function(k){ if (c[k]) r = k; }); return r; }
function periodo(Z){ return ultimoN(atomo(Z)); }
function grupo(Z){
  if (Z === 2) return 18; var c = atomo(Z), u = ult(llenar(Z)), n = periodo(Z), s = c[n + "s"] || 0;
  return u[1] === "s" ? s : u[1] === "p" ? 12 + c[u] : s + c[u];
}
function signo(q){ return (q > 0 ? "+" : "−") + Math.abs(q); }
function especie(Z, q){ return SIM[Z - 1] + (q ? (Math.abs(q) > 1 ? sup(Math.abs(q)) : "") + (q > 0 ? "⁺" : "⁻") : ""); }

/* ---------- cursos ---------- */
function I(t){ return t.split(" ").map(function(x){ var m = x.match(/^([A-Za-z]+)([+-]\d)$/); return [zDe(m[1]), +m[2]]; }); }
var I4 = I("Li+1 Be+2 N-3 O-2 F-1 Na+1 Mg+2 Al+3 P-3 S-2 Cl-1 K+1 Ca+2 Br-1 Rb+1 Sr+2");
var I1B = I("Al+3 S-2 Cl-1 K+1 Ca+2 Ga+3 Se-2 Br-1 Rb+1 Sr+2 Te-2 I-1 Cs+1 Ba+2 Sc+3 Mn+2 Fe+2 Fe+3 Co+2 Ni+2 Zn+2 Cd+2");
var I2B = I("Ti+2 V+3 Cr+2 Cr+3 Mn+2 Fe+2 Fe+3 Co+2 Co+3 Ni+2 Cu+1 Cu+2 Zn+2 Ag+1 Cd+2 Sn+2 Sn+4 Pb+2 I-1");
var NIV = [
  { t: "3.º ESO", n: "1", d: "Átomos neutros hasta el calcio (Z = 20). Escribe la configuración completa, en orden de energía.", at: rango(1, 20), io: [], p: 0 },
  { t: "4.º ESO", n: "2", d: "Átomos de los grupos principales y también iones. Si la carga es positiva, quita electrones; si es negativa, añádelos.", at: rango(1, 20).concat(rango(31, 38)), io: I4, p: 0.45 },
  { t: "1.º Bach.", n: "3", d: "Con metales de transición e iones. Puedes escribirla completa o abreviada con el gas noble anterior, por ejemplo [Ar] 4s2 3d6.", at: rango(5, 56).filter(function(z){ return FUERA.indexOf(z) < 0; }), io: I1B, p: 0.4, inv: 0.2 },
  { t: "2.º Bach.", n: "3", d: "Excepciones, iones de metales de transición, electrones desapareados y números cuánticos, como en la PAU.", at: rango(21, 56).filter(function(z){ return FUERA.indexOf(z) < 0; }).concat([82, 83]), io: I2B, p: 0.4, inv: 0.2, ex: [24, 29, 42, 47] },
  { t: "Universidad", n: "5", q: 1 }
];
function crear(niv, directo){
  var N = NIV[niv], r = Math.random(), Z, q = 0;
  if (N.ex && r < 0.2) Z = az(N.ex); else if (r < N.p + (N.ex ? 0.2 : 0)){ var x = az(N.io); Z = x[0]; q = x[1]; } else Z = az(N.at);
  return montarEj(niv, Z, q, !directo && !!N.inv && Math.random() < N.inv);
}
function montarEj(niv, Z, q, inv){
  var c = config(Z, q), u = ult(c), f = { niv: niv, Z: Z, q: q, c: c, inv: inv, k: [], r: {} };
  f.r = { cfg: c, capa: capa(c), tot: total(c), grupo: grupo(Z), periodo: periodo(Z), desap: desap(c), n: +ult(llenar(Z))[0], l: L.indexOf(ult(llenar(Z))[1]), sim: SIM[Z - 1], caja: c[u], sub: u };
  if (inv) f.k = q ? ["sim", "desap"] : ["sim", "grupo", "periodo"];
  else if (niv === 0) f.k = ["cfg", "capa"];
  else if (niv === 1) f.k = q ? ["cfg", "tot"] : ["cfg", "grupo", "periodo"];
  else if (niv === 2) f.k = q ? ["cfg", "desap"] : ["cfg", "grupo", "periodo"].concat(u[1] === "s" ? [] : ["caja"]);
  else f.k = q ? ["cfg", "desap"].concat(u[1] === "s" || c[u] === CABEN[u[1]] ? [] : ["caja"]) : ["cfg", "desap"].concat(EXC[Z] ? ["caja"] : ["n", "l"]);
  return f;
}
var ETQ = { cfg: "Configuración electrónica", capa: "Electrones en la última capa", tot: "Número total de electrones", grupo: "Grupo", periodo: "Periodo", desap: "Electrones desapareados", n: "n del último electrón", l: "ℓ del último electrón", sim: "Símbolo del elemento", caja: "Orbitales" };

/* ---------- corrección ---------- */
function leer(t){
  var x = String(t).replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹]/g, function(d){ return SUP.indexOf(d); }).replace(/[\s^(){},.;·]/g, "");
  if (!x) return { vacio: 1 };
  var m = x.match(/^\[([A-Za-z]{1,2})\]/), c = {}, g = null;
  if (m){ g = m[1].charAt(0).toUpperCase() + m[1].slice(1).toLowerCase(); x = x.slice(m[0].length); if (!GAS[g]) return { mal: "Entre corchetes solo puede ir un gas noble: [He], [Ne], [Ar], [Kr] o [Xe]." }; c = llenar(GAS[g]); }
  x = x.toLowerCase(); var re = /^(\d)([spdf])(\d{1,2})(?=\d[spdf]|$)/, vis = {};
  while (x){
    m = x.match(re);
    if (!m) return { mal: /^\d[spdf](?=\d[spdf]|$)/.test(x) ? "Falta el número de electrones de " + x.slice(0, 2) + "." : "No entiendo «" + x.slice(0, 5) + "». Escribe cada subnivel con sus electrones, por ejemplo 1s2 2s2 2p4." };
    var k = m[1] + m[2]; x = x.slice(m[0].length);
    if (vis[k]) return { mal: "Has escrito dos veces " + k + "." };
    if (g && c[k]) return { mal: "El subnivel " + k + " ya está incluido en [" + g + "]." };
    vis[k] = 1; if (+m[3]) c[k] = +m[3]; if (+m[1] < 1) return { mal: "El nivel 0 no existe: n empieza en 1." };
  }
  return { c: c, g: g };
}
function diag(f, p){
  if (p.mal) return p.mal;
  var c = p.c, o = orden(c), i, k, N = f.r.tot, t = total(c), e = especie(f.Z, f.q), bien = f.c;
  for (i = 0; i < o.length; i++) if (L.indexOf(o[i][1]) >= +o[i][0]) return "El subnivel " + o[i] + " no existe: en el nivel " + o[i][0] + " solo hay " + L.slice(0, +o[i][0]).split("").join(", ").replace(/, (.)$/, " y $1") + ".";
  for (i = 0; i < o.length; i++){ k = o[i]; if (c[k] > CABEN[k[1]]) return "Te has pasado en " + k + ": en un subnivel " + k[1] + " caben " + CABEN[k[1]] + " electrones como máximo."; }
  if (t !== N){
    if (f.q && t === f.Z) return "Has escrito la del átomo neutro. La carga es " + signo(f.q) + ": " + (f.q > 0 ? "ha perdido " : "ha ganado ") + Math.abs(f.q) + (Math.abs(f.q) === 1 ? " electrón." : " electrones.");
    if (f.q && t === f.Z + f.q) return "Has aplicado la carga al revés: positiva significa perder electrones y negativa, ganarlos.";
    return "Has colocado " + t + (t === 1 ? " electrón" : " electrones") + " y " + e + " tiene " + N + ".";
  }
  if (f.q > 0 && igual(c, llenar(N))) return "Al formar el catión, un metal de transición pierde primero los electrones del nivel más alto: los " + periodo(f.Z) + "s antes que los " + (periodo(f.Z) - 1) + "d.";
  if (EXC[f.Z] && !f.q && igual(c, llenar(N))) return "El número de electrones está bien, pero es una excepción: la subcapa d " + (f.c[(periodo(f.Z) - 1) + "d"] === 5 ? "a medio llenar" : "llena") + " es más estable. ¿De dónde saldría ese electrón?";
  for (i = 0; i < MOE.length; i++){ k = MOE[i]; if ((c[k] || 0) < (bien[k] || 0)) return "El total está bien, pero no el orden: te faltan electrones en " + k + ". Sigue el diagrama de Moeller."; if ((c[k] || 0) > (bien[k] || 0)) return "El total está bien, pero has puesto demasiados electrones en " + k + "."; }
  return "Revisa el orden de llenado.";
}
function ver(f, k, t){ /* true, false o null si está vacío */
  if (k === "cfg"){ var p = leer(t); return p.vacio ? null : !!p.c && igual(p.c, f.c); }
  if (k === "caja"){ if (!t.some(Boolean)) return null; var e = t.reduce(function(a, b){ return a + b; }, 0), par = t.filter(function(x){ return x === 2; }).length, ne = ORB[f.r.sub[1]]; return e === f.r.caja && par === Math.max(0, f.r.caja - ne); }
  t = String(t).trim(); if (!t) return null;
  if (k === "sim") return t === f.r.sim;
  return /^\d{1,2}$/.test(t) && +t === f.r[k];
}
function pista(f, k, t){
  if (k === "cfg") return diag(f, leer(t));
  if (k === "capa") return "Suma los electrones de todos los subniveles con el número más alto delante.";
  if (k === "tot") return "Electrones = Z − carga. Ojo con el signo.";
  if (k === "grupo") return "Fíjate en cómo termina: en s, el grupo es el número de electrones s; en p, 12 + los electrones p; en d, la suma de los últimos s y d.";
  if (k === "periodo") return "El periodo es el nivel (n) más alto que tiene electrones.";
  if (k === "desap") return "Coloca los electrones de cada subnivel incompleto de uno en uno en sus orbitales (regla de Hund) y cuenta los que quedan solos.";
  if (k === "n") return "El último electrón es el que se coloca al final según Moeller. n es el número de su subnivel.";
  if (k === "l") return "ℓ depende del tipo de subnivel: s = 0, p = 1, d = 2, f = 3.";
  if (k === "sim") return String(t).trim().toLowerCase() === f.r.sim.toLowerCase() ? "Es ese elemento, pero cuida las mayúsculas: " + f.r.sim + "." : "Cuenta los electrones" + (f.q ? " y ten en cuenta la carga: Z = electrones + carga" : ": en un átomo neutro coinciden con Z") + ". Después búscalo en la tabla periódica.";
  var e = t.reduce(function(a, b){ return a + b; }, 0);
  return e !== f.r.caja ? "Has puesto " + e + (e === 1 ? " electrón" : " electrones") + ". Mira cuántos hay en " + f.r.sub + "." : "Regla de Hund: primero un electrón en cada orbital y solo después se aparean.";
}
function solucion(f){
  var r = f.r, a = especie(f.Z, f.q), t = [], full = texto(f.c), ab = corta(f.c), u = ult(llenar(f.Z));
  t.push("<b>" + a + "</b> tiene " + r.tot + (r.tot === 1 ? " electrón" : " electrones") + (f.q ? " (" + f.Z + (f.q > 0 ? " − " + f.q : " + " + (-f.q)) + ")" : "") + ": <b>" + full + "</b>" + (ab !== full ? " = <b>" + ab + "</b>" : "") + ".");
  if (f.q) Object.keys(GAS).forEach(function(g){ if (GAS[g] === r.tot && igual(f.c, llenar(r.tot))) t.push("Es la misma configuración que la del " + NOM[GAS[g] - 1].toLowerCase() + " ([" + g + "])."); });
  if (EXC[f.Z] && !f.q) t.push("Es una excepción: un electrón " + periodo(f.Z) + "s pasa a " + (periodo(f.Z) - 1) + "d porque la subcapa d " + (f.c[(periodo(f.Z) - 1) + "d"] === 5 ? "a medio llenar" : "llena") + " es más estable.");
  if (f.q > 0 && u[1] === "d") t.push("Se pierden primero los electrones " + periodo(f.Z) + "s y después los " + (periodo(f.Z) - 1) + "d.");
  f.k.forEach(function(k){
    if (k === "capa") t.push("La última capa es n = " + ultimoN(f.c) + " y tiene " + r.capa + (r.capa === 1 ? " electrón." : " electrones."));
    if (k === "grupo") t.push("Está en el grupo " + r.grupo + " y el periodo " + r.periodo + (f.Z === 2 ? " (el helio es un gas noble, aunque termine en s²)" : "") + ".");
    if (k === "desap") t.push(r.desap ? "Electrones desapareados: " + r.desap + "." : "No tiene electrones desapareados: todos los subniveles están llenos.");
    if (k === "n") t.push("El último electrón entra en " + u + ": n = " + r.n + " y ℓ = " + r.l + ".");
    if (k === "sim") t.push("El elemento es " + NOM[f.Z - 1].toLowerCase() + " (" + r.sim + "), Z = " + f.Z + ".");
  });
  return t.join(" ");
}
function hund(n, o){ var r = []; for (var i = 0; i < o; i++) r.push(n > i ? (n > o + i ? 2 : 1) : 0); return r; }

/* ---------- números cuánticos (desde 1.º de Bachillerato) ----------
   Ejercicio: { cu, e: enunciado, c: [campos], s: solución, det }. Campo: { et, op: opciones o nada si se escribe, ok(v): acierta, pi(v): pista, v: respuesta } */
var EM = "m<sub>ℓ</sub>", ES = "m<sub>s</sub>", MED = ["+½", "−½"];
function sg(n){ return n > 0 ? "+" + n : n < 0 ? "−" + -n : "0"; }
function lista(l){ var r = []; for (var i = -l; i <= l; i++) r.push(sg(i)); return r.join(", "); }
function entero(v){ v = String(v).replace(/[−–]/g, "-").replace(/[\s+]/g, ""); return /^-?\d{1,3}$/.test(v) ? +v : NaN; }
function decimal(v){ v = String(v).replace(/[\s+]/g, "").replace("½", v.trim().length > 1 ? ".5" : "0.5").replace(",", "."); var m = v.match(/^(\d+)\/(\d+)$/); return m ? m[1] / m[2] : /^\d*\.?\d+$/.test(v) ? +v : NaN; }
function ent(et, r, pi){ return { et: et, v: String(r), ok: function(v){ return entero(v) === r; }, pi: function(v){ return typeof pi === "function" ? pi(entero(v)) : pi; } }; }
function opc(et, op, r, pi){ return { et: et, op: op, v: r, ok: function(v){ return v === r; }, pi: typeof pi === "function" ? pi : function(){ return pi; } }; }
function cu4(a){ return "(" + a.join("; ") + ")"; }
function valL(n){ return n === 1 ? "solo puede valer 0" : "puede valer " + rango(0, n - 1).join(", ").replace(/, (\d)$/, " o $1"); }
function subn(n, l){ return n + L[l]; }
function nl(max){ var n = az(rango(1, max)), l = az(rango(0, Math.min(n - 1, 3))); return [n, l]; }
var NOMQ = { n: "n", l: "ℓ", m: EM, s: ES };
var Q = {
  /* ¿es posible la combinación? */
  valida: function(){
    var n = az(rango(1, 5)), l = az(rango(0, Math.min(n - 1, 3))), m = az(rango(-l, l)), s = az(MED), r = az(["si", "si", "l", "l", "m", "m", "s", "n"]), N = n, l0;
    if (r === "l") l = Math.random() < 0.7 ? n : n + 1; if (r === "l") m = az([0, 1, -1]);
    if (r === "m") m = (l + 1) * az([1, -1]); if (r === "s") s = az(["0", "+1", "−1"]); if (r === "n"){ N = 0; l = 0; m = 0; }
    n = N; l0 = { si: "Sí, es posible", n: "No, por n", l: "No, por ℓ", m: "No, por mℓ", s: "No, por mₛ" };
    var regla = { n: "n tiene que ser un entero mayor que 0.", l: "Con n = " + n + ", ℓ " + valL(Math.max(n, 1)) + ".", m: "Con ℓ = " + l + ", mℓ " + (l ? "puede valer " + lista(l) : "solo puede valer 0") + ".", s: "mₛ solo puede valer +½ o −½." };
    return { e: "¿Puede haber un electrón con estos números cuánticos?<br><b>(n; ℓ; " + EM + "; " + ES + ") = " + cu4([n, l, sg(m), s]) + "</b>", det: cu4([n, l, sg(m), s]),
      c: [opc("Respuesta", Object.keys(l0).map(function(k){ return l0[k]; }), l0[r], function(v){ var k = Object.keys(l0).filter(function(x){ return l0[x] === v; })[0]; return k === "si" ? "Hay un valor que no cumple las reglas. Compruébalos en orden: n, ℓ, mℓ y mₛ." : (k === "l" && n < 1 ? "Empieza por el primer número: ¿puede valer eso?" : regla[k] + " Compara con el valor que te dan."); })],
      s: r === "si" ? "Sí es posible: cumple todas las reglas. Es un electrón del subnivel <b>" + subn(n, l) + "</b>." : "No es posible. " + regla[r].replace("mℓ", EM).replace("mₛ", ES) + (r === "l" && l < 4 ? " Por eso no existe el subnivel " + subn(n, l) + "." : "") };
  },
  /* de números a subnivel */
  subnivel: function(){
    var x = nl(6), n = x[0], l = x[1], o = 2 * l + 1;
    return { e: "Un subnivel tiene <b>n = " + n + "</b> y <b>ℓ = " + l + "</b>.", det: "subnivel n = " + n + ", ℓ = " + l,
      c: [{ et: "¿Cuál es? (por ejemplo, 2p)", v: subn(n, l), ok: function(v){ return v.replace(/\s/g, "").toLowerCase() === subn(n, l); }, pi: function(){ return "Escribe n y la letra que corresponde a ℓ: 0 = s, 1 = p, 2 = d, 3 = f."; } },
        ent("Número de orbitales", o, "Hay un orbital por cada valor de mℓ, desde −ℓ hasta +ℓ: son 2ℓ + 1."), ent("Electrones que caben", 2 * o, "En cada orbital caben 2 electrones.")],
      s: "ℓ = " + l + " es un subnivel " + L[l] + ": <b>" + subn(n, l) + "</b>. " + EM + " vale " + lista(l) + ", así que hay " + o + (o === 1 ? " orbital" : " orbitales") + " y caben " + 2 * o + " electrones." };
  },
  /* de subnivel a números */
  electron: function(){
    var x = nl(6), n = x[0], l = x[1];
    return { e: "Escribe unos números cuánticos posibles para un electrón de un orbital <b>" + subn(n, l) + "</b>.", det: "electrón en " + subn(n, l), c: camposE(n, l), s: solE(n, l) };
  },
  /* último electrón de un átomo */
  ultimo: function(){
    var Z = az(rango(3, 56).filter(function(z){ return FUERA.indexOf(z) < 0; })), u = ult(llenar(Z)), n = +u[0], l = L.indexOf(u[1]);
    return { e: "Escribe unos números cuánticos posibles para el último electrón que entra en el átomo de <b>" + SIM[Z - 1] + "</b> (" + NOM[Z - 1].toLowerCase() + ", Z = " + Z + ").", det: "último electrón de " + SIM[Z - 1], c: camposE(n, l), s: "Configuración: <b>" + corta(atomo(Z)) + "</b>. Según Moeller, el último electrón entra en " + u + ". " + solE(n, l) };
  },
  /* cuántos electrones pueden tener… */
  maximo: function(fac){
    var n = az(rango(2, 5)), l = az(rango(0, Math.min(n - 1, 3))), m = az(rango(-l, l)), t = az(fac ? ["n", "nl", "nl", "nlm"] : ["n", "nl", "nls", "ns", "nm", "nlm"]), d, r, x;
    if (t === "n"){ d = ["n = " + n]; r = 2 * n * n; x = "En el nivel n caben 2n² electrones: 2 · " + n + "² = " + r + "."; }
    if (t === "nl"){ d = ["n = " + n, "ℓ = " + l]; r = 2 * (2 * l + 1); x = "Es el subnivel " + subn(n, l) + ": " + (2 * l + 1) + (l ? " orbitales" : " orbital") + " con 2 electrones cada uno."; }
    if (t === "nlm"){ d = ["n = " + n, "ℓ = " + l, EM + " = " + sg(m)]; r = 2; x = "Los tres números definen un solo orbital, y en un orbital caben 2 electrones con espines opuestos (principio de exclusión de Pauli)."; }
    if (t === "nls"){ var s = az(MED); d = ["n = " + n, "ℓ = " + l, ES + " = " + s]; r = 2 * l + 1; x = "En " + subn(n, l) + " hay " + r + (l ? " orbitales" : " orbital") + " y en cada uno solo un electrón puede tener " + ES + " = " + s + "."; }
    if (t === "ns"){ d = ["n = " + n, ES + " = " + az(MED)]; r = n * n; x = "En el nivel hay n² = " + r + " orbitales y en cada uno solo un electrón tiene ese espín."; }
    if (t === "nm"){ m = az(rango(1, n - 1)) * az([1, -1]); d = ["n = " + n, EM + " = " + sg(m)]; r = 2 * (n - Math.abs(m)); x = "Hace falta ℓ ≥ " + Math.abs(m) + ": subniveles que sirven: " + rango(Math.abs(m), n - 1).map(function(k){ return k > 3 ? "ℓ = " + k : subn(n, k); }).join(", ") + ". Cada uno tiene un orbital con ese " + EM + ", con 2 electrones."; }
    return { e: "¿Cuántos electrones de un átomo pueden tener, como máximo, <b>" + d.join("</b>, <b>") + "</b>?", det: "máximo de electrones con " + d.join(", ").replace(/<[^>]+>/g, ""), c: [ent("Electrones", r, function(v){ return v === 2 * r ? "Te sale el doble. ¿Pueden tener los dos electrones de un orbital los mismos cuatro números?" : 2 * v === r ? "Te sale la mitad: en cada orbital caben 2 electrones." : "Cuenta cuántos orbitales cumplen la condición y multiplica por los electrones que valen en cada uno."; })], s: x + " Resultado: <b>" + r + "</b>." };
  },
  /* energía: regla n + ℓ */
  energia: function(dos){
    var k = dos ? 2 : 4, a = [], g = 0, x, mayor = Math.random() < 0.5; while (a.length < k && g++ < 200){ x = nl(dos ? 5 : 6); if (MOE.indexOf(subn(x[0], x[1])) >= 0 && !a.some(function(y){ return y[0] === x[0] && y[1] === x[1]; })) a.push(x); }
    var o = a.slice().sort(function(p, q){ return p[0] + p[1] - q[0] - q[1] || p[0] - q[0]; }), r = mayor ? o[o.length - 1] : o[0], T = function(y){ return "n = " + y[0] + ", ℓ = " + y[1]; };
    return { e: "En un átomo con varios electrones, ¿cuál de estos subniveles tiene <b>" + (mayor ? "más" : "menos") + " energía</b>?", det: "energía de subniveles", c: [opc("Subnivel", a.map(T), T(r), "Suma n + ℓ en cada uno: cuanto mayor es la suma, mayor es la energía. Si empatan, tiene más energía el de mayor n.")],
      s: "De menor a mayor energía: <b>" + o.map(function(y){ return subn(y[0], y[1]) + "</b> (n + ℓ = " + (y[0] + y[1]) + ")<b>"; }).join(" &lt; ") + "</b>." };
  },
  /* electrones de un átomo con un número cuántico */
  cuenta: function(){
    var Z = az(rango(8, 56).filter(function(z){ return FUERA.indexOf(z) < 0; })), c = atomo(Z), pn = Math.random() < 0.5, k = pn ? az(rango(1, ultimoN(c))) : az(rango(0, Z > 20 ? 2 : 1)), ks = orden(c).filter(function(u){ return pn ? +u[0] === k : L.indexOf(u[1]) === k; }), r = ks.reduce(function(t, u){ return t + c[u]; }, 0);
    return { e: "En el átomo de <b>" + SIM[Z - 1] + "</b> (Z = " + Z + ") en su estado fundamental, ¿cuántos electrones tienen <b>" + (pn ? "n = " : "ℓ = ") + k + "</b>?", det: SIM[Z - 1] + ": electrones con " + (pn ? "n = " : "ℓ = ") + k, c: [ent("Electrones", r, "Escribe la configuración y suma los electrones de los subniveles " + (pn ? "que empiezan por " + k : "de tipo " + L[k]) + ".")], s: "<b>" + SIM[Z - 1] + ": " + texto(c) + "</b>. Con " + (pn ? "n = " : "ℓ = ") + k + " están " + ks.map(function(u){ return u + sup(c[u]); }).join(", ") + ": <b>" + r + "</b> electrones." };
  },
  /* universidad */
  nodos: function(){
    var x = nl(6), n = x[0], l = x[1], r = n - l - 1;
    return Math.random() < 0.6 ? { e: "¿Cuántos nodos tiene un orbital <b>" + subn(n, l) + "</b>?", det: "nodos de " + subn(n, l), c: [ent("Nodos radiales", r, "Nodos radiales = n − ℓ − 1."), ent("Nodos angulares", l, "Los nodos angulares (planos o conos) son ℓ.")], s: "Radiales: n − ℓ − 1 = " + n + " − " + l + " − 1 = <b>" + r + "</b>. Angulares: ℓ = <b>" + l + "</b>. En total, n − 1 = " + (n - 1) + "." }
      : { e: "¿Qué orbital tiene <b>" + r + (r === 1 ? " nodo radial" : " nodos radiales") + "</b> y <b>" + l + (l === 1 ? " nodo angular" : " nodos angulares") + "</b>?", det: "orbital con " + r + " nodos radiales y " + l + " angulares", c: [{ et: "Orbital (por ejemplo, 2p)", v: subn(n, l), ok: function(v){ return v.replace(/\s/g, "").toLowerCase() === subn(n, l); }, pi: function(){ return "ℓ es el número de nodos angulares y n = nodos totales + 1."; } }], s: "ℓ = " + l + " (tipo " + L[l] + ") y n = " + r + " + " + l + " + 1 = " + n + ": <b>" + subn(n, l) + "</b>." };
  },
  degenera: function(){
    var n = az(rango(2, 6));
    return { e: "En el átomo de <b>hidrógeno</b> la energía solo depende de n (sin estructura fina). ¿Qué degeneración tiene el nivel <b>n = " + n + "</b>?", det: "degeneración de n = " + n, c: [ent("Orbitales", n * n, "Suma 2ℓ + 1 para todos los valores de ℓ, desde 0 hasta n − 1."), ent("Estados, contando el espín", 2 * n * n, "En cada orbital hay dos estados de espín.")], s: "Orbitales: n² = <b>" + n * n + "</b> (" + rango(0, n - 1).map(function(l){ return 2 * l + 1; }).join(" + ") + "). Con el espín: 2n² = <b>" + 2 * n * n + "</b>." };
  },
  espin: function(){
    var a = Math.random() < 0.5 ? az(I2B) : [az(rango(5, 36)), 0], c = config(a[0], a[1]), d = desap(c), S = d % 2 ? d + "/2" : String(d / 2), e = especie(a[0], a[1]);
    var C = [ent("Electrones desapareados", d, "Coloca los electrones del subnivel incompleto según la regla de Hund."), { et: "S (espín total)", v: S, ok: function(v){ return cercaQ(decimal(v), d / 2, 1e-6); }, pi: function(){ return "Cada electrón desapareado aporta ½: S = desapareados / 2."; } }, ent("Multiplicidad", d + 1, "La multiplicidad es 2S + 1.")], mu = Math.sqrt(d * (d + 2));
    if (a[1] && d) C.push({ et: "Momento magnético (MB)", v: mu.toFixed(2).replace(".", ","), ok: function(v){ return cercaQ(decimal(v), mu, 0.03); }, pi: function(){ return "Solo espín: μ = √(n · (n + 2)), con n = electrones desapareados."; } });
    return { e: "Estado fundamental de <b>" + e + "</b> (Z = " + a[0] + ", libre, en fase gas).", det: "espín de " + e, c: C, s: "<b>" + e + ": " + corta(c) + "</b>. Tiene " + d + (d === 1 ? " electrón desapareado" : " electrones desapareados") + ", S = " + S + " y multiplicidad 2S + 1 = <b>" + (d + 1) + "</b>." + (a[1] && d ? " μ = √(" + d + " · " + (d + 2) + ") = <b>" + mu.toFixed(2).replace(".", ",") + " MB</b>." : "") };
  },
  momento: function(){
    var l = az(rango(0, 3)), n = l + az([1, 2]), v = Math.sqrt(l * (l + 1));
    return { e: "Un electrón está en un orbital <b>" + subn(n, l) + "</b>. Da los momentos angulares orbitales en unidades de ħ.", det: "momento angular en " + subn(n, l), c: [{ et: "Módulo de L (en ħ)", v: v.toFixed(2).replace(".", ","), ok: function(x){ return cercaQ(decimal(x), v, 0.012); }, pi: function(){ return "|L| = √(ℓ · (ℓ + 1)) ħ. Da el resultado con 2 decimales."; } }, ent("Valores posibles de L_z".replace("L_z", "L<sub>z</sub>"), 2 * l + 1, "L_z = mℓ · ħ: hay tantos valores como de mℓ."), ent("L<sub>z</sub> máximo (en ħ)", l, "El valor máximo de mℓ es ℓ.")], s: "ℓ = " + l + ": |L| = √(" + l + " · " + (l + 1) + ") ħ = <b>" + v.toFixed(2).replace(".", ",") + " ħ</b>. L<sub>z</sub> = " + EM + " · ħ, con " + EM + " = " + lista(l) + ": <b>" + (2 * l + 1) + (l ? " valores" : " valor") + "</b> y máximo <b>" + l + " ħ</b>." };
  }
};
function cercaQ(a, b, t){ return Math.abs(a - b) <= t; }
function camposE(n, l){
  return [ent("n", n, "n es el número que va delante de la letra."), ent("ℓ", l, "s = 0, p = 1, d = 2, f = 3."),
    { et: EM, v: sg(l ? -l : 0), ok: function(v){ v = entero(v); return v >= -l && v <= l; }, pi: function(){ return l ? "Con ℓ = " + l + ", mℓ tiene que ser un entero entre −" + l + " y +" + l + "." : "Con ℓ = 0, mℓ solo puede ser 0."; } },
    { et: ES, op: MED, v: MED[0], ok: function(v){ return MED.indexOf(v) >= 0; }, pi: function(){ return ""; } }];
}
function solE(n, l){ return "Para " + subn(n, l) + ": n = <b>" + n + "</b>, ℓ = <b>" + l + "</b>, " + EM + " = <b>" + (l ? lista(l).replace(/, (\S+)$/, " o $1") : "0") + "</b> y " + ES + " = <b>+½ o −½</b>." + (l ? " Vale cualquiera de esos valores." : ""); }
var QN = { 2: ["valida", "valida", "subnivel", "electron", "maximo", "energia"], 3: ["valida", "ultimo", "ultimo", "electron", "maximo", "energia", "cuenta"], 4: ["nodos", "nodos", "degenera", "espin", "espin", "momento", "maximo"] };
var QD = { 2: "Reglas de los números cuánticos, subniveles y orbitales, electrones que caben y energía (regla n + ℓ).", 3: "Como en la PAU: combinaciones posibles, último electrón de un átomo, recuento de electrones y orden de energía.", 4: "Nodos, degeneración, espín total y multiplicidad, momento magnético y momento angular." };
function crearQ(niv, tipo){ var t = tipo || az(QN[niv]), f = Q[t](niv === 2); f.cu = t; f.niv = niv; return f; }
function campoQ(f, i){
  var c = f.c[i], k = "q" + i, e = E.est[k], dis = E.fin || e === true, cl = e === true ? "b" : e === false ? "m" : "";
  if (c.op) return '<div class="ttpc-cj"><div class="ttpc-l" id="ttpc-l' + i + '">' + c.et + '</div><div class="ttpc-op" role="group" aria-labelledby="ttpc-l' + i + '">' + c.op.map(function(o, j){ var s = E.v[k] === o; return '<button type="button" data-q="' + i + '" data-j="' + j + '" aria-pressed="' + s + '"' + (s && cl ? ' class="' + cl + '"' : "") + (dis ? " disabled" : "") + ">" + o.replace("mℓ", EM).replace("mₛ", ES) + "</button>"; }).join("") + "</div></div>";
  return '<div><label for="ttpc-' + k + '">' + c.et + '</label><input id="ttpc-' + k + '" data-k="' + k + '"' + (cl ? ' class="' + cl + '"' : "") + (dis ? " disabled" : "") + ' type="text" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" maxlength="6" value="' + esc(E.v[k] || "") + '"></div>';
}
function comprobarQ(){
  recoge(); var f = E.f, falta = 0, mal = []; E.pis = [];
  f.c.forEach(function(c, i){ var k = "q" + i, v = String(E.v[k] || "").trim(); if (!v){ falta++; E.est[k] = null; } else { E.est[k] = c.ok(v); if (!E.est[k]) mal.push(i); } });
  if (falta === f.c.length){ E.nota = "Responde para comprobarlo."; pinta(); return; }
  if (falta && !mal.length){ E.nota = "¡Bien! Completa lo que falta."; pinta(); return; }
  E.int++;
  if (!E.cont){ E.cont = true; E.tot++; if (!mal.length) E.ok++; apunta(f, !mal.length); evento("cuanticos-comprobar"); }
  if (!mal.length){ E.fin = true; E.nota = E.int === 1 ? "¡Correcto! 🎉" : "¡Ahora sí! Bien corregido."; }
  else if (E.int >= 3){ E.fin = true; E.nota = "Este era difícil. Así se hace:"; }
  else { E.nota = "Casi. Corrige lo que está en rojo y vuelve a comprobar:"; E.pis = mal.map(function(i){ return "<b>" + f.c[i].et + ":</b> " + f.c[i].pi(E.v["q" + i]).replace(/mℓ/g, EM).replace(/mₛ/g, ES); }); }
  pinta();
}
function hojaQ(niv, n){ var r = [], vis = {}, g = 0; while (r.length < n && g++ < 500){ var f = crearQ(niv, QN[niv][r.length % QN[niv].length]); if (vis[f.det] && g < 400) continue; vis[f.det] = 1; r.push(f); } return r; }
function imprimirQ(){
  var fs = hojaQ(E.niv, 10);
  return "<section><h1>Números cuánticos · " + NIV[E.niv].t + "</h1><p>Nombre: ______________________________ &nbsp; Curso: __________ &nbsp; Fecha: __________</p><ol class=\"hueco\">" + fs.map(function(f){ return "<li>" + f.e.replace("<br>", " ") + (f.cu === "valida" ? " Justifica la respuesta." : f.cu === "energia" ? " " + f.c[0].op.map(function(o){ return "(" + o + ")"; }).join(" &nbsp; ") : f.c.length > 1 || f.cu === "espin" ? " Indica: " + f.c.map(function(c){ return c.et.replace("¿Cuál es? (por ejemplo, 2p)", "nombre del subnivel"); }).join(", ") + "." : "") + "</li>"; }).join("") + "</ol><p>tutablaperiodica.com/configuracion-electronica</p></section><section><h1>Soluciones</h1><ol>" + fs.map(function(f){ return "<li>" + f.s + "</li>"; }).join("") + "</ol></section>";
}

/* ---------- progreso y eventos ---------- */
function evento(n){ try { if (window.goatcounter && window.goatcounter.count) window.goatcounter.count({ path: "evento/" + n, title: n, event: true }); } catch(e){} }
function apunta(f, ok){
  var det = f.cu ? "números cuánticos: " + f.det.replace(/<[^>]+>/g, "") : "configuración electrónica: " + especie(f.Z, f.q);
  if (window.TTP && window.TTP.track){ try { window.TTP.track({ modo: "problemas", tema: "atomo", nivel: NIV[f.niv].n, acierto: ok, detalle: det }); } catch(e){} return; }
  try {
    var a = JSON.parse(localStorage.getItem("ttp_local") || "[]"); if (!Array.isArray(a)) a = [];
    a.push({ m: "problemas", t: "atomo", n: NIV[f.niv].n, a: ok, d: det, c: Date.now() });
    localStorage.setItem("ttp_local", JSON.stringify(a.slice(-300)));
  } catch(e){}
}

/* ---------- pantalla ---------- */
var css = document.createElement("style");
css.textContent =
  ".ttpc{--c1:var(--bg-card,var(--card));--c2:var(--bg-card-2,var(--card2));--in:var(--bg-input,var(--bg));--mu:var(--text-muted,var(--muted));--okc:var(--ok,#22c55e);--erc:var(--err,#ef4444);color:var(--text)}" +
  "@media (prefers-color-scheme:light){.ttpc{--okc:var(--ok,#15803d);--erc:var(--err,#b91c1c)}}" +
  ".ttpc *{box-sizing:border-box}.ttpc-niv,.ttpc-act,.ttpc-tec{display:flex;flex-wrap:wrap;gap:8px;margin:10px 0;align-items:center}" +
  ".ttpc button{font:inherit;font-weight:700;font-size:.9rem;min-height:40px;padding:8px 15px;border-radius:10px;border:1px solid var(--border);background:var(--c2);color:var(--text);cursor:pointer}" +
  ".ttpc button:hover{border-color:var(--accent)}.ttpc button:focus-visible,.ttpc input:focus-visible{outline:2px solid var(--accent);outline-offset:1px}" +
  ".ttpc .ttpc-niv button{border-radius:999px;font-size:.85rem}.ttpc .ttpc-niv button[aria-pressed=true]{background:linear-gradient(90deg,#22d3ee,#a78bfa);color:#06122b;border-color:transparent}" +
  ".ttpc .ttpc-ok{background:linear-gradient(135deg,#15803d,#047857);color:#fff;border-color:transparent}.ttpc .ttpc-new{background:linear-gradient(135deg,#0369a1,#4f46e5);color:#fff;border-color:transparent}" +
  ".ttpc-d{color:var(--mu);font-size:.9rem;margin:6px 0}.ttpc-sc{margin-left:auto;color:var(--mu);font-size:.9rem}" +
  ".ttpc-q{border:1px solid var(--border);border-radius:12px;background:var(--c1);padding:14px 16px}.ttpc-e{font-size:1.15rem;margin:0 0 12px}.ttpc-e b{font-size:1.5rem}" +
  ".ttpc label{display:block;font-weight:700;font-size:.9rem;margin-bottom:4px}.ttpc input{height:44px;font:inherit;font-size:17px;border-radius:8px;border:1px solid var(--mu);background:var(--in);color:var(--text);padding:4px 10px;width:100%}" +
  ".ttpc-v{min-height:1.7em;font-size:1.15rem;font-weight:700;margin:6px 0 0;color:var(--accent);overflow-wrap:anywhere}.ttpc .ttpc-tec{gap:6px;margin:8px 0 0}.ttpc .ttpc-tec button{min-height:38px;min-width:42px;padding:6px 8px;font-size:.88rem}" +
  ".ttpc-c{display:flex;flex-wrap:wrap;gap:14px;margin-top:14px;align-items:flex-end}.ttpc-c>div{flex:0 1 170px}.ttpc-c>div.ttpc-cj{flex:1 1 100%}.ttpc input.b{border:2px solid var(--okc)}.ttpc input.m{border:2px solid var(--erc)}" +
  ".ttpc-o{display:flex;gap:0;align-items:center}.ttpc .ttpc-o button{width:48px;height:48px;padding:0;border-radius:0;margin-left:-1px;border:1px solid var(--mu);background:var(--in);font-size:1.25rem;letter-spacing:-2px}.ttpc-o b{margin-right:10px;font-size:1.1rem}.ttpc .ttpc-o.b button{border-color:var(--okc)}.ttpc .ttpc-o.m button{border-color:var(--erc)}" +
  ".ttpc-fb{margin-top:12px}.ttpc-fb p{margin:0 0 8px;font-weight:700}.ttpc-fb ul{margin:0;padding:0;list-style:none}.ttpc-fb li{border-left:3px solid var(--erc);background:var(--c2);padding:8px 12px;border-radius:0 8px 8px 0;margin:6px 0;line-height:1.55;font-size:.95rem}.ttpc-fb li.s{border-left-color:var(--okc);overflow-wrap:anywhere}" +
  ".ttpc-op{display:flex;flex-wrap:wrap;gap:8px}.ttpc-l{font-weight:700;font-size:.9rem;margin-bottom:6px}.ttpc .ttpc-op button[aria-pressed=true]{border:2px solid var(--accent)}.ttpc .ttpc-op button.b{border:2px solid var(--okc)}.ttpc .ttpc-op button.m{border:2px solid var(--erc)}.ttpc-e.q{line-height:1.6}.ttpc-e.q b{font-size:1.25rem}.ttpc-print li{margin:0 0 6pt;color:#000;break-inside:avoid}.ttpc-print .hueco li{padding-bottom:34pt}" +
  "@media (max-width:640px){.ttpc-c>div{flex:1 1 42%}.ttpc-act button{flex:1 1 40%}.ttpc-sc{flex:1 1 100%;margin:0}.ttpc-q{padding:12px}}" +
  ".ttpc-print{display:none}@media print{body.ttpc-imp{background:#fff!important}body.ttpc-imp>*:not(.ttpc-print){display:none!important}body.ttpc-imp:before,body.ttpc-imp:after{display:none!important}" +
  "body.ttpc-imp .ttpc-print{display:block;color:#000;font-family:Arial,sans-serif;font-size:10.5pt}.ttpc-print h1{font-size:15pt;margin:0 0 4pt;color:#000;background:none;-webkit-text-fill-color:#000}.ttpc-print p{margin:0 0 8pt;color:#000}.ttpc-print table{width:100%;border-collapse:collapse}.ttpc-print th,.ttpc-print td{border:1px solid #000;padding:0 4pt;height:32pt;text-align:center;vertical-align:middle;color:#000;background:#fff}.ttpc-print th{background:#eee;height:24pt}.ttpc-print .w{width:50%;text-align:left}.ttpc-print td:first-child{white-space:nowrap}.ttpc-print section+section{break-before:page}}";
document.head.appendChild(css);

var E = { niv: 0, modo: 0, f: null, v: {}, est: {}, fin: false, int: 0, ok: 0, tot: 0, nota: "", pis: [], cont: false }, caja = null;
function esc(s){ return String(s).replace(/[&<>"']/g, function(c){ return { "&":"&amp;", "<":"&lt;", ">":"&gt;", "\"":"&quot;", "'":"&#39;" }[c]; }); }
function esQ(){ return E.niv > 1 && (E.modo === 1 || !!NIV[E.niv].q); }
function nueva(){
  var a = E.f, g = 0, f; if (esQ()) do { f = crearQ(E.niv); } while (a && a.det === f.det && g++ < 20); else do { f = crear(E.niv); } while (a && a.Z === f.Z && a.q === f.q && g++ < 20);
  E.f = f; E.v = {}; E.est = {}; E.fin = false; E.int = 0; E.nota = ""; E.pis = []; E.cont = false;
  if (f.k && f.k.indexOf("caja") >= 0) E.v.caja = hund(0, ORB[f.r.sub[1]]);
}
function bonito(t){ return esc(t).replace(/(\d)\s*([spdf])\s*\^?(\d{1,2})(?=\s|$|\d[spdf])\s*/gi, function(_, n, l, e){ return n + l.toLowerCase() + sup(e) + " "; }); }
function teclas(niv){
  var s = niv === 0 ? MOE.slice(0, 6) : niv === 1 ? MOE.slice(0, 9) : niv === 2 ? MOE.slice(0, 12) : MOE.slice(3, 15);
  return (niv > 1 ? ["[Ar]", "[Kr]", "[Xe]"] : []).concat(s).map(function(k){ return '<button type="button" data-t="' + k + '">' + k + "</button>"; }).join("");
}
function campo(k){
  var e = E.est[k], cl = e === true ? ' class="b"' : e === false ? ' class="m"' : "", dis = E.fin || e === true ? " disabled" : "";
  if (k === "cfg") return '<div><label for="ttpc-cfg">' + ETQ.cfg + '</label><input id="ttpc-cfg" data-k="cfg"' + cl + dis + ' type="text" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" placeholder="Por ejemplo: 1s2 2s2 2p4" value="' + esc(E.v.cfg || "") + '"><div class="ttpc-v" aria-hidden="true">' + bonito(E.v.cfg || "") + "</div>" + (dis ? "" : '<div class="ttpc-tec" role="group" aria-label="Insertar subnivel">' + teclas(E.niv) + "</div>") + "</div>";
  if (k === "caja") return '<div class="ttpc-cj"><label>Coloca los electrones de ' + (E.fin || E.est.cfg === true ? "" : "la subcapa ") + E.f.r.sub + " (toca cada orbital)</label><div class=\"ttpc-o" + (e === true ? " b" : e === false ? " m" : "") + '"><b>' + E.f.r.sub + "</b>" + E.v.caja.map(function(x, i){ return '<button type="button" data-o="' + i + '"' + dis + ' aria-label="Orbital ' + (i + 1) + ": " + (x === 2 ? "dos electrones" : x ? "un electrón" : "vacío") + '">' + ["", "↑", "↑↓"][x] + "</button>"; }).join("") + "</div></div>";
  return '<div><label for="ttpc-' + k + '">' + ETQ[k] + '</label><input id="ttpc-' + k + '" data-k="' + k + '"' + cl + dis + ' type="text" autocomplete="off" autocorrect="off" spellcheck="false" maxlength="2"' + (k === "sim" ? ' autocapitalize="words"' : ' inputmode="numeric"') + ' value="' + esc(E.v[k] || "") + '"></div>';
}
function enunciado(f){
  if (f.inv) return f.q ? "¿Qué elemento forma un ion de carga " + signo(f.q) + " con esta configuración?<br><b>" + corta(f.c) + "</b>" : "¿Qué átomo neutro tiene esta configuración?<br><b>" + corta(f.c) + "</b>";
  return (f.q ? "Ion " : "") + "<b>" + especie(f.Z, f.q) + "</b> · " + NOM[f.Z - 1].toLowerCase() + ", Z = " + f.Z;
}
function pinta(){
  if (!caja) return; var f = E.f, otros = f.cu ? [] : f.k.filter(function(k){ return k !== "cfg"; });
  caja.className = "ttpc";
  caja.innerHTML = '<div class="ttpc-niv" role="group" aria-label="Curso">' + NIV.map(function(n, i){ return '<button type="button" data-niv="' + i + '" aria-pressed="' + (i === E.niv) + '">' + n.t + "</button>"; }).join("") + "</div>" +
    '<p class="ttpc-d">' + (f.cu ? QD[E.niv] : NIV[E.niv].d) + "</p>" + (E.niv > 1 && !NIV[E.niv].q ? '<div class="ttpc-niv" role="group" aria-label="Tipo de ejercicio">' + ["Configuración", "Números cuánticos"].map(function(t, i){ return '<button type="button" data-modo="' + i + '" aria-pressed="' + (i === E.modo) + '">' + t + "</button>"; }).join("") + "</div>" : "") +
    (f.cu ? '<div class="ttpc-q"><p class="ttpc-e q">' + f.e + '</p><div class="ttpc-c">' + f.c.map(function(_, i){ return campoQ(f, i); }).join("") + "</div></div>" : '<div class="ttpc-q"><p class="ttpc-e">' + enunciado(f) + "</p>" + (f.inv ? "" : campo("cfg")) + '<div class="ttpc-c">' + otros.map(campo).join("") + "</div></div>") +
    '<div class="ttpc-act">' + (E.fin ? '<button type="button" class="ttpc-new" data-a="new">Siguiente</button>' : '<button type="button" class="ttpc-ok" data-a="ok">Comprobar</button><button type="button" data-a="ver">Ver solución</button><button type="button" data-a="new">' + (f.cu ? "Otro" : "Otra") + "</button>") +
    '<button type="button" data-a="imp">🖨️ Ficha para imprimir</button><span class="ttpc-sc">A la primera: <b>' + E.ok + "</b> de " + E.tot + "</span></div>" +
    '<div class="ttpc-fb" aria-live="polite">' + (E.nota ? "<p>" + E.nota + "</p>" : "") + (E.pis.length || E.fin ? "<ul>" + E.pis.map(function(p){ return "<li>" + p + "</li>"; }).join("") + (E.fin ? '<li class="s">' + (f.cu ? f.s : solucion(f)) + "</li>" : "") + "</ul>" : "") + "</div>";
}
function recoge(){ caja.querySelectorAll("input[data-k]").forEach(function(x){ E.v[x.dataset.k] = x.value; }); }
function comprobar(){
  if (E.f.cu) return comprobarQ();
  recoge(); var f = E.f, falta = [], mal = [];
  f.k.forEach(function(k){ var b = ver(f, k, k === "caja" ? E.v.caja : E.v[k] || ""); if (b === null) falta.push(k); else { E.est[k] = b; if (!b) mal.push(k); } });
  E.pis = [];
  if (falta.length === f.k.length){ E.nota = "Escribe tu respuesta para comprobarla."; pinta(); return; }
  if (f.k.indexOf("cfg") >= 0 && E.est.cfg === false && leer(E.v.cfg).mal){ E.est.cfg = null; E.nota = "Revisa cómo lo has escrito:"; E.pis = [esc(leer(E.v.cfg).mal)]; pinta(); return; }
  if (falta.length && !mal.length){ E.nota = "¡Bien! Te falta: " + falta.map(function(k){ return ETQ[k].toLowerCase(); }).join(", ") + "."; pinta(); return; }
  E.int++;
  if (!E.cont){ E.cont = true; E.tot++; if (!mal.length) E.ok++; apunta(f, !mal.length); evento("configuracion-comprobar"); }
  if (!mal.length){ E.fin = true; E.nota = E.int === 1 ? "¡Correcto! 🎉" : "¡Ahora sí! Bien corregido."; }
  else if (E.int >= 3){ E.fin = true; E.nota = "Esta era difícil. Así se hace:"; }
  else { E.nota = "Casi. Corrige lo que está en rojo y vuelve a comprobar:"; E.pis = mal.map(function(k){ return "<b>" + (k === "caja" ? "Orbitales " + f.r.sub : ETQ[k]) + ":</b> " + esc(pista(f, k, k === "caja" ? E.v.caja : E.v[k])); }); }
  pinta();
}
function verSol(){ recoge(); var f = E.f; E.fin = true; E.pis = []; E.nota = "Solución:"; if (f.cu){ f.c.forEach(function(c, i){ if (E.est["q" + i] !== true){ E.est["q" + i] = null; E.v["q" + i] = c.v; } }); pinta(); return; } f.k.forEach(function(k){ if (E.est[k] === true) return; E.est[k] = null; E.v[k] = k === "cfg" ? texto(f.c) : k === "caja" ? hund(f.r.caja, ORB[f.r.sub[1]]) : String(f.r[k]); }); pinta(); }
function hoja(niv, n){ var r = [], vis = {}, g = 0; while (r.length < n && g++ < 400){ var f = crear(niv, true), id = f.Z + "/" + f.q; if (vis[id]) continue; vis[id] = 1; r.push(f); } return r; }
var PC = [["capa"], ["tot", "grupo", "periodo"], ["grupo", "periodo", "desap"], ["grupo", "periodo", "desap"]];
function imprimir(){
  var v = document.querySelector(".ttpc-print"); if (v) v.remove();
  var q = esQ(), fs = q ? [] : hoja(E.niv, 10), d = document.createElement("div"); d.className = "ttpc-print";
  function tab(sol){ return "<table><tr><th>Átomo o ion</th><th class=\"w\">Configuración electrónica</th>" + PC[E.niv].map(function(k){ return "<th>" + (k === "tot" ? "Electrones" : k === "capa" ? "e⁻ en la última capa" : k === "desap" ? "e⁻ desapareados" : ETQ[k]) + "</th>"; }).join("") + "</tr>" + fs.map(function(f){ return "<tr><td><b>" + especie(f.Z, f.q) + "</b> (Z = " + f.Z + ')</td><td class="w">' + (sol ? (E.niv > 1 ? corta(f.c) : texto(f.c)) : "") + "</td>" + PC[E.niv].map(function(k){ return "<td>" + (sol ? f.r[k] : "") + "</td>"; }).join("") + "</tr>"; }).join("") + "</table>"; }
  d.innerHTML = q ? imprimirQ() : "<section><h1>Configuración electrónica · " + NIV[E.niv].t + "</h1><p>Nombre: ______________________________ &nbsp; Curso: __________ &nbsp; Fecha: __________</p><p>Completa la tabla." + (E.niv ? " En los iones, indica el grupo y el periodo del elemento." : "") + "</p>" + tab(false) + "<p style=\"margin-top:8pt\">tutablaperiodica.com/configuracion-electronica</p></section><section><h1>Soluciones</h1>" + tab(true) + "</section>";
  document.body.appendChild(d); document.body.classList.add("ttpc-imp"); evento(q ? "cuanticos-imprimir" : "configuracion-imprimir");
  function fin(){ document.body.classList.remove("ttpc-imp"); window.removeEventListener("afterprint", fin); }
  window.addEventListener("afterprint", fin); window.print();
}
function montar(el){
  if (!E.f) nueva();
  caja = el; pinta(); if (el.__ttpc) return; el.__ttpc = true;
  el.addEventListener("mousedown", function(e){ if (e.target.closest("[data-t]")) e.preventDefault(); });
  el.addEventListener("input", function(e){ if (e.target.id === "ttpc-cfg") el.querySelector(".ttpc-v").innerHTML = bonito(e.target.value); });
  el.addEventListener("click", function(e){
    var b = e.target.closest("button"); if (!b || !el.contains(b)) return;
    if (b.dataset.niv != null){ E.niv = +b.dataset.niv; E.f = null; nueva(); pinta(); }
    else if (b.dataset.modo != null){ E.modo = +b.dataset.modo; E.f = null; nueva(); pinta(); }
    else if (b.dataset.q != null){ recoge(); var qi = b.dataset.q, qj = b.dataset.j; E.v["q" + qi] = E.f.c[qi].op[qj]; E.est["q" + qi] = null; pinta(); var qb = el.querySelector('[data-q="' + qi + '"][data-j="' + qj + '"]'); if (qb) qb.focus(); }
    else if (b.dataset.t){
      var i = el.querySelector("#ttpc-cfg"), p = document.activeElement === i ? i.selectionStart : i.value.length, a = i.value.slice(0, p), x = (a && !/\s$/.test(a) ? " " : "") + b.dataset.t + (b.dataset.t[0] === "[" ? " " : "");
      i.value = a + x + i.value.slice(p); i.focus(); i.setSelectionRange(p + x.length, p + x.length); el.querySelector(".ttpc-v").innerHTML = bonito(i.value);
    }
    else if (b.dataset.o != null){ recoge(); var o = +b.dataset.o; E.v.caja[o] = (E.v.caja[o] + 1) % 3; E.est.caja = null; pinta(); var n = el.querySelector('[data-o="' + o + '"]'); if (n) n.focus(); }
    else if (b.dataset.a === "ok") comprobar();
    else if (b.dataset.a === "ver") verSol();
    else if (b.dataset.a === "new"){ nueva(); pinta(); var y = el.querySelector("input"); if (y && window.matchMedia && matchMedia("(pointer:fine)").matches) y.focus(); }
    else if (b.dataset.a === "imp"){ recoge(); imprimir(); }
  });
  el.addEventListener("keydown", function(e){
    if (e.key !== "Enter" || !e.target.dataset.k) return; e.preventDefault();
    var l = Array.prototype.slice.call(el.querySelectorAll("input[data-k]:not([disabled])")), s = l[l.indexOf(e.target) + 1]; if (s && !s.value) s.focus(); else comprobar();
  });
}

/* página propia */
var suelto = document.getElementById("ttpc");
if (suelto) montar(suelto);
/* portada: apartado de «Extra de estudio» (particulas.js vuelve a mostrar el filtro de nivel en los demás apartados) */
var chip = document.querySelector('#extra-subtab-filters [data-subtab="configuracion"]'), cont = document.getElementById("extra-content"), nivs = document.getElementById("extra-level-filters");
if (chip && cont){
  document.querySelectorAll("#extra-subtab-filters .chip-btn").forEach(function(b){
    b.addEventListener("click", function(){
      if (b !== chip){ if (nivs && b.dataset.subtab !== "particulas") nivs.style.display = ""; if (caja){ try { recoge(); } catch(e){} } return; }
      if (nivs) nivs.style.display = "none";
      cont.innerHTML = '<div class="section-title" style="font-size:1rem;">Configuración electrónica</div><div></div><p class="ttpc-d muted"><a href="/configuracion-electronica/" style="color:var(--accent)">Ver la explicación con ejemplos resueltos</a></p>';
      montar(cont.children[1]);
    });
  });
  var ir = function(){
    if (decodeURIComponent(location.hash.slice(1)) !== "configuracion-electronica") return;
    var t = document.querySelector('.tab-btn[data-tab="extra"]'); if (t) t.click();
    chip.click(); setTimeout(function(){ var p = document.getElementById("panel-extra"); if (p) p.scrollIntoView({ behavior: "smooth", block: "start" }); }, 60);
  };
  window.addEventListener("hashchange", ir); ir();
}
window.TTP_config = { Q: Q, QN: QN, crearQ: crearQ, SIM: SIM, NIV: NIV, config: config, atomo: atomo, llenar: llenar, texto: texto, corta: corta, grupo: grupo, periodo: periodo, desap: desap, capa: capa, crear: crear, montarEj: montarEj, leer: leer, diag: diag, ver: ver, pista: pista, solucion: solucion, hund: hund, total: total, especie: especie };
})();
