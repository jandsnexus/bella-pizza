// Vercel Serverless Function: Kunden-Mails über Resend
//
// SICHERHEIT (neu):
// - Der Browser schickt nur noch die Bestell-ID. Empfänger und Inhalt werden
//   auf dem Server aus der Datenbank gelesen. Fremde können darüber keine
//   Mails mehr an beliebige Adressen schicken.
// - Alle Mails außer der Eingangsbestätigung dürfen nur vom eingeloggten
//   Admin ausgelöst werden (Login-Token wird geprüft).
// - Alle Inhalte werden escaped, jede Mail hat einen Idempotenz-Schlüssel.
//
// Benötigt: RESEND_API_KEY (Vercel). Optional: ADMIN_EMAILS.

import { setCors, readJsonBody, sendError, assertOrderId, isValidEmail, HttpError } from './_lib/http.js';
import { getDocument } from './_lib/firestore.js';
import { requireAdmin } from './_lib/auth.js';
import { sendMail } from './_lib/resend.js';
import * as T from './_lib/email-templates.js';

const ADMIN_TYPES = ['order_confirmed', 'order_ready', 'order_delivering', 'order_cancelled', 'test'];
const RECEIVED_WINDOW_MS = 3 * 60 * 60 * 1000; // Eingangsbestätigung nur für frische Bestellungen

export default async function handler(req, res) {
  setCors(res, 'POST');
  if (req.method === 'OPTIONS') return res.status(204).end();
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });

  try {
    const body = readJsonBody(req);
    const type = body.type;

    // ── 1) Eingangsbestätigung: darf der Shop (Gast) auslösen ──
    if (type === 'order_received') {
      const orderId = assertOrderId(body.orderId);
      const order = await getDocument('orders/' + orderId);
      if (!order) throw new HttpError(404, 'Bestellung nicht gefunden');

      const created = order.createdAt instanceof Date ? order.createdAt.getTime() : 0;
      if (!created || Date.now() - created > RECEIVED_WINDOW_MS) {
        return res.status(200).json({ skipped: true, reason: 'too_old' });
      }
      const eligible = (order.paymentStatus === 'cash' && order.status !== 'cancelled') || order.paymentStatus === 'paid';
      if (!eligible) return res.status(200).json({ skipped: true, reason: 'not_eligible' });

      const to = order.customer && order.customer.email;
      if (!isValidEmail(to)) return res.status(200).json({ skipped: true, reason: 'no_email' });

      const mail = T.orderReceived(order);
      const r = await sendMail({ to, ...mail, idempotencyKey: `order_received/${orderId}` });
      return res.status(200).json(r.skipped ? { skipped: true, reason: 'no_api_key' } : { success: true, ...r });
    }

    // ── 2) Alles andere nur für den eingeloggten Admin ──
    if (!ADMIN_TYPES.includes(type)) throw new HttpError(400, 'Unbekannter E-Mail-Typ');
    const admin = await requireAdmin(req);

    if (type === 'test') {
      const to = String(body.to || '').trim();
      if (!isValidEmail(to)) throw new HttpError(400, 'Ungültige E-Mail-Adresse');
      const r = await sendMail({ to, ...T.testMail() });
      return res.status(200).json(r.skipped ? { skipped: true, reason: 'no_api_key' } : { success: true, ...r });
    }

    const orderId = assertOrderId(body.orderId);
    const order = await getDocument('orders/' + orderId, admin.token);
    if (!order) throw new HttpError(404, 'Bestellung nicht gefunden');
    const to = order.customer && order.customer.email;
    if (!isValidEmail(to)) return res.status(200).json({ skipped: true, reason: 'no_email' });

    let mail;
    if (type === 'order_confirmed') {
      const m = Number(body.estimatedMinutes ?? order.estimatedMinutes);
      const minutes = Number.isInteger(m) && m >= 1 && m <= 300 ? m : null;
      mail = T.orderConfirmed(order, minutes);
    } else if (type === 'order_ready') {
      mail = T.orderReady(order);
    } else if (type === 'order_delivering') {
      mail = T.orderDelivering(order);
    } else if (type === 'order_cancelled') {
      const reason = String(body.cancelReason ?? order.cancelReason ?? '').slice(0, 300);
      let refundState = 'none';
      if (order.paymentStatus === 'paid' || order.paymentStatus === 'refunded') {
        if (order.refundStatus === 'succeeded') refundState = 'refunded';
        else if (order.refundStatus === 'pending') refundState = 'refund_pending';
        else refundState = 'manual';
      }
      mail = T.orderCancelled(order, reason, refundState);
    }

    const r = await sendMail({ to, ...mail, idempotencyKey: `${type}/${orderId}` });
    return res.status(200).json(r.skipped ? { skipped: true, reason: 'no_api_key' } : { success: true, ...r });
  } catch (e) {
    return sendError(res, e, '[send-email]');
  }
}
