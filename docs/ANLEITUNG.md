# Anleitung: OTTO auf GitHub veröffentlichen

Nach dieser Anleitung läuft die App unter einer eigenen Adresse wie
`https://DEINNAME.github.io/otto-dolomiti/`, auch am Handy als App auf dem Home-Bildschirm.

## 1. GitHub-Konto anlegen
Auf [github.com](https://github.com) auf **Sign up** klicken und ein Konto anlegen.
Der Benutzername steht später in der Adresse der App. Danach die E-Mail-Adresse bestätigen.

## 2. ZIP entpacken
`otto-dolomiti.zip` per Doppelklick entpacken. Im Ordner `otto-dolomiti` liegen:

```
otto-dolomiti/
├── index.html              ← die App
├── 404.html                ← Seite für falsche Links
├── manifest.webmanifest    ← App-Name & Icon für den Home-Bildschirm
├── sw.js                   ← Offline-Unterstützung
├── css/style.css           ← Design
├── js/app.js               ← Logik
├── icons/                  ← App-Icons
├── docs/ANLEITUNG.md       ← diese Anleitung
├── .github/                ← automatische Veröffentlichung + Vorlagen
├── README.md  LICENSE  .gitignore  .nojekyll
```

> Dateien und Ordner mit Punkt am Anfang (`.github`, `.nojekyll`, `.gitignore`) sind versteckt.
> Mac: im Finder **Cmd + Shift + .** drücken. Windows: Explorer → **Ansicht → Ausgeblendete Elemente**.

## 3. Repository erstellen
1. Oben rechts auf **+ → New repository** klicken
2. Name: `otto-dolomiti`
3. **Public** wählen, weil GitHub Pages im Gratis-Konto nur für öffentliche Repositories verfügbar ist
4. Keine Häkchen bei README, .gitignore oder License setzen, die Dateien sind schon dabei
5. Auf **Create repository** klicken

## 4. Dateien hochladen

### Variante A: im Browser (am einfachsten)
1. Im leeren Repository auf **uploading an existing file** klicken
2. **Den Inhalt** des Ordners `otto-dolomiti` ins Feld ziehen, also alle Dateien und Unterordner, nicht den Ordner selbst.
   `index.html` muss ganz oben liegen.
3. Prüfen, ob der Ordner `.github` mit hochgeladen wird. Falls nicht, ist das kein Problem, dann Variante „Branch“ in Schritt 5 nehmen.
4. Unten eine Nachricht wie „Erste Version“ eingeben und auf **Commit changes** klicken

### Variante B: im Terminal (mit Git)
```bash
cd otto-dolomiti
git init
git add .
git commit -m "OTTO Dolomiti Ski Crew"
git branch -M main
git remote add origin https://github.com/DEINNAME/otto-dolomiti.git
git push -u origin main
```

## 5. GitHub Pages einschalten
Im Repository auf **Settings → Pages** gehen.

- **Wenn `.github` hochgeladen wurde** (empfohlen): bei *Source* **GitHub Actions** wählen.
  Die App wird dann bei jeder Änderung automatisch veröffentlicht. Den Fortschritt siehst du im Reiter **Actions**.
- **Sonst:** bei *Source* **Deploy from a branch** wählen, dann Branch **main** und Ordner **/ (root)**, und auf **Save** klicken.

## 6. App öffnen
Nach 1–2 Minuten steht auf der Pages-Seite **„Your site is live at …“**.
Den Link am Handy öffnen:
- **iPhone (Safari):** Teilen-Symbol → **Zum Home-Bildschirm**
- **Android (Chrome):** Menü ⋮ → **App installieren** bzw. **Zum Startbildschirm hinzufügen**

Dann startet OTTO mit eigenem Icon wie eine richtige App.

## 7. Später etwas ändern
Im Repository die Datei öffnen, auf den Stift klicken, ändern und auf **Commit changes** klicken.
Oder **Add file → Upload files** wählen und die neue Datei hochladen, sie ersetzt die alte.
Nach 1–2 Minuten ist die Änderung online. Falls noch die alte Version erscheint:
**Strg/Cmd + Shift + R** drücken.

> Tipp: Bei größeren Änderungen in `sw.js` die Zeile `const CACHE = "otto-v1"` auf `otto-v2` usw. erhöhen,
> damit Handys sicher die neue Version laden.

## Probleme?
| Problem | Lösung |
|---|---|
| 404 unter der Adresse | 2 Minuten warten. Prüfen, ob `index.html` ganz oben im Repository liegt und nicht in einem Unterordner |
| Seite ohne Design | Prüfen, ob die Ordner `css` und `js` mit hochgeladen wurden |
| Actions-Fehler „Pages not enabled“ | Settings → Pages → Source auf **GitHub Actions** stellen, dann unter Actions **Re-run** klicken |
| Alte Version wird angezeigt | Strg/Cmd + Shift + R drücken bzw. am Handy die App schließen und neu öffnen |

## Wichtig zu den Daten
Auf GitHub Pages speichert OTTO Gruppen und Anmeldungen **nur im Browser des jeweiligen Geräts**.
Damit alle aus der Crew dieselben Gruppen sehen, braucht die App eine Online-Datenbank
(z. B. Firebase oder Supabase). Siehe `README.md`.

## Firebase (Online-Modus)

OTTO nutzt Firebase, damit Gruppen, Anfragen und Chats zwischen allen Handys live laufen.

1. **Authentication → Sign-in method:** „Anonymous“ aktivieren. Unter *Settings → Authorized domains* `DEINNAME.github.io` eintragen.
2. **Firestore Database:** Datenbank in `eur3 (europe-west)` im *Production mode* anlegen.
3. **Firestore → Rules:** den Inhalt von `firestore.rules` einfügen und **Publish** klicken.
4. In `js/firebase-config.js` steht die Verbindung zum Projekt. Für ein anderes Projekt dort die Werte aus *Projekteinstellungen → Allgemein → Meine Apps* eintragen.

Steht unten auf der Startseite „Online: …“, ist OTTO verbunden. Steht dort „Lokaler Modus“, stimmt etwas an Schritt 1–4 nicht.
