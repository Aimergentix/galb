---
name: Sachkunde Build-Konzept
overview: "Zwei zentrale Artefakte auf Sachkunde-Ebene: ein vereinheitlichtes Prozesskonzept (Meta-Ebene) und ein operativer Modul-Build-Prompt (Ausführungsebene). Sie konsolidieren die bewährte Gate-Logik aus Modul-01/08, beseitigen Inkonsistenzen und machen den Ablauf für Module 02–11 direkt nutzbar."
todos:
  - id: create-sachkunde-standards
    content: Sachkunde/standards/02-Build-Prozess-Konzept.md anlegen (vereinheitlichtes Konzept)
    status: pending
  - id: create-module-prompt
    content: Sachkunde/prompts/Modul-Build-Prompt.md anlegen (operativer Prompt mit Platzhaltern)
    status: pending
  - id: create-sachkunde-start
    content: Sachkunde/START-HERE.md als zentralen Einstieg erstellen
    status: pending
  - id: normalize-inhalte-filenames
    content: inhalte/02-Inhalt-Modul.md als kanonischen Namen in Modul-01 und Modul-08 durchsetzen
    status: pending
  - id: update-module-references
    content: Modul-README/START-HERE und alte Prompts auf neue Artefakte verweisen
    status: pending
  - id: pilot-modul-08-kap02
    content: Modul-08 Kapitel 02 als ersten Testlauf mit neuem Prompt ausarbeiten
    status: pending
isProject: false
---

# Verbessertes Sachkunde-Build-Konzept und Modul-Prompt

## Ausgangslage (Kurzbefund)

Das eingereichte Konzept entspricht bereits [`Sachkunde/Modul-08/prompts/09-Generischer-Modul-Build-Prototyp.md`](Sachkunde/Modul-08/prompts/09-Generischer-Modul-Build-Prototyp.md). In der Praxis existieren jedoch **drei parallele Prompt-Versionen** (07, 08, 09), **zwei Gate-Modelle** (4-Gate-Quellen-Gate vs. 7-Gate-Qualitätsprüfung), **Dateinamen-Inkonsistenzen** (`02-Inhalt-Modul.md` vs. `Inhalt-Modul.md` / `Inhalt Modul.md`) und **keine Sachkunde-Einstiegsebene**.

Bewährt und beizubehalten:
- Getrenntes **Quellen-Gate vor** und **Gate-Prüfung nach** fachlicher Ausarbeitung (Modul-08-Muster)
- Harte Quellenhierarchie und Stop-Regeln
- Kapitelstruktur aus [`standards/01-Projektstandard.md`](Sachkunde/Modul-01/standards/01-Projektstandard.md)
- Referenz-Outputs aus Modul-01 (vollständig) und Modul-08 Kapitel 01

---

## Philosophische Kernidee (in die Artefakte eingebettet)

Der Prozess ist kein „Schreib-Prompt“, sondern ein **epistemisches Sicherungssystem**:

```mermaid
flowchart LR
  subgraph vor [Vor der Ausarbeitung]
    S[Strukturdiagnose]
    Q[Quellenverzeichnis]
    GQ[Quellen-Gate]
  end
  subgraph bau [Nur bei Freigabe]
    L[Lernskript]
    A[Abgeleitete Formate]
  end
  subgraph nach [Nach der Ausarbeitung]
    GP[Gate-Pruefung]
  end
  S --> Q --> GQ
  GQ -->|bestanden/teilweise| L --> A --> GP
  GQ -->|nicht bestanden| STOP[Stopp: nur Quellenluecken]
```

**Kreativ, aber verständlich** heißt: Eine klare Dreiteilung (Vor-Gate → Bau → Nach-Gate), sichtbare Unsicherheit statt stiller Lücken, und abgeleitete Formate als **Kompression**, nicht als Erweiterung.

---

## Ziel-Ablage (nach Freigabe)

| Artefakt | Pfad |
|----------|------|
| Vereinheitlichtes Konzept | [`Sachkunde/standards/02-Build-Prozess-Konzept.md`](Sachkunde/standards/02-Build-Prozess-Konzept.md) |
| Operativer Modul-Prompt | [`Sachkunde/prompts/Modul-Build-Prompt.md`](Sachkunde/prompts/Modul-Build-Prompt.md) |
| Sachkunde-Einstieg | [`Sachkunde/START-HERE.md`](Sachkunde/START-HERE.md) (kurz, verweist auf Konzept + Prompt) |

Modul-Ordner erhalten nur **Symlinks oder Verweise** in `START-HERE.md` — keine erneute Prompt-Kopie pro Modul.

**Kanonical Fix:** Modulstrukturdatei heißt überall `inhalte/02-Inhalt-Modul.md` (bestehende Dateien umbenennen bei Implementierung).

---

## Artefakt 1: Vereinheitlichtes Konzept

```markdown
# Build-Prozess-Konzept — Sachkunde Berufsbetreuer

Status: Verbindliches Prozesskonzept. Keine finale juristische Freigabe.

## Zweck

Dieses Konzept regelt, wie Module der Sachkundeausbildung Berufsbetreuer
quellengebunden und gategesteuert in Lernmaterial überführt werden.

Zielgruppe: Menschen und KI-Agenten, die Modul-XX bearbeiten.
Ergebnisstatus aller Artefakte: Grundfassung / Arbeitsfassung.

## Grundprinzipien

1. Prozessprüfend, nicht kreativ erweiternd.
2. Amtliche Quellen vor Ausbildungsquellen.
3. Unsicherheit sichtbar machen (`Noch zu prüfen`, `potenziell veraltet`, `Stand unklar`).
4. Zwei getrennte Gate-Ebenen:
   - Quellen-Gate (darf geschrieben werden?)
   - Gate-Prüfung (ist Geschriebenes tragfähig?)
5. Abgeleitete Formate fügen keine neuen Fachaussagen hinzu.

## Modul-Scaffold

Jedes Modul folgt dieser Struktur:

Modul-XX/
  README.md
  START-HERE.md          → verweist auf Sachkunde/standards + prompts
  standards/             → Kopie oder Verweis auf 01-Projektstandard.md
  inhalte/
    02-Inhalt-Modul.md   → verbindliche BtRegV-Gliederung
  sources/
    official/            → Fundstellen-Inventare, Normtext-URLs
    training/            → Ausbildungsskripte (nachrangig)
    working-notes/       → Hinweise (nicht belastbar)
  builds/modul-XX/       → Diagnosen, Gates, Status
  output/
    lernskript/
    kurzfassung/
    pruefungsfragen/     → inkl. Karteikarten
    falltraining/        → optional, Phase 2, gleiche Ableitungsregel
    quellen/

## Quellenhierarchie

| Rang | Quelle | Rolle |
|------|--------|-------|
| 1 | Gesetze im Internet / amtliche Normtexte | Primär |
| 2 | BtRegV-Anlage | Struktur- und Inhaltsrahmen |
| 3 | BGBl. / amtliche Verkündung | Aktualität, Beträge |
| 4 | BT-Drucksachen / Gesetzesmaterialien | Auslegung, wenn nötig |
| 5 | Ausbildungsquellen | Didaktik, Hinweise |
| 6 | Arbeitsnotizen | Recherchehinweise |

Markierungen:
- vor 01.01.2023 → `potenziell veraltet` (Vormundschafts-/Betreuungsrechtsreform)
- ohne Stand → `Stand unklar`
- nur Ausbildung → `nicht primär belastbar`
- widersprüchliche Zitate → `Korrekturbedarf`

## Gate-System (vereinheitlicht)

### Phase A — Vor der Ausarbeitung

| Gate | Datei | Prüft |
|------|-------|-------|
| Struktur | builds/.../Strukturdiagnose-Modul-XX-Grundfassung.md | BtRegV-Kapitel, Gliederungskonflikte |
| Quellen | output/quellen/Amtliches-Quellenverzeichnis-... | Normfundstellen, Lücken |
| Quellen-Gate | builds/.../Quellen-Gate-Kapitel-YY-Grundfassung.md | 4 Untergates (s.u.) |

Quellen-Gate Untergates:
1. Struktur — Kapitel aus 02-Inhalt-Modul.md erkannt
2. Amtliche Quellenbasis — zentrale Normen vorhanden
3. Aktualität — Reformstand dokumentiert
4. Ausbildungsquellen — nicht alleinige Grundlage

Entscheidung: bestanden / teilweise bestanden / nicht bestanden
→ bei `nicht bestanden`: STOP, keine Lernfassung

### Phase B — Fachliche Ausarbeitung (nur bei Freigabe)

Artefakte je Kapitel:
- Lernskript (14-Pflichtabschnitte laut Projektstandard)
- Kurzfassung, Prüfungsfragen, Karteikarten
- Falltraining (optional, gleiche Ableitungsregel)

### Phase C — Nach der Ausarbeitung

Gate-Prüfung (7 Gates aus Projektstandard):
Struktur → Quellen → Aktualität → Ebenen → Prüfung → Praxis → Konsistenz/Ableitung

## Stop-Regeln

Stopp vor Lernskript, wenn:
- zentrale amtliche Normtexte fehlen
- Reformstand unklar
- Ausbildungsquellen einzige Grundlage wären
- Normzitate widersprüchlich/veraltet
- Kapitel nur durch freie Ergänzung füllbar wäre

Dann nur: Quellenverzeichnis + Quellen-Gate + dokumentierte Lücken.

## Kapitelrisiken / Sperren (Pflicht je Kapitel)

- Nicht ohne Zusatzquelle ausbauen
- Aktualitätssensible Punkte
- Nur nachrangig belegte Punkte
- Nicht in dieses Kapitel vorziehen

Beispiel-Sperren: keine Beträge ohne Verordnung; keine Rechtsprechung ohne Fundstelle.

## Dateikonventionen

| Typ | Muster |
|-----|--------|
| Quellenverzeichnis | output/quellen/Amtliches-Quellenverzeichnis-Modul-XX-Kapitel-YY.md |
| Quellen-Gate | builds/modul-XX/Quellen-Gate-Kapitel-YY-Grundfassung.md |
| Lernskript | output/lernskript/Modul-XX-Kapitel-YY-{Thema}.md |
| Kurzfassung | output/kurzfassung/Kurzfassung-Modul-XX-Kapitel-YY-{Thema}.md |
| Prüfungsfragen | output/pruefungsfragen/Pruefungsfragen-Modul-XX-Kapitel-YY-{Thema}.md |
| Karteikarten | output/pruefungsfragen/Karteikarten-Modul-XX-Kapitel-YY-{Thema}.md |
| Gate-Prüfung | builds/modul-XX/Gate-Pruefung-Kapitel-YY-Grundfassung.md |
| Modulstatus | builds/modul-XX/Modul-XX-Gesamtstatus-Grundfassung.md |

## Referenzmodule

- Vollständiger Ablauf: Modul-01 (6 Kapitel, Gesamtskript)
- Aktuelles Gate-Muster: Modul-08 (getrenntes Quellen-Gate, Kapitel 01 komplett)
- Nicht kopieren: Modul-06 (Legacy-Layout)

## Abgrenzung

Dieses Konzept ersetzt keine juristische Prüfung.
Es skaliert bewusst Qualität vor Geschwindigkeit.
```

---

## Artefakt 2: Modul-Build-Prompt (Entwurf)

```markdown
# Modul-Build-Prompt — Sachkunde Berufsbetreuer

Du baust Modul {{MODUL_NUMMER}} quellengebunden und gategesteuert.
Arbeite prozessprüfend, nicht kreativ erweiternd.
Alle Ergebnisse: Grundfassung / Arbeitsfassung. Keine finale juristische Freigabe.

## Pflichtlektüre (in dieser Reihenfolge)

1. Sachkunde/standards/02-Build-Prozess-Konzept.md
2. Modul-XX/standards/01-Projektstandard.md
3. Modul-XX/inhalte/02-Inhalt-Modul.md
4. Modul-XX/builds/modul-XX/ (vorhandene Diagnosen, Gates, Status)
5. Modul-XX/sources/ (official → training → working-notes)

## Auftragsparameter

- Modul: {{MODUL_NUMMER}} (z.B. 08)
- Kapitel: {{KAPITEL_NUMMER}} (z.B. 02) oder `alle`
- Phase: `quellen` | `ausarbeitung` | `pruefung` | `status`

Wenn Phase unklar: nur Quellenphase ausführen.

## Arbeitsablauf pro Kapitel

### Schritt 1 — Strukturdiagnose (einmal pro Modul)

Erzeuge oder aktualisiere:
`builds/modul-XX/Strukturdiagnose-Modul-XX-Grundfassung.md`

Inhalt: Modultitel, Stunden, Kapitelliste, Gliederungskonflikte mit
Ausbildungsquellen, Struktur-Gate-Entscheidung.

Bei Gliederungsabweichung entscheidet `inhalte/02-Inhalt-Modul.md`.

### Schritt 2 — Amtliches Quellenverzeichnis

Erzeuge:
`output/quellen/Amtliches-Quellenverzeichnis-Modul-XX-Kapitel-YY.md`

Pflichtabschnitte:
- Prüfgegenstand
- Amtliche Primärquellen (Tabelle)
- Nachrangige Ausbildungsquellen (Tabelle)
- Potenziell veraltete Quellen (Tabelle)
- Normenliste für die Lernfassung (Tabelle)
- Korrektur- und Recherchebedarf
- Kapitelrisiken / Sperren
- Gate-Entscheidung (Vorab)

### Schritt 3 — Quellen-Gate

Erzeuge:
`builds/modul-XX/Quellen-Gate-Kapitel-YY-Grundfassung.md`

Prüfe Gate 1–4 (Struktur, Amtliche Basis, Aktualität, Ausbildungsquellen)
und Stopppunkt-Prüfung.

Entscheidung:
- bestanden → weiter zu Schritt 4
- teilweise bestanden → nur Gerüst/Arbeitsfassung, Sperren dokumentieren
- nicht bestanden → STOP. Kein Lernskript.

### Schritt 4 — Fachliche Ausarbeitung (nur bei Freigabe)

Erzeuge in dieser Reihenfolge:

1. `output/lernskript/Modul-XX-Kapitel-YY-{Thema}.md`
   (14 Abschnitte laut Projektstandard)
2. `output/kurzfassung/Kurzfassung-Modul-XX-Kapitel-YY-{Thema}.md`
3. `output/pruefungsfragen/Pruefungsfragen-Modul-XX-Kapitel-YY-{Thema}.md`
4. `output/pruefungsfragen/Karteikarten-Modul-XX-Kapitel-YY-{Thema}.md`
5. optional: `output/falltraining/Falltraining-Modul-XX-Kapitel-YY-{Thema}.md`

Jede Aussage braucht Normfundstelle oder Markierung `Noch zu prüfen`.

### Schritt 5 — Gate-Prüfung

Erzeuge:
`builds/modul-XX/Gate-Pruefung-Kapitel-YY-Grundfassung.md`

Prüfe alle 7 Qualitäts-Gates gegen Lernskript und abgeleitete Formate.

## Harte Regeln

- Keine erfundenen Quellen oder Normen.
- Keine Ausbildungsquelle als alleinige Rechtsgrundlage.
- Keine neuen Fachaussagen in Kurzfassung, Fragen, Karteikarten, Falltraining.
- Keine Fortsetzung bei nicht bestandenem Quellen-Gate.
- Keine Gliederung gegen 02-Inhalt-Modul.md.
- Keine Betragswerte ohne aktuelle Verordnung.
- Keine Rechtsprechung ohne belastbare Fundstelle.

## Abschlussmeldung (nur diese Punkte)

- Erzeugte Dateien (Liste)
- Quellen-Gate-Status
- Gate-Prüfung-Status (falls ausgeführt)
- Zentrale Normen
- Sperren / offene Punkte
- Fachliche Ausarbeitung freigegeben: ja / nein / nur Gerüst
- Hinweis: keine finale juristische Prüfung ersetzt
```

---

## Verbesserungen gegenüber dem Eingangskonzept

| Problem | Lösung im neuen Artefakt |
|---------|--------------------------|
| 3 parallele Prompts (07/08/09) | Ein Prompt `Modul-Build-Prompt.md` + Konzept als Meta-Dokument |
| Gate-Nummerierung widersprüchlich | Drei Phasen (Vor/Bau/Nach) mit klarer Zuordnung |
| `02-Inhalt-Modul.md` vs. Ist-Dateinamen | Kanonischer Name festgelegt, Umbenennung bei Rollout |
| Prompt-Kopien pro Modul | Zentrale Ablage unter `Sachkunde/` |
| Pilot-Phasen in Prompt 08 | Entfernt; nur noch operativer 5-Schritt-Ablauf |
| Falltraining nie befüllt | Als optional Phase 2 mit gleicher Ableitungsregel |
| Kein Sachkunde-Einstieg | `Sachkunde/START-HERE.md` als Router |

---

## Implementierungsschritte (nach Plan-Freigabe)

1. `Sachkunde/standards/` und `Sachkunde/prompts/` anlegen
2. Konzept- und Prompt-Dateien schreiben (Inhalt oben)
3. `Sachkunde/START-HERE.md` erstellen
4. Bestehende `inhalte/`-Dateien in Modul-01 und Modul-08 auf `02-Inhalt-Modul.md` umbenennen
5. Modul-START-HERE-Dateien auf zentrale Artefakte verweisen
6. Alte Prompts 07/08/09 mit Verweis „ersetzt durch 10“ deprecaten (nicht löschen)
7. Modul-08 Kapitel 02–05: Phase `ausarbeitung` als erster Anwendungsfall
