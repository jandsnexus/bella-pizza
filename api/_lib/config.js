// Zentrale Einstellungen für alle Server-Funktionen.
// Werte können in Vercel unter "Environment Variables" überschrieben werden.

// Öffentliche Firebase-Projektdaten (stehen ohnehin im Browser-Code, sind nicht geheim)
export const FIREBASE_PROJECT_ID = process.env.FIREBASE_PROJECT_ID || 'bella-pizza-78df6';
export const FIREBASE_API_KEY = process.env.FIREBASE_API_KEY || 'AIzaSyCaV_-eu1N608JclSXuYPntouw91Srlk4A';

// Haupt-Domain (für Links in E-Mails)
export const SITE_URL = (process.env.SITE_URL || 'https://bellapizza-baldham.com').replace(/\/+$/, '');

// Wer darf Admin-Aktionen auslösen (Mails an Kunden, Rückerstattungen)?
// In Vercel als ADMIN_EMAILS setzen, mehrere mit Komma trennen.
export function getAdminEmails() {
  const raw = process.env.ADMIN_EMAILS || 'samreensingh500@gmail.com';
  return raw.split(',').map(s => s.trim().toLowerCase()).filter(Boolean);
}

// Absender / Antwort-Adresse der Kunden-Mails
export const MAIL_FROM = process.env.MAIL_FROM || 'Bella Pizza <bestellung@bellapizza-baldham.com>';
export const MAIL_REPLY_TO = process.env.MAIL_REPLY_TO || '1974jassi@gmail.com';

// Restaurant-Stammdaten (für Mails)
export const RESTAURANT = {
  name: 'Bella Pizza',
  owner: 'Jasdeep Singh',
  street: 'Rossinistraße 15',
  city: '85598 Vaterstetten',
  phoneDisplay: '08106 9956022',
  phoneLink: '+4981069956022',
};

// Grenzen für Online-Bestellungen
export const MIN_ONLINE_PAYMENT = 0.5;
export const MAX_ORDER_TOTAL = 1000;
