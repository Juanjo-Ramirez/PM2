# Backend (back)

Este directorio contiene la aplicación backend de la plataforma de películas. Está desarrollada en Node.js con Express y utiliza una base de datos (configurada en `src/DBconfig/db.js`).

## Estructura principal

- `index.js`: Punto de entrada principal del backend.
- `src/server.js`: Inicializa el servidor Express.
- `src/controllers/`: Controladores de rutas (lógica de negocio).
- `src/models/`: Modelos de datos (ej: `Movies.js`).
- `src/routes/`: Definición de rutas de la API.
- `src/middlewares/`: Middlewares personalizados.
- `src/services/`: Servicios auxiliares.
- `src/DBconfig/db.js`: Configuración de la base de datos.

## Inicialización

1. Instala las dependencias:
   ```bash
   npm install
   ```
2. Configura las variables de entorno en `.env` (si es necesario).
3. Inicia el servidor:
   ```bash
   node index.js
   ```
   o
   ```bash
   npm start
   ```

## Comunicación con el frontend

El backend expone una API REST (por defecto en `http://localhost:3001` o el puerto configurado). El frontend realiza peticiones HTTP (fetch/AJAX) a estas rutas para obtener, crear o modificar datos de películas.

## Notas

- Asegúrate de que la base de datos esté correctamente configurada y corriendo.
- Modifica los endpoints en el frontend si cambias el puerto o la URL del backend.
