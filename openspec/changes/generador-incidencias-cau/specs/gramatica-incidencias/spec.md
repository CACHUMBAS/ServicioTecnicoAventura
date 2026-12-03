# Spec Delta

## Purpose

Genera tickets de incidencias de soporte técnico mediante reglas combinatorias con usuario afectado, tipo de fallo, notas técnicas y filtrado por categoría.

## ADDED Requirements

### Requirement: Generación de incidencias válidas sin marcadores sin resolver
El sistema SHALL generar mensajes de incidencia completos combinando prioridad, usuario afectado, equipo, síntoma técnico, contexto y nota inicial del técnico, sin dejar etiquetas o marcadores de plantilla sin expandir en la salida visible ni producir errores de reglas faltantes durante la validación.

#### Scenario: Generación inicial al cargar la aplicación
- **WHEN** se carga la página principal por primera vez
- **THEN** el sistema genera automáticamente un ticket válido, lo muestra en el área de ticket actual y lo registra en la consola del navegador sin errores de validación de gramática

#### Scenario: Generación bajo demanda
- **WHEN** el usuario pulsa el botón de nueva incidencia
- **THEN** el sistema genera un nuevo ticket válido que refleja la estructura completa de incidencia incluyendo prioridad, usuario, equipo, síntoma, contexto y nota técnica

### Requirement: Ramificación de síntomas y contexto de técnico
El sistema SHALL distinguir síntomas de hardware y de software dentro de la gramática, incluir el perfil del usuario afectado y anexar una nota o comprobación técnica inicial coherente con un departamento de soporte.

#### Scenario: Ticket con detalle técnico ampliado
- **WHEN** se genera una incidencia
- **THEN** el texto resultante incluye el perfil del usuario que reporta o atiende, un síntoma específico de hardware, red o software y una nota técnica de primera comprobación

### Requirement: Filtrado de generación por categoría de incidencia
El sistema SHALL permitir seleccionar entre las categorías `Todas`, `Hardware`, `Red` y `Software` para restringir el tipo de incidencia generada manteniendo operativa la regla general `Todas`.

#### Scenario: Selección de categoría Hardware
- **WHEN** el selector de categoría está en `Hardware` y se solicita una nueva incidencia
- **THEN** el ticket generado corresponde exclusivamente a equipos y síntomas de hardware

#### Scenario: Selección de categoría Red
- **WHEN** el selector de categoría está en `Red` y se solicita una nueva incidencia
- **THEN** el ticket generado corresponde exclusivamente a fallos y contextos de conectividad o red

#### Scenario: Selección de categoría Software
- **WHEN** el selector de categoría está en `Software` y se solicita una nueva incidencia
- **THEN** el ticket generado corresponde exclusivamente a fallos de aplicaciones, permisos o sistema operativo

#### Scenario: Selección de categoría Todas
- **WHEN** el selector de categoría está en `Todas` y se solicita una nueva incidencia
- **THEN** el sistema puede generar incidencias de cualquiera de las categorías disponibles manteniendo compatibilidad con la regla general inicial
