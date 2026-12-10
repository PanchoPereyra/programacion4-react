# Práctica 5. Alta de usuario

Formulario con nombre, edad, email, contraseña y país que crea un usuario (`POST /user`) y actualiza la lista sin recargar la página.

**Cómo está resuelto:** País como `<select>` escrito a mano (1 Argentina, 2 Brasil), `age` y `country_id` con `Number(...)`, `type="email"` y `minLength={4}` en la contraseña. Al salir bien se sube `reloadKey` para volver a pedir la lista.

Este proyecto incluye también lo de las prácticas anteriores (1 a 5). Solo usa lo explicado hasta el paso 7 de la guía.

## Cómo correrlo
1. Levantar el backend: `uvicorn main:app --reload --port 8000` (desde `clase-1-sqlmodel/`).
2. En esta carpeta: `npm install` y `npm run dev`.
3. Abrir http://localhost:5174 (no `127.0.0.1`, por CORS). Usuarios de prueba, clave `123`: `mgomez@email.com` (ADMIN) y `sfer@email.com` (REGULAR).

## Cómo probarlo
- Con `mgomez`: crear un usuario y verlo en la lista.
- Con `sfer`: intentar crear; se muestra el mensaje de la API (`Missing permission: write_users`).

Archivos: `src/App.tsx` (login, sesión, salir) y `src/UserList.tsx` (la lista).
