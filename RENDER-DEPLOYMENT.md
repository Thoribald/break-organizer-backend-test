# Break-Organizer auf Render.com deployen

## Schritt-für-Schritt Anleitung

### Voraussetzungen
- GitHub Account (kostenlos)
- Render.com Account (kostenlos)
- Git installiert auf Ihrem PC

---

## Teil 1: GitHub Repository erstellen

### 1. GitHub Account erstellen (falls noch nicht vorhanden)
1. Gehen Sie zu https://github.com
2. Klicken Sie auf "Sign up"
3. Folgen Sie den Anweisungen

### 2. Neues Repository erstellen
1. Klicken Sie auf das **+** Symbol oben rechts
2. Wählen Sie **"New repository"**
3. Repository-Name: `break-organizer-test`
4. Beschreibung: `Pausenmanager Testversion`
5. Wählen Sie **Public** (für kostenlose Render-Deployments)
6. ✅ Haken bei **"Add a README file"**
7. Klicken Sie auf **"Create repository"**

---

## Teil 2: Code zu GitHub hochladen

### 3. Git Repository lokal initialisieren

Öffnen Sie die Kommandozeile (CMD) und führen Sie folgende Befehle aus:

```bash
# In Ihr Projekt-Verzeichnis wechseln
cd C:\Users\thori\Documents\Claude\windsurf\break-timer

# Git initialisieren
git init

# Ihre GitHub Email und Name konfigurieren (ersetzen Sie mit Ihren Daten)
git config user.email "ihre.email@beispiel.de"
git config user.name "Ihr Name"

# Alle Dateien zur Staging Area hinzufügen
git add .

# Ersten Commit erstellen
git commit -m "Initial commit - Break Organizer Testversion"

# Verbindung zum GitHub Repository herstellen (ersetzen Sie USERNAME mit Ihrem GitHub-Benutzernamen)
git remote add origin https://github.com/USERNAME/break-organizer-test.git

# Branch umbenennen zu main
git branch -M main

# Code zu GitHub hochladen
git push -u origin main
```

**Hinweis:** Beim ersten `git push` werden Sie nach Ihren GitHub-Anmeldedaten gefragt.

---

## Teil 3: Render.com einrichten

### 4. Render Account erstellen
1. Gehen Sie zu https://render.com
2. Klicken Sie auf **"Get Started"**
3. Wählen Sie **"Sign in with GitHub"** (empfohlen)
4. Autorisieren Sie Render für GitHub

### 5. Static Site erstellen
1. Im Render Dashboard: Klicken Sie auf **"New +"** → **"Static Site"**
2. Verbinden Sie Ihr Repository:
   - Klicken Sie auf **"Connect a repository"**
   - Suchen Sie `break-organizer-test`
   - Klicken Sie auf **"Connect"**

### 6. Deployment konfigurieren

Füllen Sie die Felder aus:

- **Name:** `break-organizer-test`
- **Branch:** `main`
- **Root Directory:** (leer lassen)
- **Build Command:** (leer lassen)
- **Publish Directory:** `public`

### 7. Deployment starten
1. Klicken Sie auf **"Create Static Site"**
2. Warten Sie ~2-3 Minuten
3. Render baut und deployt Ihre Seite automatisch

---

## Teil 4: Testversion aufrufen

### 8. URL aufrufen
1. Nach erfolgreichem Deployment sehen Sie oben eine URL wie:
   ```
   https://break-organizer-test.onrender.com
   ```
2. Klicken Sie auf die URL oder kopieren Sie sie
3. Ihre Anwendung ist jetzt live!

---

## Testversion - Änderungen

Die Testversion (`index-test.html`) enthält:

✅ **Entfernt:**
- Banner (banner.jpg)
- Hybrid Abteilung
- Paketierung Abteilung
- Operations Abteilung
- Alarm Sound (alarm.mp3)

✅ **Vorhanden:**
- Support
- Service
- Auszubildende
- Praktikanten (m/w/d)
- Admin-Bereich (Master-Passwort: `Master-MSa9`)
- Timer-Funktionalität (10 Minuten)
- localStorage Speicherung
- Browser-Benachrichtigungen

---

## Wichtige Hinweise

### Für die Testversion verwenden:
Die Datei `index-test.html` muss zu `index.html` umbenannt werden!

**Schritt:** Vor dem Git-Upload:
```bash
cd C:\Users\thori\Documents\Claude\windsurf\break-timer\public
copy index-test.html index.html
```

### Passwörter (Testversion):
- **Support:** support-GpU3
- **Service:** service-4SuD
- **Auszubildende:** azubi-Initial
- **Praktikanten (m/w/d):** prakti-Initial
- **Master-Passwort:** Master-MSa9

---

## Updates deployen

Wenn Sie Änderungen vornehmen:

```bash
cd C:\Users\thori\Documents\Claude\windsurf\break-timer

git add .
git commit -m "Beschreibung der Änderung"
git push
```

Render deployt automatisch nach jedem Push!

---

## Kostenlos?

✅ **Ja!** Render bietet:
- 100 GB Bandbreite/Monat kostenlos
- Unbegrenzte statische Seiten
- Automatische HTTPS
- Automatische Deployments

---

## Probleme?

### Website lädt nicht
- Prüfen Sie: `Publish Directory` muss `public` sein
- Prüfen Sie: `index.html` existiert im `public` Ordner

### Git Push funktioniert nicht
- Prüfen Sie GitHub-Anmeldedaten
- Verwenden Sie Personal Access Token statt Passwort

### Änderungen werden nicht angezeigt
- Warten Sie 2-3 Minuten nach dem Push
- Leeren Sie Browser-Cache (Strg+F5)

---

## Support

Bei Fragen:
- Render Dokumentation: https://render.com/docs/static-sites
- GitHub Hilfe: https://docs.github.com
