# START HERE — Sachkunde Berufsbetreuer (GALB)

GALB ist Lernumgebung und Wissensfabrik: Module werden nacheinander befuellt und dienen sofort dem Lernen.

## Einstieg

1. Prozesskonzept: `Sachkunde/standards/02-Build-Prozess-Konzept.md`
2. Operativer Prompt: `Sachkunde/prompts/Modul-Build-Prompt.md`
3. Modul-spezifisch: `Sachkunde/Modul-XX/START-HERE.md`
4. Domänensprache: `CONTEXT.md` (Repo-Root)

## Hot-Module

| Modul | Status | Naechster Schritt |
|-------|--------|-------------------|
| 01 | fertig | Referenz, nicht neu bauen |
| 02 | aktiv | Strukturdiagnose + Kap. 1 Quellen |
| 06 | aktiv | Legacy — Migrationsentscheidung noetig |
| 07 | aktiv | Lernnotiz-Modus (Notizen, FAQ) |
| 08 | fertig | 5 Kapitel Grundfassung (Referenz Gate-Muster) |
| 10 | aktiv | Strukturdiagnose + Quellen |

## Session starten (Fabrik-Modus)

Prompt `10` oeffnen, Platzhalter setzen:

```
Modul: 08
Kapitel: 03
Phase: quellen
```

Als erste Chat-Nachricht einfuegen. Gate-Entscheidungen bestaetigt der Mensch.

## Gate-Befehle

- `Gate bestanden. Weiter mit Ausarbeitung.`
- `Nur Geruest. Sperren dokumentieren.`
- `Gate nicht bestanden. Nur Luecken dokumentieren.`

## Lernnotiz-Modus (Modul 07)

Kein voller Gate-Stack. Notizen und Frage-Antworten direkt bearbeiten. Normaussagen nur mit Quelle oder `Noch zu pruefen`.

## Referenz-Outputs

- Modul-01: vollstaendiger Ablauf (6 Kapitel)
- Modul-08 Kap. 01–02: aktuelles Gate-Muster

## Deprecated

Alte Prompts und `build/`-Legacy: `Sachkunde/deprecated/`
