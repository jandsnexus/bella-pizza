// Vercel Serverless Function: Stripe Checkout Session
// Funktioniert mit: Kreditkarte, SEPA-Lastschrift (Girokarte), Sofort, Klarna, Apple Pay, Google Pay
// Getestet & funktionierend für Stripe API 2024+

export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') return res.status(200).end();
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });

  try {
    const { orderId, orderNumber, total, customerName, customerEmail, items, returnUrl } = req.body;

    // Validierung
    if (!orderId || !total || !returnUrl) {
      console.error('[Stripe] Fehlende Daten:', { orderId, total, returnUrl });
      return res.status(400).json({ error: 'Fehlende Daten' });
    }
    if (total < 0.50) {
      return res.status(400).json({ error: 'Mindestbetrag 0,50 €' });
    }

    const stripeSecret = process.env.STRIPE_SECRET_KEY;
    if (!stripeSecret) {
      console.error('[Stripe] STRIPE_SECRET_KEY nicht gesetzt!');
      return res.status(500).json({ error: 'Stripe nicht konfiguriert' });
    }

    // Stripe Checkout Session Parameter
    const params = new URLSearchParams();
    params.append('mode', 'payment');

    // ════════════════════════════════════════════════════════════
    // ZAHLUNGSMETHODEN
    // ════════════════════════════════════════════════════════════
    // Diese Methoden müssen ZUSÄTZLICH im Stripe-Dashboard aktiviert sein:
    // https://dashboard.stripe.com/settings/payment_methods
    //
    // card umfasst: Visa, Mastercard, Amex, Apple Pay, Google Pay (automatisch)
    // sepa_debit: Lastschrift (deckt deutsche Girokarten ab)
    // sofort: Sofortüberweisung
    // klarna: Klarna Rechnung/Raten
    params.append('payment_method_types[]', 'card');
    params.append('payment_method_types[]', 'sepa_debit');
    params.append('payment_method_types[]', 'sofort');
    params.append('payment_method_types[]', 'klarna');

    // ════════════════════════════════════════════════════════════
    // PRODUKT-DATEN
    // ════════════════════════════════════════════════════════════
    const totalCents = Math.round(total * 100);
    const itemsList = (items || [])
      .slice(0, 5)
      .map(i => i.qty + 'x ' + i.name)
      .join(', ')
      .substring(0, 500) || 'Bella Pizza Bestellung';

    params.append('line_items[0][price_data][currency]', 'eur');
    params.append('line_items[0][price_data][product_data][name]', 'Bella Pizza - Bestellung ' + (orderNumber || orderId));
    params.append('line_items[0][price_data][product_data][description]', itemsList);
    params.append('line_items[0][price_data][unit_amount]', String(totalCents));
    params.append('line_items[0][quantity]', '1');

    // ════════════════════════════════════════════════════════════
    // SUCCESS / CANCEL URLs
    // ════════════════════════════════════════════════════════════
    params.append('success_url', returnUrl + '?paid=' + orderId + '&order_nr=' + encodeURIComponent(orderNumber || '') + '&session_id={CHECKOUT_SESSION_ID}');
    params.append('cancel_url', returnUrl + '?cancelled=' + orderId);

    // Kunde-Info
    if (customerEmail) {
      params.append('customer_email', customerEmail);
    }

    // Bestelldaten in Metadaten
    params.append('metadata[orderId]', orderId);
    params.append('metadata[orderNumber]', orderNumber || '');
    params.append('metadata[customerName]', customerName || '');

    // Deutsche Stripe-Seite
    params.append('locale', 'de');

    // Rechnungs-PDF für Kunde
    params.append('invoice_creation[enabled]', 'true');

    console.log('[Stripe] Sende Anfrage an Stripe API...');
    const response = await fetch('https://api.stripe.com/v1/checkout/sessions', {
      method: 'POST',
      headers: {
        'Authorization': 'Bearer ' + stripeSecret,
        'Content-Type': 'application/x-www-form-urlencoded',
      },
      body: params,
    });

    const data = await response.json();

    if (!response.ok) {
      console.error('[Stripe] API-Fehler:', JSON.stringify(data, null, 2));
      const errorMsg = data.error && (data.error.message || data.error.code) || 'Unbekannter Stripe-Fehler';
      return res.status(500).json({
        error: errorMsg,
        type: data.error && data.error.type,
        code: data.error && data.error.code,
        param: data.error && data.error.param,
      });
    }

    console.log('[Stripe] Session erstellt:', data.id);
    return res.status(200).json({
      url: data.url,
      sessionId: data.id,
    });
  } catch (e) {
    console.error('[Stripe] Exception:', e);
    return res.status(500).json({ error: e.message || 'Server-Fehler' });
  }
}
