# Práctica 4. Mostrar mis roles

El saludo pasa a `Hola, Martina (ADMIN)`.

**Cómo está resuelto:** `GET /user/{id}` ya trae `roles`: se amplió la interfaz (`UserDetail`) y se usa `.map(...).join(', ')`.

Este proyecto incluye también lo de las prácticas anteriores (1 a 4). Solo usa lo explicado hasta el paso 7 de la guía.

## Cómo correrlo
1. Levantar el backend: `uvicorn main:app --reload --port 8000` (desde `clase-1-sqlmodel/`).
2. En esta carpeta: `npm install` y `npm run dev`.
3. Abrir http://localhost:5174 (no `127.0.0.1`, por CORS). Usuarios de prueba, clave `123`: `mgomez@email.com` (ADMIN) y `sfer@email.com` (REGULAR).

## Cómo probarlo
- Entrar con `mgomez@email.com` (ADMIN) y con `sfer@email.com` (REGULAR) y comparar el saludo.

Archivos: `src/App.tsx` (login, sesión, salir) y `src/UserList.tsx` (la lista).
