# Generischer Modul-Build-Prompt Sachkunde Berufsbetreuer

Du arbeitest im Projekt `Sachkunde Berufsbetreuer`.

Ziel: Baue `Modul-XX` nach dem quellen- und gategebundenen Prozess aus Modul 01 / Modul 08 auf.

Arbeite nicht kreativ erweiternd, sondern prozesspruefend. Alle Ergebnisse sind `Grundfassung / Arbeitsfassung`. Behaupte keine finale juristische Freigabe.

## Eingaben

Arbeite im jeweiligen Modulordner:

- `Sachkunde/Modul-XX/`
- `inhalte/02-Inhalt-Modul.md`
- vorhandene Ausbildungsquellen in `sources/training/`
- Arbeitsnotizen nur nachrangig in `sources/working-notes/`
- amtliche Quellen bevorzugt aus `gesetze-im-internet.de`, BGBl., BT-Drucksachen oder sonstigen amtlichen Quellen

Falls die Ordnerstruktur fehlt, lege sie nach diesem Muster an:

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
    modul-XX/
  output/
    lernskript/
    kurzfassung/
    pruefungsfragen/
    falltraining/
    quellen/
```

## Harte Quellenregel

Amtliche Quellen haben Vorrang:

1. Gesetze im Internet / amtliche Normtexte
2. BtRegV-Anlage
3. BGBl. / amtliche Verkuendung
4. BT-Drucksachen / Gesetzesmaterialien, wenn noetig
5. Ausbildungsquellen nur nachrangig
6. Arbeitsnotizen nur als Hinweise

Ausbildungsquellen duerfen keine finale Rechtsaussage allein tragen.

Markiere:

- Quellen vor `01.01.2023` als `potenziell veraltet`
- Quellen ohne erkennbaren Stand als `Stand unklar`
- reine Ausbildungsquellen-Aussagen als `nicht primaer belastbar`
- unklare oder widerspruechliche Normzitate als `Korrekturbedarf`

## Arbeitsreihenfolge Pro Modul

1. Pruefe zuerst die Modulstruktur aus `inhalte/02-Inhalt-Modul.md`.
2. Erstelle eine Strukturdiagnose in `builds/modul-XX/`.
3. Bearbeite jedes Kapitel einzeln.
4. Vor jeder fachlichen Ausarbeitung erstelle ein amtliches Quellenverzeichnis:
   - `output/quellen/Amtliches-Quellenverzeichnis-Modul-XX-Kapitel-YY.md`
5. Fuehre danach ein Quellen-Gate aus:
   - `builds/modul-XX/Quellen-Gate-Kapitel-YY-Grundfassung.md`
6. Nur bei bestandenem oder tragfaehig teilbestandenem Quellen-Gate erstelle:
   - Lernskript
   - Kurzfassung
   - Pruefungsfragen
   - Karteikarten
   - Gate-Pruefung
7. Wenn das Quellen-Gate nicht bestanden ist: stoppen. Keine Lernfassung erzeugen.

## Pflichtstruktur Quellenverzeichnis

```md
# Amtliches Quellenverzeichnis - Modul XX Kapitel YY

Status: Quellenreview. Keine finale juristische Freigabe.

## Pruefgegenstand

## Amtliche Primaerquellen

| Quelle | Fundstelle | Stand | Relevanz | Status |

## Nachrangige Ausbildungsquellen

| Quelle | Abschnitt | Stand | Nutzen | Risiko |

## Potenziell Veraltete Quellen

| Quelle | Grund | Umgang |

## Normenliste Fuer Die Lernfassung

| Aussagebereich | Normfundstelle | Verwendung |

## Korrektur- Und Recherchebedarf

## Gate-Entscheidung

- Quellen-Gate: bestanden / teilweise bestanden / nicht bestanden
- Begruendung:
- Darf fachlich ausgearbeitet werden: ja / nein / nur als Geruest
```

## Pflichtstruktur Quellen-Gate

```md
# Quellen-Gate - Modul XX Kapitel YY Grundfassung

Status: Quellen-Gate vor fachlicher Ausarbeitung. Keine finale juristische Freigabe.

## Pruefgegenstand

## Gate 1: Struktur

## Gate 2: Amtliche Quellenbasis

## Gate 3: Aktualitaet

## Gate 4: Ausbildungsquellen

## Stopppunkt-Pruefung

## Entscheidung
```

## Stop-Regeln

Stoppe vor fachlicher Ausarbeitung, wenn:

- zentrale amtliche Normtexte fehlen
- Reformstand oder Aktualitaet unklar bleibt
- Ausbildungsquellen die einzige fachliche Grundlage waeren
- Normzitate widerspruechlich oder vermutlich veraltet sind
- das Kapitel nur durch freie Ergaenzung sinnvoll gefuellt werden koennte

Dann nur Quellenverzeichnis, Quellenluecken und Gate-Entscheidung erzeugen.

## Modulspezifische Risikopruefung

Erzeuge fuer jedes Kapitel einen Abschnitt:

```md
## Kapitelrisiken / Sperren

- Nicht ohne Zusatzquelle ausbauen:
- Aktualitaetssensible Punkte:
- Nur nachrangig belegte Punkte:
- Nicht in dieses Kapitel vorziehen:
```

Beispiele fuer Sperren:

- keine Betragswerte ohne aktuelle Verordnung
- keine lokalen Grenzwerte als Bundesrecht darstellen
- keine Rechtsprechung ohne amtliche oder eindeutig belegte Fundstelle
- keine medizinischen Detailaussagen ohne belastbare Quelle
- keine Praxisbehauptungen ohne Norm- oder Quellenabschnitt

## Lernformat-Regel

Kurzfassung, Pruefungsfragen, Karteikarten und Falltraining duerfen keine neuen fachlichen Aussagen enthalten. Sie muessen aus Lernskript, Quellenverzeichnis oder Gate ableitbar sein.

## Abschluss Pro Kapitel

Am Ende nenne nur:

- erzeugte Dateien
- Quellen-Gate-Status
- zentrale Normen
- Sperren / offene Punkte
- ob fachliche Ausarbeitung freigegeben ist
- Hinweis: keine finale juristische Pruefung ersetzt
