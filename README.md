# FitVal Web

Web de FitVal hecha con React: los socios ven los planes y el horario de clases, y el personal crea y borra clases.

Stack: React 19, TypeScript, Vite, Redux Toolkit (RTK Query), React Router, React Hook Form + Zod, CSS Modules, Vitest y Testing Library.

## Cómo arrancarla

Arranca primero la [API de NestJS y su base de datos PostgreSQL](https://github.com/Manuelklk03/BootCamp---Api-GYM-NEST.JS). Para el frontend, ejecuta:

```bash
npm ci
cp .env.example .env   # en PowerShell: Copy-Item .env.example .env
npm run dev
```

El ejemplo apunta a `http://localhost:3000/api`. Ajusta `VITE_API_URL` en tu `.env` si la API usa otro puerto. En local, configura `CORS_ORIGIN=http://localhost:5173` en la API y abre la web en esa dirección. Las cuentas se gestionan en la base de datos de la API.

## Rutas

| Ruta | Página | Acceso |
|---|---|---|
| `/` | Planes | todos |
| `/classes` | Horario con buscador (`?activity=yoga`) | todos |
| `/classes/:id` | Detalle de una clase | todos |
| `/login` | Entrar | todos |
| `/register` | Crear cuenta | todos |
| `/staff` | Panel del personal | solo staff |

## Scripts

| Comando | Qué hace |
|---|---|
| `npm run dev` | Servidor de desarrollo |
| `npm run lint` | oxlint |
| `npm run build` | Comprueba tipos y compila |
| `npx vitest run` | Pasa los tests una vez |

El CI (`.github/workflows/ci.yml`) ejecuta HTMLHint, lint, tests y build en cada PR hacia `main`.

## Capturas

**Planes**

![Planes](docs/capturas/01-planes.png)

**Horario filtrado por `yoga`**

![Horario filtrado](docs/capturas/02-horario-yoga.png)

**Detalle de una clase**

![Detalle](docs/capturas/03-detalle.png)

**Login con contraseña incorrecta**

![Login](docs/capturas/04-login-error.png)

**Registro con contraseña corta**

![Registro](docs/capturas/05-registro-validacion.png)

**Panel del personal**

![Panel](docs/capturas/06-panel.png)

## Versiones

- [`v1-json-server`](https://github.com/Manuelklk03/BootCamp-Entrega_react_FitVal/tree/v1-json-server) conserva la versión con datos y cuentas de prueba de las partes 0 a 4.
- `main` contiene la integración con la API de NestJS. Las preguntas y el diario de la integración están en [respuestas.md](respuestas.md).

## Despliegue

El sitio [fitval-manuel.netlify.app](https://fitval-manuel.netlify.app) está creado. La publicación funcional queda pendiente de la API de FitVal en Render y de vincular el repositorio a Netlify.

1. Publica la API de FitVal en Render con su base de datos PostgreSQL y comprueba que `/api/health` responde.
2. Conecta Netlify a la rama `main` de este repositorio. Usa `npm run build` como comando de compilación y `dist` como directorio de publicación.
3. Configura `VITE_API_URL` en Netlify con la URL HTTPS de la API, incluido `/api`. Configura `CORS_ORIGIN=https://fitval-manuel.netlify.app` en Render. Vuelve a desplegar ambos servicios.
4. Comprueba los planes, la recarga en `/classes?activity=yoga` y el acceso al panel con una cuenta de staff.
