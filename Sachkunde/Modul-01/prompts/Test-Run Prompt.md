# Test-Run

# Nutze für den kleinen Testlauf am besten diesen Prompt in einem frischen Agent-Mode-Chat. Er ist bewusst eng begrenzt und enthält Stop-Regeln.

## Zurücksetzen Bei Fehlern
Am saubersten: vor dem Testlauf einen Git-Sicherungsstand erzeugen.

Wenn das Projekt ein Git-Repo ist:

git status
git add .
git commit -m "Prepare prompt artifacts before module 01 pilot"
git switch -c pilot-modul-01-test
Dann den Agent-Testlauf auf dem Branch pilot-modul-01-test durchführen.

Wenn der Test schlecht ist:

git switch main
git branch -D pilot-modul-01-test
Wenn du keinen Commit machen willst, dann mindestens vor dem Testlauf eine Kopie des Ordners Modul-01 anlegen, z.B. Modul-01.backup-before-pilot. Git ist aber deutlich sauberer.

Meine Empfehlung: Erst die drei neuen Meta-Dateien anlegen, dann einen sauberen Git-Commit machen, dann den kleinen Testlauf auf einem eigenen Branch starten.

Ich würde den folgenden Prompt erst verwenden, nachdem du den aktuellen Stand gesichert hast, idealerweise per Git-Commit oder auf einem separaten Branch. So kannst du den Testlauf bei schlechten Ergebnissen sauber verwerfen.

## Test-Run Prompt

Du arbeitest im Projekt zur KI-gestützten Lernumgebung für die Sachkundeausbildung Berufsbetreuer nach BtRegV.

Aktueller Auftrag:
Führe einen sehr kleinen, sicheren Pilot-Testlauf nur für `Modul-01` durch.

Arbeitsbereich:
Arbeite ausschließlich im Ordner `Modul-01`.

Wichtige Begrenzung:
Baue NICHT das gesamte Modul.
Baue NICHT alle Kapitel aus.
Baue NUR Kapitel 1 als Musterkapitel:
`Betreuerbestellung: Voraussetzungen, Verfahren, Sachverhaltsermittlung`.

Lies zuerst diese Dateien:
1. `START-HERE.md`
2. `standards/01-Projektstandard.md`
3. `inhalte/02-Inhalt-Modul.md`
4. `prompts/03-Pilot-Build-Prompt.md`
5. `standards/04-Prozessprotokoll-Standard`
6. `prompts/06-Amtliches-Quellenverzeichnis-Prompt.md`

Ziel des Testlaufs:
Erzeuge nur eine kontrollierte Arbeitsfassung für den Pilot, um zu prüfen, ob der Build-Prozess funktioniert.

Erlaubte Ergebnisdateien:
1. `builds/pilot-kapitel-01/Pilot-Testlauf Modul 01 Kapitel 1.md`
2. `builds/pilot-kapitel-01/Build-Protokoll-Pilot-Testlauf-Modul-01-Kapitel-01.md`
3. `builds/pilot-kapitel-01/Qualitaetspruefung-Pilot-Testlauf-Modul-01-Kapitel-01.md`
4. optional: `builds/pilot-kapitel-01/Offene-Punkte-Pilot-Testlauf-Modul-01-Kapitel-01.md`

Keine anderen Dateien erstellen oder ändern.

Arbeitsdisziplin:

- Mache Annahmen über Quellenlage, Modulstruktur und Begriffe ausdrücklich sichtbar.
- Kläre Mehrdeutigkeiten oder markiere sie als `Noch zu prüfen`.
- Bearbeite nur die erlaubten Ergebnisdateien und nur die für Kapitel 01 notwendigen Inhalte.
- Ergänze keine spekulativen Quellen, Kapitel, Definitionen, Rechtsfolgen oder Praxisfälle.
- Verwende eingeführte Begriffe konsistent und erkläre fachliche Begriffe bei erster Verwendung.
- Prüfe jeden Arbeitsschritt gegen die einschlägigen Qualitäts-Gates und dokumentiere Einschränkungen.

Harte Sicherheitsregeln:
1. Erfinde keine Rechtsquellen, Normen, Urteile, Behördenmaterialien oder Definitionen.
2. Jede rechtliche oder prüfungsrelevante Aussage braucht eine Herkunftsmarkierung:
   - Quelle
   - quellennahe Zusammenfassung
   - Prüfungsrelevanz
   - Praxis / Interpretation
   - Noch zu prüfen
3. Wenn eine Aussage nicht sicher belegbar ist, markiere sie als `Noch zu prüfen`.
4. Kurzfassung, Prüfungsfragen, Falltraining und Karteikarten dürfen keine neuen fachlichen Aussagen enthalten, die nicht vorher in Quellenbasis, Langfassung oder offenen Punkten vorkommen.
5. Trenne Gesetz / Quelle, Zusammenfassung und Praxis sichtbar.
6. Behaupte keine finale juristische Richtigkeit.
7. Schreibe ausdrücklich, wenn Quellen fehlen oder geprüft werden müssen.
8. Stoppe, wenn die Kapitelstruktur aus `inhalte/02-Inhalt-Modul.md` nicht eindeutig erkannt wird.
9. Stoppe, wenn du für Kapitel 1 keine ausreichende Quellenbasis herstellen kannst, und erstelle dann nur Strukturdiagnose, Quellenlücken und Prozessprotokoll.
10. Führe den Testlauf nicht über Kapitel 1 hinaus fort.

Pflichtstruktur für `Pilot-Testlauf-Modul-01-Kapitel-01.md`:

# Pilot-Testlauf Modul 01 – Kapitel 1

## Vorphase: Amtliches Quellenverzeichnis

Erstelle vor jeder fachlichen Ausarbeitung ein amtliches Quellenverzeichnis.

Pflicht:
- aktuelle amtliche Normtexte bei Gesetze im Internet prüfen
- Stand nach Reform des Vormundschafts- und Betreuungsrechts zum 01.01.2023 beachten
- Quellen vor dem 01.01.2023 als potenziell veraltet markieren
- jede spätere Aussage auf Normfundstelle und/oder Quellenabschnitt zurückführen

## 1. Strukturdiagnose
- erkannte Modulnummer
- erkannter Modultitel
- erkannte Quelle der Modulstruktur
- erkannte Kapitel
- ausgewähltes Testkapitel
- Unklarheiten

## 2. Quellen-Inventar
Trenne:
- sichere Quellen
- noch zu prüfende Quellen
- fehlende Quellen
- nicht verwendete Quellen

## 3. Musterkapitel

### Lernziele

### Quellenbasis

### Unsicherheitsstatus
- Gesicherte Aussagen:
- Noch zu prüfende Aussagen:
- Nicht behandelt, weil Quelle fehlt:
- Risiko für Fehlinterpretation:

### Quellennahe Zusammenfassung

### Prüfungssichere Kernaussagen

### Praxisorientierte Einordnung

### Verfahren / Ablauf / Prüfschema

### Begriffe und Definitionen

### Typische Prüfungsfragen

### Fallbeispiel mit Musterlösung

### Merksätze

### Kurzfassung

### Karteikarten

### Offene Punkte

## 4. Gate-Prüfung
Prüfe:
- Gate 1: Struktur-Gate
- Gate 2: Quellen-Gate
- Gate 3: Ebenen-Gate
- Gate 4: Prüfungs-Gate
- Gate 5: Praxis-Gate
- Gate 6: Konsistenz- und Ableitungs-Gate

Für jedes Gate:
- Status: bestanden / teilweise bestanden / nicht bestanden
- Begründung
- erkannte Risiken
- notwendige Korrekturen

## 5. Stopp-Punkt
Beende den Testlauf nach Kapitel 1.
Gib keine Freigabe für den Vollausbau von Modul 01.
Empfiehl nur nächste Review-Schritte.

Zusätzliche Prozesspflicht:
Erstelle ein Prozessprotokoll nach `standards/04-Prozessprotokoll-Standard`.

Abschlussantwort:
Nenne nur:
- erzeugte Dateien
- bestandene Gates
- teilweise oder nicht bestandene Gates
- wichtigste offene Punkte
- Empfehlung, ob der Ansatz reviewt, korrigiert oder erweitert werden sollte
