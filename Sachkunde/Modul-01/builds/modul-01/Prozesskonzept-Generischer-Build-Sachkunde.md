# Prozesskonzept - Generischer Build Sachkunde

Status: Konzeptartefakt aus dem Pilot-Testlauf. Keine finale juristische Pruefung.

## Zweck

Dieses Konzept leitet aus dem Pilot-Testlauf einen belastbaren Build-Prozess fuer die finale Bearbeitung von Modul 01 und die spaetere Bearbeitung der Module 02 bis 11 ab.

Der Prozess arbeitet prozesspruefend, nicht kreativ erweiternd. Er erzeugt Lernmaterial erst, wenn Struktur, amtliche Quellenbasis und Qualitaets-Gates ausreichend geklaert sind.

## Ausgangspunkt Aus Dem Pilot

- Gate 1 wurde bestanden: Die Modulstruktur aus `inhalte/02-Inhalt-Modul.md` ist als Arbeitsrahmen tragfaehig.
- Gates 2 bis 6 wurden nur teilweise bestanden: Quellenbasis, Ebenentrennung, Pruefungslogik, Praxisbezug und Ableitung brauchen Nacharbeit.
- Die Ausbildungsquelle ist als Lern- und Hinweisquelle nutzbar, aber nicht als primaere Rechtsquelle.
- Ein Vollausbau ohne amtliches Quellenverzeichnis wuerde bekannte Risiken skalieren.

## Verbindliche Reihenfolge

1. Pilot-Ergebnisdateien auswerten.
2. Generalisierbare Regeln, Modul-01-spezifische Befunde und Fehlerquellen extrahieren.
3. Quellenreview-Prompt mit amtlichen Normtexten als Primaerquelle verwenden.
4. Kapitel 1 nur anhand dieser Quellenlogik korrigieren.
5. Danach den generischen Build-Prompt fuer Modul 01 final und Module 02 bis 11 ableiten.

## Generalisierbare Regeln

- Die Modulstrukturdatei in `inhalte/` entscheidet bei Gliederungsabweichungen.
- Amtliche Normtexte und amtliche oeffentliche Rechtsquellen haben Vorrang vor Ausbildungsunterlagen.
- Ausbildungsquellen duerfen Hinweise geben, aber keine finale Rechtsaussage allein tragen.
- Quellen vor dem 01.01.2023 sind wegen der Reform des Vormundschafts- und Betreuungsrechts als potenziell veraltet zu markieren.
- Jede finale Aussage braucht eine Normfundstelle und/oder Quellenabschnittsmarkierung.
- Kurzfassung, Pruefungsfragen, Falltraining und Karteikarten duerfen keine neuen fachlichen Aussagen einfuehren.
- Bei nicht bestandenem Quellen-Gate wird gestoppt.
- Bei nur teilweise bestandenem Quellen-Gate entsteht hoechstens ein Geruest oder eine klar markierte Arbeitsfassung.

## Modul-01-Spezifische Befunde

- Kapitel 1 ist pruefungszentral.
- Registrierung beruflicher Betreuer nach § 23 BtOG und gerichtliche Bestellung nach § 1816 BGB muessen getrennt werden.
- § 1813 BGB ist nicht die Norm fuer die gerichtliche Betreuerbestellung.
- Die Ausbildungsquelle gliedert `Betreuerbestellung` und `Errichtung einer Betreuung` anders als die Modulstruktur.
- Das Original-PDF muss gegen die Markdown-Konvertierung abgeglichen werden.

## Fehlerquellen

- Uebernahme von Ausbildungsquellenformulierungen ohne amtlichen Normabgleich.
- Verwendung von Quellen vor dem 01.01.2023 ohne Veraltet-Markierung.
- Vermischung von Registrierung, Berufszugang und gerichtlicher Bestellung im Einzelfall.
- Scheinbar endgueltige Aussagen trotz fehlender Normfundstelle.
- Abgeleitete Lernformate mit fachlichen Aussagen, die in Quellenbasis oder Langfassung nicht vorkommen.
- Vollausbau trotz nur teilweise bestandenem Quellen-Gate.

## Gate-Logik

1. Struktur-Gate: Modulstruktur erkannt und nicht erweitert.
2. Quellen-Gate: Amtliche Normtexte und Quellenstatus belastbar.
3. Aktualitaets-Gate: Reformstand 01.01.2023 und Quellenstand geprueft.
4. Ebenen-Gate: Quelle, Zusammenfassung, Pruefung und Praxis getrennt.
5. Pruefungs-Gate: Lernziele und Fragen aus belegten Aussagen abgeleitet.
6. Praxis-Gate: Praxisbezug nur quellengebunden und ohne Spekulation.
7. Konsistenz- und Ableitungs-Gate: Abgeleitete Formate ohne neue Fachaussagen.
8. Retrospektiven-Gate: Generalisierbare Regeln von modulspezifischen Befunden getrennt.

## Naechster Prozessschritt

Vor jedem weiteren Kapitelbau wird `prompts/06-Amtliches-Quellenverzeichnis-Prompt.md` angewendet.

Danach wird Kapitel 1 von Modul 01 als korrigierter Mini-Pilot neu erstellt oder ueberarbeitet. Erst wenn dieser Mini-Pilot die Quellen- und Aktualitaetslogik traegt, wird `prompts/08-Modul-Build-Prompt-Sachkunde.md` als generische Arbeitsfassung fuer Modul 01 final und Module 02 bis 11 verwendet.
