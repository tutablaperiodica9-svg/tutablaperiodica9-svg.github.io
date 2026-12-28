/* Tu Tabla Periódica · Exámenes con tiempo y corrección automática (/examenes/): formulación por bloques y exámenes por temas, de 2.º ESO a Universidad.
   Las preguntas de cálculo salen de los archivos de cada tema (ARCH): si uno cambia, sube aquí también su ?v=. Mismo número de modelo = mismo examen. */
(function(){
"use strict";
var ARCH = { fic: "fichas-formulacion.js?v=3", fac: "factores.js?v=3", par: "particulas.js?v=2", con: "configuracion.js?v=3", ppq: "propiedades-extra-es.js?v=1", pro: "problemas-tema.js?v=5", est: "estequiometria.js?v=1", gas: "gases.js?v=1", dis: "disoluciones.js?v=1", ph: "acido-base.js?v=1", equ: "equilibrio.js?v=1", red: "redox.js?v=1", ter: "termoquimica.js?v=1", cin: "cinetica.js?v=1", ava: "examenes-avanzado.js?v=1" };
var CUR = [["2-eso", "2.º ESO", 50, 10, 25], ["3-eso", "3.º ESO", 50, 10, 25], ["4-eso", "4.º ESO", 50, 10, 25], ["1-bachillerato", "1.º Bachillerato", 90, 10, 40], ["2-bachillerato", "2.º Bachillerato", 90, 10, 40], ["universidad", "Universidad", 120, 12, 50]]; /* id, nombre, minutos, preguntas, compuestos */
var SUB = "₀₁₂₃₄₅₆₇₈₉", SUP = "⁰¹²³⁴⁵⁶⁷⁸⁹";
function az(a){ return a[Math.floor(Math.random() * a.length)]; }
function mez(a){ a = a.slice(); for (var i = a.length - 1, j, t; i > 0; i--){ j = Math.floor(Math.random() * (i + 1)); t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
function may(s){ return s.charAt(0).toUpperCase() + s.slice(1); }
function esc(s){ return String(s).replace(/[&<>"']/g, function(c){ return "&#" + c.charCodeAt(0) + ";"; }); }
/* azar repetible: con la misma semilla sale el mismo examen */
function conSemilla(s, g){ var m = Math.random; Math.random = function(){ s = s + 0x6D2B79F5 | 0; var t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; try { return g(); } finally { Math.random = m; } }

/* ---------- formulación: bancos propios (el resto sale de las fichas) ---------- */
var OXA = "HBrO hipobromoso|HBrO₂ bromoso|HBrO₄ perbrómico|HIO hipoyodoso|HIO₂ yodoso|HIO₄ peryódico|H₂SeO₃ selenioso|H₂SeO₄ selénico|H₃PO₃ fosforoso|H₃AsO₄ arsénico|H₃BO₃ bórico|H₂MnO₄ mangánico|H₄P₂O₇ difosfórico|H₂S₂O₇ disulfúrico".split("|").map(function(x){ x = x.split(" "); return [x[0], "ácido " + x[1], ""]; });
var COO = "[Zn(NH₃)₄]Cl₂=cloruro de tetraamminacinc=cloruro de tetraamminacinc(II)|K₂[HgI₄]=tetrayodidomercurato(II) de potasio|[Cr(NH₃)₆]Cl₃=cloruro de hexaamminacromo(III)|[Fe(CO)₅]=pentacarbonilhierro(0)|Na₂[Zn(OH)₄]=tetrahidroxidocincato de sodio=tetrahidroxidocincato(II) de sodio|K₂[Ni(CN)₄]=tetracianidoniquelato(II) de potasio|[Cu(H₂O)₄]SO₄=sulfato de tetraacuacobre(II)|K[Ag(CN)₂]=dicianidoargentato(I) de potasio|K₃[CoF₆]=hexafluoridocobaltato(III) de potasio|(NH₄)₂[CuCl₄]=tetracloridocuprato(II) de amonio|[Co(H₂O)₆]Cl₂=cloruro de hexaacuacobalto(II)|K₂[PtCl₄]=tetracloridoplatinato(II) de potasio".split("|").map(function(x){ x = x.split("="); return [x[0], x[1], x[2] || ""]; });
/* orgánica: fórmula=nombre=otros nombres; con * los que entran en 4.º de ESO */
function org(t){ return t.split("|").map(function(x){ var b = x[0] === "*"; x = (b ? x.slice(1) : x).split("~"); return { f: x[0], n: x[1].split("/"), b: b }; }); }
var ORG = {
  ohc: org("*CH₄~metano|*CH₃–CH₃~etano|*CH₃–CH₂–CH₃~propano|*CH₃–CH₂–CH₂–CH₃~butano|*CH₃–(CH₂)₃–CH₃~pentano|*CH₃–(CH₂)₄–CH₃~hexano|*CH₂=CH₂~eteno/etileno|*CH₃–CH=CH₂~propeno/prop-1-eno/propileno|*CH≡CH~etino/acetileno|*CH₃–C≡CH~propino/prop-1-ino|*CH₂=CH–CH₂–CH₃~but-1-eno|*CH₃–CH=CH–CH₃~but-2-eno|*CH≡C–CH₂–CH₃~but-1-ino|*CH₃–C≡C–CH₃~but-2-ino|*CH₃–CH(CH₃)–CH₃~metilpropano/2-metilpropano/isobutano|*CH₃–CH(CH₃)–CH₂–CH₃~2-metilbutano/metilbutano|CH₃–C(CH₃)₂–CH₃~2,2-dimetilpropano/dimetilpropano|CH₃–CH(CH₃)–CH₂–CH₂–CH₃~2-metilpentano|CH₃–CH₂–CH(CH₃)–CH₂–CH₃~3-metilpentano|CH₃–CH(CH₃)–CH(CH₃)–CH₃~2,3-dimetilbutano|CH₃–CH₂–CH(CH₂–CH₃)–CH₂–CH₃~3-etilpentano|CH₂=CH–CH=CH₂~buta-1,3-dieno|CH₂=C(CH₃)–CH₃~metilpropeno/2-metilpropeno/2-metilprop-1-eno|CH₃–C(CH₃)=CH–CH₃~2-metilbut-2-eno|CH₂=CH–CH(CH₃)–CH₃~3-metilbut-1-eno|C₆H₆~benceno|C₆H₅–CH₃~metilbenceno/tolueno|C₆H₅–CH₂–CH₃~etilbenceno"),
  oox: org("*CH₃OH~metanol|*CH₃–CH₂OH~etanol|*CH₃–CH₂–CH₂OH~propan-1-ol|*CH₃–CHOH–CH₃~propan-2-ol|CH₃–CHOH–CH₂–CH₃~butan-2-ol|CH₂OH–CH₂OH~etano-1,2-diol/etanodiol/etilenglicol|CH₂OH–CHOH–CH₂OH~propano-1,2,3-triol/propanotriol/glicerina/glicerol|C₆H₅–OH~fenol/bencenol|CH₃–O–CH₃~dimetil éter/éter dimetílico/metoximetano|CH₃–O–CH₂–CH₃~etil metil éter/metil etil éter/éter etílico y metílico/metoxietano|CH₃–CH₂–O–CH₂–CH₃~dietil éter/éter dietílico/etoxietano|*HCHO~metanal/formaldehído|*CH₃–CHO~etanal/acetaldehído|*CH₃–CH₂–CHO~propanal|CH₃–CH₂–CH₂–CHO~butanal|*CH₃–CO–CH₃~propanona/propan-2-ona/acetona|*CH₃–CO–CH₂–CH₃~butanona/butan-2-ona|CH₃–CO–CH₂–CH₂–CH₃~pentan-2-ona|CH₃–CH₂–CO–CH₂–CH₃~pentan-3-ona|*HCOOH~ácido metanoico/ácido fórmico|*CH₃–COOH~ácido etanoico/ácido acético|*CH₃–CH₂–COOH~ácido propanoico/ácido propiónico|CH₃–CH₂–CH₂–COOH~ácido butanoico/ácido butírico|HOOC–COOH~ácido etanodioico/ácido oxálico|C₆H₅–COOH~ácido benzoico/ácido bencenocarboxílico|CH₃–COO–CH₃~etanoato de metilo/acetato de metilo|CH₃–COO–CH₂–CH₃~etanoato de etilo/acetato de etilo|HCOO–CH₃~metanoato de metilo/formiato de metilo|CH₃–CH₂–COO–CH₃~propanoato de metilo|HCOO–CH₂–CH₃~metanoato de etilo/formiato de etilo"),
  onh: org("CH₃–NH₂~metilamina/metanamina|CH₃–CH₂–NH₂~etilamina/etanamina|CH₃–NH–CH₃~dimetilamina/N-metilmetanamina|CH₃–NH–CH₂–CH₃~etilmetilamina/metiletilamina/N-metiletanamina|N(CH₃)₃~trimetilamina/N,N-dimetilmetanamina|C₆H₅–NH₂~anilina/fenilamina/bencenamina|H–CO–NH₂~metanamida/formamida|CH₃–CO–NH₂~etanamida/acetamida|CH₃–CH₂–CO–NH₂~propanamida|CH₃–C≡N~etanonitrilo/acetonitrilo/cianuro de metilo|CH₃–CH₂–C≡N~propanonitrilo/cianuro de etilo|C₆H₅–NO₂~nitrobenceno|CH₃Cl~clorometano/cloruro de metilo|CHCl₃~triclorometano/cloroformo|CCl₄~tetraclorometano/tetracloruro de carbono|CH₃–CH₂Br~bromoetano/bromuro de etilo|CH₃–CHCl–CH₃~2-cloropropano|CH₂Br–CH₂–CH₃~1-bromopropano|CH₂Cl–CH₂Cl~1,2-dicloroetano|CH₃–CHCl–CH₂–CH₃~2-clorobutano|CH₂=CHCl~cloroeteno/cloruro de vinilo|C₆H₅–Cl~clorobenceno|C₆H₅–Br~bromobenceno")
};
/* bloques: nombre, tipos de las fichas u orgánica, primer curso */
var BLO = [["oxidos", "Óxidos", ["oxi"], 0], ["hidruros", "Hidruros", ["hid"], 0], ["sales-binarias", "Sales binarias", ["sal"], 0], ["hidroxidos", "Hidróxidos", ["hdx"], 1], ["oxoacidos", "Oxoácidos", ["aci"], 1], ["iones", "Iones", ["ion"], 2], ["oxisales", "Oxisales", ["oxs"], 2], ["peroxidos-y-sales-acidas", "Peróxidos y sales ácidas", ["per", "sac"], 3], ["coordinacion", "Compuestos de coordinación", ["com"], 5], ["hidrocarburos", "Orgánica: hidrocarburos", ["ohc"], 2], ["organica-oxigenada", "Orgánica: compuestos con oxígeno", ["oox"], 2], ["organica-nitrogenada", "Orgánica: nitrogenados y halogenados", ["onh"], 3]];
function banco(k, c){
  var T = window.TTP_fichas.T, l;
  if (ORG[k]) return ORG[k].filter(function(x){ return c > 2 || x.b; });
  l = T[k].slice(); if (k === "aci") l = l.concat(c > 2 ? OXA.concat(T.acb) : OXA.slice(0, 6)); if (k === "oxs" && c > 2) l = l.concat(T.oxb); if (k === "com") l = l.concat(COO);
  return l;
}
function banca(k, c){ return ORG[k] ? window.TTP_avanzado.ORG[k].filter(function(x){ return c > 2 || x.b; }).concat(mez(ORG[k].filter(function(x){ return (c > 2 || x.b) && x.f.length > 11; })).slice(0, 6)) : banco(k, c).filter(function(x){ return dificil(k, x); }); }
/* nombres: sin mayúsculas, tildes, espacios ni guiones, y con las variantes admitidas igualadas */
function nNom(t){
  t = String(t).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/zinc/g, "cinc").replace(/yodi|iodi/g, "yodi").replace(/^\s*(ion|cation|anion)\s+/, "").replace(/bicarbonato/, "hidrogenocarbonato");
  t = t.replace(/\bmono?(?=[a-z])/, "").replace(/(tetr|pent|hex|hept)aoxido/g, "$1oxido").replace(/cianido/g, "ciano").replace(/clorido/g, "cloro").replace(/fluorido/g, "fluoro").replace(/yodido/g, "yodo").replace(/hidroxido(?=[a-z])/g, "hidroxo").replace(/aqua/g, "acua").replace(/amm?in/g, "amin");
  return t.replace(/[\s\-–—.]/g, "");
}
/* but-2-eno y 2-buteno son el mismo nombre */
function antiguo(n){ var m = n.match(/^(.*?)(met|et|prop|but|pent|hex)(an|ano|a)?-([\d,]+)-(.+)$/); return m ? m[1] + (m[1] ? "-" : "") + m[4] + "-" + m[2] + (m[3] || "") + m[5] : n; }
function okNom(l, t){ var x = nNom(t); var sin = l.every(function(n){ return n.indexOf("(") < 0; }); return l.some(function(n){ return n && (nNom(n) === x || nNom(antiguo(n)) === x || sin && nNom(n) === x.replace(/\((i|ii|iii|iv)\)/, "")); }); }
function nFor(t){ return String(t).replace(/[₀-₉]/g, function(c){ return SUB.indexOf(c); }).replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹]/g, function(c){ return SUP.indexOf(c); }).replace(/⁺/g, "+").replace(/[⁻−–—]/g, "-").replace(/[\s_^{}·]/g, "").replace(/([+-])(\d)$/, "$2$1").replace(/1([+-])$/, function(m, s, i, x){ return /[A-Za-z)]/.test(x.charAt(i - 1)) ? s : m; }); }
function pForm(k, x, formular){
  if (ORG[k]){
    if (!formular) return { k: "nom", e: "<b>" + x.f + "</b>", p: [{ et: "Nombre", v: may(x.n[0]), ok: function(t){ return okNom(x.n, t); } }], det: x.f, org: 1 };
    var o = mez((x.a ? window.TTP_avanzado.ORG : ORG)[k].filter(function(y){ return y !== x; })).sort(function(a, b){ return Math.abs(a.f.length - x.f.length) - Math.abs(b.f.length - x.f.length); }).slice(0, 3).concat([x]).map(function(y){ return y.f; });
    return { k: "for", e: "<b>" + may(x.n[0]) + "</b>", p: [opc("Fórmula", mez(o), x.f)], det: x.n[0], org: 1 };
  }
  if (formular) return { k: "for", e: "<b>" + may(x[1]) + "</b>", p: [{ et: "Fórmula", v: x[0], ok: function(t){ return nFor(t) === nFor(x[0]); }, pi: function(t){ return nFor(t).toLowerCase() === nFor(x[0]).toLowerCase() ? "Revisa las mayúsculas y las minúsculas de los símbolos." : ""; } }], det: x[1] };
  return { k: "nom", e: "<b>" + x[0] + "</b>", p: [{ et: "Nombre", v: may(x[1]) + (x[2] ? " / " + x[2] : ""), ok: function(t){ return okNom([x[1], x[2]], t); }, pi: function(t){ return nNom(t).replace(/\(.*?\)/, "") === nNom(x[1]).replace(/\(.*?\)/, "") ? "Revisa el número de oxidación." : ""; } }], det: x[0] };
}
/* nivel avanzado: sin los compuestos inmediatos, con los dos nombres y el estado de oxidación del átomo central */
var CEN = [["Cl", "cloro"], ["Br", "bromo"], ["I", "yodo"], ["N", "nitrógeno"], ["S", "azufre"], ["C", "carbono"], ["P", "fósforo"], ["Mn", "manganeso"], ["Cr", "cromo"], ["Se", "selenio"], ["As", "arsénico"], ["B", "boro"]], EOX = "hipoclorito 1|clorito 3|clorato 5|perclorato 7|bromato 5|yodato 5|nitrito 3|nitrato 5|sulfito 4|sulfato 6|carbonato 4|fosfato 5|permanganato 7|cromato 6|dicromato 6|hidrogenocarbonato 4|hidrogenosulfato 6|hidrogenosulfuro -2|dihidrogenofosfato 5|hidrogenofosfato 5".split("|").map(function(x){ return x.split(" "); });
function eox(k, x){
  var a, v, m; if (k === "aci"){ a = nFor(x[0]).match(/^H(\d*)([A-Z][a-z]?)(\d*)O(\d*)$/); if (!a) return null; v = (2 * (a[4] || 1) - (a[1] || 1)) / (a[3] || 1); a = a[2]; }
  else { m = x[1].replace(/^ion /, "").split(" ")[0]; v = EOX.filter(function(y){ return y[0] === m; })[0]; if (!v) return null; v = +v[1]; a = { clor: "Cl", brom: "Br", yoda: "I", nitr: "N", sulf: "S", carb: "C", fosf: "P", mang: "Mn", crom: "Cr" }[m.replace(/^(dihidrogeno|hidrogeno|hipo|di)/, "").replace(/^per/, "").slice(0, 4)]; }
  return { et: "Estado de oxidación del " + CEN.filter(function(y){ return y[0] === a; })[0][1], c: 1, v: (v < 0 ? "−" : "+") + Math.abs(v), ok: function(t){ return t.trim() !== "" && +t.replace(/\s/g, "").replace(/[−–]/, "-").replace(/^(\d)([+-])$/, "$2$1") === v; } };
}
function dificil(k, x){
  if (x.f) return x.a; if (k === "ion") return /\(/.test(x[1]) || /O/.test(x[0]) && x[0] !== "OH⁻"; if (/^(aci|sac|per|com)$/.test(k)) return true;
  return /\(/.test(x[1]) || /\(/.test(x[0]) || (x[0].match(/[₂-₉]/g) || []).length > 1 || /carbono|nitrógeno|azufre|fósforo|silicio|fosfano|silano|amoniaco|hidrógeno/.test(x[1]);
}
function pAva(k, x, formular){
  var q = pForm(k, x, formular), o = /^(aci|ion|oxs|sac)$/.test(k) && eox(k, x), d = x[2] && !/^(ácido|ion|azano)/.test(x[2]); if (x.f) return q;
  if (formular){ if (d && /^(mon|di|tri|tetr|pent|hex|hept)| de (di|tri|tetr)/.test(x[2]) && Math.random() < 0.5) q.e = "<b>" + may(x[2]) + "</b>"; }
  else if (d && k !== "com") q.p = [{ et: "Con número de oxidación", v: may(x[1]), ok: function(t){ return okNom([x[1]], t); }, pi: q.p[0].pi }, { et: "Con prefijos", v: may(x[2]), ok: function(t){ return !/\(/.test(t) && (!/^mon/.test(x[2]) || !/\(/.test(x[1]) || /^\s*mon/i.test(t)) && okNom([x[2]], t); } }];
  else if (/^ácido/.test(x[2])) q.p = [{ et: "Como gas", v: may(x[1]), ok: function(t){ return okNom([x[1]], t); } }, { et: "Disuelto en agua", v: may(x[2]), ok: function(t){ return okNom([x[2]], t); } }];
  if (o) q.p.push(o); return q;
}
function opc(et, op, r, pi){ return { et: et, op: op, v: r, ok: function(t){ return t === r; }, pi: function(){ return pi || ""; } }; }
/* examen de formulación: reparte entre los bloques y alterna formular y nombrar */
function exForm(c, b, n, a){
  var L = BLO.filter(function(x){ return b ? x[0] === b : x[3] <= c; }), pilas = L.map(function(x){ return mez([].concat.apply([], x[2].map(function(k){ return mez(a ? banca(k, c) : banco(k, c)).slice(0, 60).map(function(y){ return [k, y]; }); }))); }), r = [], i = 0, q, vis = {}, f;
  while (r.length < n && pilas.some(function(p){ return p.length; })){ q = pilas[i++ % pilas.length].pop(); if (!q) continue; f = q[1].f || q[1][0]; if (vis[f]) continue; vis[f] = 1; r.push(q); }
  return mez(r).map(function(x, j){ return (a ? pAva : pForm)(x[0], x[1], j % 2 === 0); }).sort(function(a, b){ return (a.k === "nom") - (b.k === "nom"); });
}

/* ---------- bancos por temas ---------- */
function test(l, niv){ return l.split("\n").map(function(x){ x = x.split("|"); return { n: x[0], q: x[1], r: x[2], m: x.slice(3, 5), s: x[5] || "" }; }).filter(function(x){ return x.n.indexOf(niv) >= 0; }); }
function pTest(x){ return { e: x.q, p: [opc("Respuesta", mez([x.r].concat(x.m)), x.r)], s: x.s, det: x.q }; }
/* cursos en los que entra | pregunta | correcta | incorrecta | incorrecta | explicación */
var MAT = "0|¿Qué propiedad sirve para identificar una sustancia pura?|La densidad|La masa|El volumen|La masa y el volumen dependen de la cantidad; la densidad, no.\n0|¿Cómo se llama el paso de sólido a gas sin pasar por líquido?|Sublimación|Condensación|Fusión|Le pasa, por ejemplo, al hielo seco (CO₂ sólido).\n0|¿Cómo se llama el paso de líquido a sólido?|Solidificación|Fusión|Condensación|Es el cambio contrario a la fusión.\n0|¿Qué le pasa a la temperatura del agua pura mientras hierve?|No cambia|Aumenta|Disminuye|El calor se gasta en el cambio de estado.\n0|¿Qué cambio es químico?|La oxidación del hierro|La fusión del hielo|La evaporación del alcohol|Se forma una sustancia nueva, el óxido de hierro.\n0|¿Qué cambio es físico?|Disolver azúcar en agua|Quemar papel|Cocer un huevo|El azúcar sigue siendo azúcar.\n0|¿Qué es el aire?|Una mezcla homogénea|Un compuesto|Un elemento|Es una mezcla de gases, sobre todo nitrógeno y oxígeno.\n0|¿Cuál es un compuesto?|El agua|El oxígeno|El aire|Está formada por hidrógeno y oxígeno unidos en proporción fija.\n0|¿Cuál es una mezcla heterogénea?|El granito|El agua salada|El acero|Se distinguen sus componentes a simple vista.\n0|¿Cómo separarías arena y agua?|Por filtración|Por destilación|Con un imán|La arena no se disuelve y se queda en el filtro.\n0|¿Cómo separarías agua y alcohol?|Por destilación|Por filtración|Por decantación|Tienen distinta temperatura de ebullición.\n0|¿Cómo separarías agua y aceite?|Por decantación|Por filtración|Con un imán|No se mezclan y tienen distinta densidad.\n0|¿Cómo obtendrías la sal del agua salada?|Por evaporación|Por filtración|Por decantación|El agua se evapora y la sal se queda.\n0|¿En qué estado las partículas están más separadas?|Gas|Líquido|Sólido|Por eso los gases se comprimen fácilmente.\n0|¿Qué estado tiene volumen fijo, pero no forma fija?|Líquido|Sólido|Gas|Se adapta a la forma del recipiente.\n0|En una disolución de sal en agua, ¿cuál es el soluto?|La sal|El agua|La mezcla|El soluto es lo que se disuelve; el agua es el disolvente.\n0|En una reacción química en un recipiente cerrado, la masa total…|No cambia|Aumenta|Disminuye|Es la ley de conservación de la masa, de Lavoisier.";
var ENL = "123|¿Entre qué tipo de elementos se forma un enlace iónico?|Un metal y un no metal|Dos no metales|Dos metales|El metal cede electrones y el no metal los gana.\n123|¿Qué comparten los átomos en un enlace covalente?|Pares de electrones|Protones|Neutrones|Cada enlace es un par de electrones compartido.\n123|¿Qué sustancia conduce la electricidad en estado sólido?|El cobre|El cloruro de sodio|El azúcar|Los metales tienen electrones que se mueven con libertad.\n123|¿Cuándo conduce la electricidad el NaCl?|Fundido o disuelto|Sólido|Nunca|Hace falta que los iones puedan moverse.\n123|¿Qué tipo de sustancias suelen ser gases a temperatura ambiente?|Las covalentes moleculares|Las iónicas|Las metálicas|Las fuerzas entre moléculas son débiles.\n123|¿Por qué los metales son dúctiles y maleables?|Las capas de iones se deslizan sin romper el enlace|Tienen moléculas pequeñas|Sus electrones están fijos|La nube de electrones mantiene unidos los iones.\n12|¿Cuántos electrones suelen tener los átomos en la última capa cuando son estables?|8|6|10|Es la regla del octeto (2 en el caso del helio).\n234|¿Cuántos enlaces hay entre los átomos de N₂?|Tres|Uno|Dos|Cada nitrógeno necesita 3 electrones: N≡N.\n234|¿Cuántos enlaces hay entre los átomos de O₂?|Dos|Uno|Tres|Cada oxígeno necesita 2 electrones: O=O.\n345|¿Por qué el agua hierve a mayor temperatura que el H₂S?|Por los enlaces de hidrógeno|Por su mayor masa molar|Porque es iónica|Hay enlaces de hidrógeno cuando el H está unido a F, O o N.\n345|¿Qué fuerzas hay entre las moléculas de I₂?|Fuerzas de dispersión de London|Enlaces de hidrógeno|Fuerzas ion-ion|Es una molécula apolar.\n345|¿Qué compuesto tiene mayor energía de red?|MgO|NaCl|KBr|Las cargas son mayores (2+ y 2−) y los iones, pequeños.\n345|¿Qué sustancia es un sólido covalente en red?|El diamante|El hielo|El hierro|Todos los átomos están unidos por enlaces covalentes: es muy duro.\n345|¿Por qué el CO₂ es apolar si sus enlaces son polares?|Es lineal y los dipolos se anulan|Tiene enlaces dobles|Es un compuesto iónico|Los dos dipolos son iguales y opuestos.\n345|¿Qué fuerza intermolecular predomina en el HF líquido?|Enlaces de hidrógeno|London|Ion-dipolo|El H está unido a un átomo pequeño y muy electronegativo.\n345|Al bajar de F₂ a I₂, la temperatura de ebullición…|Aumenta, por las fuerzas de London|Disminuye|No cambia|Cuantos más electrones, mayores son las fuerzas de dispersión.\n5|Según la teoría de orbitales moleculares, el O₂ es…|Paramagnético|Diamagnético|Iónico|Tiene 2 electrones desapareados en orbitales π antienlazantes.\n5|¿Cuál es el orden de enlace del O₂⁺?|2,5|2|1,5|Pierde un electrón antienlazante del O₂.\n5|¿Cuál es el orden de enlace del N₂?|3|2|2,5|(10 enlazantes − 4 antienlazantes)/2, contando los electrones de valencia y los 1s.\n5|¿Qué especie no existe según la teoría de orbitales moleculares?|He₂|H₂⁺|He₂⁺|Su orden de enlace es 0.";
var TIP = { "iónico": "NaCl KBr CaF₂ MgO Li₂O Al₂O₃ BaCl₂ K₂S", "covalente": "H₂O CO₂ NH₃ CH₄ HCl O₂ N₂ Cl₂ SO₂ PCl₃", "metálico": "Fe Cu Al Na Ag Mg Au Zn" };
/* molécula, geometría, pares libres del átomo central, ¿polar?, hibridación, primer curso */
var GEO = "CO₂ lineal 0 0 sp 3|BeCl₂ lineal 0 0 sp 3|BF₃ triangular_plana 0 0 sp² 3|SO₃ triangular_plana 0 0 sp² 3|CH₄ tetraédrica 0 0 sp³ 3|CCl₄ tetraédrica 0 0 sp³ 3|SiH₄ tetraédrica 0 0 sp³ 3|CHCl₃ tetraédrica 0 1 sp³ 3|NH₃ piramidal_trigonal 1 1 sp³ 3|PCl₃ piramidal_trigonal 1 1 sp³ 3|NF₃ piramidal_trigonal 1 1 sp³ 3|H₂O angular 2 1 sp³ 3|OF₂ angular 2 1 sp³ 3|SO₂ angular 1 1 sp² 3|HCN lineal 0 1 sp 3|PCl₅ bipirámide_trigonal 0 0 - 5|SF₆ octaédrica 0 0 - 5|SF₄ balancín 1 1 - 5|ClF₃ forma_de_T 2 1 - 5|XeF₂ lineal 3 0 - 5|XeF₄ plana_cuadrada 2 0 - 5|BrF₅ pirámide_cuadrada 1 1 - 5".split("|").map(function(x){ x = x.replace(/_/g, " ").match(/^(\S+) (.+) (\d) (\d) (\S+) (\d)$/); return { m: x[1], g: x[2], l: +x[3], p: +x[4], h: x[5], c: +x[6] }; });
/* ecuaciones: nivel y coeficientes */
var AJU = "0 H₂+O₂>H₂O 2,1,2|0 N₂+H₂>NH₃ 1,3,2|0 Na+Cl₂>NaCl 2,1,2|0 Mg+O₂>MgO 2,1,2|0 H₂+Cl₂>HCl 1,1,2|0 H₂O₂>H₂O+O₂ 2,2,1|0 C+O₂>CO 2,1,2|0 SO₂+O₂>SO₃ 2,1,2|0 NO+O₂>NO₂ 2,1,2|0 O₂>O₃ 3,2|0 K+Cl₂>KCl 2,1,2|0 KClO₃>KCl+O₂ 2,2,3|0 Zn+HCl>ZnCl₂+H₂ 1,2,1,1|0 CH₄+O₂>CO₂+H₂O 1,2,1,2|1 Fe+O₂>Fe₂O₃ 4,3,2|1 Al+O₂>Al₂O₃ 4,3,2|1 Al+HCl>AlCl₃+H₂ 2,6,2,3|1 C₃H₈+O₂>CO₂+H₂O 1,5,3,4|1 Fe₂O₃+CO>Fe+CO₂ 1,3,2,3|1 NaOH+H₂SO₄>Na₂SO₄+H₂O 2,1,1,2|1 CaCO₃+HCl>CaCl₂+CO₂+H₂O 1,2,1,1,1|1 Na+H₂O>NaOH+H₂ 2,2,2,1|1 C₂H₆O+O₂>CO₂+H₂O 1,3,2,3|1 N₂O₅+H₂O>HNO₃ 1,1,2|1 Pb(NO₃)₂+KI>PbI₂+KNO₃ 1,2,1,2|1 C₆H₁₂O₆>C₂H₆O+CO₂ 1,2,2|1 CuO+NH₃>Cu+N₂+H₂O 3,2,3,1,3|2 NH₃+O₂>NO+H₂O 4,5,4,6|2 C₄H₁₀+O₂>CO₂+H₂O 2,13,8,10|2 FeS₂+O₂>Fe₂O₃+SO₂ 4,11,2,8|2 Al₂(SO₄)₃+Ca(OH)₂>Al(OH)₃+CaSO₄ 1,3,2,3|2 Cu+HNO₃>Cu(NO₃)₂+NO+H₂O 3,8,3,2,4|2 H₃PO₄+Ca(OH)₂>Ca₃(PO₄)₂+H₂O 2,3,1,6|2 MnO₂+HCl>MnCl₂+Cl₂+H₂O 1,4,1,1,2|2 C₈H₁₈+O₂>CO₂+H₂O 2,25,16,18|2 Ca₃(PO₄)₂+H₂SO₄>CaSO₄+H₃PO₄ 1,3,3,2|2 KMnO₄+HCl>KCl+MnCl₂+Cl₂+H₂O 2,16,2,2,5,8|2 KNO₃+C>K₂CO₃+CO₂+N₂ 4,5,2,3,2".split("|").map(function(x){ x = x.split(" "); return { n: +x[0], l: x[1].split(">").map(function(s){ return s.split("+"); }), c: x[2].split(",").map(Number) }; });
/* isomería y grupos funcionales */
var ISO = "2345|¿Qué son dos isómeros?|Compuestos con la misma fórmula molecular y distinta estructura|Compuestos con el mismo grupo funcional|Átomos con distinto número de neutrones|Por ejemplo, el etanol y el dimetil éter: C₂H₆O.\n2345|El butano y el metilpropano son isómeros de…|Cadena|Posición|Función|Cambia el esqueleto de carbonos.\n2345|El propan-1-ol y el propan-2-ol son isómeros de…|Posición|Cadena|Función|Cambia el lugar del grupo –OH.\n2345|El etanol y el dimetil éter son isómeros de…|Función|Posición|Cadena|Uno es un alcohol y el otro, un éter.\n2345|El propanal y la propanona son isómeros de…|Función|Cadena|Posición|Aldehído y cetona, los dos C₃H₆O.\n345|¿Cuál presenta isomería cis-trans?|But-2-eno|But-1-eno|Propeno|Cada carbono del doble enlace tiene dos grupos distintos.\n345|¿Cuál tiene un carbono quiral?|Butan-2-ol|Propan-2-ol|Etanol|El C2 está unido a H, OH, CH₃ y C₂H₅.\n345|El ácido etanoico y el metanoato de metilo son isómeros de…|Función|Cadena|Posición|Los dos son C₂H₄O₂.\n345|¿Qué se forma al reaccionar un ácido carboxílico con un alcohol?|Un éster y agua|Un éter e hidrógeno|Una cetona y agua|Es la esterificación.\n345|¿Qué reacción da CH₂=CH₂ + H₂ → CH₃–CH₃?|Adición|Sustitución|Eliminación|Se rompe el doble enlace y se añaden átomos.\n345|¿Qué se obtiene al oxidar un alcohol secundario?|Una cetona|Un aldehído|Un éster|Uno primario da un aldehído y después un ácido.\n345|La deshidratación del etanol con H₂SO₄ en caliente da…|Eteno|Etano|Etanal|Es una eliminación: se pierde agua.\n5|¿Cuántos estereoisómeros puede tener una molécula con 2 carbonos quirales distintos?|4|2|3|Son 2ⁿ como máximo.\n5|¿Qué mecanismo sigue un haluro terciario con un nucleófilo débil?|SN1|SN2|E1cB|Pasa por un carbocatión terciario, que es estable.\n5|Dos estereoisómeros que no son imágenes especulares son…|Diastereoisómeros|Enantiómeros|Confórmeros|Tienen propiedades físicas distintas.";
var GRU = { "Alcohol": "CH₃–CH₂OH|CH₃–CHOH–CH₃|CH₃OH", "Éter": "CH₃–O–CH₃|CH₃–O–CH₂–CH₃", "Aldehído": "CH₃–CHO|CH₃–CH₂–CHO", "Cetona": "CH₃–CO–CH₃|CH₃–CO–CH₂–CH₃", "Ácido carboxílico": "CH₃–COOH|HCOOH", "Éster": "CH₃–COO–CH₃|HCOO–CH₂–CH₃", "Amina": "CH₃–NH₂|CH₃–NH–CH₃", "Amida": "CH₃–CO–NH₂|CH₃–CH₂–CO–NH₂" };
var PPQ = [[0, 1, 2, 3, 4, 5, 6, 14], [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 14, 15], [2, 3, 4, 7, 8, 9, 10, 11, 12, 14, 15, 16, 17, 18, 19, 20, 23, 24, 26, 32, 33, 36, 37], [8, 9, 10, 11, 12, 13, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 36, 37, 40, 41, 46], null, null];

/* ---------- generadores por tema: devuelven una lista de funciones que crean preguntas ---------- */
/* problema de los archivos por temas: { eq, q, datos, R, u, op, opr, opq, sol, err, tol } */
function pPro(f){
  var T = window.TTP_tema, p = [];
  if (f.op) p.push(opc(f.opq, f.op, f.op[f.opr], f.opm));
  if (f.R != null) p.push({ et: "Resultado", u: f.u, num: 1, v: T.num(f.R, 3).replace(/^-/, "−") + (f.u ? " " + f.u : ""), ok: function(t){ var r = T.leer(t); return !!(r && r.v) && r.v.some(function(v){ return f.tol ? Math.abs(v - f.R) <= f.tol : T.cerca(v, f.R, 0.02); }); },
    pi: function(t){ var r = T.leer(t), i; if (!r || !r.v) return "No se entiende el número."; for (i = 0; i < f.err.length; i++) if (!T.cerca(f.err[i][0], f.R, 0.03) && r.v.some(function(v){ return T.cerca(v, f.err[i][0], 0.012); })) return f.err[i][1]; return ""; } });
  return { e: f.q, eq: f.eq, d: f.datos, p: p, s: f.sol, det: f.det };
}
function pro(k, ts){ return function(){ var X = window.TTP_tema[k]; return ts.map(function(t){ return function(){ return pPro(X.G[t]()); }; }); }; }
function niv(k, n){ return function(){ return pro(k, window.TTP_tema[k].NIV[n].k)(); }; }
var signo = function(q){ return q ? (q > 0 ? "+" : "−") + Math.abs(q) : "0"; };
function pFac(c){ return function(){ return [0, 1].map(function(m){ return function(){
  var F = window.TTP_factores, f = F.crear(c, m), p = [], r = F.resul(f.R); if (f.si) p.push(opc("Unidad del SI", f.op, f.b.t, "Mira la magnitud: " + f.b.t + " es la unidad del Sistema Internacional."));
  p.push({ et: "Resultado", u: f.si ? "" : f.b.t, num: 1, v: r.n + " " + f.b.t, ok: function(t){ var x = F.leer(t); return !!(x && x.v) && (F.bien(f, x) || x.v.some(function(v){ return Math.abs(v - f.R) <= 0.01 * Math.abs(f.R); })); }, pi: function(t){ var x = F.leer(t); return x && x.v ? F.diag(f, x) : "No se entiende el número."; } });
  return { e: F.enunciado(f), d: f.datos, p: p, s: F.cadena(f, 1) + F.notas(f), det: "cambio de unidades" };
}; }); }; }
function pPar(n){ return function(){ return [function(){
  var P = window.TTP_particulas, f = P.crear(n, 3)[0], N = { s: "Átomo o ion", Z: "Número atómico, Z", A: "Número másico, A", p: "Protones", n: "Neutrones", e: "Electrones", q: "Carga" }, K = P.cols(n), val = function(k){ return k === "q" ? signo(f.v.q) : String(f.v[k]); };
  return { e: (n ? "Completa los datos de este átomo o ion" : "Completa los datos de este átomo neutro") + ": <b>" + f.dar.map(function(k){ return (k === "s" ? "" : N[k].toLowerCase().replace(", z", ", Z").replace(", a", ", A") + " = ") + val(k); }).join("; ") + "</b>.", p: K.filter(function(k){ return f.dar.indexOf(k) < 0 && !(n === 0 && k === "q"); }).map(function(k){ return { et: N[k], c: 1, v: val(k), ok: function(t){ return P.bien(f, k, t); }, pi: function(t){ return P.explica(f, k, t); } }; }), s: K.map(function(k){ return N[k] + ": <b>" + val(k) + "</b>"; }).join(" · "), det: "partículas de " + f.v.s };
}]; }; }
function pCon(n){ return function(){
  var C = window.TTP_config, E = { cfg: "Configuración electrónica", capa: "Electrones en la última capa", tot: "Electrones en total", grupo: "Grupo", periodo: "Periodo", desap: "Electrones desapareados", n: "n del último electrón", l: "ℓ del último electrón", sim: "Símbolo del elemento" };
  function a(){ var f = C.crear(n), K = f.k.filter(function(k){ return k !== "caja"; });
    return { e: f.inv ? "¿De qué elemento es " + (f.q ? "el ion con carga " + signo(f.q) : "el átomo neutro") + " con configuración <b>" + C.texto(f.c) + "</b>?" : "Escribe la configuración electrónica de <b>" + C.especie(f.Z, f.q) + "</b> (Z = " + f.Z + ") y completa los datos.", p: K.map(function(k){ return { et: E[k], c: k !== "cfg", ph: k === "cfg" ? "1s2 2s2 2p4" : "", v: k === "cfg" ? C.texto(f.c) : String(f.r[k]), ok: function(t){ return C.ver(f, k, t) === true; }, pi: function(t){ return C.pista(f, k, t); } }; }), s: C.solucion(f), det: "configuración de " + C.especie(f.Z, f.q) }; }
  function lim(s){ return String(s).replace(/mℓ/g, "m<sub>ℓ</sub>").replace(/mₛ/g, "m<sub>s</sub>"); }
  var q = (C.QN[n] || []).filter(function(t, i, l){ return l.indexOf(t) === i; }).map(function(t){ return function(){ var f = C.crearQ(n, t); return { e: f.e, p: f.c.map(function(c){ return { et: c.et, op: c.op, c: !c.op, v: c.v, ok: c.ok, pi: c.pi ? function(v){ return lim(c.pi(v)); } : null }; }), s: f.s, det: f.det }; }; });
  return n === 4 ? q : q.length ? [].concat.apply([], q.map(function(x){ return [a, x]; })) : [a];
}; }
function pPer(c){ return function(){
  var C = window.TTP_config, X = window.TTP_PPQ_EXTRA, l = PPQ[c] ? PPQ[c].map(function(i){ return X[i]; }) : X.slice(c === 4 ? 11 : 20), Z = c ? 56 : 38, r = mez(l).map(function(x){ return function(){ return { e: x[0], p: [opc("Respuesta", mez([x[1]].concat(x[2])), x[1])], s: x[3], det: x[0] }; }; });
  function el(){ var z; do z = 1 + Math.floor(Math.random() * Z); while (z > 20 && z < 24 || z > 30 && z < 35 || z > 38 && z < 47 || z === 49 || z === 52); return z; }
  function sim(){ var z = el(), n = C.nom[z - 1]; return Math.random() < 0.5 ? { e: "Escribe el símbolo del <b>" + n.toLowerCase() + "</b>.", p: [{ et: "Símbolo", c: 1, v: C.SIM[z - 1], ok: function(t){ return t.trim() === C.SIM[z - 1]; }, pi: function(t){ return t.trim().toLowerCase() === C.SIM[z - 1].toLowerCase() ? "La primera letra va en mayúscula y la segunda, en minúscula." : ""; } }], s: "", det: "símbolo de " + n } : { e: "¿Qué elemento tiene el símbolo <b>" + C.SIM[z - 1] + "</b>?", p: [{ et: "Nombre", v: n, ok: function(t){ return nNom(t) === nNom(n); } }], s: "", det: "elemento " + C.SIM[z - 1] }; }
  function gp(){ var z = el(); if (z > 38) z -= 18; return { e: "¿En qué grupo y periodo está el <b>" + C.nom[z - 1].toLowerCase() + "</b> (" + C.SIM[z - 1] + ", Z = " + z + ")?", p: [{ et: "Grupo", c: 1, v: String(C.grupo(z)), ok: function(t){ return +t === C.grupo(z) && !!t.trim(); } }, { et: "Periodo", c: 1, v: String(C.periodo(z)), ok: function(t){ return +t === C.periodo(z); } }], s: "", det: "grupo y periodo de " + C.SIM[z - 1] }; }
  return c < 2 ? [sim, r[0], gp, sim, r[1], sim, r[2], gp, sim, r[3]] : c < 3 ? [gp].concat(r.slice(0, 4), gp, r.slice(4)) : r;
}; }
function pEnl(c){ return function(){
  var t = mez(test(ENL, String(c))).map(function(x){ return function(){ return pTest(x); }; });
  function tip(){ var k = az(Object.keys(TIP)), m = az(TIP[k].split(" ")); return { e: "¿Qué tipo de enlace hay en <b>" + m + "</b>?", p: [opc("Enlace", ["Iónico", "Covalente", "Metálico"], may(k))], s: k === "iónico" ? "Es un metal con un no metal." : k === "covalente" ? "Solo tiene no metales." : "Es un metal.", det: "enlace de " + m }; }
  function geo(){ var L = GEO.filter(function(g){ return g.c <= c; }), x = az(c === 5 && Math.random() < 0.6 ? L.filter(function(g){ return g.c === 5; }) : L), o = [], p; L.forEach(function(g){ if (g.g !== x.g && o.indexOf(g.g) < 0) o.push(g.g); });
    p = [opc("Geometría", mez(mez(o).slice(0, 3).concat([x.g])).map(may), may(x.g)), { et: "Pares libres en el átomo central", c: 1, v: String(x.l), ok: function(s){ return s.trim() !== "" && +s === x.l; } }, opc("Polaridad", ["Polar", "Apolar"], x.p ? "Polar" : "Apolar")]; if (c > 3 && x.h !== "-") p.push(opc("Hibridación del átomo central", ["sp", "sp²", "sp³"], x.h));
    return { e: "Según la teoría RPECV, ¿cómo es la molécula <b>" + x.m + "</b>?", p: p, s: x.m + ": " + x.g + ", con " + x.l + (x.l === 1 ? " par libre" : " pares libres") + " en el átomo central. Es " + (x.p ? "polar: los dipolos no se anulan" : "apolar: los dipolos se anulan") + (c > 3 && x.h !== "-" ? ". Hibridación " + x.h : "") + ".", det: "geometría de " + x.m }; }
  return c < 3 ? [tip, t[0], tip, t[1], tip, t[2], t[3], tip, t[4], t[5]] : [geo, t[0], geo, t[1], c === 3 ? tip : geo, t[2], geo, t[3], c === 3 ? tip : geo, t[4], geo, t[5]];
}; }
function pAju(ns){ return function(){ return ajusta(AJU.filter(function(x){ return ns.indexOf(x.n) >= 0; })); }; }
function ajusta(L){ return mez(L).map(function(x){ return function(){
  function ec(c){ var i = 0; return x.l.map(function(l){ return l.map(function(s){ var k = c ? c[i++] : 1; return (k > 1 ? k + " " : "") + s; }).join(" + "); }).join(" → "); }
  return { e: "Ajusta la ecuación con los enteros más pequeños. Si un coeficiente es 1, escribe 1.", eq: ec(), p: [{ et: "Coeficientes", co: x.l, v: ec(x.c), ok: function(t){ return t === x.c.join(","); }, pi: function(t){ var a = t.split(",").map(Number), k = a[0] / x.c[0]; return k > 0 && a.every(function(v, i){ return Math.abs(v - k * x.c[i]) < 1e-9; }) ? "Está ajustada, pero hay que simplificar los coeficientes." : "Cuenta los átomos de cada elemento a los dos lados."; } }], s: "", det: "ajuste: " + ec(x.c) };
}; }); }
function pMat(){ return function(){
  var r = mez(test(MAT, "0")).map(function(x){ return function(){ return pTest(x); }; });
  function den(){ var S = az([["hierro", 7.9], ["aluminio", 2.7], ["cobre", 8.9], ["plomo", 11.3], ["aceite", 0.9], ["alcohol", 0.8], ["mercurio", 13.6]]), V = az([5, 10, 20, 25, 40, 50, 100, 200]), m = +(S[1] * V).toFixed(2), k = Math.floor(Math.random() * 3), R = [S[1], m, V][k], u = ["g/cm³", "g", "cm³"][k], N = function(x){ return String(x).replace(".", ","); };
    return { e: ["Un objeto de " + S[0] + " tiene una masa de " + N(m) + " g y ocupa " + V + " cm³. ¿Cuál es su densidad?", "¿Qué masa tienen " + V + " cm³ de " + S[0] + "?", "¿Qué volumen ocupan " + N(m) + " g de " + S[0] + "?"][k], d: k ? ["densidad = " + N(S[1]) + " g/cm³"] : [], p: [{ et: "Resultado", u: u, num: 1, v: N(R) + " " + u, ok: function(t){ var v = +String(t).replace(/\s/g, "").replace(",", "."); return !!String(t).trim() && Math.abs(v - R) <= 0.02 * R; } }], s: ["d = m/V = " + N(m) + "/" + V + " = <b>" + N(S[1]) + " g/cm³</b>", "m = d·V = " + N(S[1]) + "·" + V + " = <b>" + N(m) + " g</b>", "V = m/d = " + N(m) + "/" + N(S[1]) + " = <b>" + V + " cm³</b>"][k], det: "densidad" }; }
  return [den, r[0], r[1], den, r[2], r[3], den, r[4], r[5], r[6]];
}; }
function pOrg(c){ return function(){
  var t = mez(test(ISO, String(c))).map(function(x){ return function(){ return pTest(x); }; }), B = [].concat.apply([], Object.keys(ORG).map(function(k){ return banco(k, c).map(function(x){ return [k, x]; }); }));
  function gru(){ var k = az(Object.keys(GRU).slice(0, c < 3 ? 5 : 8)), o = mez(Object.keys(GRU).filter(function(x){ return x !== k; })).slice(0, 3), m = az(GRU[k].split("|")); return { e: "¿Qué tipo de compuesto es <b>" + m + "</b>?", p: [opc("Tipo", mez(o.concat([k])), k)], s: "", det: "grupo funcional de " + m }; }
  function nom(){ var x = az(B), q = pForm(x[0], x[1], false); q.e = "Escribe el nombre de " + q.e + "."; return q; }
  function fo(){ var x = az(B), q = pForm(x[0], x[1], true); q.e = "Elige la fórmula: " + q.e + "."; return q; }
  return [nom, t[0], gru, nom, fo, t[1], nom, gru, t[2], fo, nom, t[3]];
}; }
/* temas: id, nombre, tema en «Mi progreso», archivos y un generador por curso (null: no entra) */
var TEM = [
  ["unidades", "Cambio de unidades", "unidades", ["fac"], [0, 1, 2, 3, 4, 5].map(pFac)],
  ["materia", "La materia y sus cambios", null, [], [pMat()]],
  ["atomo", "Protones, neutrones y electrones", "atomo", ["par"], [pPar(0), pPar(1), pPar(2)]],
  ["tabla-periodica", "Tabla periódica y propiedades", "periodica", ["con", "ppq"], [0, 1, 2, 3, 4, 5].map(pPer)],
  ["configuracion", "Configuración electrónica", "atomo", ["con"], [null].concat([0, 1, 2, 3, 4].map(pCon))],
  ["enlace", "Enlace químico", "enlace", [], [null].concat([1, 2, 3, 4, 5].map(pEnl))],
  ["ajuste", "Ajuste de ecuaciones", null, [], [pAju([0]), pAju([0, 1]), pAju([1, 2]), pAju([1, 2])]],
  ["estequiometria", "Estequiometría", "mol", ["pro", "est"], [null, niv("estequiometria", 0), niv("estequiometria", 1), niv("estequiometria", 2), niv("estequiometria", 3), niv("estequiometria", 3)]],
  ["gases", "Leyes de los gases", "gases", ["pro", "gas"], [null, niv("gases", 0), niv("gases", 1), niv("gases", 2), niv("gases", 3), niv("gases", 3)]],
  ["disoluciones", "Disoluciones", "disoluciones", ["pro", "dis"], [null, niv("disoluciones", 0), niv("disoluciones", 1), niv("disoluciones", 2), niv("disoluciones", 3), niv("disoluciones", 3)]],
  ["termoquimica", "Termoquímica", "termo", ["pro", "ter"], [null, null, null, pro("termo", ["cal", "hfo", "mez", "hes", "ene", "enl"]), pro("termo", ["hfo", "gib", "hes", "ent", "enl", "teq", "hde", "sig", "des"]), niv("termo", 3)]],
  ["cinetica", "Cinética química", "cin", ["pro", "cin"], [null, null, null, null, pro("cinetica", ["vme", "ord", "vin", "arr", "cat", "vre", "uni", "inv", "fac", "ark"]), pro("cinetica", ["in1", "ord", "t12", "arr", "mec", "in2", "tfr", "ark", "in0", "mec"])]],
  ["equilibrio", "Equilibrio químico", "eq", ["pro", "equ"], [null, null, null, null, pro("equilibrio", ["kc", "cha", "tab", "qk", "eqc", "kpc", "alf", "ppa"]), pro("equilibrio", ["vho", "eqc", "gib", "het", "alf", "per", "tab", "ppa"])]],
  ["solubilidad", "Solubilidad y precipitación", "ks", ["pro", "equ"], [null, null, null, null, pro("equilibrio", ["sol", "kps", "com", "pre"]), pro("equilibrio", ["com", "phs", "pre", "fra", "sol"])]],
  ["acido-base", "pH y ácido-base", "ph", ["pro", "ph"], [null, null, niv("acidobase", 0), niv("acidobase", 1), niv("acidobase", 2), niv("acidobase", 3)]],
  ["redox", "Redox y electroquímica", "elec", ["pro", "red"], [null, null, null, pro("redox", ["nox", "oxr", "aju"]), pro("redox", ["aju", "fem", "far", "oxr", "esp", "val", "tie", "pot", "gas", "int"]), pro("redox", ["ner", "aju", "gib", "ser", "lat", "keq", "val", "cnc", "eph", "int"])]],
  ["organica", "Química orgánica e isomería", "organica", ["fic"], [null, null, pOrg(2), pOrg(3), pOrg(4), pOrg(5)]]
];
function temas(c){ return TEM.filter(function(t){ return t[4][c]; }); }
function exTema(c, b, n, a){
  var L = b ? [TEM.filter(function(t){ return t[0] === b; })[0]] : temas(c), G = L.map(function(t){ return (a ? window.TTP_avanzado.T[t[0]] : t[4])[c](); }), r = [], vis = {}, i = 0, g = 0, k, q;
  if (!b){ var o = mez(L.map(function(_, j){ return j; })); L = o.map(function(j){ return L[j]; }); G = o.map(function(j){ return mez(G[j]); }); }
  while (r.length < n && g++ < 600){ k = b ? 0 : i % L.length; var f = G[k][Math.floor(b ? i : i / L.length) % G[k].length]; i++; if (!f) continue; q = f(); if (vis[q.e + (q.eq || "")]) continue; vis[q.e + (q.eq || "")] = 1; q.t = L[k]; r.push(q); }
  return r;
}

/* ---------- examen ---------- */
var X = { f: { tit: "Formulación", l: function(c){ return BLO.filter(function(b){ return b[3] <= c; }); }, todo: "Todos los bloques juntos" }, t: { tit: "Por temas", l: temas, todo: "Todos los temas del curso" } };
function titulo(E){ var l = X[E.m].l(E.c).filter(function(b){ return b[0] === E.b; })[0]; return (E.m === "f" ? "Formulación: " + (l ? l[1].replace("Orgánica: ", "orgánica, ") : "todos los bloques") : l ? l[1] : "Todos los temas") + " · " + CUR[E.c][1] + (E.n ? " · Avanzado" : ""); }
function archivos(E){ var l = E.m === "f" ? ["fic"] : (E.b ? TEM.filter(function(t){ return t[0] === E.b; }) : temas(E.c)).reduce(function(a, t){ return a.concat(t[3].filter(function(x){ return a.indexOf(x) < 0; })); }, []); return E.n ? l.concat(["pro", "ava"].filter(function(x){ return l.indexOf(x) < 0; })) : l; }
function preguntas(E){ var u = CUR[E.c]; return conSemilla(E.s, function(){ return E.m === "f" ? exForm(E.c, E.b, u[4], E.n) : exTema(E.c, E.b, u[3], E.n); }); }
/* puntos de una pregunta (0 a 1): cada apartado vale lo mismo */
function puntua(q, r){ return q.p.reduce(function(a, p, j){ return a + (r && String(r[j] || "").trim() && p.ok(String(r[j])) ? 1 : 0); }, 0) / q.p.length; }
window.TTP_examenes = { CUR: CUR, BLO: BLO, TEM: TEM, X: X, preguntas: preguntas, archivos: archivos, puntua: puntua, ARCH: ARCH, ORG: ORG, okNom: okNom, nFor: nFor, AJU: AJU, titulo: titulo, gen: { nFor: nFor, pForm: pForm, pFac: pFac, pPar: pPar, pCon: pCon, pAju: pAju, ajusta: ajusta, pro: pro } };

var el = document.getElementById("ttpx"); if (!el) return;
var CL = "ttp_examen", CH = "ttp_examenes", E = { m: "f", c: 0, b: "", s: 0, n: 0 }, Q = null, rel = null, puestos = {};
function lee(k, d){ try { return JSON.parse(localStorage.getItem(k)) || d; } catch(e){ return d; } }
function pon(k, v){ try { if (v == null) localStorage.removeItem(k); else localStorage.setItem(k, JSON.stringify(v)); } catch(e){} }
function evento(n){ try { window.goatcounter.count({ path: "evento/" + n, title: n, event: true }); } catch(e){} }
function carga(l, ok, mal){ var i = 0; (function sig(){ if (i >= l.length) return ok(); var k = l[i++]; if (puestos[k]) return sig(); var s = document.createElement("script"); s.src = "/assets/js/" + ARCH[k]; s.onload = function(){ puestos[k] = 1; sig(); }; s.onerror = mal; document.head.appendChild(s); })(); }
function codigo(){ return CUR[E.c][0] + (E.n ? "-avanzado" : "") + "/" + (E.m === "f" ? "formulacion" : "temas") + "/" + (E.b || "todo"); }
function deCodigo(h){ var a = decodeURIComponent(h).split("/"), v = /-avanzado$/.test(a[0]), c = CUR.map(function(x){ return x[0]; }).indexOf(a[0].replace(/-avanzado$/, "")), m = a[1] === "temas" ? "t" : "f"; if (c < 0) return false; E.c = c; E.n = v ? 1 : 0; E.m = m; E.b = X[m].l(c).some(function(b){ return b[0] === a[2]; }) ? a[2] : ""; E.s = /^\d{1,6}$/.test(a[3] || "") ? +a[3] : 0; return true; }
function boton(k, v, t, on){ return '<button type="button" data-' + k + '="' + v + '" aria-pressed="' + on + '">' + t + "</button>"; }
function reloj(ms){ var s = Math.max(0, Math.ceil(ms / 1000)), m = Math.floor(s / 60); return m + ":" + ("0" + s % 60).slice(-2); }
function nota(x){ return (Math.round(x * 10) / 10).toFixed(1).replace(".", ","); }

function inicio(msg){
  clearInterval(rel); Q = null; var u = CUR[E.c], h = lee(CH, []);
  el.innerHTML = (msg ? "<p><b>" + msg + "</b></p>" : "") + '<div class="ttpx-g" role="group" aria-label="Tipo de examen">' + ["f", "t"].map(function(m){ return boton("m", m, X[m].tit, E.m === m); }).join("") + '</div><h3>Curso</h3><div class="ttpx-g">' + CUR.map(function(c, i){ return boton("c", i, c[1], E.c === i); }).join("") + '</div><h3>Nivel</h3><div class="ttpx-g" role="group" aria-label="Nivel">' + ["Normal", "Avanzado"].map(function(t, i){ return boton("n", i, t, E.n === i); }).join("") + "</div>" + '<p class="ttpx-d">' + (E.n ? E.m === "f" ? "Los compuestos más difíciles del curso, con los dos nombres y el estado de oxidación." : "Problemas de varios pasos, con el mismo temario del curso." : "Las preguntas básicas del curso.") + "</p><h3>" + (E.m === "f" ? "Bloque" : "Tema") + '</h3><div class="ttpx-g">' + [["", X[E.m].todo]].concat(X[E.m].l(E.c)).map(function(b){ return boton("b", b[0], b[1], E.b === b[0]); }).join("") + "</div>" +
    '<div class="ttpx-r"><p><b>' + titulo(E) + "</b><br>" + (E.m === "f" ? "Hasta " + u[4] + " compuestos" : u[3] + " preguntas") + " · " + u[2] + " minutos · se corrige solo, con nota sobre 10" + (E.s ? "<br>Modelo " + E.s : "") + '</p><div class="ttpx-g"><button type="button" class="k" data-a="ini">Empezar el examen</button><button type="button" data-a="imp">Imprimir con soluciones</button></div><p class="ttpx-d">El tiempo empieza al pulsar el botón y no se para aunque cierres la página. Lo que escribas se guarda en este dispositivo.</p></div>' +
    (h.length ? "<h3>Tus últimos exámenes</h3><div class=\"tbl\"><table><tr><th>Fecha</th><th>Examen</th><th>Tiempo</th><th>Nota</th></tr>" + h.slice(0, 8).map(function(x){ return "<tr><td>" + new Date(x.d).toLocaleDateString("es-ES") + "</td><td>" + esc(x.t) + "</td><td>" + (+x.m || 0) + " min</td><td><b>" + nota(+x.n || 0) + "</b></td></tr>"; }).join("") + "</table></div>" : "");
}
function campo(p, i, j, v, fin, ok){
  var id = "x" + i + "-" + j, at = ' data-i="' + i + '" data-j="' + j + '"' + (fin ? " disabled" : ""), cl = fin ? ok ? " b" : " m" : "";
  if (p.op) return '<fieldset class="ttpx-o' + cl + '"><legend>' + p.et + "</legend>" + p.op.map(function(o, k){ return '<label><input type="radio" name="' + id + '" value="' + k + '"' + at + (v === o ? " checked" : "") + "><span>" + o + "</span></label>"; }).join("") + "</fieldset>";
  if (p.co){ var a = String(v || "").split(","), n = 0; return '<div class="ttpx-c' + cl + '">' + p.co.map(function(l){ return l.map(function(s){ var k = n++; return '<span><input type="text" inputmode="numeric" maxlength="2" autocomplete="off" aria-label="Coeficiente de ' + s + '" data-n="' + k + '" value="' + esc(a[k] || "") + '"' + at + ">" + s + "</span>"; }).join("<i>+</i>"); }).join("<i>→</i>") + "</div>"; }
  return '<div class="ttpx-i' + (p.c ? " c" : "") + cl + '"><label for="' + id + '">' + p.et + '</label><div><input id="' + id + '" type="text"' + (p.num ? ' inputmode="decimal"' : "") + ' autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" maxlength="80" placeholder="' + (p.ph || "") + '" value="' + esc(v || "") + '"' + at + ">" + (p.u ? "<span>" + p.u + "</span>" : "") + "</div></div>";
}
function cuerpo(q){ return '<p class="ttpx-e">' + q.e + "</p>" + (q.eq && !(q.p[0].co) ? '<p class="ttpx-eq">' + q.eq + "</p>" : "") + (q.d && q.d.length ? '<p class="ttpx-d">Datos: ' + q.d.join(" · ") + "</p>" : ""); }
function hechas(){ return Q.filter(function(q, i){ return (E.r[i] || []).some(function(v){ return String(v || "").replace(/,/g, "").trim(); }); }).length; }
function lista(fin){
  var f = E.m === "f", ant = "";
  return Q.map(function(q, i){
    var r = E.r[i] || [], n = fin ? puntua(q, r) : 0, cab = "", sol = "";
    if (f && q.k !== ant){ ant = q.k; cab = "<h3>" + (q.k === "for" ? "Escribe o elige la fórmula" : "Escribe el nombre") + "</h3>"; }
    if (fin){ sol = q.p.map(function(p, j){ var t = String(r[j] || "").trim(), b = t.replace(/,/g, "") && p.ok(t), a; if (b) return ""; a = t.replace(/,/g, "") && p.pi ? p.pi(t) : ""; return "<p><b>" + (q.p.length > 1 || !f ? p.et + ": " : "Correcto: ") + "</b>" + p.v + (t ? "" : " (sin contestar)") + (a ? "<br><span>" + a + "</span>" : "") + "</p>"; }).join("");
      if (n < 1) sol = '<div class="ttpx-s">' + sol + (q.s ? "<details><summary>Ver la solución</summary>" + q.s + "</details>" : "") + "</div>"; }
    return cab + '<section class="ttpx-p' + (f ? " fo" : "") + (f && q.p.length > 1 ? " mu" : "") + (fin ? n === 1 ? " b" : " m" : "") + '" aria-label="Pregunta ' + (i + 1) + '"><b class="ttpx-num">' + (i + 1) + "</b><div>" + cuerpo(q) + '<div class="ttpx-a">' + q.p.map(function(p, j){ var t = String(r[j] || ""); return campo(p, i, j, r[j], fin, fin && !!t.trim() && p.ok(t)); }).join("") + "</div>" + sol + "</div></section>";
  }).join("");
}
function examen(){
  el.innerHTML = '<div class="ttpx-b"><b role="timer" aria-label="Tiempo que queda" id="ttpx-t">' + reloj(E.fin - Date.now()) + '</b><span id="ttpx-h"></span><button type="button" class="k" data-a="ent">Entregar</button></div><p class="ttpx-v" id="ttpx-v" aria-live="polite"></p><h2>' + titulo(E) + '</h2><p class="ttpx-d">Modelo ' + E.s + ". " + (E.m === "f" ? "En los nombres valen la nomenclatura de Stock y la de prefijos, con o sin tildes. Puedes escribir las fórmulas sin subíndices: Fe2O3, SO4 2-." : "Usa coma decimal y 3 cifras significativas. Las potencias se escriben así: 3,2·10^-5.") + "</p>" + lista(false) + '<div class="ttpx-g"><button type="button" class="k" data-a="ent">Entregar el examen</button></div>';
  cuenta(); clearInterval(rel); rel = setInterval(tic, 500);
}
function cuenta(){ var h = document.getElementById("ttpx-h"); if (h) h.textContent = hechas() + " de " + Q.length + " contestadas"; }
function tic(){
  var q = E.fin - Date.now(), t = document.getElementById("ttpx-t"), v = document.getElementById("ttpx-v"), m = Math.ceil(q / 60000); if (!t) return clearInterval(rel);
  t.textContent = reloj(q); t.parentNode.classList.toggle("u", q < 300000);
  [10, 5, 1].forEach(function(x){ if (m === x && E.av !== x){ E.av = x; v.textContent = x === 1 ? "Queda 1 minuto." : "Quedan " + x + " minutos."; } });
  if (q <= 0) corrige("Se ha acabado el tiempo. Este es tu resultado:");
}
function guarda(){ pon(CL, { m: E.m, c: E.c, n: E.n, b: E.b, s: E.s, fin: E.fin, r: E.r }); }
function empieza(s, r, fin){
  E.s = s || 1 + Math.floor(Math.random() * 999999); el.innerHTML = "<p>Preparando el examen…</p>";
  carga(archivos(E), function(){
    window.TTP_config && (window.TTP_config.nom = window.TTP_config.nom || nombres()); Q = preguntas(E); E.r = r || []; E.fin = fin || Date.now() + CUR[E.c][2] * 60000; E.av = 0;
    if (E.fin <= Date.now()) return corrige("El tiempo se acabó mientras no estabas. Este es tu resultado:");
    guarda(); examen(); if (!r){ evento("examen-empezar"); el.scrollIntoView(); }
  }, function(){ inicio("No se ha podido cargar el examen. Comprueba la conexión y vuelve a intentarlo."); });
}
function nombres(){ return NOM.split(" "); }
function apunta(){
  try { var a = JSON.parse(localStorage.getItem("ttp_local") || "[]"); if (!Array.isArray(a)) a = [];
    Q.forEach(function(q, i){ var t = q.t ? q.t[2] : q.org ? "organica" : "formulacion"; if (!t || !(E.r[i] || []).some(function(v){ return String(v || "").trim(); })) return; a.push({ m: E.m === "f" ? "formulacion" : "problemas", t: t, n: String(E.c), a: puntua(q, E.r[i]) === 1, d: "examen: " + String(q.det || "").replace(/<[^>]+>/g, "").slice(0, 120), c: Date.now() }); });
    localStorage.setItem("ttp_local", JSON.stringify(a.slice(-300))); } catch(e){}
}
function corrige(msg){
  clearInterval(rel); var P = Q.map(function(q, i){ return puntua(q, E.r[i]); }), n = P.reduce(function(a, b){ return a + b; }, 0) / Q.length * 10, tot = CUR[E.c][2], min = Math.min(tot, Math.max(1, Math.ceil(tot - (E.fin - Date.now()) / 60000))), h = lee(CH, []), bien = P.filter(function(x){ return x === 1; }).length, med = P.filter(function(x){ return x > 0 && x < 1; }).length;
  pon(CL, null); apunta(); h.unshift({ d: Date.now(), t: titulo(E), n: n, m: min }); pon(CH, h.slice(0, 20)); evento("examen-entregar");
  el.innerHTML = (msg ? "<p><b>" + msg + "</b></p>" : "") + '<div class="ttpx-z" tabindex="-1"><b>' + nota(n) + "</b><p><b>" + titulo(E) + "</b><br>" + bien + " de " + Q.length + " correctas" + (med ? " y " + med + " a medias" : "") + " · " + min + " min de " + tot + " · modelo " + E.s + "</p></div>" + '<div class="ttpx-g"><button type="button" class="k" data-a="otro">Otro examen igual</button><button type="button" data-a="rep">Repetir este mismo</button><button type="button" data-a="cop">Copiar enlace a este modelo</button><button type="button" data-a="ele">Elegir otro</button></div><p class="ttpx-d" id="ttpx-m" aria-live="polite">Con el enlace, otra persona hace exactamente el mismo examen.</p><div id="ttpx-val"></div>' + lista(true);
  if (window.TTP_valorar) window.TTP_valorar(el.querySelector("#ttpx-val"), "examen/" + codigo(), E.s);
  el.scrollIntoView(); el.querySelector(".ttpx-z").focus({ preventScroll: true });
}
function entregar(){
  var f = Q.length - hechas(), v = document.getElementById("ttpx-v"); if (!f || E.seg) { E.seg = 0; return corrige(); }
  E.seg = 1; v.innerHTML = (f === 1 ? "Queda 1 pregunta" : "Quedan " + f + " preguntas") + ' sin contestar. <button type="button" data-a="ent">Entregar de todas formas</button> <button type="button" data-a="seg">Seguir</button>'; v.scrollIntoView({ block: "center" }); v.querySelector("button").focus();
}
function imprimir(){
  E.s = E.s || 1 + Math.floor(Math.random() * 999999);
  carga(archivos(E), function(){
    window.TTP_config && (window.TTP_config.nom = window.TTP_config.nom || nombres()); var L = preguntas(E), f = E.m === "f", v = document.querySelector(".ttpx-print"), d = document.createElement("div"), g = E.s; if (v) v.remove(); d.className = "ttpx-print";
    d.innerHTML = "<section><h1>" + titulo(E) + "</h1><p>Nombre: ______________________________ &nbsp; Fecha: __________ &nbsp; Tiempo: " + CUR[E.c][2] + " min &nbsp; Nota: ______</p><ol class=\"" + (f ? "d" : "h") + '">' + L.map(function(q){ return "<li>" + q.e + (q.eq ? "<br><b>" + q.eq + "</b>" : "") + (q.d && q.d.length ? "<br>Datos: " + q.d.join(" · ") : "") + q.p.map(function(p){ return p.op ? "<br>" + p.et + ": " + p.op.map(function(o){ return "☐ " + o; }).join(" &nbsp; ") : L.length && q.p.length > 1 ? "<br>" + p.et + ": __________" : ""; }).join("") + "</li>"; }).join("") + "</ol><p>Modelo " + g + " · tutablaperiodica.com/examenes</p></section><section><h1>Soluciones · modelo " + g + '</h1><ol class="' + (f ? "d" : "") + '">' + L.map(function(q){ return "<li>" + (f ? q.e + ": " : "") + q.p.map(function(p){ return (q.p.length > 1 ? p.et + ": " : "") + "<b>" + p.v + "</b>"; }).join(" · ") + "</li>"; }).join("") + "</ol></section>";
    document.body.appendChild(d); document.body.classList.add("ttpx-imp"); evento("examen-imprimir"); E.s = 0;
    function fin(){ document.body.classList.remove("ttpx-imp"); window.removeEventListener("afterprint", fin); } window.addEventListener("afterprint", fin); window.print();
  }, function(){ inicio("No se ha podido cargar el examen. Comprueba la conexión."); });
}
function anota(t){
  var i = +t.dataset.i, j = +t.dataset.j, r = E.r[i] = E.r[i] || []; if (t.dataset.i == null || !Q) return;
  if (t.type === "radio") r[j] = Q[i].p[j].op[+t.value]; else if (t.dataset.n != null) r[j] = [].map.call(t.closest(".ttpx-c").querySelectorAll("input"), function(x){ return x.value.trim(); }).join(","); else r[j] = t.value;
  E.seg = 0; cuenta(); guarda();
}
el.addEventListener("input", function(e){ anota(e.target); });
el.addEventListener("change", function(e){ if (e.target.type === "radio") anota(e.target); });
el.addEventListener("keydown", function(e){ if (e.key !== "Enter" || e.target.tagName !== "INPUT") return; e.preventDefault(); var l = [].slice.call(el.querySelectorAll("input:not([disabled])")), s = l[l.indexOf(e.target) + 1]; if (s) s.focus(); });
el.addEventListener("click", function(e){
  var b = e.target.closest("button"), D, s; if (!b) return; D = b.dataset;
  if (D.m != null){ E.m = D.m; E.b = ""; E.s = 0; s = '[data-m="' + D.m + '"]'; } if (D.c != null){ E.c = +D.c; if (!X[E.m].l(E.c).some(function(x){ return x[0] === E.b; })) E.b = ""; E.s = 0; s = '[data-c="' + D.c + '"]'; } if (D.n != null && b.tagName === "BUTTON"){ E.n = +D.n; E.s = 0; s = '[data-n="' + D.n + '"]'; } if (D.b != null){ E.b = D.b; E.s = 0; s = '[data-b="' + D.b + '"]'; }
  if (s){ inicio(); try { history.replaceState(null, "", "#" + codigo()); } catch(x){} el.querySelector(s).focus({ preventScroll: true }); return; }
  if (D.a === "ini") empieza(E.s); if (D.a === "imp") imprimir(); if (D.a === "ent") entregar(); if (D.a === "seg"){ E.seg = 0; document.getElementById("ttpx-v").textContent = ""; }
  if (D.a === "otro") empieza(0); if (D.a === "rep") empieza(E.s); if (D.a === "ele"){ E.s = 0; inicio(); el.scrollIntoView(); }
  if (D.a === "cop"){ var u = location.origin + "/examenes/#" + codigo() + "/" + E.s, m = document.getElementById("ttpx-m"); if (navigator.clipboard) navigator.clipboard.writeText(u).then(function(){ m.textContent = "Enlace copiado: " + u; }, function(){ m.textContent = u; }); else m.textContent = u; }
});
var css = document.createElement("style");
css.textContent = "#ttpx button{font:inherit;font-weight:700;font-size:.92rem;min-height:42px;padding:8px 15px;border:1px solid var(--border);background:var(--card2);color:var(--text);cursor:pointer}#ttpx button:hover{border-color:var(--accent)}#ttpx button[aria-pressed=true]{background:var(--sel);color:var(--selt);border-color:transparent}#ttpx button.k{background:var(--pri);color:#fff}#ttpx h3{margin:18px 0 6px}#ttpx{scroll-margin-top:12px}.ttpx-g{display:flex;flex-wrap:wrap;gap:8px;margin:8px 0 14px}.ttpx-d{color:var(--muted);font-size:.92rem}.ttpx-r{border:2px solid var(--linea);padding:4px 18px 8px;margin:20px 0}" +
  ".ttpx-b{position:sticky;top:0;z-index:5;display:flex;align-items:center;gap:16px;padding:10px 14px;background:var(--linea);color:var(--bg);margin-bottom:14px}.ttpx-b>b{font-size:1.5rem;font-variant-numeric:tabular-nums}.ttpx-b span{flex:1}.ttpx-b.u{background:var(--err)}.ttpx-v:empty{display:none}.ttpx-v{font-weight:700}.ttpx-p{display:grid;grid-template-columns:34px 1fr;padding:16px 0;border-bottom:1px solid var(--border);scroll-margin-top:80px}.ttpx-p.b{border-left:6px solid var(--ok);padding-left:12px}.ttpx-p.m{border-left:6px solid var(--err);padding-left:12px}.ttpx-num{color:var(--accent)}.ttpx-e{margin:0 0 8px}.ttpx-eq{font-weight:700;margin:0 0 8px;overflow-wrap:anywhere}.ttpx-a{display:flex;flex-wrap:wrap;gap:12px 22px;align-items:flex-end}" +
  ".ttpx-p.fo>div{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.3fr);gap:6px 18px;align-items:center}.ttpx-p.fo .ttpx-e{margin:0;overflow-wrap:anywhere}.ttpx-p.fo .ttpx-s{grid-column:1/-1}.ttpx-p.fo label[for],.ttpx-p.fo legend{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)}.ttpx-p.mu label[for]{position:static;width:auto;height:auto;overflow:visible;clip-path:none}.ttpx-i{flex:1 1 220px;max-width:420px}.ttpx-i.c{flex:0 1 150px}.ttpx-i label,.ttpx-o legend{display:block;font-weight:700;font-size:.9rem;margin-bottom:4px;padding:0}.ttpx-i>div{display:flex;align-items:center;gap:8px;font-weight:700}#ttpx .ttpx-i input{width:100%;min-width:0;box-sizing:border-box}.ttpx-i span{white-space:nowrap}" +
  ".ttpx-o{border:0;padding:0;margin:0;flex:1 1 100%;min-width:0}.ttpx-o label{display:inline-flex;align-items:center;gap:8px;margin:0 18px 4px 0;min-height:38px;cursor:pointer}.ttpx-o input{width:20px;height:20px;flex:none;accent-color:var(--accent)}.ttpx-c{display:flex;flex-wrap:wrap;align-items:center;gap:8px;font-weight:700}.ttpx-c i{font-style:normal}.ttpx-c span{display:inline-flex;align-items:center;gap:6px}#ttpx .ttpx-c input{width:52px;text-align:center;padding:7px 2px 1px!important}.ttpx-i.b input,.ttpx-c.b input{border-color:var(--ok)!important}.ttpx-i.m input,.ttpx-c.m input{border-color:var(--err)!important}.ttpx-o.b input:checked+span{color:var(--ok);font-weight:700}.ttpx-o.m input:checked+span{color:var(--err);font-weight:700}" +
  ".ttpx-s{margin-top:10px;background:var(--card);padding:8px 14px}.ttpx-s p{margin:0 0 6px}.ttpx-s>p>b:first-child{color:var(--err)}.ttpx-z{display:flex;align-items:center;gap:20px;border:2px solid var(--linea);padding:8px 18px;outline:0}.ttpx-z>b{font-size:3.2rem;line-height:1;color:var(--err);font-family:var(--mano,inherit)}.ttpf-cad{display:flex;flex-wrap:wrap;align-items:center;gap:8px}.ttpf-fr{display:inline-flex;flex-direction:column;text-align:center}.ttpf-fr>span{padding:2px 6px}.ttpf-fr>span:first-child{border-bottom:2px solid currentColor}@media (max-width:640px){.ttpx-p.fo>div{grid-template-columns:1fr}.ttpx-b{gap:10px}.ttpx-b span{font-size:.85rem}.ttpx-p{grid-template-columns:28px 1fr}}" +
  ".ttpx-print{display:none}@media print{body.ttpx-imp{background:#fff!important}body.ttpx-imp>*:not(.ttpx-print){display:none!important}body.ttpx-imp .ttpx-print{display:block;color:#000;font:10.5pt Arial,sans-serif}.ttpx-print h1{font-size:14pt;margin:0 0 6pt;color:#000}.ttpx-print p{color:#000;margin:0 0 8pt}.ttpx-print li{break-inside:avoid;margin:0 0 8pt;color:#000}.ttpx-print ol{padding-left:20pt}.ttpx-print .d{columns:2;column-gap:20pt}.ttpx-print section:first-child .d li{padding-bottom:12pt;border-bottom:1px solid #777}.ttpx-print .h li{padding-bottom:60pt}.ttpx-print section+section{break-before:page}}";
document.head.appendChild(css);
var NOM = "Hidrógeno Helio Litio Berilio Boro Carbono Nitrógeno Oxígeno Flúor Neón Sodio Magnesio Aluminio Silicio Fósforo Azufre Cloro Argón Potasio Calcio Escandio Titanio Vanadio Cromo Manganeso Hierro Cobalto Níquel Cobre Cinc Galio Germanio Arsénico Selenio Bromo Kriptón Rubidio Estroncio Itrio Circonio Niobio Molibdeno Tecnecio Rutenio Rodio Paladio Plata Cadmio Indio Estaño Antimonio Telurio Yodo Xenón Cesio Bario";
var G = lee(CL, null), hay = deCodigo(location.hash.slice(1)), sem = E.s;
if (G && CUR[G.c] && X[G.m] && G.fin && (!(hay && sem) || G.s === sem && G.c === E.c && G.m === E.m && (G.b || "") === E.b && (G.n ? 1 : 0) === E.n)){ E.m = G.m; E.c = G.c; E.n = G.n ? 1 : 0; E.b = G.b || ""; empieza(G.s, G.r || [], G.fin); } else inicio();
window.addEventListener("hashchange", function(){ if (!Q && deCodigo(location.hash.slice(1))) inicio(); });
})();
