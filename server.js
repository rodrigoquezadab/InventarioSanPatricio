// Servidor local de Inventario San Patricio.
// Sirve la app y permite crear y editar artículos y agregar fotos.
// No existe ninguna ruta para borrar artículos ni fotos.
//
// Uso: npm install && npm start  →  http://localhost:3100
// Sin este servidor (por ejemplo, en GitHub Pages) la app funciona en modo solo lectura.

const path = require("path");
const fs = require("fs");
const express = require("express");

const PORT = process.env.PORT || 3100;
const HOST = process.env.HOST || "127.0.0.1";
const ROOT = __dirname;
const DATA_FILE = path.join(ROOT, "data", "articulos.json");
const FOTOS_DIR = path.join(ROOT, "fotos");
const ID_RE = /^[A-Z]{3}-\d{4}$/;

const app = express();
app.disable("x-powered-by");
app.use(express.json({ limit: "20mb" }));

// ---------- Utilidades ----------

function leerArticulos() {
  return JSON.parse(fs.readFileSync(DATA_FILE, "utf8"));
}

function guardarArticulos(lista) {
  lista.sort((a, b) => a.id.localeCompare(b.id));
  const tmp = DATA_FILE + ".tmp";
  fs.writeFileSync(tmp, JSON.stringify(lista, null, 2) + "\n", "utf8");
  fs.renameSync(tmp, DATA_FILE);
}

function hoy() {
  const d = new Date();
  const p = (n) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`;
}

// Campos que se pueden escribir desde el formulario
const CAMPOS_TEXTO = [
  "nombre", "area", "categoria", "subcategoria", "ubicacion", "material", "colorLiturgico",
  "medidas", "marcaOFabricante", "procedencia", "donante", "fechaIngreso",
  "conservacion", "estado", "descripcion", "observaciones"
];

function limpiarArticulo(entrada, anterior) {
  const art = anterior ? { ...anterior } : { id: entrada.id, fotos: [], historial: [], creado: hoy() };
  CAMPOS_TEXTO.forEach((k) => {
    if (entrada[k] !== undefined) art[k] = String(entrada[k] ?? "").trim();
  });
  if (entrada.cantidad !== undefined) {
    const n = parseInt(entrada.cantidad, 10);
    art.cantidad = Number.isFinite(n) && n >= 0 ? n : 1;
  }
  // Fotos: solo se permite elegir la principal y reordenar; nunca quitar.
  if (Array.isArray(entrada.fotos) && anterior) {
    const porId = new Map(anterior.fotos.map((f) => [f.id, f]));
    const orden = entrada.fotos.map((f) => f && f.id).filter((id) => porId.has(id));
    const resto = anterior.fotos.filter((f) => !orden.includes(f.id)).map((f) => f.id);
    const principal = (entrada.fotos.find((f) => f && f.principal) || {}).id;
    art.fotos = [...orden, ...resto].map((id) => ({ ...porId.get(id), principal: id === principal }));
    if (art.fotos.length && !art.fotos.some((f) => f.principal)) art.fotos[0].principal = true;
  }
  art.actualizado = hoy();
  return art;
}

function guardarImagen(dataUrl, destino) {
  const m = /^data:image\/(jpeg|png|webp);base64,(.+)$/.exec(String(dataUrl || ""));
  if (!m) throw new Error("Imagen no válida");
  fs.writeFileSync(destino, Buffer.from(m[2], "base64"));
}

// ---------- API ----------

// Permite a la app saber que puede editar
app.get("/api/estado", (req, res) => res.json({ editable: true }));

// Crear artículo
app.post("/api/articulos", (req, res) => {
  const id = String(req.body.id || "");
  if (!ID_RE.test(id)) return res.status(400).json({ error: "Código no válido" });
  if (!String(req.body.nombre || "").trim()) return res.status(400).json({ error: "Falta el nombre" });
  const lista = leerArticulos();
  if (lista.some((a) => a.id === id)) return res.status(409).json({ error: "Ese código ya existe" });
  const art = limpiarArticulo(req.body, null);
  lista.push(art);
  guardarArticulos(lista);
  res.status(201).json(art);
});

// Editar artículo
app.put("/api/articulos/:id", (req, res) => {
  const lista = leerArticulos();
  const i = lista.findIndex((a) => a.id === req.params.id);
  if (i === -1) return res.status(404).json({ error: "No existe" });
  lista[i] = limpiarArticulo(req.body, lista[i]);
  guardarArticulos(lista);
  res.json(lista[i]);
});

// Agregar una foto a un artículo
app.post("/api/articulos/:id/fotos", (req, res) => {
  const lista = leerArticulos();
  const art = lista.find((a) => a.id === req.params.id);
  if (!art) return res.status(404).json({ error: "No existe" });
  try {
    const dir = path.join(FOTOS_DIR, art.id);
    fs.mkdirSync(dir, { recursive: true });
    const base = `${art.id}_${Date.now()}`;
    guardarImagen(req.body.imagen, path.join(dir, base + ".jpg"));
    guardarImagen(req.body.miniatura, path.join(dir, base + "_min.jpg"));
    art.fotos = art.fotos || [];
    art.fotos.push({
      id: base,
      archivo: `fotos/${art.id}/${base}.jpg`,
      miniatura: `fotos/${art.id}/${base}_min.jpg`,
      nombre: String(req.body.nombre || "").trim(),
      principal: art.fotos.length === 0
    });
    art.actualizado = hoy();
    guardarArticulos(lista);
    res.status(201).json(art);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// No se publican el servidor ni las dependencias
const BLOQUEADOS = /^\/(server\.js|package(-lock)?\.json|node_modules(\/|$)|\.)/i;
app.use((req, res, next) => (BLOQUEADOS.test(req.path) ? res.sendStatus(404) : next()));
app.use(express.static(ROOT, { dotfiles: "deny", index: "index.html" }));
app.use((req, res) => res.sendStatus(404));

app.listen(PORT, HOST, () => console.log(`Inventario San Patricio en http://localhost:${PORT}`));
