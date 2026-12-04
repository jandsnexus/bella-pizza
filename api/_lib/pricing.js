// Rechnet den Bestellwert auf dem Server neu aus – mit den Preisen aus der
// Datenbank, NICHT mit den Preisen, die der Browser schickt.
// Die Rechenweise ist exakt dieselbe wie im Warenkorb (index.html).

import { DEFAULT_MENU, PIZZA_EXTRAS, PLZ_ZONES } from './menu-default.js';
import { getDocument } from './firestore.js';
import { HttpError } from './http.js';
import { MAX_ORDER_TOTAL } from './config.js';

export function isPizzaItem(name) {
  const lower = String(name).toLowerCase();
  if (lower.includes('pizzabrot')) return false;
  return lower.includes('pizza');
}

/**
 * Pfand pro Stück: Feld "pfand" am Gericht (im Admin einstellbar), sonst aus
 * der Beschreibung gelesen ("zzgl. Pfand 0,15 €"). Identisch in Shop & Admin.
 */
export function pfandOf(item) {
  if (item && typeof item.pfand === 'number' && item.pfand >= 0 && item.pfand <= 5) return item.pfand;
  const m = /Pfand\s*(\d{1,2}),(\d{2})\s*€/.exec(String(item && item.desc || ''));
  return m ? Number(m[1] + '.' + m[2]) : 0;
}

/** Speisekarte wie im Shop: aus Firebase, sonst Standard-Karte */
export async function loadMenu() {
  const doc = await getDocument('menu/main');
  if (doc && Array.isArray(doc.categories) && doc.categories.length > 0) return doc.categories;
  return DEFAULT_MENU;
}

/** Baut eine Nachschlage-Tabelle: Warenkorb-Name -> { price, mainDish, ageRestricted } */
export function buildPriceIndex(menu) {
  const index = new Map();
  for (const cat of menu || []) {
    for (const item of cat.items || []) {
      const info = { mainDish: !!cat.mainDish, ageRestricted: !!cat.ageRestricted, pfand: pfandOf(item) };
      if (Array.isArray(item.sizes) && item.sizes.length > 0) {
        for (const s of item.sizes) {
          if (typeof s.price === 'number' && s.price >= 0) {
            index.set(`${item.name} (${s.label})`, { ...info, price: s.price });
          }
        }
      } else if (typeof item.price === 'number' && item.price >= 0) {
        index.set(item.name, { ...info, price: item.price });
      }
    }
  }
  return index;
}

function extrasPriceMap() {
  const map = new Map();
  for (const group of Object.values(PIZZA_EXTRAS)) {
    for (const name of group.items) map.set(name, group.price);
  }
  return map;
}

/**
 * @param {object} order  Bestell-Dokument (items, type, customer.plz)
 * @param {Array}  menu   Speisekarte
 * @returns {{subtotal:number, discount:number, pfand:number, total:number, lines:Array, hasAgeRestricted:boolean}}
 */
export function computeOrderTotal(order, menu) {
  const items = order && order.items;
  if (!Array.isArray(items) || items.length === 0) throw new HttpError(400, 'Der Warenkorb ist leer.');
  if (items.length > 100) throw new HttpError(400, 'Zu viele Positionen in der Bestellung.');

  const index = buildPriceIndex(menu);
  const extrasMap = extrasPriceMap();
  const isDelivery = order.type === 'lieferung';
  if (!isDelivery && order.type !== 'abholung') throw new HttpError(400, 'Ungültige Bestellart.');

  let subtotal = 0, discountable = 0, pfandTotal = 0, hasAgeRestricted = false;
  const lines = [];

  for (const it of items) {
    const name = typeof it?.name === 'string' ? it.name : '';
    const qty = it?.qty;
    if (!Number.isInteger(qty) || qty < 1 || qty > 99) throw new HttpError(400, `Ungültige Menge bei „${name}“.`);
    const entry = index.get(name);
    if (!entry) {
      throw new HttpError(409, `„${name}“ ist nicht mehr auf der Speisekarte. Bitte Seite neu laden.`, { code: 'menu_changed' });
    }

    let extrasSum = 0;
    const extras = Array.isArray(it.extras) ? it.extras : [];
    if (extras.length > 0) {
      if (!isPizzaItem(name)) throw new HttpError(400, `Extras sind bei „${name}“ nicht möglich.`);
      const seen = new Set();
      for (const ex of extras) {
        const exName = ex && ex.name;
        if (!extrasMap.has(exName) || seen.has(exName)) throw new HttpError(400, `Ungültiges Extra bei „${name}“.`);
        seen.add(exName);
        extrasSum += extrasMap.get(exName);
      }
    }

    const unit = entry.price + extrasSum;
    const line = unit * qty;
    subtotal += line;
    if (entry.mainDish) discountable += line;
    pfandTotal += entry.pfand * qty;
    if (entry.ageRestricted) hasAgeRestricted = true;
    lines.push({ name, qty, unit, pfand: entry.pfand, extras: extras.map(e => e.name) });
  }

  const discount = isDelivery ? 0 : discountable * 0.10;
  const goods = subtotal - discount;          // Warenwert (zählt für den Mindestbestellwert)
  const total = goods + pfandTotal;           // Pfand wird separat ausgewiesen und kommt dazu

  if (total > MAX_ORDER_TOTAL) throw new HttpError(400, 'Bestellsumme zu hoch (max. 1.000 €). Bitte ruf uns an: 08106 9956022');

  if (isDelivery) {
    const plz = String(order.customer?.plz || '');
    const zone = PLZ_ZONES[plz];
    if (!zone) throw new HttpError(400, 'Diese PLZ liegt nicht in unserem Liefergebiet.');
    if (goods < zone[1] - 0.005) throw new HttpError(400, `Mindestbestellwert für ${zone[0]}: ${zone[1]},00 €`);
  }

  return { subtotal, discount, pfand: pfandTotal, total, lines, hasAgeRestricted };
}
