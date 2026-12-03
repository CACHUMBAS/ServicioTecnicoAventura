# Design

## Context

El repositorio contiene únicamente `README.md`, `openspec/` y `aventura.js` (`Aventura v2.5.0`) en la raíz (véase `proposal.md`). Al inspeccionar `aventura.js` se verificaron dos restricciones técnicas determinantes:

1. `Aventura` se declara como `class Aventura` global (sin `export` de ES Module) y expone los alias en español `fijarGramatica`, `probarGramatica` y `expandirGramatica`.
2. El motor de expansión de gramáticas en `Aventura v2.5.0` (métodos `grammarRuleRecursion` y `testGrammar`) detecta referencias a reglas mediante paréntesis angulares `<etiqueta>` (por ejemplo `<prioridad>`), mientras que `#...#` dentro de `<...>` se reserva para transformaciones de texto.

## Goals / Non-Goals

**Goals:**
- Mantener la aplicación 100% en HTML, CSS y JavaScript vanilla sin dependencias ni bundlers externos.
- Garantizar compatibilidad directa tanto bajo servidor local (Live Server) como abriendo `index.html` en navegador.
- Estructurar el código en módulos desacoplados con una única responsabilidad, alineados uno a uno con ramas Git independientes.
- Respetar la API de `Aventura.js` (`new Aventura("es")`, `fijarGramatica`, `probarGramatica`, `expandirGramatica`).

**Non-Goals:**
- No modificar el código fuente de `aventura.js`.
- No introducir frameworks, compiladores ni gestores de paquetes de frontend.
- No añadir persistencia en servidor ni base de datos (el historial vive en memoria durante la sesión).

## Decisions

### 1. Sintaxis `<etiqueta>` en lugar de `#etiqueta#` en `incidencias.js`
- **Decisión**: Escribir todas las referencias de reglas con formato `<regla>` (ej. `[<prioridad>] <usuario>: <equipo> <sintoma> <contexto>. Nota: <notaTecnica>.`).
- **Alternativa descartada**: Usar `#etiqueta#` tal como figura literalmente en el enunciado del PDF.
- **Motivo**: `aventura.js` v2.5.0 solo expande patrones `/<[\w\d.,/#]+>/gi`; con `#...#` devolvería la plantilla literal sin expandir.

### 2. Organización de gramáticas por categoría mediante subreglas dentro de `gramaticaIncidencias`
- **Decisión**: Mantener un único objeto `gramaticaIncidencias` con una regla raíz `inicio` (que apunta a `<inicioHardware>`, `<inicioRed>` o `<inicioSoftware>`) y tres puntos de entrada específicos (`inicioHardware`, `inicioRed`, `inicioSoftware`), reutilizando reglas compartidas (`prioridad`, `usuario`, `contexto`, `notaTecnica`) y especializando equipos y síntomas (`falloHardware`, `falloRed`, `falloSoftware`).
- **Alternativa descartada**: Crear tres objetos de gramática completamente separados y re-instanciar `fijarGramatica` en cada cambio.
- **Motivo**: Evita duplicar `prioridad`, `usuario`, `contexto` y `notaTecnica`, permite validar toda la gramática de una sola vez con `probarGramatica(gramaticaIncidencias)` y permite que `expandirGramatica("inicio")` siga funcionando intacto para la categoría `Todas`.

### 3. Carga modular mediante scripts clásicos con `defer` y namespaces en `window`
- **Decisión**: Separar el código en `incidencias.js`, `historial.js` y `app.js` cargados tras `aventura.js` mediante `<script defer>`, exponiendo APIs mínimas bajo un namespace limpio (ej. `window.CAUGramatica`, `window.CAUHistorial`) sin contaminar con múltiples variables globales sueltas.
- **Alternativa descartada**: ES Modules (`<script type="module">`).
- **Motivo**: `aventura.js` no exporta módulos ES y `<script type="module">` falla por política CORS si el usuario abre `index.html` directamente vía `file://`. Con `defer` funciona en Live Server y en `file://`.

### 4. Estructura de módulos y estrategia de ramas Git
- **Decisión**: Mapear el desarrollo en 5 ramas secuenciales desde `main` (o integrando progresivamente a `main`), una por módulo/bloque lógico:
  1. `feat/base-aventura`: `index.html` base + `incidencias.js` inicial con los Pasos 1–5 y los 3 retos del Paso 6 (`usuario`, `falloHardware`/`falloSoftware`, `notaTecnica`).
  2. `feat/modulo-gramatica`: ampliación de `incidencias.js` con subreglas por categoría (`inicioHardware`, `inicioRed`, `inicioSoftware`, `inicio`) y selector funcional en JS.
  3. `feat/modulo-historial`: creación de `historial.js` (cola inmutable/acotada a 5 elementos, inserción en cabeza, limpieza) + marcado HTML de historial y botón limpiar en `index.html`.
  4. `feat/modulo-app`: creación de `app.js` para orquestar eventos (`click` generar, `change` categoría, `click` limpiar, `click` copiar con `navigator.clipboard.writeText` y fallback `execCommand`) y renderizado del DOM.
  5. `feat/modulo-estilos`: creación de `styles.css` con diseño limpio tipo CAU/Helpdesk y clases por prioridad (`BAJA`, `MEDIA`, `ALTA`, `CRÍTICA`), enlazado en `index.html`.
- **Alternativa descartada**: Realizar todo en una única rama o un único archivo `incidencias.js`.
- **Motivo**: Cumple la modularidad solicitada, facilita pruebas independientes en Live Server tras cada rama/tarea y deja historial Git legible.

## Risks / Trade-offs

- **Uso de `navigator.clipboard` en contextos no seguros (`file://`)** → Proveer respaldo con un `<textarea>` temporal y `document.execCommand("copy")` si `navigator.clipboard` no está disponible, mostrando feedback visual en ambos casos o aviso claro si falla.
- **Nombres de reglas con caracteres acentuados en `Aventura.js`** → El regex de `testGrammar` en `aventura.js` es `/<([\w\d]+)>/gi` (solo ASCII alfanumérico y `_`). Todas las claves de reglas en `gramaticaIncidencias` deben evitar tildes y espacios (ej. `sintoma`, `notaTecnica`, `inicioHardware`), dejando las tildes solo en los textos expandidos.
- **Orden de merge entre ramas de módulos** → Si los módulos comparten `index.html`, avanzar integrando cada rama validada sobre `main` antes de abrir la siguiente (o resolver conflictos triviales en `index.html`) evita divergencias en el HTML.
