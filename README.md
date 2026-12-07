# FitVal Web

Web de FitVal hecha con React: los socios ven los planes y el horario de clases, y el personal crea y borra clases.

Stack: React 19, TypeScript, Vite, Redux Toolkit (RTK Query), React Router, React Hook Form + Zod, CSS Modules, Vitest y Testing Library.

## Cómo arrancarla

Necesitas dos terminales abiertas a la vez.

```bash
npm install
cp .env.example .env   # en PowerShell: Copy-Item .env.example .env
npm run api            # terminal 1: json-server en http://localhost:3001
npm run dev            # terminal 2: la web en http://localhost:5173
```

Usuarios de prueba (están en `db.json`):

| Correo | Contraseña | Rol |
|---|---|---|
| `staff@fitval.es` | `staff1234` | staff |
| `lucia@gym.com` | `lucia1234` | socio |

Si `db.json` se llena de pruebas, copia `db.initial.json` encima.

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
| `npm run api` | json-server con `db.json` |
| `npm run lint` | oxlint |
| `npm run build` | Comprueba tipos y compila |
| `npx vitest run` | Pasa los tests una vez |

El CI (`.github/workflows/ci.yml`) ejecuta HTMLHint, lint, tests y build en cada PR hacia `main`.

## Capturas

<!-- Pendiente: añadir una captura por página en docs/capturas/ y enlazarla aquí -->

- [ ] Planes
- [ ] Horario filtrado por `yoga`
- [ ] Detalle de una clase
- [ ] Login
- [ ] Registro
- [ ] Panel del personal

## Versiones

- `v1-json-server`: la web funcionando con json-server (partes 0 a 4).
- `main`: la web conectada a la API de NestJS (parte 5, en curso).

## Despliegue

Netlify: _pendiente de añadir la dirección al terminar la parte 5._
