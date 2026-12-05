# Inventario San Patricio

Registro de artículos y bienes de la Parroquia San Patricio, empezando por la sacristía.

## Usar en el computador (edición)
1. Instalar Node.js 18 o superior.
2. En esta carpeta: `npm install` y luego `npm start`.
3. Abrir http://localhost:3100

## Publicar (solo lectura)
Subir el repositorio a GitHub y activar GitHub Pages (Settings → Pages → rama `main`, carpeta raíz).
Sin el servidor la app se abre en modo **Solo lectura**: se puede buscar y ver fichas y fotos, pero no editar.

## Dónde están los datos
- `data/articulos.json`: todos los artículos.
- `fotos/<código>/`: fotos de cada artículo (la foto y su miniatura `_min`).
