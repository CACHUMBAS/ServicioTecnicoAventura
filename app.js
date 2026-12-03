(function (global) {
  "use strict";

  let temporizadorCopia = null;

  /**
   * Copia un texto usando Clipboard API con respaldo clásico via textarea.
   * @param {string} texto Texto a copiar.
   * @returns {Promise<boolean>} True si la copia tuvo éxito.
   */
  async function copiarTextoPortapapeles(texto) {
    if (global.navigator && global.navigator.clipboard && global.navigator.clipboard.writeText) {
      try {
        await global.navigator.clipboard.writeText(texto);
        return true;
      } catch (_err) {
        // Continúa al respaldo si Clipboard API falla (ej. contexto file://)
      }
    }

    if (typeof document === "undefined" || !document.body) {
      return false;
    }

    const area = document.createElement("textarea");
    area.value = texto;
    area.setAttribute("readonly", "");
    area.style.position = "fixed";
    area.style.opacity = "0";
    document.body.appendChild(area);
    area.select();

    let exito = false;
    try {
      exito = document.execCommand("copy");
    } catch (_err) {
      exito = false;
    }

    document.body.removeChild(area);
    return exito;
  }

  /**
   * Inicializa el controlador del panel CAU conectando DOM, gramática e historial.
   */
  function iniciarPanelCAU() {
    const gramatica = global.CAUGramatica;
    const historial = global.CAUHistorial;
    if (!gramatica || !historial) {
      console.error("Faltan los módulos CAUGramatica o CAUHistorial.");
      return;
    }

    const selectCategoria = document.getElementById("categoria-select");
    const btnGenerar = document.getElementById("btn-generar");
    const btnCopiar = document.getElementById("btn-copiar");
    const btnLimpiar = document.getElementById("btn-limpiar");
    const ticketActual = document.getElementById("ticket-actual");
    const ticketPrioridad = document.getElementById("ticket-prioridad");
    const ticketSalida = document.getElementById("ticket-salida");
    const copiarEstado = document.getElementById("copiar-estado");
    const historialVacio = document.getElementById("historial-vacio");
    const historialLista = document.getElementById("historial-lista");

    function mostrarEstadoCopia(mensaje, esError) {
      if (!copiarEstado) {
        return;
      }
      if (temporizadorCopia) {
        clearTimeout(temporizadorCopia);
      }
      copiarEstado.textContent = mensaje;
      copiarEstado.dataset.estado = esError ? "error" : "ok";
      temporizadorCopia = setTimeout(function () {
        copiarEstado.textContent = "";
        delete copiarEstado.dataset.estado;
      }, 2500);
    }

    function renderizarHistorial() {
      if (!historialLista) {
        return;
      }

      const items = historial.obtener();
      while (historialLista.firstChild) {
        historialLista.removeChild(historialLista.firstChild);
      }

      if (historialVacio) {
        historialVacio.hidden = items.length > 0;
      }

      items.forEach(function (item) {
        const li = document.createElement("li");
        li.className = "historial-item";
        li.dataset.prioridad = item.prioridad;

        const meta = document.createElement("div");
        meta.className = "historial-meta";

        const badge = document.createElement("span");
        badge.className = "badge-prioridad";
        badge.dataset.prioridad = item.prioridad;
        badge.textContent = item.prioridad;

        const cat = document.createElement("span");
        cat.className = "historial-categoria";
        cat.textContent = item.categoria;

        const texto = document.createElement("p");
        texto.className = "historial-texto";
        texto.textContent = item.texto;

        meta.appendChild(badge);
        meta.appendChild(cat);
        li.appendChild(meta);
        li.appendChild(texto);
        historialLista.appendChild(li);
      });
    }

    function renderizarTicketActual(texto, prioridad) {
      if (ticketSalida) {
        ticketSalida.textContent = texto;
      }
      if (ticketPrioridad) {
        ticketPrioridad.textContent = prioridad;
        ticketPrioridad.dataset.prioridad = prioridad;
      }
      if (ticketActual) {
        ticketActual.dataset.prioridad = prioridad;
      }
      if (btnCopiar) {
        btnCopiar.disabled = !texto;
      }
    }

    function generarYMostrar() {
      const categoria = selectCategoria ? selectCategoria.value : "Todas";
      const texto = gramatica.generarPorCategoria(categoria);
      const prioridad = gramatica.extraerPrioridad(texto);

      console.log(texto);
      renderizarTicketActual(texto, prioridad);
      historial.agregar({
        texto: texto,
        categoria: categoria,
        prioridad: prioridad
      });
      renderizarHistorial();
      if (copiarEstado) {
        copiarEstado.textContent = "";
      }
    }

    if (btnGenerar) {
      btnGenerar.addEventListener("click", generarYMostrar);
    }

    if (btnLimpiar) {
      btnLimpiar.addEventListener("click", function () {
        historial.limpiar();
        renderizarHistorial();
      });
    }

    if (btnCopiar) {
      btnCopiar.addEventListener("click", async function () {
        const texto = ticketSalida ? ticketSalida.textContent.trim() : "";
        if (!texto) {
          mostrarEstadoCopia("No hay ticket disponible para copiar.", true);
          return;
        }
        const copiado = await copiarTextoPortapapeles(texto);
        if (copiado) {
          mostrarEstadoCopia("Ticket copiado al portapapeles.", false);
        } else {
          mostrarEstadoCopia("No se pudo copiar automáticamente.", true);
        }
      });
    }

    generarYMostrar();
  }

  global.CAUApp = {
    iniciar: iniciarPanelCAU,
    copiarTexto: copiarTextoPortapapeles
  };

  if (typeof document !== "undefined") {
    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", iniciarPanelCAU);
    } else {
      iniciarPanelCAU();
    }
  }
})(window);
