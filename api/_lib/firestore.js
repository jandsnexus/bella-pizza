// Liest Dokumente direkt über die Firestore-REST-Schnittstelle.
// Ohne Token gelten dieselben Regeln wie für einen Gast im Browser,
// mit dem Admin-Token dieselben Regeln wie im Admin-Dashboard.

import { FIREBASE_PROJECT_ID, FIREBASE_API_KEY, SITE_URL } from './config.js';
import { HttpError } from './http.js';

const BASE = `https://firestore.googleapis.com/v1/projects/${FIREBASE_PROJECT_ID}/databases/(default)/documents/`;

export function decodeValue(v) {
  if (!v || typeof v !== 'object') return null;
  if ('stringValue' in v) return v.stringValue;
  if ('integerValue' in v) return Number(v.integerValue);
  if ('doubleValue' in v) return Number(v.doubleValue);
  if ('booleanValue' in v) return v.booleanValue;
  if ('nullValue' in v) return null;
  if ('timestampValue' in v) return new Date(v.timestampValue);
  if ('mapValue' in v) return decodeFields(v.mapValue.fields || {});
  if ('arrayValue' in v) return (v.arrayValue.values || []).map(decodeValue);
  if ('referenceValue' in v) return v.referenceValue;
  return null;
}

export function decodeFields(fields) {
  const out = {};
  for (const [k, v] of Object.entries(fields || {})) out[k] = decodeValue(v);
  return out;
}

/**
 * Liest ein Dokument. Gibt null zurück, wenn es nicht existiert.
 * @param {string} path z.B. "orders/abc123" oder "menu/main"
 * @param {string} [idToken] Firebase-ID-Token (Admin)
 */
export async function getDocument(path, idToken) {
  const url = BASE + path.split('/').map(encodeURIComponent).join('/') + '?key=' + encodeURIComponent(FIREBASE_API_KEY);
  const headers = { Referer: SITE_URL + '/' };
  if (idToken) headers.Authorization = 'Bearer ' + idToken;

  let res;
  try {
    res = await fetch(url, { headers });
  } catch (e) {
    console.error('[Firestore] Netzwerkfehler:', e && e.message);
    throw new HttpError(502, 'Datenbank gerade nicht erreichbar. Bitte erneut versuchen.');
  }
  if (res.status === 404) return null;
  if (!res.ok) {
    let detail = '';
    try { detail = (await res.json())?.error?.message || ''; } catch {}
    console.error('[Firestore] Fehler', res.status, path, detail);
    if (res.status === 403) throw new HttpError(403, 'Kein Zugriff auf die Bestellung.');
    throw new HttpError(502, 'Datenbank-Fehler. Bitte erneut versuchen.');
  }
  const json = await res.json();
  return { id: path.split('/').pop(), ...decodeFields(json.fields || {}) };
}
