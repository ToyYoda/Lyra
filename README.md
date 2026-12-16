# Lyra · Sternenlogik

Lyra ist ein deutschsprachiges Logikspiel mit 56 Rätseln in sechs Kapiteln und einem Generator. Markiere Sterne und leere Felder, um weitere Hinweise freizuschalten.

## Lokal starten

Mit Python 3 im Projektordner:

```sh
python3 -m http.server 8000 --directory dist
```

Öffne http://localhost:8000 im Browser. Es gibt keine Build-Schritte. Für die Installation als Web-App den Inhalt von `dist` direkt im Stammverzeichnis einer HTTPS-Domain bereitstellen. Die Spielstände liegen im lokalen Browserspeicher der jeweiligen Domain.

## Spielen

Tippen oder Linksklick setzt das gewählte Symbol. Langes Drücken oder Rechtsklick setzt das andere. Eine Zahl zählt die benachbarten Sterne. Ein Bogen bedeutet eine zusammenhängende Kette, zwei Bögen bedeuten mehrere Gruppen.

## Änderungen

Das Spiel einschließlich Solver und Generator steckt in `dist/index.html`. Die Einstiegspunkte unter `atlas`, `galerie`, `motive` und `spielen` sind identische Kopien für bestehende Links. Bei Änderungen diese Kopien aktualisieren und die Cache-Version in `dist/sw.js` erhöhen. Die Illustrationen unter `dist/art` sind nach Levelnummer benannt.
