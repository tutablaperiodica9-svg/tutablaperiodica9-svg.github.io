/* Tu Tabla Periódica · service worker: la web funciona también sin internet.
   - Páginas: primero internet (siempre la última versión); si no hay conexión, la copia guardada.
   - Archivos (/assets, iconos) y supabase-js: copia guardada al momento y actualización en segundo plano.
   - Nunca toca las estadísticas (GoatCounter) ni los datos de las cuentas (Supabase).
   Para vaciar todas las copias guardadas, cambia el número de CACHE. */
"use strict";
var CACHE = "ttp-2";
var BASE = ["/manifest.webmanifest", "/assets/base.css?v=1", "/assets/temas.css?v=3", "/assets/portada.css?v=2", "/assets/js/tema.js?v=2", "/assets/fuentes/IBMPlexSans-Regular-Latin1.woff2", "/assets/fuentes/IBMPlexSans-SemiBold-Latin1.woff2", "/assets/fuentes/IBMPlexSansCondensed-Bold-Latin1.woff2", "/favicon.svg", "/favicon-32.png", "/icon-192.png"];
var CDN = "https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2";
var ESPERA = 4000; /* ms que se espera a internet si ya hay copia de la página */

self.addEventListener("install", function(e){
  e.waitUntil(caches.open(CACHE).then(function(c){
    return Promise.all(BASE.map(function(u){ return c.add(u).catch(function(){}); }));
  }).then(function(){ return self.skipWaiting(); }));
});

self.addEventListener("activate", function(e){
  e.waitUntil(caches.keys().then(function(ks){
    return Promise.all(ks.filter(function(k){ return k.indexOf("ttp-") === 0 && k !== CACHE; }).map(function(k){ return caches.delete(k); }));
  }).then(function(){ return self.clients.claim(); }));
});

function propia(u){ return u.origin === self.location.origin; }
function archivo(u){ return propia(u) && (u.pathname.indexOf("/assets/") === 0 || /\.(png|svg|css|js|woff2|webmanifest)$/.test(u.pathname)); }
function buena(r){ return r && r.ok && !r.redirected && r.type !== "opaque"; }

function guardarPagina(c, u, r){ return buena(r) ? c.put(u.origin + u.pathname, r) : Promise.resolve(); }
function guardarArchivo(c, url, r){
  if (!buena(r)) return Promise.resolve();
  return c.put(url, r).then(function(){
    /* borra las versiones anteriores del mismo archivo (?v=) */
    return c.keys(url, { ignoreSearch: true }).then(function(ks){
      return Promise.all(ks.filter(function(k){ return k.url !== url; }).map(function(k){ return c.delete(k); }));
    });
  });
}
function pedir(url){ return url === CDN ? fetch(url, { mode: "cors", credentials: "omit" }) : fetch(url); }

function sinConexion(u){
  var en = u.pathname.indexOf("/en/") === 0;
  var h = '<!DOCTYPE html><html lang="' + (en ? "en" : "es") + '"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="robots" content="noindex"><title>' +
    (en ? "No connection" : "Sin conexión") + ' | Tu Tabla Periódica</title><style>body{margin:0;min-height:100vh;display:flex;align-items:center;justify-content:center;background:#fff;color:#17212e;font-family:system-ui,"Segoe UI",Roboto,Arial,sans-serif;text-align:center;line-height:1.6}div{max-width:420px;padding:24px}a,button{display:inline-block;margin:6px;padding:11px 18px;border-radius:3px;border:1px solid #0b5cad;background:none;color:#0b5cad;font:inherit;font-weight:700;text-decoration:none;cursor:pointer}</style></head><body><div><h1>' +
    (en ? "You are offline" : "Estás sin conexión") + '</h1><p>' +
    (en ? "This page has not been saved on your device yet. Open it once with internet and it will work offline." : "Esta página todavía no está guardada en tu dispositivo. Ábrela una vez con internet y después funcionará sin conexión.") +
    '</p><button onclick="location.reload()">' + (en ? "Try again" : "Reintentar") + '</button><a href="' + (en ? "/en/" : "/") + '">' + (en ? "Go to the periodic table" : "Ir a la tabla periódica") + '</a></div></body></html>';
  return new Response(h, { status: 503, headers: { "Content-Type": "text/html; charset=utf-8" } });
}

function pagina(e, u){
  return caches.open(CACHE).then(function(c){
    return c.match(u.origin + u.pathname).then(function(copia){
      var red = fetch(e.request).then(function(r){
        if (buena(r)) e.waitUntil(guardarPagina(c, u, r.clone()));
        return r;
      });
      e.waitUntil(red.catch(function(){}));
      if (!copia) return red.catch(function(){ return sinConexion(u); });
      return new Promise(function(ok){
        var t = setTimeout(function(){ ok(copia); }, ESPERA);
        red.then(function(r){ clearTimeout(t); ok(r.status >= 500 ? copia : r); }, function(){ clearTimeout(t); ok(copia); });
      });
    });
  });
}

function recurso(e, url){
  return caches.open(CACHE).then(function(c){
    return c.match(url).then(function(copia){
      var red = pedir(url).then(function(r){
        if (buena(r)) e.waitUntil(guardarArchivo(c, url, r.clone()));
        return r;
      });
      e.waitUntil(red.catch(function(){}));
      if (copia) return copia;
      return red.catch(function(err){
        return c.match(url, { ignoreSearch: true }).then(function(otra){ if (otra) return otra; throw err; });
      });
    });
  });
}

self.addEventListener("fetch", function(e){
  var r = e.request; if (r.method !== "GET") return;
  var u = new URL(r.url);
  if (r.mode === "navigate"){ if (propia(u) && !archivo(u)) e.respondWith(pagina(e, u)); return; }
  if (r.url === CDN || archivo(u)) e.respondWith(recurso(e, r.url));
});

/* La página pide guardar copias: lo que está usando ("guardar") o todas las páginas de la web ("todo") */
function guardar(urls, soloNuevas){
  return caches.open(CACHE).then(function(c){
    var cola = urls.slice();
    function uno(){
      var x = cola.shift(); if (!x) return Promise.resolve();
      var u = new URL(x, self.location.origin);
      if (!propia(u) && u.href !== CDN) return uno();
      var arch = archivo(u) || u.href === CDN;
      return (soloNuevas ? c.match(arch ? u.href : u.origin + u.pathname) : Promise.resolve()).then(function(ya){
        if (ya) return;
        return pedir(u.href).then(function(r){ return arch ? guardarArchivo(c, u.href, r) : guardarPagina(c, u, r); });
      }).catch(function(){}).then(uno);
    }
    return Promise.all([uno(), uno(), uno(), uno()]);
  });
}
self.addEventListener("message", function(e){
  var d = e.data || {}, puerto = e.ports && e.ports[0];
  function fin(x){ if (puerto) puerto.postMessage(x); }
  if (d.t === "guardar") e.waitUntil(guardar(d.urls || [], true).then(function(){ fin(true); }));
  else if (d.t === "todo") e.waitUntil(fetch("/sitemap.xml").then(function(r){ return r.ok ? r.text() : ""; }).then(function(x){
    var l = (x.match(/<loc>[^<]+/g) || []).map(function(s){ return s.slice(5).trim(); }).map(function(s){ return new URL(s).pathname; })
      .filter(function(p){ return (p.indexOf("/en/") === 0) === !!d.en; });
    return guardar(l).then(function(){ fin(l.length); });
  }).catch(function(){ fin(0); }));
});
