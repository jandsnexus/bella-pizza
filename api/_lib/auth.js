// Prüft, ob eine Anfrage wirklich vom eingeloggten Admin kommt.
// Das Admin-Dashboard schickt sein Firebase-Login-Token mit; wir prüfen die
// Signatur mit den öffentlichen Schlüsseln von Google (kein Geheimnis nötig).

import crypto from 'node:crypto';
import { FIREBASE_PROJECT_ID, getAdminEmails } from './config.js';
import { HttpError } from './http.js';

const CERT_URL = 'https://www.googleapis.com/robot/v1/metadata/x509/securetoken@system.gserviceaccount.com';
let certCache = { certs: null, expiresAt: 0 };

async function getCerts(force = false) {
  const now = Date.now();
  if (!force && certCache.certs && now < certCache.expiresAt) return certCache.certs;
  const res = await fetch(CERT_URL);
  if (!res.ok) throw new HttpError(502, 'Login-Prüfung gerade nicht möglich. Bitte erneut versuchen.');
  const certs = await res.json();
  const cc = res.headers.get('cache-control') || '';
  const m = cc.match(/max-age=(\d+)/);
  const maxAge = m ? Number(m[1]) * 1000 : 60 * 60 * 1000;
  certCache = { certs, expiresAt: now + Math.min(maxAge, 6 * 60 * 60 * 1000) };
  return certs;
}

function b64urlJson(part) {
  return JSON.parse(Buffer.from(part, 'base64url').toString('utf8'));
}

export async function verifyIdToken(token) {
  if (typeof token !== 'string' || token.length > 4096) throw new HttpError(401, 'Nicht angemeldet');
  const parts = token.split('.');
  if (parts.length !== 3) throw new HttpError(401, 'Ungültiges Login-Token');

  let header, payload;
  try { header = b64urlJson(parts[0]); payload = b64urlJson(parts[1]); }
  catch { throw new HttpError(401, 'Ungültiges Login-Token'); }
  if (header.alg !== 'RS256' || typeof header.kid !== 'string') throw new HttpError(401, 'Ungültiges Login-Token');

  let certs = await getCerts();
  if (!certs[header.kid]) certs = await getCerts(true);
  const cert = certs[header.kid];
  if (!cert) throw new HttpError(401, 'Login abgelaufen – bitte neu anmelden');

  const verifier = crypto.createVerify('RSA-SHA256');
  verifier.update(parts[0] + '.' + parts[1]);
  const ok = verifier.verify(cert, Buffer.from(parts[2], 'base64url'));
  if (!ok) throw new HttpError(401, 'Ungültiges Login-Token');

  const now = Math.floor(Date.now() / 1000);
  const SKEW = 300;
  if (payload.aud !== FIREBASE_PROJECT_ID) throw new HttpError(401, 'Ungültiges Login-Token');
  if (payload.iss !== 'https://securetoken.google.com/' + FIREBASE_PROJECT_ID) throw new HttpError(401, 'Ungültiges Login-Token');
  if (typeof payload.sub !== 'string' || !payload.sub) throw new HttpError(401, 'Ungültiges Login-Token');
  if (typeof payload.exp !== 'number' || payload.exp < now) throw new HttpError(401, 'Login abgelaufen – bitte Seite neu laden');
  if (typeof payload.iat !== 'number' || payload.iat > now + SKEW) throw new HttpError(401, 'Ungültiges Login-Token');
  return payload;
}

/** Gibt { email, token } zurück oder wirft 401/403 */
export async function requireAdmin(req) {
  const h = req.headers?.authorization || req.headers?.Authorization || '';
  const m = /^Bearer\s+(.+)$/i.exec(h);
  if (!m) throw new HttpError(401, 'Nicht angemeldet – bitte im Admin-Bereich neu einloggen');
  const token = m[1].trim();
  const payload = await verifyIdToken(token);
  const email = String(payload.email || '').toLowerCase();
  if (!email || !getAdminEmails().includes(email)) {
    throw new HttpError(403, `Das Konto ${email || '(ohne E-Mail)'} ist nicht als Admin eingetragen. In Vercel unter ADMIN_EMAILS ergänzen.`);
  }
  return { email, token };
}
