# Mavi – Gemeinsam sprechen üben

Die Mavi-Website mit der klassischen Mavi-Animation. Die Hauptseite heißt **`index.html`**. Alle Bilder, Schriften und PDF-Downloads liegen lokal im Projekt; es ist keine Installation und kein Build notwendig.

## Auf GitHub hochladen

1. Ein neues Repository namens **`mavi-website`** anlegen.
2. Den **Inhalt dieses Ordners** in das Repository hochladen. `index.html`, `assets` und `downloads` müssen direkt auf der obersten Ebene liegen. Auch `.github`, `.gitignore` und `.nojekyll` mitnehmen. Die ZIP-Datei vorher entpacken; die ZIP selbst wird nicht als Website veröffentlicht.
3. Unter **Settings → Pages → Build and deployment → Source** die Option **GitHub Actions** wählen.
4. Unter **Actions → Mavi Website → Run workflow** den vorbereiteten Workflow starten. Weitere Änderungen auf `main` oder `master` werden automatisch veröffentlicht.
5. Den fertigen Website-Link unter **Settings → Pages** öffnen. Bei einem Repository namens `mavi-website` lautet er `https://DEIN-GITHUB-NAME.github.io/mavi-website/`.

Falls der Browser-Upload den versteckten Ordner `.github` auslässt, im Repository über **Add file → Create new file** die Datei `.github/workflows/pages.yml` mit dem Inhalt der mitgelieferten Datei anlegen. Alternativ den gesamten Ordner mit GitHub Desktop hochladen.

GitHubs Anleitung: [Website automatisch veröffentlichen](https://docs.github.com/en/get-started/start-your-journey/deploying-your-website-automatically).

## Ordner

```text
mavi-website/
├── index.html                 Hauptseite
├── assets/
│   ├── mavi/                  Produktbilder und klassische Hero-Animation
│   ├── app/                   App-Maskottchen
│   ├── media/                 Logos und weitere Bilder
│   └── fonts/                 Lokal eingebundene Schriften
├── downloads/                 Datenschutz, AGB, Impressum und Maßdatenblatt
├── .github/workflows/pages.yml
├── .gitignore
├── .nojekyll
└── README.md
```

## Lokal ansehen

`index.html` im Browser öffnen. Für eine HTTP-Vorschau kann in diesem Ordner `python -m http.server 8080` gestartet und anschließend `http://localhost:8080` geöffnet werden.

## Datenschutz-Link im App-Onboarding

Der Dokumentenbereich ist über **`index.html#datenschutz`** erreichbar; die PDF liegt unter **`downloads/mavi-datenschutzerklaerung.pdf`**.

Die bestehende Mavi-App übernimmt beim Build die Hauptseite aus `../WEBSITE/index.html` samt Medien und Downloads. Ihr Onboarding öffnet `./mavi-website/index.html#datenschutz` in einem neuen Tab. Damit funktioniert der Link auch bei einer lokalen Abgabe ohne Internet. Dieses Repository enthält die Website; die App bleibt ein eigenes Projekt.

## Funktionsumfang

Navigation, Animationen, Figurenauswahl, FAQ und PDF-Downloads funktionieren ohne Server. Das Newsletter-Formular zeigt derzeit nur die vorhandene Demo-Bestätigung und überträgt oder speichert keine Anmeldung. Für einen Newsletter-Versand muss später ein Dienst angebunden werden.

Die vorhandenen Rechtstexte und Produktangaben wurden unverändert übernommen. Dieses Paket stellt die technische Veröffentlichung bereit; es wurde noch nicht auf GitHub hochgeladen.
