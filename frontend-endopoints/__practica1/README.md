# Práctica 1. Ver el detalle de un usuario

Al hacer clic en un nombre de la lista se muestran email, edad, país y roles (`GET /user/{id}`).

**Cómo está resuelto:** Un estado guarda el `id` elegido (`selectedId`) y un `useEffect` que depende de él pide el detalle cada vez que cambia.

Este proyecto incluye también lo de las prácticas anteriores (1 a 1). Solo usa lo explicado hasta el paso 7 de la guía.

## Cómo correrlo
1. Levantar el backend: `uvicorn main:app --reload --port 8000` (desde `clase-1-sqlmodel/`).
2. En esta carpeta: `npm install` y `npm run dev`.
3. Abrir http://localhost:5174 (no `127.0.0.1`, por CORS). Usuarios de prueba, clave `123`: `mgomez@email.com` (ADMIN) y `sfer@email.com` (REGULAR).

## Cómo probarlo
- Entrar con `mgomez@email.com` / `123`.
- Hacer clic en un nombre y mirar en Network el `GET /user/{id}`.

Archivos: `src/App.tsx` (login, sesión, salir) y `src/UserList.tsx` (la lista).

## Para pensar
La lista (`GET /user`) trae solo `id` y `name`; el detalle trae todos los datos de un solo usuario.
Si la lista mandara todos los datos de todos, con 10.000 usuarios cada pantalla cargaría una respuesta enorme
(tiempo de red, memoria del navegador y trabajo de la base) para mostrar solo nombres, y la mayoría de esos datos
nunca se miraría. Con un segundo pedido chico, solo se baja el detalle del usuario que interesa.
