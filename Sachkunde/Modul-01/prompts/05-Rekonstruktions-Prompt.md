# Rekonstruktions-Prompt – Generischer Build-Prozess

Analysiere den abgeschlossenen Pilot-Build von Modul 01.

Lies:
- `builds/modul-01/Build-Protokoll Modul 01.md`
- `builds/modul-01/Qualitaetspruefung Modul 01.md`
- `builds/modul-01/Prompt-Retrospektive Modul 01.md`
- `builds/modul-01/Generische Regeln aus Modul 01.md`
- `builds/modul-01/Build-Learnings.md`, falls vorhanden
- die erzeugten Lernmaterialien in `output/`
- das amtliche Quellenverzeichnis in `output/quellen/`
- Pilot-Retrospektiven in `builds/`

Ziel:
Rekonstruiere daraus einen generischen Build-Prompt für alle Modulordner `Modul-01` bis `Modul-11`.

Unterscheide streng:
1. allgemeine Prozessregeln
2. Modul-01-spezifische Inhalte
3. wiederverwendbare Qualitäts-Gates
4. wiederverwendbare Dateistruktur
5. wiederverwendbare Kapitelstruktur
6. Anti-Halluzinationsregeln
7. Regeln für Quellenbindung
8. Regeln für Prüfungstauglichkeit
9. Regeln für Praxisorientierung
10. Regeln für Prozessprotokolle

Erzeuge:
- `prompts/07-Generischer-Build-Prompt-Module-02-bis-11.md`
- `prompts/Generischer-Review-Prompt-Sachkunde.md`
- `standards/Projektstandard-Lernumgebung-Sachkunde.md`

Der generische Prompt muss so formuliert sein, dass ein Agent in einem beliebigen Modulordner die Modulstrukturdatei in `inhalte/` liest, daraus die Kapitelstruktur ableitet, zuerst ein amtliches Quellenverzeichnis erstellt und den Build-Prozess mit Gates selbstständig ausführt.

Keine Modul-01-spezifischen Inhalte in den generischen Prompt übernehmen, außer als Beispiel.
