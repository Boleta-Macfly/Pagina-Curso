/**
 * AF Academy · Registros de la página (Google Sheets)
 * ------------------------------------------------------------
 * - Formulario AF Academy Online  → pestaña «Registros»
 * - Pre-reserva de cupo           → pestaña «Pre-reservas»
 * Pega este código en el Google Sheets (Extensiones → Apps Script) e
 * impleméntalo como «Aplicación web» (Ejecutar como: Yo · Acceso: Cualquier usuario).
 * Al cambiar el código: Implementar → Gestionar implementaciones → ✏️ → Nueva versión.
 */
const HOJAS = {
  online: { nombre: "Registros", encabezados: ["Fecha", "Nombre y apellido", "Desde", "WhatsApp", "Acepta contacto"] },
  prereserva: { nombre: "Pre-reservas", encabezados: ["Fecha", "Nombre y apellido", "Desde", "WhatsApp", "Curso", "Acepta contacto"] },
};

function doPost(e) {
  const p = (e && e.parameter) || {};
  if (p["bot-field"]) return respuesta("ok");

  const tipo = p.tipo === "prereserva" ? "prereserva" : "online";
  const nombre = limpiar(p.nombre, 100);
  const desde = limpiar(p.ubicacion, 100);
  const whatsapp = limpiar(p.whatsapp, 20);
  const curso = limpiar(p.curso, 60);
  if (!nombre || !whatsapp) return respuesta("faltan datos");

  const fila = tipo === "prereserva"
    ? [new Date(), nombre, desde, whatsapp, curso, p.acepto ? "Sí" : "No"]
    : [new Date(), nombre, desde, whatsapp, p.acepto ? "Sí" : "No"];

  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const conf = HOJAS[tipo];
    const libro = SpreadsheetApp.getActiveSpreadsheet();
    let hoja = libro.getSheetByName(conf.nombre);
    if (!hoja) {
      hoja = libro.insertSheet(conf.nombre);
      hoja.appendRow(conf.encabezados);
      hoja.getRange(1, 1, 1, conf.encabezados.length).setFontWeight("bold");
      hoja.setFrozenRows(1);
    }
    hoja.appendRow(fila);
  } finally {
    lock.releaseLock();
  }
  return respuesta("ok");
}

function doGet() {
  return respuesta("AF Academy: registro activo (v2)");
}

function limpiar(valor, max) {
  const t = String(valor || "").trim().slice(0, max);
  return /^[=+\-@]/.test(t) ? "'" + t : t;
}

function respuesta(texto) {
  return ContentService.createTextOutput(texto);
}
