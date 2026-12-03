# Spec Delta

## Purpose

Proporciona la interfaz web del panel CAU/Helpdesk para operar el selector de categoría, consultar y limpiar el historial de los últimos 5 tickets, copiar el ticket actual y distinguir visualmente las prioridades.

## ADDED Requirements

### Requirement: Selector de categoría integrado en la interfaz
La interfaz SHALL ofrecer un control de selección con las opciones `Todas`, `Hardware`, `Red` y `Software`, manteniendo `Todas` seleccionada por defecto.

#### Scenario: Cambio de categoría sin pérdida del historial
- **WHEN** el usuario cambia la categoría seleccionada en el selector
- **THEN** las siguientes incidencias generadas respetan la nueva categoría y el historial acumulado hasta ese momento permanece visible sin borrarse

### Requirement: Historial visible limitado a los últimos 5 tickets
El sistema SHALL mostrar un listado visible con los últimos tickets generados, manteniendo un máximo de 5 elementos ordenados del más reciente al más antiguo.

#### Scenario: Orden cronológico inverso al generar incidencias
- **WHEN** el usuario genera una nueva incidencia mientras ya hay tickets previos
- **THEN** el ticket recién generado pasa a mostrarse en la parte superior del historial

#### Scenario: Límite máximo de 5 tickets en historial
- **WHEN** el usuario genera un sexto ticket cuando el historial ya contiene 5 elementos
- **THEN** el nuevo ticket se añade al principio del historial y el ticket más antiguo se descarta, conservando exactamente 5 elementos visibles

### Requirement: Limpieza manual del historial
El sistema SHALL proporcionar un botón para limpiar el historial visible sin romper la generación posterior de nuevos tickets.

#### Scenario: Pulsación del botón limpiar historial
- **WHEN** el usuario pulsa el botón de limpiar historial
- **THEN** el listado del historial queda vacío (mostrando un estado vacío informativo) y al generar una nueva incidencia después se vuelve a registrar normalmente

### Requirement: Copia del ticket actual al portapapeles
El sistema SHALL proporcionar un botón para copiar el texto del ticket actual al portapapeles y mostrar confirmación visual al usuario tras copiarlo.

#### Scenario: Copia exitosa del ticket actual
- **WHEN** existe un ticket actual visible y el usuario pulsa el botón de copiar ticket
- **THEN** el texto del ticket actual se copia al portapapeles del sistema y la interfaz muestra una confirmación visual temporal de copia realizada

#### Scenario: Intento de copia sin ticket disponible
- **WHEN** no hay texto de ticket actual disponible y se intenta copiar
- **THEN** el sistema evita copiar contenido vacío e informa al usuario o mantiene deshabilitada la acción

### Requirement: Diferenciación visual del panel y prioridades
La interfaz SHALL aplicar estilos visuales claros que distingan el ticket actual respecto al historial e identifiquen visualmente los niveles de prioridad (`BAJA`, `MEDIA`, `ALTA`, `CRÍTICA`).

#### Scenario: Visualización de prioridad en el ticket
- **WHEN** se muestra un ticket con prioridad `BAJA`, `MEDIA`, `ALTA` o `CRÍTICA`
- **THEN** la tarjeta o badge asociado refleja visualmente el nivel de prioridad correspondiente y separa claramente el ticket principal del historial
