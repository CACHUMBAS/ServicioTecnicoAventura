# Tasks

## 1. Base del generador con Aventura.js (rama `feat/base-aventura`)

- [ ] 1.1 Crear la rama `feat/base-aventura` desde `main` y construir `index.html` con el título del CAU, botón `#btn-generar`, contenedor `#ticket-salida` y carga en orden de `aventura.js` e `incidencias.js`, verificando en el navegador que el documento carga sin errores de recursos en consola.
- [ ] 1.2 Implementar en `incidencias.js` la gramática base `gramaticaIncidencias` con sintaxis `<etiqueta>` (incluyendo los retos: `usuario`, `falloHardware`, `falloSoftware` y `notaTecnica`), instanciar `new Aventura("es")`, validar con `probarGramatica` y expandir `"inicio"` en consola y `#ticket-salida`, verificando que en consola `grammarError` sea `false` y no aparezcan etiquetas `<...>` ni `#...#` sin expandir.

## 2. Módulo de gramática por categorías (rama `feat/modulo-gramatica`)

- [ ] 2.1 Crear la rama `feat/modulo-gramatica` e incorporar en `incidencias.js` las subreglas por categoría (`inicioHardware`, `inicioRed`, `inicioSoftware`), manteniendo `inicio` para `Todas`, y exponer la API modular `window.CAUGramatica` (`generarPorCategoria(categoria)`), verificando con `probarGramatica(gramaticaIncidencias)` en consola que todas las referencias existen y cada categoría devuelve incidencias coherentes.

## 3. Módulo de historial (rama `feat/modulo-historial`)

- [ ] 3.1 Crear la rama `feat/modulo-historial` e implementar `historial.js` bajo `window.CAUHistorial` con almacenamiento en memoria de los últimos 5 tickets (orden más reciente arriba), método para añadir y método para limpiar, verificando mediante pruebas en consola del navegador que al añadir 6 elementos se conservan exactamente los 5 más recientes y al limpiar queda vacío.
- [ ] 3.2 Actualizar `index.html` con el selector de categoría (`Todas`, `Hardware`, `Red`, `Software`), el botón de copiar ticket, el contenedor de historial y el botón de limpiar historial, cargando `historial.js` con `defer` y verificando que todos los IDs esperados existen en el DOM sin errores de carga.

## 4. Módulo controlador de aplicación (rama `feat/modulo-app`)

- [ ] 4.1 Crear la rama `feat/modulo-app` e implementar `app.js` conectado a `window.CAUGramatica` y `window.CAUHistorial` para gestionar la generación inicial, pulsación de nueva incidencia, cambio de categoría sin borrar historial, limpieza del historial y copia del ticket actual al portapapeles (`navigator.clipboard` con respaldo `execCommand`) con confirmación visual, verificando en Live Server que todos los flujos y el límite de 5 elementos funcionan sin errores en F12.

## 5. Módulo de estilos y verificación integral (rama `feat/modulo-estilos`)

- [ ] 5.1 Crear la rama `feat/modulo-estilos`, crear `styles.css` y enlazarlo en `index.html` diferenciando visualmente el ticket actual, la lista de historial, el estado vacío, los botones de acción y las prioridades (`BAJA`, `MEDIA`, `ALTA`, `CRÍTICA`), verificando visualmente en el navegador que cada prioridad aplica su distintivo y el diseño es legible en escritorio y móvil.
- [ ] 5.2 Realizar prueba de integración completa tras integrar las ramas de módulos: generar tickets en `Todas`, `Hardware`, `Red` y `Software`, comprobar el tope de 5 en historial, copiar al portapapeles, limpiar historial y generar un ticket nuevo sin errores en consola.

## Workflow follow-up

- Revisar que cada rama de módulo quede integrada limpiamente en `main` tras pasar su verificación.
- Validar y archivar el cambio OpenSpec (`openspec validate` / `/opsx:archive`) cuando la implementación esté completa.
