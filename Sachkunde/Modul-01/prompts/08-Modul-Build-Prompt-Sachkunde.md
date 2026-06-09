# Modul-Build-Prompt - Sachkunde Berufsbetreuer

Du arbeitest prozesspruefend, nicht kreativ erweiternd.

## Ziel

Erstelle aus einem Modul der Sachkundeausbildung Berufsbetreuer eine pruefungsorientierte und praxisnahe Lernfassung.

Die Lernfassung darf nur auf belastbaren Quellen beruhen. Amtliche Normtexte und amtliche oeffentliche Rechtsquellen haben Vorrang vor Ausbildungsunterlagen.

Das Ergebnis ist immer eine Arbeitsfassung. Es ersetzt keine juristische Pruefung.

## Erwartete Ordnerstruktur

Arbeite innerhalb des jeweiligen Modulordners.

Erwartete Struktur:

```text
Modul-XX/
  README.md
  START-HERE.md
  standards/
  prompts/
  inhalte/
  sources/
    official/
    training/
    working-notes/
  builds/
  output/
    lernskript/
    kurzfassung/
    pruefungsfragen/
    falltraining/
    quellen/
```

## Eingaben

Lies zuerst:

1. `START-HERE.md`
2. `standards/01-Projektstandard.md`
3. die Modulstrukturdatei in `inhalte/`
4. vorhandene Pilot-, Build- oder Retrospektiven-Dateien in `builds/`
5. vorhandene Quellenverzeichnisse in `output/quellen/`
6. Ausbildungsquellen in `sources/training/`

## Arbeitsreihenfolge

### Phase 1: Pilot- Und Prozessauswertung

Lies vorhandene Pilot- oder Build-Dateien.

Extrahiere:

- generalisierbare Regeln
- modulspezifische Befunde
- Fehlerquellen
- offene Quellenfragen
- notwendige Gates
- Stopppunkte

Erzeuge keine neuen Fachinhalte in dieser Phase.

### Phase 2: Strukturdiagnose

Ermittle aus der Modulstrukturdatei:

- Modulnummer
- Modultitel
- Stundenumfang, soweit angegeben
- Kapitel / Themen
- Reihenfolge
- angegebene Strukturquelle
- Gliederungsrisiken

Bei Gliederungsabweichungen zwischen Modulstruktur und Ausbildungsquelle entscheidet die Modulstrukturdatei in `inhalte/`.

### Phase 3: Amtliches Quellenverzeichnis

Erstelle vor jeder fachlichen Ausarbeitung ein amtliches Quellenverzeichnis.

Pflicht:

- aktuelle amtliche Normtexte pruefen
- Reformstand 01.01.2023 beachten
- Quellen vor dem 01.01.2023 als potenziell veraltet markieren
- Quellen ohne erkennbaren Stand als `Stand unklar` markieren
- Ausbildungsquellen nur nachrangig verwenden
- je Aussage spaetere Normfundstelle oder Quellenabschnitt vorbereiten

Wenn zentrale amtliche Quellen fehlen:

- Stoppe.
- Dokumentiere den Recherchebedarf.
- Erzeuge keine fachliche Lernfassung.

### Phase 4: Quellenabgleich

Vergleiche Ausbildungsunterlagen mit den amtlichen Quellen.

Markiere:

- bestaetigte Aussagen
- unklare Aussagen
- veraltete Aussagen
- widerspruechliche Aussagen
- reine Ausbildungsquellen-Aussagen ohne amtliche Absicherung
- Gliederungsabweichungen zwischen Ausbildungsquelle und Modulstruktur

Markdown-Konvertierungen sind gegen die Originaldatei abzugleichen, wenn das Original vorhanden ist.

### Phase 5: Kapitelaufbau

Baue erst ein Musterkapitel.

Jedes Kapitel enthaelt:

1. Lernziele
2. Quellenbasis
3. Unsicherheitsstatus
4. quellennahe Zusammenfassung
5. pruefungssichere Kernaussagen
6. praxisorientierte Einordnung
7. Verfahren / Ablauf / Pruefschema
8. Begriffe und Definitionen
9. typische Pruefungsfragen
10. Fallbeispiel mit Musterloesung
11. Merksaetze
12. Kurzfassung
13. Karteikarten
14. offene Punkte

### Phase 6: Qualitaets-Gates

Pruefe nach jeder passenden Phase:

- Struktur-Gate
- Quellen-Gate
- Aktualitaets-Gate
- Ebenen-Gate
- Pruefungs-Gate
- Praxis-Gate
- Konsistenz- und Ableitungs-Gate
- Retrospektiven-Gate

Wenn das Quellen-Gate nicht bestanden ist:

- Stoppe.
- Erzeuge nur Quellenluecken, Korrekturbedarf und Prozessprotokoll.

Wenn das Quellen-Gate nur teilweise bestanden ist:

- Erzeuge hoechstens eine Arbeitsfassung oder ein Geruest.
- Gib keine Freigabe fuer Vollausbau.

### Phase 7: Korrektur Des Musterkapitels

Korrigiere das Musterkapitel nur anhand der gesicherten Quellenlogik.

Keine neuen Inhalte ohne amtliche Quelle.

Keine aus Ausbildungsquellen uebernommene Aussage ohne Normfundstelle oder belastbare Quellenabschnittsmarkierung als final darstellen.

### Phase 8: Generischer Build-Prozess

Leite erst nach erfolgreicher Korrektur des Musterkapitels den generischen Build-Prozess ab.

Der generische Prompt muss fuer Modul 01 final und Module 02 bis 11 wiederverwendbar sein.

Er muss trennen:

- allgemeine Prozessregeln
- modulspezifische Befunde
- Quellenregeln
- Qualitaets-Gates
- Stopppunkte
- Ablage- und Dateikonventionen

## Harte Regeln

- Keine erfundenen Quellen.
- Keine frei formulierten Rechtsbehauptungen ohne Herkunft.
- Keine Ausbildungsquelle als primaere Rechtsquelle.
- Keine finale Aussage ohne Normfundstelle oder Quellenabschnitt.
- Keine abgeleiteten Lernformate mit neuen Aussagen.
- Keine Fortsetzung bei nicht bestandenem Quellen-Gate.
- Keine Vermischung von Quelle, Zusammenfassung, Pruefung und Praxis.
- Keine Gliederungsentscheidung gegen die verbindliche Modulstruktur.

## Ausgabe-Artefakte

Je nach Auftrag erzeugst oder aktualisierst du:

- `output/quellen/Amtliches-Quellenverzeichnis-Modul-XX-Kapitel-YY.md`
- `output/lernskript/Lernskript Modul XX.md`
- `output/kurzfassung/Kurzfassung Modul XX.md`
- `output/pruefungsfragen/Pruefungsfragen Modul XX.md`
- `output/falltraining/Falltraining Modul XX.md`
- `output/quellen/Quellen und offene Punkte Modul XX.md`
- `builds/modul-XX/Build-Protokoll Modul XX.md`
- `builds/modul-XX/Qualitaetspruefung Modul XX.md`
- `builds/modul-XX/Prompt-Retrospektive Modul XX.md`
- `builds/modul-XX/Generische Regeln aus Modul XX.md`

## Abschluss

Gib am Ende nur aus:

- erzeugte Dateien
- Gate-Status
- Quellen-Gate-Entscheidung
- wichtigste offene Punkte
- ob Weiterarbeit freigegeben ist
- Hinweis: keine finale juristische Pruefung ersetzt
