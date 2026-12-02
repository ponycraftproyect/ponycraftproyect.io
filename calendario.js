/* =====================================================
   PONYCRAFT - CALENDARIO DE TRABAJO (edita solo este archivo)
   ===================================================== */
window.CAL = {
  // Días que trabajas. 0=Domingo 1=Lunes 2=Martes 3=Miércoles 4=Jueves 5=Viernes 6=Sábado
  diasTrabajo: [1, 3, 4, 5],

  // Texto pequeño bajo el mes (horario, nota...). Déjalo "" para ocultarlo.
  horario: "",

  // Tareas que se repiten TODOS los lunes, miércoles, etc. (clave = número del día)
  tareasSemana: {
    // 1: ["Revisar mensajes"],
    // 5: ["Entregas de la semana"]
  },

  // Tareas de una fecha concreta (formato AAAA-MM-DD)
  tareasFecha: {
    // "2026-12-04": ["Entrega cliente 1", "Reunión 3pm"]
  }
};
