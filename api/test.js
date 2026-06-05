// Vercel Serverless Function: Einfacher Test-Endpoint
// Zeigt ob die API erreichbar ist und ob RESEND_API_KEY gesetzt ist
// Aufruf: https://bellapizza-baldham.com/api/test

export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');

  const hasResendKey = !!process.env.RESEND_API_KEY;
  const hasStripeKey = !!process.env.STRIPE_SECRET_KEY;

  return res.status(200).json({
    status: 'API funktioniert!',
    timestamp: new Date().toISOString(),
    checks: {
      api_erreichbar: true,
      resend_key_gesetzt: hasResendKey,
      stripe_key_gesetzt: hasStripeKey,
    },
    message: hasResendKey 
      ? '✅ Alles bereit - Emails können gesendet werden!' 
      : '❌ RESEND_API_KEY fehlt bei Vercel!',
  });
}
