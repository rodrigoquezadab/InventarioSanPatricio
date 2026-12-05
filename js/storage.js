// ==========================================================================
// ALMACENAMIENTO
// Con el servidor local (npm start) se puede crear y editar.
// Sin servidor (GitHub Pages u otro hosting estático) la app queda en solo lectura.
// No hay ninguna función de borrado.
// ==========================================================================

const Storage = {
  editable: false,

  async detectarModo() {
    try {
      const r = await fetch("api/estado", { cache: "no-store" });
      const j = r.ok ? await r.json() : null;
      this.editable = !!(j && j.editable);
    } catch {
      this.editable = false;
    }
    return this.editable;
  },

  async cargar() {
    const r = await fetch("data/articulos.json?t=" + Date.now(), { cache: "no-store" });
    if (!r.ok) throw new Error("No se pudo leer data/articulos.json");
    return r.json();
  },

  async _enviar(url, metodo, cuerpo) {
    const r = await fetch(url, {
      method: metodo,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(cuerpo)
    });
    const j = await r.json().catch(() => ({}));
    if (!r.ok) throw new Error(j.error || "Error al guardar");
    return j;
  },

  crear(articulo) {
    return this._enviar("api/articulos", "POST", articulo);
  },

  actualizar(articulo) {
    return this._enviar("api/articulos/" + encodeURIComponent(articulo.id), "PUT", articulo);
  },

  agregarFoto(id, foto) {
    return this._enviar("api/articulos/" + encodeURIComponent(id) + "/fotos", "POST", foto);
  },

  // Reduce una foto en el navegador antes de subirla
  async prepararFoto(archivo) {
    const bitmap = await createImageBitmap(archivo, { imageOrientation: "from-image" });
    const reducir = (max, calidad) => {
      const escala = Math.min(1, max / Math.max(bitmap.width, bitmap.height));
      const c = document.createElement("canvas");
      c.width = Math.round(bitmap.width * escala);
      c.height = Math.round(bitmap.height * escala);
      c.getContext("2d").drawImage(bitmap, 0, 0, c.width, c.height);
      return c.toDataURL("image/jpeg", calidad);
    };
    return { imagen: reducir(1600, 0.85), miniatura: reducir(480, 0.8) };
  },

  descargarRespaldo(lista) {
    const blob = new Blob([JSON.stringify(lista, null, 2)], { type: "application/json" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `inventario-san-patricio-${new Date().toISOString().slice(0, 10)}.json`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(a.href);
  }
};
