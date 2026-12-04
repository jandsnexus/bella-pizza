// Vercel Serverless Function: Sucht bei Stripe nach einer Zahlung zu einer
// Bestellung, die noch auf "Wartet auf Zahlung" steht.
//
// Warum: "Bezahlt" wurde bisher nur gesetzt, wenn der Kunde nach der Zahlung
// auf die Seite zurückkommt. Schließt er vorher den Tab, war die Bestellung
// für das Restaurant unsichtbar und wurde nach 45 Min storniert – obwohl
// bezahlt. Das Dashboard fragt deshalb jetzt hier nach, bevor es storniert.
//
// Nur für den eingeloggten Admin.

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
    if (order.paymentMethod !== 'card') return res.status(200).json({ paid: false, reason: 'not_card' });

    const created = order.createdAt instanceof Date ? Math.floor(order.createdAt.getTime() / 1000) : 0;
    if (!created) throw new HttpError(400, 'Bestellung ohne Datum');

    // Alle Checkout-Sessions im Zeitfenster der Bestellung durchsuchen
    // (Session wird direkt nach der Bestellung angelegt, Bezahlseite läuft 31 Min).
    const auth = { Authorization: 'Bearer ' + stripeSecret };
    const from = created - 10 * 60;
    const to = created + 2 * 60 * 60;
    let startingAfter = '';
    let found = null;
    let anyOpen = false;
    for (let page = 0; page < 5 && !found; page++) {
      const qs = new URLSearchParams({ limit: '100', 'created[gte]': String(from), 'created[lte]': String(to) });
      if (startingAfter) qs.set('starting_after', startingAfter);
      const r = await fetch('https://api.stripe.com/v1/checkout/sessions?' + qs.toString(), { headers: auth });
      const data = await r.json();
      if (!r.ok) throw new HttpError(502, 'Stripe: ' + (data.error?.message || 'Abfrage fehlgeschlagen'));
      for (const s of data.data || []) {
        if (s.metadata?.orderId !== orderId) continue;
        if (s.payment_status === 'paid') { found = s; break; }
        if (s.status === 'open') anyOpen = true;
      }
      if (!data.has_more || !data.data?.length) break;
      startingAfter = data.data[data.data.length - 1].id;
    }

    if (!found) return res.status(200).json({ paid: false, sessionOpen: anyOpen });
    return res.status(200).json({
      paid: true,
      sessionId: found.id,
      amountTotal: found.amount_total,
    });
  } catch (e) {
    return sendError(res, e, '[find-payment]');
  }
}
