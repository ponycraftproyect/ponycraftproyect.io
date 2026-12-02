/* =====================================================
   PONYCRAFT - EQUIPO (edita solo este archivo para el Team)
   -----------------------------------------------------
   Cada ROL aparece solo si tiene al menos una persona con nombre.
   rol: "" = grupo sin título (útil si solo hay un grupo; ya existe el título TEAM).
   Ejemplo de una persona (copia el bloque y ponle coma):

     { nombre: "Ana",
       foto: "assets/equipo/ana.png",   // ← AQUÍ VA LA FOTO (imagen, gif o video mp4/webm). Vacío = silueta
       desc: "Directora de Arte",       // texto pequeño bajo el nombre
       instagram: "https://instagram.com/ana",  // ← AQUÍ LOS LINKS: si está vacío "" no aparece la bolita
       twitter:   "",
       patreon:   "",
       coffee:    "https://ko-fi.com/ana",
       web:       "",
       otros: [ { icono: "assets/redes/tiktok.svg", url: "https://tiktok.com/@ana", titulo: "TikTok" } ]
     }

   Iconos de las bolitas (ponlos tú en assets/redes/):
     instagram.svg, twitter.svg, patreon.svg, coffee.svg, web.svg
   Para otra red usa "otros" con su propio icono y url.

   { invisible: true } deja un espacio vacío del tamaño de una tarjeta.
   ===================================================== */
window.PERSONAL = [
  { rol: "", desc: "", miembros: [
    { nombre: "Nombre 1", foto: "", desc: "Rol",
      instagram: "", twitter: "", patreon: "", coffee: "", web: "", otros: [] },
    { nombre: "Nombre 2", foto: "", desc: "Rol",
      instagram: "", twitter: "", patreon: "", coffee: "", web: "", otros: [] },
    { nombre: "Nombre 3", foto: "", desc: "Rol",
      instagram: "", twitter: "", patreon: "", coffee: "", web: "", otros: [] }
  ]}
];

/* Redes fijas: clave del dato → icono y nombre */
window.REDES = [
  { clave: "instagram", icono: "assets/redes/instagram.svg", titulo: "Instagram" },
  { clave: "twitter",   icono: "assets/redes/twitter.svg",   titulo: "X / Twitter" },
  { clave: "patreon",   icono: "assets/redes/patreon.svg",   titulo: "Patreon" },
  { clave: "coffee",    icono: "assets/redes/coffee.svg",    titulo: "Ko-fi" },
  { clave: "web",       icono: "assets/redes/web.svg",       titulo: "Web" }
];
