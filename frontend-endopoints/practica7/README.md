# Práctica 7. Borrar un usuario

Botón **Borrar** en cada fila (`DELETE /user/{id}`).

**Cómo está resuelto:** Pide confirmación con `window.confirm` y saca al usuario de la lista con `filter`, sin volver a pedirla.

Este proyecto incluye también lo de las prácticas anteriores (1 a 7). Solo usa lo explicado hasta el paso 7 de la guía.

## Cómo correrlo
1. Levantar el backend: `uvicorn main:app --reload --port 8000` (desde `clase-1-sqlmodel/`).
2. En esta carpeta: `npm install` y `npm run dev`.
3. Abrir http://localhost:5174 (no `127.0.0.1`, por CORS). Usuarios de prueba, clave `123`: `mgomez@email.com` (ADMIN) y `sfer@email.com` (REGULAR).

## Cómo probarlo
- Con `mgomez`: borrar **solo los usuarios que creaste vos**.
- Con `sfer`: la API responde `403 Missing permission: delete_users` y se muestra el mensaje.

Archivos: `src/App.tsx` (login, sesión, salir) y `src/UserList.tsx` (la lista).

## Para pensar
No está bien que el botón aparezca si el usuario no tiene permiso: es un botón que sabemos que va a fallar.
Se resuelve en el paso 12, mostrando las acciones según los permisos del usuario.
