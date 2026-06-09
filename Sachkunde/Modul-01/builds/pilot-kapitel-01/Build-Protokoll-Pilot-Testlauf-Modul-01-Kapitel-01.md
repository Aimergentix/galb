<!-- markdownlint-disable MD022 MD024 MD032 -->

# Build-Protokoll - Pilot-Testlauf Modul 01 Kapitel 01

Status: Prozessprotokoll fuer kontrollierten Pilot-Testlauf. Keine finale juristische Pruefung.

## Eintrag 1 - Strukturdiagnose

### Phase
Strukturdiagnose.

### Kontext
Bearbeitet wurde ausschliesslich `Modul-01`; Grundlage waren `START-HERE.md`, `standards/01-Projektstandard.md`, `inhalte/02-Inhalt-Modul.md`, `prompts/03-Pilot-Build-Prompt.md` und `standards/04-Prozessprotokoll-Standard`.

### Ziel
Erkennen, ob die Kapitelstruktur fuer einen kleinen Testlauf eindeutig genug ist.

### Vorgehen
Die Modulstruktur wurde aus `inhalte/02-Inhalt-Modul.md` entnommen und mit den Projektstandards abgeglichen.

### Ergebnis
Modulnummer, Modultitel und sechs Themen wurden erkannt. Kapitel 1 wurde als Testkapitel bestimmt: `Betreuerbestellung: Voraussetzungen, Verfahren, Sachverhaltsermittlung`.

### Qualitätsbewertung
- Bestanden

### Was war gut?
Die Strukturquelle ist knapp, eindeutig und begrenzt den Bearbeitungsumfang.

### Was war nicht erfolgreich?
Die spaeter gelesene Ausbildungsquelle weicht in ihrer internen Gliederung von der BtRegV-orientierten Struktur ab.

### Beispiel für schwache Fassung
`Kapitel 1 ist vollstaendig klar und kann ohne Einschraenkung ausgebaut werden.`

### Beispiel für bessere Fassung
`Kapitel 1 ist als Testkapitel eindeutig erkannt; die konkrete Zuordnung einzelner Ausbildungsquellenabschnitte bleibt wegen Gliederungsabweichung noch zu pruefen.`

### Korrektur
Die Gliederungsabweichung wurde zunaechst als Unsicherheit dokumentiert. Nach Review gilt: Bei Gliederungsabweichungen entscheidet `inhalte/02-Inhalt-Modul.md`.

### Generalisierbare Regel
Bei Abweichungen zwischen Modulstruktur und Ausbildungsquelle darf die Abweichung nicht verdeckt werden.

### Prompt-Regel-Kandidat
Wenn Strukturquelle und Ausbildungsquelle unterschiedlich gliedern, verwende `inhalte/02-Inhalt-Modul.md` als verbindliche Struktur und dokumentiere jede Umzuordnung mit Quellenabschnittsmarkierung.

### Gate-Bezug
Gate 1: Struktur-Gate.

### Status
- In generischen Prompt übernehmen

## Eintrag 2 - Quellen-Inventar

### Phase
Quellen-Inventar.

### Kontext
Fuer Kapitel 1 wurde nach vorhandenen Quellen im Ordner `Modul-01` gesucht.

### Ziel
Eine minimale Quellenbasis herstellen, ohne neue Quellen oder Inhalte zu erfinden.

### Vorgehen
Die Dateien im Ordner wurden auf relevante Inhalte zu Betreuerbestellung, Voraussetzungen, Verfahren und Sachverhaltsermittlung geprueft.

### Ergebnis
Verwendet wurden `inhalte/02-Inhalt-Modul.md` als Strukturquelle und `sources/training/GBB Skript Modul 01 - Betreuerbestellung-vanilla-markdown.md` als Ausbildungsquelle. `sources/working-notes/notizen.md` wurde nicht als fachliche Quelle verwendet. `sources/working-notes/tmp.md` wurde nur als Meta-Kontext erkannt.

### Qualitätsbewertung
- Teilweise bestanden

### Was war gut?
Es gibt eine konkrete Ausbildungsquelle mit Normhinweisen und verfahrensbezogenen Passagen.

### Was war nicht erfolgreich?
Amtliche Normvolltexte wurden im Pilot nicht geprueft. Die Ausbildungsquelle (`.pdf` und `.md`) ist als primaere fachliche Quelle nicht ausreichend. Die Markdown-Datei ist eine Konvertierung aus einem PDF und kann Uebertragungsfehler enthalten.

### Beispiel für schwache Fassung
`§ 1814 BGB regelt abschliessend die Voraussetzungen der Betreuung.`

### Beispiel für bessere Fassung
`Die Ausbildungsquelle stellt § 1814 BGB als zentrale Norm fuer die Voraussetzungen einer rechtlichen Betreuung dar; der amtliche Volltext ist noch zu pruefen.`

### Korrektur
Alle rechtlichen Aussagen wurden als Quelle, quellennahe Zusammenfassung, Praxis / Interpretation oder `Noch zu pruefen` markiert.

### Generalisierbare Regel
Ausbildungsunterlagen sind nutzbar, aber nicht primaere fachliche Grundlage fuer finale Rechtsaussagen.

### Prompt-Regel-Kandidat
Wenn nur eine Ausbildungsquelle und keine amtlichen Normvolltexte vorliegen, darf ein Kapitel nur als Arbeitsfassung mit eingeschraenktem Quellen-Gate erstellt werden; vor der finalen Lernfassung ist ein amtliches Quellenpaket zu erstellen.

### Gate-Bezug
Gate 2: Quellen-Gate.

### Status
- In generischen Prompt übernehmen

## Eintrag 3 - Musterkapitel

### Phase
Musterkapitel.

### Kontext
Kapitel 1 wurde als Musterkapitel in der Pflichtstruktur erstellt.

### Ziel
Ein kontrolliertes Beispielkapitel erzeugen, das Lernziele, Quellenbasis, Unsicherheitsstatus, Zusammenfassung, Pruefungs- und Praxisanteile sowie abgeleitete Lernformate enthaelt.

### Vorgehen
Nur Aussagen aus der Modulstruktur und der Ausbildungsquelle wurden verwendet. Inhalte aus dem Abschnitt `2. Errichtung einer Betreuung` wurden dem Testkapitel nur als ausdrueckliche Arbeitsannahme zugeordnet.

### Ergebnis
Die Datei `builds/pilot-kapitel-01/Pilot-Testlauf Modul 01 Kapitel 1.md` wurde erstellt.

### Qualitätsbewertung
- Teilweise bestanden

### Was war gut?
Die Ebenen Quelle, Zusammenfassung, Pruefung, Praxis und Unsicherheit wurden sichtbar getrennt.

### Was war nicht erfolgreich?
Die fachliche Tiefe bleibt wegen fehlender amtlicher Normpruefung begrenzt; alle Aussagen brauchen in der finalen Lernfassung eine Normfundstelle und/oder Quellenabschnittsmarkierung.

### Beispiel für schwache Fassung
`Das Gericht bestellt einen Betreuer, wenn die Voraussetzungen vorliegen.`

### Beispiel für bessere Fassung
`Die Ausbildungsquelle beschreibt § 1814 BGB als zentrale Norm fuer die Voraussetzungen einer rechtlichen Betreuung und nennt gerichtliche Sachverhaltsermittlungsschritte; die finale Normpruefung und Quellenabschnittsmarkierung bleiben offen.`

### Korrektur
Pruefungsfragen, Fallbeispiel, Merksaetze, Kurzfassung und Karteikarten wurden nur aus zuvor genannten Aussagen abgeleitet.

### Generalisierbare Regel
Abgeleitete Lernformate muessen erkennbar auf Quellenbasis und Langfassung zurueckfuehrbar sein.

### Prompt-Regel-Kandidat
Erzeuge Pruefungsfragen, Falltraining und Karteikarten erst nach einer quellengebundenen Zusammenfassung und streiche jede Frage, deren Antwort nicht bereits im Kapitel belegt ist.

### Gate-Bezug
Gate 3, Gate 4, Gate 5 und Gate 6.

### Status
- In generischen Prompt übernehmen

## Eintrag 4 - Gate-Pruefung und Stopp

### Phase
Review.

### Kontext
Der Pilot wurde nach Kapitel 1 gegen die Qualitaets-Gates geprueft.

### Ziel
Den Testlauf begrenzt beenden und keine Freigabe fuer den Vollausbau erteilen.

### Vorgehen
Jedes Gate wurde mit Status, Begruendung, Risiko und notwendiger Korrektur dokumentiert.

### Ergebnis
Gate 1 wurde bestanden. Gates 2 bis 6 wurden teilweise bestanden. Kein Gate wurde als nicht bestanden bewertet. Der Testlauf wurde nach Kapitel 1 gestoppt.

### Qualitätsbewertung
- Teilweise bestanden

### Was war gut?
Der Prozess stoppte trotz vorhandener Inhalte vor einem Vollausbau und machte die Quellenluecken sichtbar.

### Was war nicht erfolgreich?
Die Quellenbasis reicht nicht fuer eine finale, juristisch belastbare Lernfassung.

### Beispiel für schwache Fassung
`Der Pilot ist erfolgreich, daher kann Modul 01 vollstaendig ausgebaut werden.`

### Beispiel für bessere Fassung
`Der Pilot zeigt einen brauchbaren Prozess, muss aber vor Kapitel 2 fachlich und quellenbezogen korrigiert werden.`

### Korrektur
Die Empfehlung beschraenkt sich auf Review, amtliches Quellenpaket, Original-PDF-Abgleich und Korrektur des Musterkapitels.

### Generalisierbare Regel
Ein teilweise bestandenes Quellen-Gate darf nicht zu einer Ausbau-Freigabe fuehren; naechster Schritt ist Quellenreview mit amtlichen Normtexten und Original-PDF-Abgleich.

### Prompt-Regel-Kandidat
Wenn das Quellen-Gate nur teilweise bestanden ist, beende den Pilot nach dem Musterkapitel und empfehle Review statt Vollausbau.

### Gate-Bezug
Gate 1 bis Gate 6.

### Status
- In generischen Prompt übernehmen
