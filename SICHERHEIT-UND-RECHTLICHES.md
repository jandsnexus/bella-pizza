# Update Dezember 2026 (2) – Rechtliches

- **Kundeninformationen** (`kundeninformationen.html`, Art. 246a/246c EGBGB): Schritte bis zum Vertragsschluss, Korrektur von Eingabefehlern, Speicherung des Vertragstextes, Vertragssprache, Zahlung, Lieferung, Pfand, kein Widerrufsrecht, Mängelhaftung. Verlinkt über dem Bestellknopf, im Footer und in jeder Mail. ⚠️ Liefergebiet/Mindestbestellwert dort von Hand pflegen, wenn sich die PLZ-Liste ändert.
- **Mails:** Eingangsmail stellt klar, dass sie noch keine Annahme ist; Bestätigungsmail ist die Vertragsbestätigung.
- **Pfand wird jetzt wirklich berechnet** und separat ausgewiesen (Warenkorb, Mail, Status, Dashboard, Bon). Betrag pro Getränk im Admin unter „Preise & Allergene“ → „Pfand je Stück“. Mindestbestellwert zählt ohne Pfand. ⚠️ Beträge prüfen: Einweg-Flaschen/Dosen = 0,25 € (gesetzlich), Mehrweg = laut Lieferant.
- **Datenschutz:** Hinweis auf Pflichtangaben (Art. 13 Abs. 2 lit. e DSGVO), Stripe-Abgleich ergänzt, Speicherort neutral formuliert (bis der Firestore-Standort geprüft ist).
- **Admin heißt „Bestellsystem“ statt „Kassensystem“, der Bon „Bestellbeleg“.** Ob das Dashboard steuerlich als Kasse gilt (TSE), muss der Steuerberater klären.

---

# Update Dezember 2026 – Fehlerbehebungen

- **Bezahlt, aber unsichtbar – behoben.** Kommt ein Kunde nach der Online-Zahlung nicht auf die Seite zurück, fragt das Dashboard jetzt jede Minute selbst bei Stripe nach (`api/find-payment.js`). Bezahlte Bestellungen springen auf „Neu“ (mit Alarm), der Kunde bekommt seine Eingangsmail. Storniert wird nur noch, wenn Stripe eindeutig „nicht bezahlt“ meldet. Auch der Storno-Knopf prüft vorher bei Stripe.
- **Preis-Editor für Pizzen/Pizzabrot:** Jede Größe (28 cm, 32 cm, Familie) hat jetzt ein eigenes Preisfeld. Vorher wurde nur der „ab“-Preis geändert, berechnet wurde aber der alte. Familie leer lassen = nur telefonisch.
- **Alter Warenkorb:** Wird automatisch an die aktuelle Speisekarte angepasst (Preise, entfernte Gerichte). Vorher hing die Online-Zahlung in einer Schleife „Preise geändert“.
- **Öffnungszeiten werden eingehalten:** Bestellen geht nur, wenn geöffnet ist, oder als Vorbestellung für später am selben Tag. Die Zeitauswahl passt sich an die Öffnungszeiten an (auch über Mitternacht, z. B. 17:00–01:00). Gerechnet wird immer in deutscher Zeit.
- **Preisprüfung im Dashboard:** Jede Bestellung wird mit der Speisekarte nachgerechnet. Bei Abweichung erscheint „⚠️ Preis prüfen“ und auf dem Bon „PREIS LAUT KARTE“.
- **Bon:** MwSt. wird jetzt ausgewiesen (Speisen 7 %, Getränke 19 %). ⚠️ Vom Steuerberater bestätigen lassen, v. a. Lassi (Milchgetränk – evtl. 7 %).
- Kleinere Fehler: Bestellknopf hing nach „Zurück“ von Stripe, Zahlungsprüfung wurde nach Netzfehler nicht wiederholt, „Ort“ war nicht wirklich Pflicht, Lieferzeit-Angaben widersprüchlich, interne Storno-Gründe waren für Kunden sichtbar.

---

# Bella Pizza – Update Sicherheit & Rechtliches (November 2026)

## Was geändert wurde

### Sicherheit
- **Preis kommt nicht mehr aus dem Browser.** `api/create-checkout.js` liest die Bestellung aus Firebase und rechnet den Betrag mit der aktuellen Speisekarte selbst aus. Bei Abweichung wird abgebrochen.
- **Mail-Endpunkt abgesichert.** `api/send-email.js` nimmt nur noch eine Bestell-ID an, Empfänger und Inhalt kommen aus der Datenbank. Alle Mails außer der Eingangsbestätigung darf nur der eingeloggte Admin auslösen (Login-Token wird geprüft).
- **Kundeneingaben werden überall escaped** (Mails, Admin-Dashboard, Status-Seite). Vorher konnte man über Name, Anmerkung oder Status-Link Code einschleusen.
- **Status-Seite** lädt Bestellungen nur noch über die geheime, zufällige ID (nicht mehr über die erratbare Bestellnummer) und zeigt jetzt den echten Status sowie die vom Restaurant gesetzte Zeit.
- **Zahlungs-Gegenprüfung im Admin:** Jede online bezahlte Bestellung wird bei Stripe gegengeprüft (Zahlung und Betrag). Wenn etwas nicht stimmt, erscheint eine rote Warnung.
- **Bestellnummern sind zufällig** (`BP-7KQ2MX`). Früher waren es die letzten 6 Ziffern der Uhrzeit, dadurch waren Doppelte möglich.
- **Rückerstattung automatisch:** Beim Stornieren einer online bezahlten Bestellung wird der Betrag über Stripe erstattet (`api/refund.js`).
- **Keine doppelten Mails** (Idempotenz-Schlüssel bei Resend), plus ein automatischer zweiter Versuch bei kurzen Störungen.
- **Zeitzone & Feiertage:** Der Server rechnet jetzt in deutscher Zeit, die bayerischen Feiertage werden für jedes Jahr automatisch berechnet.
- **Admin-Fehler behoben:**
  - Online bezahlte Bestellungen lösten keinen Sofort-Alarm aus, jetzt schon.
  - Die Artikelpreise in der Detailansicht waren ohne Extras, jetzt mit Extras.
  - Leere oder negative Preise lassen sich nicht mehr speichern.

### Rechtliches
- Bestellknopf heißt jetzt **„Zahlungspflichtig bestellen“** (§ 312j BGB).
- **Pflichtangaben direkt über dem Knopf:**
  - Preise inkl. MwSt.
  - Lieferkosten
  - Zahlart und Lieferzeit
  - Hinweis „kein Widerrufsrecht“
  - Links zu Datenschutz und Impressum
- **Eingangsbestätigung per Mail sofort nach der Bestellung** (§ 312i BGB).
- **Erzwungene „Einwilligung“ entfernt** und durch einen Datenschutz-Hinweis ersetzt.
- **Alters-Häkchen bei Bier/Wein**, dazu der Hinweis „🔞 Ausweis prüfen“ im Admin und auf dem Bon.
- **Erfundene Bewertung „4.2 · 128 Bewertungen“ entfernt.**
- **Zahlart-Text korrigiert:** „Online bezahlen“ statt „EC-Karte“.
- **Allergene & Zusatzstoffe:**
  - Legende im Shop
  - Feld pro Gericht im Admin (Reiter „Preise & Allergene“)
  - Anzeige unter jedem Gericht
- **Impressum:** Link zur abgeschalteten EU-Streitschlichtungsplattform entfernt.
- **Datenschutzerklärung an den echten Code angepasst:**
  - Resend, Unsplash, Google-Code, PayPal und Warenkorb-Speicher ergänzt
  - TDDDG statt TTDSG
  - 8 Jahre Aufbewahrung statt 10
- **„Aufräumen“ im Admin löscht nicht mehr, sondern blendet nur aus** (Aufbewahrungspflicht).

---

## ⚠️ Was ihr selbst machen müsst (in dieser Reihenfolge)

### 1. Firebase-Regeln einspielen (WICHTIGSTER PUNKT)
1. Öffne die Firebase Console, dann Projekt **bella-pizza-78df6** → **Firestore Database** → **Regeln**.
2. Kopiere die alten Regeln vorher in eine Notiz (als Backup).
3. Ersetze den Inhalt durch die Datei `firestore.rules` aus diesem Repository.
4. Trage in `isAdmin()` **genau die E-Mail(s)** ein, mit denen ihr euch im Dashboard anmeldet. Ihr findet sie unter Firebase → **Authentication** → **Nutzer**.
5. Klicke auf **Veröffentlichen**.

### 2. Fremde Registrierung abschalten
- Gehe zu Firebase → **Authentication** → **Einstellungen** → **Nutzeraktionen** und deaktiviere **„Registrierung (Erstellen) aktivieren“**.
- Sonst kann sich jeder ein Konto anlegen.

### 3. Vercel: Admin-E-Mail(s)
- Wenn ihr euch **nicht** mit `singhsamreen500@gmail.com` anmeldet, oder mit mehreren Konten:
  - Gehe zu Vercel → Projekt → **Settings → Environment Variables** und lege `ADMIN_EMAILS` an.
  - Mehrere E-Mails trennt ihr mit Komma.
- Danach **Redeploy**.

### 4. Nach dem Livegang: Admin-Seite auf dem iPad neu laden
- Die alte Version im Speicher des iPads passt nicht mehr zu den neuen Server-Funktionen.
- Also die Seite einmal komplett schließen und neu öffnen.

### 5. Allergene eintragen
- Im Admin unter **„Preise & Allergene“** bei jedem Gericht die Kennzeichnung eintragen (z. B. `A, G, 3`).
- Bei Gerichten ohne Allergene ein `–` eintragen.
- Solange etwas fehlt, zeigt der Shop einen gelben Hinweis.
- **Die Angaben muss das Restaurant liefern**, sie kommen von den Rezepten bzw. Lieferanten.

### 6. Stripe: verzögerte Zahlarten ausschalten
- Gehe zu Stripe → **Einstellungen → Zahlungsmethoden**.
- Schalte **SEPA-Lastschrift** und andere Zahlarten aus, die erst Tage später bestätigt werden.
- Die Seite kann solche Zahlungen nicht nachträglich erkennen.

### 7. Resend-Limit beachten
- Pro Bestellung gehen jetzt bis zu 2 Mails raus: Eingangsbestätigung und Bestätigung mit Zeit.
- Der Gratis-Tarif erlaubt 100 Mails pro Tag, das reicht für etwa 50 Bestellungen am Tag.
- Bei mehr Bestellungen braucht ihr den Pro-Tarif.

---

## Testliste vor dem Livegang (auf der Vercel-Vorschau)
1. Barbestellung mit eigener E-Mail aufgeben: Eingangsmail kommt an.
2. Im Admin bestätigen: Mail mit Zeit kommt an, und die Status-Seite zeigt „bestätigt“ und die Uhrzeit.
3. Online-Zahlung mit kleinem Betrag:
   - Nach der Zahlung zeigt der Admin „von Stripe bestätigt“.
   - Bestellung stornieren: Das Geld wird erstattet, und die Storno-Mail kommt an.
4. Bier in den Warenkorb legen: Das Alters-Häkchen erscheint.
5. Im Admin den Button „📧 Email-Test“ drücken.

## Noch offen (braucht Entscheidung oder Zugangsdaten)
- **Stripe-Webhook mit Firebase-Dienstkonto:** Dann setzt nur noch der Server „bezahlt“, nicht mehr der Browser.
- **Steuerberater:** Gilt das Dashboard als Kasse (TSE)? Werden Barzahlungen in einer zertifizierten Kasse gebucht?
- **Pfand bei Säften:** Entweder im Warenkorb berechnen, oder den Text entfernen.
- **Titelbild:** Selbst hosten statt von Unsplash laden. Dann kann der Unsplash-Abschnitt aus dem Datenschutz raus.
- **AGB:** Optional, z. B. über ein Rechtstexte-Paket.
- **Firebase:**
  - Auftragsverarbeitungs-Vertrag bestätigen (Projekt-Einstellungen → Datenschutz).
  - Den Speicherort der Datenbank prüfen (EU?).
