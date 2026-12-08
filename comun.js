// Funciones compartidas por todas las páginas. No hace falta tocar este archivo.
const ICONO_WA = '<svg viewBox="0 0 32 32" aria-hidden="true" fill="currentColor"><path d="M16 3a13 13 0 0 0-11.2 19.6L3 29l6.6-1.7A13 13 0 1 0 16 3zm0 23.6c-2 0-3.9-.5-5.6-1.5l-.4-.2-3.9 1 1-3.8-.3-.4A10.6 10.6 0 1 1 16 26.6zm5.8-7.9c-.3-.2-1.9-.9-2.2-1s-.5-.2-.7.2-.8 1-1 1.2-.4.2-.7 0a8.7 8.7 0 0 1-4.3-3.7c-.3-.6.3-.5.9-1.7.1-.2 0-.4 0-.5l-1-2.4c-.3-.6-.5-.5-.7-.5h-.6a1.2 1.2 0 0 0-.9.4 3.6 3.6 0 0 0-1.1 2.7 6.3 6.3 0 0 0 1.3 3.3 14.4 14.4 0 0 0 5.5 4.9c2 .9 2.8.9 3.9.8a3.2 3.2 0 0 0 2.1-1.5 2.6 2.6 0 0 0 .2-1.5c-.1-.1-.3-.2-.7-.4z"/></svg>';

function linkWhatsApp(mensaje) {
  return "https://wa.me/" + NEGOCIO.whatsapp + "?text=" + encodeURIComponent(mensaje || "¡Hola Doña Cesa! Quería consultar por las tartas.");
}

function formatoPrecio(n) {
  return "$" + Number(n).toLocaleString("es-AR");
}

document.addEventListener("DOMContentLoaded", () => {
  // Todos los botones con data-wa abren WhatsApp con su mensaje
  document.querySelectorAll("[data-wa]").forEach((el) => {
    el.href = linkWhatsApp(el.dataset.wa);
    el.target = "_blank";
    el.rel = "noopener";
    if (el.classList.contains("btn-wa")) el.insertAdjacentHTML("afterbegin", ICONO_WA);
  });

  // Textos que vienen de datos.js (zona, horario, etc.)
  document.querySelectorAll("[data-dato]").forEach((el) => {
    el.textContent = NEGOCIO[el.dataset.dato] || "";
  });

  // Botón flotante de WhatsApp
  const flotante = document.createElement("a");
  flotante.className = "wa-flotante";
  flotante.href = linkWhatsApp();
  flotante.target = "_blank";
  flotante.rel = "noopener";
  flotante.setAttribute("aria-label", "Escribinos por WhatsApp");
  flotante.innerHTML = ICONO_WA;
  document.body.appendChild(flotante);

  // Año en el pie
  const anio = document.getElementById("anio");
  if (anio) anio.textContent = new Date().getFullYear();
});
