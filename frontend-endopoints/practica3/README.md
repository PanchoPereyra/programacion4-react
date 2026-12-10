# Práctica 3. Buscar por nombre

Un input y un botón **Buscar** muestran solo los usuarios que coinciden (`GET /user/search/{name}`); **Limpiar** vuelve a la lista completa.

**Cómo está resuelto:** El texto se codifica con `encodeURIComponent`. El estado `mode` decide qué lista se pide, y el `useEffect` de la lista depende de él.

Este proyecto incluye también lo de las prácticas anteriores (1 a 3). Solo usa lo explicado hasta el paso 7 de la guía.

## Cómo correrlo
1. Levantar el backend: `uvicorn main:app --reload --port 8000` (desde `clase-1-sqlmodel/`).
2. En esta carpeta: `npm install` y `npm run dev`.
3. Abrir http://localhost:5174 (no `127.0.0.1`, por CORS). Usuarios de prueba, clave `123`: `mgomez@email.com` (ADMIN) y `sfer@email.com` (REGULAR).

## Cómo probarlo
- Buscar `ma`.
- Buscar `#` con y sin `encodeURIComponent` y comparar la URL en Network.

Archivos: `src/App.tsx` (login, sesión, salir) y `src/UserList.tsx` (la lista).

## Qué pasa con `#`
Sin `encodeURIComponent`, el `#` es el inicio del fragmento de la URL: el navegador no lo manda al servidor y el pedido
sale como `/user/search/`. Con `encodeURIComponent`, viaja como `%23` y la API recibe el texto buscado.
