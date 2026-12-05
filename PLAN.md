# InventarioSanPatricio · Plan del proyecto

Registro de artículos y bienes de la Parroquia San Patricio. Partimos por la **Sacristía** y luego se amplía a otras áreas (templo, salones, oficina, bodega, etc.).

**Creado:** 2026-12-05
**Referencias:** HomeInfra (inventario de equipos con fotos, piezas e historial) y PlantsOnline (biblioteca con fichas, filtros, respaldo JSON e impresión).

---

## 1. Qué tomamos de cada referencia

| De HomeInfra | De PlantsOnline |
|---|---|
| Fotos guardadas como archivos en una carpeta (`img/`), no dentro del navegador | Estructura ordenada `index.html` + `css/` + `js/` (data, storage, app) |
| Datos en un archivo JSON versionable con git (`equipos.json`) | Fichas de detalle en modal y formulario de alta/edición |
| Varias fotos por elemento, con nombre de cada una | Vista de tarjetas y vista de tabla |
| Estados de ciclo de vida e historial de movimientos (`history`) | Búsqueda de texto y filtros combinables |
| `server.js` con Express, listo para publicarse después en Hostinger con inicio de sesión de Google | Respaldo e importación en JSON, tema oscuro/claro y ficha imprimible |
| `AGENTS.md` con la regla de alcance estricto y `PROGRESO.md` por sesión | `CONTEXT.md` con el modelo de datos para trabajar con IA |

**Lo que cambia respecto a ambos:** PlantsOnline guarda las fotos en `localStorage`, que se llena rápido (≈5 MB). HomeInfra guarda fotos en `img/`, pero solo se pueden agregar copiándolas a mano. Aquí la app las subirá desde el formulario y un servidor local pequeño las guardará directamente en la carpeta del proyecto.

---

## 2. Arquitectura

- **Frontend:** HTML + CSS + JavaScript sin frameworks, igual que las referencias.
- **Servidor local:** Node.js + Express (`server.js`), puerto **3100** (5500 ya lo usan HomeInfra y PlantsOnline).
  - Sirve la app.
  - `GET /api/articulos` y `PUT /api/articulos`: leen y guardan `data/articulos.json`.
  - `POST /api/fotos`: recibe una foto y la guarda en `fotos/<id-articulo>/`.
  - `DELETE /api/fotos/...`: borra una foto.
- **Fotos:** el navegador las reduce antes de subirlas (máx. 1600 px, JPEG) y crea una miniatura, para que no pesen varios MB como las del celular.
- **Inicio:** `npm start` y abrir `http://localhost:3100`.
- **Más adelante (opcional):** el mismo `server.js` puede recibir el inicio de sesión de Google como HomeInfra y publicarse en Hostinger.

```
InventarioSanPatricio/
├── server.js
├── package.json
├── index.html
├── css/styles.css
├── js/
│   ├── catalogos.js   # categorías, ubicaciones, estados, colores litúrgicos
│   ├── storage.js     # llamadas a la API, respaldo e importación
│   └── app.js         # interfaz: listado, filtros, fichas, formulario
├── data/articulos.json
├── fotos/<id>/...
├── AGENTS.md
├── CONTEXT.md
├── PROGRESO.md
└── .claude/launch.json
```

---

## 3. Modelo de datos (artículo)

```js
{
  id: "SAC-0001",              // código visible: prefijo del área + número
  nombre: "Cáliz dorado con patena",
  area: "Sacristía",           // Sacristía, Templo, Salón, Oficina, Bodega...
  categoria: "Vasos sagrados",
  subcategoria: "Cáliz",
  ubicacion: "Mueble de vasos sagrados · cajón 2",
  cantidad: 1,
  material: "Metal dorado",
  colorLiturgico: "",          // Blanco, Rojo, Verde, Morado, Rosa, Negro, Dorado (para ornamentos y lienzos)
  medidas: "",
  marcaOFabricante: "",
  procedencia: "Donación",     // Compra, Donación, Heredado, Desconocido
  donante: "",
  fechaIngreso: "",
  valorEstimado: null,
  conservacion: "Bueno",       // Nuevo, Bueno, Regular, Malo
  estado: "En uso",            // En uso, Guardado, En reparación, Prestado, Dado de baja
  descripcion: "",
  observaciones: "",
  fotos: [ { id, archivo, miniatura, nombre, principal: true } ],
  historial: [ { fecha, tipo, detalle } ],  // movimiento, reparación, préstamo, baja
  creado: "2026-12-05",
  actualizado: "2026-12-05"
}
```

### Categorías iniciales de la Sacristía
- **Vasos sagrados:** cáliz, patena, copón, custodia, teca, píxide.
- **Ornamentos:** casulla, estola, alba, dalmática, capa pluvial, cíngulo, humeral.
- **Lienzos:** corporal, purificador, palia, manutergio, manteles de altar.
- **Libros litúrgicos:** Misal, Leccionario, Evangeliario, Ritual, Liturgia de las Horas.
- **Objetos de culto:** vinajeras, lavabo, incensario, naveta, acetre e hisopo, campanilla, candeleros, cruz procesional.
- **Insumos:** hostias, vino de misa, velas, carbón, incienso (cantidades; sin control de stock en la fase 1).
- **Otros.**

Las listas viven en `js/catalogos.js` para agregar áreas y categorías sin tocar el resto del código.

---

## 4. Fases

### Fase 1 · Sacristía (MVP)
1. Crear la carpeta, `package.json`, `server.js`, `AGENTS.md`, `launch.json` y repositorio git.
2. API de artículos y fotos sobre `data/articulos.json` y `fotos/`.
3. Listado en tarjetas (foto principal, código, nombre, categoría, estado) y vista de tabla.
4. Búsqueda y filtros: área, categoría, ubicación, estado y color litúrgico.
5. Ficha de detalle con galería de fotos (ampliar, elegir foto principal).
6. Formulario de alta y edición con carga de fotos (varias a la vez, reducidas antes de subir).
7. Respaldo: exportar e importar JSON.
8. Cargar los primeros artículos reales de la sacristía.

### Fase 2 · Ampliación
- Nuevas áreas (Templo, Salones, Oficina, Bodega) con su prefijo de código.
- Historial en la ficha: movimientos, reparaciones y préstamos.
- Ficha imprimible y etiqueta con código QR para pegar en el mueble o el objeto.
- Exportar un `CONTEXT.md` o planilla con el inventario completo.

### Fase 3 · Opcional
- Uso desde el celular en la red local (abrir `http://IP-del-PC:3100`) para fotografiar y registrar en la misma sacristía.
- Publicación con inicio de sesión de Google, como HomeInfra.

---

## 5. Decisiones tomadas (2026-12-05)
- Nombre: **Inventario San Patricio** (carpeta `InventarioSanPatricio`).
- Inicio de sesión con Google: más adelante. Por ahora, local.
- Se publicará en GitHub en **solo lectura**: sin servidor la app oculta todo lo que modifica datos.
- **Sin borrado desde la app.** Lo que ya no está se marca como «Dado de baja».
- Valor estimado: no se registra por ahora.
