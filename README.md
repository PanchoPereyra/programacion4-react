# Programación IV | Trabajo final de Frontend

Este repositorio reúne los ejercicios introductorios de React y las entregas progresivas de la práctica de endpoints.

## Contenido

```text
.
├── ejercicios-basicos/       # Siete ejercicios de React desde cero
│   └── src/
│       ├── App.tsx
│       ├── Ej1.tsx ... Ej7.tsx
│       └── main.tsx
└── frontend-endpoints/
    ├── practica1/
    ├── practica2/
    ├── ...
    └── practica8/
```

Cada carpeta `practicaN` es una aplicación independiente y conserva el avance hasta esa entrega. En general, cada una incluye su propio `package.json`, configuración de Vite y TypeScript, carpeta `public/` y código de la aplicación en `src/`.

En las prácticas de endpoints, `src/` contiene las vistas y componentes de la aplicación. Según la entrega, vas a encontrar archivos como `Acceso.tsx`, `Directorio.tsx`, `Ficha.tsx` y `AltaPersona.tsx`, además del punto de entrada `main.tsx` y los estilos. La primera práctica tiene una estructura inicial distinta, con `Inicio.tsx`, `Personas.tsx` y `FichaPersona.tsx`.


## Ejecutar una práctica de endpoints

Desde la raíz del repositorio, elegí la carpeta que quieras probar:

```powershell
cd frontend-endpoints/practica8
Copy-Item .env.example .env
npm install
npm run dev
```

Reemplazá `practica8` por el número de práctica correspondiente. 

El archivo `.env` define `VITE_API_URL`; por defecto apunta a `http://localhost:8000`. Vite inicia la aplicación en [http://localhost:5174].

Usuarios de prueba (contraseña `123`):

| Usuario | Rol |
| --- | --- |
| `mgomez@email.com` | ADMIN |
| `sfer@email.com` | REGULAR |

## Ejecutar los ejercicios básicos

```powershell
cd ejercicios-basicos
npm install
npm run dev
```

Vite muestra en la terminal la dirección local para abrir en el navegador.

## Comandos disponibles

En cada proyecto se pueden usar los scripts definidos en su `package.json`, por ejemplo:

- `npm run dev`: inicia el servidor local.
- `npm run build`: verifica TypeScript y genera la versión de producción.
- `npm run lint`: ejecuta el linter configurado para ese proyecto.
