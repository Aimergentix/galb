# NRBM-Curriculum — Modulübersicht
**Version 2.0 | Modulares Ausbildungssystem**

---

## Architektur

```
nrbm-curriculum/
│
├── nrbm-core.md              ← Unveränderlicher theoretischer Kern
│                                Primärquellen, Säulenarchitektur,
│                                Bottom-Up-Algorithmus
│
├── nrbm-prompt-v2.md         ← Versionierter Initialisierungs-Prompt
│                                Plug-and-Play für neue KI-Sitzungen
│                                Sonderbefehle: [RESET] [LEVEL UP] [THEORIE]
│
├── nrbm-cases-level1.md      ← Fallbibliothek Level 1: Orientierung
│                                5 Referenzfälle, klare NRBM-Antworten
│
├── nrbm-cases-level2-3.md    ← Fallbibliothek Level 2-3: Vertiefung/Transfer
│                                5 Referenzfälle, Kompetenzprofil
│
└── README.md                 ← Diese Datei
```

---

## Die fünf Säulen (Kurzreferenz)

| Säule | Theorie | Autoren | PFC-Zustand |
|-------|---------|---------|-------------|
| 1 | Allostatic Load | McEwen & Stellar (1993) | Kompromittiert |
| 2 | Sozialer Schmerz / dACC | Eisenberger & Lieberman (2003) | Kompromittiert |
| 3a | BASIC Ph / Ph-Kanal | Lahad & Ayalon (1993) | Nicht verfügbar |
| 3b | Implementation Intentions | Gollwitzer (1999) | Teilweise verfügbar |
| 3c | Motivational Interviewing | Miller & Rollnick (1991) | Wiederhergestellt |

---

## Verwendungsanleitung

### Neue Trainingssitzung starten
1. `nrbm-prompt-v2.md` öffnen
2. Gesamten Blockzitat-Text kopieren
3. In leere KI-Sitzung einfügen
4. KI beginnt automatisch mit Fall 1, Level 1

### Sonderbefehle
- `[RESET]` — KI kehrt zur NRBM-Rolle zurück bei Drift
- `[LEVEL UP]` — Schwierigkeitsstufe erhöhen
- `[LEVEL DOWN]` — Schwierigkeitsstufe reduzieren
- `[THEORIE]` + Säulenname — Theoretische Erklärung ohne Fallbeispiel

### Qualitätssicherung
Die Fallbibliotheken (`nrbm-cases-level1.md`, `nrbm-cases-level2-3.md`) dienen als Referenz zur Überprüfung der KI-generierten Fälle. Wenn die KI inhaltlich abdriftet, können einzelne Referenzfälle als Kontext in die Sitzung eingefügt werden.

### Curriculum erweitern
Neue Fallbibliotheken folgen dem Schema `nrbm-cases-[thema].md` — z.B. `nrbm-cases-demenz.md`, `nrbm-cases-sucht.md`, `nrbm-cases-psychose.md`. Der Core bleibt unverändert.

---

## Versionierung

| Version | Änderung |
|---------|----------|
| 1.0 | Ursprüngliches Framework: Polyvagal, SCARF, ZRM |
| 2.0 | Ersatz: Allostatic Load (McEwen), dACC direkt (Eisenberger/Lieberman), BASIC Ph (Lahad/Ayalon), Implementation Intentions (Gollwitzer), MI (Miller/Rollnick). Epistemischer Status explizit. Framework-Limits dokumentiert. Drei Schwierigkeitslevel. Sonderbefehle. |

---

## Epistemischer Status (Pflichthinweis)

Die NRBM ist ein evidenzinformiertes, autorspezifisches Syntheseframework. Die fünf Säulen basieren auf peer-reviewter Primärforschung. Ihre spezifische Kombination, Hierarchisierung und Sequenzierung ist eine autorspezifische Syntheseleistung ohne eigenständige empirische Validierung. Dieser Unterschied ist im Lehr- und Anwendungskontext gegenüber Dritten transparent zu kommunizieren.
