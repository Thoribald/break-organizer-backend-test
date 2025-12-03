# Break-Organizer mit Backend auf IIS installieren

Diese Anleitung zeigt Ihnen, wie Sie den Break-Organizer mit synchronisierten Timern auf einem Windows-Server mit IIS installieren.

## Übersicht

Mit dieser Installation werden alle Timer **für alle Benutzer synchronisiert**:
- ✅ Wenn Mitarbeiter A auf Pause geht, sehen **ALLE** Mitarbeiter den Timer
- ✅ Timer werden in einer Datenbank gespeichert
- ✅ Admin-Passwortänderungen sind **permanent** für alle gültig
- ✅ Funktioniert im Firmennetzwerk

---

## Voraussetzungen

- Windows Server mit IIS installiert
- Node.js installiert (Download: https://nodejs.org)
- Administrator-Rechte auf dem Server

---

## Installation - Schritt für Schritt

### 1. Node.js installieren

1. Laden Sie Node.js herunter: https://nodejs.org (LTS Version empfohlen)
2. Installieren Sie Node.js mit Standard-Einstellungen
3. Überprüfen Sie die Installation:
   ```cmd
   node --version
   npm --version
   ```

### 2. Break-Organizer Dateien auf Server kopieren

Kopieren Sie den gesamten Ordner auf Ihren Server, z.B.:
```
C:\inetpub\break-organizer\
```

Benötigte Dateien:
```
C:\inetpub\break-organizer\
├── server-backend.js
├── package.json
├── public\
│   ├── index-backend.html
│   ├── banner.jpg (optional)
│   └── alarm.mp3 (optional)
```

### 3. Node.js Pakete installieren

Öffnen Sie CMD als Administrator:

```cmd
cd C:\inetpub\break-organizer
npm install
```

Dies installiert:
- express (Webserver)
- sqlite3 (Datenbank)
- cors (Cross-Origin Support)

### 4. Backend-Server testen

Starten Sie den Server testweise:

```cmd
cd C:\inetpub\break-organizer
node server-backend.js
```

Sie sollten sehen:
```
Connected to SQLite database
Default passwords inserted
Server running on http://localhost:3000
Break-Timer Backend is ready!
```

Öffnen Sie im Browser: `http://localhost:3000`

**Wichtig:** Aktuell läuft die Datei `index-backend.html` noch nicht automatisch.

### 5. index-backend.html als Hauptdatei einrichten

```cmd
cd C:\inetpub\break-organizer\public
copy index-backend.html index.html
```

Oder umbenennen Sie `index-backend.html` zu `index.html`.

### 6. Backend als Windows-Dienst einrichten

Damit der Server dauerhaft läuft, installieren wir ihn als Windows-Dienst.

#### Option A: Mit PM2 (empfohlen)

1. PM2 global installieren:
   ```cmd
   npm install -g pm2
   npm install -g pm2-windows-service
   ```

2. PM2 als Windows-Dienst einrichten:
   ```cmd
   pm2-service-install
   ```

   Bei den Fragen:
   - PM2_SERVICE_NAME: `BreakOrganizerBackend`
   - Press any key to continue...

3. Backend-Server zu PM2 hinzufügen:
   ```cmd
   cd C:\inetpub\break-organizer
   pm2 start server-backend.js --name break-organizer
   pm2 save
   ```

4. Dienst-Status prüfen:
   ```cmd
   pm2 list
   pm2 logs break-organizer
   ```

Der Server startet jetzt automatisch bei jedem Windows-Neustart!

#### Option B: Mit NSSM (Alternative)

1. NSSM herunterladen: https://nssm.cc/download
2. NSSM entpacken nach `C:\nssm`
3. CMD als Administrator öffnen:
   ```cmd
   cd C:\nssm\win64
   nssm install BreakOrganizer
   ```

4. Im NSSM-Fenster:
   - **Path:** `C:\Program Files\nodejs\node.exe`
   - **Startup directory:** `C:\inetpub\break-organizer`
   - **Arguments:** `server-backend.js`
   - Klicken Sie auf **Install service**

5. Dienst starten:
   ```cmd
   nssm start BreakOrganizer
   ```

### 7. IIS Reverse Proxy einrichten (optional)

Falls Sie die Anwendung über IIS Port 80/443 bereitstellen möchten:

1. **URL Rewrite Modul installieren:**
   Download: https://www.iis.net/downloads/microsoft/url-rewrite

2. **Neue IIS Website erstellen:**
   - IIS Manager öffnen
   - Rechtsklick auf **Sites** → **Add Website**
   - **Site name:** BreakOrganizer
   - **Physical path:** `C:\inetpub\break-organizer\public`
   - **Binding:** Port 80 (oder andere)

3. **web.config im public Ordner erstellen:**

```xml
<?xml version="1.0" encoding="UTF-8"?>
<configuration>
    <system.webServer>
        <rewrite>
            <rules>
                <rule name="ReverseProxyInboundRule1" stopProcessing="true">
                    <match url="api/(.*)" />
                    <action type="Rewrite" url="http://localhost:3000/api/{R:1}" />
                </rule>
            </rules>
        </rewrite>
    </system.webServer>
</configuration>
```

4. **Application Request Routing (ARR) aktivieren:**
   - IIS Manager → Server → Application Request Routing Cache
   - Server Proxy Settings → Enable proxy
   - Apply

### 8. Firewall-Regeln (nur bei direktem Port-Zugriff)

Falls Sie direkt auf Port 3000 zugreifen möchten:

```cmd
netsh advfirewall firewall add rule name="Break-Organizer Backend" dir=in action=allow protocol=TCP localport=3000
```

---

## Zugriff auf die Anwendung

### Lokaler Zugriff auf dem Server:
```
http://localhost:3000
```

### Zugriff aus dem Netzwerk:
```
http://SERVER-IP:3000
```
Oder falls IIS Reverse Proxy:
```
http://SERVER-IP
```

### Zugriff mit Hostname:
```
http://servername.firma.local:3000
```

---

## Standard-Passwörter

### Abteilungen:
- **Support:** support-123
- **Service:** service-123
- **Auszubildende:** azubi-123
- **Praktikanten (m/w/d):** prakti-123

### Admin:
- **Master-Passwort:** master-123

**WICHTIG:** Ändern Sie diese Passwörter nach der Installation im Admin-Bereich!

---

## Datenbank-Verwaltung

Die Datenbank befindet sich hier:
```
C:\inetpub\break-organizer\break-timer.db
```

### Datenbank zurücksetzen:
```cmd
cd C:\inetpub\break-organizer
del break-timer.db
node server-backend.js
```

Beim nächsten Start werden die Standard-Passwörter neu erstellt.

### Datenbank-Backup erstellen:
```cmd
copy C:\inetpub\break-organizer\break-timer.db C:\backups\break-timer-backup.db
```

---

## Wartung und Troubleshooting

### Server-Status prüfen (PM2):
```cmd
pm2 list
pm2 logs break-organizer
```

### Server neustarten (PM2):
```cmd
pm2 restart break-organizer
```

### Server-Status prüfen (NSSM):
```cmd
nssm status BreakOrganizer
```

### Server neustarten (NSSM):
```cmd
nssm restart BreakOrganizer
```

### Logs anzeigen:
Die Logs werden in der Konsole ausgegeben. Bei PM2:
```cmd
pm2 logs break-organizer --lines 100
```

### Häufige Probleme:

**Problem: "Cannot find module 'express'"**
- Lösung: `npm install` im Projektordner ausführen

**Problem: "Port 3000 already in use"**
- Lösung: Port in `server-backend.js` ändern oder anderen Prozess beenden

**Problem: "Connection refused" im Browser**
- Prüfen Sie: Läuft der Backend-Server? (`pm2 list`)
- Prüfen Sie: Firewall blockiert Port 3000?
- Prüfen Sie: Richtige IP-Adresse verwendet?

**Problem: Timer werden nicht synchronisiert**
- Prüfen Sie: Verbindungsstatus oben rechts (● Online / ● Offline)
- Prüfen Sie: Browser-Konsole für Fehlermeldungen (F12)
- Prüfen Sie: Backend-Logs für Fehler

---

## Unterschied zur lokalen Version

| Feature | Lokale Version (localStorage) | Backend Version (synchronisiert) |
|---------|-------------------------------|----------------------------------|
| Timer-Synchronisation | ❌ Nur im eigenen Browser | ✅ Für alle Benutzer |
| Passwort-Änderungen | ❌ Nur temporär | ✅ Permanent |
| Server benötigt | ❌ Nein | ✅ Ja (Node.js) |
| Datenbank | ❌ Keine | ✅ SQLite |
| Netzwerk-Zugriff | ❌ Nur lokal | ✅ Firmennetzwerk |

---

## Sicherheitshinweise

1. **Passwörter ändern:** Ändern Sie die Standard-Passwörter nach der Installation
2. **HTTPS verwenden:** Für Produktivumgebung SSL-Zertifikat einrichten
3. **Firewall:** Nur notwendige Ports öffnen
4. **Backup:** Regelmäßige Backups der Datenbank erstellen
5. **Updates:** Node.js und NPM-Pakete regelmäßig aktualisieren

---

## Für Render.com mit Backend

Die Backend-Version kann auch auf Render.com deployed werden! Siehe separate Anleitung:
[RENDER-DEPLOYMENT-BACKEND.md](RENDER-DEPLOYMENT-BACKEND.md)

---

## Support

Bei Problemen:
1. Prüfen Sie die Logs: `pm2 logs break-organizer`
2. Prüfen Sie Browser-Konsole (F12)
3. Prüfen Sie Netzwerk-Tab im Browser (F12)
4. Starten Sie den Server neu: `pm2 restart break-organizer`

---

## Zusammenfassung

Nach der Installation haben Sie:
- ✅ Break-Organizer läuft als Windows-Dienst
- ✅ Startet automatisch bei Server-Neustart
- ✅ Alle Timer sind für alle Benutzer sichtbar
- ✅ Passwort-Änderungen sind permanent
- ✅ Zugriff über Firmennetzwerk möglich
- ✅ SQLite-Datenbank für zentrale Speicherung
