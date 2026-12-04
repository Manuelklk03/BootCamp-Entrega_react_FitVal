# Respuestas

## Pregunta 2

El temporizador seguiría activo y, al cumplirse los cinco segundos, intentaría actualizar el estado de un componente ya desmontado. `clearTimeout` cancela ese trabajo al salir de la página.
