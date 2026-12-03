(function (global) {
  "use strict";

  const MAX_HISTORIAL = 5;
  let entradas = [];

  /**
   * Añade un ticket al principio del historial conservando como máximo 5 elementos.
   * @param {{ texto: string, categoria: string, prioridad: string }} ticket
   * @returns {Array<{ texto: string, categoria: string, prioridad: string }>} Copia del historial actualizado.
   */
  function agregar(ticket) {
    if (!ticket || !ticket.texto) {
      return obtener();
    }

    entradas = [
      {
        texto: String(ticket.texto),
        categoria: String(ticket.categoria || "Todas"),
        prioridad: String(ticket.prioridad || "MEDIA")
      },
      ...entradas
    ].slice(0, MAX_HISTORIAL);

    return obtener();
  }

  /**
   * Devuelve una copia del historial actual (del más reciente al más antiguo).
   * @returns {Array<{ texto: string, categoria: string, prioridad: string }>}
   */
  function obtener() {
    return entradas.map(function (item) {
      return {
        texto: item.texto,
        categoria: item.categoria,
        prioridad: item.prioridad
      };
    });
  }

  /**
   * Vacía completamente el historial en memoria.
   * @returns {Array}
   */
  function limpiar() {
    entradas = [];
    return [];
  }

  global.CAUHistorial = {
    MAX_ITEMS: MAX_HISTORIAL,
    agregar: agregar,
    obtener: obtener,
    limpiar: limpiar
  };
})(window);
