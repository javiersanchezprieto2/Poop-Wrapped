/**
 * El Trono: puente entre la web y tu Google Sheets.
 * 1. En tu hoja: Extensiones → Apps Script. Borra lo que haya y pega todo esto.
 * 2. Cambia CLAVE por una palabra secreta tuya (la misma que pondrás en la web).
 * 3. Implementar → Nueva implementación → Tipo: Aplicación web.
 *    Ejecutar como: Yo. Quién tiene acceso: Cualquier usuario.
 * 4. Copia la URL que acaba en /exec y pégala en la web (⚙️).
 */
const CLAVE = 'cambia-esta-clave';
const PESTANA = 'LOG_LOG';

function doPost(e) {
  let p = {};
  try { p = JSON.parse(e.postData.contents); } catch (err) {}
  return responder(p);
}
function doGet(e) { return responder(e.parameter || {}); }

function responder(p) {
  if (!p.key || p.key !== CLAVE) return json({ ok: false, error: 'clave' });
  const hoja = SpreadsheetApp.getActive().getSheetByName(PESTANA);
  if (!hoja) return json({ ok: false, error: 'No encuentro la pestaña ' + PESTANA });
  const lock = LockService.getScriptLock();
  lock.waitLock(15000);
  try {
    if (p.action === 'read') {
      return json({ ok: true, values: hoja.getDataRange().getDisplayValues() });
    }
    if (p.action === 'append') {
      const fila = (p.row || []).slice(0, 6).map(x => String(x == null ? '' : x).slice(0, 120));
      if (fila.length !== 6 || !/^\d{1,2}\/\d{2}\/\d{4}$/.test(fila[0])) return json({ ok: false, error: 'fila' });
      const valores = hoja.getDataRange().getDisplayValues();
      let max = 0, ultima = 0;
      valores.forEach((r, i) => {
        const n = parseInt(r[0], 10);
        if (n > max) max = n;
        if (r.some(c => c !== '')) ultima = i + 1;
      });
      const id = String(max + 1).padStart(3, '0');
      const nueva = ultima + 1;
      if (ultima >= 3) hoja.getRange(ultima, 1, 1, 7).copyTo(hoja.getRange(nueva, 1, 1, 7), { formatOnly: true });
      hoja.getRange(nueva, 1, 1, 7).setValues([[id].concat(fila)]);
      return json({ ok: true, id: id, row: nueva });
    }
    if (p.action === 'delete') {
      const fila = parseInt(p.row, 10);
      if (fila >= 3 && fila <= hoja.getLastRow() && hoja.getRange(fila, 1).getDisplayValue() === String(p.id)) {
        hoja.deleteRow(fila);
        return json({ ok: true });
      }
      return json({ ok: false, error: 'no encontrada' });
    }
    return json({ ok: false, error: 'acción' });
  } finally {
    lock.releaseLock();
  }
}
function json(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}
