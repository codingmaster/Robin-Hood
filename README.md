# Robin Hood: Abenteuer in Sherwood

Ein 2D-Arcade-Action-Adventure im Cartoon-Stil mit Lernaufgaben (1.–4. Klasse), Stickerbuch, Zielscheiben-Minispiel und einem speziellen **Winterfest-Level** mit Drag-and-Drop-Weihnachtsbaum.

## Features
- **4 Levels:**
  1. Sherwood Forest
  2. Das Dorf Nottingham
  3. Schloss Nottingham (Endboss: Prinz John)
  4. Winterfest in Sherwood (Special-Level mit Weihnachtsschmuck & Drag-and-Drop-Tannenbaum)
- **Lernaufgaben (1.–4. Klasse):** Deutsch, Mathe (inkl. Brüchen & Prozenten in Klasse 4) und Sachkunde aus `assets/js/questions.js`, zufällig gemischt (Fisher-Yates).
- **Mathe beim Verteilen & Abgeben:** Gold-Verteilung (`SPACE`) und Sammel-Aufgaben werden über klassenstufenabhängige Rechenaufgaben gelöst.
- **Stickerbuch:** Sammelbare Sticker für gelöste Fächer-Aufgaben, abgeschlossene Level und den Boss-Sieg (`localStorage`).
- **6 Pfeiltypen (`1–6`):** Normal, Netz, Doppelt, Klebe, Juckpulver, Nebel.
- **Verbündete (0–4):** Little John, Will Scarlet, Bruder Tuck und Maid Marian.
- **Admin-Modus (⚙️ Einstellungen):** Schneller Level-Sprung zum Testen.
- **Touch-Steuerung:** Spielbar auf Desktop und Mobilgeräten.

## Steuerung
| Taste | Aktion |
| :--- | :--- |
| `← / →` oder `A / D` | Laufen |
| `↑ / W` | Springen |
| `↓ / S` | Ducken |
| `F` oder Mausklick | Schießen |
| `1–6` | Pfeilart wechseln |
| `E` | Mit Dorfbewohnern reden / Aufgaben |
| `SPACE` | Gold verteilen (mit Matheaufgabe) |

## Lokal starten
Da der Browser `getImageData()` für das automatische Entfernen weißer Sprite-Hintergründe bei `file://` blockiert, bitte über einen lokalen Webserver starten:

```bash
python3 -m http.server 8000
```

Danach im Browser öffnen: `http://localhost:8000/`

## Struktur
```text
./
├── index.html              # Hauptspiel (HTML, CSS, JS)
├── AGENTS.md               # Projektkontext
├── assets/
│   ├── general/            # Standard-Sprites (Robin, Verbündete, Gegner, Bewohner, Objekte, Turm)
│   ├── level1/             # Hintergrund & Ausgang Level 1
│   ├── level2/             # Hintergrund & Ausgang Level 2
│   ├── level3/             # Hintergrund & Ausgang Level 3
│   ├── level4/             # Winterfest-Hintergrund, -Sprites, Baum & Thron
│   └── js/                 # Fragenpool & Stickerbuch-Logik
```
