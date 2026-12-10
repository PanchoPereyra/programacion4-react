# Práctica 6. Solo mayores de edad

Un botón alterna entre **Todos** y **Solo mayores** (`GET /user_mayores`).

**Cómo está resuelto:** El estado `mode` suma el valor `'adults'`; el mismo `useEffect` de la lista elige el endpoint.

Este proyecto incluye también lo de las prácticas anteriores (1 a 6). Solo usa lo explicado hasta el paso 7 de la guía.

## Cómo correrlo
1. Levantar el backend: `uvicorn main:app --reload --port 8000` (desde `clase-1-sqlmodel/`).
2. En esta carpeta: `npm install` y `npm run dev`.
3. Abrir http://localhost:5174 (no `127.0.0.1`, por CORS). Usuarios de prueba, clave `123`: `mgomez@email.com` (ADMIN) y `sfer@email.com` (REGULAR).

## Cómo probarlo
- Con `mgomez`: crear un usuario de 16 años (práctica 5).
- Comparar las dos listas: el de 16 solo aparece en **Todos**.

Archivos: `src/App.tsx` (login, sesión, salir) y `src/UserList.tsx` (la lista).
