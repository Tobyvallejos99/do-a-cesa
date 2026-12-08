/* =========================================================
   DATOS DE LA WEB DE DOÑA CESA
   Este es el ÚNICO archivo que hay que tocar para cambiar
   precios, tartas, fotos o el número de WhatsApp.
   Los valores marcados con  ⚠️ PENDIENTE  son de ejemplo.
   ========================================================= */

const NEGOCIO = {
  nombre: "Doña Cesa",
  // ⚠️ PENDIENTE: número de WhatsApp con código de país, sin + ni espacios.
  // Ej.: 54 9 11 1234-5678  ->  "5491112345678"
  whatsapp: "5491100000000",
  // ⚠️ PENDIENTE
  instagram: "", // ej. "donacesa.tartas" (dejar vacío si no hay)
  zona: "Zona a confirmar (ej.: CABA y GBA Oeste)", // ⚠️ PENDIENTE
  horario: "Lunes a sábado de 9 a 19 h", // ⚠️ PENDIENTE
  minimoMayorista: "Desde 10 tartas", // ⚠️ PENDIENTE
};

/* Cada tarta: nombre, descripción, foto (archivo dentro de /img),
   precio minorista (por unidad) y precio mayorista (por unidad).
   ⚠️ PENDIENTE: todos los nombres y precios son de ejemplo. */
const TARTAS = [
  { nombre: "Jamón y queso",       descripcion: "Clásica, con jamón cocido y mozzarella.",        foto: "img/tarta-1.svg", minorista: 9500,  mayorista: 7800 },
  { nombre: "Calabaza y queso",    descripcion: "Calabaza asada, cebolla y queso cremoso.",       foto: "img/tarta-2.svg", minorista: 9000,  mayorista: 7400 },
  { nombre: "Verdura",             descripcion: "Acelga, espinaca, huevo y queso.",               foto: "img/tarta-3.svg", minorista: 8800,  mayorista: 7200 },
  { nombre: "Choclo",              descripcion: "Choclo cremoso con salsa blanca.",               foto: "img/tarta-4.svg", minorista: 9000,  mayorista: 7400 },
  { nombre: "Cebolla y queso",     descripcion: "Cebolla caramelizada y queso.",                  foto: "img/tarta-5.svg", minorista: 8800,  mayorista: 7200 },
  { nombre: "Pollo",               descripcion: "Pollo, morrón y cebolla de verdeo.",             foto: "img/tarta-6.svg", minorista: 10500, mayorista: 8600 },
];

/* Fotos de la galería de la página de inicio.
   ⚠️ PENDIENTE: reemplazar por fotos reales (JPG) dentro de /img */
const GALERIA = [
  { foto: "img/tarta-1.svg", texto: "Recién horneada" },
  { foto: "img/tarta-2.svg", texto: "Envasada al vacío" },
  { foto: "img/tarta-3.svg", texto: "Lista para el freezer" },
  { foto: "img/tarta-4.svg", texto: "Porción" },
  { foto: "img/tarta-5.svg", texto: "Pedido mayorista" },
  { foto: "img/tarta-6.svg", texto: "En la mesa" },
];
