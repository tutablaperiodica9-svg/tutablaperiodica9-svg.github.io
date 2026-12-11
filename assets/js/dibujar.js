
/* Tu Tabla Periódica · Dibujar la molécula en formulación orgánica (todos los grupos) */
(function(){
  "use strict";
  var DATA = window.TTP_DRAW_DATA || [];
  if (!DATA.length) return;
  var EN = (document.documentElement.lang || "es").slice(0,2) === "en";
  var OCL_URL = "https://cdn.jsdelivr.net/npm/openchemlib@9.26.0/dist/openchemlib.js";
  var T = EN ? {
    btn: "✏️ Draw the molecule", title: "Draw:", check: "Check", clear: "Clear", close: "Close",
    loading: "Loading the editor…", loadErr: "The editor could not be loaded. Check your connection and try again.",
    help: "Use the left toolbar: bonds, benzene ring, and atoms (O, N, Cl…). You don't need to draw the H atoms.",
    empty: "Draw the molecule first.", pieces: "You drew separate pieces: join all the atoms into one molecule.",
    ok: "Correct! That's the molecule.",
    cDiff: "Check the carbon chain: you drew {a} C and {b} are needed.",
    hetero: "Check the functional group: the atoms other than C and H are not right.",
    hDiff: "Check the double/triple bonds and the rings: the number of hydrogens doesn't match.",
    iso: "The atoms are right, but they are arranged differently: check the positions (locants)."
  } : {
    btn: "✏️ Dibujar la molécula", title: "Dibuja:", check: "Comprobar", clear: "Borrar", close: "Cerrar",
    loading: "Cargando el editor…", loadErr: "No se ha podido cargar el editor. Revisa la conexión y vuelve a intentarlo.",
    help: "Usa la barra de la izquierda: enlaces, anillo de benceno y átomos (O, N, Cl…). No hace falta dibujar los H.",
    empty: "Primero dibuja la molécula.", pieces: "Has dibujado piezas sueltas: une todos los átomos en una sola molécula.",
    ok: "¡Correcto! Esa es la molécula.",
    cDiff: "Revisa la cadena: has dibujado {a} C y hacen falta {b}.",
    hetero: "Revisa el grupo funcional: los átomos distintos de C e H no coinciden.",
    hDiff: "Revisa los dobles/triples enlaces y los anillos: no coincide el número de hidrógenos.",
    iso: "Los átomos son correctos, pero están colocados de otra forma: revisa las posiciones (localizadores)."
  };
  function norm(s){ return String(s||"").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[\s\-–.,()\[\]]/g,""); }
  var BY = {};
  DATA.forEach(function(r){ r[2].forEach(function(n){ BY[norm(n)] = { f: r[0], s: r[1], name: r[2][0] }; }); });

  /* ---------- estilos ---------- */
  var css = document.createElement("style");
  css.textContent =
    ".ttpd-btn{margin-left:4px}" +
    ".ttpd-ov{position:fixed;inset:0;z-index:9600;background:rgba(2,6,23,.7);display:flex;align-items:center;justify-content:center;padding:12px}" +
    ".ttpd-box{width:100%;max-width:900px;height:min(94vh,780px);display:flex;flex-direction:column;gap:8px;background:var(--bg-card);border:1px solid var(--border);border-radius:var(--radius);box-shadow:var(--shadow);padding:14px;color:var(--text)}" +
    ".ttpd-top{display:flex;justify-content:space-between;align-items:center;gap:10px}" +
    ".ttpd-top h2{margin:0;font-size:1.05rem}.ttpd-top b{color:var(--accent)}" +
    ".ttpd-x{background:none;border:none;color:var(--text-muted);font-size:1.5rem;cursor:pointer;line-height:1}" +
    ".ttpd-help{margin:0;font-size:.82rem;color:var(--text-muted)}" +
    ".ttpd-ed{flex:1;min-height:240px;position:relative;background:#fff;border-radius:var(--radius-sm);overflow:hidden;touch-action:none}" +
    ".ttpd-ed .ttpd-load{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;color:#334155;font-weight:600}" +
    ".ttpd-msg{min-height:1.3em;font-size:.92rem;font-weight:600}.ttpd-msg.ok{color:var(--ok)}.ttpd-msg.err{color:var(--err,#f87171)}" +
    ".ttpd-act{display:flex;gap:8px;flex-wrap:wrap;justify-content:flex-end}" +
    "@media (max-width:640px){.ttpd-ov{padding:0}.ttpd-box{height:100%;max-width:none;border-radius:0}}";
  document.head.appendChild(css);

  /* ---------- botón junto a la respuesta ---------- */
  var input = document.getElementById("org-input"), box = document.getElementById("org-box");
  if (!input || !box) return;
  var btn = document.createElement("button");
  btn.type = "button"; btn.className = "btn btn-secondary ttpd-btn"; btn.textContent = T.btn; btn.style.display = "none";
  input.parentNode.appendChild(btn);
  var current = null;
  function detect(){
    var p = box.querySelector(".prompt-main");
    current = p ? (BY[norm(p.textContent)] || null) : null;
    btn.style.display = current ? "" : "none";
  }
  if (window.MutationObserver) new MutationObserver(detect).observe(box, { childList: true, subtree: true, characterData: true });
  detect();

  /* ---------- editor ---------- */
  var OCLp = null;
  function loadOCL(){ if (!OCLp) OCLp = import(OCL_URL).catch(function(e){ OCLp = null; throw e; }); return OCLp; }

  function normalize(OCL, m){
    var M = OCL.Molecule;
    m.removeExplicitHydrogens();
    m.stripStereoInformation();
    m.ensureHelperArrays(M.cHelperNeighbours);
    for (var a = 0; a < m.getAtoms(); a++){
      if (m.getAtomicNo(a) !== 7 || m.getAtomCharge(a) !== 0) continue;
      var os = [];
      for (var i = 0; i < m.getConnAtoms(a); i++){
        var o = m.getConnAtom(a, i);
        if (m.getAtomicNo(o) === 8 && m.getConnBondOrder(a, i) === 2 && m.getConnAtoms(o) === 1 && m.getAtomCharge(o) === 0) os.push([o, m.getConnBond(a, i)]);
      }
      if (os.length >= 2){ m.setBondType(os[0][1], M.cBondTypeSingle); m.setAtomCharge(a, 1); m.setAtomCharge(os[0][0], -1); m.ensureHelperArrays(M.cHelperNeighbours); }
    }
    return m;
  }
  function counts(f){ var c = {}; String(f).replace(/([A-Z][a-z]?)(\d*)/g, function(_, el, n){ c[el] = (c[el] || 0) + (n ? +n : 1); }); return c; }
  function heteroKey(c){ return Object.keys(c).filter(function(k){ return k !== "C" && k !== "H"; }).sort().map(function(k){ return k + c[k]; }).join(""); }

  function openDraw(){
    if (!current) return;
    var ex = current, ed = null, done = false;
    var ov = document.createElement("div"); ov.className = "ttpd-ov";
    ov.innerHTML = '<div class="ttpd-box" role="dialog" aria-modal="true"><div class="ttpd-top"><h2>' + T.title + ' <b></b></h2><button type="button" class="ttpd-x" aria-label="' + T.close + '">×</button></div>' +
      '<p class="ttpd-help">' + T.help + '</p><div class="ttpd-ed"><div class="ttpd-load">' + T.loading + '</div></div><div class="ttpd-msg" role="status"></div>' +
      '<div class="ttpd-act"><button type="button" class="btn btn-secondary ttpd-clear">' + T.clear + '</button><button type="button" class="btn btn-ok ttpd-check">' + T.check + '</button></div></div>';
    ov.querySelector(".ttpd-top b").textContent = ex.name.charAt(0).toUpperCase() + ex.name.slice(1);
    document.body.appendChild(ov);
    var host = ov.querySelector(".ttpd-ed"), msg = ov.querySelector(".ttpd-msg");
    function say(t, cls){ msg.textContent = t; msg.className = "ttpd-msg" + (cls ? " " + cls : ""); }
    function close(){ try { if (ed) ed.destroy(); } catch(e){} ov.remove(); document.removeEventListener("keydown", onKey); }
    function onKey(e){ if (e.key === "Escape") close(); }
    document.addEventListener("keydown", onKey);
    ov.addEventListener("click", function(e){ if (e.target === ov || e.target.closest(".ttpd-x")) close(); });

    loadOCL().then(function(OCL){
      host.innerHTML = "";
      /* Agrandar: la librería escala todo con devicePixelRatio la primera vez que dibuja. */
      var F = Math.max(1, Math.min(1.6, (host.clientHeight - 12) / 365));
      var real = window.devicePixelRatio || 1, faked = false, origDesc = Object.getOwnPropertyDescriptor(window, "devicePixelRatio");
      if (!window.__ttpdScaled){
        try { Object.defineProperty(window, "devicePixelRatio", { configurable: true, get: function(){ return real * F; } }); faked = true; } catch(e){}
        window.__ttpdScaled = true;
      }
      try { ed = new OCL.CanvasEditor(host); } finally { if (faked) { try { if (origDesc) Object.defineProperty(window, "devicePixelRatio", origDesc); else delete window.devicePixelRatio; } catch(e){} } }
      window.__ttpdEditor = ed;
      ov.querySelector(".ttpd-clear").onclick = function(){ ed.clearAll(); say(""); };
      ov.querySelector(".ttpd-check").onclick = function(){
        if (done) return;
        var drawn = ed.getMolecule();
        if (!drawn || drawn.getAllAtoms() === 0){ say(T.empty, "err"); return; }
        var m = OCL.Molecule.fromIDCode(drawn.getIDCode());
        if (m.getFragments().length > 1){ say(T.pieces, "err"); return; }
        normalize(OCL, m);
        var target = normalize(OCL, OCL.Molecule.fromSmiles(ex.s));
        var ok = m.getIDCode() === target.getIDCode();
        var fDrawn = m.getMolecularFormula().formula;
        var orgCheck = document.getElementById("org-check");
        if (ok){
          done = true; say(T.ok, "ok");
          input.value = ex.f; orgCheck.click();
          setTimeout(close, 1100);
        } else {
          var a = counts(fDrawn), b = counts(target.getMolecularFormula().formula), why;
          if ((a.C || 0) !== (b.C || 0)) why = T.cDiff.replace("{a}", a.C || 0).replace("{b}", b.C || 0);
          else if (heteroKey(a) !== heteroKey(b)) why = T.hetero;
          else if ((a.H || 0) !== (b.H || 0)) why = T.hDiff;
          else why = T.iso;
          say(why, "err");
          input.value = "✏ " + fDrawn; orgCheck.click();
        }
      };
    }).catch(function(){ host.innerHTML = '<div class="ttpd-load">' + T.loadErr + '</div>'; });
  }
  btn.addEventListener("click", openDraw);
})();
