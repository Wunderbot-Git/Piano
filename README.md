# 🎹 Piano — Klavierlernapp für Kinder

Projekt: Eine Klavier-Lernapp für eine 9-Jährige, nutzbar auf einem Samsung-Tablet (Android), als motivierende Ergänzung zum Klavierlernen.

## Status

🎹 **MVP „Klavierheldin" ist gebaut** — eine PWA mit:

- **MIDI-Anbindung** (Web MIDI API): Keyboard per USB-Kabel oder Bluetooth ans Tablet, Verbindungsstatus auf der Startseite
- **Lern-Modus mit Warte-Modus**: Farbige Noten mit Buchstaben auf echten Notenlinien; die Melodie läuft erst weiter, wenn die richtige Taste kommt; falsche Tasten blinken rot
- **4 Kinderlieder** (Alle meine Entchen, Hänschen klein, Bruder Jakob, Ode an die Freude) mit Liedtext unter den Noten
- **Sterne-Bewertung** (1–3 ⭐) mit gespeichertem Bestwert pro Lied
- **Bildschirm-Klaviatur** mit Klang — funktioniert auch ganz ohne Keyboard
- **Freies Spiel** und als PWA installierbar („Zum Startbildschirm hinzufügen")

### Starten

```bash
npm install
npm run dev -- --host   # dann die angezeigte URL am Tablet öffnen (gleiches WLAN)
```

Für die Nutzung auf dem Tablet: Repo auf GitHub Pages deployen (Workflow liegt bei, in den Repo-Einstellungen unter *Pages* die Quelle „GitHub Actions" wählen) — Web MIDI braucht HTTPS, Pages liefert das. Dann in Chrome öffnen und „Zum Startbildschirm hinzufügen".

## Recherche

📋 Marktanalyse, Feature-Konzept und Technik-Vorschlag:

| Dokument | Inhalt |
|---|---|
| [docs/01-marktrecherche.md](docs/01-marktrecherche.md) | Welche Apps es gibt, was sie können, was beim Lernen wirklich hilft |
| [docs/02-technik-und-architektur.md](docs/02-technik-und-architektur.md) | Notenerkennung (MIDI vs. Mikrofon), Plattformwahl, Stack, MVP-Roadmap |

## Kurzfassung der Empfehlung

1. **Progressive Web App (PWA)** mit React/TypeScript — läuft direkt in Chrome auf dem Samsung-Tablet, installierbar wie eine App, kein Play-Store nötig, schnellste Iteration.
2. **MIDI-first**: Wenn ein Digitalpiano/Keyboard mit USB- oder Bluetooth-MIDI vorhanden ist, ist die Tonerkennung 100 % zuverlässig (Web MIDI API wird von Chrome auf Android unterstützt). Mikrofon-Erkennung ist deutlich schwieriger und kommt ggf. später.
3. **Didaktik-Kern**: Warte-Modus (App wartet auf die richtige Taste), echte Notenschrift von Anfang an (OpenSheetMusicDisplay), kleinschrittige Level, Sterne & Belohnungen, bekannte Kinderlieder.
4. **Marktlücke**: Die beste Kinder-App (Piano Maestro) gibt es nur fürs iPad — auf Android gibt es wenig wirklich Kindgerechtes. Eine personalisierte eigene App (ihre Lieder, ihr Avatar, ihr Tempo) ist hier ein echter Gewinn.
