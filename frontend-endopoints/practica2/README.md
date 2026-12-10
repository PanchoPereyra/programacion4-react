# Práctica 2. "Cargando..." y errores

Mientras llega la lista se muestra `Cargando...`. Si la API responde con error, se muestra el `detail` en lugar de la lista.

**Cómo está resuelto:** Dos estados nuevos, `loading` y `error`, y se mira `response.ok` como en el paso 4. Lo mismo para el detalle (`detailError`).

Este proyecto incluye también lo de las prácticas anteriores (1 a 2). Solo usa lo explicado hasta el paso 7 de la guía.

## Cómo correrlo
1. Levantar el backend: `uvicorn main:app --reload --port 8000` (desde `clase-1-sqlmodel/`).
2. En esta carpeta: `npm install` y `npm run dev`.
3. Abrir http://localhost:5174 (no `127.0.0.1`, por CORS). Usuarios de prueba, clave `123`: `mgomez@email.com` (ADMIN) y `sfer@email.com` (REGULAR).

## Cómo probarlo
- Para ver el error: cambiar en `UserList.tsx` la URL de la lista de `/user` a `/usr`; aparece `Not Found`.
- Para ver `Cargando...`: en Network poner la velocidad en Slow 4G.

Archivos: `src/App.tsx` (login, sesión, salir) y `src/UserList.tsx` (la lista).
