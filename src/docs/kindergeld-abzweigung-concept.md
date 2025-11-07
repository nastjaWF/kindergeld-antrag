# Feature: Kindergeld-Abzweigungs-Flow

## Feature Name
Kindergeld-Abzweigungs-Flow

## Beschreibung

Der Flow ermöglicht es jungen Menschen zwischen 16 und 25 Jahren, Schritt für Schritt zu prüfen, ob sie Anspruch auf Kindergeld-Abzweigung haben, und den Antrag selbstständig zu stellen:

1. **Anspruchscheck**: Der Nutzer beantwortet Fragen zu seiner Situation (Alter, Wohnsituation, Unterhalt). Das System prüft automatisch, ob die Voraussetzungen erfüllt sind.

2. **Daten eingeben**: In einfacher Sprache werden alle benötigten Informationen abgefragt (persönliche Daten, Bankverbindung, Begründung).

3. **PDF ausfüllen**: Das Original-PDF-Formular wird automatisch mit den eingegebenen Daten befüllt.

4. **Herunterladen**: Der fertig ausgefüllte Antrag kann direkt heruntergeladen und bei der Familienkasse eingereicht werden.

Alles passiert lokal im Browser – keine Daten werden an einen Server gesendet.

## User Value

- **Selbstbestimmung**: Jugendliche können den Antrag ohne Hilfe von Erwachsenen stellen
- **Rechtssicherheit**: Klare Prüfung, ob Anspruch besteht – keine Unsicherheit mehr
- **Stressreduktion**: Komplizierte Bürokratie wird zu einem klaren, machbaren Prozess
- **Finanzielle Sicherheit**: Wichtige Leistung wird nicht verpasst, weil der Antrag zu kompliziert ist
- **Vertrauen**: Alles passiert lokal – keine Sorge um Datenschutz oder Server-Probleme

## Implementation Considerations

- **Keine Datenbank**: Alle Daten bleiben im Browser
- **Kein Login**: Keine Authentifizierung nötig
- **Lokale Speicherung**: `localStorage` für temporäre Speicherung während des Flows (z. B. für "Zurück"-Navigation)
- **PDF-Befüllung**: `pdf-lib` oder ähnliche Bibliothek zur programmatischen Befüllung des Original-PDF-Formulars
- **Client-seitige Validierung**: Alle Prüfungen und Validierungen im Browser
- **Einfache Sprache**: Alle Texte und Fragen müssen leicht verständlich sein
- **Responsive Design**: Funktioniert auf Smartphone, Tablet und Desktop

## Out of Scope

- **Server-Validierung**: Keine Backend-Validierung der Daten
- **E-Mail-Versand**: Kein automatischer Versand des Antrags per E-Mail
- **Speicherung personenbezogener Daten auf dem Server**: Alle Daten bleiben lokal
- **Mehrsprachigkeit**: Erstmal nur Deutsch
- **Persistente Speicherung**: Nach dem Download werden keine Daten dauerhaft gespeichert
- **Account-System**: Keine Benutzerkonten oder Login-Funktionalität
- **Tracking/Analytics**: Keine Nutzungsanalyse oder Tracking

