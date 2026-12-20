/* Tu Tabla Periódica · Privacidad: edad mínima para crear cuenta, borrar cuenta y menores sin límite */
(function(){
  "use strict";
  var EN = (document.documentElement.lang || "es").slice(0,2) === "en";
  var EDAD = 16;
  var T = EN ? {
    edad: "I am " + EDAD + " or older and I have read the <a href=\"/privacidad/\" target=\"_blank\" rel=\"noopener\">privacy policy</a>.",
    faltaEdad: "To create an account you must be " + EDAD + " or older and accept the privacy policy. If you are younger, you can use the whole site without an account and with no daily limit.",
    menor: "Under " + EDAD + "? Keep practising without an account and with no daily limit",
    menorOk: "Done! You can keep practising with no limit. Your answers are saved only on this device.",
    borrar: "Delete my account",
    seguro: "Delete your account? Your email, all your answers and your review list will be erased. This cannot be undone.",
    borrando: "Deleting…",
    borrada: "Your account has been deleted.",
    error: "The account could not be deleted. Try again later or write to tutablaperiodica9@gmail.com."
  } : {
    edad: "Tengo " + EDAD + " años o más y he leído la <a href=\"/privacidad/\" target=\"_blank\" rel=\"noopener\">política de privacidad</a>.",
    faltaEdad: "Para crear una cuenta tienes que tener " + EDAD + " años o más y aceptar la política de privacidad. Si eres menor, puedes usar toda la web sin cuenta y sin límite diario.",
    menor: "¿Tienes menos de " + EDAD + " años? Sigue practicando sin cuenta y sin límite diario",
    menorOk: "¡Listo! Puedes seguir practicando sin límite. Tus respuestas se guardan solo en este dispositivo.",
    borrar: "Borrar mi cuenta",
    seguro: "¿Borrar tu cuenta? Se eliminarán tu correo, todas tus respuestas y tu lista de repaso. No se puede deshacer.",
    borrando: "Borrando…",
    borrada: "Tu cuenta se ha borrado.",
    error: "No se ha podido borrar la cuenta. Inténtalo más tarde o escribe a tutablaperiodica9@gmail.com."
  };
  var MENOR = "ttp_menor";
  function get(k){ try { return localStorage.getItem(k); } catch(e){ return null; } }
  function set(k,v){ try { localStorage.setItem(k,v); } catch(e){} }
  function hoy(){ return "ttp_dia_" + new Date().toISOString().slice(0,10); }
  function esMenor(){ return get(MENOR) === "1"; }
  /* Los menores sin cuenta no tienen límite diario: el contador del día se mantiene a cero */
  function sinLimite(){ if (esMenor()) set(hoy(), "0"); }
  sinLimite();

  var css = document.createElement("style");
  css.textContent =
    ".ttpp-edad{display:flex;gap:8px;align-items:flex-start;margin:10px 0 4px;font-size:.85rem;color:var(--text);line-height:1.35;cursor:pointer}" +
    ".ttpp-edad input{margin-top:2px;flex:0 0 auto;width:18px;height:18px}" +
    ".ttpp-edad a,.ttp-card .ttp-sub a{color:var(--accent)}" +
    ".ttpp-menor{display:block;width:100%;margin-top:10px;padding:10px 12px;border:1px solid var(--border);border-radius:var(--radius-sm);background:none;color:var(--text);font:inherit;font-size:.88rem;cursor:pointer;text-align:center}" +
    ".ttpp-menor:hover,.ttpp-menor:focus{border-color:var(--accent)}" +
    ".ttpp-borrar{display:block;margin:18px auto 0;background:none;border:none;color:var(--err,#f87171);font:inherit;font-size:.85rem;text-decoration:underline;cursor:pointer}";
  document.head.appendChild(css);

  function msg(card, texto, tipo){
    var box = card.querySelector("#ttp-auth-msg");
    if (box) box.innerHTML = texto ? '<div class="ttp-msg ' + (tipo || "err") + '">' + texto + '</div>' : '';
  }

  /* ---------- ventana de entrar / registrarse ---------- */
  function prepararAuth(card){
    if (card.getAttribute("data-ttpp")) return;
    card.setAttribute("data-ttpp", "1");
    var signup = card.querySelector("#ttp-do-signup");
    if (signup){
      var lab = document.createElement("label");
      lab.className = "ttpp-edad";
      lab.innerHTML = '<input type="checkbox" id="ttpp-edad"><span>' + T.edad + '</span>';
      signup.parentNode.insertBefore(lab, signup);
      lab.querySelector("input").addEventListener("change", function(){ if (this.checked) msg(card, "", ""); });
      /* Se comprueba antes que el registro normal (fase de captura) */
      signup.addEventListener("click", function(e){
        var c = card.querySelector("#ttpp-edad");
        if (!c || !c.checked){
          e.preventDefault(); e.stopImmediatePropagation();
          msg(card, T.faltaEdad, "err");
          if (c) c.focus();
        }
      }, true);
    }
    /* Aviso de límite diario: opción para menores */
    if (card.querySelector(".ttp-msg.err") && !esMenor()){
      var b = document.createElement("button");
      b.type = "button"; b.className = "ttpp-menor"; b.textContent = T.menor;
      b.addEventListener("click", function(){
        set(MENOR, "1"); sinLimite();
        var ov = card.closest(".ttp-ov"); if (ov) ov.remove();
        avisar(T.menorOk);
      });
      card.appendChild(b);
    }
  }

  /* ---------- panel «Mi progreso»: borrar cuenta ---------- */
  var cliente = null;
  function sb(){
    if (!cliente && window.supabase && window.supabase.createClient){
      try { cliente = window.supabase.createClient("https://syvptabjyzrtevmyawif.supabase.co", "sb_publishable_n-2L1YFi-X6OH9DMfPAxKQ_qZ6g1ETR"); } catch(e){}
    }
    return cliente;
  }
  function prepararProgreso(card){
    if (card.getAttribute("data-ttpp")) return;
    card.setAttribute("data-ttpp", "1");
    var b = document.createElement("button");
    b.type = "button"; b.className = "ttpp-borrar"; b.textContent = T.borrar;
    b.addEventListener("click", function(){
      if (!window.confirm(T.seguro)) return;
      var c = sb(); if (!c){ window.alert(T.error); return; }
      b.disabled = true; b.textContent = T.borrando;
      c.rpc("borrar_mi_cuenta").then(function(r){
        if (r && r.error) throw r.error;
        return c.auth.signOut().catch(function(){});
      }).then(function(){
        try { localStorage.removeItem("sb-syvptabjyzrtevmyawif-auth-token"); } catch(e){}
        window.alert(T.borrada);
        window.location.reload();
      }).catch(function(){
        b.disabled = false; b.textContent = T.borrar;
        window.alert(T.error);
      });
    });
    card.appendChild(b);
  }

  function avisar(t){
    var d = document.createElement("div");
    d.className = "ttpr-toast"; d.setAttribute("role", "status"); d.textContent = t;
    document.body.appendChild(d);
    setTimeout(function(){ if (d.parentNode) d.remove(); }, 7000);
  }

  function revisar(){
    var cards = document.querySelectorAll(".ttp-ov .ttp-card");
    for (var i = 0; i < cards.length; i++){
      var card = cards[i];
      if (card.querySelector("#ttp-do-login")) prepararAuth(card);
      else if (card.querySelector("#ttp-logout")) prepararProgreso(card);
    }
  }
  new MutationObserver(revisar).observe(document.body, { childList: true });

  /* Cada respuesta de un menor sin cuenta deja el contador del día a cero */
  if (window.TTP && window.TTP.track){
    var orig = window.TTP.track;
    window.TTP.track = function(){
      sinLimite();
      var r = orig.apply(this, arguments);
      sinLimite();
      return r;
    };
  }
})();
