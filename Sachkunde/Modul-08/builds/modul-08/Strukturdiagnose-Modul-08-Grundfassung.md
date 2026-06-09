# Strukturdiagnose - Modul 08 Grundfassung

Status: Strukturpruefung fuer Modul-08-Start. Keine finale juristische Freigabe.

## Gepruefte Dateien

- `Inhalt Modul 08.md`
- `inhalte/02-Inhalt-Modul.md`
- `Sachkunde/Inhalt Module 1-11.md`
- BtRegV-Anlage zu § 3 Abs. 4: `https://www.gesetze-im-internet.de/btregv/anlage.html`

## Ergebnis

Die Modulstruktur ist fuer den Build hinreichend bestimmt.

Modul 08 lautet nach BtRegV-Anlage: `Sozialrecht 1: Kenntnisse des Sozialrechts` mit 30 Zeitstunden. Die in `Inhalt Modul 08.md` dokumentierte Struktur entspricht dem Modul-08-Ausschnitt der Gesamtuebersicht und der BtRegV-Anlage.

## Verbindliche Kapitelstruktur Fuer Den Build

1. Das Sozialrecht (SGB und SGG) im Ueberblick
2. Leistungen zur Sicherung des Lebensunterhalts einschliesslich der Kosten der Unterkunft, vor allem nach dem SGB II und XII
3. Sozialleistungsansprueche nach dem SGB V, VI und XI
4. Ermittlung, Geltendmachung und Durchsetzung von sozialrechtlichen Anspruechen
5. Sozialrechtliche Mitwirkungspflichten

## Gliederungsbefunde Aus Den Ausbildungsquellen

- `sources/training/GBB Modul 8 – Sozialrecht 1 neu.md` beginnt mit einer SGB-Buecher-Uebersicht und fuehrt danach die Themen `8.1` und `8.2`; ein eigener Abschnitt zu SGB V, VI und XI ist dort im fruehen Inhaltsblock nicht sichtbar.
- `sources/training/GBB Skript Modul 08 - Sozialrecht 1 alt.md` enthaelt im Inhaltsblock zusaetzlich `8.3 Sozialleistungsansprueche nach dem SGB V, VI und XI`.
- Beide Ausbildungsquellen ordnen Ermittlung, Durchsetzung und Mitwirkung vor die Leistungen zur Sicherung des Lebensunterhalts. Fuer den Build entscheidet jedoch die BtRegV-/Inhalte-Struktur.
- SGG wird in den Ausbildungsquellen nur punktuell angesprochen; Kapitel 1 benoetigt deshalb einen eigenen amtlichen SGG-Normabgleich.

## Struktur-Gate

- Status: bestanden.
- Begruendung: Die verbindliche Struktur ist aus `inhalte/02-Inhalt-Modul.md` und der BtRegV-Anlage ableitbar. Gliederungsabweichungen der Ausbildungsquellen sind dokumentiert und werden nicht als Strukturvorgabe verwendet.
- Weiterarbeit: Kapitel 1 darf in die Quellenphase gehen. Keine fachliche Ausarbeitung ohne vorheriges Quellenverzeichnis.
