// Vercel Serverless Function: prüft, ob eine Stripe-Session bezahlt wurde.
// Neu: Die Session muss zur Bestellung gehören (order_id), sonst gilt sie
// als nicht bezahlt. So kann niemand eine fremde/alte Zahlung "wiederverwenden".

import { setCors, sendError, assertOrderId, HttpError } from './_lib/http.js';

export default async function handler(req, res) {
  setCors(res, 'GET');
  if (req.method === 'OPTIONS') return res.status(204).end();
  if (req.method !== 'GET') return res.status(405).json({ error: 'Method not allowed' });

  try {
    const sessionId = String(req.query.session_id || '');
    if (!/^cs_[A-Za-z0-9_]{10,200}$/.test(sessionId)) throw new HttpError(400, 'Ungültige Session-ID');
    const orderId = assertOrderId(String(req.query.order_id || ''));

    const stripeSecret = process.env.STRIPE_SECRET_KEY;
    if (!stripeSecret) throw new HttpError(500, 'Stripe nicht konfiguriert');

    const response = await fetch(`https://api.stripe.com/v1/checkout/sessions/${encodeURIComponent(sessionId)}`, {
      headers: { Authorization: `Bearer ${stripeSecret}` },
    });
    const data = await response.json();
    // Session existiert bei Stripe nicht → eindeutig NICHT bezahlt
    if (response.status === 404) return res.status(200).json({ paid: false, error: 'Zahlung bei Stripe nicht gefunden' });
    if (!response.ok) return res.status(502).json({ error: data.error?.message || 'Stripe-Fehler' });

    const belongsToOrder = data.metadata?.orderId === orderId;
    const isPaid = belongsToOrder && data.payment_status === 'paid';

    return res.status(200).json({
      paid: isPaid,
      orderId: data.metadata?.orderId,
      paymentStatus: data.payment_status,   // paid | unpaid | no_payment_required
      sessionStatus: data.status,           // open | complete | expired
      amountTotal: data.amount_total,
      error: belongsToOrder ? undefined : 'Zahlung gehört nicht zu dieser Bestellung',
    });
  } catch (e) {
    return sendError(res, e, '[verify-payment]');
  }
}
