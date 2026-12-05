# Contexto: Inventario San Patricio

Webapp para registrar los artículos de la Parroquia San Patricio. Primera área: **Sacristía** (prefijo de código `SAC`).

## Tecnología
- HTML, CSS y JavaScript sin frameworks ni dependencias en el navegador.
- `server.js` (Node + Express) solo para editar en local. Rutas: `GET /api/estado`, `POST /api/articulos`, `PUT /api/articulos/:id`, `POST /api/articulos/:id/fotos`. No hay rutas de borrado.
- Sin servidor, la app lee `data/articulos.json` y queda en solo lectura.

## Archivos
| Archivo | Función |
|---|---|
| `index.html` | Estructura, ficha de detalle, formulario y visor de fotos |
| `css/styles.css` | Estilos |
| `js/catalogos.js` | Áreas (con prefijo), categorías y tipos, estados, conservación, procedencia y colores litúrgicos |
| `js/storage.js` | Detección del modo, lectura, guardado, reducción de fotos y respaldo |
| `js/app.js` | Listado (tarjetas y tabla), búsqueda, filtros, ficha y formulario |
| `data/articulos.json` | Datos |
| `fotos/<código>/` | Fotos reducidas (1600 px) y miniaturas (480 px, sufijo `_min`) |

## Modelo de un artículo
```js
{
  id: "SAC-0001",            // prefijo del área + número
  nombre, area, categoria, subcategoria, ubicacion,
  cantidad,                  // número
  material, colorLiturgico, medidas, marcaOFabricante,
  procedencia, donante, fechaIngreso,
  conservacion, estado,      // estado: En uso, Guardado, En reparación, Prestado, Dado de baja
  descripcion, observaciones,
  fotos: [{ id, archivo, miniatura, nombre, principal }],
  historial: [{ fecha, tipo, detalle }],
  creado, actualizado        // AAAA-MM-DD
}
```
