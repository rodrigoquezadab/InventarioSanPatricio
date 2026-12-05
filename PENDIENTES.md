# Pendientes: Inventario San Patricio

Proyecto: Inventario San Patricio (esta carpeta). Webapp para registrar los artículos de la Parroquia San Patricio, empezando por la sacristía. Antes de nada lee AGENTS.md, CONTEXT.md, PLAN.md y PROGRESO.md. Respeta la regla de alcance estricto de AGENTS.md: no agregues nada que no te pida.

## Ya está hecho
- App en HTML, CSS y JS sin frameworks (index.html, css/, js/catalogos.js, js/storage.js, js/app.js).
- server.js (Express, puerto 3100) para editar en local. Rutas: GET /api/estado, POST /api/articulos, PUT /api/articulos/:id y POST /api/articulos/:id/fotos.
- No existe borrado desde la app, ni en la interfaz ni en el servidor. Lo que ya no está se marca como «Dado de baja».
- Sin servidor (GitHub Pages) la app detecta que no hay API y queda en «Solo lectura».
- Datos en data/articulos.json: 96 registros (171 unidades), códigos SAC-0001 a SAC-0096. Fotos reducidas en fotos/<código>/ (1600 px, más una miniatura _min de 480 px).
- Fotos originales en «Imagenes elementos/», excluida en .gitignore.
- Probado en navegador: crear, editar, subir foto y modo solo lectura funcionan.

## Lo que falta
1. Inicializar git en esta carpeta, crear el repositorio PÚBLICO «InventarioSanPatricio» en GitHub (rodrigoquezadab), hacer el primer commit y push a main.
2. Activar GitHub Pages desde la rama main, carpeta raíz. Abrir la URL publicada y revisar que cargue en modo «Solo lectura», con fotos, filtros, vista de tabla y fichas. Revisar también en móvil.
3. Ejecutar renombrar-imagenes.ps1 si todavía no se ha hecho. Renombra las fotos originales de «Imagenes elementos» según los elementos de las listas y no afecta a la app.
4. Crear .claude/launch.json con: name "inventario", runtimeExecutable "npm", runtimeArgs ["start"], port 3100.

## Datos que Rodrigo debe confirmar
No cambiarlos sin preguntar; también están en PROGRESO.md.
- Estolas de la Virgen: en la lista se lee «12».
- Qué foto corresponde a portacirios, pedestales portavelas y portavelas.
- Qué son el recipiente dorado con tapa y cruz, los recipientes metálicos con tapa, el recipiente con asas y los cuencos.
- Título del libro de tapa turquesa y cantidades de los libros que aparecen en varias fotos.
- A todos se les puso estado «En uso»; ubicación, material y conservación están vacíos.

## Más adelante (no ahora)
Inicio de sesión con Google como en HomeInfra, más áreas (templo, salones, oficina, bodega), historial de movimientos y etiquetas con QR.
