# Break-Organizer

Ein Pausenmanagement-System für Firmen zur Überwachung von Pausenzeiten verschiedener Abteilungen.

## 🎯 Features

✅ Timer für verschiedene Abteilungen (10 Minuten)
✅ Passwort-geschützte Abteilungen
✅ Admin-Bereich mit Master-Passwort
✅ Browser-Benachrichtigungen bei Pausenende
✅ **NEU:** Synchronisierte Timer über alle Benutzer (Backend-Version)
✅ **NEU:** Permanente Passwort-Änderungen (Backend-Version)

---

## 📦 Zwei Versionen verfügbar

### Version 1: Lokale Version (localStorage)
- ✅ Einfach, keine Installation
- ✅ Funktioniert offline
- ❌ Timer nur im eigenen Browser sichtbar
- ❌ Keine Synchronisation zwischen Benutzern

**Dateien:**
- `public/index.html` (Vollversion mit Banner)
- `public/index-test.html` (Testversion ohne Banner)

**Starten:**
```cmd
start.bat
```

### Version 2: Backend-Version (synchronisiert) ⭐ **EMPFOHLEN für Firmen**
- ✅ Timer für ALLE Benutzer sichtbar
- ✅ Synchronisation in Echtzeit
- ✅ Permanente Passwort-Änderungen
- ✅ SQLite-Datenbank
- ⚠️ Benötigt Node.js Backend-Server

**Dateien:**
- `server-backend.js` (Backend-Server)
- `package.json` (Abhängigkeiten)
- `public/index-backend.html` (Frontend für Backend)

**Starten:**
```cmd
# Beim ersten Mal:
npm install

# Dann:
start-backend.bat
```

---

## 🚀 Schnellstart

### Lokale Version (einfach)

1. Doppelklick auf `start.bat`
2. Browser öffnet sich automatisch
3. Abteilung auswählen und Passwort eingeben

### Backend-Version (synchronisiert)

1. Node.js installieren: https://nodejs.org
2. Kommandozeile öffnen:
   ```cmd
   cd C:\Users\thori\Documents\Claude\windsurf\break-timer
   npm install
   start-backend.bat
   ```
3. Browser öffnen: http://localhost:3000

---

## 📖 Anleitungen

### Für IIS (Firmen-Server):
👉 **[IIS-INSTALLATION.md](IIS-INSTALLATION.md)**
- Installation als Windows-Dienst
- Zugriff über Firmennetzwerk
- Persistente Datenbank
- **Empfohlen für Produktivbetrieb**

### Für Render.com (Online-Test):
👉 **[RENDER-DEPLOYMENT-BACKEND.md](RENDER-DEPLOYMENT-BACKEND.md)**
- Kostenlose Test-Deployment
- Online über Internet erreichbar
- Gut für Demonstrationen

### Für Render.com (Statische Version):
👉 **[RENDER-DEPLOYMENT.md](RENDER-DEPLOYMENT.md)**
- Einfache statische Version
- Keine Synchronisation

---

## 🔐 Standard-Passwörter

### Abteilungen:
| Abteilung | Passwort |
|-----------|----------|
| Support | `support-123` |
| Service | `service-123` |
| Auszubildende | `azubi-123` |
| Praktikanten (m/w/d) | `prakti-123` |

### Admin:
| Bereich | Passwort |
|---------|----------|
| Master-Passwort | `master-123` |

⚠️ **Wichtig:** Ändern Sie diese Passwörter nach der Installation im Admin-Bereich!

---

## 📁 Projekt-Struktur

```
break-timer/
├── public/                          # Frontend-Dateien
│   ├── index.html                   # Vollversion (lokal, mit Banner)
│   ├── index-test.html              # Testversion (lokal, ohne Banner)
│   ├── index-backend.html           # Frontend für Backend-Version
│   ├── banner.jpg                   # Banner-Bild (optional)
│   └── alarm.mp3                    # Alarm-Sound (optional)
│
├── server-backend.js                # Node.js Backend-Server
├── package.json                     # NPM-Abhängigkeiten
│
├── start.bat                        # Lokale Version starten (Python)
├── start-backend.bat                # Backend-Version starten (Node.js)
├── server.py                        # Python-Server für lokale Version
│
├── README.md                        # Diese Datei
├── IIS-INSTALLATION.md              # IIS-Installationsanleitung
├── RENDER-DEPLOYMENT.md             # Render-Deployment (statisch)
└── RENDER-DEPLOYMENT-BACKEND.md     # Render-Deployment (Backend)
```

---

## 🔧 Technologie-Stack

### Lokale Version:
- HTML5
- CSS3
- Vanilla JavaScript
- localStorage API
- Browser Notifications API
- Python (für lokalen Server)

### Backend-Version:
- **Frontend:** HTML5, CSS3, JavaScript (Fetch API)
- **Backend:** Node.js + Express
- **Datenbank:** SQLite3
- **Middleware:** CORS

---

## 🎨 Anpassungen

### Timer-Dauer ändern:

**Lokale Version** (`index.html` oder `index-test.html`):
```javascript
// Zeile suchen:
const endTime = Date.now() + (10 * 60 * 1000);
// Ändern zu (z.B. 15 Minuten):
const endTime = Date.now() + (15 * 60 * 1000);
```

**Backend-Version** (`public/index-backend.html`):
```javascript
// Zeile suchen:
const endTime = startTime + (10 * 60 * 1000);
// Ändern zu (z.B. 15 Minuten):
const endTime = startTime + (15 * 60 * 1000);
```

### Neue Abteilung hinzufügen:

**Lokale Version:**
In `index.html` oder `index-test.html`:
```javascript
const departments = {
    'Neue Abteilung': {
        password: toBase64('neues-passwort'),
        color: '#FF5722',
        away: false
    }
};
```

**Backend-Version:**
1. In der Datenbank hinzufügen (Admin-Panel)
2. Oder direkt in `server-backend.js` bei defaultPasswords

### Farben anpassen:

Farben sind als Hex-Codes definiert:
```javascript
color: '#4CAF50'  // Grün
color: '#9C27B0'  // Lila
color: '#FF5722'  // Orange
```

---

## 🐛 Troubleshooting

### Lokale Version

**Problem:** "start.bat" funktioniert nicht
**Lösung:** Python installieren: https://www.python.org

**Problem:** Timer wird nicht angezeigt
**Lösung:** Browser-Konsole öffnen (F12) und Fehler prüfen

**Problem:** Umlaute werden falsch angezeigt
**Lösung:** Datei als UTF-8 speichern

### Backend-Version

**Problem:** "Cannot find module 'express'"
**Lösung:** `npm install` ausführen

**Problem:** "Port 3000 already in use"
**Lösung:** Port in `server-backend.js` ändern oder anderen Prozess beenden

**Problem:** Timer nicht synchronisiert
**Lösung:** Backend läuft? Status oben rechts prüfen (● Online / ● Offline)

**Problem:** Verbindung zum Server fehlgeschlagen
**Lösung:**
1. Backend-Server läuft? (`start-backend.bat`)
2. Firewall blockiert Port 3000?
3. Richtige URL verwendet? (`http://localhost:3000`)

---

## 📊 Vergleich: Lokal vs Backend

| Feature | Lokale Version | Backend-Version |
|---------|----------------|-----------------|
| Setup | ✅ Sehr einfach | ⚠️ Node.js benötigt |
| Timer-Synchronisation | ❌ Nur lokal | ✅ Für alle |
| Passwort-Änderungen | ❌ Temporär | ✅ Permanent |
| Offline-Fähigkeit | ✅ Ja | ❌ Nein |
| Datenbank | ❌ Keine | ✅ SQLite |
| Server | Python (lokal) | Node.js (kann im Netzwerk laufen) |
| Für Einzelnutzer | ✅ Perfekt | ⚠️ Overkill |
| Für Team/Firma | ❌ Ungeeignet | ✅ **Empfohlen** |

---

## 🔒 Sicherheitshinweise

1. **Passwörter sind Base64-kodiert** (nicht verschlüsselt!)
   - Nur als Schutz vor versehentlicher Ansicht
   - NICHT sicher gegen gezielte Angriffe
   - Für interne Nutzung ausreichend

2. **Empfohlene Maßnahmen:**
   - Standard-Passwörter ändern
   - Für öffentlichen Zugriff: HTTPS verwenden
   - Firewall-Regeln konfigurieren (nur Firmennetzwerk)

3. **Datenbank-Backup:**
   ```cmd
   copy break-timer.db backup\break-timer-%date%.db
   ```

---

## 📝 Changelog

### Version 2.0 (Backend-Version)
- ✅ Node.js Backend mit Express
- ✅ SQLite-Datenbank
- ✅ Synchronisierte Timer für alle Benutzer
- ✅ Permanente Passwort-Änderungen
- ✅ REST API
- ✅ IIS-Installationsanleitung

### Version 1.0 (Lokale Version)
- ✅ HTML/JavaScript Single-Page-App
- ✅ localStorage-basiert
- ✅ Passwort-Schutz (Base64)
- ✅ Admin-Panel
- ✅ Timer-Verwaltung
- ✅ Browser-Benachrichtigungen

---

## 📄 Lizenz

Internes Firmen-Tool - Alle Rechte vorbehalten

---

## 🤝 Support

Bei Fragen oder Problemen:
1. README.md lesen (diese Datei)
2. Relevante Installations-Anleitung prüfen
3. Browser-Konsole (F12) für Fehler prüfen
4. Logs prüfen (Backend: Terminal-Ausgabe)
5. IT-Administrator kontaktieren

---

## ✨ Empfehlung

**Für Ihr Unternehmen:**

1. **Lokal testen:**
   - Starten Sie mit `start-backend.bat`
   - Testen Sie mit mehreren Browser-Tabs

2. **Online-Demo (optional):**
   - Deployen Sie auf Render.com (kostenlos)
   - Siehe [RENDER-DEPLOYMENT-BACKEND.md](RENDER-DEPLOYMENT-BACKEND.md)

3. **Produktiv-Deployment:**
   - Installieren Sie auf IIS-Server
   - Siehe [IIS-INSTALLATION.md](IIS-INSTALLATION.md)
   - ✅ **Beste Lösung für Firmen!**

---

Viel Erfolg mit dem Break-Organizer! 🎉
