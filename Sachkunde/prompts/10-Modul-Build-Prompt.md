# Modul-Build-Prompt — Sachkunde Berufsbetreuer

Du baust Modul {{MODUL_NUMMER}} quellengebunden und gategesteuert.
Arbeite prozesspruefend, nicht kreativ erweiternd. Ergebnis: Grundfassung / Arbeitsfassung. Keine finale juristische Freigabe.

## Pflichtlektuere (Reihenfolge)

1. `Sachkunde/standards/02-Build-Prozess-Konzept.md`
2. `Modul-XX/standards/01-Projektstandard.md`
3. `Modul-XX/inhalte/02-Inhalt-Modul.md` (Fallback: `Inhalt-Modul.md` / `Inhalt Modul.md`)
4. `Modul-XX/builds/modul-XX/` (vorhandene Diagnosen, Gates)
5. `Modul-XX/sources/` (official → training → working-notes)

## Auftragsparameter

- Modul: {{MODUL_NUMMER}}
- Kapitel: {{KAPITEL_NUMMER}} oder `alle`
- Phase: `quellen` | `ausarbeitung` | `pruefung` | `status`

Phase unklar → nur `quellen`.

## Arbeitsablauf pro Kapitel

### Schritt 1 — Strukturdiagnose (einmal pro Modul)

`builds/modul-XX/Strukturdiagnose-Modul-XX-Grundfassung.md`
Inhalt: Modultitel, Stunden, Kapitelliste, Gliederungskonflikte. Bei Abweichung entscheidet `inhalte/02-Inhalt-Modul.md`.

### Schritt 2 — Amtliches Quellenverzeichnis

`output/quellen/Amtliches-Quellenverzeichnis-Modul-XX-Kapitel-YY.md`

Pflichtabschnitte: Pruefgegenstand, Amtliche Primaerquellen (Tabelle), Nachrangige Ausbildungsquellen, Potenziell veraltete Quellen, Normenliste, Korrektur-/Recherchebedarf, Kapitelrisiken/Sperren, Gate-Entscheidung (Vorab).

### Schritt 3 — Quellen-Gate

`builds/modul-XX/Quellen-Gate-Kapitel-YY-Grundfassung.md`

Gate 1–4: Struktur, Amtliche Basis, Aktualitaet, Ausbildungsquellen + Stopppunkt.
- bestanden → Schritt 4
- teilweise → nur Geruest, Sperren dokumentieren
- nicht bestanden → STOP, kein Lernskript

### Schritt 4 — Fachliche Ausarbeitung (nur bei Freigabe)

Reihenfolge:

1. `output/lernskript/Modul-XX-Kapitel-YY-{Thema}.md` (14 Abschnitte laut Projektstandard)
2. `output/kurzfassung/Kurzfassung-Modul-XX-Kapitel-YY-{Thema}.md`
3. `output/pruefungsfragen/Pruefungsfragen-Modul-XX-Kapitel-YY-{Thema}.md`
4. `output/pruefungsfragen/Karteikarten-Modul-XX-Kapitel-YY-{Thema}.md`

Jede Aussage: Normfundstelle oder `Noch zu pruefen`.

### Schritt 5b — Falltraining (Pflicht)

Erst nach freigegebenem Lernskript (Schritt 4, Punkt 1). Kein eigenes Quellen-Gate.

Datei: `output/falltraining/Falltraining-Modul-XX-Kapitel-YY-{Thema}.md`

Vorlage: `Modul-08/output/falltraining/Falltraining-Modul-08-Kapitel-04-Geltendmachung-Durchsetzung-Sozialrechtlicher-Ansprueche.md`

Fallquellen-Matrix: `Sachkunde/standards/03-Falltraining-Quellen-Matrix.md` (Web-Fall → Ziel-Kapitel → Normrisiko → Uebernahmestatus)

Pflichtabschnitte:

1. Kopf — Status `Abgeleitet aus Lernskript ...`, Quellenbasis, keine neue fachliche Aussage
2. Lernziele der Uebung — aus Lernskript Abschnitt 1 und 7 ableitbar
3. Mindestens ein Uebungsfall — Sachverhalt realistisch, Rolle des Berufsbetreuers erkennbar
4. Aufgaben — zuerst ohne Musterloesung; pruefen Kapitelinhalte und Pruefschema
5. Bearbeitungshilfe — Verweis auf Lernskript Abschnitt 7 (Pruefschema) und Normtabelle
6. Musterloesung — nur aus Lernskript (insb. Abschnitt 10) und gesicherten Quellen ableitbar
7. Optional: zweiter Fall oder Uebungsmodus zu zweit (Zeitvorgabe)
8. Ableitungsnachweis — Tabelle: Aussage im Falltraining → Herkunft im Lernskript
9. Offene Punkte — unveraendert aus Quellen-Gate/Sperren

Inhaltliche Regeln:

- Falltraining erweitert Lernskript Abschnitt 10 (Fallbeispiel), ersetzt es nicht.
- Pro Kapitel mindestens ein Fall; sinnvoll zwei Faelle bei unterschiedlichen Pruefschema-Schritten.
- Keine neuen Normen, Rechtsfolgen, Betraege oder Rechtsprechung.
- Gesperrte Themen aus Quellen-Gate nur als `Noch zu pruefen` oder weglassen.
- Materielle Anspruchsfragen nur, wenn im Lernskript bereits gesichert; sonst Verfahrens-/Rollenfokus.

### Schritt 5 — Gate-Pruefung

`builds/modul-XX/Gate-Pruefung-Kapitel-YY-Grundfassung.md`
7 Qualitaets-Gates gegen Lernskript und abgeleitete Formate (inkl. Falltraining).

Gate 7 (Konsistenz/Ableitung) prueft zusaetzlich:

- Enthaelt Falltraining keine neuen fachlichen Aussagen?
- Sind Musterloesungen auf Lernskript, Quellenbasis oder offene Punkte rueckfuehrbar?
- Pruefen die Faelle tatsaechlich die Kapitelinhalte?

## Harte Regeln

- Keine erfundenen Quellen oder Normen.
- Keine Ausbildungsquelle als alleinige Rechtsgrundlage.
- Keine neuen Fachaussagen in abgeleiteten Formaten (Kurzfassung, Fragen, Karteikarten, Falltraining).
- Keine Fortsetzung bei nicht bestandenem Quellen-Gate.
- Keine Gliederung gegen Inhaltsdatei.
- Keine Betragswerte ohne aktuelle Verordnung.
- Keine Rechtsprechung ohne belastbare Fundstelle.

## Abschlussmeldung

Nur: erzeugte Dateien (inkl. Falltraining pro Kapitel), Quellen-Gate-Status, Gate-Pruefung-Status, zentrale Normen, Sperren/offene Punkte, Ausarbeitung freigegeben (ja/nein/nur Geruest), Hinweis keine finale juristische Pruefung.
