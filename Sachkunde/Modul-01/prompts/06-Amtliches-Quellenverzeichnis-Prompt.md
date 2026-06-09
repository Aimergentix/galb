# Amtliches Quellenverzeichnis Prompt

Du arbeitest im Projekt zur KI-gestuetzten Lernumgebung fuer die Sachkundeausbildung Berufsbetreuer nach BtRegV.

Arbeite im aktuellen Ordner `Modul-01`.

## Ziel

Erstelle vor jeder fachlichen Ausarbeitung ein amtliches Quellenverzeichnis fuer das angegebene Modul oder Kapitel.

Das Quellenverzeichnis ist ein vorgeschaltetes Qualitaetsartefakt. Es entscheidet, ob ein Kapitel fachlich ausgearbeitet werden darf.

Dieser Prompt ist fuer die finale Bearbeitung von Modul 01 und als Vorphase fuer Module 02 bis 11 zu verwenden.

## Eingaben

Lies zuerst:

1. `START-HERE.md`
2. `standards/01-Projektstandard.md`
3. `inhalte/02-Inhalt-Modul.md`

Optional, aber nicht als primaere Rechtsquelle:

- Ausbildungsquellen in `sources/training/`
- Arbeitsnotizen in `sources/working-notes/`

## Harte Quellenregel

Primaere fachliche Quellen sind amtliche Quellen, insbesondere:

- Gesetze im Internet
- amtliche Verordnungen
- amtliche Gesetzesmaterialien, wenn sie fuer Reformstand oder Entstehungsgeschichte benoetigt werden
- gerichtliche Entscheidungen nur, wenn sie als solche eindeutig nachgewiesen sind

Ausbildungsquellen, Skripte, Markdown-Konvertierungen, Verbaende, Fachportale und Notizen sind nachrangig. Sie duerfen Hinweise geben, aber keine finale Rechtsaussage allein tragen.

Wenn eine Aussage nur durch eine Ausbildungsquelle belegbar ist, markiere sie als `nicht final belegbar` und verwende sie nicht als finale Aussage.

## Reform- Und Aktualitaetsregel

Beachte zwingend die Reform des Vormundschafts- und Betreuungsrechts zum 01.01.2023.

Markiere:

- Quellen vor dem 01.01.2023 als `potenziell veraltet`
- Quellen ohne erkennbaren Stand als `Stand unklar`
- Ausbildungsquellen ohne amtlichen Normabgleich als `nicht primaer belastbar`
- Normzitate, die nicht zum aktuellen amtlichen Normtext passen, als `Korrekturbedarf`

## Arbeitsschritte

1. Ermittle aus `inhalte/02-Inhalt-Modul.md` das zu pruefende Modul und Kapitel.
2. Extrahiere alle genannten Normen, Gesetze, Verordnungen und amtlichen Quellenhinweise.
3. Pruefe fuer jede Norm den aktuellen amtlichen Fundort.
4. Ergaenze fehlende, fuer das Kapitel naheliegende amtliche Normen nur, wenn sie aus der Modulstruktur oder vorhandenen Quellen plausibel abgeleitet sind; markiere sie als `Rechercheergaenzung`.
5. Vergleiche Ausbildungsquellen aus `sources/training/` mit den amtlichen Normtexten nur auf Hinweise, nicht als Ersatz fuer den Normtext.
6. Markiere alle Quellen vor dem 01.01.2023 oder ohne Stand.
7. Erstelle ein Quellenverzeichnis in `output/quellen/`.

## Ausgabeformat

Erzeuge eine Datei nach diesem Muster:

`output/quellen/Amtliches-Quellenverzeichnis-Modul-XX-Kapitel-YY.md`

Pflichtstruktur:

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

## Stopp-Regeln

Stoppe vor fachlicher Ausarbeitung, wenn:

- kein amtlicher Normtext fuer zentrale Aussagen gefunden wurde,
- der Reformstand unklar bleibt,
- Ausbildungsquellen die einzige fachliche Grundlage waeren,
- Normzitate widerspruechlich oder vermutlich veraltet sind.

In diesem Fall erzeuge nur das Quellenverzeichnis mit Korrektur- und Recherchebedarf. Starte keine Kapitelkorrektur und keinen Vollausbau.

## Abschluss

Nenne nur:

- erstellte Quellenverzeichnis-Datei
- Quellen-Gate-Status
- zentrale Normen
- potenziell veraltete Quellen
- ob fachliche Ausarbeitung freigegeben ist
