/* Tu Tabla Periódica · Problemas de estequiometría (/estequiometria/). Necesita problemas-tema.js. */
(function(){
"use strict";
var T = window.TTP_tema, num = T.num, resul = T.resul, az = T.az, cad = T.cadena;
/* masas atómicas redondeadas, como en los exámenes */
var MA = { H: 1, C: 12, N: 14, O: 16, Na: 23, Mg: 24.3, Al: 27, S: 32, Cl: 35.5, K: 39.1, Ca: 40.1, Fe: 55.8, Zn: 65.4, Ag: 107.9, I: 126.9, Pb: 207.2 };
var NOM = { "N₂": "nitrógeno", "H₂": "hidrógeno", "NH₃": "amoniaco", "O₂": "oxígeno", "H₂O": "agua", "CH₄": "metano", "CO₂": "dióxido de carbono", "C₃H₈": "propano", "C₄H₁₀": "butano", "C₂H₆O": "etanol", "C₆H₁₂O₆": "glucosa", "Fe": "hierro", "Fe₂O₃": "óxido de hierro(III)", "Mg": "magnesio", "MgO": "óxido de magnesio", "Al": "aluminio", "Al₂O₃": "óxido de aluminio", "Cl₂": "cloro", "AlCl₃": "cloruro de aluminio", "CO": "monóxido de carbono", "CaCO₃": "carbonato de calcio", "CaO": "óxido de calcio", "KClO₃": "clorato de potasio", "KCl": "cloruro de potasio", "H₂O₂": "peróxido de hidrógeno", "Zn": "cinc", "HCl": "ácido clorhídrico", "ZnCl₂": "cloruro de cinc", "MgCl₂": "cloruro de magnesio", "CaCl₂": "cloruro de calcio", "H₂SO₄": "ácido sulfúrico", "Al₂(SO₄)₃": "sulfato de aluminio", "NaOH": "hidróxido de sodio", "Na₂SO₄": "sulfato de sodio", "NaCl": "cloruro de sodio", "AgNO₃": "nitrato de plata", "AgCl": "cloruro de plata", "NaNO₃": "nitrato de sodio", "Pb(NO₃)₂": "nitrato de plomo(II)", "KI": "yoduro de potasio", "PbI₂": "yoduro de plomo(II)", "KNO₃": "nitrato de potasio", "SO₂": "dióxido de azufre", "SO₃": "trióxido de azufre", "NO": "monóxido de nitrógeno", "FeS₂": "disulfuro de hierro", "ZnS": "sulfuro de cinc", "ZnO": "óxido de cinc", "NaHCO₃": "hidrogenocarbonato de sodio", "Na₂CO₃": "carbonato de sodio" };
/* verbo: q quemar, o oxidar, d descomponer, r reaccionar · l: vale para reactivo limitante · producto principal: para rendimiento */
var RX = [["N₂ + 3 H₂ → 2 NH₃","r","l","NH₃"],["CH₄ + 2 O₂ → CO₂ + 2 H₂O","q"],["C₃H₈ + 5 O₂ → 3 CO₂ + 4 H₂O","q"],["2 C₄H₁₀ + 13 O₂ → 8 CO₂ + 10 H₂O","q"],["C₂H₆O + 3 O₂ → 2 CO₂ + 3 H₂O","q"],["C₆H₁₂O₆ + 6 O₂ → 6 CO₂ + 6 H₂O","o"],["2 H₂ + O₂ → 2 H₂O","q","l"],["4 Fe + 3 O₂ → 2 Fe₂O₃","o","l"],["2 Mg + O₂ → 2 MgO","q","l"],["4 Al + 3 O₂ → 2 Al₂O₃","o","l"],["2 Al + 3 Cl₂ → 2 AlCl₃","r","l","AlCl₃"],["Fe₂O₃ + 3 CO → 2 Fe + 3 CO₂","r","l","Fe"],["Fe₂O₃ + 2 Al → 2 Fe + Al₂O₃","r","l","Fe"],["CaCO₃ → CaO + CO₂","d","","CaO"],["2 KClO₃ → 2 KCl + 3 O₂","d"],["2 H₂O₂ → 2 H₂O + O₂","d"],["2 NaHCO₃ → Na₂CO₃ + CO₂ + H₂O","d","","Na₂CO₃"],["Zn + 2 HCl → ZnCl₂ + H₂","r"],["Mg + 2 HCl → MgCl₂ + H₂","r"],["2 Al + 6 HCl → 2 AlCl₃ + 3 H₂","r"],["CaCO₃ + 2 HCl → CaCl₂ + CO₂ + H₂O","r"],["2 Al + 3 H₂SO₄ → Al₂(SO₄)₃ + 3 H₂","r"],["2 NaOH + H₂SO₄ → Na₂SO₄ + 2 H₂O","r"],["NaOH + HCl → NaCl + H₂O","r"],["NaCl + AgNO₃ → AgCl + NaNO₃","r","l","AgCl"],["Pb(NO₃)₂ + 2 KI → PbI₂ + 2 KNO₃","r","l","PbI₂"],["2 SO₂ + O₂ → 2 SO₃","o","l","SO₃"],["4 NH₃ + 5 O₂ → 4 NO + 6 H₂O","o","l","NO"],["4 FeS₂ + 11 O₂ → 2 Fe₂O₃ + 8 SO₂","o"],["2 ZnS + 3 O₂ → 2 ZnO + 2 SO₂","o","l","ZnO"]].map(function(x){
  function lado(s){ return s.split(" + ").map(function(t){ var p = t.split(" "); return p[1] ? { c: +p[0], f: p[1] } : { c: 1, f: p[0] }; }); }
  var s = x[0].split(" → "); return { eq: x[0], v: x[1], l: x[2], s: x[3], r: lado(s[0]), p: lado(s[1]) };
});
var GAS = "N₂ H₂ NH₃ O₂ CH₄ CO₂ C₃H₈ C₄H₁₀ CO Cl₂ SO₂ NO".split(" "), DIS = ["HCl", "H₂SO₄", "NaOH", "AgNO₃", "KI"];
var MIN = { "CaCO₃": "caliza", "Fe₂O₃": "hematites", "FeS₂": "pirita", "ZnS": "blenda", "Zn": "cinc comercial", "Al": "chatarra de aluminio" };
var VERBO = { q: "Se queman ", o: "Se oxidan ", d: "Se descomponen por completo ", r: "Se hacen reaccionar " };
/* átomos de una fórmula y masa molar */
function atomos(f){
  var r = {}, s = f.replace(/[₀-₉]/g, function(c){ return "₀₁₂₃₄₅₆₇₈₉".indexOf(c); }).replace(/\((\w+)\)(\d+)/g, function(_, g, n){ return g.replace(/([A-Z][a-z]?)(\d*)/g, function(_, e, k){ return e + (k || 1) * n; }); });
  s.replace(/([A-Z][a-z]?)(\d*)/g, function(_, e, k){ r[e] = (r[e] || 0) + +(k || 1); }); return r;
}
function M(f){ var a = atomos(f), t = 0, e; for (e in a) t += a[e] * MA[e]; return Math.round(t * 10) / 10; }
function verbo(x, f){ return f === "O₂" ? VERBO.r : VERBO[x.v]; }
function de(f){ return NOM[f] + " (" + f + ")"; }
function es(l, f){ return l.indexOf(f) >= 0; }
function r3(x){ return +x.toPrecision(3); }
var GR = [2, 4, 5, 6, 8, 10, 12, 15, 18, 20, 25, 30, 35, 40, 45, 50, 60, 75, 80, 90, 100, 120, 150, 180, 200, 250, 300, 400, 500], LI = [2, 2.8, 4.48, 5, 5.6, 8, 10, 11.2, 15, 20, 25, 30, 44.8, 50, 67.2, 80, 100], ML = [20, 25, 40, 50, 75, 100, 150, 200, 250, 400, 500], CO = [0.1, 0.2, 0.25, 0.5, 1, 1.5, 2, 3, 6];
function masas(l){ var v = [], a; l.forEach(function(f){ for (a in atomos(f)) if (!es(v, a)) v.push(a); }); return "Masas atómicas: " + Object.keys(MA).filter(function(e){ return es(v, e); }).map(function(e){ return e + " = " + num(MA[e]); }).join("; "); }
function molar(f){ return "M(" + f + ") = " + num(M(f)) + " g/mol"; }
/* cantidad de una sustancia: k = n (mol), g (gramos), N (gas en condiciones normales), P (gas a P y T), D (disolución) */
function cant(S, k, x){
  var o = { f: S.f, c: S.c, k: k, x: x };
  if (k === "P"){ o.t = az([15, 20, 25, 27, 30, 40, 50, 80]); o.P = az([0.9, 0.95, 1.2, 1.5, 2, 2.5]); o.T = o.t + 273; }
  if (k === "D") o.m = az(CO);
  return o;
}
var Vm = 22.4, Rg = 0.082;
function aMol(o){ return o.k === "n" ? o.x : o.k === "g" ? o.x / M(o.f) : o.k === "N" ? o.x / Vm : o.k === "P" ? o.P * o.x / (Rg * o.T) : o.x / 1000 * o.m; }
function deMol(o, n){ return o.k === "n" ? n : o.k === "g" ? n * M(o.f) : o.k === "N" ? n * Vm : o.k === "P" ? n * Rg * o.T / o.P : n / o.m * 1000; }
var UN = { n: "mol", g: "g", N: "L", P: "L", D: "mL" };
function medido(o){ return o.k === "N" ? "en condiciones normales" : "a " + o.t + " °C y " + num(o.P) + " atm"; }
function texto(o){ return num(o.x) + " " + UN[o.k] + (o.k === "D" ? " de una disolución " + num(o.m) + " M" : "") + " de " + de(o.f) + (o.k === "N" || o.k === "P" ? ", medidos " + medido(o) + "," : ""); }
function pregunta(o, falta){ var v = falta ? (o.k === "n" ? " hacen falta" : " hace falta") : o.k === "n" ? " se obtienen" : " se obtiene"; return (o.k === "n" ? "¿Cuántos moles de " + de(o.f) : o.k === "g" ? "¿Qué masa de " + de(o.f) : o.k === "D" ? "¿Qué volumen de una disolución " + num(o.m) + " M de " + de(o.f) : "¿Qué volumen de " + de(o.f) + ", medido " + medido(o) + ",") + v + "?"; }
function datos(l){ var g = [], d = [], h = {}; l.forEach(function(o){ if (o.k === "g" && !es(g, o.f)) g.push(o.f); if (o.k === "N") h.N = 1; if (o.k === "P") h.P = 1; }); if (g.length) d.push(masas(g)); if (h.N) d.push("en condiciones normales (0 °C y 1 atm), 1 mol de gas ocupa 22,4 L"); if (h.P) d.push("R = 0,082 atm·L/(mol·K)"); return d; }
/* pasos de A a B. fA: fracción que reacciona de A (pureza); fB: rendimiento */
function camino(A, B, fA, fB){
  var s = [], a = A.f, b = B.f, ini, fs = [], n = aMol(A), nB, R, u = UN[B.k] + (B.k === "D" ? " de disolución" : " de " + b), g = [];
  if (A.k === "g") g.push(molar(a)); if (B.k === "g" && b !== a) g.push(molar(b)); if (g.length) s.push(g.join(" · "));
  if (A.k === "P"){ s.push("Moles de " + a + ": T = " + A.t + " + 273 = " + A.T + " K. n = P·V/(R·T) = " + num(A.P) + "·" + num(A.x) + "/(0,082·" + A.T + ") " + resul(n, 4) + " mol"); ini = [+n.toPrecision(4), "mol " + a]; }
  else if (A.k === "D"){ ini = [A.x / 1000, "L dis."]; fs.push([[A.m, "mol " + a], [1, "L dis."]]); }
  else { ini = [A.x, UN[A.k] + " " + (fA ? "muestra" : a)]; if (fA) fs.push([[fA, "g " + a], [100, "g muestra"]]); if (A.k === "g") fs.push([[1, "mol " + a], [M(a), "g " + a]]); if (A.k === "N") fs.push([[1, "mol " + a], [Vm, "L " + a]]); }
  fs.push([[B.c, "mol " + b], [A.c, "mol " + a]]); nB = n * (fA || 100) / 100 * B.c / A.c * (fB || 100) / 100; R = deMol(B, nB);
  if (B.k === "g") fs.push([[M(b), "g " + b], [1, "mol " + b]]); if (B.k === "N") fs.push([[Vm, "L " + b], [1, "mol " + b]]); if (B.k === "D") fs.push([[1000, "mL dis."], [B.m, "mol " + b]]);
  if (fB) fs.push([[fB, UN[B.k] + " reales"], [100, UN[B.k] + " teóricos"]]);
  s.push(B.k === "P" ? cad(ini, fs, nB, "mol de " + b, 4) : cad(ini, fs, R, u));
  if (B.k === "P") s.push("Volumen: T = " + B.t + " + 273 = " + B.T + " K. V = n·R·T/P = " + num(nB, 4) + "·0,082·" + B.T + "/" + num(B.P) + " " + resul(R) + " L de " + b);
  return { s: s, n: n, nB: nB, R: R };
}
/* errores típicos */
function fallos(A, B, c){
  var r = [], R = c.R, k = A.c / B.c;
  if (k !== 1) r.push([R * k, "No has usado los coeficientes de la ecuación: " + A.c + " mol de " + A.f + " equivalen a " + B.c + " mol de " + B.f + "."], [R * k * k, "La proporción está al revés: por cada " + A.c + " mol de " + A.f + " hay " + B.c + " mol de " + B.f + "."]);
  if (A.k === "g" && B.k === "g") r.push([A.x / k, "Los coeficientes indican moles, no gramos. Pasa primero los gramos a moles."], [A.x, "La masa no es la misma: pasa a moles, usa los coeficientes y vuelve a gramos."]);
  if (A.k === "g") r.push([R * M(A.f) * M(A.f), "Para pasar de gramos a moles se divide entre la masa molar."], [deMol(B, A.x / k), "Has usado los gramos como si fueran moles. Divide antes entre la masa molar."]);
  if (B.k !== "n") r.push([c.nB, "Esos son los moles de " + B.f + ". Falta pasarlos a " + UN[B.k] + "."]);
  [A, B].forEach(function(o){ if (o.k === "P"){ var i = o === A ? -1 : 1; r.push([R * Math.pow(o.t / o.T, i), "La temperatura tiene que ir en kelvin: T = " + o.t + " + 273 = " + o.T + " K."], [R * Math.pow(Vm * o.P / (Rg * o.T), i), "22,4 L/mol solo vale en condiciones normales. Aquí usa P·V = n·R·T."]); } });
  return r;
}
var PISTA = { n: "", g: "Pasa los gramos a moles con la masa molar. ", N: "Pasa los litros a moles: 1 mol son 22,4 L. ", P: "Calcula los moles con P·V = n·R·T y la temperatura en kelvin. ", D: "Calcula los moles con la molaridad: n = M·V, con el volumen en litros. " }, PIS2 = { n: "", g: " Después, pasa los moles a gramos.", N: " Después, pasa los moles a litros: 1 mol son 22,4 L.", P: " Después, calcula el volumen con P·V = n·R·T.", D: " Después, calcula el volumen con la molaridad." };
function prop(A, B){ return "En la ecuación, <b>" + A.c + " mol de " + A.f + "</b> equivalen a <b>" + B.c + " mol de " + B.f + "</b>."; }
function parr(l){ return l.map(function(x){ return x.charAt(0) === "<" && x.indexOf("<div") === 0 ? x : "<p>" + x + "</p>"; }).join(""); }
function f(x, q, dt, R, u, s, pista, err, det){ return { eq: x.eq, q: q, datos: dt, R: R, u: u, sol: parr(s), pista: "<p>" + pista + "</p>", err: err, det: det + " · " + x.eq }; }
function valores(k){ return k === "n" ? [0.5, 1.5, 2, 2.5, 3, 4, 5, 6, 8, 10] : k === "g" ? GR : k === "D" ? ML : LI; }
/* repite hasta que las cantidades sean razonables */
function busca(g){ for (var i = 0; i < 4000; i++){ var r = g(); if (r && r.R >= 0.05 && r.R < 5000) return r; } throw new Error("sin problema"); }
function resto(x, a, b){ var o = x.r.filter(function(s){ return s.f !== a && s.f !== b; }); return o.length ? " con " + o.map(function(s){ return NOM[s.f]; }).join(" y ") + " en exceso" : ""; }
/* problema directo: kA → kB */
function directo(kA, kB, det, filtro){
  return busca(function(){
    var x = az(RX), ida = Math.random() < 0.6, dA = ida ? az(x.r) : az(x.p), B = ida ? az(x.p.concat(x.r)) : az(x.r), A, c, q;
    function vale(s, k){ return (k !== "N" && k !== "P" || es(GAS, s.f)) && (k !== "D" || es(DIS, s.f) && es(x.r.map(function(r){ return r.f; }), s.f)) && (k !== "g" || !es(DIS.slice(0, 2), s.f)); }
    if (dA.f === B.f || !vale(dA, kA) || !vale(B, kB) || filtro && !filtro(x)) return;
    A = cant(dA, kA, az(valores(kA))); B = cant(B, kB); c = camino(A, B); if (c.n < 0.004 || c.n > 12) return;
    var rB = x.r.some(function(s){ return s.f === B.f; });
    q = ida ? verbo(x, A.f) + texto(A) + (rB ? "" : resto(x, A.f)) + ". " + pregunta(B, rB) : "Se quieren obtener " + texto(A).replace(/,$/, "") + ". " + pregunta(B, true);
    return f(x, q.replace(",.", "."), datos([A, B]), c.R, UN[B.k], c.s, PISTA[kA] + prop(A, B) + PIS2[kB], fallos(A, B, c), det);
  });
}
var G = {
  /* moléculas con números enteros */
  mole: function(){ return busca(function(){
    var x = az(RX), l = x.r.concat(x.p), A = az(l), B = az(l), k = az([2, 3, 4, 5, 6, 10, 20, 50]), R = k * B.c, rA = es(x.r, A), rB = es(x.r, B); if (A === B || es(["Fe₂O₃", "MgO", "CaO", "Al₂O₃"], A.f) || l.some(function(s){ return !es(GAS, s.f) && s.f !== "H₂O" && s.f !== "C₂H₆O" && s.f !== "H₂O₂" && s.f !== "C₆H₁₂O₆"; }) || !rA && !rB) return;
    return f(x, (rA ? "Reaccionan " : "Se quieren obtener ") + k * A.c + " moléculas de " + de(A.f) + ". ¿Cuántas moléculas de " + de(B.f) + (rB ? " hacen falta?" : " se forman?"), [], R, "moléculas", ["La ecuación indica que " + A.c + (A.c > 1 ? " moléculas" : " molécula") + " de " + A.f + (A.c > 1 ? " equivalen" : " equivale") + " a " + B.c + " de " + B.f + ".", cad([k * A.c, "moléculas " + A.f], [[[B.c, "moléculas " + B.f], [A.c, "moléculas " + A.f]]], R, "moléculas de " + B.f)], "Los coeficientes indican la proporción: " + A.c + " de " + A.f + " por cada " + B.c + " de " + B.f + ".", A.c === B.c ? [] : [[k * A.c, "No has usado los coeficientes: la proporción es de " + A.c + " a " + B.c + "."], [k * A.c * A.c / B.c, "La proporción está al revés."]], "moléculas");
  }); },
  /* conservación de la masa */
  lav: function(){ return busca(function(){
    var x = az(RX), l = x.r.concat(x.p), i = Math.floor(Math.random() * l.length), xi = az([0.1, 0.2, 0.25, 0.5, 1, 2]), m = l.map(function(s){ return Math.round(xi * s.c * M(s.f) * 10) / 10; }), nr = x.r.length, a = 0, b = 0;
    if (l.length < 3 || l.length > 4 || es(DIS.slice(0, 2), l[i].f)) return;
    l.forEach(function(s, j){ if (j !== i){ if (j < nr) a += m[j]; else b += m[j]; } }); var R = Math.round((i < nr ? b - a : a - b) * 10) / 10; if (R < 0.5 || !T.cerca(R, xi * l[i].c * M(l[i].f), 0.04)) return;
    function lis(p, q){ return l.map(function(s, j){ return j >= p && j < q && j !== i ? num(m[j]) + " g de " + de(s.f) : ""; }).filter(Boolean); }
    var r = lis(0, nr), p = lis(nr, l.length), SR = l.slice(0, nr).map(function(s, j){ return j === i ? "x" : num(m[j]); }).join(" + "), SP = l.slice(nr).map(function(s, j){ return j + nr === i ? "x" : num(m[j + nr]); }).join(" + ");
    var q = i < nr ? (r.length ? "Reaccionan por completo " + r.join(" y ") + " con " + de(l[i].f) : "Se descompone una cantidad de " + de(l[i].f)) + " y se forman " + p.join(" y ") + ". ¿Qué masa de " + NOM[l[i].f] + " ha reaccionado?" : (r.length > 1 ? "Reaccionan por completo " : "Se descomponen por completo ") + r.join(" y ") + (p.length ? " y se forman " + p.join(" y ") : "") + ". ¿Qué masa de " + de(l[i].f) + " se forma" + (p.length ? " además" : "") + "?";
    return f(x, q, [], R, "g", ["Ley de conservación de la masa: masa de los reactivos = masa de los productos.", SR + " = " + SP + ", así que x " + resul(R) + " g de " + l[i].f], "La masa total no cambia: suma los gramos de los reactivos e iguálalos a la suma de los productos.", [[a + b, "Has sumado todo. La masa de los reactivos es igual a la de los productos: despeja la que falta."]], "conservación de la masa");
  }); },
  mol: function(){ return directo("n", "n", "mol a mol"); },
  mm: function(){ return directo.apply(null, az([["n", "g"], ["g", "n"]]).concat("mol y masa")); },
  masa: function(){ return directo("g", "g", "masa a masa"); },
  gas: function(){ return directo.apply(null, az([["g", "N"], ["g", "N"], ["N", "g"]]).concat("volumen en condiciones normales")); },
  gpt: function(){ return directo.apply(null, az([["g", "P"], ["g", "P"], ["P", "g"]]).concat("volumen con P y T")); },
  dis: function(){ return directo.apply(null, az([["g", "D"], ["D", "g"], ["D", "D"], ["D", "N"]]).concat("disoluciones")); },
  lim: function(sob, ren){ return busca(function(){
    var x = az(RX.filter(function(x){ return x.l && (!ren || x.s); })), A = cant(x.r[0], "g", az(GR)), B = cant(x.r[1], "g", az(GR)), P = cant(ren ? x.p.filter(function(s){ return s.f === x.s; })[0] : az(x.p), "g"), nA = aMol(A), nB = aMol(B), k = nA / A.c / (nB / B.c), L, X, c, d, e, y, R, s, q, err;
    if (k > 0.8 && k < 1.25 || k < 0.25 || k > 4 || nA > 12 || nB > 12 || nA < 0.02 || nB < 0.02) return;
    L = k < 1 ? A : B; X = k < 1 ? B : A; y = aMol(L) * X.c / L.c;
    s = [molar(A.f) + " · " + molar(B.f), "Moles que hay: " + num(A.x) + "/" + num(M(A.f)) + " " + resul(nA, 4) + " mol de " + A.f + " y " + num(B.x) + "/" + num(M(B.f)) + " " + resul(nB, 4) + " mol de " + B.f + ".", "Para gastar todo el " + L.f + " hacen falta " + num(aMol(L), 4) + "·" + X.c + "/" + L.c + " " + resul(y, 4) + " mol de " + X.f + ", y hay " + num(aMol(X), 4) + ". Sobra " + X.f + ": el reactivo limitante es <b>" + L.f + "</b>."];
    q = "Se hacen reaccionar " + texto(A) + " con " + texto(B) + ". ";
    if (sob){ R = (aMol(X) - y) * M(X.f); s.push("Sobran " + num(aMol(X), 4) + " − " + num(y, 4) + " " + resul(aMol(X) - y, 4) + " mol de " + X.f + ", que son " + num(aMol(X) - y, 4) + "·" + num(M(X.f)) + " " + resul(R) + " g."); q += "¿Qué masa del reactivo en exceso queda sin reaccionar?"; err = [[y * M(X.f), "Esa es la masa que reacciona. Réstala de la que había al principio."], [Math.abs(A.x - B.x), "No se pueden restar las masas de los dos reactivos: compara los moles con los coeficientes."], [aMol(X) - y, "Esos son los moles que sobran. Falta pasarlos a gramos."]]; }
    else { d = ren ? az([60, 70, 75, 80, 85, 90, 95]) : 0; c = camino(L, P, 0, d); e = camino(X, P, 0, d); R = c.R; s = s.concat(c.s.slice(c.s.length - 1)); s.splice(3, 0, molar(P.f) + (d ? ". Se calcula con el limitante y se aplica el rendimiento:" : ". Se calcula siempre con el limitante:")); q += (d ? "El rendimiento es del " + d + " %. " : "") + pregunta(P); err = [[e.R, "Has calculado con " + X.f + ", que está en exceso. Usa el reactivo limitante."], [c.R + e.R, "No se suman: solo cuenta lo que produce el reactivo limitante."]].concat(d ? [[R / d * 100, "Esa es la masa teórica. Falta aplicar el rendimiento del " + d + " %."], [R / d / d * 1e4, "El rendimiento se multiplica: se obtiene menos de lo teórico."]] : [], fallos(L, P, c)); }
    var o = f(x, q, [masas([A.f, B.f, P.f].slice(0, sob ? 2 : 3))], R, "g", s, "Pasa las dos masas a moles y divide cada una entre su coeficiente. El menor resultado es el del <b>reactivo limitante</b>. " + (sob ? "Calcula cuánto reacciona del otro y réstalo." : "Con él se calcula el producto." + (ren ? " Al final, multiplica por el rendimiento." : "")), err, sob ? "reactivo en exceso" : ren ? "limitante y rendimiento" : "reactivo limitante");
    o.op = [A.f, B.f]; o.opr = k < 1 ? 0 : 1; o.opq = "¿Cuál es el reactivo limitante?"; o.opm = "<b>Limitante:</b> no es " + X.f + ". Divide los moles de cada reactivo entre su coeficiente: limita el que dé el número más pequeño."; return o;
  }); },
  sob: function(){ return G.lim(true); }, lren: function(){ return G.lim(false, true); },
  ren: function(){ return busca(function(){
    var x = az(RX.filter(function(x){ return x.s; })), P = cant(x.p.filter(function(s){ return s.f === x.s; })[0], "g"), A = cant(az(x.r), "g", az(GR)), d = az([55, 60, 65, 70, 75, 80, 85, 90, 95]), t = camino(A, P), c, m; if (t.n > 12 || t.n < 0.03) return;
    if (Math.random() < 0.5){ c = camino(A, P, 0, d); return f(x, verbo(x, A.f).replace(" por completo", "") + texto(A) + resto(x, A.f) + ". Si el rendimiento es del " + d + " %, ¿qué masa de " + de(P.f) + " se obtiene?", datos([A, P]), c.R, "g", c.s, "Calcula la masa teórica con la ecuación y multiplícala por " + d + "/100.", [[t.R, "Esa es la masa teórica. Falta aplicar el rendimiento del " + d + " %."], [t.R / d * 100, "El rendimiento se multiplica: se obtiene menos de lo teórico."]].concat(fallos(A, P, c)), "rendimiento"); }
    m = r3(t.R * d / 100 * (0.98 + Math.random() * 0.04)); if (m >= t.R) return; c = m / t.R * 100;
    return f(x, verbo(x, A.f).replace(" por completo", "") + texto(A) + resto(x, A.f) + " y se obtienen " + num(m) + " g de " + de(P.f) + ". ¿Cuál es el rendimiento de la reacción?", datos([A, P]), c, "%", t.s.concat("Rendimiento = masa real/masa teórica·100 = " + num(m) + "/" + num(t.R, 4) + "·100 " + resul(c) + " %"), "Calcula la masa de " + P.f + " que se obtendría si reaccionara todo. El rendimiento es la masa real entre la teórica, por 100.", [[1e4 / c, "Has dividido al revés: es la masa real entre la teórica."], [m / A.x * 100, "Se compara con la masa teórica de producto, no con la del reactivo."], [100 - c, "Ese es el porcentaje que se pierde."]], "rendimiento");
  }); },
  pur: function(comb){ return busca(function(){
    var x = az(RX.filter(function(x){ return MIN[x.r[0].f] && x.v !== "r" || /^(CaCO₃|Zn|2 Al) \+ .*H/.test(x.eq) || /^Fe₂O₃ \+ 3/.test(x.eq); })), S = x.r[0], z = az([60, 65, 70, 75, 80, 85, 90, 92, 95]), A = cant(S, "g", az(GR)), D = x.r.filter(function(s){ return es(DIS, s.f); })[0], B, c, p, m, t, q = MIN[S.f]; if (S.f === "Al" && x.r[1].f === "O₂") return;
    if (comb && D && Math.random() < 0.5) B = cant(D, "D"); else B = cant(az(x.p.filter(function(s){ return comb ? es(GAS, s.f) : s.f !== "H₂O"; })) || S, comb ? "P" : "g"); if (B.f === S.f) return;
    if (comb || Math.random() < 0.5){ c = camino(A, B, z); t = camino(A, B); if (t.n > 12 || t.n < 0.02) return;
      return f(x, "Se tratan " + num(A.x) + " g de " + q + " con un " + z + " % en masa de " + de(S.f) + ". Las impurezas no reaccionan. " + pregunta(B, B.k === "D"), datos([A, B]), c.R, UN[B.k], c.s, "Solo reacciona el " + S.f + ": calcula primero cuántos gramos hay en la muestra. " + prop(S, B) + PIS2[B.k], [[t.R, "Has contado toda la muestra como " + S.f + ". Solo lo es el " + z + " %."], [t.R / z * 100, "La pureza se multiplica: hay menos " + S.f + " que muestra."]].concat(fallos(A, B, c)), comb ? "pureza y " + (B.k === "D" ? "disoluciones" : "gases") : "pureza"); }
    t = camino(A, B); if (t.n > 12 || t.n < 0.02) return; m = r3(t.R * z / 100); if (m >= t.R) return; B.x = m; p = camino(B, A); c = p.R / A.x * 100;
    return f(x, "Al tratar " + num(A.x) + " g de " + q + " se obtienen " + num(m) + " g de " + de(B.f) + ". ¿Qué porcentaje en masa de " + de(S.f) + " tiene la muestra?", datos([B, A]), c, "%", p.s.concat("Pureza = masa de " + S.f + "/masa de la muestra·100 = " + num(p.R, 4) + "/" + num(A.x) + "·100 " + resul(c) + " %"), "Calcula hacia atrás: con la masa de " + B.f + " halla cuántos gramos de " + S.f + " han reaccionado y divídelos entre la masa de la muestra.", [[m / A.x * 100, "Has dividido la masa de producto entre la de muestra. Calcula antes los gramos de " + S.f + "."], [p.R, "Esos son los gramos de " + S.f + ". Falta dividirlos entre la muestra y multiplicar por 100."], [1e4 / c, "Has dividido al revés."], [100 - c, "Ese es el porcentaje de impurezas."]], "pureza");
  }); },
  com: function(){ return G.pur(true); }
};
var NIV = [
  { t: "3.º ESO", h: "3-eso", n: "1", d: "Qué dicen los coeficientes y conservación de la masa.", k: ["mole", "lav"] },
  { t: "4.º ESO", h: "4-eso", n: "2", d: "Moles, gramos y litros de gas en condiciones normales.", k: ["mol", "mm", "masa", "gas"] },
  { t: "1.º Bachillerato", h: "1-bachillerato", n: "3", d: "Gases a cualquier presión y temperatura, disoluciones, reactivo limitante, rendimiento y pureza.", k: ["masa", "gpt", "dis", "lim", "ren", "pur"] },
  { t: "2.º Bach. y Universidad", h: "2-bachillerato", n: "4", d: "Varias dificultades en el mismo problema.", k: ["dis", "sob", "lren", "com"] }
];
var TIPOS = { mole: "Moléculas", lav: "Conservación de la masa", mol: "Mol a mol", mm: "Mol y gramos", masa: "Gramos a gramos", gas: "Gases (C. N.)", gpt: "Gases con P y T", dis: "Disoluciones", lim: "Reactivo limitante", ren: "Rendimiento", pur: "Pureza", sob: "Reactivo en exceso", lren: "Limitante y rendimiento", com: "Pureza con gases o disoluciones" };
T.estequiometria = { G: G, NIV: NIV, TIPOS: TIPOS, RX: RX, M: M, atomos: atomos, NOM: NOM };
T.iniciar({ id: "estequiometria", tit: "Estequiometría", tema: "mol", el: "ttpe", niv: NIV, tipos: TIPOS, crear: function(n, k){ return G[k](); } });
})();
