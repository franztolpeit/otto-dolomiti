# OTTO · Dolomiti Ski Crew

Ski-Community-App für die Dolomiten. Skitage und Skitouren im Dolomiti Superski für **max. 8 Personen** planen, Freunde einladen und anmelden. Sind alle Plätze vergeben, ist die Gruppe **SOLD OUT** und neue Anmeldungen landen auf der Warteliste.

> *Otto* heißt auf Italienisch „acht“.

## Features

- **Skifahren & Skitouren:** Pistentag (blau / rot / schwarz) oder Skitour mit Höhenmetern und LVS-Hinweis
- **Max. 8 Plätze:** frei wählbar von 2 bis 8, Platzanzeige als „Gondel“ mit Sitzplätzen
- **SOLD OUT + Warteliste:** automatisch, sobald die Gruppe voll ist
- **Anmeldung mit Freigabe:** Wer den Einladungslink öffnet, bekommt ein Anmeldefenster (Name, Telefon, E-Mail, Können, LVS bei Skitouren, Nachricht). Der Organisator ist Admin der Gruppe und nimmt Anfragen an oder lehnt sie ab
- **Organisator** steht auf jeder Gruppe und auf seinem Platz in der Gondel
- **Wetter & Lawinenlage bei Skitouren:** Prognose auf Tourenhöhe (Open-Meteo, bis 16 Tage vorher) mit Temperatur, Wind, Neuschnee und Nullgradgrenze, dazu die Lawinengefahrenstufe des Gebiets aus dem EAWS-Bulletin (Euregio / ARPAV Veneto)
- **Gruppenchat:** nur für Teilnehmer der jeweiligen Gruppe, mit Fotos
- **Foto-Galerie** pro Gruppe
- **Einladung per Link:** Link kopieren, per WhatsApp oder über das Teilen-Menü des Handys verschicken
- **Kalendereintrag per Button:** Apple / Outlook (.ics, mit Erinnerung am Vorabend) oder Google Kalender
- **Sprachen:** Deutsch, Italiano, English
- **4 Designs:** Alpenglühen, Gletscher, Nacht, Pulverschnee
- **Gäste ohne App:** der Organisator kann Gäste per Namen eintragen
- **Winter-Slides:** Ideen wie Sella Ronda, Hidden Valley, Marmolada, Giro della Grande Guerra, Fanes, Nachtskitour
- **Alle 12 Dolomiti-Superski-Gebiete**, installierbar als App, offline nutzbar

## Projektstruktur

```
├── index.html              App (HTML)
├── css/style.css           Design
├── js/app.js               Logik
├── manifest.webmanifest    installierbar als App (PWA)
├── sw.js                   Offline-Unterstützung
├── icons/                  App-Icons (SVG + PNG 180/192/512)
├── 404.html                Fehlerseite
├── docs/ANLEITUNG.md       Schritt-für-Schritt-Anleitung für GitHub
└── .github/                Auto-Deploy auf GitHub Pages + Issue-Vorlagen
```

Es gibt keinen Build-Schritt und keine Abhängigkeiten.

## Lokal starten

```bash
python3 -m http.server 8000
# dann http://localhost:8000 öffnen
```

## Auf GitHub Pages veröffentlichen

Die ausführliche Anleitung steht in **[docs/ANLEITUNG.md](docs/ANLEITUNG.md)**. Kurzfassung:

1. Repository `otto-dolomiti` (Public) anlegen und alle Dateien hochladen
2. **Settings → Pages → Source: GitHub Actions** wählen
3. Jeder Push auf `main` veröffentlicht die App automatisch unter `https://DEINNAME.github.io/otto-dolomiti/`

## Daten

Mit eingetragener Firebase-Konfiguration (`js/firebase-config.js`) läuft OTTO online: Gruppen, Anfragen, Zusagen, Chat und Fotos werden live zwischen allen Geräten geteilt. Die Sicherheitsregeln stehen in `firestore.rules`. Einrichtung: siehe [docs/ANLEITUNG.md](docs/ANLEITUNG.md#firebase-online-modus).

### Ohne Firebase

Auf GitHub Pages gibt es keinen Server. Die App läuft dort im **lokalen Modus**: Gruppen, Anmeldungen, Chat und Fotos werden im `localStorage` des Browsers gespeichert und sind **nur auf diesem Gerät** sichtbar. Der Einladungslink enthält alle Infos zur Gruppe. Eingeladene füllen das Anmeldefenster aus und schicken ihre Anfrage per WhatsApp-Link an den Organisator. Öffnet der Organisator diesen Link, erscheint die Anfrage in seiner App zum Annehmen oder Ablehnen. Für die Demo sind Beispielgruppen vorgeladen; über „Beispieldaten zurücksetzen“ kann man neu anfangen.

Damit mehrere Leute dieselben Gruppen sehen und sich gegenseitig einladen können, braucht die App ein Backend mit Login und Datenbank, z. B. **Firebase** (Auth + Firestore) oder **Supabase**. Die Datenstruktur ist schon darauf ausgelegt:

| Collection | Felder |
|---|---|
| `tours` | `kind` (`ski`/`tour`), `title`, `area`, `route`, `date`, `time`, `meet`, `level`, `cap` (≤ 8), `hm`, `note`, `host`, `at` |
| `signups` | `tour`, `uid` oder `guest`, `name`, `phone`, `email`, `skill`, `gear`, `msg`, `status` (`pending` / `accepted` / `declined`), `at` |
| `invites` | `tour`, `to`, `from`, `at` |
| `chats/{tourId}/msgs` | `uid`, `text`, `img` oder `data` (Foto), `at` |

Die Funktionen `put()` und `del()` in `js/app.js` sind die einzigen Stellen, an denen geschrieben wird. Dort wird das Backend angebunden.

## Hinweis Skitouren

Skitouren nur mit LVS-Gerät, Schaufel und Sonde und nach Prüfung des Lawinenberichts: [lawinen.report](https://lawinen.report)

## Lizenz

MIT, siehe [LICENSE](LICENSE).
