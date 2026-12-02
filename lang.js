/* =====================================================
   PONYCRAFT - lang.js  (idioma + menú + logos, en TODAS las páginas)
   - Idioma por defecto: INGLÉS. Se guarda en localStorage.
   - Para agregar textos traducibles: ponlos en TEXTOS (abajo) y en el HTML
     usa  data-i18n="clave".
   ===================================================== */

/* ---------- RUTAS DE RECURSOS (cámbialas si renombras archivos) ---------- */
const RECURSOS = {
  logoPositivo: "assets/logo-positivo.svg", // logo pequeño oscuro (para fondos claros)
  logoNegativo: "assets/logo-negativo.svg"  // logo pequeño crema (para fondos oscuros)
};

/* ---------- PÁGINAS DEL MENÚ (orden de izquierda a derecha) ---------- */
const MENU = [
  { id: "home",   archivo: "index.html",        clave: "nav_home" },
  { id: "how",    archivo: "how-to-use.html",   clave: "nav_how" },
  { id: "about",  archivo: "about.html",        clave: "nav_about" },
  { id: "calendar", archivo: "calendario.html",  clave: "nav_calendar" },
  { id: "clients",  archivo: "clientes.html",    clave: "nav_clients" },
  { id: "custom", archivo: "custom-model.html", clave: "nav_custom" },
  { id: "mod",    archivo: "mod.html",          clave: "nav_mod" },
  { id: "support",archivo: "support.html",      clave: "nav_support" },
  { id: "more",   archivo: "more-info.html",    clave: "nav_more" }
];

/* ---------- TEXTOS EN INGLÉS Y ESPAÑOL ---------- */
const TEXTOS = {
  en: {
    nav_home: "Home", nav_how: "How to use", nav_about: "About",
    nav_custom: "Custom model", nav_mod: "Mod", nav_support: "Support", nav_more: "More info.",
    nav_calendar: "Calendar", nav_clients: "Clients"
  },
  es: {
    nav_home: "Inicio", nav_how: "Cómo usar", nav_about: "Acerca de",
    nav_custom: "Modelo custom", nav_mod: "Mod", nav_support: "Soporte", nav_more: "Más info.",
    nav_calendar: "Calendario", nav_clients: "Clientes"
  }
};
/* Cada página puede añadir sus textos antes de cargar este archivo con:
   window.TEXTOS_PAGINA = { en:{...}, es:{...} };  */
if (window.TEXTOS_PAGINA) {
  for (const l in window.TEXTOS_PAGINA) Object.assign(TEXTOS[l] = TEXTOS[l] || {}, window.TEXTOS_PAGINA[l]);
}

/* ---------- IDIOMA ---------- */
const LLAVE_IDIOMA = "ponycraft_lang";
function idiomaActual() {
  try { return localStorage.getItem(LLAVE_IDIOMA) || "en"; } catch (e) { return "en"; }
}
function aplicarIdioma(l) {
  try { localStorage.setItem(LLAVE_IDIOMA, l); } catch (e) {}
  document.documentElement.lang = l;
  document.querySelectorAll("[data-i18n]").forEach(el => {
    const t = TEXTOS[l] && TEXTOS[l][el.dataset.i18n];
    if (t !== undefined) el.textContent = t;
  });
  document.querySelectorAll("[data-i18n-html]").forEach(el => {
    const t = TEXTOS[l] && TEXTOS[l][el.dataset.i18nHtml];
    if (t !== undefined) el.innerHTML = t;
  });
  document.querySelectorAll(".lang button").forEach(b => b.classList.toggle("active", b.dataset.l === l));
  document.dispatchEvent(new CustomEvent("idioma", { detail: l })); // por si una página quiere reaccionar
}

/* ---------- ARMAR LA PÁGINA ---------- */
document.addEventListener("DOMContentLoaded", () => {
  const body = document.body;
  const pagina = body.dataset.page || "home";

  // Botón de idioma
  const lang = document.createElement("div");
  lang.className = "lang";
  lang.innerHTML = '<button data-l="es">ES</button><span>|</span><button data-l="en">ENG</button>';
  lang.querySelectorAll("button").forEach(b => b.addEventListener("click", () => aplicarIdioma(b.dataset.l)));
  body.prepend(lang);

  // Logo pequeño de arriba (en todas menos en home)
  if (pagina !== "home" && body.dataset.toplogo !== "false") {
    const logo = document.createElement("a");
    logo.className = "top-logo";
    logo.href = "index.html";
    logo.innerHTML = '<img class="logo-pos" data-fb="logo-pos" src="' + RECURSOS.logoPositivo + '" alt="PonyCraft">' +
                     '<img class="logo-neg" data-fb="logo-neg" src="' + RECURSOS.logoNegativo + '" alt="PonyCraft">';
    lang.after(logo);
  }

  // Menú de abajo
  const nav = document.createElement("nav");
  nav.className = "nav";
  nav.innerHTML = MENU.map((m, i) =>
    (i ? '<span class="sep">|</span>' : "") +
    '<a href="' + m.archivo + '" data-i18n="' + m.clave + '"' + (m.id === pagina ? ' class="active"' : "") + "></a>"
  ).join("");
  body.appendChild(nav);

  aplicarIdioma(idiomaActual());
});


/* =====================================================
   RESPALDOS: si todavía no has puesto una imagen en assets/, se dibuja
   un reemplazo (logo, poni, kofi...) para que la página no se vea rota.
   Cuando pongas tu imagen real con el nombre correcto, se usa la tuya.
   ===================================================== */
function logoSVG(mode) {
  const color = mode === "color";
  const c = mode === "dark" ? "#412706" : "#F7E9D0";           // color del logo de una sola tinta
  const inv = mode === "dark" ? "#F7E9D0" : "#412706";          // letras dentro de los cuadros
  const wf = color ? "#AD8052" : c, ws = color ? "#412706" : "none";
  const wing = '<g fill="' + wf + '" stroke="' + ws + '" stroke-width="6">' +
    '<ellipse cx="62" cy="98" rx="60" ry="24" transform="rotate(-35 62 98)"/>' +
    '<ellipse cx="58" cy="150" rx="52" ry="21" transform="rotate(-12 58 150)"/>' +
    '<ellipse cx="74" cy="198" rx="40" ry="17" transform="rotate(8 74 198)"/></g>';
  const tiles = [["C","#C7A9D6","#4A2459","#4A2459"],["R","#F5C87E","#B26028","#B26028"],["A","#FBF3C0","#CC8A1D","#CC8A1D"],["F","#9FDCFC","#1B7794","#1B7794"],["T","#F7B6CE","#712547","#712547"]];
  let t = "";
  tiles.forEach((k, i) => {
    const x = 102 + i * 60;
    t += '<rect x="' + x + '" y="150" width="56" height="82" rx="6" fill="' + (color ? k[1] : c) + '" stroke="' + (color ? k[3] : "none") + '" stroke-width="5"/>' +
         '<text x="' + (x + 28) + '" y="215" text-anchor="middle" font-size="64" font-weight="700" fill="' + (color ? k[2] : inv) + '">' + k[0] + '</text>';
  });
  const pony = '<text x="250" y="132" text-anchor="middle" font-size="112" font-weight="700" textLength="296" lengthAdjust="spacingAndGlyphs" fill="' +
    (color ? "#AD8052" : c) + '"' + (color ? ' stroke="#412706" stroke-width="9" paint-order="stroke"' : "") + '>PONY</text>';
  return '<svg class="fb-svg" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 500 250" role="img" aria-label="PonyCraft" style="font-family:\'Minecrafter\',\'Pixelify Sans\',monospace">' +
    wing + '<g transform="translate(500 0) scale(-1 1)">' + wing + '</g>' + pony + t + '</svg>';
}

function ponySVG(tipo, hero) {
  const body = hero ? "#5B3A16" : "#AD8052", dark = hero ? "#2E1A05" : "#412706", wing = hero ? "#7A5226" : "#C9A675";
  const wings = (tipo === "pegasus" || tipo === "alicorn") ?
    '<rect x="42" y="22" width="32" height="10" fill="' + wing + '"/><rect x="52" y="13" width="24" height="9" fill="' + wing + '"/>' : "";
  const horn = (tipo === "unicorn" || tipo === "alicorn") ? '<rect x="19" y="0" width="4" height="12" fill="' + dark + '"/>' : "";
  return '<svg class="fb-svg pony-fb" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 90">' +
    '<rect x="76" y="34" width="9" height="28" fill="' + dark + '"/>' +
    '<rect x="32" y="58" width="9" height="28" fill="' + dark + '"/><rect x="62" y="58" width="9" height="28" fill="' + dark + '"/>' +
    '<rect x="30" y="34" width="46" height="26" fill="' + body + '"/>' +
    '<rect x="42" y="58" width="9" height="28" fill="' + body + '"/><rect x="70" y="58" width="9" height="28" fill="' + body + '"/>' +
    '<rect x="22" y="26" width="14" height="16" fill="' + body + '"/>' +
    '<rect x="10" y="14" width="22" height="20" fill="' + body + '"/>' +
    '<rect x="29" y="14" width="7" height="30" fill="' + dark + '"/>' +
    '<rect x="12" y="7" width="6" height="9" fill="' + body + '"/><rect x="24" y="7" width="6" height="9" fill="' + body + '"/>' +
    '<rect x="15" y="22" width="4" height="4" fill="' + dark + '"/>' + horn + wings + '</svg>';
}

function respaldoHTML(k) {
  if (k === "logo-big") return logoSVG("color");
  if (k === "logo-pos" || k === "logo-mod-pos") return logoSVG("dark");
  if (k === "logo-neg" || k === "logo-mod-neg") return logoSVG("cream");
  if (k === "poni") return ponySVG("unicorn", true);
  if (k === "boxy") return '<span class="boxy-fb"></span>';
  if (k === "only") return '<span class="fbbox">CPM</span>';
  if (k === "kofi") return '<span class="kofi-fb">Ko-fi</span>';
  if (k.indexOf("model:") === 0) {
    const n = k.slice(6);
    return ponySVG(n.indexOf("alicorn") > -1 ? "alicorn" : n.indexOf("pegasus") > -1 ? "pegasus" : n.indexOf("unicorn") > -1 ? "unicorn" : "earth", false);
  }
  return "";
}
function respaldo(img) {
  if (!img.dataset.fb || img.dataset.done) return;
  const html = respaldoHTML(img.dataset.fb);
  if (!html) return;
  const w = document.createElement("div");
  w.innerHTML = html;
  const el = w.firstElementChild;
  el.setAttribute("class", ((el.getAttribute("class") || "") + " " + img.className).trim());
  img.dataset.done = "1";
  img.replaceWith(el);
}
document.addEventListener("error", e => { if (e.target && e.target.tagName === "IMG") respaldo(e.target); }, true);
window.addEventListener("load", () => {
  document.querySelectorAll("img[data-fb]").forEach(i => { if (i.complete && i.naturalWidth === 0) respaldo(i); });
});


/* =====================================================
   ANIMACIONES, PANTALLA DE CARGA E INTERACTIVIDAD
   - Primera visita: pantalla de carga completa (boxy + círculo) y se abre como un iris.
   - Al cambiar de página: la cortina se cierra y se abre en la siguiente (rápido, sin boxy).
   - Los elementos aparecen animados cuando entran en pantalla.
   ===================================================== */
const TIEMPO_MINIMO_CARGA = 1400;      // ms mínimos de la pantalla de carga (primera visita)
const TIEMPO_MINIMO_VISITAS = 700;     // ms mínimos al navegar entre páginas (el círculo se ve siempre)
const CARGA_COMPLETA_SIEMPRE = false;  // true = boxy + círculo en TODAS las páginas, no solo la primera
const INCLINACION_TARJETAS = true;     // tarjetas que se inclinan siguiendo el mouse
const PARALLAX_HOME = true;            // el logo y el poni del Home se mueven un poco con el mouse
const ANIMACIONES = [   // [selector, tipo]  tipo: "" = sube, left, right, pop
  [".lang", ""], [".top-logo", ""], [".kofi", ""], [".nav", ""],
  [".hero-logo", "left"], [".hero-wave", "right"], [".hero-poni", "right"],
  [".video-box", "left"], [".how-text", "right"],
  [".about-text", ""], [".team-title", ""], [".role", ""],
  [".cal", ""],
  [".mod h2", ""], [".mod-logo", "pop"], [".mod .soon", ""],
  [".support h2", ""], [".sbtn", "pop"],
  [".try", ""], [".model-card", "pop"], [".more-soon", ""]
];
const _inicio = Date.now();
const _rapido = document.documentElement.classList.contains("rapido") && !CARGA_COMPLETA_SIEMPRE;
if (!_rapido) document.documentElement.classList.remove("rapido");

function prepararAnimaciones() {
  ANIMACIONES.forEach(([sel, tipo]) => {
    document.querySelectorAll(sel).forEach((el, i) => {
      el.classList.add("anim");
      if (tipo) el.classList.add("anim-" + tipo);
      el.style.animationDelay = (i * 0.12) + "s";
    });
  });
}
function revelar() {   // cada elemento se anima cuando se ve en pantalla
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
  }), { threshold: 0.08 });
  document.querySelectorAll(".anim").forEach(el => io.observe(el));
}
let _listo = false;
function mostrarPagina() {
  if (_listo) return; _listo = true;
  try { sessionStorage.setItem("pc_seen", "1"); } catch (e) {}
  const l = document.getElementById("loader");
  if (!l) { document.body.classList.add("loaded"); revelar(); document.dispatchEvent(new Event("paginaLista")); return; }
  const espera = 300;
  l.classList.add("saliendo");                       // boxy y círculo se encogen
  setTimeout(() => l.classList.add("out"), espera);  // el iris se abre
  setTimeout(() => { document.body.classList.add("loaded"); revelar(); document.dispatchEvent(new Event("paginaLista")); }, espera + 250);
  setTimeout(() => l.remove(), espera + 1200);
}
window.addEventListener("load", () => {
  prepararAnimaciones();
  const minimo = Math.max(0, (_rapido ? TIEMPO_MINIMO_VISITAS : TIEMPO_MINIMO_CARGA) - (Date.now() - _inicio));
  (document.fonts ? document.fonts.ready : Promise.resolve()).then(() => setTimeout(mostrarPagina, minimo));
});
setTimeout(() => { prepararAnimaciones(); mostrarPagina(); }, 8000); // seguridad: nunca se queda cargando

/* ---------- Transición al cambiar de página ---------- */
document.addEventListener("click", e => {
  const a = e.target.closest && e.target.closest("a");
  if (!a || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
  const h = a.getAttribute("href");
  if (!h || a.target === "_blank" || /^(https?:|mailto:|tel:|#)/i.test(h) || a.href === location.href) return;
  e.preventDefault();
  const c = document.createElement("div"); c.id = "curtain";
  document.body.appendChild(c);
  requestAnimationFrame(() => c.classList.add("in"));
  setTimeout(() => { location.href = a.href; }, 480);
});
window.addEventListener("pageshow", e => {   // al volver con "atrás" no se queda la cortina
  if (e.persisted) { const c = document.getElementById("curtain"); if (c) c.remove(); }
});

/* ---------- Mouse: parallax del Home e inclinación de tarjetas ---------- */
if (window.matchMedia("(hover:hover)").matches && !window.matchMedia("(prefers-reduced-motion:reduce)").matches) {
  const hero = () => document.querySelector(".hero");
  let tarjeta = null;
  const soltar = () => { if (tarjeta) { tarjeta.style.removeProperty("--rx"); tarjeta.style.removeProperty("--ry"); tarjeta = null; } };
  let ult = null, pend = false;   // un solo cálculo por cuadro (evita recalcular estilos en cada movimiento del mouse)
  function mover() {
    pend = false; const e = ult; if (!e) return;
    const h = hero();
    if (PARALLAX_HOME && h) {
      h.style.setProperty("--mx", ((e.clientX / innerWidth - 0.5) * 2).toFixed(3));
      h.style.setProperty("--my", ((e.clientY / innerHeight - 0.5) * 2).toFixed(3));
    }
    if (!INCLINACION_TARJETAS) return;
    const t = e.target.closest && e.target.closest(".model-card,.card");
    if (t !== tarjeta) soltar();
    if (!t) return;
    tarjeta = t;
    const r = t.getBoundingClientRect();
    t.style.setProperty("--ry", (((e.clientX - r.left) / r.width - 0.5) * 14).toFixed(2) + "deg");
    t.style.setProperty("--rx", ((0.5 - (e.clientY - r.top) / r.height) * 12).toFixed(2) + "deg");
  }
  document.addEventListener("mousemove", e => { ult = e; if (!pend) { pend = true; requestAnimationFrame(mover); } }, { passive: true });
  document.addEventListener("mouseleave", soltar);
}
