// ==========================================================================
// CATÁLOGOS: áreas, categorías, estados y colores litúrgicos.
// Para agregar un área nueva, súmala a AREAS con su prefijo de código.
// ==========================================================================

const AREAS = [
  { nombre: "Sacristía", prefijo: "SAC" },
  { nombre: "Por revisar", prefijo: "REV" }
];

const CATEGORIAS = {
  "Vasos sagrados": ["Cáliz", "Patena", "Copón", "Custodia", "Teca", "Píxide", "Crismera"],
  "Ornamentos": ["Casulla", "Estola", "Capa pluvial", "Alba", "Dalmática", "Cíngulo", "Humeral"],
  "Lienzos": ["Corporal", "Purificador", "Palia", "Manutergio", "Mantel de altar", "Cubre ambón"],
  "Libros litúrgicos": ["Misal", "Leccionario", "Evangeliario", "Ritual", "Bendicional", "Pontifical", "Liturgia de las Horas", "Subsidio", "Biblia", "Otro libro"],
  "Objetos de culto": ["Vinajeras", "Lavabo", "Acetre e hisopo", "Incensario", "Campanilla", "Candelero", "Portacirio", "Cruz procesional", "Concha bautismal", "Bandeja", "Recipiente"],
  "Mobiliario": ["Armario", "Cómoda", "Escritorio", "Atril", "Mueble"],
  "Equipos": ["Audio"],
  "Otros": []
};

const ESTADOS = ["En uso", "Guardado", "En reparación", "Prestado", "Dado de baja"];
const CONSERVACION = ["Nuevo", "Bueno", "Regular", "Malo"];
const PROCEDENCIA = ["Compra", "Donación", "Heredado", "Desconocido"];

// Color de muestra para cada color litúrgico
const COLORES_LITURGICOS = {
  "Blanco": "#f4f1e8",
  "Rojo": "#b3261e",
  "Verde": "#2e7d32",
  "Morado": "#5b2a86",
  "Rosado": "#e58fb0",
  "Celeste": "#7fb3e0",
  "Dorado": "#c9a227",
  "Crema": "#eadfc4",
  "Negro": "#222222",
  "Rojo y morado": "linear-gradient(90deg,#b3261e 50%,#5b2a86 50%)"
};
