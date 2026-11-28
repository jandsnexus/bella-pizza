// Vercel Serverless Function: Rückerstattung einer online bezahlten Bestellung
// Nur für den eingeloggten Admin. Erstattet immer den vollen Betrag.
// Doppelte Klicks sind ungefährlich (Stripe-Idempotenz-Schlüssel).

import { setCors, readJsonBody, sendError, assertOrderId, HttpError } from './_lib/http.js';
import { getDocument } from './_lib/firestore.js';
import { requireAdmin } from './_lib/auth.js';

export default async function handler(req, res) {
  setCors(res, 'POST');
  if (req.method === 'OPTIONS') return res.status(204).end();
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });

  try {
    const admin = await requireAdmin(req);
    const body = readJsonBody(req);
    const orderId = assertOrderId(body.orderId);

    const stripeSecret = process.env.STRIPE_SECRET_KEY;
    if (!stripeSecret) throw new HttpError(500, 'Stripe nicht konfiguriert');

    const order = await getDocument('orders/' + orderId, admin.token);
    if (!order) throw new HttpError(404, 'Bestellung nicht gefunden');
    if (order.paymentStatus !== 'paid') throw new HttpError(400, 'Diese Bestellung wurde nicht online bezahlt.');
    const sessionId = String(order.stripeSessionId || '');
    if (!sessionId.startsWith('cs_')) throw new HttpError(400, 'Keine Stripe-Zahlung zu dieser Bestellung gespeichert.');

    const auth = { Authorization: 'Bearer ' + stripeSecret };
    const sRes = await fetch('https://api.stripe.com/v1/checkout/sessions/' + encodeURIComponent(sessionId), { headers: auth });
    const session = await sRes.json();
    if (!sRes.ok) throw new HttpError(502, 'Stripe: ' + (session.error?.message || 'Session nicht gefunden'));
    if (session.metadata?.orderId !== orderId) throw new HttpError(400, 'Stripe-Zahlung gehört nicht zu dieser Bestellung.');
    const paymentIntent = typeof session.payment_intent === 'string' ? session.payment_intent : session.payment_intent?.id;
    if (!paymentIntent) throw new HttpError(400, 'Keine Zahlung bei Stripe gefunden.');

    const params = new URLSearchParams();
    params.append('payment_intent', paymentIntent);
    params.append('reason', 'requested_by_customer');
    params.append('metadata[orderId]', orderId);
    params.append('metadata[orderNumber]', String(order.orderNumber || ''));

    const rRes = await fetch('https://api.stripe.com/v1/refunds', {
      method: 'POST',
      headers: { ...auth, 'Content-Type': 'application/x-www-form-urlencoded', 'Idempotency-Key': 'refund-' + orderId },
      body: params.toString(),
    });
    const refund = await rRes.json();
    if (!rRes.ok) {
      const msg = refund.error?.message || 'Rückerstattung fehlgeschlagen';
      // Bereits erstattet → als Erfolg behandeln
      if (refund.error?.code === 'charge_already_refunded') {
        return res.status(200).json({ success: true, status: 'succeeded', already: true });
      }
      throw new HttpError(502, 'Stripe: ' + msg);
    }
    return res.status(200).json({
      success: true,
      refundId: refund.id,
      status: refund.status, // succeeded | pending | requires_action | failed
      amount: refund.amount,
    });
  } catch (e) {
    return sendError(res, e, '[refund]');
  }
}
