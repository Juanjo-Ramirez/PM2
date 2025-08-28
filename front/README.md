# Frontend (front)

Este directorio contiene la aplicación frontend de la plataforma de películas. Es una SPA (Single Page Application) desarrollada en JavaScript puro, HTML y CSS, con empaquetado mediante Webpack.

## Estructura principal

- `index.html`, `form.html`, `articles.html`, `about-us.html`: Páginas principales.
- `modules/`: Módulos JS reutilizables (lógica de películas, formularios, etc).
- `scripts/`: Scripts de inicialización.
- `styles/`: Hojas de estilo CSS.
- `public/bundle.js`: Archivo JS generado por Webpack.
- `images/`: Imágenes utilizadas en la app.
- `webpack.config.js`: Configuración de Webpack.
- `package.json`: Dependencias y scripts del frontend.

## Inicialización

1. Instala las dependencias:
   ```bash
   npm install
   ```
2. Genera el bundle de JavaScript:
   ```bash
   npm run build
   ```
   El archivo resultante estará en `public/bundle.js`.
3. Abre `index.html` en tu navegador para ver la app.

## Comunicación con el backend

El frontend realiza peticiones HTTP (fetch) a la API REST del backend (por defecto en `http://localhost:3001`). Asegúrate de que el backend esté corriendo antes de usar la app.

## Notas

- Si cambias la URL o el puerto del backend, actualiza los endpoints en los módulos JS correspondientes.
- Puedes personalizar los estilos en `styles/`.
