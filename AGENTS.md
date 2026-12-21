# AGENTS.md — Robin Hood: Abenteuer in Sherwood

Diese Datei enthält den vollständigen Projektkontext für **Google Antigravity** / KI-Assistenten in Visual Studio Code. Sie fasst den aktuellen Stand, die Architektur, alle Assets, behobene Fehler und Entwicklungsregeln zusammen.

---

## 1. Projektübersicht
- **Titel:** *Robin Hood: Abenteuer in Sherwood*
- **Stil:** KiKA-Cartoon-Stil (warme Farben, freundliche Figuren, klare dunkle Outlines)
- **Genre:** 2D-Arcade-Action-Adventure / Scrolling-Platformer mit Quest-, Quiz- & Zielscheiben-Minispiel
- **Architektur:** Single-File-Webanwendung (`robin_hood.html` – HTML, CSS und JavaScript in einer Datei)
- **Engine:** HTML5 Canvas (2D Context) + Web Audio API (prozedurale Soundeffekte)
- **Persistenz:** `localStorage` (`rh_highscore`)
- **Sprache:** Alle UI-Texte, Dialoge, Quizfragen, Kommentare und Antworten auf **Deutsch**.

---

## 2. Lokale Entwicklungsumgebung (macOS)
Das Spiel **muss** über einen lokalen Webserver gestartet werden, da Browser beim direkten Öffnen via `file://` die Funktion `ctx.getImageData()` für das automatische Chroma-Keying wegen CORS-/Tainted-Canvas-Regeln blockieren.

- **Betriebssystem:** macOS
- **Editor:** Visual Studio Code (mit Google Antigravity)
- **Server starten (im Projektordner):**
  ```bash
  python3 -m http.server 8000
  ```
- **Aufruf im Browser:**
  `http://localhost:8000/robin_hood.html`
- **Hard-Reload nach Änderungen:** `Cmd + Shift + R`

*(Hinweis: Falls Python 3 noch nicht installiert ist, über den offiziellen Installer auf `python.org/downloads/` oder nach Homebrew-Installation per `brew install python` einrichten.)*

---

## 3. Ordnerstruktur & Assets
Alle Bilder liegen im Unterordner `./assets/` direkt neben `robin_hood.html`. Sie werden beim Start automatisch vorgeladen und können zusätzlich im Startbildschirm unter *„Eigene Bilder laden (optional)“* manuell hochgeladen/überschrieben werden.

```text
./
├── robin_hood.html
├── AGENTS.md
└── assets/
    ├── bg_sherwood.jpg        # Level 1: Sherwood Forest Hintergrund
    ├── bg_dorf.jpg            # Level 2: Dorf Nottingham Hintergrund
    ├── bg_schloss.jpg         # Level 3: Schloss Nottingham Hintergrund
    ├── sprite_robin.png       # Robin Hood Sprite-Sheet
    ├── sprite_allies.png      # Verbündete (Little John, Will Scarlet, Maid Marian, Bruder Tuck)
    ├── sprite_enemies.png     # Prinz John (Boss) & Wachen
    ├── sprite_villagers.png   # Dorfbewohner (Alltag, Aufgaben, Panik/Flucht)
    └── sprite_objects.png     # Ressourcen, Hindernisse & Zielscheibe
```

### Wichtiger Asset-Check
- **`sprite_objects.png`:** Im Finder erschien teilweise kein Vorschaubild (mögliches Indiz für eine umbenannte JPEG/WEBP). Bei Ladeproblemen in der macOS-*Vorschau* öffnen und über *Ablage → Exportieren…* als echte **PNG** neu speichern.
- **Alternative Transparenz (ohne Server):** Weiße Hintergründe lassen sich auf dem Mac auch direkt in der *Vorschau* über *Markierungswerkzeugleiste → Sofort-Alpha (Zauberstab)* entfernen (`Backspace` → speichern).

---

## 4. Spielmechanik & Features
- **3 scrollende Levels:**
  1. **Sherwood Forest** (`bg_sherwood.jpg`)
  2. **Dorf Nottingham** (`bg_dorf.jpg`)
  3. **Schloss Nottingham** (`bg_schloss.jpg`) — Endboss: **Prinz John**
- **Schwierigkeitsgrade:** `easy` (Leicht), `normal` (Mittel), `hard` (Schwer)
- **Verbündete (0–4 auswählbar):** Little John, Will Scarlet, Maid Marian, Bruder Tuck.
  - Die KI folgt Robin Hood, springt über Hindernisse und schießt auf nahe Wachen.
- **6 Pfeiltypen (`1–6`):**
  1. Normal (`∞`)
  2. Netz (betäubt/fesselt kurzzeitig)
  3. Doppelt (zwei Pfeile)
  4. Klebe (bremst/betäubt)
  5. Juckpulver (lenkt ab/betäubt)
  6. Nebel (Deckung/Effekt)
- **Ressourcen & Inventar:** Gold, Stein, Weizen, Stroh, Heiltränke.
- **Dorfbewohner (NPCs):**
  - **`E`:** Interagieren für Sammel-Aufgaben (Ressourcen abgeben gegen Gold & Punkte) oder Quiz-Fragen aus einem **Fisher-Yates-gemischten Fragenpool**.
  - **`SPACE`:** 5 Gold an nahe Dorfbewohner verteilen (+Punkte).
  - **Panik & Schutz:** Dorfbewohner flüchten bei Schüssen in der Nähe. Ein versehentlicher Pfeiltreffer auf einen Dorfbewohner kostet **`-50 Punkte`**.
- **Zwischenspiel:** Nach Level 1 und Level 2 startet ein **Ego-Perspektive-Zielscheiben-Minispiel** für Bonuspunkte.
- **Steuerung:**
  - `← / →` oder `A / D`: Laufen
  - `↑ / W`: Springen
  - `↓ / S`: Ducken
  - `F` oder Mausklick: Schießen
  - `1–6`: Pfeilart wählen
  - `E`: Reden / Aufgabe / Quiz
  - `SPACE`: Gold verteilen
  - **Touch-Steuerung:** Für mobile Geräte bereits integriert.
- **Physik & Kollision:** Solide Hindernisse (`crate`, `barrel`, `log`) zum Draufspringen; solide Kollision mit Wachen (kein Durchlaufen).

---

## 5. Sprite-Rendering & Architektur-Regeln
1. **Nicht-uniformes Slicing (`SPRITE_RECTS`):**
   - Die 5 Sprite-Sheets sind *nicht* gleichmäßig gerastert und enthalten teilweise Text-Labels (z. B. Namen in `sprite_allies.png` oder Überschriften in `sprite_enemies.png`).
   - Deshalb **immer** `SPRITE_RECTS` mit normalisierten `[x, y, w, h]`-Koordinaten über `drawSpriteRect(img, rect, x, y, w, h, flipX)` verwenden.
2. **Chroma-Keying (weißen Hintergrund entfernen):**
   - Beim Laden von Sprite-Sheets (`isSprite: true`) werden sehr helle Pixel (`R>235, G>235, B>235`) auf einem Offscreen-Canvas transparent gesetzt.
   - **Pflicht:** Immer in `try { ... } catch (err) { return img; }` kapseln, damit bei `file://` kein `SecurityError` den Ladevorgang abbricht.
3. **Schwerkraft bei Verbündeten:**
   - `applyPhysicsAndObstacles(a, dt)` muss in **jedem Frame** für jeden Verbündeten laufen, damit sie nach Sprüngen über Hindernisse sauber auf Plattformen oder dem Boden landen.
4. **Defensive Programmierung & Fallbacks:**
   - Fehlt ein Asset oder ein `SPRITE_RECTS`-Eintrag, gibt `drawSpriteRect` sicher `false` zurück und die `draw*`-Funktion zeichnet eine einfache Vektorgrafik (Fallback).
   - Vor jedem Zugriff auf DOM-Elemente (wie `assetCountEl`) prüfen, ob das Element existiert (`if (el) ...`).

---

## 6. Bereits behobene Fehler (Historie)
| Fehler | Ursache | Lösung |
| :--- | :--- | :--- |
| Sprites unsichtbar bei `file://` | `getImageData()`-CORS-Blockade | Chroma-Keying in `try/catch` + Nutzung von `python3 -m http.server 8000` |
| `Uncaught ReferenceError: assetCountEl is not defined` | Fehlende DOM-Referenz in `updateAssetStatusUI` | `const assetCountEl = document.getElementById('assetCount');` + Null-Check |
| `Uncaught ReferenceError: SPRITE_RECTS is not defined` | Fehlendes Slicing-Objekt im Script | Vollständiges `SPRITE_RECTS`-Objekt für alle 5 Sheets ergänzt |
| `TypeError: Cannot read properties of undefined (reading '2')` in `drawObstacles` | Fehlender Eintrag in `SPRITE_RECTS.objects[o.type]` | Defensive Prüfung in `drawSpriteRect` (`!Array.isArray(rect) \|\| rect.length < 4`) + konsistente Neu-Erstellung von `robin_hood.html` |

---

## 7. Richtlinien für künftige Änderungen
- **`robin_hood.html` als Single-File behalten** (sofern der Nutzer nicht ausdrücklich eine Aufteilung in mehrere Dateien wünscht).
- **Game-Loop absichern:** `dt` immer begrenzen (`Math.min(dt, 0.05)`), `ctx.save()` und `ctx.restore()` immer paarweise verwenden.
- **UI-Overlays:** Alle Buttons/Overlays müssen einen höheren `z-index` als das Canvas und `pointer-events: auto` haben.
- **Verifikation:** Nach Änderungen an Sprites oder Assets im Browser mit `Cmd + Shift + R` testen und die Entwickler-Konsole (`Option + Cmd + J` in Chrome / `Option + Cmd + C` in Safari) auf rote Fehlermeldungen prüfen.