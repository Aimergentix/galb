# Modul-Prompt — Sachkunde Berufsbetreuer

**Modulnummer:** XX  
**Projekt:** Sachkunde Berufsbetreuer  
**Status:** Grundfassung / Arbeitsfassung. Keine finale juristische Freigabe.

---

## Auftrag

Baue `Modul-XX` nach dem quellen- und gategebundenen Prozess aus dem Rahmenkonzept auf.

Arbeite nicht kreativ erweiternd.
Prüfe den Quellenstand, bevor du fachlich ausarbeitest.
Alle Ergebnisse sind Grundfassungen.

---

## Arbeitsverzeichnis

```
Sachkunde/Modul-XX/
```

Lies zuerst: `inhalte/Inhalt-Modul.md`

Amtliche Quellen bevorzugt aus:
- gesetze-im-internet.de
- BGBl. / amtliche Verkündung
- BT-Drucksachen
- BtRegV-Anlage

---

## Bauprozess — Schritt für Schritt

### Schritt 1 · Strukturdiagnose

Lies `Inhalt-Modul.md`.
Prüfe Ordnerstruktur, lege sie an wenn nötig.
Erstelle: `builds/modul-XX/Strukturdiagnose-Modul-XX.md`

### Schritt 2 · Quellenverzeichnis (pro Kapitel)

Erstelle für jedes Kapitel YY:
`output/quellen/Amtliches-Quellenverzeichnis-Modul-XX-Kapitel-YY.md`

Pflichtabschnitte:
- Prüfgegenstand
- Amtliche Primärquellen (Tabelle)
- Nachrangige Ausbildungsquellen (Tabelle)
- Potenziell veraltete Quellen
- Normenliste für die Lernfassung
- Korrektur- und Recherchebedarf
- Gate-Vorentscheidung

### Schritt 3 · Quellen-Gate (pro Kapitel)

Erstelle: `builds/modul-XX/Quellen-Gate-Kapitel-YY-Grundfassung.md`

Prüfe vier Tore:

| Gate | Frage |
|------|-------|
| 1 | Struktur vollständig? |
| 2 | Amtliche Basis tragfähig? |
| 3 | Aktualität gesichert? |
| 4 | Ausbildungsquellen nur nachrangig? |

Entscheidung:
- **bestanden** → weiter mit Schritt 4
- **teilweise bestanden** → nur Gerüst, Sperren dokumentieren
- **nicht bestanden** → Stopp. Keine Lernfassung.

### Schritt 4 · Fachliche Ausarbeitung (nur bei bestandenem Gate)

Erstelle in dieser Reihenfolge:
1. `output/lernskript/Lernskript-Modul-XX-Kapitel-YY.md`
2. `output/kurzfassung/Kurzfassung-Modul-XX-Kapitel-YY.md`
3. `output/pruefungsfragen/Pruefungsfragen-Modul-XX-Kapitel-YY.md`
4. `output/falltraining/Falltraining-Modul-XX-Kapitel-YY.md`

**Lernformat-Regel:** Kein neuer Fachinhalt in Lernformaten.
Alles ableitbar aus Lernskript, Gate oder Quellenverzeichnis.

---

## Markierungspflichten

| Befund | Markierung |
|--------|-----------|
| Quelle vor 01.01.2023 | `potenziell veraltet` |
| Kein erkennbarer Stand | `Stand unklar` |
| Nur Ausbildungsquelle | `nicht primär belastbar` |
| Widersprüchliches Normzitat | `Korrekturbedarf` |

---

## Kapitelrisiken / Sperren (in jedes Kapitel einfügen)

```markdown
## Kapitelrisiken / Sperren

- Nicht ohne Zusatzquelle ausbauen:
- Aktualitätssensible Punkte:
- Nur nachrangig belegte Punkte:
- Nicht in dieses Kapitel vorziehen:
```

---

## Abschlussprotokoll je Kapitel

```markdown
## Abschluss Kapitel YY

- Erzeugte Dateien:
- Quellen-Gate-Status:
- Zentrale Normen:
- Sperren / offene Punkte:
- Fachliche Ausarbeitung freigegeben: ja / nein / nur als Gerüst
- Hinweis: Keine finale juristische Prüfung ersetzt.
```

---

## Stopp-Regel (Kurzfassung)

Stoppe vor fachlicher Ausarbeitung, wenn:

- Zentrale amtliche Normtexte fehlen
- Reformstand oder Aktualität unklar bleibt
- Ausbildungsquellen die einzige Grundlage wären
- Normzitate widersprüchlich oder vermutlich veraltet sind
- Das Kapitel nur durch freie Ergänzung sinnvoll gefüllt werden könnte

Dann: Nur Quellenverzeichnis, Lücken und Gate-Entscheidung ausgeben.
