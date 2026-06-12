# START HERE — Modulbau Sachkunde Berufsbetreuer

---

## Was du brauchst, bevor du anfängst

- [ ] Modulnummer bekannt (z.B. `03`)
- [ ] `inhalte/Inhalt-Modul.md` vorhanden oder vorbereitet
- [ ] Mindestens eine amtliche Quelle für das Modul identifiziert
- [ ] Ordnerstruktur angelegt oder Claude-Anlage vorbereitet

---

## Schritt 1 — Prompt anpassen

Öffne `SB-Modul-Prompt-Entwurf.md`.

Ersetze überall `XX` durch deine Modulnummer, z.B. `03`.
Ersetze `YY` durch die jeweilige Kapitelnummer, sobald du weißt, welches Kapitel du bearbeitest.

Speichere die angepasste Version als:
```
Modul-03/prompts/Modul-03-Prompt.md
```

---

## Schritt 2 — Session starten

Starte einen neuen Chat in Claude.

Füge den angepassten Prompt als **erste Nachricht** ein — vollständig, ohne Kürzungen.

Dann schreib darunter:
```
Beginne mit Phase 1: Strukturdiagnose für Modul 03.
```

---

## Schritt 3 — Phasen begleiten

Claude arbeitet den Prozess in Phasen ab. Deine Aufgabe pro Phase:

| Phase | Was Claude tut | Was du tust |
|-------|---------------|-------------|
| 1 Strukturdiagnose | Liest Kapitelstruktur, legt Ordner an | Prüfen, ob Kapitelstruktur stimmt |
| 2 Quellenverzeichnis | Sammelt und bewertet Quellen | Fehlende amtliche Quellen nachliefern |
| 3 Quellen-Gate | Entscheidet über Freigabe | **Gate-Entscheidung bestätigen oder korrigieren** |
| 4 Ausarbeitung | Schreibt Lernskript, Kurzfassung, Fragen | Inhalt fachlich gegenlesen |

> **Das Gate ist kein Automatismus.**
> Claude gibt eine Empfehlung. Du entscheidest, ob du die Freigabe erteilst oder weitere Quellen nachlieferst.

---

## Schritt 4 — Gate-Situation einschätzen

**Gate bestanden:**
Schreib: `Gate bestanden. Weiter mit Phase 4.`

**Gate teilweise bestanden:**
Schreib entweder:
- `Erstelle nur das Gerüst. Sperren dokumentieren.`
- Oder: liefere die fehlende Quelle nach und schreib: `Neue Quelle: [Fundstelle]. Gate neu prüfen.`

**Gate nicht bestanden:**
Schreib: `Gate nicht bestanden. Nur Lücken dokumentieren. Kein Lernskript.`
Dann: Recherche nachholen, neue Session starten.

---

## Orientierung im laufenden Prozess

Wenn du nicht sicher bist, wo du gerade stehst:
```
In welcher Phase befinden wir uns gerade? Was ist der nächste Schritt?
```

Wenn du den aktuellen Gate-Status wissen willst:
```
Gib mir den aktuellen Gate-Status für Kapitel YY.
```

---

## Was du am Ende jedes Kapitels hast

Bei bestandenem Gate:
- Quellenverzeichnis (`output/quellen/`)
- Gate-Protokoll (`builds/modul-XX/`)
- Lernskript (`output/lernskript/`)
- Kurzfassung (`output/kurzfassung/`)
- Prüfungsfragen (`output/pruefungsfragen/`)
- Falltraining (`output/falltraining/`)

Bei nicht bestandenem Gate:
- Quellenverzeichnis mit Lücken
- Gate-Protokoll mit Begründung
- Recherche-Aufgaben für den nächsten Anlauf

---

## Wichtige Erinnerung

Alle erzeugten Fassungen sind **Grundfassungen**.
Sie ersetzen keine juristische Endprüfung.
Das gilt für jede Phase, jedes Kapitel, jedes Modul.
