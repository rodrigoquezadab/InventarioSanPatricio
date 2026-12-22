// ==========================================================================
// INTERFAZ: listado, filtros, ficha de detalle y formulario.
// ==========================================================================

const $ = (s) => document.querySelector(s);
const esc = (t) => String(t ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

const state = {
  articulos: [],
  buscar: "",
  area: "",
  categoria: "",
  estado: "",
  color: "",
  vista: "tarjetas",
  actual: null,      // artículo abierto en la ficha
  editando: null,    // artículo en el formulario (null = nuevo)
  fotosNuevas: [],   // archivos por subir
  principal: null    // id de la foto principal elegida en el formulario
};

try { const v = localStorage.getItem("isp_vista"); if (v === "tabla" || v === "texto" || v === "sinimagen") state.vista = v; } catch {}

// ---------- Utilidades ----------

function aviso(texto) {
  const el = $("#aviso");
  el.textContent = texto;
  el.hidden = false;
  clearTimeout(aviso._t);
  aviso._t = setTimeout(() => (el.hidden = true), 2600);
}

function fotoPrincipal(a) {
  return (a.fotos || []).find((f) => f.principal) || (a.fotos || [])[0] || null;
}

function muestraColor(color) {
  if (!color) return "";
  const bg = COLORES_LITURGICOS[color] || "#999";
  return `<span class="color"><i style="background:${bg}"></i>${esc(color)}</span>`;
}

function claseEstado(e) {
  return "estado estado--" + String(e || "").toLowerCase().replace(/\s+/g, "-").normalize("NFD").replace(/[̀-ͯ]/g, "");
}

function llenarSelect(sel, opciones, todos) {
  sel.innerHTML = (todos !== undefined ? `<option value="">${esc(todos)}</option>` : "") +
    opciones.map((o) => `<option value="${esc(o)}">${esc(o)}</option>`).join("");
}

// ---------- Filtros ----------

function prepararFiltros() {
  llenarSelect($("#f-area"), AREAS.map((a) => a.nombre), "Todas las áreas");
  llenarSelect($("#f-categoria"), Object.keys(CATEGORIAS), "Todas las categorías");
  llenarSelect($("#f-estado"), ESTADOS, "Todos los estados");
  llenarSelect($("#f-color"), Object.keys(COLORES_LITURGICOS), "Todos los colores");

  $("#buscar").addEventListener("input", (e) => { state.buscar = e.target.value; render(); });
  [["#f-area", "area"], ["#f-categoria", "categoria"], ["#f-estado", "estado"], ["#f-color", "color"]].forEach(([s, k]) =>
    $(s).addEventListener("change", (e) => { state[k] = e.target.value; render(); })
  );
  $("#v-tarjetas").addEventListener("click", () => cambiarVista("tarjetas"));
  $("#v-tabla").addEventListener("click", () => cambiarVista("tabla"));
  $("#v-texto").addEventListener("click", () => cambiarVista("texto"));
  $("#v-sinimagen").addEventListener("click", () => cambiarVista("sinimagen"));
}

function cambiarVista(v) {
  state.vista = v;
  try { localStorage.setItem("isp_vista", v); } catch {}
  render();
}

function filtrados() {
  const q = state.buscar.trim().toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
  return state.articulos.filter((a) => {
    if (state.vista === "sinimagen" && (a.fotos || []).length) return false;
    if (state.area && a.area !== state.area) return false;
    if (state.categoria && a.categoria !== state.categoria) return false;
    if (state.estado && a.estado !== state.estado) return false;
    if (state.color && a.colorLiturgico !== state.color) return false;
    if (!q) return true;
    const texto = [a.id, a.nombre, a.categoria, a.subcategoria, a.ubicacion, a.material, a.colorLiturgico, a.descripcion, a.observaciones, a.donante]
      .join(" ").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
    return texto.includes(q);
  });
}

// ---------- Listado ----------

function render() {
  const lista = filtrados();
  const total = state.articulos.reduce((s, a) => s + (Number(a.cantidad) || 0), 0);
  $("#conteo").textContent = `${lista.length} de ${state.articulos.length} registros · ${total} unidades en total`;
  $("#vacio").hidden = lista.length > 0;
  $("#v-tarjetas").classList.toggle("activo", state.vista === "tarjetas");
  $("#v-tabla").classList.toggle("activo", state.vista === "tabla");
  $("#v-sinimagen").classList.toggle("activo", state.vista === "sinimagen");
  const enTarjetas = state.vista === "tarjetas" || state.vista === "sinimagen";
  $("#tarjetas").hidden = !enTarjetas;
  $("#v-texto").classList.toggle("activo", state.vista === "texto");
  $("#tabla-cont").hidden = state.vista !== "tabla";
  $("#texto-cont").hidden = state.vista !== "texto";

  if (enTarjetas) {
    $("#tarjetas").innerHTML = lista.map((a) => {
      const f = fotoPrincipal(a);
      return `<button class="tarjeta" type="button" data-id="${esc(a.id)}">
        <div class="tarjeta__foto">${f ? `<img src="${esc(f.miniatura || f.archivo)}" alt="" loading="lazy">` : `<span class="sin-foto">Sin foto</span>`}
          ${a.cantidad > 1 ? `<span class="cantidad">×${a.cantidad}</span>` : ""}</div>
        <div class="tarjeta__cuerpo">
          <span class="codigo">${esc(a.id)}</span>
          <h3>${esc(a.nombre)}</h3>
          <p class="tarjeta__cat">${esc(a.categoria)}${a.subcategoria ? " · " + esc(a.subcategoria) : ""}</p>
          <div class="tarjeta__pie">${muestraColor(a.colorLiturgico)}<span class="${claseEstado(a.estado)}">${esc(a.estado)}</span></div>
        </div>
      </button>`;
    }).join("");
  } else if (state.vista === "texto") {
    $("#texto").innerHTML = lista.map((a) => `<tr data-id="${esc(a.id)}">${[
      a.id, a.nombre, a.area, a.categoria, a.subcategoria, a.cantidad, a.colorLiturgico, a.estado, a.conservacion,
      a.ubicacion, a.material, a.medidas, a.marcaOFabricante, a.procedencia, a.donante, a.fechaIngreso,
      a.descripcion, a.observaciones, a.actualizado
    ].map((v) => `<td>${esc(v)}</td>`).join("")}</tr>`).join("");
  } else {
    $("#tabla").innerHTML = lista.map((a) => {
      const f = fotoPrincipal(a);
      return `<tr data-id="${esc(a.id)}">
        <td>${f ? `<img src="${esc(f.miniatura || f.archivo)}" alt="" loading="lazy">` : ""}</td>
        <td class="codigo">${esc(a.id)}</td>
        <td><strong>${esc(a.nombre)}</strong></td>
        <td>${esc(a.categoria)}</td>
        <td>${esc(a.cantidad)}</td>
        <td>${muestraColor(a.colorLiturgico)}</td>
        <td>${esc(a.ubicacion)}</td>
        <td><span class="${claseEstado(a.estado)}">${esc(a.estado)}</span></td>
      </tr>`;
    }).join("");
  }
}

// ---------- Ficha de detalle ----------

function abrirDetalle(id) {
  const a = state.articulos.find((x) => x.id === id);
  if (!a) return;
  state.actual = a;
  $("#d-codigo").textContent = a.id;
  $("#d-nombre").textContent = a.nombre;

  const fotos = a.fotos || [];
  const f = fotoPrincipal(a);
  mostrarFotoDetalle(f);
  $("#d-miniaturas").innerHTML = fotos.length > 1
    ? fotos.map((x) => `<button type="button" class="mini${x === f ? " activo" : ""}" data-foto="${esc(x.id)}"><img src="${esc(x.miniatura || x.archivo)}" alt="${esc(x.nombre)}"></button>`).join("")
    : "";

  const filas = [
    ["Área", a.area], ["Categoría", a.categoria], ["Tipo", a.subcategoria], ["Cantidad", a.cantidad],
    ["Color litúrgico", a.colorLiturgico ? muestraColor(a.colorLiturgico) : "", true],
    ["Estado", a.estado ? `<span class="${claseEstado(a.estado)}">${esc(a.estado)}</span>` : "", true],
    ["Conservación", a.conservacion], ["Ubicación", a.ubicacion], ["Material", a.material], ["Medidas", a.medidas],
    ["Marca o fabricante", a.marcaOFabricante], ["Procedencia", a.procedencia], ["Donante", a.donante],
    ["Fecha de ingreso", a.fechaIngreso], ["Actualizado", a.actualizado]
  ];
  $("#d-datos").innerHTML = filas
    .filter(([, v]) => v !== undefined && v !== null && v !== "")
    .map(([k, v, html]) => `<dt>${k}</dt><dd>${html ? v : esc(v)}</dd>`).join("");

  let textos = "";
  if (a.descripcion) textos += `<h4>Descripción</h4><p class="texto">${esc(a.descripcion)}</p>`;
  if (a.observaciones) textos += `<h4>Observaciones</h4><p class="texto">${esc(a.observaciones)}</p>`;
  if ((a.historial || []).length) {
    textos += `<h4>Historial</h4><ul class="historial">${a.historial.map((h) => `<li><b>${esc(h.fecha)}</b> · ${esc(h.tipo)}: ${esc(h.detalle)}</li>`).join("")}</ul>`;
  }
  $("#d-textos").innerHTML = textos;
  $("#detalle").showModal();
}

function mostrarFotoDetalle(f) {
  $("#d-foto").innerHTML = f
    ? `<img src="${esc(f.archivo)}" alt="${esc(f.nombre)}" data-ampliar="${esc(f.archivo)}">${f.nombre ? `<span class="pie-foto">${esc(f.nombre)}</span>` : ""}`
    : `<span class="sin-foto sin-foto--grande">Sin foto</span>`;
}

// ---------- Formulario ----------

function siguienteCodigo(area) {
  const pref = (AREAS.find((a) => a.nombre === area) || AREAS[0]).prefijo;
  const max = state.articulos
    .filter((a) => a.id.startsWith(pref + "-"))
    .reduce((m, a) => Math.max(m, parseInt(a.id.slice(4), 10) || 0), 0);
  return `${pref}-${String(max + 1).padStart(4, "0")}`;
}

function prepararFormulario() {
  const f = $("#form");
  llenarSelect(f.area, AREAS.map((a) => a.nombre));
  llenarSelect(f.categoria, Object.keys(CATEGORIAS));
  llenarSelect(f.colorLiturgico, Object.keys(COLORES_LITURGICOS), "—");
  llenarSelect(f.estado, ESTADOS);
  llenarSelect(f.conservacion, CONSERVACION, "—");
  llenarSelect(f.procedencia, PROCEDENCIA, "—");
  const tipos = () => ($("#lista-tipos").innerHTML = (CATEGORIAS[f.categoria.value] || []).map((t) => `<option value="${esc(t)}">`).join(""));
  f.categoria.addEventListener("change", tipos);
  f.area.addEventListener("change", () => { if (!state.editando) f.id.value = siguienteCodigo(f.area.value); });
  tipos();

  $("#f-subir").addEventListener("change", (e) => {
    state.fotosNuevas.push(...Array.from(e.target.files));
    e.target.value = "";
    pintarFotosForm();
  });
  $("#f-fotos").addEventListener("click", (e) => {
    const b = e.target.closest("[data-principal]");
    if (!b) return;
    state.principal = b.dataset.principal;
    pintarFotosForm();
  });
  f.addEventListener("submit", guardar);
}

function abrirFormulario(a) {
  const f = $("#form");
  f.reset();
  state.editando = a || null;
  state.fotosNuevas = [];
  state.principal = a ? (fotoPrincipal(a) || {}).id || null : null;
  $("#f-titulo").textContent = a ? `Editar ${a.id}` : "Nuevo artículo";
  $("#f-msg").textContent = "";
  if (a) {
    ["id", "nombre", "area", "categoria", "subcategoria", "cantidad", "colorLiturgico", "estado", "conservacion", "ubicacion",
      "material", "medidas", "marcaOFabricante", "procedencia", "donante", "fechaIngreso", "descripcion", "observaciones"]
      .forEach((k) => { if (f[k]) f[k].value = a[k] ?? ""; });
  } else {
    f.area.value = state.area || AREAS[0].nombre;
    f.id.value = siguienteCodigo(f.area.value);
    f.estado.value = "En uso";
    f.cantidad.value = 1;
  }
  f.categoria.dispatchEvent(new Event("change"));
  pintarFotosForm();
  $("#formulario").showModal();
}

function pintarFotosForm() {
  const existentes = state.editando ? state.editando.fotos || [] : [];
  const html = existentes.map((x) =>
    `<button type="button" class="mini${x.id === state.principal ? " activo" : ""}" data-principal="${esc(x.id)}" title="Dejar como principal">
      <img src="${esc(x.miniatura || x.archivo)}" alt="">${x.id === state.principal ? "<span>Principal</span>" : ""}</button>`
  ).concat(state.fotosNuevas.map((file) =>
    `<div class="mini mini--nueva"><img src="${URL.createObjectURL(file)}" alt=""><span>Nueva</span></div>`
  )).join("");
  $("#f-fotos").innerHTML = html || `<p class="ayuda">Sin fotos.</p>`;
}

async function guardar(e) {
  e.preventDefault();
  const f = $("#form");
  const datos = Object.fromEntries(new FormData(f).entries());
  datos.id = f.id.value;
  const boton = f.querySelector("[type=submit]");
  boton.disabled = true;
  $("#f-msg").textContent = "Guardando…";
  try {
    let art;
    if (state.editando) {
      datos.fotos = (state.editando.fotos || []).map((x) => ({ id: x.id, principal: x.id === state.principal }));
      art = await Storage.actualizar(datos);
    } else {
      art = await Storage.crear(datos);
    }
    for (let i = 0; i < state.fotosNuevas.length; i++) {
      $("#f-msg").textContent = `Subiendo foto ${i + 1} de ${state.fotosNuevas.length}…`;
      const foto = await Storage.prepararFoto(state.fotosNuevas[i]);
      art = await Storage.agregarFoto(art.id, { ...foto, nombre: "" });
    }
    const i = state.articulos.findIndex((x) => x.id === art.id);
    if (i === -1) state.articulos.push(art); else state.articulos[i] = art;
    state.articulos.sort((a, b) => a.id.localeCompare(b.id));
    $("#formulario").close();
    render();
    aviso(`${art.id} guardado`);
    if (state.actual && state.actual.id === art.id && $("#detalle").open) abrirDetalle(art.id);
  } catch (err) {
    $("#f-msg").textContent = err.message;
  } finally {
    boton.disabled = false;
  }
}

// ---------- Eventos generales ----------

function eventos() {
  document.addEventListener("click", (e) => {
    const cerrar = e.target.closest("[data-cerrar]");
    if (cerrar) return cerrar.closest("dialog").close();
    const item = e.target.closest("[data-id]");
    if (item && (item.closest("#tarjetas") || item.closest("#tabla") || item.closest("#texto"))) return abrirDetalle(item.dataset.id);
    const mini = e.target.closest("#d-miniaturas [data-foto]");
    if (mini) {
      const f = state.actual.fotos.find((x) => x.id === mini.dataset.foto);
      mostrarFotoDetalle(f);
      document.querySelectorAll("#d-miniaturas .mini").forEach((m) => m.classList.toggle("activo", m === mini));
      return;
    }
    const amp = e.target.closest("[data-ampliar]");
    if (amp) {
      $("#visor-img").src = amp.dataset.ampliar;
      return $("#visor").showModal();
    }
  });
  // Cerrar al tocar fuera del contenido
  document.querySelectorAll("dialog").forEach((d) =>
    d.addEventListener("click", (e) => { if (e.target === d) d.close(); })
  );
  $("#btn-agregar").addEventListener("click", () => abrirFormulario(null));
  $("#d-editar").addEventListener("click", () => { $("#detalle").close(); abrirFormulario(state.actual); });
  $("#btn-respaldo").addEventListener("click", () => Storage.descargarRespaldo(state.articulos));
}

// ---------- Inicio ----------

(async function iniciar() {
  const editable = await Storage.detectarModo();
  document.body.classList.toggle("editable", editable);
  $("#modo").textContent = editable ? "Edición local" : "Solo lectura";
  $("#modo").classList.toggle("modo--edicion", editable);
  prepararFiltros();
  if (editable) prepararFormulario();
  eventos();
  try {
    state.articulos = await Storage.cargar();
  } catch (err) {
    $("#conteo").textContent = err.message;
  }
  render();
})();
