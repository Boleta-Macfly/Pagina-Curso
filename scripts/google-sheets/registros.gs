/**
 * AF Academy · Registros de interesados en AF Academy Online
 * ------------------------------------------------------------
 * Pega este código en el Google Sheets (Extensiones → Apps Script)
 * e impleméntalo como «Aplicación web»:
 *   - Ejecutar como: Yo
 *   - Quién tiene acceso: Cualquier usuario
 * La URL que termina en /exec va en src/config/site.ts → leadsSheetUrl.
 */
const HOJA = "Registros";
const ENCABEZADOS = ["Fecha", "Nombre y apellido", "Desde", "WhatsApp", "Acepta contacto"];

function doPost(e) {
  const p = (e && e.parameter) || {};
  // Campo trampa contra spam: las personas no lo ven ni lo llenan.
  if (p["bot-field"]) return respuesta("ok");

  const nombre = limpiar(p.nombre, 100);
  const desde = limpiar(p.ubicacion, 100);
  const whatsapp = limpiar(p.whatsapp, 20);
  if (!nombre || !whatsapp) return respuesta("faltan datos");

  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const libro = SpreadsheetApp.getActiveSpreadsheet();
    let hoja = libro.getSheetByName(HOJA);
    if (!hoja) {
      hoja = libro.insertSheet(HOJA);
      hoja.appendRow(ENCABEZADOS);
      hoja.getRange(1, 1, 1, ENCABEZADOS.length).setFontWeight("bold");
      hoja.setFrozenRows(1);
    }
    hoja.appendRow([new Date(), nombre, desde, whatsapp, p.acepto ? "Sí" : "No"]);
  } finally {
    lock.releaseLock();
  }
  return respuesta("ok");
}

/** Para probar que la aplicación web está activa (abrir la URL en el navegador). */
function doGet() {
  return respuesta("AF Academy: registro activo");
}

/** Recorta el texto y evita que Sheets lo interprete como fórmula (=, +, -, @). */
function limpiar(valor, max) {
  const t = String(valor || "").trim().slice(0, max);
  return /^[=+\-@]/.test(t) ? "'" + t : t;
}

function respuesta(texto) {
  return ContentService.createTextOutput(texto);
}
