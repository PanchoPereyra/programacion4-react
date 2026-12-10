# Frontend de prácticas React + endpoints

## Ejecutar

1. Iniciar el backend FastAPI que exponga los endpoints de la práctica.
2. Copiar `.env.example` como `.env` y ajustar `VITE_API_URL` si la API no está en `http://localhost:8000`.
3. Ejecutar `npm install` y `npm run dev`.

La app consume `GET /user`, `GET /user/{id}`, `GET /user/search/{name}`,
`POST /user`, `GET /user_mayores`, `DELETE /user/{id}` y `POST /login`.
Los backends numerados del directorio padre representan etapas distintas; para
usar todas las funciones a la vez, el servidor elegido debe implementar esos
endpoints y permitir CORS desde el origen de Vite.

La URL base y el envío del token Bearer están centralizados en `src/App.tsx`.
Los errores HTTP muestran el campo `detail` que devuelve FastAPI, incluido el
403 al intentar borrar sin permisos. Un 401 elimina el token guardado y muestra
el formulario de login con el aviso de sesión vencida.
