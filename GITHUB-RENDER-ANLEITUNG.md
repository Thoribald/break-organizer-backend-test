# GitHub Repository erstellen und auf Render deployen - Backend Version

## Schritt-für-Schritt Anleitung für Backend-Testversion

---

## Teil 1: GitHub Repository erstellen

### 1. Neues Repository auf GitHub erstellen

1. Gehen Sie zu: https://github.com
2. Klicken Sie oben rechts auf **+** → **New repository**
3. Füllen Sie aus:
   - **Repository name:** `break-organizer-backend-test`
   - **Description:** `Break-Organizer Backend Testversion mit synchronisierten Timern`
   - **Visibility:** ✅ **Public** (für kostenloses Render-Deployment)
   - ❌ **KEIN** Haken bei "Add a README file"
   - ❌ **KEIN** .gitignore
4. Klicken Sie auf **Create repository**

---

## Teil 2: Lokales Projekt zu GitHub hochladen

### 2. Git initialisieren und hochladen

Öffnen Sie die Kommandozeile (CMD) und führen Sie folgende Befehle aus:

```cmd
cd "C:\Users\thori\Documents\Claude\windsurf - Kopie\break-timer"
```

#### Schritt 2.1: Git initialisieren
```cmd
git init
```

#### Schritt 2.2: Git-Konfiguration (falls noch nicht geschehen)
```cmd
git config user.email "ihre.email@beispiel.de"
git config user.name "Ihr Name"
```

#### Schritt 2.3: .gitignore erstellen (WICHTIG!)
Erstellen Sie eine Datei `.gitignore` im Projektordner mit folgendem Inhalt:

```
node_modules/
break-timer.db
*.db
npm-debug.log*
.DS_Store
```

**Warum?**
- `node_modules/` ist zu groß (wird auf Render neu installiert)
- `break-timer.db` ist die lokale Datenbank (sollte nicht hochgeladen werden)

#### Schritt 2.4: Dateien hinzufügen
```cmd
git add .
```

#### Schritt 2.5: Ersten Commit erstellen
```cmd
git commit -m "Initial commit - Break-Organizer Backend mit synchronisierten Timern"
```

#### Schritt 2.6: Verbindung zum GitHub Repository herstellen
**WICHTIG:** Ersetzen Sie `USERNAME` mit Ihrem GitHub-Benutzernamen!

```cmd
git remote add origin https://github.com/USERNAME/break-organizer-backend-test.git
```

Beispiel:
```cmd
git remote add origin https://github.com/maxmustermann/break-organizer-backend-test.git
```

#### Schritt 2.7: Branch umbenennen zu main
```cmd
git branch -M main
```

#### Schritt 2.8: Code zu GitHub hochladen
```cmd
git push -u origin main
```

**Hinweis:** Beim ersten Push werden Sie nach Ihren GitHub-Anmeldedaten gefragt.

---

## Teil 3: Auf Render.com deployen

### 3. Render Account erstellen/einloggen

1. Gehen Sie zu: https://render.com
2. Klicken Sie auf **Get Started** oder **Sign In**
3. Wählen Sie **"Sign in with GitHub"** (empfohlen)
4. Autorisieren Sie Render für GitHub-Zugriff

---

### 4. Web Service erstellen (WICHTIG: Nicht "Static Site"!)

1. Im Render Dashboard klicken Sie auf: **New +** → **Web Service**
2. Verbinden Sie Ihr Repository:
   - Klicken Sie auf **"Connect a repository"** oder **"+ New Web Service"**
   - Suchen Sie nach: `break-organizer-backend-test`
   - Klicken Sie auf **Connect**

---

### 5. Web Service konfigurieren

Füllen Sie die Felder genau so aus:

| Feld | Wert |
|------|------|
| **Name** | `break-organizer-backend-test` |
| **Region** | Europe (Frankfurt) oder nächstgelegene Region |
| **Branch** | `main` |
| **Root Directory** | (leer lassen) |
| **Runtime** | `Node` |
| **Build Command** | `npm install` |
| **Start Command** | `node server-backend.js` |
| **Instance Type** | `Free` |

---

### 6. Umgebungsvariablen (optional, aber empfohlen)

Klicken Sie auf **Advanced** und fügen Sie hinzu:

| Key | Value |
|-----|-------|
| `PORT` | `10000` |
| `NODE_ENV` | `production` |

**Hinweis:** Render setzt automatisch `PORT=10000`, aber es ist gut, es explizit zu setzen.

---

### 7. Deployment starten

1. Klicken Sie auf **Create Web Service**
2. Warten Sie 3-5 Minuten
3. Render wird:
   - ✅ Node.js installieren
   - ✅ `npm install` ausführen (Express, SQLite3, CORS installieren)
   - ✅ `node server-backend.js` starten
   - ✅ SQLite-Datenbank erstellen
   - ✅ Standard-Passwörter einfügen

---

### 8. Logs überprüfen

Während des Deployments können Sie die Logs sehen:

**Erfolgreiche Meldungen:**
```
Installing dependencies...
npm install
...
Starting service...
Connected to SQLite database
Default passwords inserted
Server running on http://0.0.0.0:10000
Break-Timer Backend is ready!
```

---

### 9. URL aufrufen und testen

Nach erfolgreichem Deployment sehen Sie oben eine URL wie:
```
https://break-organizer-backend-test.onrender.com
```

**Testen Sie:**
1. Öffnen Sie die URL im Browser
2. Wählen Sie eine Abteilung (z.B. Support)
3. Geben Sie das Passwort ein: `support-123`
4. Timer sollte starten und für alle sichtbar sein!

**Mehrere Browser/Tabs testen:**
- Öffnen Sie die URL in mehreren Browser-Tabs
- Starten Sie in einem Tab einen Timer
- **Alle Tabs sollten den gleichen Timer sehen!** ✅

---

## ⚠️ WICHTIG: Render Free Tier Einschränkungen

### Einschränkungen:

1. **Server schläft nach 15 Minuten Inaktivität**
   - Beim nächsten Zugriff dauert es ~30 Sekunden zum Aufwachen
   - Timer können während des Schlafens auslaufen

2. **Datenbank wird bei jedem Deployment zurückgesetzt**
   - Alle Passwortänderungen gehen verloren
   - Standard-Passwörter werden wiederhergestellt

3. **750 Stunden pro Monat kostenlos**
   - Für Tests völlig ausreichend

### Lösungen:

**Für Tests:**
- ✅ Perfekt geeignet
- ✅ Kostenlos
- ✅ Alle können es testen

**Für Produktion:**
- 👉 **Nutzen Sie IIS-Installation** (siehe `IIS-INSTALLATION.md`)
- Oder: Render Paid Plan ($7/Monat)

---

## Standard-Passwörter

Nach dem Deployment sind folgende Passwörter aktiv:

| Abteilung | Passwort |
|-----------|----------|
| Support | `support-123` |
| Service | `service-123` |
| Auszubildende | `azubi-123` |
| Praktikanten (m/w/d) | `prakti-123` |
| **Master-Passwort** | `master-123` |

---

## Updates deployen

Wenn Sie Änderungen vornehmen:

```cmd
cd "C:\Users\thori\Documents\Claude\windsurf - Kopie\break-timer"

git add .
git commit -m "Beschreibung der Änderung"
git push
```

**Render deployt automatisch** nach jedem Git-Push! (~2-3 Minuten)

---

## Troubleshooting

### Problem: "Application failed to respond"

**Lösung:**
1. Logs auf Render prüfen
2. Sicherstellen, dass `server-backend.js` Port aus `process.env.PORT` liest
3. Start Command prüfen: `node server-backend.js`

### Problem: "Module not found: express"

**Lösung:**
- Build Command prüfen: `npm install`
- `package.json` existiert im Repository

### Problem: "This site can't be reached"

**Lösung:**
- 30 Sekunden warten (Server wacht auf)
- Seite neu laden

### Problem: Git Push wird abgelehnt

**Lösung:**
```cmd
git pull origin main --rebase
git push
```

Oder force push (nur beim ersten Mal OK):
```cmd
git push -u origin main --force
```

### Problem: Timer nicht synchronisiert

**Ursache:** Frontend nutzt noch localStorage statt Backend

**Lösung:**
- Sicherstellen, dass `public/index.html` die Backend-Version ist
- Vor Git-Push:
  ```cmd
  cd public
  copy index-backend.html index.html
  git add index.html
  git commit -m "Use backend version"
  git push
  ```

---

## Wichtige Dateien im Repository

Folgende Dateien **MÜSSEN** im Repository sein:

✅ **Server:**
- `server-backend.js` (Backend-Server)
- `package.json` (NPM-Abhängigkeiten)

✅ **Frontend:**
- `public/index.html` (muss die Backend-Version sein!)
- `public/index-backend.html` (optional, als Backup)
- `public/banner.jpg` (optional)
- `public/alarm.mp3` (optional)

✅ **Dokumentation:**
- `README.md`
- `IIS-INSTALLATION.md`
- `RENDER-DEPLOYMENT-BACKEND.md`

❌ **NICHT hochladen:**
- `node_modules/` (zu groß)
- `break-timer.db` (lokale Datenbank)
- `.env` (falls Geheimnisse)

---

## Zusammenfassung - Checkliste

### Einmalig:
- [ ] GitHub Repository erstellt
- [ ] `.gitignore` erstellt
- [ ] Code zu GitHub gepusht
- [ ] Render Account erstellt
- [ ] Web Service auf Render erstellt
- [ ] Deployment erfolgreich

### Bei Änderungen:
- [ ] Lokal testen: `start-backend.bat`
- [ ] Git commit & push
- [ ] Auf Render automatisches Deployment warten
- [ ] Online testen

### Für Produktion:
- [ ] IIS-Installation durchführen (siehe `IIS-INSTALLATION.md`)
- [ ] Als Windows-Dienst einrichten
- [ ] Im Firmennetzwerk bereitstellen

---

## Support

Bei Problemen:
1. Render Logs prüfen (im Render Dashboard)
2. Browser-Konsole prüfen (F12)
3. README.md lesen
4. IIS-INSTALLATION.md für Produktivbetrieb

---

## Nächste Schritte

**Jetzt:**
1. Führen Sie die Schritte 1-9 aus
2. Testen Sie die Anwendung online
3. Teilen Sie die URL mit Kollegen zum Testen

**Später (für Produktion):**
1. IIS-Installation auf Firmen-Server
2. Als Windows-Dienst einrichten
3. Im Firmennetzwerk nutzen

---

Viel Erfolg! 🚀
