/* Tu Tabla Periódica · Factores de conversión por cursos (2.º ESO a Universidad): cambios a la unidad que se pide o al Sistema Internacional,
   con pistas, solución con los factores tachados y ficha para imprimir. Incluye la tabla de magnitudes y unidades del SI.
   Funciona en la portada (Extra de estudio) y en /factores-de-conversion/ (elemento #ttpf). */
(function(){
"use strict";
var PI = Math.PI;
/* ---------- equivalencias: [a, unidad, b, unidad] significa a · unidad = b · unidad ---------- */
var EQ = [
  [1,"km",1000,"m"],[1,"hm",100,"m"],[1,"dam",10,"m"],[1,"m",10,"dm"],[1,"m",100,"cm"],[1,"m",1000,"mm"],[1,"cm",10,"mm"],[1,"m",1e6,"µm"],[1,"m",1e9,"nm"],[1,"m",1e10,"Å"],[1,"nm",10,"Å"],[1,"µm",1000,"nm"],
  [1,"kg",1000,"g"],[1,"hg",100,"g"],[1,"g",10,"dg"],[1,"g",100,"cg"],[1,"g",1000,"mg"],[1,"g",1e6,"µg"],[1,"t",1000,"kg"],
  [1,"min",60,"s"],[1,"h",60,"min"],[1,"h",3600,"s"],[1,"día",24,"h"],[1,"año",365,"días"],[1,"s",1000,"ms"],
  [1,"km²",1e6,"m²"],[1,"m²",100,"dm²"],[1,"m²",1e4,"cm²"],[1,"m²",1e6,"mm²"],[1,"cm²",100,"mm²"],[1,"ha",1e4,"m²"],[1,"km²",100,"ha"],
  [1,"m³",1000,"dm³"],[1,"m³",1e6,"cm³"],[1,"dm³",1000,"cm³"],[1,"m³",1000,"L"],[1,"L",1,"dm³"],[1,"mL",1,"cm³"],[1,"L",1000,"mL"],[1,"L",100,"cL"],[1,"hL",100,"L"],[1,"L",1000,"cm³"],[1,"m³",1e6,"mL"],[1,"cL",10,"mL"],[1,"dm³",1000,"mL"],
  [1,"kN",1000,"N"],[1,"bar",1e5,"Pa"],[1,"hPa",100,"Pa"],[1,"kPa",1000,"Pa"],[1,"kJ",1000,"J"],[1,"kcal",1000,"cal"],[1,"kW",1000,"W"],[1,"MHz",1e6,"Hz"],
  [1,"C",1e6,"µC"],[1,"C",1e9,"nC"],[1,"A",1000,"mA"],[1,"kV",1000,"V"],[1,"V",1000,"mV"],[1,"F",1e12,"pF"],[1,"F",1e6,"µF"],[1,"T",1000,"mT"],[1,"mol",1000,"mmol"],[1,"S",1000,"mS"],[1,"keV",1000,"eV"],[1,"MeV",1e6,"eV"],[1,"K",1,"°C","*"],
  /* las que llevan "*" se dan como dato */
  [1,"atm",101325,"Pa","*"],[1,"atm",760,"mmHg","*"],[1,"cal",4.18,"J","*"],[1,"kWh",3.6e6,"J","*"],[1,"kp",9.8,"N","*"],[1,"CV",735.5,"W","*"],
  [1,"rev",2 * PI,"rad","*"],[180,"°",PI,"rad","*"],[1,"mol",6.022e23,"moléculas","*"],
  [1,"eV",1.602e-19,"J","*"],[1,"u",1.661e-27,"kg","*"],[1,"e",1.602e-19,"C","*"],[1,"T",1e4,"G","*"],
  [1,"N",1e5,"dyn","*"],[1,"PaS",10,"P","*"],[1,"PaS",1000,"cP","*"],[1,"psi",6895,"Pa","*"],[1,"BTU",1055,"J","*"],[1,"lb",0.4536,"kg","*"],[1,"ft³",0.02832,"m³","*"],[1,"D",3.336e-30,"Cm","*"],[1,"mi",1609,"m","*"]
];
var SIMB = { PaS: "Pa·s", Cm: "C·m" }; /* unidades compuestas que se tratan como una sola */
function sb(u){ return SIMB[u] || u; }
function cant(n, u, t){ var x = sb(n !== 1 && (u === "día" || u === "año") ? u + "s" : u); return (typeof n === "number" ? num(n) : n) + (u === "°" ? "" : " ") + (t ? "<s>" + x + "</s>" : x); }
var IGUAL = { "días": "día", "años": "año", "molécula": "moléculas" };
function nodo(u){ return IGUAL[u] || u; }
var POT = {}; ["km²","ha","m²","dm²","cm²","mm²"].forEach(function(u){ POT[u] = 2; }); ["m³","dm³","cm³"].forEach(function(u){ POT[u] = 3; });

/* camino más corto entre dos unidades: devuelve los factores [arriba, unidad, abajo, unidad, dato] */
function camino(a, b, extra){
  a = nodo(a); b = nodo(b); var lista = (extra || []).concat(EQ), cola = [a], de = {}, i, x; de[a] = 0;
  while (cola.length && !(b in de)){
    x = cola.shift();
    for (i = 0; i < lista.length; i++){
      var q = lista[i], p = nodo(q[1]), r = nodo(q[3]);
      if (p === x && !(r in de)){ de[r] = [p, [q[2], r, q[0], p, q]]; cola.push(r); }
      else if (r === x && !(p in de)){ de[p] = [r, [q[0], p, q[2], r, q]]; cola.push(p); }
    }
  }
  if (!(b in de)) throw new Error("Sin camino: " + a + " → " + b);
  var c = []; while (de[b]){ c.unshift(de[b][1]); b = de[b][0]; } return c;
}
/* "kcal/(h·m²·°C)=X" → { p: [{u, e}], t: texto que se muestra } */
function partes(s){
  var k = s.split("="), d = k[0].split("/"), p = [];
  function mete(t, g){ t.replace(/[()]/g, "").split("·").forEach(function(x){ var m = x.split("^"); p.push({ u: m[0], e: g * (+m[1] || 1) }); }); }
  mete(d[0], 1); if (d[1]) mete(d[1], -1);
  function lim(t){ return t.replace(/\^2/g, "²").replace(/PaS/g, "Pa·s").replace(/Cm(?![a-z])/g, "C·m"); }
  return { p: p, t: lim(k[1] || k[0]), c: lim(k[0]), alias: !!k[1] };
}

/* ---------- unidades del SI y unidades que se ofrecen como opción ---------- */
var SI = {
  "m": ["km","cm","dm"], "kg": ["g","mg","t"], "s": ["min","h","ms"], "m²": ["cm²","m","m³"], "m³": ["L","dm³","m²"], "m/s": ["km/h","m/min","cm/s"],
  "kg/m³": ["g/cm³","g/m³","kg/L"], "Pa": ["atm","bar","N"], "J": ["cal","kJ","W"], "W": ["CV","kW","J"], "N": ["kg","kp","Pa"], "Hz": ["s","kHz","rpm"], "rad": ["°","rev","m"],
  "rad/s": ["rev/min","°/s","m/s"], "m/s²": ["m/s","km/h²","N"], "mol/m³": ["mol/L","g/L","mol/kg"], "J/(kg·K)": ["cal/(g·°C)","J/K","J/(g·K)"], "kg/mol": ["g/mol","mol/kg","kg/m³"],
  "J/kg": ["kcal/kg","J/g","J/(kg·K)"], "m³/s": ["L/min","L/s","m²/s"], "mol": ["g","mmol","kg"], "C": ["µC","A","V"], "T": ["mT","G","N"], "V/m": ["kV/cm","V","V·m"], "F": ["pF","C","V"],
  "J/mol": ["kcal/mol","kJ/mol","J/kg"], "mol/(m³·s)": ["mol/(L·min)","mol/(L·s)","mol/s"], "Pa·s": ["cP","Pa","Pa/s"], "J/(mol·K)": ["atm·L/(mol·K)","J/K","kJ/(mol·K)"],
  "W/(m²·K)": ["kcal/(h·m²·°C)","W/(m·K)","J/(m²·K)"], "W/(m·K)": ["cal/(s·cm·°C)","W/(m²·K)","J/(m·K)"], "C·m": ["D","C/m","C"], "m³/(mol·s)": ["L/(mol·s)","m³/mol","mol/(m³·s)"],
  "N/m": ["dyn/cm","N·m","Pa"], "S/m": ["mS/cm","S","Ω·m"], "kg/(m³·s)": ["mg/(L·h)","kg/s","g/(L·s)"]
};

/* ---------- cursos ----------
   Cada ejercicio: [frase con {x}, valores, unidad de partida, unidad final, dato propio, texto del dato]
   valores: [mínimo, máximo, decimales] o [mínimo, máximo, decimales, exponente de 10] o { l: [lista] } */
var H2O = [[18.02,"g",1,"mol"]], M_H2O = "M(H₂O) = 18,02 g/mol";
var NIV = [
  { t: "2.º ESO", n: "1", d: "Un solo cambio: longitud, masa, capacidad y tiempo.", e: [
    ["Una mesa mide {x} de largo.",[0.8,2.5,2],"m","cm"],["Una hormiga mide {x}.",[0.3,1.4,1],"cm","mm"],["Un pasillo mide {x}.",[5,30,0],"m","dm"],["Un paseo tiene {x} de largo.",[150,950,-1],"m","km"],
    ["Una botella contiene {x} de agua.",[0.5,2.5,2],"L","mL"],["Una lata tiene {x} de refresco.",[20,50,0],"cL","L"],["Un vaso contiene {x} de leche.",[150,350,-1],"mL","cL"],["Un barril contiene {x} de aceite.",[1.5,6,1],"hL","L"],
    ["Una película dura {x}.",{ l: [1.5,1.6,1.7,1.8,1.9,2.1,2.2,2.5,2.7] },"h","min"],["Un partido dura {x}.",{ l: [30,45,72,84,90,96,105,120] },"min","h"],["Unas vacaciones duran {x}.",[2,15,0],"días","h"],
    ["Una bolsa de naranjas pesa {x}.",[0.8,3.5,2],"kg","g"],["Un comprimido lleva {x} de medicamento.",[0.1,0.9,2],"g","mg"],["Una carta pesa {x}.",[12,48,0],"g","cg"],
    ["Una carrera popular tiene {x}.",[2,15,1],"km","m"],["Un bolígrafo mide {x}.",[12,17,1],"cm","m"],["Un tornillo mide {x}.",[8,60,0],"mm","m"],["Un campo de fútbol mide {x} de largo.",[0.9,1.2,2],"hm","m"],["Una cuerda mide {x}.",[1.5,8,1],"dam","m"],["Una estantería mide {x} de alto.",[12,25,0],"dm","m"],
    ["Un libro pesa {x}.",[250,950,-1],"g","kg"],["Un camión lleva {x} de arena.",[1.5,20,1],"t","kg"],["Una bolsa de jamón pesa {x}.",[1.5,5,1],"hg","kg"],
    ["El recreo dura {x}.",[20,40,0],"min","s"],["Una clase de laboratorio dura {x}.",{ l: [0.5,0.75,1.25,1.5,2,2.5] },"h","s"],["Una carrera de natación dura {x}.",[1.5,9.5,1],"min","s"]
  ] },
  { t: "3.º ESO", n: "1", d: "Superficies, volúmenes, velocidades, densidades y prefijos pequeños. Ojo: en superficies el factor va al cuadrado y en volúmenes, al cubo.", e: [
    ["Una habitación tiene {x} de superficie.",[8,30,1],"m²","cm²"],["Un sello ocupa {x}.",[3,12,1],"cm²","mm²"],["Un parque natural ocupa {x}.",[2,90,1],"km²","ha"],["Una finca ocupa {x}.",[25000,95000,-3],"m²","ha"],
    ["Una piscina contiene {x} de agua.",[20,90,0],"m³","L"],["Una caja ocupa {x}.",[0.02,0.9,2],"m³","dm³"],["Un cubo contiene {x} de agua.",[2,12,1],"L","cm³"],["Un cartón contiene {x}.",[0.2,1.5,2],"dm³","mL"],
    ["Un atleta corre a {x}.",[4,10,1],"m/s","km/h"],["Un tren circula a {x}.",[30,85,0],"m/s","km/h"],["Una bici va a {x}.",[12,36,0],"km/h","m/min"],["El hierro tiene una densidad de {x}.",[7800,7900,-1],"kg/m³","g/cm³"],["Un líquido tiene una densidad de {x}.",[790,1260,-1],"kg/m³","g/cm³"],
    ["Una hoja de papel ocupa {x}.",[300,650,0],"cm²","m²"],["Un municipio ocupa {x}.",[1.5,80,1],"km²","m²"],["Un campo de cultivo ocupa {x}.",[0.5,9,1],"ha","m²"],["Una baldosa ocupa {x}.",[4,25,1],"dm²","m²"],
    ["Un depósito contiene {x}.",[200,950,-1],"L","m³"],["Un dado ocupa {x}.",[1.5,8,1],"cm³","m³"],["Una jeringuilla contiene {x}.",[2,60,0],"mL","m³"],["Una mochila ocupa {x}.",[15,45,0],"dm³","m³"],
    ["Un coche circula a {x}.",{ l: [36,45,54,63,72,81,90,99,108,117,120] },"km/h","m/s"],["Un avión vuela a {x}.",[10,16,1],"km/min","m/s"],["Un caracol avanza a {x}.",[0.1,0.9,1],"cm/s","m/s"],
    ["El aluminio tiene una densidad de {x}.",{ l: [2.7] },"g/cm³","kg/m³"],["Un metal tiene una densidad de {x}.",[4,19,1],"g/cm³","kg/m³"],["Una disolución contiene {x} de sal.",[5,90,0],"g/L","kg/m³"],["Una bacteria mide {x}.",[1,9,1],"µm","m"],["Una pastilla lleva {x} de vitamina C.",[50,950,-1],"mg","kg"]
  ] },
  { t: "4.º ESO", n: "2", d: "Presión, energía, fuerza y potencia, además de unidades compuestas. Usa la notación científica cuando el número sea muy grande o muy pequeño.", e: [
    ["Un gas está a {x}.",[0.6,3.5,2],"atm","mmHg"],["En lo alto de una montaña la presión es de {x}.",[420,700,-1],"mmHg","atm"],["Un neumático está a {x}.",[200,320,-1],"kPa","atm"],["Un mapa del tiempo marca {x}.",[985,1035,0],"hPa","mmHg"],
    ["Una reacción desprende {x}.",[500,9500,-2],"J","cal"],["Un yogur aporta {x}.",[60,180,0],"kcal","kJ"],["Una lavadora consume {x}.",[0.6,2.5,1],"kWh","kJ"],["Un radiador ha gastado {x}.",[2,18,1,6],"J","kWh"],
    ["Una maleta pesa {x}.",[60,220,-1],"N","kp"],["El motor de una moto desarrolla {x}.",[8,75,0],"kW","CV"],["Un virus mide {x}.",[60,300,-1],"nm","µm"],["Un guepardo corre a {x}.",[25,31,1],"m/s","km/h"],
    ["Una bombona está a {x}.",[2,15,1],"atm","Pa"],["Un barómetro marca {x}.",[700,770,0],"mmHg","Pa"],["Una rueda de bici está a {x}.",[2.5,8,1],"bar","Pa"],["La presión atmosférica es de {x}.",[985,1035,0],"hPa","Pa"],
    ["Una barrita energética aporta {x}.",[90,250,-1],"kcal","J"],["Un frigorífico consume {x} al día.",[0.5,1.8,1],"kWh","J"],["Un motor tiene {x} de potencia.",[60,180,0],"CV","W"],
    ["Una persona pesa {x}.",[45,90,0],"kp","N"],["Una grúa levanta con una fuerza de {x}.",[2,45,1],"kN","N"],["La luz verde tiene una longitud de onda de {x}.",[500,560,0],"nm","m"],["Una emisora de radio emite a {x}.",[88,107,1],"MHz","Hz"],
    ["Un barco lleva una velocidad de {x}.",[20,65,0],"km/h","m/s"],["El mercurio tiene una densidad de {x}.",{ l: [13.6] },"g/cm³","kg/m³"],["Un suero contiene {x} de glucosa.",[5,50,0],"mg/mL","kg/m³"]
  ] },
  { t: "1.º Bach.", n: "3", d: "Mol, moléculas, concentración, densidad como factor, movimiento circular y calor específico. Casi siempre hay que encadenar varios factores.", e: [
    ["¿Qué cantidad de sustancia hay en {x} de agua?",[5,90,1],"g","mol",H2O,M_H2O],["¿Cuántas moléculas hay en {x} de agua?",[2,60,1],"g","moléculas",H2O,M_H2O],["Un recipiente contiene {x} de CO₂.",[0.1,4,2],"mol","moléculas"],["¿Qué cantidad de sustancia son {x} de O₂?",[1.2,9.8,1,23],"moléculas","mol"],
    ["¿Qué masa tienen {x} de etanol?",[20,95,0],"mL","g",[[1,"mL",0.79,"g"]],"d(etanol) = 0,79 g/mL"],["¿Qué volumen ocupan {x} de ácido sulfúrico puro?",[10,90,0],"g","mL",[[1,"mL",1.83,"g"]],"d(H₂SO₄) = 1,83 g/mL"],
    ["Una disolución de NaCl contiene {x}.",[2,60,1],"g/L","mol/L",[[58.44,"g",1,"mol"]],"M(NaCl) = 58,44 g/mol"],["Un agua contiene {x} de Ca²⁺.",[20,150,0],"mg/L","mol/L",[[40.08,"g",1,"mol"]],"M(Ca) = 40,08 g/mol"],["Una disolución de NaOH es {x}.",[0.05,2,2],"mol/L","g/L",[[40,"g",1,"mol"]],"M(NaOH) = 40,00 g/mol"],
    ["Un disco gira a {x}.",[2,40,1],"rad/s","rev/min"],["El calor específico de un metal es {x}.",[130,900,-1],"J/(kg·K)","cal/(g·°C)"],["Un grifo da un caudal de {x}.",[1,6,1,-4],"m³/s","L/min"],
    ["Una disolución tiene una concentración de {x}.",[0.05,3,2],"mol/L","mol/m³"],["Una lavadora centrifuga a {x}.",[600,1400,-2],"rev/min","rad/s"],["Un péndulo se separa {x} de la vertical.",[5,60,0],"°","rad"],["El calor específico de un líquido es {x}.",[0.3,1,2],"cal/(g·°C)","J/(kg·K)"],
    ["La masa molar de un compuesto es {x}.",[20,250,1],"g/mol","kg/mol"],["El calor latente de vaporización es {x}.",[90,540,0],"kcal/kg","J/kg"],["Una manguera echa {x}.",[8,30,0],"L/min","m³/s"],["Una estufa da {x}.",[300,1800,-1],"kcal/h","J/s=W"],
    ["Un coche acelera a razón de {x}.",[5,18,1],"km/(h·s)","m/(s·s)=m/s²"],["¿Qué masa tienen {x} de aceite?",[250,950,-1],"mL","kg",[[1,"mL",0.92,"g"]],"d(aceite) = 0,92 g/mL"],["¿Qué cantidad de sustancia hay en {x} de glucosa?",[100,950,-1],"mg","mol",[[180.16,"g",1,"mol"]],"M(C₆H₁₂O₆) = 180,16 g/mol"]
  ] },
  { t: "2.º Bach.", n: "3", d: "Unidades de la PAU: eV, u, nC, Å, atm·L, velocidad de reacción y campos. La notación científica es imprescindible.", e: [
    ["Un fotón tiene una energía de {x}.",[2,9.5,2,-19],"J","eV"],["La energía de un enlace es {x}.",[150,950,0],"kJ/mol","eV/molécula"],["Una entalpía de reacción vale {x}.",[50,900,0],"kJ/mol","kcal/mol"],["Un enlace mide {x}.",[0.074,0.27,3],"nm","Å"],
    ["Un gas realiza un trabajo de {x}.",[200,5000,-1],"Pa·m³=J","atm·L"],["Una esfera tiene una carga de {x}. ¿A cuántas cargas elementales equivale?",[1.5,9.5,1,-9],"C","e"],["Un imán crea un campo de {x}.",[0.02,1.5,2],"T","G"],["Un núcleo tiene una masa de {x}.",[1.7,39,1,-26],"kg","u"],["La velocidad de una reacción es {x}.",[1.2,9.5,1,-4],"mol/(L·s)","mmol/(L·min)"],
    ["La energía de ionización de un átomo es {x}.",[3.9,24.6,1],"eV","J"],["En una desintegración se liberan {x}.",[1,9,2],"MeV","J"],["Un fotón de rayos X tiene {x}.",[5,95,0],"keV","J"],["Una partícula tiene una carga de {x}.",[2,95,0],"nC","C"],["Un condensador almacena {x}.",[3,90,0],"µC","C"],
    ["El radio de un átomo es de {x}.",[0.5,2.6,2],"Å","m"],["Un isótopo tiene una masa de {x}.",[4,238,2],"u","kg"],["En una expansión, un gas realiza un trabajo de {x}.",[2,45,1],"atm·L","Pa·m³=J"],["La velocidad de una reacción es {x}.",[0.02,0.95,2],"mol/(L·min)","mol/(m³·s)"],
    ["El carbono-14 tiene un periodo de semidesintegración de {x}.",{ l: [5730] },"años","s"],["Un isótopo tiene un periodo de semidesintegración de {x}.",[2,90,1],"años","s"],["Una batería tiene una capacidad de {x}.",[1500,5000,-2],"mA·h","A·s=C"],["Una bobina crea un campo de {x}.",[2,90,1],"mT","T"],["Entre dos placas hay un campo de {x}.",[1,25,1],"kV/cm","V/m"],["Una entalpía de combustión vale {x}.",[60,700,0],"kcal/mol","J/mol"]
  ] },
  { t: "Universidad", n: "5", d: "Unidades compuestas, CGS y anglosajonas: viscosidad, coeficientes de transferencia, conductividad, constantes cinéticas y la constante R.", e: [
    ["Un coeficiente de transferencia de calor vale {x}.",[10,900,0],"J/(s·m²·K)=W/(m²·K)","kcal/(h·m²·°C)"],["La energía de activación es {x}.",[25,250,1],"kJ/mol","eV/molécula"],["Un reactor trabaja a {x}.",[150,900,-1],"kPa","psi"],["Un aceite tiene una densidad de {x}.",[780,960,0],"kg/m³","lb/ft³"],
    ["Un fluido tiene una viscosidad de {x}.",[1,90,1,-3],"PaS","cP"],["La entropía molar de una sustancia es {x}.",[60,300,1],"J/(mol·K)","cal/(mol·K)"],["Una reacción avanza a {x}.",[0.5,9.5,1],"mol/(m³·s)","mol/(L·min)"],["Un líquido tiene una tensión superficial de {x}.",[0.018,0.073,3],"N/m","dyn/cm"],["Una molécula tiene un momento dipolar de {x}.",[3.5,20,1,-30],"Cm","D"],["Un sólido tiene una conductividad térmica de {x}.",[15,400,0],"J/(s·m·K)=W/(m·K)","cal/(s·cm·°C)"],
    ["Una presión de vapor vale {x}.",[200,9500,-2],"dyn/cm²","N/m²=Pa"],["La glicerina tiene una viscosidad de {x}.",[900,1500,-1],"cP","PaS"],["La constante de los gases es {x}.",{ l: [0.08206] },"atm·L/(mol·K)","Pa·m³/(mol·K)=J/(mol·K)"],["Un coeficiente global de transmisión vale {x}.",[50,950,-1],"kcal/(h·m²·°C)","J/(s·m²·K)=W/(m²·K)"],
    ["Un disolvente tiene una densidad de {x}.",[42,99,1],"lb/ft³","kg/m³"],["Una caldera trabaja a {x}.",[30,450,0],"psi","Pa"],["Un quemador aporta {x}.",[800,9500,-2],"BTU","J"],["El agua tiene un momento dipolar de {x}.",{ l: [1.85] },"D","Cm"],["Una molécula tiene un momento dipolar de {x}.",[0.4,6,2],"D","Cm"],
    ["Una constante cinética de segundo orden vale {x}.",[0.02,9.5,2],"L/(mol·s)","m³/(mol·s)"],["Una tensión superficial vale {x}.",[18,73,1],"dyn/cm","N/m"],["Un material tiene una conductividad térmica de {x}.",[0.02,0.98,2],"cal/(s·cm·°C)","J/(s·m·K)=W/(m·K)"],["Una disolución tiene una conductividad eléctrica de {x}.",[0.5,60,1],"mS/cm","S/m"],["Un biorreactor consume oxígeno a {x}.",[20,450,0],"mg/(L·h)","kg/(m³·s)"],["Un tornado avanza a {x}.",[25,70,0],"mi/h","m/s"]
  ] }
];
NIV.forEach(function(N){ N.e.forEach(function(x){ x.si = !!SI[partes(x[3]).t]; }); });

/* ---------- números ---------- */
var SUP = "⁰¹²³⁴⁵⁶⁷⁸⁹";
function sup(n){ return String(n).replace("-", "⁻").replace(/\d/g, function(d){ return SUP[+d]; }); }
function cerca(a, b, t){ return Math.abs(a - b) <= (t || 1e-9) * Math.abs(b); }
function miles(s){ var p = s.split("."); if (p[0].length > 4) p[0] = p[0].replace(/\B(?=(\d{3})+$)/g, "\u00a0"); return p.join(","); }
function num(x, cif){
  if (x === PI) return "π"; if (x === 2 * PI) return "2π";
  var v = +x.toPrecision(cif || 7), a = Math.abs(v), e = Math.floor(Math.log10(a) + 1e-12);
  if (a >= 1e-3 && a < 1e6) return miles(String(v));
  var m = +(v / Math.pow(10, e)).toPrecision(cif || 7);
  return (m === 1 ? "" : String(m).replace(".", ",") + "·") + "10" + sup(e);
}
/* resultado: exacto si cabe en 5 cifras; si no, con 4 cifras y ≈ */
function resul(x){ var ex = cerca(+x.toPrecision(5), x, 1e-10); return { s: ex ? "=" : "≈", n: num(x, ex ? 5 : 4) }; }
/* lee lo que se escribe: 1,5·10^-3 · 1.5e-3 · 0,0015 · 20 000. Devuelve las lecturas posibles */
function leer(t){
  var x = String(t).replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹]+|⁻/g, function(d){ return d === "⁻" ? "^-" : "^" + d.replace(/./g, function(c){ return SUP.indexOf(c); }); }).replace(/\^-\^/g, "^-").replace(/[−–]/g, "-").replace(/[\s\u00a0]/g, "").replace(/[≈=]/g, "");
  if (!x) return null;
  var e = 0, b = x;
  var c = x.match(/^([+-]?[\d.,]+)[·*x×]10(?:\^\(?([+-]?\d+)\)?|([+-]\d+))$/i) || x.match(/^([+-]?[\d.,]+)e([+-]?\d+)$/i), s = x.match(/^([+-]?)10\^\(?([+-]?\d+)\)?$/);
  if (c){ b = c[1]; e = +(c[2] || c[3]); } else if (s){ b = s[1] + "1"; e = +s[2]; } else if (!/^[+-]?[\d.,]+$/.test(x)) return { mal: 1 };
  var r = [], dudoso = false;
  if (/^[+-]?\d{1,3}(\.\d{3})+$/.test(b)){ r.push(+b.replace(/\./g, "")); if (b.split(".").length === 2){ r.push(+b); dudoso = true; } }
  else if (/^[+-]?\d{1,3}(\.\d{3})+,\d+$/.test(b)) r.push(+b.replace(/\./g, "").replace(",", "."));
  else if (/^[+-]?(\d+([.,]\d*)?|[.,]\d+)$/.test(b)) r.push(+b.replace(",", "."));
  else return { mal: 1 };
  r = r.map(function(v){ return v * Math.pow(10, e); });
  return r.every(isFinite) ? { v: r, dudoso: dudoso } : { mal: 1 };
}

/* ---------- ejercicio ---------- */
function az(a){ return a[Math.floor(Math.random() * a.length)]; }
function valor(v){
  if (v.l) return az(v.l);
  var p = Math.pow(10, v[2]), x = Math.round((v[0] + Math.random() * (v[1] - v[0])) * p) / p;
  return +((x || v[0]) * Math.pow(10, v[3] || 0)).toPrecision(8);
}
function montarEj(niv, x, si, v){
  var a = partes(x[2]), b = partes(x[3]), f = { niv: niv, x: x, si: si, v: v == null ? valor(x[1]) : v, a: a, b: b, fs: [] };
  a.p.forEach(function(p, i){ camino(p.u, b.p[i].u, x[4]).forEach(function(q){ f.fs.push({ i: i, e: p.e, q: q, r: q[0] / q[2] }); }); });
  f.R = f.fs.reduce(function(t, k){ return t * Math.pow(k.r, k.e); }, f.v);
  f.datos = x[5] ? [x[5]] : []; var vis = {};
  f.fs.forEach(function(k){ var q = k.q[4]; if (q[4] !== "*" || vis[q[1] + q[3]]) return; vis[q[1] + q[3]] = 1; f.datos.push(q[1] === "K" ? "una variación de 1 K es igual que una de 1 °C" : cant(q[0], q[1]) + " = " + cant(q[2], q[3])); });
  if (si) f.op = [b.t].concat(SI[b.t]).map(function(u){ return [Math.random(), u]; }).sort(function(p, q){ return p[0] - q[0]; }).map(function(p){ return p[1]; });
  return f;
}
function crear(niv, modo){
  var si = modo === 2 ? Math.random() < 0.5 : modo === 1;
  return montarEj(niv, az(NIV[niv].e.filter(function(x){ return x.si === si; })), si);
}
function bien(f, r){ return r.v.some(function(v){ return cerca(v, f.R, 0.006); }); }
/* qué ha fallado */
function diag(f, r){
  var R = f.R, V = f.v, hay = function(y){ return r.v.some(function(v){ return cerca(v, y, 0.006); }) && !cerca(y, R, 0.006); };
  if (r.v.every(function(v){ return v < 0; })) return "El resultado no puede ser negativo: al cambiar de unidad la cantidad es la misma. Revisa si el signo va en el exponente.";
  if (r.v.some(function(v){ return cerca(v, R, 0.04); })) return "Estás muy cerca: es cuestión de redondeo. Opera con todas las cifras y da el resultado con 3 cifras significativas.";
  var k, i, m, grupos = {};
  f.fs.forEach(function(s){ (grupos[s.i] = grupos[s.i] || []).push(s); });
  /* superficies y volúmenes con el factor de longitud */
  for (i = 0; i < f.fs.length; i++){
    k = f.fs[i]; m = POT[k.q[1]] && POT[k.q[1]] === POT[k.q[3]] && k.q[1] !== "ha" && k.q[3] !== "ha" ? POT[k.q[1]] : 0;
    if (m) for (var j = 1; j < m; j++) if (hay(R / Math.pow(k.r, k.e * (m - j) / m))) return "Has usado el factor de longitud. " + (m === 2 ? "En una superficie, el factor va al cuadrado" : "En un volumen, el factor va al cubo") + ": " + num(k.q[2]) + " " + k.q[3] + " = " + num(k.q[0]) + " " + k.q[1] + ".";
  }
  if (hay(V)) return "Has dejado el mismo número, pero la unidad cambia. Multiplica por el factor de conversión.";
  if (hay(V * V / R)) return "Has puesto " + (f.fs.length > 1 ? "los factores" : "el factor") + " al revés. La unidad que quieres quitar va en el lado contrario de la fracción para que se tache.";
  for (i in grupos){
    m = grupos[i].reduce(function(t, s){ return t * Math.pow(s.r, s.e); }, 1);
    var de = sb(f.a.p[i].u), aa = sb(f.b.p[i].u);
    if (hay(R / m)) return "Te falta pasar " + de + " a " + aa + ". Cada unidad que cambia necesita su factor.";
    if (hay(R / m / m)) return "El factor de " + de + " a " + aa + " está al revés: " + (f.a.p[i].e < 0 ? de + " está en el denominador, así que en el factor va arriba." : de + " está en el numerador, así que en el factor va abajo.");
  }
  for (i = 0; i < f.fs.length; i++){ k = f.fs[i]; m = Math.pow(k.r, k.e); if (hay(R / m) || hay(R / m / m)) return "Revisa este paso: " + cant(k.q[2], k.q[3]) + " = " + cant(k.q[0], k.q[1]) + "."; }
  for (i = 0; i < r.v.length; i++){ m = Math.log10(r.v[i] / R); if (r.v[i] > 0 && Math.abs(m - Math.round(m)) < 0.0027) return "Las cifras están bien, pero la potencia de diez no: te sale " + num(Math.pow(10, Math.abs(Math.round(m)))) + " veces más " + (m > 0 ? "grande" : "pequeño") + ". Cuenta los ceros de cada factor."; }
  return "Escribe cada factor como una fracción, con la unidad que quieres quitar en el lado contrario, y comprueba que todo se tacha menos la unidad final.";
}

/* ---------- fracciones ---------- */
function frac(a, b){ return '<span class="ttpf-fr"><span>' + a + "</span><span>" + b + "</span></span>"; }
/* modo: 0 pista (con huecos), 1 solución */
function cadena(f, sol){
  var arr = [], aba = [], ult = {}, h = '<b class="ttpf-h" aria-label="número que falta">?</b>';
  f.fs.forEach(function(k, n){ ult[k.i] = n; });
  function un(u, tacha){ return sol && tacha ? "<s>" + u + "</s>" : u; }
  f.a.p.forEach(function(p, i){ (p.e > 0 ? arr : aba).push(un(sb(p.u), ult[i] != null) + (Math.abs(p.e) > 1 ? sup(Math.abs(p.e)) : "")); });
  var ini = num(f.v) + (f.a.t === "°" ? "" : " ") + arr.join("·"), t = [aba.length ? frac(ini, aba.join("·")) : "<span>" + ini + "</span>"];
  f.fs.forEach(function(k, n){
    var fin = ult[k.i] === n, q = k.q, A = cant(sol ? q[0] : h, q[1], sol && !fin), B = cant(sol ? q[2] : h, q[3], sol);
    var F = k.e > 0 ? frac(A, B) : frac(B, A); if (Math.abs(k.e) > 1) F = "(" + F + ")" + sup(Math.abs(k.e)); t.push(F);
  });
  var r = resul(f.R);
  return '<div class="ttpf-cad">' + t.join('<span class="ttpf-x">×</span>') + '<span class="ttpf-x">' + (sol ? r.s : "=") + "</span>" + (sol ? "<b>" + r.n + " " + f.b.t + "</b>" : '<b class="ttpf-h">?</b> ' + (f.si && f.b.alias ? f.b.c : f.b.t)) + "</div>";
}
var ALIAS = { W: "1 J/s = 1 W", Pa: "1 N/m² = 1 Pa", J: "1 Pa·m³ = 1 J", C: "1 A·s = 1 C", "J/(mol·K)": "1 Pa·m³ = 1 J", "W/(m²·K)": "1 J/s = 1 W", "W/(m·K)": "1 J/s = 1 W" };
function notas(f){
  var n = []; if (f.a.alias && ALIAS[f.a.t]) n.push("Recuerda: " + ALIAS[f.a.t] + "."); if (f.b.alias && ALIAS[f.b.t]) n.push("Recuerda: " + ALIAS[f.b.t] + ".");
  var g = 0; f.fs.forEach(function(k){ var p = POT[k.q[1]], q = POT[k.q[3]]; if (!g && p && p === q && k.q[1] !== "ha" && k.q[3] !== "ha"){ g = 1; var gr = k.q[0] < k.q[2] ? [k.q[1], k.q[3], k.q[2]] : [k.q[3], k.q[1], k.q[0]], l = Math.round(Math.pow(gr[2], 1 / p)); n.push("1 " + gr[0] + " = (" + l + " " + gr[1].slice(0, -1) + ")" + sup(p) + " = " + num(gr[2]) + " " + gr[1] + "."); } });
  return n.length ? "<p>" + n.join(" ") + "</p>" : "";
}

/* ---------- tabla de magnitudes: [magnitud, símbolo, unidad, símbolo de la unidad, en unidades básicas] ---------- */
var MAG = [
  ["Magnitudes básicas", [["Longitud","l","metro","m","m"],["Masa","m","kilogramo","kg","kg"],["Tiempo","t","segundo","s","s"],["Intensidad de corriente","I","amperio","A","A"],["Temperatura","T","kelvin","K","K"],["Cantidad de sustancia","n","mol","mol","mol"],["Intensidad luminosa","I<sub>v</sub>","candela","cd","cd"]]],
  ["Geometría y movimiento", [["Superficie","S","metro cuadrado","m²","m²"],["Volumen","V","metro cúbico","m³","m³"],["Ángulo plano","θ","radián","rad","m·m⁻¹ = 1"],["Ángulo sólido","Ω","estereorradián","sr","m²·m⁻² = 1"],["Velocidad","v","metro por segundo","m/s","m·s⁻¹"],["Aceleración","a","metro por segundo al cuadrado","m/s²","m·s⁻²"],["Velocidad angular","ω","radián por segundo","rad/s","s⁻¹"],["Aceleración angular","α","radián por segundo al cuadrado","rad/s²","s⁻²"],["Periodo","T","segundo","s","s"],["Frecuencia","f, ν","hercio","Hz","s⁻¹"],["Longitud de onda","λ","metro","m","m"],["Número de onda","k","radián por metro","rad/m","m⁻¹"],["Caudal","Q","metro cúbico por segundo","m³/s","m³·s⁻¹"]]],
  ["Fuerza, energía y materia", [["Densidad","ρ, d","kilogramo por metro cúbico","kg/m³","kg·m⁻³"],["Fuerza y peso","F, P","newton","N","kg·m·s⁻²"],["Presión","p","pascal","Pa","kg·m⁻¹·s⁻²"],["Trabajo, energía y calor","W, E, Q","julio","J","kg·m²·s⁻²"],["Potencia","P","vatio","W","kg·m²·s⁻³"],["Momento de una fuerza","M","newton metro","N·m","kg·m²·s⁻²"],["Momento lineal (cantidad de movimiento)","p","kilogramo metro por segundo","kg·m/s","kg·m·s⁻¹"],["Impulso","I","newton segundo","N·s","kg·m·s⁻¹"],["Momento angular","L","kilogramo metro cuadrado por segundo","kg·m²/s","kg·m²·s⁻¹"],["Momento de inercia","I","kilogramo metro cuadrado","kg·m²","kg·m²"],["Constante elástica","k","newton por metro","N/m","kg·s⁻²"],["Tensión superficial","γ, σ","newton por metro","N/m","kg·s⁻²"],["Intensidad del campo gravitatorio","g","newton por kilogramo","N/kg","m·s⁻²"],["Intensidad de una onda","I","vatio por metro cuadrado","W/m²","kg·s⁻³"],["Viscosidad dinámica","η, μ","pascal segundo","Pa·s","kg·m⁻¹·s⁻¹"],["Viscosidad cinemática","ν","metro cuadrado por segundo","m²/s","m²·s⁻¹"]]],
  ["Calor y termodinámica", [["Calor específico","c","julio por kilogramo y kelvin","J/(kg·K)","m²·s⁻²·K⁻¹"],["Capacidad calorífica","C","julio por kelvin","J/K","kg·m²·s⁻²·K⁻¹"],["Calor latente","L","julio por kilogramo","J/kg","m²·s⁻²"],["Entropía","S","julio por kelvin","J/K","kg·m²·s⁻²·K⁻¹"],["Conductividad térmica","λ, k","vatio por metro y kelvin","W/(m·K)","kg·m·s⁻³·K⁻¹"],["Coeficiente de transferencia de calor","h","vatio por metro cuadrado y kelvin","W/(m²·K)","kg·s⁻³·K⁻¹"],["Coeficiente de dilatación","α","uno por kelvin","1/K","K⁻¹"]]],
  ["Química", [["Masa molar","M","kilogramo por mol","kg/mol","kg·mol⁻¹"],["Volumen molar","V<sub>m</sub>","metro cúbico por mol","m³/mol","m³·mol⁻¹"],["Concentración","c","mol por metro cúbico","mol/m³","mol·m⁻³"],["Molalidad","m, b","mol por kilogramo","mol/kg","mol·kg⁻¹"],["Entalpía y energía de Gibbs molares","ΔH, ΔG","julio por mol","J/mol","kg·m²·s⁻²·mol⁻¹"],["Entropía molar","S<sub>m</sub>","julio por mol y kelvin","J/(mol·K)","kg·m²·s⁻²·K⁻¹·mol⁻¹"],["Velocidad de reacción","v","mol por metro cúbico y segundo","mol/(m³·s)","mol·m⁻³·s⁻¹"],["Actividad catalítica","z","katal","kat","mol·s⁻¹"]]],
  ["Electricidad y magnetismo", [["Carga eléctrica","Q, q","culombio","C","A·s"],["Potencial y diferencia de potencial","V","voltio","V","kg·m²·s⁻³·A⁻¹"],["Campo eléctrico","E","newton por culombio o voltio por metro","N/C","kg·m·s⁻³·A⁻¹"],["Resistencia","R","ohmio","Ω","kg·m²·s⁻³·A⁻²"],["Resistividad","ρ","ohmio metro","Ω·m","kg·m³·s⁻³·A⁻²"],["Conductancia","G","siemens","S","kg⁻¹·m⁻²·s³·A²"],["Conductividad eléctrica","σ, κ","siemens por metro","S/m","kg⁻¹·m⁻³·s³·A²"],["Capacidad de un condensador","C","faradio","F","kg⁻¹·m⁻²·s⁴·A²"],["Momento dipolar eléctrico","μ, p","culombio metro","C·m","m·s·A"],["Flujo eléctrico","Φ<sub>E</sub>","voltio metro","V·m","kg·m³·s⁻³·A⁻¹"],["Campo magnético","B","tesla","T","kg·s⁻²·A⁻¹"],["Flujo magnético","Φ<sub>B</sub>","weber","Wb","kg·m²·s⁻²·A⁻¹"],["Inductancia","L","henrio","H","kg·m²·s⁻²·A⁻²"]]],
  ["Luz y radiactividad", [["Flujo luminoso","Φ<sub>v</sub>","lumen","lm","cd·sr"],["Iluminancia","E<sub>v</sub>","lux","lx","cd·sr·m⁻²"],["Potencia de una lente","P","dioptría","m⁻¹","m⁻¹"],["Actividad radiactiva","A","becquerel","Bq","s⁻¹"],["Constante radiactiva","λ","uno por segundo","s⁻¹","s⁻¹"],["Dosis absorbida","D","gray","Gy","m²·s⁻²"],["Dosis equivalente","H","sievert","Sv","m²·s⁻²"]]]
];
function tablaSI(){
  return '<table><tr><th>Magnitud</th><th>Símbolo</th><th>Unidad en el SI</th><th>Símbolo de la unidad</th><th>En unidades básicas</th></tr>' + MAG.map(function(g){
    return '<tr><th colspan="5" scope="colgroup">' + g[0] + "</th></tr>" + g[1].map(function(m){ return "<tr><td>" + m[0] + "</td><td><i>" + m[1] + "</i></td><td>" + m[2] + "</td><td><b>" + m[3] + "</b></td><td>" + m[4] + "</td></tr>"; }).join("\n");
  }).join("\n") + "</table>";
}

/* ---------- progreso y eventos ---------- */
function evento(n){ try { if (window.goatcounter && window.goatcounter.count) window.goatcounter.count({ path: "evento/" + n, title: n, event: true }); } catch(e){} }
function apunta(f, ok){
  var det = "factores de conversión: " + num(f.v) + " " + f.a.t + " → " + f.b.t, n = NIV[f.niv].n;
  if (window.TTP && window.TTP.track){ try { window.TTP.track({ modo: "problemas", tema: "unidades", nivel: n, acierto: ok, detalle: det }); } catch(e){} return; }
  try {
    var a = JSON.parse(localStorage.getItem("ttp_local") || "[]"); if (!Array.isArray(a)) a = [];
    a.push({ m: "problemas", t: "unidades", n: n, a: ok, d: det, c: Date.now() });
    localStorage.setItem("ttp_local", JSON.stringify(a.slice(-300)));
  } catch(e){}
}

/* ---------- pantalla ---------- */
var css = document.createElement("style");
css.textContent =
  ".ttpf{--c1:var(--bg-card,var(--card));--c2:var(--bg-card-2,var(--card2));--in:var(--bg-input,var(--bg));--mu:var(--text-muted,var(--muted));--okc:var(--ok,#22c55e);--erc:var(--err,#ef4444);color:var(--text)}" +
  "@media (prefers-color-scheme:light){.ttpf{--okc:var(--ok,#15803d);--erc:var(--err,#b91c1c)}}" +
  ".ttpf *{box-sizing:border-box}.ttpf-niv,.ttpf-act,.ttpf-op,.ttpf-tec{display:flex;flex-wrap:wrap;gap:8px;margin:10px 0;align-items:center}" +
  ".ttpf button{font:inherit;font-weight:700;font-size:.9rem;min-height:40px;padding:8px 15px;border-radius:10px;border:1px solid var(--border);background:var(--c2);color:var(--text);cursor:pointer}" +
  ".ttpf button:hover{border-color:var(--accent)}.ttpf button:focus-visible,.ttpf input:focus-visible{outline:2px solid var(--accent);outline-offset:1px}" +
  ".ttpf .ttpf-niv button{border-radius:999px;font-size:.85rem}.ttpf .ttpf-niv button[aria-pressed=true]{background:linear-gradient(90deg,#22d3ee,#a78bfa);color:#06122b;border-color:transparent}" +
  ".ttpf .ttpf-ok{background:linear-gradient(135deg,#15803d,#047857);color:#fff;border-color:transparent}.ttpf .ttpf-new{background:linear-gradient(135deg,#0369a1,#4f46e5);color:#fff;border-color:transparent}" +
  ".ttpf-d{color:var(--mu);font-size:.9rem;margin:6px 0}.ttpf-sc{margin-left:auto;color:var(--mu);font-size:.9rem}" +
  ".ttpf-q{border:1px solid var(--border);border-radius:12px;background:var(--c1);padding:14px 16px}.ttpf-e{font-size:1.15rem;margin:0 0 10px;line-height:1.5}.ttpf-e b{white-space:nowrap}.ttpf-e b.g{font-size:1.35rem}" +
  ".ttpf label,.ttpf-l{display:block;font-weight:700;font-size:.9rem;margin:12px 0 4px}.ttpf-r{display:flex;align-items:center;gap:10px;flex-wrap:wrap;font-weight:700;font-size:1.1rem}" +
  ".ttpf input{height:44px;font:inherit;font-size:17px;border-radius:8px;border:1px solid var(--mu);background:var(--in);color:var(--text);padding:4px 10px;width:220px;max-width:100%}.ttpf input.b{border:2px solid var(--okc)}.ttpf input.m{border:2px solid var(--erc)}" +
  ".ttpf-v{min-height:1.5em;font-size:.95rem;margin:4px 0 0;color:var(--mu)}.ttpf .ttpf-tec{margin:6px 0 0;gap:6px}.ttpf .ttpf-tec button{min-width:44px;padding:6px 10px}" +
  ".ttpf .ttpf-op{margin:4px 0 0}.ttpf .ttpf-op button[aria-pressed=true]{border:2px solid var(--accent)}.ttpf .ttpf-op button.b{border:2px solid var(--okc)}.ttpf .ttpf-op button.m{border:2px solid var(--erc)}" +
  ".ttpf-fb{margin-top:12px}.ttpf-fb p{margin:0 0 8px}.ttpf-fb>p{font-weight:700}.ttpf-n{border-left:3px solid var(--erc);background:var(--c2);padding:8px 12px;border-radius:0 8px 8px 0;margin:6px 0;line-height:1.55;font-size:.95rem}.ttpf-n.s{border-left-color:var(--okc)}.ttpf-n.p{border-left-color:var(--accent)}.ttpf-n p:last-child{margin-bottom:0}" +
  ".ttpf-cad{display:flex;flex-wrap:wrap;align-items:center;gap:8px;font-size:1.05rem;margin:4px 0 8px}.ttpf-fr{display:inline-flex;flex-direction:column;text-align:center;vertical-align:middle}.ttpf-fr>span{padding:2px 6px;white-space:nowrap}.ttpf-fr>span:first-child{border-bottom:2px solid currentColor}.ttpf-cad s{text-decoration-thickness:2px;text-decoration-color:var(--erc)}.ttpf-h{color:var(--accent)}" +
  ".ttpf-si{margin-top:16px;border:1px solid var(--border);border-radius:10px;padding:8px 12px;background:var(--c1)}.ttpf-si summary{cursor:pointer;font-weight:700;padding:4px 0}.ttpf-si div{overflow-x:auto}.ttpf-si table{border-collapse:collapse;width:100%;font-size:.92rem;margin:8px 0}.ttpf-si th,.ttpf-si td{border:1px solid var(--border);padding:6px 8px;text-align:left}.ttpf-si th{background:var(--c2)}" +
  "@media (max-width:640px){.ttpf-act button{flex:1 1 40%}.ttpf-sc{flex:1 1 100%;margin:0}.ttpf-q{padding:12px}.ttpf .ttpf-niv button{padding:8px 12px}}" +
  ".ttpf-print{display:none}@media print{body.ttpf-imp{background:#fff!important}body.ttpf-imp>*:not(.ttpf-print){display:none!important}body.ttpf-imp:before,body.ttpf-imp:after{display:none!important}" +
  "body.ttpf-imp .ttpf-print{display:block;color:#000;font-family:Arial,sans-serif;font-size:10.5pt}.ttpf-print h1{font-size:15pt;margin:0 0 4pt;color:#000;background:none;-webkit-text-fill-color:#000}.ttpf-print p{margin:0 0 6pt;color:#000}.ttpf-print li{margin:0 0 6pt;color:#000;break-inside:avoid}.ttpf-print .hueco li{padding-bottom:28pt}.ttpf-print small{font-size:9pt}.ttpf-print .ttpf-cad{font-size:10pt;gap:5pt;margin:2pt 0}.ttpf-print .ttpf-cad s{text-decoration-color:#000;text-decoration-thickness:1px}.ttpf-print section+section{break-before:page}}";
document.head.appendChild(css);

var E = { niv: 0, modo: 2, f: null, v: "", u: null, eu: null, en: null, fin: false, int: 0, ok: 0, tot: 0, nota: "", msg: [], pista: false, cont: false }, caja = null;
var MODOS = ["Te digo la unidad", "Al Sistema Internacional", "Mezclados"];
function esc(s){ return String(s).replace(/[&<>"']/g, function(c){ return { "&":"&amp;", "<":"&lt;", ">":"&gt;", "\"":"&quot;", "'":"&#39;" }[c]; }); }
function nueva(){
  var a = E.f, g = 0, f; do { f = crear(E.niv, E.modo); } while (a && a.x === f.x && g++ < 20);
  E.f = f; E.v = ""; E.u = E.eu = E.en = null; E.fin = false; E.int = 0; E.nota = ""; E.msg = []; E.pista = false; E.cont = false;
}
function enunciado(f){ return f.x[0].replace("{x}", '<b class="g">' + cant(f.v, f.a.t) + "</b>") + " " + (f.si ? "Da el resultado en la unidad del <b>Sistema Internacional</b>." : "Da el resultado en <b>" + f.b.t + "</b>."); }
function previa(t){ var r = leer(t); if (!r) return ""; if (r.mal) return "No entiendo ese número. Ejemplos: 0,25 · 1500 · 3,2·10^-5"; return r.dudoso ? "Se puede leer como " + num(r.v[0]) + " o como " + num(r.v[1]) + ". Mejor no pongas punto en los miles." : "= " + num(r.v[0]); }
function pinta(){
  if (!caja) return; var f = E.f, det = caja.querySelector(".ttpf-si"), abierta = det && det.open;
  function grupo(l, i, k, et){ return '<div class="ttpf-niv" role="group" aria-label="' + et + '">' + l.map(function(t, n){ return '<button type="button" data-' + k + '="' + n + '" aria-pressed="' + (n === i) + '">' + t + "</button>"; }).join("") + "</div>"; }
  var dN = E.fin || E.en === true ? " disabled" : "";
  caja.className = "ttpf";
  caja.innerHTML = grupo(NIV.map(function(n){ return n.t; }), E.niv, "niv", "Curso") + '<p class="ttpf-d">' + NIV[E.niv].d + "</p>" + grupo(MODOS, E.modo, "modo", "Tipo de ejercicio") +
    '<div class="ttpf-q"><p class="ttpf-e">' + enunciado(f) + "</p>" + (f.datos.length ? '<p class="ttpf-d">Dato' + (f.datos.length > 1 ? "s" : "") + ": " + f.datos.join(" · ") + "</p>" : "") +
    (f.si ? '<div class="ttpf-l" id="ttpf-ul">¿Cuál es la unidad del SI?</div><div class="ttpf-op" role="group" aria-labelledby="ttpf-ul">' + f.op.map(function(u){ var s = E.u === u; return '<button type="button" data-u="' + u + '" aria-pressed="' + s + '"' + (s && E.eu === true ? ' class="b"' : s && E.eu === false ? ' class="m"' : "") + (E.fin || E.eu === true ? " disabled" : "") + ">" + u + "</button>"; }).join("") + "</div>" : "") +
    '<label for="ttpf-n">Resultado</label><div class="ttpf-r"><input id="ttpf-n" type="text" inputmode="decimal" autocomplete="off" autocorrect="off" spellcheck="false" placeholder="Por ejemplo: 3,2·10^-5"' + (E.en === true ? ' class="b"' : E.en === false ? ' class="m"' : "") + dN + ' value="' + esc(E.v) + '"><span>' + (f.si ? (E.u || "") : f.b.t) + "</span></div>" +
    '<div class="ttpf-v">' + esc(previa(E.v)) + "</div>" + (dN ? "" : '<div class="ttpf-tec" role="group" aria-label="Insertar"><button type="button" data-t=",">,</button><button type="button" data-t="·10^">×10ⁿ</button><button type="button" data-t="-">−</button></div>') + "</div>" +
    '<div class="ttpf-act">' + (E.fin ? '<button type="button" class="ttpf-new" data-a="new">Siguiente</button>' : '<button type="button" class="ttpf-ok" data-a="ok">Comprobar</button>' + (E.pista ? "" : '<button type="button" data-a="pis">Pista</button>') + '<button type="button" data-a="ver">Ver solución</button><button type="button" data-a="new">Otro</button>') +
    '<button type="button" data-a="imp">🖨️ Ficha para imprimir</button><span class="ttpf-sc">A la primera: <b>' + E.ok + "</b> de " + E.tot + "</span></div>" +
    '<div class="ttpf-fb" aria-live="polite">' + (E.nota ? "<p>" + E.nota + "</p>" : "") + E.msg.map(function(m){ return '<div class="ttpf-n">' + m + "</div>"; }).join("") +
    (E.fin ? '<div class="ttpf-n s">' + cadena(f, true) + notas(f) + "</div>" : E.pista ? '<div class="ttpf-n p"><p>Completa los números de cada factor. Cada unidad tiene que tacharse con la del lado contrario:</p>' + cadena(f, false) + notas(f) + "</div>" : "") + "</div>" +
    (caja.id === "ttpf" ? "" : '<details class="ttpf-si"' + (abierta ? " open" : "") + "><summary>Tabla de magnitudes y unidades del Sistema Internacional</summary><div>" + tablaSI() + "</div></details>");
}
function recoge(){ var i = caja.querySelector("#ttpf-n"); if (i) E.v = i.value; }
function comprobar(){
  recoge(); var f = E.f, r = leer(E.v), msg = []; E.msg = [];
  if (r && r.mal){ E.nota = "Revisa cómo has escrito el número:"; E.msg = ["Usa la coma para los decimales y ·10^ para las potencias de diez, por ejemplo 3,2·10^-5."]; pinta(); return; }
  if (!r || (f.si && !E.u)){ E.nota = !r ? "Escribe el resultado para comprobarlo." : "Elige también la unidad del Sistema Internacional."; pinta(); return; }
  E.int++; E.en = bien(f, r); E.eu = f.si ? E.u === f.b.t : true;
  var ok = E.en && E.eu;
  if (!E.cont){ E.cont = true; E.tot++; if (ok) E.ok++; apunta(f, ok); evento("factores-comprobar"); }
  if (!E.eu) msg.push("<b>Unidad:</b> " + esc(E.u) + " no es la unidad del SI para esta magnitud. Búscala en la tabla de magnitudes: las básicas son m, kg, s, A, K, mol y cd.");
  if (!E.en && E.eu) msg.push("<b>Resultado:</b> " + esc(diag(f, r)));
  if (!E.en && !E.eu) msg.push("Cuando tengas la unidad correcta, vuelve a calcular el número.");
  if (ok){ E.fin = true; E.nota = E.int === 1 ? "¡Correcto! 🎉" : "¡Ahora sí! Bien corregido."; }
  else if (E.int >= 3){ E.fin = true; E.nota = "Este era difícil. Así se hace:"; }
  else { E.nota = "Casi. Corrígelo y vuelve a comprobar:"; E.msg = msg; }
  pinta();
}
function verSol(){ recoge(); E.fin = true; E.msg = []; E.nota = "Solución:"; if (E.en !== true){ E.en = null; E.v = ""; } if (E.f.si){ E.eu = null; E.u = E.f.b.t; } pinta(); }
function hoja(niv, modo, n){ var r = [], vis = [], g = 0; while (r.length < n && g++ < 600){ var f = crear(niv, modo); if (vis.indexOf(f.x) >= 0) continue; vis.push(f.x); r.push(f); } return r; }
function imprimir(){
  var v = document.querySelector(".ttpf-print"); if (v) v.remove();
  var fs = hoja(E.niv, E.modo, 10), d = document.createElement("div"); d.className = "ttpf-print";
  d.innerHTML = "<section><h1>Factores de conversión · " + NIV[E.niv].t + "</h1><p>Nombre: ______________________________ &nbsp; Curso: __________ &nbsp; Fecha: __________</p><p>Resuelve con factores de conversión y tacha las unidades.</p><ol class=\"hueco\">" + fs.map(function(f){ return "<li>" + enunciado(f) + (f.datos.length ? "<br><small>Datos: " + f.datos.join(" · ") + "</small>" : "") + "</li>"; }).join("") + "</ol><p>tutablaperiodica.com/factores-de-conversion</p></section><section><h1>Soluciones</h1><ol>" + fs.map(function(f){ return "<li>" + cadena(f, true) + "</li>"; }).join("") + "</ol></section>";
  document.body.appendChild(d); document.body.classList.add("ttpf-imp"); evento("factores-imprimir");
  function fin(){ document.body.classList.remove("ttpf-imp"); window.removeEventListener("afterprint", fin); }
  window.addEventListener("afterprint", fin); window.print();
}
function montar(el){
  if (!E.f) nueva();
  caja = el; pinta(); if (el.__ttpf) return; el.__ttpf = true;
  function foco(s){ var x = el.querySelector(s); if (x) x.focus(); }
  el.addEventListener("mousedown", function(e){ if (e.target.closest("[data-t]")) e.preventDefault(); });
  el.addEventListener("input", function(e){ if (e.target.id === "ttpf-n") el.querySelector(".ttpf-v").textContent = previa(e.target.value); });
  el.addEventListener("click", function(e){
    var b = e.target.closest("button"); if (!b || !el.contains(b)) return; var D = b.dataset;
    if (D.niv != null){ E.niv = +D.niv; E.f = null; nueva(); pinta(); foco('[data-niv="' + D.niv + '"]'); }
    else if (D.modo != null){ E.modo = +D.modo; E.f = null; nueva(); pinta(); foco('[data-modo="' + D.modo + '"]'); }
    else if (D.u){ recoge(); E.u = D.u; E.eu = null; pinta(); foco('[data-u="' + D.u + '"]'); }
    else if (D.t){
      var i = el.querySelector("#ttpf-n"), p = document.activeElement === i ? i.selectionStart : i.value.length;
      i.value = i.value.slice(0, p) + D.t + i.value.slice(p); i.focus(); i.setSelectionRange(p + D.t.length, p + D.t.length); el.querySelector(".ttpf-v").textContent = previa(i.value);
    }
    else if (D.a === "ok"){ comprobar(); foco(E.fin ? '[data-a="new"]' : E.eu === false ? "[data-u]" : "#ttpf-n"); }
    else if (D.a === "pis"){ recoge(); E.pista = true; pinta(); foco("#ttpf-n:not([disabled])"); }
    else if (D.a === "ver"){ verSol(); foco('[data-a="new"]'); }
    else if (D.a === "new"){ nueva(); pinta(); if (window.matchMedia && matchMedia("(pointer:fine)").matches) foco("#ttpf-n"); }
    else if (D.a === "imp"){ recoge(); imprimir(); }
  });
  el.addEventListener("keydown", function(e){ if (e.key !== "Enter" || e.target.id !== "ttpf-n") return; e.preventDefault(); comprobar(); foco(E.fin ? '[data-a="new"]' : "#ttpf-n"); });
}

/* página propia */
var suelto = document.getElementById("ttpf");
if (suelto) montar(suelto);
/* portada: apartado de «Extra de estudio» (particulas.js vuelve a mostrar el filtro de nivel en los demás apartados) */
var chip = document.querySelector('#extra-subtab-filters [data-subtab="factores"]'), cont = document.getElementById("extra-content"), nivs = document.getElementById("extra-level-filters");
if (chip && cont){
  document.querySelectorAll("#extra-subtab-filters .chip-btn").forEach(function(b){
    b.addEventListener("click", function(){
      if (b !== chip){ if (caja){ try { recoge(); } catch(e){} } caja = null; return; }
      if (nivs) nivs.style.display = "none";
      cont.innerHTML = '<div class="section-title" style="font-size:1rem;">Factores de conversión</div><div></div><p class="ttpf-d muted"><a href="/factores-de-conversion/" style="color:var(--accent)">Ver la explicación con ejemplos resueltos</a></p>';
      montar(cont.children[1]);
    });
  });
  var ir = function(){
    if (decodeURIComponent(location.hash.slice(1)) !== "factores-de-conversion") return;
    var t = document.querySelector('.tab-btn[data-tab="extra"]'); if (t) t.click();
    chip.click(); setTimeout(function(){ var p = document.getElementById("panel-extra"); if (p) p.scrollIntoView({ behavior: "smooth", block: "start" }); }, 60);
  };
  window.addEventListener("hashchange", ir); ir();
}
window.TTP_factores = { EQ: EQ, NIV: NIV, SI: SI, MAG: MAG, montarEj: montarEj, crear: crear, leer: leer, bien: bien, diag: diag, cadena: cadena, notas: notas, enunciado: enunciado, num: num, resul: resul, tablaSI: tablaSI, partes: partes };
})();
