(function (global) {
  "use strict";

  const gramaticaIncidencias = {
    inicio: [
      "<inicioHardware>",
      "<inicioRed>",
      "<inicioSoftware>"
    ],
    inicioHardware: [
      "[<prioridad>] <usuario> reporta que <equipoHardware> <falloHardware> <contextoHardware>. Nota del técnico: <notaHardware>."
    ],
    inicioRed: [
      "[<prioridad>] <usuario> reporta que <equipoRed> <falloRed> <contextoRed>. Nota del técnico: <notaRed>."
    ],
    inicioSoftware: [
      "[<prioridad>] <usuario> reporta que <equipoSoftware> <falloSoftware> <contextoSoftware>. Nota del técnico: <notaSoftware>."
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
    equipoHardware: [
      "el portátil de contabilidad",
      "el proyector de la sala de reuniones",
      "la impresora multifunción de secretaría",
      "el monitor principal del despacho 3",
      "la torre del aula de informática"
    ],
    equipoRed: [
      "el punto de acceso del pasillo norte",
      "el switch de la planta segunda",
      "la toma Ethernet del aula 204",
      "el router corporativo de dirección",
      "la impresora de red del aula"
    ],
    equipoSoftware: [
      "el equipo de recepción",
      "la estación de trabajo de laboratorio",
      "el navegador corporativo de administración",
      "el cliente de correo de gerencia",
      "la aplicación de gestión académica"
    ],
    falloHardware: [
      "no responde al pulsar el botón de encendido",
      "emite pitidos de POST y no da señal de vídeo",
      "presenta sobrecalentamiento y se apaga de forma repentina",
      "tiene el ventilador bloqueado y hace ruido metálico",
      "no detecta el disco SSD interno al arrancar"
    ],
    falloRed: [
      "pierde la conexión Wi-Fi cada pocos minutos",
      "no obtiene dirección IP por DHCP y queda en red limitada",
      "sufre cortes intermitentes de enlace en el puerto LAN",
      "no resuelve nombres DNS de la intranet del centro",
      "muestra pérdida de paquetes superior al 40% hacia el servidor"
    ],
    falloSoftware: [
      "muestra un error de permiso al imprimir en cola compartida",
      "se queda bloqueado al abrir el navegador corporativo",
      "entra en bucle de inicio de sesión tras aplicar directivas de grupo",
      "cierra inesperadamente la sesión al exportar informes PDF",
      "falla al sincronizar credenciales tras el cambio de contraseña"
    ],
    contextoHardware: [
      "cuando se conecta al monitor externo",
      "justo antes de una reunión importante",
      "al iniciar el turno de mañana",
      "tras un corte breve de suministro eléctrico"
    ],
    contextoRed: [
      "tras cambiar el cable de red",
      "cuando se conectan más de veinte portátiles en el aula",
      "después de reconfigurar la VLAN de invitados",
      "al acceder a recursos compartidos por VPN"
    ],
    contextoSoftware: [
      "después de una actualización automática",
      "tras instalar la última versión de la suite ofimática",
      "cuando intenta abrir archivos desde la carpeta compartida",
      "al iniciar sesión con un perfil móvil"
    ],
    notaHardware: [
      "se comprueba cableado de alimentación y fuente externa",
      "se revisa temperatura interna y conexiones de placa base",
      "se prueba con monitor y cargador de sustitución"
    ],
    notaRed: [
      "se verifica concesión DHCP, puerta de enlace y DNS",
      "se comprueba latiguillo RJ45 y estado del puerto en switch",
      "se ejecuta ping y tracert hacia el gateway del segmento"
    ],
    notaSoftware: [
      "se limpia caché del navegador y perfiles temporales",
      "se realiza reinicio limpio y revisión del visor de eventos",
      "se comprueban permisos NTFS y directivas de usuario"
    ]
  };

  const REGLAS_CATEGORIA = {
    Todas: "inicio",
    Hardware: "inicioHardware",
    Red: "inicioRed",
    Software: "inicioSoftware"
  };

  const aventura = new Aventura("es");
  aventura.fijarGramatica(gramaticaIncidencias);
  aventura.probarGramatica(gramaticaIncidencias);

  /**
   * Valida que todas las reglas de la gramática estén definidas correctamente.
   * @returns {boolean} True si la gramática es válida.
   */
  function validar() {
    aventura.grammarError = false;
    aventura.probarGramatica(gramaticaIncidencias);
    return !aventura.grammarError;
  }

  /**
   * Genera un ticket de incidencia según la categoría solicitada.
   * @param {string} [categoria="Todas"] Categoría: Todas, Hardware, Red o Software.
   * @returns {string} Texto generado.
   */
  function generarPorCategoria(categoria) {
    const regla = REGLAS_CATEGORIA[categoria] || REGLAS_CATEGORIA.Todas;
    return aventura.expandirGramatica(regla);
  }

  /**
   * Extrae el nivel de prioridad del texto de un ticket.
   * @param {string} ticket Texto del ticket.
   * @returns {string} Prioridad detectada o "MEDIA" por defecto.
   */
  function extraerPrioridad(ticket) {
    const match = typeof ticket === "string"
      ? ticket.match(/^\[(BAJA|MEDIA|ALTA|CRÍTICA)\]/)
      : null;
    return match ? match[1] : "MEDIA";
  }

  global.gramaticaIncidencias = gramaticaIncidencias;
  global.CAUGramatica = {
    gramatica: gramaticaIncidencias,
    categorias: Object.keys(REGLAS_CATEGORIA),
    validar: validar,
    generarPorCategoria: generarPorCategoria,
    extraerPrioridad: extraerPrioridad
  };

  // Compatibilidad temporal antes de cargar app.js en el módulo 4
  if (typeof document !== "undefined" && !document.getElementById("categoria-select")) {
    const generarBase = function () {
      const ticket = generarPorCategoria("Todas");
      console.log(ticket);
      const salida = document.getElementById("ticket-salida");
      if (salida) {
        salida.textContent = ticket;
      }
      return ticket;
    };

    const btn = document.getElementById("btn-generar");
    if (btn) {
      btn.addEventListener("click", generarBase);
    }
    generarBase();
  }
})(window);
