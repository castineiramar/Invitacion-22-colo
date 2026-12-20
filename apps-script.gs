/**
 * Confirmaciones de asistencia – 22 Colo
 * Pegá este código en la Google Sheet: Extensiones → Apps Script.
 * Después: Implementar → Nueva implementación → Aplicación web
 *   - Ejecutar como: Yo
 *   - Quién tiene acceso: Cualquier persona
 * Copiá la URL que termina en /exec y pegala en index.html (SHEET_URL).
 */
const HOJA = 'Confirmaciones';

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    const sh = ss.getSheetByName(HOJA) || ss.insertSheet(HOJA);
    if (sh.getLastRow() === 0) {
      sh.appendRow(['Fecha', 'Nombre', '¿Viene?', 'Mensaje']);
      sh.getRange(1, 1, 1, 4).setFontWeight('bold');
      sh.setFrozenRows(1);
    }
    const p = (e && e.parameter) || {};
    sh.appendRow([
      new Date(),
      limpiar(p.nombre, 120),
      p.asiste === 'si' ? 'Sí' : 'No',
      limpiar(p.mensaje, 500)
    ]);
    return ContentService.createTextOutput(JSON.stringify({ ok: true }))
      .setMimeType(ContentService.MimeType.JSON);
  } finally {
    lock.releaseLock();
  }
}

function doGet() {
  return ContentService.createTextOutput('Funciona ✔');
}

// Evita que alguien escriba una fórmula en la planilla (=, +, -, @)
function limpiar(v, max) {
  let s = String(v || '').trim().slice(0, max);
  if (/^[=+\-@]/.test(s)) s = "'" + s;
  return s;
}
