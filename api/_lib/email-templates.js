// E-Mail-Vorlagen. ALLE Werte aus der Bestellung werden escaped,
// damit niemand über Name/Anmerkung HTML oder Links in Mails schmuggeln kann.

import { RESTAURANT, SITE_URL } from './config.js';
import { getLieferzeit } from './time.js';

export function esc(v) {
  if (v === null || v === undefined) return '';
  return String(v)
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;').replace(/'/g, '&#039;');
}

export function euro(n) {
  const x = Number(n);
  return (Number.isFinite(x) ? x : 0).toFixed(2).replace('.', ',') + ' €';
}

/** Betreff ohne Zeilenumbrüche */
export function subjectSafe(s) {
  return String(s).replace(/[\r\n]+/g, ' ').slice(0, 200);
}

function statusUrl(orderId) {
  return `${SITE_URL}/status.html?id=${encodeURIComponent(orderId)}`;
}

function wrap(inner) {
  return `<div style="font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Arial,sans-serif;max-width:600px;margin:0 auto;background:white;border-radius:12px;overflow:hidden;box-shadow:0 2px 12px rgba(0,0,0,0.08)">
    ${header()}
    ${inner}
    ${footer()}
  </div>`;
}

function header() {
  return `<div style="background:linear-gradient(135deg,#c62828,#a81f1f);padding:30px;text-align:center;border-radius:12px 12px 0 0">
      <h1 style="color:white;margin:0;font-size:28px">🍕 ${esc(RESTAURANT.name)}</h1>
      <p style="color:#ffcdd2;margin:8px 0 0;font-size:14px">Vaterstetten · Italienisch · Indisch · Asiatisch</p>
    </div>`;
}

function footer() {
  return `<div style="background:#f9f6f2;padding:24px;text-align:center;border-radius:0 0 12px 12px;border-top:1px solid #e8e0d8">
      <p style="margin:0 0 8px;color:#555;font-size:14px"><strong>${esc(RESTAURANT.name)}</strong> · Inh. ${esc(RESTAURANT.owner)}</p>
      <p style="margin:0;color:#777;font-size:12px">${esc(RESTAURANT.street)}, ${esc(RESTAURANT.city)}</p>
      <p style="margin:8px 0 0;color:#777;font-size:12px">📞 <a href="tel:${RESTAURANT.phoneLink}" style="color:#c62828;text-decoration:none">${esc(RESTAURANT.phoneDisplay)}</a></p>
      <p style="margin:12px 0 0;font-size:11px;color:#999;line-height:1.5">
        Hinweis: Für Speisen und Getränke, die schnell verderben oder zu einem bestimmten Zeitpunkt geliefert werden,
        besteht kein Widerrufsrecht. Alle Preise inkl. MwSt.
      </p>
      <p style="margin:12px 0 0;font-size:11px;color:#aaa">
        <a href="${SITE_URL}/kundeninformationen.html" style="color:#aaa;text-decoration:none">Kundeninformationen</a> ·
        <a href="${SITE_URL}/impressum.html" style="color:#aaa;text-decoration:none">Impressum</a> ·
        <a href="${SITE_URL}/datenschutz.html" style="color:#aaa;text-decoration:none">Datenschutz</a>
      </p>
    </div>`;
}

function itemsTable(order) {
  const rows = (order.items || []).map(item => {
    const extras = Array.isArray(item.extras) && item.extras.length > 0
      ? `<div style="font-size:12px;color:#888;margin-top:2px">+ ${esc(item.extras.map(e => e && e.name).join(', '))}</div>` : '';
    const unit = Number(item.priceWithExtras || item.price) || 0;
    return `<tr>
      <td style="padding:10px 0;border-bottom:1px solid #f0f0f0;font-size:14px">${esc(item.qty)}× ${esc(item.name)}${extras}</td>
      <td style="padding:10px 0;border-bottom:1px solid #f0f0f0;text-align:right;font-size:14px;white-space:nowrap">${euro(unit * (Number(item.qty) || 0))}</td>
    </tr>`;
  }).join('');
  const discount = Number(order.discount) > 0
    ? `<tr><td style="padding:10px 0;color:#22c55e;font-size:14px">🎉 Abholrabatt</td><td style="padding:10px 0;text-align:right;color:#22c55e;font-size:14px">−${euro(order.discount)}</td></tr>` : '';
  const pfandSum = orderPfand(order);
  const pfand = pfandSum > 0
    ? `<tr><td style="padding:10px 0;font-size:14px;color:#666">Pfand</td><td style="padding:10px 0;text-align:right;font-size:14px;color:#666">${euro(pfandSum)}</td></tr>` : '';
  return `<table style="width:100%;border-collapse:collapse;margin-bottom:20px">
      <thead><tr>
        <th style="text-align:left;padding:8px 0;border-bottom:2px solid #c62828;font-size:13px;color:#888;text-transform:uppercase">Artikel</th>
        <th style="text-align:right;padding:8px 0;border-bottom:2px solid #c62828;font-size:13px;color:#888;text-transform:uppercase">Preis</th>
      </tr></thead>
      <tbody>
        ${rows}
        ${discount}
        ${pfand}
        <tr>
          <td style="padding:14px 0;border-top:2px solid #eee;font-weight:bold;font-size:16px">Gesamt <span style="font-weight:normal;font-size:12px;color:#888">(inkl. MwSt.)</span></td>
          <td style="padding:14px 0;border-top:2px solid #eee;font-weight:bold;font-size:18px;text-align:right;color:#c62828">${euro(order.total)}</td>
        </tr>
      </tbody>
    </table>`;
}

/** Pfand der Bestellung (pro Artikel gespeichert) */
export function orderPfand(order) {
  return (order.items || []).reduce((s, i) => s + (Number(i && i.pfand) || 0) * (Number(i && i.qty) || 0), 0);
}

function orderNumberBox(order) {
  return `<div style="background:#fff6f3;border-left:4px solid #c62828;padding:16px;border-radius:8px;margin-bottom:20px">
      <p style="margin:0;font-size:13px;color:#888;text-transform:uppercase;letter-spacing:1px">Bestellnummer</p>
      <p style="margin:4px 0 0;font-size:24px;font-weight:bold;color:#c62828">${esc(order.orderNumber)}</p>
    </div>`;
}

function deliveryBox(order) {
  const c = order.customer || {};
  const isDelivery = order.type === 'lieferung';
  const address = isDelivery && c.street
    ? `<p style="margin:4px 0;font-size:14px;color:#666">📍 ${esc(c.street)}, ${esc(c.plz)} ${esc(c.city)}</p>` : '';
  return `<div style="background:#f9f6f2;padding:16px;border-radius:8px;margin-bottom:20px">
      <p style="margin:0 0 4px;font-size:14px"><strong>${isDelivery ? '🚴 Lieferung' : '📦 Selbstabholung'}</strong></p>
      ${address}
      ${order.time ? `<p style="margin:4px 0;font-size:14px;color:#666">⏰ ${esc(order.time)}</p>` : ''}
      ${order.payment ? `<p style="margin:4px 0;font-size:14px;color:#666">💳 ${esc(order.payment)}</p>` : ''}
      ${hasAgeRestricted(order) ? `<p style="margin:8px 0 0;font-size:13px;color:#991b1b">🔞 Deine Bestellung enthält Alkohol. Bitte halte bei der Übergabe einen Ausweis bereit.</p>` : ''}
    </div>`;
}

function hasAgeRestricted(order) {
  return Array.isArray(order.items) && order.items.some(i => i && i.ageRestricted === true);
}

function statusButton(orderId, label = '📱 Bestellstatus live verfolgen') {
  return `<div style="text-align:center;margin:24px 0">
      <a href="${statusUrl(orderId)}" style="display:inline-block;background:#c62828;color:white;padding:14px 28px;border-radius:8px;text-decoration:none;font-weight:bold;font-size:15px">${label}</a>
    </div>`;
}

function helpLine() {
  return `<p style="font-size:13px;color:#888;text-align:center;margin:20px 0 0">
      Bei Fragen ruf uns gerne an: <a href="tel:${RESTAURANT.phoneLink}" style="color:#c62828">${esc(RESTAURANT.phoneDisplay)}</a>
    </p>`;
}

function hello(order) {
  const name = order.customer && order.customer.name;
  return name ? `Hallo ${esc(name)},` : 'Hallo,';
}

// ── Eingangsbestätigung (sofort nach Bestellung, gesetzlich vorgeschrieben) ──
export function orderReceived(order) {
  const lz = getLieferzeit();
  const typeText = order.type === 'lieferung' ? 'geliefert' : 'fertig zur Abholung';
  return {
    subject: subjectSafe(`🍕 Bestellung ${order.orderNumber} eingegangen – ${RESTAURANT.name}`),
    html: wrap(`<div style="padding:30px">
        <h2 style="margin:0 0 8px;color:#c62828;font-size:24px">Vielen Dank für deine Bestellung!</h2>
        <p style="margin:0 0 24px;color:#666;font-size:15px">${hello(order)} wir haben deine Bestellung erhalten.
          Sobald wir sie angenommen haben, bekommst du eine Bestätigung mit der genauen Zeit.</p>
        <p style="margin:-12px 0 24px;color:#999;font-size:12px">Dies ist eine automatische Eingangsbestätigung. Der Vertrag kommt zustande, wenn wir deine Bestellung annehmen
          (Bestätigung per E-Mail bzw. auf der Status-Seite). Können wir sie nicht annehmen, erstatten wir eine bereits geleistete Online-Zahlung vollständig.</p>
        <div style="background:linear-gradient(135deg,#c62828,#a81f1f);padding:24px;border-radius:12px;margin-bottom:20px;text-align:center;color:white">
          <p style="margin:0;font-size:13px;opacity:0.9;text-transform:uppercase;letter-spacing:1px">⏱️ Voraussichtliche Wartezeit</p>
          <p style="margin:8px 0 4px;font-size:32px;font-weight:bold">${lz.min}–${lz.max} Min</p>
          <p style="margin:0;font-size:14px;opacity:0.95">Deine Bestellung wird voraussichtlich in ${lz.min}–${lz.max} Minuten ${typeText} sein</p>
        </div>
        ${orderNumberBox(order)}
        ${itemsTable(order)}
        ${deliveryBox(order)}
        ${statusButton(order.id)}
        ${helpLine()}
      </div>`),
  };
}

// ── Bestätigung durch das Restaurant (mit gesetzter Zeit) ──
export function orderConfirmed(order, estimatedMinutes) {
  let zeitText;
  if (Number.isInteger(estimatedMinutes) && estimatedMinutes > 0) zeitText = `ca. ${estimatedMinutes} Min`;
  else { const lz = getLieferzeit(); zeitText = `${lz.min}–${lz.max} Min`; }
  const isDelivery = order.type === 'lieferung';
  return {
    subject: subjectSafe(`✅ Bestellung ${order.orderNumber} bestätigt – ${RESTAURANT.name}`),
    html: wrap(`<div style="padding:30px">
        <h2 style="margin:0 0 8px;color:#22c55e;font-size:22px">✅ Bestellung bestätigt!</h2>
        <p style="margin:0 0 24px;color:#666;font-size:15px">${hello(order)} wir haben deine Bestellung angenommen und bereiten sie jetzt zu.
          Diese E-Mail ist deine Vertragsbestätigung – bitte aufbewahren.</p>
        <div style="background:linear-gradient(135deg,#c62828,#a81f1f);padding:24px;border-radius:12px;margin-bottom:20px;text-align:center;color:white">
          <p style="margin:0;font-size:13px;opacity:0.9;text-transform:uppercase;letter-spacing:1px">⏱️ ${isDelivery ? 'Lieferung in' : 'Fertig in'}</p>
          <p style="margin:8px 0 4px;font-size:32px;font-weight:bold">${esc(zeitText)}</p>
          <p style="margin:0;font-size:14px;opacity:0.95">${isDelivery ? 'Wird zu dir geliefert' : 'Bereit zur Abholung'}</p>
        </div>
        ${orderNumberBox(order)}
        ${itemsTable(order)}
        ${deliveryBox(order)}
        ${statusButton(order.id)}
        ${helpLine()}
      </div>`),
  };
}

export function orderReady(order) {
  return {
    subject: subjectSafe(`📦 Deine Bestellung ${order.orderNumber} ist fertig!`),
    html: wrap(`<div style="padding:30px;text-align:center">
        <div style="font-size:80px;line-height:1;margin-bottom:16px">📦</div>
        <h2 style="margin:0 0 8px;color:#5b21b6;font-size:28px">Deine Bestellung ist fertig!</h2>
        <p style="margin:0 0 24px;color:#666;font-size:16px">${hello(order)} deine Bestellung <strong>${esc(order.orderNumber)}</strong> kann jetzt abgeholt werden.</p>
        <div style="background:#f9f6f2;padding:20px;border-radius:10px;margin:20px 0;text-align:left">
          <p style="margin:0 0 4px;font-size:14px;color:#888">📍 Abholadresse:</p>
          <p style="margin:0;font-size:16px;font-weight:bold">${esc(RESTAURANT.name)}<br>${esc(RESTAURANT.street)}<br>${esc(RESTAURANT.city)}</p>
        </div>
        ${statusButton(order.id, '📱 Status ansehen')}
      </div>`),
  };
}

export function orderDelivering(order) {
  return {
    subject: subjectSafe(`🚴 Deine Bestellung ${order.orderNumber} ist unterwegs!`),
    html: wrap(`<div style="padding:30px;text-align:center">
        <div style="font-size:80px;line-height:1;margin-bottom:16px">🚴</div>
        <h2 style="margin:0 0 8px;color:#9d174d;font-size:28px">Dein Essen ist unterwegs!</h2>
        <p style="margin:0 0 24px;color:#666;font-size:16px">${hello(order)} unser Fahrer ist mit deiner Bestellung <strong>${esc(order.orderNumber)}</strong> losgefahren.</p>
        ${statusButton(order.id, '📱 Status verfolgen')}
        ${order.paymentStatus === 'cash' ? '<p style="margin-top:24px;font-size:13px;color:#888">Bitte halte den Betrag in bar bereit.</p>' : ''}
      </div>`),
  };
}

/**
 * @param {object} order
 * @param {string} reason Storno-Grund
 * @param {'refunded'|'refund_pending'|'manual'|'none'} refundState
 */
export function orderCancelled(order, reason, refundState) {
  let refundText = '';
  if (refundState === 'refunded') {
    refundText = `Den online bezahlten Betrag von <strong>${euro(order.total)}</strong> haben wir dir erstattet. Je nach Bank dauert die Gutschrift 5–10 Werktage.`;
  } else if (refundState === 'refund_pending' || refundState === 'manual') {
    refundText = `Den online bezahlten Betrag von <strong>${euro(order.total)}</strong> erstatten wir dir. Du musst dafür nichts tun. Je nach Bank dauert die Gutschrift 5–10 Werktage.`;
  }
  return {
    subject: subjectSafe(`❌ Bestellung ${order.orderNumber} storniert – ${RESTAURANT.name}`),
    html: wrap(`<div style="padding:30px;text-align:center">
        <div style="font-size:60px;line-height:1;margin-bottom:16px">❌</div>
        <h2 style="margin:0 0 8px;color:#991b1b;font-size:24px">Bestellung storniert</h2>
        <p style="margin:0 0 24px;color:#666;font-size:15px">${hello(order)} deine Bestellung <strong>${esc(order.orderNumber)}</strong> wurde leider storniert.</p>
        ${reason ? `<div style="background:#fee2e2;padding:16px;border-radius:8px;margin:20px 0;color:#991b1b;font-size:14px">${esc(reason)}</div>` : ''}
        ${refundText ? `<p style="margin:20px 0;font-size:14px;color:#666">${refundText}</p>` : ''}
        ${helpLine()}
      </div>`),
  };
}

export function testMail() {
  const sample = {
    id: 'TEST', orderNumber: 'TEST-123', type: 'abholung', payment: 'Test', total: 8.5, discount: 0,
    customer: { name: 'Test Kunde' }, items: [{ name: 'Pizza Margherita (28 cm)', qty: 1, price: 8.5 }],
  };
  const m = orderConfirmed(sample, 30);
  return { subject: subjectSafe('🧪 Test-Mail – ' + RESTAURANT.name), html: m.html };
}
