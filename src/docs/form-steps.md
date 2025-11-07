# Multi-Step Formular - Struktur

## Schritt 1: Anspruchscheck ✅ (bereits vorhanden)
- Alter (16-25)
- Wohnsituation (nicht bei Eltern)
- Unterhalt (nein)

## Schritt 2: Persönliche Daten
- Vorname
- Nachname
- Geburtsdatum
- Telefon (optional)
- Steuer-ID (optional)

## Schritt 3: Adresse
- Straße und Hausnummer
- Postleitzahl
- Ort
- Wohnsituation:
  - Eigene Wohnung? (ja/nein)
  - Eigenes Haus/Eigentum? (ja/nein)

## Schritt 4: Bankverbindung
- IBAN
- BIC (optional)
- Bankname (optional)
- Kontoinhaber (falls abweichend)

## Schritt 5: Aktuelle Situation
Was machst du gerade?
- Schulausbildung
- Berufsausbildung
- Studium
- Suche nach Ausbildungsplatz
- Freiwilligendienst
- Suche nach Arbeit
- Übergangszeit zwischen zwei Ausbildungen
- Kann wegen Behinderung keine Ausbildung absolvieren

## Schritt 6: Eltern-Daten
- Name Vater (Vorname Nachname)
- Name Mutter (Vorname Nachname)
- Wer bezieht aktuell Kindergeld?
  - Vater
  - Mutter
  - Andere Person
- Falls andere Person: Name und Anschrift
- Familienkasse (Ort)
- Kindergeldnummer (falls bekannt)

## Schritt 7: Unterhalt
- Bekommst du Unterhalt vom Vater?
  - Nein
  - Ja → Betrag in Euro
- Bekommst du Unterhalt von der Mutter?
  - Nein
  - Ja → Betrag in Euro

## Schritt 8: Nachweise
Was machst du mit den erforderlichen Nachweisen?
- Füge ich diesem Antrag bei
- Liegen der Familienkasse bereits vor
- Reiche ich später nach

## Schritt 9: Übersicht & Download ✅ (bereits vorhanden, muss erweitert werden)
- Alle Daten anzeigen
- PDF generieren und herunterladen

---

## Technische Umsetzung

### Komponenten-Struktur
```
/app
  /check           → Schritt 1 (vorhanden)
  /form
    /personal      → Schritt 2
    /address       → Schritt 3
    /bank          → Schritt 4
    /situation     → Schritt 5
    /parents       → Schritt 6
    /support       → Schritt 7
    /documents     → Schritt 8
  /review          → Schritt 9 (vorhanden, erweitern)
  /download        → Schritt 10 (vorhanden, anpassen)
```

### Routing
- `/check` → Anspruchscheck
- `/form/personal` → Persönliche Daten
- `/form/address` → Adresse
- `/form/bank` → Bankverbindung
- `/form/situation` → Situation
- `/form/parents` → Eltern
- `/form/support` → Unterhalt
- `/form/documents` → Nachweise
- `/review` → Übersicht
- `/download` → PDF-Download

### State Management
- Alle Daten in `localStorage` speichern
- Bei jedem Schritt validieren
- Navigation nur vorwärts, wenn Schritt valide
- Zurück-Button immer möglich

### Fortschrittsanzeige
- Stepper-Komponente oben
- Zeigt aktuellen Schritt (1-9)
- Visuelles Feedback welche Schritte abgeschlossen sind

