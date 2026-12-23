/* Tu Tabla Periódica · Fondo claro u oscuro, menú de temas e índice de la página. Se carga en <head>, antes de pintar.
   Usa la misma elección que la portada (localStorage «tp-theme»); si no hay ninguna, la del dispositivo. */
(function(){
"use strict";
var D = document, H = D.documentElement, en = H.lang === "en", b = null;
H.classList.add("js");
function lee(){
  var t = null; try { t = localStorage.getItem("tp-theme"); } catch(e){}
  return t === "light" || t === "dark" ? t : window.matchMedia && matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark";
}
function pon(t){
  H.setAttribute("data-theme", t); var m = D.querySelector('meta[name="theme-color"]'); if (m) m.setAttribute("content", t === "light" ? "#ffffff" : "#1b2925");
  if (b) b.textContent = t === "light" ? (en ? "Dark mode" : "Modo oscuro") : en ? "Light mode" : "Modo claro";
}
pon(lee());
/* al volver atrás o cambiarlo en otra pestaña */
function repasa(){ var t = lee(); if (t === H.getAttribute("data-theme")) return; if (D.getElementById("theme-toggle")) location.reload(); else pon(t); }
window.addEventListener("pageshow", function(e){ if (e.persisted) repasa(); });
window.addEventListener("storage", function(e){ if (e.key === "tp-theme" && !D.getElementById("theme-toggle")) pon(lee()); });
D.addEventListener("DOMContentLoaded", function(){
  var top = D.querySelector(".top"), men = D.querySelector(".top .menu"), ind = D.getElementById("indice"), w = D.querySelector(".wrap"), hs, l; if (!top) return;
  b = D.createElement("button"); b.type = "button"; b.className = "tema"; top.appendChild(b); pon(lee());
  b.addEventListener("click", function(){ var t = H.getAttribute("data-theme") === "light" ? "dark" : "light"; try { localStorage.setItem("tp-theme", t); } catch(e){} pon(t); });
  if (men && ind) men.addEventListener("click", function(){ men.setAttribute("aria-expanded", String(ind.classList.toggle("abierto"))); });
  /* «En esta página»: los apartados principales */
  hs = [].filter.call(D.querySelectorAll("main>h2"), function(h){ return h.offsetParent; }); if (hs.length < 4 || hs.length > 14) return;
  l = D.createElement("nav"); l.className = "enpag"; l.setAttribute("aria-label", en ? "On this page" : "En esta página"); l.innerHTML = "<b>" + (en ? "On this page" : "En esta página") + "</b>";
  hs.forEach(function(h, i){ var a = D.createElement("a"); if (!h.id) h.id = "apartado-" + (i + 1); a.href = "#" + h.id; a.textContent = h.textContent; l.appendChild(a); });
  w.classList.add("con-lista"); w.appendChild(l);
});
})();
