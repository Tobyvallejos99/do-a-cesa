/* =========================================================
   DATOS DE LA WEB DE DOÑA CESA
   Este es el ÚNICO archivo que hay que tocar para cambiar
   precios, tartas, fotos o el número de WhatsApp.
   Los valores marcados con  ⚠️ PENDIENTE  son de ejemplo.
   ========================================================= */

const NEGOCIO = {
  nombre: "Doña Cesa",
  // WhatsApp con código de país, sin + ni espacios (11 6926-5480)
  whatsapp: "5491169265480",
  instagram: "dona.cesa",
  email: "cesacongelados@gmail.com",
  telefono: "11 6926-5480",
  zona: "Zona a confirmar (ej.: CABA y GBA Oeste)", // ⚠️ PENDIENTE
  horario: "Lunes a sábado de 9 a 19 h", // ⚠️ PENDIENTE
  minimoMayorista: "Desde 10 tartas", // ⚠️ PENDIENTE
};

/* Cada producto: nombre, descripción, foto (archivo dentro de /img),
   precio minorista y mayorista. "unidad" es opcional (por defecto "c/u").
   ⚠️ PENDIENTE: los PRECIOS son de ejemplo. */
const TARTAS = [
  { nombre: "Tarta de jamón y queso",    descripcion: "Clásica, con jamón cocido y queso.",          foto: "img/p-jamon-queso.jpg",            minorista: 9500,  mayorista: 7800 },
  { nombre: "Tarta de pollo",            descripcion: "Pollo desmenuzado, casera y bien rellena.",   foto: "img/p-pollo.jpg",        minorista: 10500, mayorista: 8600 },
  { nombre: "Tarta de verduras",         descripcion: "Verdura fresca, huevo y queso.",              foto: "img/p-verduras.jpg",            minorista: 8800,  mayorista: 7200 },
  { nombre: "Tarta de cebolla y queso",  descripcion: "Cebolla dorada y queso.",                     foto: "img/p-cebolla-queso.jpg",            minorista: 8800,  mayorista: 7200 },
  { nombre: "Tarta de zapallitos",       descripcion: "Zapallitos en láminas, huevo y queso.",       foto: "img/p-zapallitos.jpg",   minorista: 9000,  mayorista: 7400 },
  { nombre: "Tortilla de papa rellena",  descripcion: "Tortilla de papa casera, rellena.",           foto: "img/p-tortilla.jpg",            minorista: 9500,  mayorista: 7800 },
  { nombre: "Chipá",                     descripcion: "Chipá congelado, listo para hornear.",         foto: "img/p-chipa.jpg",              minorista: 6000,  mayorista: 4800, unidad: "bolsa x 12" },
];

/* Fotos de la galería de la página de inicio.
   Para sumar fotos: subilas a /img y agregá una línea acá. */
const GALERIA = [
  { foto: "img/g-horno.jpg",      texto: "Recién salidas del horno" },
  { foto: "img/g-bandeja.jpg",    texto: "Hechas en casa" },
  { foto: "img/g-envasada.jpg",   texto: "Envasadas al vacío" },
  { foto: "img/p-chipa.jpg",      texto: "Chipá para hornear" },
  { foto: "img/g-porcion.jpg",    texto: "Jamón y queso" },
  { foto: "img/g-zapallitos.jpg", texto: "Tartas de zapallitos" },
  { foto: "img/g-vacio.jpg",      texto: "Lista para el freezer" },
  { foto: "img/g-chipa2.jpg",     texto: "Chipá casero" },
];
