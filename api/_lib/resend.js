// Versand über Resend – mit Idempotenz-Schlüssel (keine doppelten Mails)
// und einem automatischen zweiten Versuch bei kurzen Störungen.

import { MAIL_FROM, MAIL_REPLY_TO } from './config.js';
import { HttpError } from './http.js';

const sleep = ms => new Promise(r => setTimeout(r, ms));

/**
 * @returns {Promise<{id?:string, duplicate?:boolean, skipped?:boolean}>}
 */
export async function sendMail({ to, subject, html, idempotencyKey }) {
  const key = process.env.RESEND_API_KEY;
  if (!key) {
    console.warn('[Resend] RESEND_API_KEY fehlt – Mail übersprungen');
    return { skipped: true };
  }
  const headers = { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' };
  if (idempotencyKey) headers['Idempotency-Key'] = String(idempotencyKey).slice(0, 256);
  const body = JSON.stringify({ from: MAIL_FROM, to: [to], reply_to: MAIL_REPLY_TO, subject, html });

  for (let attempt = 1; attempt <= 2; attempt++) {
    let res;
    try {
      res = await fetch('https://api.resend.com/emails', { method: 'POST', headers, body });
    } catch (e) {
      console.error('[Resend] Netzwerkfehler (Versuch ' + attempt + '):', e && e.message);
      if (attempt === 2) throw new HttpError(502, 'Mail-Dienst nicht erreichbar.');
      await sleep(800);
      continue;
    }
    let json = {};
    try { json = await res.json(); } catch {}

    if (res.ok) return { id: json.id };
    // Gleiche Mail wurde in den letzten 24 h schon verschickt
    if (res.status === 409) return { duplicate: true };
    if ((res.status === 429 || res.status >= 500) && attempt === 1) { await sleep(1000); continue; }

    console.error('[Resend] Fehler', res.status, json);
    if (res.status === 429) throw new HttpError(429, 'Mail-Limit erreicht (Resend). Später erneut versuchen.');
    throw new HttpError(502, 'Mail konnte nicht gesendet werden: ' + (json.message || ('HTTP ' + res.status)));
  }
  throw new HttpError(502, 'Mail konnte nicht gesendet werden.');
}
