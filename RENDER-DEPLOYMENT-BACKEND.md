# Break-Organizer mit Backend auf Render.com deployen

Diese Anleitung zeigt, wie Sie die **synchronisierte Version** mit Backend auf Render.com deployen.

## Wichtiger Unterschied

| Feature | Statische Version | Backend Version |
|---------|-------------------|-----------------|
| Synchronisation | ❌ Nur lokal | ✅ Für alle Benutzer |
| Server | ❌ Nicht nötig | ✅ Node.js Backend |
| Datenbank | ❌ Keine | ✅ SQLite |
| Render Service | Static Site | **Web Service** |
| Kosten | Kostenlos | Kostenlos (mit Einschränkungen) |

---

## Voraussetzungen

- GitHub Account
- Render.com Account
- Git installiert

---

## Schritt-für-Schritt Anleitung

### 1. Code vorbereiten

Stellen Sie sicher, dass folgende Dateien in Ihrem Projekt vorhanden sind:

```
break-timer/
├── server-backend.js
├── package.json
├── public/
│   └── index-backend.html
```

### 2. index-backend.html zu index.html kopieren

**Wichtig:** Render benötigt `index.html` als Hauptdatei!

```cmd
cd C:\Users\thori\Documents\Claude\windsurf\break-timer\public
copy index-backend.html index.html
```

### 3. Zu GitHub pushen

Falls noch nicht geschehen:

```cmd
cd C:\Users\thori\Documents\Claude\windsurf\break-timer

git add .
git commit -m "Add backend version with synchronized timers"
git push
```

Falls Sie ein neues Repository erstellen:

```cmd
# GitHub Repository erstellen: break-organizer-backend
git init
git add .
git commit -m "Initial commit - Backend version"
git remote add origin https://github.com/USERNAME/break-organizer-backend.git
git branch -M main
git push -u origin main
```

---

## Render Deployment

### 4. Web Service erstellen (NICHT Static Site!)

1. Bei Render einloggen: https://render.com
2. Klicken Sie auf **"New +"** → **"Web Service"** (WICHTIG: Nicht "Static Site"!)
3. Repository verbinden:
   - **Connect a repository**
   - Wählen Sie Ihr Repository: `break-organizer-backend`
   - Klicken Sie **"Connect"**

### 5. Service konfigurieren

Füllen Sie die Felder aus:

- **Name:** `break-organizer-backend`
- **Branch:** `main`
- **Root Directory:** (leer lassen)
- **Runtime:** `Node`
- **Build Command:** `npm install`
- **Start Command:** `node server-backend.js`
- **Instance Type:** `Free`

### 6. Umgebungsvariablen (optional)

Falls Sie den Port anpassen möchten:

- Klicken Sie auf **"Advanced"**
- **Add Environment Variable:**
  - Key: `PORT`
  - Value: `10000` (Render verwendet standardmäßig Port 10000)

**Hinweis:** Render setzt automatisch die PORT-Variable, Sie müssen dies normalerweise nicht tun.

### 7. Deploy starten

1. Klicken Sie auf **"Create Web Service"**
2. Warten Sie 3-5 Minuten
3. Render:
   - Installiert Node.js
   - Führt `npm install` aus
   - Startet `node server-backend.js`
   - Erstellt automatisch die SQLite-Datenbank

### 8. URL aufrufen

Nach erfolgreichem Deployment:
```
https://break-organizer-backend.onrender.com
```

---

## Wichtige Hinweise zu Render Free Tier

### ⚠️ Free Tier Einschränkungen:

1. **Server schläft nach 15 Minuten Inaktivität**
   - Beim nächsten Zugriff dauert es ~30 Sekunden, bis der Server aufwacht
   - Timer können während des "Schlafens" auslaufen

2. **Datenbank wird bei jedem Deployment zurückgesetzt**
   - Alle Passwortänderungen gehen verloren
   - Alle aktiven Timer gehen verloren
   - Standard-Passwörter werden wiederhergestellt

3. **750 Stunden pro Monat kostenlos**
   - Bei dauerhaftem Betrieb (24/7) = ~720 Stunden/Monat ✅ OK
   - Mehrere Services = gemeinsames Limit

### 💡 Lösungen:

#### Für Testversion:
- ✅ Akzeptabel für Tests und Demonstrationen
- ✅ Kostenlos
- ❌ Nicht für Produktivbetrieb geeignet

#### Für Produktivbetrieb:
1. **Render Paid Plan:**
   - $7/Monat für "Starter" Plan
   - Server schläft nicht
   - Persistente Datenbank mit PostgreSQL möglich

2. **Eigener Server (IIS):**
   - Siehe [IIS-INSTALLATION.md](IIS-INSTALLATION.md)
   - Volle Kontrolle
   - Keine Einschränkungen
   - Empfohlen für Firmenumgebung!

---

## Persistente Datenbank (Paid Plan)

Falls Sie den Paid Plan nutzen und eine persistente Datenbank möchten:

### Option 1: Render PostgreSQL (empfohlen für Render)

1. **PostgreSQL Datenbank erstellen:**
   - Render Dashboard → **New +** → **PostgreSQL**
   - Name: `break-organizer-db`
   - Plan auswählen
   - **Create Database**

2. **Backend-Code anpassen:**
   Ersetzen Sie SQLite durch PostgreSQL (benötigt Code-Änderungen)

### Option 2: SQLite mit persistentem Volume (Render Paid)

1. In Render Dashboard:
   - Service Settings → **Disks**
   - **Add Disk**
   - Name: `break-organizer-data`
   - Mount Path: `/app/data`
   - Size: 1 GB

2. **server-backend.js anpassen:**
```javascript
// Zeile ändern:
const db = new sqlite3.Database('./break-timer.db', (err) => {
// zu:
const db = new sqlite3.Database('/app/data/break-timer.db', (err) => {
```

---

## Updates deployen

Änderungen werden automatisch deployed nach jedem Git-Push:

```cmd
cd C:\Users\thori\Documents\Claude\windsurf\break-timer

git add .
git commit -m "Beschreibung der Änderung"
git push
```

Render deployed automatisch innerhalb von 2-3 Minuten!

---

## Logs anzeigen

Bei Problemen:

1. Render Dashboard öffnen
2. Ihr Service auswählen
3. **Logs** Tab öffnen
4. Fehler prüfen

Typische Logs:
```
Installing dependencies...
npm install
Starting service...
Connected to SQLite database
Default passwords inserted
Server running on http://0.0.0.0:10000
Break-Timer Backend is ready!
```

---

## Troubleshooting

### Problem: "Application failed to respond"

**Ursache:** Server startet nicht richtig

**Lösung:**
1. Logs prüfen
2. Sicherstellen, dass `package.json` korrekt ist
3. Sicherstellen, dass `server-backend.js` Port aus `process.env.PORT` liest

### Problem: "Module not found"

**Ursache:** Abhängigkeiten fehlen

**Lösung:**
```json
// package.json prüfen
"dependencies": {
  "express": "^4.18.2",
  "sqlite3": "^5.1.6",
  "cors": "^2.8.5"
}
```

### Problem: Timer verschwinden nach Neustart

**Ursache:** SQLite-Datenbank ist nicht persistent (Free Tier)

**Lösung:**
- Für Tests: Akzeptieren, dass Daten verloren gehen
- Für Produktion: Paid Plan mit persistentem Disk oder eigener Server

### Problem: "This site can't be reached"

**Ursache:** Server ist im "Schlafmodus" (Free Tier)

**Lösung:**
- 30 Sekunden warten
- Seite neu laden
- Upgrade auf Paid Plan für 24/7 Verfügbarkeit

---

## Vergleich: Render vs IIS

| Feature | Render Free | Render Paid | IIS (Firmen-Server) |
|---------|-------------|-------------|---------------------|
| Kosten | Kostenlos | $7/Monat | Server vorhanden |
| Setup | Sehr einfach | Sehr einfach | Mittel |
| Persistente DB | ❌ | ✅ | ✅ |
| 24/7 Online | ❌ (schläft) | ✅ | ✅ |
| Geschwindigkeit | Langsam | Schnell | Sehr schnell (LAN) |
| Datenschutz | USA | USA | ✅ Firmenintern |
| Empfehlung | Nur Tests | OK für kleine Teams | ✅ **Empfohlen für Firma** |

---

## Empfehlung für Ihr Unternehmen

### Für Tests und Demonstration:
✅ **Render Free Tier** (diese Anleitung)
- Schnell deployed
- Kostenlos
- Gut zum Testen

### Für Produktivbetrieb:
✅ **IIS auf Firmen-Server** (siehe [IIS-INSTALLATION.md](IIS-INSTALLATION.md))
- Datenschutz (alles bleibt im Firmennetzwerk)
- Keine Einschränkungen
- Schneller Zugriff im LAN
- Volle Kontrolle
- Keine monatlichen Kosten

---

## Standard-Passwörter (auch für Render)

- **Support:** support-123
- **Service:** service-123
- **Auszubildende:** azubi-123
- **Praktikanten (m/w/d):** prakti-123
- **Master-Passwort:** master-123

⚠️ **Bei Render Free:** Passwortänderungen gehen bei jedem Deployment verloren!

⚠️ **Bei Render Paid mit persistent disk:** Passwortänderungen bleiben erhalten!

---

## Zusammenfassung

Sie haben jetzt zwei Optionen:

1. **Render (für Tests):**
   - Schnell deployed
   - Kostenlos
   - Einschränkungen beachten
   - Gut für Demonstrations-Zwecke

2. **IIS (für Produktion):**
   - Firmenintern
   - Keine Einschränkungen
   - Empfohlen für dauerhaften Einsatz
   - Siehe [IIS-INSTALLATION.md](IIS-INSTALLATION.md)

Bei Fragen: Prüfen Sie die Logs auf Render oder kontaktieren Sie Ihren IT-Administrator für die IIS-Installation.
