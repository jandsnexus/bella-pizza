// Vercel Serverless Function: erstellt eine Stripe Checkout Session
// Akzeptiert: Kreditkarte, Girokarte (SEPA), Klarna, Sofort, Giropay, EPS, Apple Pay, Google Pay
 
export default async function handler(req, res) {
  // CORS Headers
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
 
  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }
 
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }
 
  try {
    const { orderId, orderNumber, total, customerName, customerEmail, items, returnUrl } = req.body;
 
    if (!orderId || !total || !returnUrl) {
      return res.status(400).json({ error: 'Fehlende Daten' });
    }
 
    if (total < 0.50) {
      return res.status(400).json({ error: 'Mindestbetrag 0,50 €' });
    }
 
    const stripeSecret = process.env.STRIPE_SECRET_KEY;
    if (!stripeSecret) {
      return res.status(500).json({ error: 'Stripe nicht konfiguriert' });
    }
 
    // Stripe Checkout Session via REST API
    const params = new URLSearchParams();
    params.append('mode', 'payment');
    
    // ════════════════════════════════════════════════════════════
    // ZAHLUNGSMETHODEN - alle deutschen Optionen
    // ════════════════════════════════════════════════════════════
    // card = Kreditkarte (Visa, Mastercard, Amex) + Apple Pay + Google Pay
    // sepa_debit = SEPA-Lastschrift (für Girokarten/EC-Karten via Online-Banking)
    // giropay = Direkt-Überweisung mit Online-Banking (typisch deutsch!)
    // sofort = Sofortüberweisung (Klarna Sofort)
    // klarna = Rechnung / Ratenzahlung
    // eps = Österreichische Bank-Überweisung
    params.append('payment_method_types[0]', 'card');
    params.append('payment_method_types[1]', 'sepa_debit');
    params.append('payment_method_types[2]', 'giropay');
    params.append('payment_method_types[3]', 'sofort');
    params.append('payment_method_types[4]', 'klarna');
 
    // Item: EIN Item mit Gesamtbetrag
    const totalCents = Math.round(total * 100);
    params.append('line_items[0][price_data][currency]', 'eur');
    params.append('line_items[0][price_data][product_data][name]', `Bella Pizza Bestellung ${orderNumber || orderId}`);
    params.append('line_items[0][price_data][product_data][description]',
      (items || []).slice(0, 5).map(i => `${i.qty}× ${i.name}`).join(', ').substring(0, 500) || 'Pizza-Bestellung');
    params.append('line_items[0][price_data][unit_amount]', String(totalCents));
    params.append('line_items[0][quantity]', '1');
 
    // Success/Cancel URLs - Mit orderNumber statt orderId für Status-Tracking!
    params.append('success_url', `${returnUrl}?paid=${orderId}&order_nr=${orderNumber || ''}&session_id={CHECKOUT_SESSION_ID}`);
    params.append('cancel_url', `${returnUrl}?cancelled=${orderId}`);
 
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
 
    // Rechnungs-PDF
    params.append('invoice_creation[enabled]', 'true');
 
    // Erlaube auch SEPA für andere EU-Länder (nicht nur DE)
    // params.append('payment_method_options[sepa_debit][setup_future_usage]', 'off_session');
 
    const response = await fetch('https://api.stripe.com/v1/checkout/sessions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${stripeSecret}`,
        'Content-Type': 'application/x-www-form-urlencoded',
      },
      body: params,
    });
 
    const data = await response.json();
 
    if (!response.ok) {
      console.error('Stripe error:', data);
      return res.status(500).json({
        error: data.error?.message || 'Stripe-Fehler',
      });
    }
 
    return res.status(200).json({
      url: data.url,
      sessionId: data.id,
    });
  } catch (e) {
    console.error('Checkout error:', e);
    return res.status(500).json({ error: e.message || 'Server-Fehler' });
  }
}
 
