// Vercel Serverless Function: Stripe Checkout Session
//
// SICHERHEIT (neu): Der Betrag kommt NICHT mehr aus dem Browser.
// Der Server liest die Bestellung aus der Datenbank, rechnet den Preis mit
// der aktuellen Speisekarte selbst aus und lässt nur diesen Betrag bei
// Stripe bezahlen. Stimmt der gespeicherte Betrag nicht, wird abgebrochen.
//
// Zahlungsmethoden werden weiterhin im Stripe-Dashboard verwaltet
// (deshalb absichtlich KEIN 'payment_method_types').

import { setCors, readJsonBody, sendError, assertOrderId, isValidEmail, HttpError } from './_lib/http.js';
import { getDocument } from './_lib/firestore.js';
import { loadMenu, computeOrderTotal } from './_lib/pricing.js';
import { MIN_ONLINE_PAYMENT } from './_lib/config.js';

const ORDER_MAX_AGE_MS = 2 * 60 * 60 * 1000;
const ALLOWED_HOSTS = ['bellapizza-baldham.com', 'www.bellapizza-baldham.com'];

function checkReturnUrl(returnUrl, req) {
  let u;
  try { u = new URL(returnUrl); } catch { throw new HttpError(400, 'Ungültige Return-URL'); }
  const reqHost = String(req.headers['x-forwarded-host'] || req.headers.host || '').split(',')[0].trim().toLowerCase();
  const host = u.host.toLowerCase();
  const isLocal = u.protocol === 'http:' && /^localhost(:\d+)?$/.test(host);
  if (!isLocal && u.protocol !== 'https:') throw new HttpError(400, 'Ungültige Return-URL');
  if (!isLocal && host !== reqHost && !ALLOWED_HOSTS.includes(host)) throw new HttpError(400, 'Ungültige Return-URL');
  return u.origin + u.pathname; // ohne Query/Hash
}

export default async function handler(req, res) {
  setCors(res, 'POST');
  if (req.method === 'OPTIONS') return res.status(204).end();
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });

  try {
    const body = readJsonBody(req);
    const orderId = assertOrderId(body.orderId);
    const returnUrl = checkReturnUrl(body.returnUrl, req);

    const stripeSecret = process.env.STRIPE_SECRET_KEY;
    if (!stripeSecret) throw new HttpError(500, 'Stripe nicht konfiguriert (STRIPE_SECRET_KEY fehlt)');

    // 1) Bestellung aus der Datenbank holen
    const order = await getDocument('orders/' + orderId);
    if (!order) throw new HttpError(404, 'Bestellung nicht gefunden. Bitte erneut bestellen.');
    if (order.status !== 'awaiting_payment' || order.paymentStatus !== 'pending' || order.paymentMethod !== 'card') {
      throw new HttpError(409, 'Diese Bestellung kann nicht mehr bezahlt werden. Bitte neu bestellen.');
    }
    const created = order.createdAt instanceof Date ? order.createdAt.getTime() : 0;
    if (!created || Date.now() - created > ORDER_MAX_AGE_MS) {
      throw new HttpError(409, 'Diese Bestellung ist abgelaufen. Bitte neu bestellen.');
    }

    // 2) Preis selbst berechnen und mit der gespeicherten Bestellung vergleichen
    const menu = await loadMenu();
    const calc = computeOrderTotal(order, menu);
    if (typeof order.total !== 'number' || Math.abs(calc.total - order.total) > 0.01) {
      console.warn('[Stripe] Preis-Abweichung', orderId, 'gespeichert:', order.total, 'berechnet:', calc.total);
      throw new HttpError(409, 'Die Preise haben sich geändert. Bitte lade die Seite neu und bestelle erneut.', { code: 'price_mismatch' });
    }
    const totalCents = Math.round(calc.total * 100);
    if (totalCents < Math.round(MIN_ONLINE_PAYMENT * 100)) throw new HttpError(400, 'Mindestbetrag für Online-Zahlung: 0,50 €');

    // 3) Stripe-Session anlegen
    let description = calc.lines.slice(0, 5).map(l => l.qty + 'x ' + l.name + (l.extras.length ? ' [+ ' + l.extras.join(', ') + ']' : '')).join(', ');
    if (calc.lines.length > 5) description += ', …';
    if (calc.pfand > 0) description += ' (inkl. ' + calc.pfand.toFixed(2).replace('.', ',') + ' € Pfand)';
    if (description.length > 500) description = description.substring(0, 497) + '...';
    const orderNumber = String(order.orderNumber || orderId).slice(0, 40);

    const params = new URLSearchParams();
    params.append('mode', 'payment');
    params.append('line_items[0][price_data][currency]', 'eur');
    params.append('line_items[0][price_data][product_data][name]', 'Bella Pizza – Bestellung ' + orderNumber);
    params.append('line_items[0][price_data][product_data][description]', description || 'Bestellung');
    params.append('line_items[0][price_data][unit_amount]', String(totalCents));
    params.append('line_items[0][quantity]', '1');
    params.append('success_url', returnUrl + '?paid=' + encodeURIComponent(orderId) + '&session_id={CHECKOUT_SESSION_ID}');
    params.append('cancel_url', returnUrl + '?cancelled=' + encodeURIComponent(orderId));
    const email = order.customer && order.customer.email;
    if (isValidEmail(email)) params.append('customer_email', email);
    params.append('metadata[orderId]', orderId);
    params.append('metadata[orderNumber]', orderNumber);
    params.append('payment_intent_data[metadata][orderId]', orderId);
    params.append('payment_intent_data[metadata][orderNumber]', orderNumber);
    params.append('locale', 'de');
    // Session läuft nach 31 Minuten ab – das Dashboard storniert offene
    // Zahlungen erst nach 45 Minuten, damit nichts doppelt passiert.
    params.append('expires_at', String(Math.floor(Date.now() / 1000) + 31 * 60));

    const response = await fetch('https://api.stripe.com/v1/checkout/sessions', {
      method: 'POST',
      headers: { Authorization: 'Bearer ' + stripeSecret, 'Content-Type': 'application/x-www-form-urlencoded' },
      body: params.toString(),
    });
    const data = await response.json();
    if (!response.ok) {
      console.error('[Stripe] FEHLER:', JSON.stringify(data));
      const err = data.error || {};
      return res.status(502).json({ error: err.message || 'Stripe-Fehler', code: err.code, param: err.param });
    }
    return res.status(200).json({ url: data.url, sessionId: data.id });
  } catch (e) {
    return sendError(res, e, '[create-checkout]');
  }
}
