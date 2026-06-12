# Retrospektive — Prompt 08/09, Modul 08 Kapitel 02

Status: Prozessreview nach Validierungslauf. Keine finale juristische Freigabe.

## Kontext

Validierungslauf: Modul-08 Kapitel 02 mit bestehendem Quellen-Gate und Prompt-Logik aus `08-Modul-Build-Prompt-Sachkunde.md` / `09-Generischer-Modul-Build-Prototyp.md`.

Erzeugte Artefakte:

- `output/lernskript/Modul-08-Kapitel-02-Lebensunterhalt-SGB-II-XII.md`
- `output/kurzfassung/Kurzfassung-Modul-08-Kapitel-02-Lebensunterhalt-SGB-II-XII.md`
- `output/pruefungsfragen/Pruefungsfragen-Modul-08-Kapitel-02-Lebensunterhalt-SGB-II-XII.md`
- `output/pruefungsfragen/Karteikarten-Modul-08-Kapitel-02-Lebensunterhalt-SGB-II-XII.md`
- `builds/modul-08/Gate-Pruefung-Kapitel-02-Grundfassung.md`

## Was hat gefehlt

| Luecke | Auswirkung |
|--------|------------|
| Kein Sachkunde-Einstieg | Agent/Mensch wissen nicht, welcher Prompt gilt |
| Zwei Prompts (08 + 09) parallel | Unklar: Pilot-Phasen (08) oder operativer Ablauf (09)? |
| Prompt 08 Phase 1–8 | Ueberlappt mit 09; Token-Last ohne Mehrwert bei Kapitelbau |
| Kein Hot-Modul-Register | Plan adressiert 02–11; aktiv sind nur 01/02/06/07/08/10 |
| Kein `lernnotiz`-Modus | Modul-07 (Notizen, FAQ) passt nicht in Fabrik-Pipeline |
| `build/` vs. `Sachkunde/` | Zwei Wahrheiten (`SB-Modulbau-Konzept-v2`, `START-HERE`) |
| Dateiname `Inhalt Modul.md` | Inkonsistent; Agent sucht falsche Pfade |
| Keine `Phase`-Parameter | Unklar, ob nur Quellen oder volle Ausarbeitung |

## Was war redundant

| Redundanz | Empfehlung |
|-----------|------------|
| Prompt 07, 08, 09 (je Modul kopiert) | Ein Prompt `10` zentral unter `Sachkunde/prompts/` |
| Prompt 08 Phasen 1–2 (Pilot, Struktur) | In Konzept-Dokument; nicht in operativen Prompt |
| Prompt 08 Phase 8 (Generischer Build) | Meta-Aufgabe, nicht Kapitelarbeit |
| `build/SB-Modulbau-Konzept-v2.md` | Ersetzt durch `Sachkunde/standards/02-Build-Prozess-Konzept.md` |
| `build/START-HERE.md` + `SB-Modul-Prompt-Entwurf.md` | Ersetzt durch `Sachkunde/START-HERE.md` + Prompt 10 |
| 7-Gate-Liste in START-HERE ohne Phasenzuordnung | Drei Phasen: Vor-Gate (4) → Bau → Nach-Gate (7) |
| Kurzfassung als separates Output + Abschnitt 12 im Lernskript | Beides behalten; separates File fuer Navigation |

## Was hat funktioniert

- Getrenntes Quellen-Gate vor Ausarbeitung (Modul-08-Muster)
- Quellenverzeichnis mit Normenliste und Sperren
- 14-Abschnitts-Lernskript (Modul-01/08 Kapitel 01 als Referenz)
- Sperren eingehalten: keine Betraege, keine lokalen KdU-Grenzen, kein BVerfG tragend
- Gate-Pruefung nach Ausarbeitung schliesst den Kreis

## Ableitungen fuer zentrale Artefakte

1. **Konzept** (`Sachkunde/standards/02-Build-Prozess-Konzept.md`): Meta-Ebene, Gates, Scaffold, Hot-Module
2. **Prompt 10** (`Sachkunde/prompts/Modul-Build-Prompt.md`): 5 Schritte, Phase-Parameter, kein Pilot-Overhead
3. **START-HERE** (`Sachkunde/START-HERE.md`): Router, Hot-Modul-Tabelle, zwei Modi (`fabrik` / `lernnotiz`)
4. **deprecated/**: Prompts 07/08/09, `build/`-Legacy

## Naechster Validierungslauf

Modul-08 Kapitel 03 mit Prompt 10 (nach Migration), dann sequenziell 04–05.
