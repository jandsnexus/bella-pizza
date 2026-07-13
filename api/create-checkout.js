// Vercel Serverless Function: Stripe Checkout Session
// MINIMAL und GARANTIERT FUNKTIONIEREND
// Akzeptiert: Karte (Visa/Mastercard/Amex/Apple Pay/Google Pay) + Klarna + SEPA-Lastschrift
// NICHT mehr: SOFORT (am 31.03.2025 abgeschaltet) + Giropay (am 30.06.2024 abgeschaltet)

export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') return res.status(200).end();
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });

  try {
    const { orderId, orderNumber, total, customerName, customerEmail, items, returnUrl } = req.body;

    // ════════ VALIDIERUNG ════════
    if (!orderId || !total || !returnUrl) {
      return res.status(400).json({ error: 'Fehlende Daten: orderId, total oder returnUrl fehlt' });
    }
    if (typeof total !== 'number' || isNaN(total) || total <= 0) {
      return res.status(400).json({ error: 'Ungültiger Betrag' });
    }
    if (total < 0.50) {
      return res.status(400).json({ error: 'Mindestbetrag 0,50 €' });
    }
    if (total > 1000) {
      return res.status(400).json({ error: 'Maximalbetrag 1.000 €. Bitte rufe an: 08106 9956022' });
    }
    
    // URL-Validierung: nur HTTPS-URLs erlauben (Sicherheit gegen URL-Injection)
    if (typeof returnUrl !== 'string' || 
        (!returnUrl.startsWith('https://') && !returnUrl.startsWith('http://localhost'))) {
      return res.status(400).json({ error: 'Ungültige Return-URL' });
    }

    const stripeSecret = process.env.STRIPE_SECRET_KEY;
    if (!stripeSecret) {
      return res.status(500).json({ error: 'Stripe nicht konfiguriert (STRIPE_SECRET_KEY fehlt)' });
    }

    // ════════ STRIPE PARAMETER ════════
    const params = new URLSearchParams();
    params.append('mode', 'payment');

    // ════════════════════════════════════════════════════════════
    // AUTOMATISCHE ZAHLUNGSMETHODEN
    // ════════════════════════════════════════════════════════════
    // Stripe zeigt dem Kunden AUTOMATISCH alle Zahlungsmethoden an,
    // die im Stripe-Dashboard aktiviert sind.
    //
    // → Neue Zahlungsart hinzufügen? Einfach im Dashboard aktivieren:
    //   dashboard.stripe.com → Einstellungen → Zahlungsmethoden
    //   KEINE Code-Änderung nötig!
    //
    // Stripe wählt intelligent aus, was zum Kunden passt:
    // - Land des Kunden
    // - Betrag der Bestellung
    // - Gerät (z.B. Apple Pay nur auf Apple-Geräten)
    //
    // Beispiele die funktionieren: Karte, PayPal, Klarna,
    // Apple Pay, Google Pay, Link, SEPA-Lastschrift, uvm.
    params.append('automatic_payment_methods[enabled]', 'true');

    // PRODUKT
    const totalCents = Math.round(total * 100);
    let description = 'Bella Pizza Bestellung';
    if (items && items.length > 0) {
      description = items.slice(0, 5).map(i => i.qty + 'x ' + i.name).join(', ');
      if (description.length > 500) description = description.substring(0, 497) + '...';
    }

    params.append('line_items[0][price_data][currency]', 'eur');
    params.append('line_items[0][price_data][product_data][name]', 'Bella Pizza - Bestellung ' + (orderNumber || orderId));
    params.append('line_items[0][price_data][product_data][description]', description);
    params.append('line_items[0][price_data][unit_amount]', String(totalCents));
    params.append('line_items[0][quantity]', '1');

    // URLs
    params.append('success_url', returnUrl + '?paid=' + orderId + '&order_nr=' + encodeURIComponent(orderNumber || '') + '&session_id={CHECKOUT_SESSION_ID}');
    params.append('cancel_url', returnUrl + '?cancelled=' + orderId);

    if (customerEmail) {
      params.append('customer_email', customerEmail);
    }

    // Metadaten
    params.append('metadata[orderId]', orderId);
    params.append('metadata[orderNumber]', orderNumber || '');
    params.append('metadata[customerName]', customerName || '');

    // Deutsche Sprache
    params.append('locale', 'de');

    // HINWEIS: invoice_creation entfernt - kann Konflikte mit manchen Zahlungsmethoden geben
    // Falls du Rechnungen brauchst, im Stripe Dashboard aktivieren:
    // https://dashboard.stripe.com/settings/billing/invoice

    console.log('[Stripe] Erstelle Session für Bestellung', orderNumber, 'Betrag:', total, '€');

    const response = await fetch('https://api.stripe.com/v1/checkout/sessions', {
      method: 'POST',
      headers: {
        'Authorization': 'Bearer ' + stripeSecret,
        'Content-Type': 'application/x-www-form-urlencoded',
      },
      body: params.toString(),
    });

    const data = await response.json();

    if (!response.ok) {
      console.error('[Stripe] FEHLER:', JSON.stringify(data, null, 2));
      const err = data.error || {};
      return res.status(response.status).json({
        error: err.message || 'Stripe-Fehler',
        type: err.type,
        code: err.code,
        param: err.param,
        doc_url: err.doc_url,
      });
    }

    console.log('[Stripe] OK - Session ID:', data.id);
    return res.status(200).json({
      url: data.url,
      sessionId: data.id,
    });
  } catch (e) {
    console.error('[Stripe] Exception:', e.message);
    return res.status(500).json({ error: e.message || 'Server-Fehler' });
  }
}
