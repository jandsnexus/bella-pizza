// Kleine Helfer für alle API-Endpunkte

export class HttpError extends Error {
  constructor(status, message, extra = {}) {
    super(message);
    this.status = status;
    this.extra = extra;
  }
}

export function setCors(res, methods) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', methods + ', OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');
  res.setHeader('Cache-Control', 'no-store');
}

// Body robust lesen (Vercel parst JSON normalerweise selbst)
export function readJsonBody(req) {
  const b = req.body;
  if (b === undefined || b === null || b === '') return {};
  if (typeof b === 'object') return b;
  try { return JSON.parse(b); } catch { throw new HttpError(400, 'Ungültige Anfrage (kein JSON)'); }
}

export function sendError(res, e, logPrefix) {
  if (e instanceof HttpError) {
    return res.status(e.status).json({ error: e.message, ...e.extra });
  }
  console.error(logPrefix || '[API]', e);
  return res.status(500).json({ error: 'Interner Server-Fehler. Bitte später erneut versuchen.' });
}

// Firestore-Dokument-IDs (automatisch erzeugt) bestehen aus 20 Zeichen A-Z, a-z, 0-9
export function assertOrderId(id) {
  if (typeof id !== 'string' || !/^[A-Za-z0-9]{10,40}$/.test(id)) {
    throw new HttpError(400, 'Ungültige Bestell-ID');
  }
  return id;
}

export function isValidEmail(s) {
  return typeof s === 'string' && s.length <= 254 && /^[^\s@<>"']+@[^\s@<>"']+\.[^\s@<>"']+$/.test(s);
}
