# Pendientes: Inventario San Patricio

Proyecto: Inventario San Patricio (esta carpeta). Webapp para registrar los artículos de la Parroquia San Patricio, empezando por la sacristía. Antes de nada lee AGENTS.md, CONTEXT.md, PLAN.md y PROGRESO.md. Respeta la regla de alcance estricto de AGENTS.md: no agregues nada que no te pida.

## Ya está hecho
- App en HTML, CSS y JS sin frameworks (index.html, css/, js/catalogos.js, js/storage.js, js/app.js).
- server.js (Express, puerto 3100) para editar en local. Rutas: GET /api/estado, POST /api/articulos, PUT /api/articulos/:id y POST /api/articulos/:id/fotos.
- No existe borrado desde la app, ni en la interfaz ni en el servidor. Lo que ya no está se marca como «Dado de baja».
- Sin servidor (GitHub Pages) la app detecta que no hay API y queda en «Solo lectura».
- Datos en data/articulos.json: 101 registros (204 unidades), códigos SAC-0001 a SAC-0101 (sin SAC-0038, eliminado) y REV-0001. Fotos reducidas en fotos/<código>/ (1600 px, más una miniatura _min de 480 px).
- Fotos originales en «Imagenes elementos/», excluida en .gitignore.
- Probado en navegador: crear, editar, subir foto y modo solo lectura funcionan.
- Repositorio público en GitHub: https://github.com/rodrigoquezadab/InventarioSanPatricio (rama main).
- GitHub Pages activo desde main, carpeta raíz: https://rodrigoquezadab.github.io/InventarioSanPatricio/. Revisado en escritorio y móvil: modo «Solo lectura», fotos, filtros, vista de tabla y fichas funcionan.
- renombrar-imagenes.ps1 ya ejecutado: las fotos originales de «Imagenes elementos» tienen nombres descriptivos.
- .claude/launch.json creado (name "inventario", npm start, puerto 3100).

## Lo que falta
Nada de lo técnico. Solo quedan los datos por confirmar.

## Datos que Rodrigo debe confirmar
No cambiarlos sin preguntar; también están en PROGRESO.md. Los artículos con dudas están en el área «Por revisar» (prefijo REV para los nuevos; los ya registrados conservan su código SAC). Al confirmarlos, se devuelven a su área.
- Estolas de la Virgen: en la lista se lee «12».
- Qué foto corresponde a portacirios, pedestales portavelas y portavelas.
- Qué son los recipientes metálicos con tapa, el recipiente con asas y los cuencos.
- Título del libro de tapa turquesa y cantidades de los libros que aparecen en varias fotos.
- Lista completa de estolas y objetos (SAC-0097 a SAC-0100): si los 2 ambones de madera son los atriles SAC-0094 y SAC-0095; si las 10 palias incluyen SAC-0026; si los 12 purificadores y 6 corporales incluyen los de la bandeja SAC-0027.
- Cubre ambones: si el rojo y morado (SAC-0020) es reversible y su otra cara es la foto del morado (SAC-0025); si la foto del blanco (SAC-0018) es la correcta.
- Incensarios (REV-0001): cantidad y foto propia.
- A todos se les puso estado «En uso»; ubicación, material y conservación están vacíos.

## Más adelante (no ahora)
Inicio de sesión con Google como en HomeInfra, más áreas (templo, salones, oficina, bodega), historial de movimientos y etiquetas con QR.
