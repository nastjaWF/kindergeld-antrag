# Kindergeld-Abzweigungsantrag

Ein interaktiver Flow für junge Menschen zwischen 16 und 25 Jahren, um den Kindergeld-Abzweigungsantrag selbstständig zu stellen.

## Features

- ✅ Anspruchscheck vor dem Antrag
- ✅ Schritt-für-Schritt Formular in einfacher Sprache
- ✅ Automatische PDF-Generierung
- ✅ Alles lokal im Browser – keine Daten werden an Server gesendet

## Entwicklung

### Installation

```bash
npm install
```

### Entwicklungsserver starten

```bash
npm start
```

Die App läuft dann auf `http://localhost:4200`

### Build

```bash
npm run build
```

## Technologie-Stack

- Angular 18
- TypeScript
- pdf-lib für PDF-Generierung
- localStorage für lokale Speicherung

## Projektstruktur

```
src/
├── app/
│   ├── check/          # Anspruchscheck
│   ├── form/           # Formular-Eingabe
│   ├── review/         # Übersicht vor PDF-Export
│   ├── download/       # PDF-Download
│   └── services/
│       └── pdf.service.ts  # PDF-Generierung
└── docs/
    ├── concept.md
    └── kindergeld-abzweigung-concept.md
```

