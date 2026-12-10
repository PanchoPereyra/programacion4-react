# Práctica 8. Sesión vencida

Si cualquier pedido responde 401 se borra el token y se vuelve al login con el mensaje `Tu sesión venció`.

**Cómo está resuelto:** `App` define `handleUnauthorized` (cierra la sesión y muestra el mensaje) y se la pasa a `UserList` como prop `onUnauthorized`. `UserList` la llama cuando algún `fetch` recibe un 401.

Este proyecto incluye también lo de las prácticas anteriores (1 a 8). Solo usa lo explicado hasta el paso 7 de la guía.

## Cómo correrlo
1. Levantar el backend: `uvicorn main:app --reload --port 8000` (desde `clase-1-sqlmodel/`).
2. En esta carpeta: `npm install` y `npm run dev`.
3. Abrir http://localhost:5174 (no `127.0.0.1`, por CORS). Usuarios de prueba, clave `123`: `mgomez@email.com` (ADMIN) y `sfer@email.com` (REGULAR).

## Cómo probarlo
- Entrar, ir a Application → Local Storage, cambiar una letra del token y recargar: vuelve al login con `Tu sesión venció`.

Archivos: `src/App.tsx` (login, sesión, salir) y `src/UserList.tsx` (la lista).
