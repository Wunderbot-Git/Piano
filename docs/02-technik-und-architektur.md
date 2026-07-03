# Technik & Architektur: Wie wir die App bauen

## 1. Die Kernfrage: Wie erkennt die App, was gespielt wird?

Das ist die wichtigste technische Entscheidung — alles andere hängt davon ab.

### Option A: MIDI (empfohlen, wenn ein Digitalpiano/Keyboard vorhanden ist)

Fast jedes Digitalpiano und Keyboard hat einen **USB-Anschluss (USB-B, „to Host")** oder **Bluetooth-MIDI**. Darüber meldet das Instrument jede gedrückte Taste digital und exakt — welche Note, wann, wie laut.

- ✅ 100 % zuverlässig, auch bei Akkorden und schnellem Spiel
- ✅ Kein Problem mit Umgebungsgeräuschen
- ✅ Technisch einfach: Chrome auf Android unterstützt die **Web MIDI API** seit Jahren nativ ([MDN](https://developer.mozilla.org/en-US/docs/Web/API/Web_MIDI_API), [Browser-Support 2026](https://www.supersimplepiano.com/blog/web-midi-browser-compatibility-2026)); auch Samsung Internet unterstützt sie
- 🔌 Anschluss ans Samsung-Tablet: **USB-C-auf-USB-B-Kabel** (oder OTG-Adapter, ~10 €) — oder kabellos per **BLE-MIDI**, falls das Instrument das kann (USB ist stabiler und latenzärmer, Bluetooth hat 10–30 ms Jitter — siehe [Verbindungs-Guide](https://www.pianodreamers.com/midi-connection-guide/))

### Option B: Mikrofon (schwieriger, ggf. Ausbaustufe)

So arbeiten Simply Piano & Co. bei akustischen Klavieren: FFT-/Pitch-Analyse des Mikrofonsignals.

- ⚠️ **Einzeltöne** erkennen ist gut machbar (Autokorrelation/ML, z. B. Pitchy, ml5.js)
- ⚠️ **Mehrstimmigkeit** (Akkorde, beide Hände) ist ein hartes Problem — Obertöne überlappen sich; selbst die kommerziellen Apps scheitern hier regelmäßig. Open-Source-Stand der Technik ist [Spotify Basic Pitch](https://engineering.atspotify.com/meet-basic-pitch/), aber Echtzeit-Feedback auf einem Tablet ist damit anspruchsvoll
- Fazit: Für ein motivierendes Kinder-Erlebnis ist Mikrofon-Erkennung riskant. **Wenn irgend möglich: MIDI.** Mikrofon-Modus später als Zusatz für einstimmige Übungen.

> **Zu klären:** Welches Instrument hat sie? Digitalpiano/Keyboard mit USB → perfekt. Akustisches Klavier → Mikrofon-Weg oder als Kompromiss ein günstiges MIDI-Keyboard nur zum Üben mit der App.

## 2. Plattformwahl

| Option | Pro | Contra |
|---|---|---|
| **PWA (Web-App)** ⭐ | Läuft sofort in Chrome auf dem Samsung-Tablet, „Zum Startbildschirm" = fühlt sich wie App an; Web MIDI + Web Audio reichen völlig; schnellste Entwicklung; Updates ohne Store | Mikrofon-Latenz etwas höher als nativ (für MIDI egal) |
| Flutter | Nativ, ein Codebase für Android/iOS, `flutter_midi_command` | Mehr Setup, langsamere Iteration |
| Nativ Android (Kotlin) | Beste Audio-Latenz (Oboe/AAudio) | Höchster Aufwand, lohnt erst bei Mikrofon-Echtzeitanalyse |

**Empfehlung: PWA.** Für ein Familienprojekt mit einem Zielgerät ist der Browser-Stack unschlagbar: kein Play-Store, kein Signing, jede Änderung sofort auf dem Tablet testbar. Falls die App später wachsen soll, lässt sie sich mit Capacitor in eine „echte" Android-App verpacken.

## 3. Vorgeschlagener Stack

| Baustein | Technologie | Warum |
|---|---|---|
| UI | **React + TypeScript + Vite** | Standard, schnelle Entwicklung, Touch-tauglich |
| Notendarstellung | **OpenSheetMusicDisplay (OSMD)** | Rendert [MusicXML](https://opensheetmusicdisplay.github.io/) im Browser (basiert auf VexFlow), hat einen Cursor zum Mitlaufen — genau das Warte-Modus-Muster |
| Alternative Ansicht | Eigene „Falling Notes"-Ansicht aus MIDI-Daten | Guter Einstieg für Kinder, ergänzend zur Notenschrift |
| Keyboard-Eingabe | **Web MIDI API** (USB/BLE) | Nativ in Chrome/Android, kein Plugin |
| Klang | **Web Audio API + Tone.js/Soundfont** (z. B. Salamander Grand Piano, frei lizenziert) | Playback, Begleit-Tracks, Vorspielen der Stücke |
| Songs/Inhalte | **MusicXML + MIDI**, erstellt mit **MuseScore** (kostenlos) | Kinderlieder/Klassik sind gemeinfrei — „Alle meine Entchen", „Hänschen klein", einfache Klassik. ⚠️ Aktuelle Pop-Songs sind urheberrechtlich geschützt — für den Privatgebrauch daheim unkritisch, aber nichts zum Veröffentlichen |
| Fortschritt | erst `localStorage`, später kleines Backend (z. B. Supabase) | MVP braucht keinen Server |

## 4. MVP und Roadmap

**Phase 0 — Machbarkeit (1 Abend):** Mini-Webseite, die per Web MIDI die gedrückten Tasten des Keyboards anzeigt. Damit ist das größte Risiko (Tablet ↔ Keyboard) sofort geklärt.

**Phase 1 — MVP „ein Lied lernen":**
- Ein Lied als MusicXML anzeigen (OSMD), Cursor läuft mit
- **Warte-Modus:** Cursor springt erst weiter, wenn die richtige(n) Taste(n) gedrückt wurden; falsche Taste → sanfter Hinweis
- Am Ende: Sterne-Bewertung (Richtigkeit), „Nochmal"-Knopf
- 3–5 Lieder auf ihrem Niveau

**Phase 2 — Motivation & Progression:**
- Level-Karte („Journey"): Lieder schalten sich frei, Sterne sammeln
- Hände getrennt üben, Tempo-Stufen, Abschnitts-Loops
- Performance-Modus mit Timing-Wertung und Begleit-Playback
- Übe-Streak, kleine Belohnungen (Avatar/Sticker), Übe-Erinnerung

**Phase 3 — Ausbau:**
- Notenlese-Minispiele (Note sehen → Taste drücken, gegen die Uhr)
- Eltern-Ansicht (Übezeit, Fortschritt)
- Optional: Mikrofon-Modus für einstimmige Übungen, Aufnahme-Funktion („für Oma aufnehmen")

## 5. Was wir konkret brauchen

1. **Hardware-Check:** Hat ihr Instrument USB-MIDI oder Bluetooth-MIDI? Falls USB: passendes Kabel/OTG-Adapter für das Samsung-Tablet (~10 €).
2. **Inhalte:** Liste ihrer aktuellen Stücke + Lieblingslieder; daraus 10–20 Songs in MuseScore setzen (oder freie MusicXML-Quellen nutzen).
3. **Entwicklung:** Repo aufsetzen (Vite + React + TS), Phase 0 bauen, dann iterativ mit der wichtigsten Testerin der Welt weiterentwickeln. 🙂

## Quellen

- [Web MIDI API — MDN](https://developer.mozilla.org/en-US/docs/Web/API/Web_MIDI_API) · [Web MIDI Browser-Support 2026](https://www.supersimplepiano.com/blog/web-midi-browser-compatibility-2026) · [Android MIDI (AOSP)](https://source.android.com/docs/core/audio/midi)
- [OpenSheetMusicDisplay](https://opensheetmusicdisplay.github.io/) · [OSMD auf GitHub](https://github.com/opensheetmusicdisplay/opensheetmusicdisplay)
- [Spotify Basic Pitch (Audio→MIDI, open source)](https://engineering.atspotify.com/meet-basic-pitch/)
- [Digitalpiano mit Tablet verbinden (USB/Bluetooth-Guide)](https://www.pianodreamers.com/midi-connection-guide/) · [Simply Piano: MIDI-Kabel unter Android](https://piano-help.hellosimply.com/en/articles/2627999-step-1-using-a-midi-cable-with-simply-piano-for-android)
- [Web Audio + Web MIDI für virtuelle Pianos (LogRocket)](https://blog.logrocket.com/exploring-web-audio-api-web-midi-api/) · [Piano-Sounds mit Web Audio](https://www.gregjopa.com/2023/03/piano-sounds-with-web-audio-api/)
