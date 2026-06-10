// Vercel Serverless Function: Sendet Email-Bestätigungen via Resend
// Resend.com - 100 Emails/Tag GRATIS, sehr einfach zu nutzen
// Benötigt: RESEND_API_KEY in Vercel Environment Variables

export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') return res.status(200).end();
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });

  try {
    const { to, type, data } = req.body;

    if (!to || !type) {
      return res.status(400).json({ error: 'Fehlende Daten' });
    }

    const resendKey = process.env.RESEND_API_KEY;
    if (!resendKey) {
      console.log('[Email] RESEND_API_KEY nicht gesetzt - Email wird übersprungen');
      return res.status(200).json({ skipped: true, reason: 'no_api_key' });
    }

    // Email-Templates
    let subject, html;
    switch (type) {
      case 'order_received':
        subject = `🍕 Bestellung ${data.orderNumber} eingegangen - Bella Pizza`;
        html = orderReceivedTemplate(data);
        break;
      case 'order_confirmed':
        subject = `✅ Bestellung ${data.orderNumber} bestätigt - Bella Pizza`;
        html = orderConfirmedTemplate(data);
        break;
      case 'order_ready':
        subject = `📦 Deine Bestellung ${data.orderNumber} ist fertig!`;
        html = orderReadyTemplate(data);
        break;
      case 'order_delivering':
        subject = `🚴 Deine Bestellung ${data.orderNumber} ist unterwegs!`;
        html = orderDeliveringTemplate(data);
        break;
      case 'order_cancelled':
        subject = `❌ Bestellung ${data.orderNumber} storniert`;
        html = orderCancelledTemplate(data);
        break;
      default:
        return res.status(400).json({ error: 'Unbekannter Email-Typ' });
    }

    // Email via Resend senden
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${resendKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: 'Bella Pizza <bestellung@bellapizza-baldham.com>',
        to: [to],
        reply_to: '1974jassi@gmail.com',
        subject: subject,
        html: html,
      }),
    });

    const result = await response.json();
    if (!response.ok) {
      console.error('[Resend] Fehler:', result);
      return res.status(500).json({ error: result.message || 'Email-Versand fehlgeschlagen' });
    }

    return res.status(200).json({ success: true, id: result.id });
  } catch (e) {
    console.error('[Email] Exception:', e);
    return res.status(500).json({ error: e.message });
  }
}

// ════════════════════════════════════════════════════════════
// EMAIL-TEMPLATES
// ════════════════════════════════════════════════════════════

function styleHeader() {
  return `
    <div style="background:linear-gradient(135deg,#c62828,#a81f1f);padding:30px;text-align:center;border-radius:12px 12px 0 0">
      <h1 style="color:white;margin:0;font-size:28px">🍕 Bella Pizza</h1>
      <p style="color:#ffcdd2;margin:8px 0 0;font-size:14px">Vaterstetten · Italienisch · Indisch · Asiatisch</p>
    </div>`;
}

function styleFooter() {
  return `
    <div style="background:#f9f6f2;padding:24px;text-align:center;border-radius:0 0 12px 12px;border-top:1px solid #e8e0d8">
      <p style="margin:0 0 8px;color:#555;font-size:14px"><strong>Bella Pizza</strong></p>
      <p style="margin:0;color:#777;font-size:12px">Rossinistraße 15, 85598 Vaterstetten</p>
      <p style="margin:8px 0 0;color:#777;font-size:12px">📞 <a href="tel:+4981069956022" style="color:#c62828;text-decoration:none">08106 9956022</a></p>
      <p style="margin:16px 0 0;font-size:11px;color:#aaa">
        <a href="https://bellapizza-baldham.com/impressum.html" style="color:#aaa;text-decoration:none">Impressum</a> · 
        <a href="https://bellapizza-baldham.com/datenschutz.html" style="color:#aaa;text-decoration:none">Datenschutz</a>
      </p>
    </div>`;
}

function renderItems(items) {
  if (!items || items.length === 0) return '';
  return items.map(item => {
    let extras = '';
    if (item.extras && item.extras.length > 0) {
      extras = `<div style="font-size:12px;color:#888;margin-top:2px">+ ${item.extras.map(e => e.name).join(', ')}</div>`;
    }
    const price = item.priceWithExtras || item.price;
    return `<tr>
      <td style="padding:10px 0;border-bottom:1px solid #f0f0f0;font-size:14px">
        ${item.qty}× ${item.name}
        ${extras}
      </td>
      <td style="padding:10px 0;border-bottom:1px solid #f0f0f0;text-align:right;font-size:14px;white-space:nowrap">
        ${(price * item.qty).toFixed(2).replace('.', ',')} €
      </td>
    </tr>`;
  }).join('');
}


// Lieferzeit-Text je nach Wochentag
function getLieferzeit() {
  const now = new Date();
  const day = now.getDay(); // 0=So
  // Feiertage Bayern - 2026 und 2027 (vor Jahreswechsel ergänzen!)
  const feiertage = [
    // 2026
    '2026-01-01','2026-01-06','2026-04-03','2026-04-06','2026-05-01','2026-05-14','2026-05-25','2026-06-04','2026-08-15','2026-10-03','2026-11-01','2026-12-25','2026-12-26',
    // 2027
    '2027-01-01','2027-01-06','2027-03-26','2027-03-29','2027-05-01','2027-05-06','2027-05-17','2027-05-27','2027-08-15','2027-10-03','2027-11-01','2027-12-25','2027-12-26'
  ];
  const heute = now.getFullYear() + '-' + String(now.getMonth()+1).padStart(2,'0') + '-' + String(now.getDate()).padStart(2,'0');
  if (day === 0 || feiertage.includes(heute)) {
    return { min: 45, max: 60 };
  }
  return { min: 30, max: 45 };
}

// EINGANGSBESTÄTIGUNG (sofort nach Bestellung) - mit Danke + Lieferzeit
function orderReceivedTemplate(data) {
  const itemsHtml = renderItems(data.items);
  const typeLabel = data.type === 'lieferung' ? '🚴 Lieferung' : '📦 Selbstabholung';
  const typeText = data.type === 'lieferung' ? 'geliefert' : 'fertig zur Abholung';
  const lz = getLieferzeit();
  const addressLine = data.type === 'lieferung' && data.customer && data.customer.street
    ? `<p style="margin:4px 0;font-size:14px;color:#666">📍 ${data.customer.street}, ${data.customer.plz || ''} ${data.customer.city || ''}</p>`
    : '';

  return `
    <div style="font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Arial,sans-serif;max-width:600px;margin:0 auto;background:white;border-radius:12px;overflow:hidden;box-shadow:0 2px 12px rgba(0,0,0,0.08)">
      ${styleHeader()}
      <div style="padding:30px">
        <h2 style="margin:0 0 8px;color:#c62828;font-size:24px">🍕 Vielen Dank für deine Bestellung!</h2>
        <p style="margin:0 0 24px;color:#666;font-size:15px">
          Hallo ${data.customer ? data.customer.name : ''}, wir haben deine Bestellung erhalten und kümmern uns sofort darum.
        </p>

        <div style="background:linear-gradient(135deg,#c62828,#a81f1f);padding:24px;border-radius:12px;margin-bottom:20px;text-align:center;color:white">
          <p style="margin:0;font-size:13px;opacity:0.9;text-transform:uppercase;letter-spacing:1px">⏱️ Voraussichtliche Wartezeit</p>
          <p style="margin:8px 0 4px;font-size:32px;font-weight:bold">${lz.min}–${lz.max} Min</p>
          <p style="margin:0;font-size:14px;opacity:0.95">Deine Bestellung wird in ca. ${lz.min}–${lz.max} Minuten ${typeText} sein</p>
        </div>

        <div style="background:#f0f9ff;padding:16px 20px;border-radius:8px;margin-bottom:20px;font-size:14px;color:#075985;text-align:center;line-height:1.6">
          📅 <strong>Unsere Lieferzeiten:</strong><br>
          Montag–Freitag: ca. 30–45 Minuten<br>
          Sonntag &amp; Feiertage: ca. 45–60 Minuten
        </div>

        <div style="background:#fff6f3;border-left:4px solid #c62828;padding:16px;border-radius:8px;margin-bottom:20px">
          <p style="margin:0;font-size:13px;color:#888;text-transform:uppercase;letter-spacing:1px">Bestellnummer</p>
          <p style="margin:4px 0 0;font-size:24px;font-weight:bold;color:#c62828">${data.orderNumber}</p>
        </div>

        <table style="width:100%;border-collapse:collapse;margin-bottom:20px">
          <thead>
            <tr>
              <th style="text-align:left;padding:8px 0;border-bottom:2px solid #c62828;font-size:13px;color:#888;text-transform:uppercase">Artikel</th>
              <th style="text-align:right;padding:8px 0;border-bottom:2px solid #c62828;font-size:13px;color:#888;text-transform:uppercase">Preis</th>
            </tr>
          </thead>
          <tbody>
            ${itemsHtml}
            ${data.discount > 0 ? `<tr><td style="padding:10px 0;color:#22c55e;font-size:14px">🎉 Abholrabatt</td><td style="padding:10px 0;text-align:right;color:#22c55e;font-size:14px">−${data.discount.toFixed(2).replace('.', ',')} €</td></tr>` : ''}
            <tr>
              <td style="padding:14px 0;border-top:2px solid #eee;font-weight:bold;font-size:16px">Gesamt</td>
              <td style="padding:14px 0;border-top:2px solid #eee;font-weight:bold;font-size:18px;text-align:right;color:#c62828">${data.total.toFixed(2).replace('.', ',')} €</td>
            </tr>
          </tbody>
        </table>

        <div style="background:#f9f6f2;padding:16px;border-radius:8px;margin-bottom:20px">
          <p style="margin:0 0 4px;font-size:14px"><strong>${typeLabel}</strong></p>
          ${addressLine}
          ${data.payment ? `<p style="margin:4px 0;font-size:14px;color:#666">💳 ${data.payment}</p>` : ''}
        </div>

        <p style="font-size:13px;color:#888;text-align:center;margin:20px 0 0">
          Bei Fragen ruf uns gerne an: <a href="tel:+4981069956022" style="color:#c62828">08106 9956022</a>
        </p>
      </div>
      ${styleFooter()}
    </div>`;
}

function orderConfirmedTemplate(data) {
  const statusUrl = `https://bellapizza-baldham.com/status.html?id=${data.orderNumber}`;
  const itemsHtml = renderItems(data.items);
  const typeLabel = data.type === 'lieferung' ? '🚴 Lieferung' : '📦 Selbstabholung';
  const addressLine = data.type === 'lieferung' && data.customer && data.customer.street
    ? `<p style="margin:4px 0;font-size:14px;color:#666">📍 ${data.customer.street}, ${data.customer.plz || ''} ${data.customer.city || ''}</p>`
    : '';

  // Wartezeit: die vom Admin gesetzte Zeit verwenden, sonst Standard-Lieferzeit
  let zeitText;
  if (data.estimatedMinutes && data.estimatedMinutes > 0) {
    zeitText = `ca. ${data.estimatedMinutes} Min`;
  } else {
    const lz = getLieferzeit();
    zeitText = `${lz.min}–${lz.max} Min`;
  }

  return `
    <div style="font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Arial,sans-serif;max-width:600px;margin:0 auto;background:white;border-radius:12px;overflow:hidden;box-shadow:0 2px 12px rgba(0,0,0,0.08)">
      ${styleHeader()}
      <div style="padding:30px">
        <h2 style="margin:0 0 8px;color:#22c55e;font-size:22px">✅ Bestellung bestätigt!</h2>
        <p style="margin:0 0 24px;color:#666;font-size:15px">
          Hallo ${data.customer ? data.customer.name : ''}, wir haben deine Bestellung bestätigt und bereiten sie jetzt zu!
        </p>

        <div style="background:linear-gradient(135deg,#c62828,#a81f1f);padding:24px;border-radius:12px;margin-bottom:20px;text-align:center;color:white">
          <p style="margin:0;font-size:13px;opacity:0.9;text-transform:uppercase;letter-spacing:1px">⏱️ ${data.type === 'lieferung' ? 'Lieferung in' : 'Fertig in'}</p>
          <p style="margin:8px 0 4px;font-size:32px;font-weight:bold">${zeitText}</p>
          <p style="margin:0;font-size:14px;opacity:0.95">${data.type === 'lieferung' ? 'Wird zu dir geliefert' : 'Bereit zur Abholung'}</p>
        </div>
        
        <div style="background:#fff6f3;border-left:4px solid #c62828;padding:16px;border-radius:8px;margin-bottom:20px">
          <p style="margin:0;font-size:13px;color:#888;text-transform:uppercase;letter-spacing:1px">Bestellnummer</p>
          <p style="margin:4px 0 0;font-size:24px;font-weight:bold;color:#c62828">${data.orderNumber}</p>
        </div>
        
        <table style="width:100%;border-collapse:collapse;margin-bottom:20px">
          <thead>
            <tr>
              <th style="text-align:left;padding:8px 0;border-bottom:2px solid #c62828;font-size:13px;color:#888;text-transform:uppercase">Artikel</th>
              <th style="text-align:right;padding:8px 0;border-bottom:2px solid #c62828;font-size:13px;color:#888;text-transform:uppercase">Preis</th>
            </tr>
          </thead>
          <tbody>
            ${itemsHtml}
            ${data.discount > 0 ? `<tr><td style="padding:10px 0;color:#22c55e;font-size:14px">🎉 Abholrabatt</td><td style="padding:10px 0;text-align:right;color:#22c55e;font-size:14px">−${data.discount.toFixed(2).replace('.', ',')} €</td></tr>` : ''}
            <tr>
              <td style="padding:14px 0;border-top:2px solid #eee;font-weight:bold;font-size:16px">Gesamt</td>
              <td style="padding:14px 0;border-top:2px solid #eee;font-weight:bold;font-size:18px;text-align:right;color:#c62828">${data.total.toFixed(2).replace('.', ',')} €</td>
            </tr>
          </tbody>
        </table>
        
        <div style="background:#f9f6f2;padding:16px;border-radius:8px;margin-bottom:20px">
          <p style="margin:0 0 4px;font-size:14px"><strong>${typeLabel}</strong></p>
          ${addressLine}
          ${data.payment ? `<p style="margin:4px 0;font-size:14px;color:#666">💳 ${data.payment}</p>` : ''}
          ${data.time ? `<p style="margin:4px 0;font-size:14px;color:#666">⏰ ${data.time}</p>` : ''}
        </div>
        
        <div style="text-align:center;margin:30px 0">
          <a href="${statusUrl}" style="display:inline-block;background:#c62828;color:white;padding:14px 28px;border-radius:8px;text-decoration:none;font-weight:bold;font-size:15px">📱 Bestellstatus live verfolgen</a>
        </div>
        
        <p style="font-size:13px;color:#888;text-align:center;margin:20px 0 0">
          Bei Fragen ruf uns gerne an: <a href="tel:+4981069956022" style="color:#c62828">08106 9956022</a>
        </p>
      </div>
      ${styleFooter()}
    </div>`;
}

function orderReadyTemplate(data) {
  const statusUrl = `https://bellapizza-baldham.com/status.html?id=${data.orderNumber}`;
  return `
    <div style="font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Arial,sans-serif;max-width:600px;margin:0 auto;background:white;border-radius:12px;overflow:hidden;box-shadow:0 2px 12px rgba(0,0,0,0.08)">
      ${styleHeader()}
      <div style="padding:30px;text-align:center">
        <div style="font-size:80px;line-height:1;margin-bottom:16px">📦</div>
        <h2 style="margin:0 0 8px;color:#5b21b6;font-size:28px">Deine Pizza ist fertig!</h2>
        <p style="margin:0 0 24px;color:#666;font-size:16px">
          Hallo ${data.customer ? data.customer.name : ''}, deine Bestellung <strong>${data.orderNumber}</strong> kann jetzt abgeholt werden.
        </p>
        <div style="background:#f9f6f2;padding:20px;border-radius:10px;margin:20px 0;text-align:left">
          <p style="margin:0 0 4px;font-size:14px;color:#888">📍 Abholadresse:</p>
          <p style="margin:0;font-size:16px;font-weight:bold">Bella Pizza<br>Rossinistraße 15<br>85598 Vaterstetten</p>
        </div>
        <a href="${statusUrl}" style="display:inline-block;background:#c62828;color:white;padding:14px 28px;border-radius:8px;text-decoration:none;font-weight:bold;font-size:15px">📱 Status ansehen</a>
      </div>
      ${styleFooter()}
    </div>`;
}

function orderDeliveringTemplate(data) {
  const statusUrl = `https://bellapizza-baldham.com/status.html?id=${data.orderNumber}`;
  return `
    <div style="font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Arial,sans-serif;max-width:600px;margin:0 auto;background:white;border-radius:12px;overflow:hidden;box-shadow:0 2px 12px rgba(0,0,0,0.08)">
      ${styleHeader()}
      <div style="padding:30px;text-align:center">
        <div style="font-size:80px;line-height:1;margin-bottom:16px">🚴</div>
        <h2 style="margin:0 0 8px;color:#9d174d;font-size:28px">Dein Essen ist unterwegs!</h2>
        <p style="margin:0 0 24px;color:#666;font-size:16px">
          Hallo ${data.customer ? data.customer.name : ''}, unser Fahrer ist mit deiner Bestellung <strong>${data.orderNumber}</strong> losgefahren!
        </p>
        <a href="${statusUrl}" style="display:inline-block;background:#c62828;color:white;padding:14px 28px;border-radius:8px;text-decoration:none;font-weight:bold;font-size:15px">📱 Status verfolgen</a>
        <p style="margin-top:24px;font-size:13px;color:#888">
          Bitte halte den Geldbetrag bereit (falls Barzahlung).
        </p>
      </div>
      ${styleFooter()}
    </div>`;
}

function orderCancelledTemplate(data) {
  return `
    <div style="font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Arial,sans-serif;max-width:600px;margin:0 auto;background:white;border-radius:12px;overflow:hidden;box-shadow:0 2px 12px rgba(0,0,0,0.08)">
      ${styleHeader()}
      <div style="padding:30px;text-align:center">
        <div style="font-size:60px;line-height:1;margin-bottom:16px">❌</div>
        <h2 style="margin:0 0 8px;color:#991b1b;font-size:24px">Bestellung storniert</h2>
        <p style="margin:0 0 24px;color:#666;font-size:15px">
          Hallo ${data.customer ? data.customer.name : ''}, deine Bestellung <strong>${data.orderNumber}</strong> wurde storniert.
        </p>
        ${data.cancelReason ? `<div style="background:#fee2e2;padding:16px;border-radius:8px;margin:20px 0;color:#991b1b;font-size:14px">${data.cancelReason}</div>` : ''}
        <p style="margin:20px 0;font-size:14px;color:#666">
          Falls bereits per Karte bezahlt wurde, erfolgt die Rückerstattung automatisch innerhalb von 5-10 Werktagen.
        </p>
        <p style="margin:20px 0;font-size:14px;color:#666">
          Bei Fragen ruf uns bitte an: <a href="tel:+4981069956022" style="color:#c62828">08106 9956022</a>
        </p>
      </div>
      ${styleFooter()}
    </div>`;
}
