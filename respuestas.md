# Respuestas

## Pregunta 2

El temporizador seguiría activo y, al cumplirse los cinco segundos, intentaría actualizar el estado de un componente ya desmontado. `clearTimeout` cancela ese trabajo al salir de la página.

## Pregunta 3

Al recargar se conserva el filtro de la URL. Al pulsar Atrás se recupera el filtro de la entrada anterior del historial. Un `useState` por sí solo perdería el valor al recargar y no lo guardaría en el historial.

## Pregunta 4

Al volver a escribir `spin` mientras las consultas sigan en caché, salen cero peticiones nuevas. RTK Query reutiliza el resultado de cada texto que ya consultó.

## Pregunta 5

La sesión se recupera al recargar porque `localStorage` guarda solo el token y la aplicación vuelve a consultar el usuario. El token simulado contiene un identificador y carece de firma, así que una API real no podría usarlo para verificar la sesión.
