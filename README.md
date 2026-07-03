# 🎹 Piano — Klavierlernapp für Kinder

Projekt: Eine Klavier-Lernapp für eine 9-Jährige, nutzbar auf einem Samsung-Tablet (Android), als motivierende Ergänzung zum Klavierlernen.

## Status

📋 **Recherche-Phase** — Marktanalyse, Feature-Konzept und Technik-Vorschlag liegen vor:

| Dokument | Inhalt |
|---|---|
| [docs/01-marktrecherche.md](docs/01-marktrecherche.md) | Welche Apps es gibt, was sie können, was beim Lernen wirklich hilft |
| [docs/02-technik-und-architektur.md](docs/02-technik-und-architektur.md) | Notenerkennung (MIDI vs. Mikrofon), Plattformwahl, Stack, MVP-Roadmap |

## Kurzfassung der Empfehlung

1. **Progressive Web App (PWA)** mit React/TypeScript — läuft direkt in Chrome auf dem Samsung-Tablet, installierbar wie eine App, kein Play-Store nötig, schnellste Iteration.
2. **MIDI-first**: Wenn ein Digitalpiano/Keyboard mit USB- oder Bluetooth-MIDI vorhanden ist, ist die Tonerkennung 100 % zuverlässig (Web MIDI API wird von Chrome auf Android unterstützt). Mikrofon-Erkennung ist deutlich schwieriger und kommt ggf. später.
3. **Didaktik-Kern**: Warte-Modus (App wartet auf die richtige Taste), echte Notenschrift von Anfang an (OpenSheetMusicDisplay), kleinschrittige Level, Sterne & Belohnungen, bekannte Kinderlieder.
4. **Marktlücke**: Die beste Kinder-App (Piano Maestro) gibt es nur fürs iPad — auf Android gibt es wenig wirklich Kindgerechtes. Eine personalisierte eigene App (ihre Lieder, ihr Avatar, ihr Tempo) ist hier ein echter Gewinn.
