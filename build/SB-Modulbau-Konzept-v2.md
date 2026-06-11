# Sachkunde Berufsbetreuer — Modulbau-Rahmenkonzept (v2)

Status: Arbeitsrahmen. Grundfassung. Keine finale juristische Freigabe.

---

## Grundprinzip

Dieser Rahmen steuert den quellengebundenen Aufbau jedes Ausbildungsmoduls.
Er erzwingt eine klare Trennung zwischen zwei Tätigkeiten:

> **Erst Quellen prüfen. Dann Inhalte schreiben.**

Fachliche Ausarbeitungen entstehen nie im Vorgriff auf eine Quellenprüfung.
Die Gate-Logik macht dieses Prinzip operationell durchsetzbar.

---

## Ordnerstruktur (Muster)

```
Modul-XX/
  README.md
  START-HERE.md
  standards/
  prompts/
  inhalte/
    02-Inhalt-Modul.md        ← Kapitelstruktur
  sources/
    official/                  ← Amtliche Primärquellen
    training/                  ← Ausbildungsquellen (nachrangig)
    working-notes/             ← Arbeitsnotizen (nur Hinweise)
  builds/
    modul-XX/                  ← Strukturdiagnose, Gates
  output/
    lernskript/
    kurzfassung/
    pruefungsfragen/
    falltraining/
    quellen/                   ← Quellenverzeichnisse
```

Wenn die Ordnerstruktur fehlt: anlegen. Dann mit Phase 1 beginnen.

---

## Quellenrangfolge (hart)

| Rang | Quelle | Bindungskraft |
|------|--------|--------------|
| 1 | Gesetze im Internet / amtliche Normtexte | Primär |
| 2 | BtRegV-Anlage | Primär |
| 3 | BGBl. / amtliche Verkündung | Primär |
| 4 | BT-Drucksachen / Gesetzesmaterialien | Sekundär (wenn nötig) |
| 5 | Ausbildungsquellen | Nachrangig |
| 6 | Arbeitsnotizen | Nur Hinweise |

**Ausbildungsquellen tragen keine finale Rechtsaussage allein.**

### Markierungspflichten

| Befund | Markierung |
|--------|-----------|
| Quelle vor 01.01.2023 | `potenziell veraltet` |
| Kein erkennbarer Stand | `Stand unklar` |
| Nur Ausbildungsquelle | `nicht primär belastbar` |
| Widersprüchliches Normzitat | `Korrekturbedarf` |

---

## Vierphasiger Bauprozess

### Phase 1 — Strukturdiagnose

Eingabe: `inhalte/02-Inhalt-Modul.md`

Aufgaben:
- Kapitelstruktur lesen und verstehen
- Ordnerstruktur prüfen oder anlegen
- Strukturdiagnose ablegen unter `builds/modul-XX/Strukturdiagnose-Modul-XX.md`

Ergebnis: Klare Kapitelliste, die die weiteren Phasen steuert.

---

### Phase 2 — Quellenverzeichnis (je Kapitel)

Zieldatei: `output/quellen/Amtliches-Quellenverzeichnis-Modul-XX-Kapitel-YY.md`

Pflichtabschnitte:

```markdown
## Prüfgegenstand
## Amtliche Primärquellen
## Nachrangige Ausbildungsquellen
## Potenziell veraltete Quellen
## Normenliste für die Lernfassung
## Korrektur- und Recherchebedarf
## Gate-Vorentscheidung
```

Keine fachliche Aussage ohne Quellennachweis in dieser Phase.

---

### Phase 3 — Quellen-Gate (je Kapitel)

Zieldatei: `builds/modul-XX/Quellen-Gate-Kapitel-YY-Grundfassung.md`

Vier Prüftore:

| Gate | Frage | Stopp-Kriterium |
|------|-------|----------------|
| 1 Struktur | Ist die Kapitelstruktur vollständig? | Fehlende Pflichtabschnitte |
| 2 Amtliche Basis | Sind zentrale Normtexte vorhanden? | Amtliche Quelle fehlt ganz |
| 3 Aktualität | Ist der Reformstand gesichert? | Lage unklar, keine Klärung möglich |
| 4 Ausbildungsquellen | Sind sie nur nachrangig? | Ausbildungsquelle trägt allein |

**Entscheidung:**
- `bestanden` → Phase 4 freigegeben
- `teilweise bestanden` → Phase 4 nur als Gerüst, Sperren dokumentieren
- `nicht bestanden` → Stopp. Nur Lücken dokumentieren.

---

### Phase 4 — Fachliche Ausarbeitung (nur bei bestandenem Gate)

Erzeugte Dateien:

| Format | Ablageort |
|--------|----------|
| Lernskript | `output/lernskript/` |
| Kurzfassung | `output/kurzfassung/` |
| Prüfungsfragen | `output/pruefungsfragen/` |
| Karteikarten | `output/pruefungsfragen/` |
| Falltraining | `output/falltraining/` |

**Lernformat-Regel:** Lernformate enthalten keinen neuen Fachinhalt.
Alles muss aus Lernskript, Quellenverzeichnis oder Gate ableitbar sein.

---

## Kapitelrisiken / Sperren (Pflichtabschnitt je Kapitel)

```markdown
## Kapitelrisiken / Sperren

- Nicht ohne Zusatzquelle ausbauen:
- Aktualitätssensible Punkte:
- Nur nachrangig belegte Punkte:
- Nicht in dieses Kapitel vorziehen:
```

Konkrete Sperr-Beispiele:

- Keine Betragswerte ohne aktuelle Verordnung
- Keine lokalen Grenzwerte als Bundesrecht darstellen
- Keine Rechtsprechung ohne amtliche oder eindeutig belegte Fundstelle
- Keine medizinischen Detailaussagen ohne belastbare Quelle
- Keine Praxisbehauptungen ohne Norm- oder Quellenabschnitt

---

## Abschlussprotokoll je Kapitel

Am Ende jedes Kapitels nur ausgeben:

```markdown
## Abschluss Kapitel YY

- Erzeugte Dateien: [Liste]
- Quellen-Gate-Status: bestanden / teilweise / nicht bestanden
- Zentrale Normen: [Liste]
- Sperren / offene Punkte: [Liste]
- Fachliche Ausarbeitung freigegeben: ja / nein / nur als Gerüst
- Hinweis: Keine finale juristische Prüfung ersetzt.
```

---

## Was dieser Rahmen nicht ist

- Kein Lehrwerk. Er steuert den Bauprozess, nicht die Fachinhalte.
- Kein Qualitätssiegel. Gate-Entscheidungen ersetzen keine juristische Prüfung.
- Keine Freigabe für Verwaltungshandeln. Alle Fassungen sind Grundfassungen.
