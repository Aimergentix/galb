# Falltraining-Quellen-Matrix — Web-Faelle und Trainingsquellen

Status: Arbeitsmatrix fuer Schritt 5b (`10-Modul-Build-Prompt.md`). Keine finale juristische Freigabe.

Zweck: Externe und lokale Fallquellen den Ziel-Kapiteln in Modul 01 und Modul 08 zuordnen, Normrisiken markieren und den Uebernahmestatus fuer abgeleitetes Falltraining steuern.

Stand: 2026-06-11

---

## Legende

### Ziel-Kapitel (Kurz)

**Modul 01**

| Kap. | Thema |
|------|--------|
| 01 | Betreuerbestellung |
| 02 | Einwilligungsvorbehalt |
| 03 | Aufgabenbereiche |
| 04 | Aufsicht Betreuungsgericht |
| 05 | Berichts-/Auskunfts-/Mitteilungspflichten |
| 06 | Genehmigungsvorbehalte |

**Modul 08**

| Kap. | Thema |
|------|--------|
| 01 | Sozialrecht SGB/SGG Ueberblick |
| 02 | Lebensunterhalt SGB II/XII inkl. KdU |
| 03 | Sozialleistungsansprueche SGB V/VI/XI |
| 04 | Geltendmachung und Durchsetzung |
| 05 | Mitwirkungspflichten |

### Normrisiko

| Stufe | Bedeutung |
|-------|-----------|
| **niedrig** | Sachverhalt passt zu gesichertem Lernskript; wenig Betraege/Daten |
| **mittel** | Konkrete Betraege, KdU, Pflegegrade oder Verfahrensdetails — nur mit Verordnung/Gate |
| **hoch** | Veraltetes Recht, Alg II statt Buergergeld, alte BGB-Paragraphen, Rechtsprechung ohne Fundstelle |
| **gesperrt** | Thema in Quellen-Gate/Lernskript ausgeschlossen (z. B. Herstellungsanspruch) |

### Uebernahmestatus

| Status | Bedeutung |
|--------|-----------|
| **uebernommen** | Falltraining-Datei existiert im Repo |
| **freigegeben** | Zur Ableitung aus freigegebenem Lernskript geeignet |
| **pruefen** | Normabgleich / Lizenz / Aktualitaet vor Ableitung noetig |
| **lokal offen** | Quelle im Repo, Falltraining noch nicht erzeugt |
| **nur Inspiration** | Sachverhalt nutzbar, nicht 1:1 uebernehmen |
| **offen** | Quelle bekannt, konkreter Fall noch nicht identifiziert |
| **nicht uebernehmen** | Zu veraltet, zu fachfremd oder gesperrt |

---

## Matrix — Betreuungsrecht (Modul 01)

| ID | Quelle / Fall (Kurz) | URL / Pfad | Ziel-Kapitel M01 | Kernnormen (Prueffokus) | Normrisiko | Uebernahmestatus |
|----|----------------------|------------|------------------|-------------------------|------------|------------------|
| M01-01 | **Heiko M.** — Anregung Betreuung, Adipositas, Diabetes, SGB II, eigene Wohnung | [Hess. Curriculum Ehrenamt, Modul 2](https://betreuungsrecht.hessen.de/fileadmin/betreuungsrecht/dokumente/2023_Hess._Curriculum_Ehrenamt.pdf) | 01 | BGB §§ 1814, 1815, 1816; FamFG §§ 26, 278 | niedrig | **uebernommen** → `Modul-01/.../Falltraining-Modul-01-Kapitel-01-Betreuerbestellung.md` Fall 1 |
| M01-02 | **Frau Haber** — Demenz, Spenden/Einzugsermaechtigungen, Vermoegenssorge | Hess. Curriculum, Modul 3 | 03 (ggf. Querverweis M07) | BGB §§ 1815, 1821, 1822 | mittel | **pruefen** (Vermoegenssorge-Detail M07) |
| M01-03 | **Herr P.** — OP-Einwilligung trotz Demenz, „Nein“ des Betreuten | [weiterbildungen-reinhold.de](https://www.weiterbildungen-reinhold.de/betreuungsrecht/) | 02, 06 | BGB §§ 1825, 1829; Einwilligungsfaehigkeit | niedrig | **freigegeben** |
| M01-04 | **Frau M.** — Bettgitter ohne gerichtliche Genehmigung | weiterbildungen-reinhold.de | 06 | BGB § 1831; § 239 StGB (Hinweis) | niedrig | **freigegeben** |
| M01-05 | **Frau E.** — Ehegattennotvertretung vs. Vorsorgevollmacht | weiterbildungen-reinhold.de | 01 | BGB §§ 1358, 1814 Abs. 3, 1820 | niedrig | **freigegeben** |
| M01-06 | **Paul Kanther / Melzer** — Alkohol, Gewalt, Unterbringung, Haftung | [Beck-Fernkurs Leitfaden](https://www.beck-fernkurse.de/wp-content/uploads/2012/08/Wie-Sie-Ihre-Einsendeklausuren-richtig-loesen.pdf) | 01, 06 | Alt: § 1906 BGB a.F. → neu §§ 1832, 1833 | **hoch** | **nur Inspiration** |
| M01-07 | **Faelle 1–4 Betreuerbestellung** (mit Musterloesungen) | `Modul-01/sources/training/1. Sitzung Betreuerbestellung Fälle mit Lösungen 1-3.docx` | 01 | BGB §§ 1814–1816; FamFG | niedrig | **uebernommen** (Fall 1+3) → Kap. 01 Falltraining Fall 2+3; Fall 2/4 offen |
| M01-08 | **GBB Skript Modul 01** — Verfahrens- und Bestellungslogik | `Modul-01/sources/training/GBB Skript Modul 01 - Betreuerbestellung-vanilla-markdown.md` | 01–06 | je Abschnitt | mittel | **pruefen** (Ausbildungsquelle, nicht allein) |
| M01-09 | **Fröschle, Studienbuch** — 20 Uebungsfaelle Betreuungsrecht | [socialnet Rezension](https://www.socialnet.de/rezensionen/9201.php) (Buch) | 01–06 | variabel | mittel | **pruefen** (Lizenz/Urheberrecht) |
| M01-10 | **Praxiswissen Betreuungsrecht** — Stichwort-Fallskizzen | [socialnet Rezension](https://www.socialnet.de/rezensionen/16878.php) (Buch) | 01–06 | variabel | mittel | **nur Inspiration** |
| M01-11 | **BdB** — Klient will Sozialleistungen selbst regeln, tut es nicht | [berufsbetreuung.de](https://www.berufsbetreuung.de/der-bdb/aktuelles/grenzen-und-unzumutbarkeit-in-der-wunschbefolgung) | 03 | BGB § 1821; Abgrenzung M08 Kap. 04 | mittel | **pruefen** (Querverweis M08) |
| M01-12 | **Duesseldorf Leitfaden** — Grundzuege, Subsidiaritaet, Anhoerung | [leitfaden_berufsbetreuer.pdf](https://www.duesseldorf.de/fileadmin/Amt51/jugendamt/PDF/Sonstige/leitfaden_berufsbetreuer.pdf) | 01, 04 | BGB §§ 1814, 1896 a.F. in Teilen veraltet | mittel | **nur Inspiration** |
| M01-13 | **BMJV Broschuere Betreuungsrecht** | [BMJV PDF](https://www.bmjv.de/SharedDocs/Publikationen/DE/Broschueren/Betreuungsrecht.pdf) | 01–06 | BGB §§ 1814–1881 | niedrig | **nur Inspiration** (kein Uebungsfall) |
| M01-14 | **Hess. Curriculum Modul 3** — FEM/Demenz-Fallbeispiel (Genehmigung) | Hess. Curriculum | 06 | BGB § 1831 | niedrig | **freigegeben** |
| M01-15 | **Lernskript § 10** — je Kapitel 01–06 | `Modul-01/output/lernskript/Modul-01-Kapitel-*.md` | 01–06 | je Kapitel | niedrig | **freigegeben** (Seed fuer 5b) |

---

## Matrix — Sozialrecht 1 (Modul 08)

| ID | Quelle / Fall (Kurz) | URL / Pfad | Ziel-Kapitel M08 | Kernnormen (Prueffokus) | Normrisiko | Uebernahmestatus |
|----|----------------------|------------|------------------|-------------------------|------------|------------------|
| M08-01 | **Pilot Kap. 04** — Ablehnung Buergergeld, Widerspruch; Untaetigkeit | `Modul-08/output/falltraining/Falltraining-Modul-08-Kapitel-04-...md` | 04 | SGB I § 16; SGB X §§ 31, 33, 35, 24; SGG §§ 78, 84, 88 | niedrig | **uebernommen** |
| M08-02 | **Lernskript § 10** — je Kapitel 01–05 | `Modul-08/output/lernskript/Modul-08-Kapitel-*.md` | 01–05 | je Kapitel | niedrig | **freigegeben** (Seed fuer 5b) |
| M08-03 | **Gerlach — Grundfall Lindemann** — Einzelperson, Minijob, Miete | [florian-gerlach.net](https://florian-gerlach.net/lessons/falluebungen-2/) | 02 | SGB II §§ 7, 9, 19, 22, 37 | **mittel** (Betraege) | **uebernommen** → Kap. 02 Falltraining Fall 1 (qualitativ) |
| M08-04 | **Gerlach — Familie mit Kind** — Kindergeld, Unterhaltsvorschuss | florian-gerlach.net | 02 | SGB II §§ 7, 11, 19; SGB XII Abgrenzung | mittel | **pruefen** |
| M08-05 | **Gerlach — Vermoegensanrechnung** — Sparbuch, Einbaukueche, Auto | florian-gerlach.net | 02 | SGB II § 12 | mittel | **pruefen** |
| M08-06 | **Gerlach — Familie Yilmaz** — Antrag, Bescheid Stromkosten, Sparbuch | florian-gerlach.net | 02, 04, 05 | SGB II §§ 7, 9, 22; SGG § 84; SGB I §§ 60, 66 | mittel | **uebernommen** → Kap. 02 Fall 2; Kap. 05 Fall 1; Kap. 04 siehe M08-01 |
| M08-07 | **sozialleistungsrecht.com** — Buergergeldberechnung F/M/S, 19 Aufgaben | [Fallbearbeitung 2024](https://www.sozialleistungsrecht.com/lerntrainer/HTML/RechtSozialrecht04aFallbearbeitung2024.html) | 02 | SGB II §§ 7, 11, 12, 22 | mittel | **pruefen** (Klausurformat) |
| M08-08 | **Yumpu Klausur** — Familie Fischer, Alg II 2009 | [yumpu.com](https://www.yumpu.com/de/document/view/26749949/1-ubungsklausur-sozialrecht-hilfsmittel-sgb-ii-und-vo-zum-sgb-ii-) | 02 | SGB II (alte Systematik) | **hoch** | **nicht uebernehmen** |
| M08-09 | **STIWL Klausur** — Mueller/Felicitas/Teona, Sozialgeld | [stiwl.de PDF](https://www.stiwl.de/fileadmin/stiwl/ausbildung/download/Pruefungsklausuren/B_Pruefungsklausur_Stand_April_2018_Loesung.pdf) | 02 | SGB II §§ 7, 19; SGB XII | mittel | **nur Inspiration** |
| M08-10 | **BBFW Modul 8.10** — Uebungsfaelle und Fallbesprechungen | [Modulinhalte 5–9 PDF](https://bbfw.org/images/Modulinhalte-5-bis-9.pdf) | 02–05 | variabel | — | **offen** (Faelle nicht im PDF) |
| M08-11 | **GBB Modul 8 neu** — Einzelbeispiele (Antrag, Einkommen, KdU) | `Modul-08/sources/training/GBB Modul 8 – Sozialrecht 1 neu.md` | 01–05 | je Abschnitt | mittel | **pruefen** (nachrangig) |
| M08-12 | **GBB Modul 8 alt** — gleiche Themen, potenziell veraltet | `Modul-08/sources/training/GBB Skript Modul 08 - Sozialrecht 1 alt.md` | 01–05 | variabel | **hoch** | **nur Inspiration** |
| M08-13 | **Hess. Curriculum Modul 8** — Sozialleistungen Ueberblick (Lehrstoff) | Hess. Curriculum Ehrenamt | 01, 03 | SGB II/XII, V, VI, XI, IX | niedrig | **nur Inspiration** (kein Uebungsfall) |
| M08-14 | **betreuer-weiterbildung SB-Aufbau** — Seminar 8.1–8.3 Beschreibung | [SB-Aufbau.pdf](https://betreuer-weiterbildung.de/wp-content/uploads/SB-Aufbau.pdf) | 02–04 | SGB II/XII, KdU, Durchsetzung | — | **offen** |
| M08-15 | **Herstellungsanspruch** — in Ausbildung angedeutet | Quellen-Gate Kap. 04 | 04 | — | **gesperrt** | **nicht uebernehmen** |

---

## Querverweise Modul 01 ↔ Modul 08

| ID | Fall / Thema | M01 | M08 | Hinweis |
|----|--------------|-----|-----|---------|
| Q-01 | Heiko M. bezieht ALG II, braucht Betreuung | 01 | 02 | Materielle ALG-II-Frage nur in M08; M01 Verfahren/Bestellung |
| Q-02 | BdB: Klient will Antrag selbst stellen | 03 | 04, 05 | Wunschbefolgung BGB vs. Mitwirkung SGB I |
| Q-03 | Gerlach Yilmaz: fehlende Mitwirkung/Unterlagen | — | 04, 05 | Bescheidpruefung Kap. 4, Mitwirkung Kap. 5 |
| Q-04 | Frau Haber: Zahlungen/Vermoegen | 03 | — | Vertiefung eher Modul 07 |

---

## Prioritaet fuer naechste Falltraining-Erzeugung (Schritt 5b)

| Prioritaet | Modul | Kapitel | Empfohlene Quelle-ID | Begruendung |
|------------|-------|---------|----------------------|-------------|
| 1 | 08 | 02 | M08-06, M08-03 | erledigt |
| 2 | 08 | 05 | M08-06 (Teil) | erledigt |
| 3 | 01 | 01 | M01-07, M01-01 | erledigt |
| 4 | 08 | 01, 03 | M08-02 § 10, M08-11 | Ueberblick/Anspruchslandkarte |
| 5 | 01 | 06 | M01-04, M01-14 | FEM klar umrissen |
| 6 | 01 | 02 | M01-03 | Einwilligungsvorbehalt/OP |

Bereits erledigt: **M08-01** (Kap. 04), **M08-03/06** (Kap. 02+05), **M01-01/07** (Kap. 01).

---

## Pflichtschritte vor Uebernahme

1. Freigegebenes **Lernskript** und **Quellen-Gate** des Zielkapitels lesen.
2. Sachverhalt auf **Normrisiko** pruefen; Betraege nur mit aktueller Verordnung oder generisch halten.
3. Falltraining nur **ableiten** — Abschnitt **Ableitungsnachweis** Pflicht (`10-Modul-Build-Prompt.md`, Schritt 5b).
4. **Lizenzen:** Hess. Curriculum — nicht-kommerzielle Nutzung mit Quellenangabe; kommerzielle Veroeffentlichung gesondert klaeren.
5. **Gesperrte Themen** (z. B. M08-15) nicht als gesicherte Aussage verwenden.

---

## Aenderungsprotokoll

| Datum | Aenderung |
|-------|-----------|
| 2026-06-11 | Erstfassung nach Web-Recherche und Repo-Stand Modul-01/08 |
| 2026-06-11 | Uebernahme: Falltraining Kap. M08-02, M08-05, M01-01 (Prioritaeten 1–3) |
