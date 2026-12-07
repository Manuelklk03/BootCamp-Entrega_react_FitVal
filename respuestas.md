# Respuestas

## Pregunta 1

Con `_redirects` veo la página "Página no encontrada" de la app: Netlify responde con `index.html` (código 200) y React Router, al ver la ruta `/lo-que-sea`, pinta `NotFoundPage`. Sin `_redirects`, Netlify buscaría un archivo `/lo-que-sea`, no lo encontraría y devolvería su propio `404`, porque la web es de una sola página y esas rutas solo existen en el navegador.

## Pregunta 2

El temporizador seguiría activo y, al cumplirse los cinco segundos, intentaría actualizar el estado de un componente ya desmontado. `clearTimeout` cancela ese trabajo al salir de la página.

## Pregunta 3

Al recargar se conserva el filtro de la URL. Al pulsar Atrás se recupera el filtro de la entrada anterior del historial. Un `useState` por sí solo perdería el valor al recargar y no lo guardaría en el historial.

## Pregunta 4

Al volver a escribir `spin` mientras las consultas sigan en caché, salen cero peticiones nuevas. RTK Query reutiliza el resultado de cada texto que ya consultó.

## Pregunta 5

La sesión se recupera al recargar porque `localStorage` guarda solo el token y la aplicación vuelve a consultar el usuario. El token simulado contiene un identificador y carece de firma, así que una API real no podría usarlo para verificar la sesión.

## Pregunta 6

json-server permite borrar Crossfit sin token. ProtectedRoute controla el acceso al panel desde React. La API debe validar el token y exigir el rol staff antes de borrar una clase.

## Pregunta 7

El listado declara la etiqueta Class con providesTags. Al crear una clase, la mutación invalida esa etiqueta con invalidatesTags. RTK Query vuelve a pedir el listado si hay una pantalla suscrita.
