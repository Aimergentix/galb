# Build-Prozess-Konzept — Sachkunde Berufsbetreuer

Status: Verbindliches Prozesskonzept. Keine finale juristische Freigabe.

## Zweck

Quellengebundener, gategesteuerter Modulbau fuer die Sachkundeausbildung Berufsbetreuer.
GALB ist Lernumgebung und Wissensfabrik zugleich: Module werden nacheinander befuellt und dienen sofort dem Lernen.

Zielgruppe: Menschen und KI-Agenten. Ergebnisstatus: Grundfassung / Arbeitsfassung.

## Grundprinzipien

1. Prozesspruefend, nicht kreativ erweiternd.
2. Amtliche Quellen vor Ausbildungsquellen.
3. Unsicherheit sichtbar (`Noch zu pruefen`, `potenziell veraltet`, `Stand unklar`).
4. Zwei Gate-Ebenen: Quellen-Gate (darf geschrieben werden?) und Gate-Pruefung (ist Geschriebenes tragfaehig?).
5. Abgeleitete Formate (Kurzfassung, Fragen, Karteikarten, Falltraining) ohne neue Fachaussagen.

## Hot-Module (aktiv)

| Modul | Status | Rolle |
|-------|--------|-------|
| 01 | fertig | Referenz/Vorlage |
| 02 | aktiv | Fabrik-Build |
| 06 | aktiv | Legacy-Layout, Sonderfall |
| 07 | aktiv | Lernnotiz-Modus (Notizen, FAQ) |
| 08 | aktiv | Gate-Muster, Kap. 01–02 fertig |
| 10 | aktiv | Fabrik-Build |

Module 03, 04, 05, 09, 11: kalt — kein aktiver Build-Fokus.

## Zwei Arbeitsmodi

**fabrik** — Volle Gate-Pipeline (Quellenverzeichnis → Quellen-Gate → Lernskript → abgeleitete Formate → Gate-Pruefung). Fuer Module 02, 08, 10.

**lernnotiz** — Leichte Bearbeitung (Notizen, Frage-Antworten, Aufgaben) ohne vollen Output-Stack. Fuer Modul-07-Stil. Keine neuen Normaussagen ohne Quelle.

## Modul-Scaffold

```text
Modul-XX/
  README.md
  START-HERE.md          → verweist auf Sachkunde/standards + prompts
  standards/             → 01-Projektstandard.md
  inhalte/
    02-Inhalt-Modul.md   → BtRegV-Gliederung (kanonischer Name)
  sources/
    official/
    training/
    working-notes/
  builds/modul-XX/
  output/
    lernskript/
    kurzfassung/
    pruefungsfragen/
    falltraining/        → Pflicht pro Kapitel (Schritt 5b)
    quellen/
```

## Quellenhierarchie

| Rang | Quelle |
|------|--------|
| 1 | Gesetze im Internet / amtliche Normtexte |
| 2 | BtRegV-Anlage |
| 3 | BGBl. / amtliche Verkuendung |
| 4 | BT-Drucksachen |
| 5 | Ausbildungsquellen |
| 6 | Arbeitsnotizen |

Markierungen: vor 01.01.2023 → `potenziell veraltet`; ohne Stand → `Stand unklar`; nur Ausbildung → `nicht primaer belastbar`.

## Gate-System

### Phase A — Vor Ausarbeitung

| Schritt | Datei | Prueft |
|---------|-------|--------|
| Strukturdiagnose | `builds/.../Strukturdiagnose-Modul-XX-Grundfassung.md` | BtRegV-Kapitel |
| Quellenverzeichnis | `output/quellen/Amtliches-Quellenverzeichnis-...` | Normfundstellen |
| Quellen-Gate | `builds/.../Quellen-Gate-Kapitel-YY-Grundfassung.md` | 4 Untergates |

Quellen-Gate: Struktur, Amtliche Basis, Aktualitaet, Ausbildungsquellen.
Entscheidung: bestanden / teilweise / nicht bestanden → bei `nicht bestanden`: STOP.

### Phase B — Ausarbeitung (nur bei Freigabe)

Lernskript (14 Abschnitte), Kurzfassung, Pruefungsfragen, Karteikarten, Falltraining (Schritt 5b, Pflicht).

### Phase C — Nach Ausarbeitung

Gate-Pruefung (7 Gates): Struktur, Quellen, Aktualitaet, Ebenen, Pruefung, Praxis, Konsistenz/Ableitung.

## Stop-Regeln

Stopp vor Lernskript bei: fehlende Normtexte, unklarer Reformstand, Ausbildung als einzige Grundlage, widerspruechliche Zitate, Kapitel nur durch freie Ergaenzung fuellbar.

## Kapitelrisiken / Sperren (Pflicht)

- Nicht ohne Zusatzquelle ausbauen
- Aktualitaetssensible Punkte
- Nur nachrangig belegte Punkte

Beispiele: keine Betraege ohne Verordnung; keine lokalen KdU-Grenzen als Bundesrecht; keine Rechtsprechung ohne Fundstelle.

## Dateikonventionen

| Typ | Muster |
|-----|--------|
| Quellenverzeichnis | `output/quellen/Amtliches-Quellenverzeichnis-Modul-XX-Kapitel-YY.md` |
| Quellen-Gate | `builds/modul-XX/Quellen-Gate-Kapitel-YY-Grundfassung.md` |
| Lernskript | `output/lernskript/Modul-XX-Kapitel-YY-{Thema}.md` |
| Falltraining | `output/falltraining/Falltraining-Modul-XX-Kapitel-YY-{Thema}.md` |
| Falltraining-Quellen | `standards/03-Falltraining-Quellen-Matrix.md` |
| Gate-Pruefung | `builds/modul-XX/Gate-Pruefung-Kapitel-YY-Grundfassung.md` |

## Referenzmodule

- Vollstaendig: Modul-01 (6 Kapitel)
- Gate-Muster: Modul-08 (getrenntes Quellen-Gate)
- Nicht kopieren: Modul-06 (Legacy)

## Abgrenzung

Ersetzt keine juristische Pruefung. Qualitaet vor Geschwindigkeit.
