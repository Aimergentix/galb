# START HERE

## Zweck

Diese Datei beschreibt, wie die Prompt-Artefakte genutzt werden, um Modul-Lernmaterialien kontrolliert zu erzeugen.

## Reihenfolge

1. Projektstandard lesen:
   - `Modul-01/standards/01-Projektstandard.md`

2. Modulinhalt lesen:
   - Beispiel: `Modul-01/inhalte/02-Inhalt-Modul.md`

3. Pilot-Build-Prompt verwenden:
   - `Modul-01/prompts/03-Pilot-Build-Prompt.md`

4. Prozessprotokoll-Standard beachten:
   - `Modul-01/standards/04-Prozessprotokoll-Standard`

5. Vor fachlicher Ausarbeitung amtliches Quellenverzeichnis erstellen:
   - `Modul-01/prompts/06-Amtliches-Quellenverzeichnis-Prompt.md`

6. Nach erfolgreichem Pilot:
   - `Modul-01/prompts/05-Rekonstruktions-Prompt.md` verwenden

7. Fuer spaetere Module:
   - `Modul-01/prompts/07-Generischer-Build-Prompt-Module-02-bis-11.md` als Vorlage verwenden

8. Konsolidierter Modul-Build-Prompt:
   - `Modul-01/prompts/08-Modul-Build-Prompt-Sachkunde.md`

## Kleiner Testlauf

Der erste Testlauf soll nicht ganz Modul-01 erzeugen.

Der Agent soll nur:

1. `inhalte/02-Inhalt-Modul.md` lesen
2. die Strukturdiagnose erstellen
3. vor jeder fachlichen Ausarbeitung ein amtliches Quellenverzeichnis erstellen (siehe Quellen in `inhalte/02-Inhalt-Modul.md`)
4. ein Quellen-Inventar anlegen
5. Kapitel 1 als Musterkapitel bauen
6. Qualitäts-Gates ausführen
7. Prozessprotokoll erzeugen
8. Qualitätsprüfung erzeugen
9. danach stoppen

## Qualitäts-Gates

- Gate 1 prüft die Struktur.
- Gate 2 prüft die Quellenbasis.
- Gate 3 prüft die Trennung von Quelle, Zusammenfassung und Praxis.
- Gate 4 prüft Prüfungstauglichkeit.
- Gate 5 prüft Praxisnähe.
- Gate 6 prüft Konsistenz und Ableitung.
- Gate 7 prüft, was für spätere Module generalisierbar ist.

## Harte Regel

Kurzfassung, Prüfungsfragen, Falltraining und Karteikarten dürfen keine neuen fachlichen Aussagen enthalten. Alles muss auf Langfassung, Quellenbasis oder offene Punkte rückführbar sein.

## Ergebnisstatus

Alle Ergebnisse sind Arbeitsfassungen. Sie ersetzen keine juristische Prüfung.
