// Datum/Uhrzeit immer in deutscher Zeit (Vercel-Server laufen in UTC!)
// und bayerische Feiertage automatisch für jedes Jahr berechnet.

const TZ = 'Europe/Berlin';

/** { y, m, d, weekday } in deutscher Zeit; weekday 0 = Sonntag */
export function berlinParts(date = new Date()) {
  const fmt = new Intl.DateTimeFormat('en-GB', {
    timeZone: TZ, year: 'numeric', month: '2-digit', day: '2-digit', weekday: 'short',
  });
  const p = Object.fromEntries(fmt.formatToParts(date).map(x => [x.type, x.value]));
  const weekday = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(p.weekday);
  return { y: Number(p.year), m: Number(p.month), d: Number(p.day), weekday };
}

function iso(y, m, d) {
  return `${y}-${String(m).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
}

// Ostersonntag (Gauß / anonymer gregorianischer Algorithmus)
export function easterSunday(y) {
  const a = y % 19, b = Math.floor(y / 100), c = y % 100;
  const d = Math.floor(b / 4), e = b % 4, f = Math.floor((b + 8) / 25);
  const g = Math.floor((b - f + 1) / 3), h = (19 * a + b - d - g + 15) % 30;
  const i = Math.floor(c / 4), k = c % 4, l = (32 + 2 * e + 2 * i - h - k) % 7;
  const m = Math.floor((a + 11 * h + 22 * l) / 451);
  const month = Math.floor((h + l - 7 * m + 114) / 31);
  const day = ((h + l - 7 * m + 114) % 31) + 1;
  return { m: month, d: day };
}

function addDays(y, m, d, n) {
  const t = new Date(Date.UTC(y, m - 1, d + n));
  return iso(t.getUTCFullYear(), t.getUTCMonth() + 1, t.getUTCDate());
}

/** Feiertage Bayern (inkl. Mariä Himmelfahrt) als Liste 'YYYY-MM-DD' */
export function bavarianHolidays(y) {
  const e = easterSunday(y);
  return [
    iso(y, 1, 1), iso(y, 1, 6),
    addDays(y, e.m, e.d, -2),  // Karfreitag
    addDays(y, e.m, e.d, 1),   // Ostermontag
    iso(y, 5, 1),
    addDays(y, e.m, e.d, 39),  // Christi Himmelfahrt
    addDays(y, e.m, e.d, 50),  // Pfingstmontag
    addDays(y, e.m, e.d, 60),  // Fronleichnam
    iso(y, 8, 15), iso(y, 10, 3), iso(y, 11, 1), iso(y, 12, 25), iso(y, 12, 26),
  ].sort();
}

/** Standard-Wartezeit: Sonntag/Feiertag 45–60 Min, sonst 30–45 Min */
export function getLieferzeit(date = new Date()) {
  const p = berlinParts(date);
  const isHoliday = bavarianHolidays(p.y).includes(iso(p.y, p.m, p.d));
  if (p.weekday === 0 || isHoliday) return { min: 45, max: 60 };
  return { min: 30, max: 45 };
}
