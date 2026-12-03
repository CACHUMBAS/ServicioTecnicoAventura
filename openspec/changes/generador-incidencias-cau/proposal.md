# Proposal

## Why

El proyecto parte de un repositorio vacío con `Aventura.js` (`aventura.js`) recién incorporado y necesita construir el generador de incidencias de soporte técnico de la práctica junto con su evolución hacia un panel de CAU/Helpdesk. Estructurar tanto la base como las nuevas funcionalidades en módulos independientes y ramas por módulo permite avanzar de forma ordenada, verificar cada entrega en el navegador y mantener la compatibilidad con la gramática libre de contexto de `Aventura.js`.

## What Changes

- Crear la base funcional del generador de incidencias en HTML y JavaScript vanilla usando `aventura.js` (`new Aventura("es")`, `fijarGramatica`, `probarGramatica`, `expandirGramatica`) con sintaxis de reglas `<etiqueta>` compatible con `Aventura v2.5.0`.
- Incorporar los tres retos de ampliación de la gramática: regla `usuario`, bifurcación de síntomas (`falloHardware` y `falloSoftware`) y notas/resolución inicial del técnico.
- Añadir filtrado por categoría de incidencia (`Todas`, `Hardware`, `Red`, `Software`) mediante subreglas dedicadas en la gramática sin romper la regla general `inicio`.
- Añadir gestión modular de historial visible con un máximo de 5 tickets (más reciente primero) y acción para limpiar el historial.
- Añadir botón para copiar el ticket actual al portapapeles con confirmación visual en la interfaz.
- Incorporar una hoja de estilos (`styles.css`) para diferenciar el ticket actual, las prioridades (`BAJA`, `MEDIA`, `ALTA`, `CRÍTICA`) y el listado de historial.

## Capabilities

### New Capabilities
- `gramatica-incidencias`: Definición, validación y expansión de la gramática libre de contexto de soporte técnico con `Aventura.js`, incluyendo usuario afectado, notas técnicas y selección por categoría (`Todas`, `Hardware`, `Red`, `Software`).
- `panel-cau`: Interfaz web del panel CAU/Helpdesk, historial limitado a 5 tickets, limpieza de historial, copia al portapapeles y presentación visual por prioridades.

### Modified Capabilities
<!-- No existen capacidades previas en openspec/specs/ -->

## Impact

- Archivos en la raíz del proyecto: `index.html`, `incidencias.js`, `historial.js`, `app.js`, `styles.css`, consumiendo el archivo existente `aventura.js` sin modificarlo.
- Sin dependencias ni librerías externas adicionales más allá de `aventura.js` y APIs estándar del navegador (`Clipboard API` con respaldo si aplica).
- Organización del desarrollo en ramas Git dedicadas por módulo (`feat/base-aventura`, `feat/modulo-gramatica`, `feat/modulo-historial`, `feat/modulo-app`, `feat/modulo-estilos`).
