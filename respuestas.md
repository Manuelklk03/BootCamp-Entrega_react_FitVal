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

## Pregunta 8

Con un origen distinto al de la web (`CORS_ORIGIN=https://otra-web.netlify.app`) la consola muestra: `Access to fetch at 'http://localhost:3100/api/plans' from origin 'http://localhost:5173' has been blocked by CORS policy: The 'Access-Control-Allow-Origin' header has a value 'https://otra-web.netlify.app' that is not equal to the supplied origin.` Sin `enableCors` el error es el mismo, pero sin cabecera.

La API sí recibe la petición y responde `200`. Quien la bloquea es el navegador: al leer la respuesta ve que la cabecera `Access-Control-Allow-Origin` no permite el origen de la web y no entrega los datos a JavaScript. Postman no es un navegador y no aplica esa política, por eso allí funciona.

## Pregunta 9

El payload del token es `{"sub":1,"iat":...,"exp":...}`: el id del usuario, cuándo se emitió y cuándo caduca (una hora). No lleva el rol ni el correo. `GET /auth/me` hace falta para saber quién es y qué rol tiene: la API lo lee de la base de datos, así que el rol siempre está actualizado y la web no se fía de nada que pueda manipular el cliente.

## Diario de errores

| Qué vi (síntoma y código) | Causa | Cómo lo arreglé (fichero) | Qué le pregunté a la IA |
|---|---|---|---|
| Buscar "yoga" devolvía las 7 clases (`200`) | Mi API filtra con `?activity=`, no con `?activity:contains=` (que es de json-server) | Cambié la ruta en `getClasses` (`src/app/api.ts`) | Le pasé `getClasses` y el `@Get()` de `classes.controller.ts` y le pedí la causa. Buena a la primera |
| Entrar daba "Error 404" | La API no tiene `GET /users`: el login es `POST /auth/login` y devuelve `{ accessToken }` | Reescribí `login` en `src/features/auth/authService.ts` | Le pasé el `AuthController`. Buena a la primera |
| El usuario no se cargaba tras el login | `getMe` pedía `/users/:id` con un token falso; en mi API es `GET /auth/me` con `Authorization: Bearer` | `getMe` en `src/app/api.ts` (la cabecera ya la pone `prepareHeaders`) | Le pregunté cómo seguir usando el token como clave de caché. Buena a la primera |
| Crear cuenta: `400 property role should not exist` | `RegisterDto` solo admite `email` y `password`, y `forbidNonWhitelisted` rechaza el resto. El rol lo decide la API | Quité `role` y cambié a `/auth/register` en `register` (`src/app/api.ts`) | Le pasé el `RegisterDto` y el `ValidationPipe`. Buena a la primera |
| Crear clase: `400 property trainerName should not exist` | `CreateClassDto` no acepta `trainerName`: la API lo saca de `trainerId` | Quité `trainerName` de `NewGymClass` y del envío (`src/app/types.ts`, `CreateClassForm.tsx`) | Le pasé el `CreateClassDto`. Buena a la primera |
| Nada fallaba, pero `types.ts` decía que los `id` eran `string` | La API devuelve `id` numéricos (`INTEGER`) | Cambié `id` a `number` en `Plan`, `GymClass` y `User`, y `deleteClass` recibe un `number` | Le pedí revisar qué ficheros usaban `id` como texto. Buena a la primera |
| Consola: `blocked by CORS policy` | La API no tenía `app.enableCors` | `enableCors` con `CORS_ORIGIN` en `src/main.ts` de `api-fitval` (PR #9) | Le pasé el error exacto de la consola. Buena a la primera |

> Estas respuestas y el diario los redactó Claude a partir de las pruebas reales contra mi API en local. Los revisaré y los adaptaré antes de entregar.
