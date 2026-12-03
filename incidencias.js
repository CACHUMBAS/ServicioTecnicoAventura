const gramaticaIncidencias = {
  inicio: [
    "[<prioridad>] <usuario> reporta que <equipo> <sintoma> <contexto>. Nota del técnico: <notaTecnica>."
  ],
  prioridad: [
    "BAJA",
    "MEDIA",
    "ALTA",
    "CRÍTICA"
  ],
  usuario: [
    "un docente",
    "un administrativo",
    "el técnico de guardia",
    "una coordinadora de departamento",
    "el personal de recepción"
  ],
  equipo: [
    "el portátil de contabilidad",
    "la impresora de red del aula",
    "el equipo de recepción",
    "el proyector de la sala de reuniones",
    "la estación de trabajo de laboratorio"
  ],
  sintoma: [
    "<falloHardware>",
    "<falloSoftware>"
  ],
  falloHardware: [
    "no responde al pulsar el botón de encendido",
    "emite pitidos de POST y no da señal de vídeo",
    "pierde la conexión física al mover el cable de red",
    "presenta sobrecalentamiento y se apaga de forma repentina"
  ],
  falloSoftware: [
    "pierde la conexión Wi-Fi cada pocos minutos tras actualizar drivers",
    "muestra un error de permiso al imprimir en cola compartida",
    "se queda bloqueado al abrir el navegador corporativo",
    "entra en bucle de inicio de sesión tras aplicar directivas de grupo"
  ],
  contexto: [
    "después de una actualización automática",
    "cuando se conecta al monitor externo",
    "justo antes de una reunión importante",
    "tras cambiar el cable de red",
    "al iniciar el turno de mañana"
  ],
  notaTecnica: [
    "se comprueba cableado y alimentación eléctrica",
    "se verifica concesión DHCP e IP asignada",
    "se limpia caché del navegador y archivos temporales",
    "se realiza reinicio limpio y revisión del visor de eventos"
  ]
};

/**
 * Instancia Aventura en español, valida la gramática y genera una incidencia.
 * @returns {string} Texto de la incidencia generada.
 */
function generarIncidencia() {
  const aventura = new Aventura("es");
  aventura.fijarGramatica(gramaticaIncidencias);
  aventura.probarGramatica(gramaticaIncidencias);

  const incidencia = aventura.expandirGramatica("inicio");
  console.log(incidencia);

  const salida = document.getElementById("ticket-salida");
  if (salida) {
    salida.textContent = incidencia;
  }

  return incidencia;
}

const botonGenerar = document.getElementById("btn-generar");
if (botonGenerar) {
  botonGenerar.addEventListener("click", generarIncidencia);
}

// Genera una incidencia inicial al cargar la página
generarIncidencia();
