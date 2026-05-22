// Vercel Serverless Function: prüft ob eine Stripe-Session bezahlt wurde
// Wird aufgerufen wenn Kunde zurückkommt nach Stripe-Zahlung

export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS');

  if (req.method === 'OPTIONS') return res.status(200).end();
  if (req.method !== 'GET') return res.status(405).json({ error: 'Method not allowed' });

  try {
    const { session_id } = req.query;
    if (!session_id) return res.status(400).json({ error: 'Session ID fehlt' });

    const stripeSecret = process.env.STRIPE_SECRET_KEY;
    if (!stripeSecret) return res.status(500).json({ error: 'Stripe nicht konfiguriert' });

    const response = await fetch(`https://api.stripe.com/v1/checkout/sessions/${session_id}`, {
      headers: { 'Authorization': `Bearer ${stripeSecret}` },
    });

    const data = await response.json();
    if (!response.ok) {
      return res.status(500).json({ error: data.error?.message || 'Stripe-Fehler' });
    }

    return res.status(200).json({
      paid: data.payment_status === 'paid',
      orderId: data.metadata?.orderId,
      paymentStatus: data.payment_status,
      amountTotal: data.amount_total,
      customerEmail: data.customer_details?.email,
    });
  } catch (e) {
    return res.status(500).json({ error: e.message });
  }
}
