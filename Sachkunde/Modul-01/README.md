# Sachkunde Berufsbetreuer – KI-gestützte Lernumgebung

Dieses Repository sammelt und strukturiert Material für die Sachkundeausbildung Berufsbetreuer nach BtRegV.

Ziel ist eine prüfungsorientierte und praxisorientierte Lernumgebung mit:

- Langfassungen je Modul
- Kurzfassungen zur Wiederholung
- Prüfungsfragen mit Musterantworten
- Falltraining mit Musterlösungen
- Quellenübersichten und offenen Punkten
- Prozessprotokollen zur Qualitätssicherung

## Arbeitsprinzip

Die Lernmaterialien werden nicht frei generiert, sondern quellengebunden aufgebaut.

Jede rechtliche Aussage wird einer Ebene zugeordnet:

- Quelle
- quellennahe Zusammenfassung
- Prüfungsrelevanz
- Praxis / Interpretation
- Noch zu prüfen

## Qualitätssicherung

Der Build-Prozess arbeitet mit Qualitäts-Gates. Dadurch sollen Halluzinationen, unbelegte Rechtsaussagen und vermischte Ebenen früh erkannt werden.

Abgeleitete Lernformate wie Kurzfassung, Prüfungsfragen und Falltraining dürfen keine neuen fachlichen Aussagen enthalten, die nicht bereits in Langfassung oder Quellenbasis vorkommen.

## Ablageordnung

- `standards/`: Projektstandard und Prozessprotokoll-Standard
- `prompts/`: Pilot-, Quellen-, Rekonstruktions- und generische Build-Prompts
- `inhalte/`: verbindliche Modulstruktur
- `sources/official/`: amtliche Quellen und heruntergeladene Normtexte
- `sources/training/`: Ausbildungsunterlagen und konvertierte Skripte
- `sources/working-notes/`: Notizen und nicht-fachliche Arbeitskontexte
- `builds/`: Pilotberichte, Protokolle, Qualitätsprüfungen und Retrospektiven
- `output/`: spätere Lernfassungen, Kurzfassungen, Fragen, Falltraining und Quellenübersichten

## Start

Siehe `START-HERE.md`.
