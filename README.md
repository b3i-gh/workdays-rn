# Workdays v3

App React Native + Expo per tracciare i giorni lavorativi, calcolare guadagni e tasse da pagare.

## Struttura del Progetto

### Schermate Principali

- **Month Recap** (`app/(tabs)/index.tsx`) - Schermata principale per il recap mensile dei giorni lavorativi
- **Year Recap** (`app/(tabs)/yearScreen.tsx`) - Riepilogo annuale dei guadagni e delle tasse
- **Settings** (`app/(tabs)/settingsScreen.tsx`) - Impostazioni con possibilità di esportare/importare backup JSON

### Utilities

- `utils/storage.ts` - Gestione dello storage persistente in memoria
- `utils/finance.ts` - Calcoli finanziari per guadagni e tasse
- `utils/exportBackup.ts` - Esportazione dei dati in formato JSON
- `utils/restoreBackup.ts` - Importazione dei backup JSON

### Context & State Management

- `contexts/GlobalStateProvider.tsx` - Provider per la gestione dello stato globale dell'applicazione

### Componenti UI

- `components/ThemedText.tsx` - Componente testo con supporto per i temi
- `components/ThemedView.tsx` - Componente view con supporto per i temi
- `components/HapticTab.tsx` - Tab con feedback tattile
- `components/ui/` - Componenti UI riutilizzabili

## Setup e Avvio

### Installazione

```bash
npm install
```

### Avvio su Android

```bash
npm run android
```

### Avvio su iOS

```bash
npm run ios
```

### Avvio web

```bash
npm run web
```

## Dipendenze Principali

- React Native 0.81.5
- Expo SDK 54
- Expo Router 6 (navigazione basata su file system)
- React Native Async Storage (storage persistente)
- Date-fns (gestione date)
- React Native Calendars (UI calendario)

## Note

- Il progetto è stato creato partendo da parti del progetto esistente "workdays - exporouter"
- Non include lo screen dei savings (rimosso intenzionalmente)
- Configurato per Android come target principale
- Aggiornamento del calcolo fiscale: il reddito imponibile in [utils/finance.ts](utils/finance.ts) è stato modificato da 0.78 a 0.67
- La diaria è €220 per le giornate fino al 2026 e €230 dal 2027, indipendentemente dalla data di pagamento.
- Nella sezione 2026 di Year Recap, inserire i contributi deducibili pagati nel 2026 e gli acconti 2026 effettivamente versati per stimare saldo e acconti 2027. Inserire zero quando non sono stati effettuati versamenti; i dati sono inclusi nei backup.
- La stima utilizza il metodo storico, imposta sostitutiva 5% con deduzione dei contributi e acconti 50/50 per i soggetti ISA; per la Gestione Separata INPS usa il 26,07% e acconti 40/40. I totali storici dell'app restano basati sul calcolo semplificato senza deduzione. I mesi senza data di pagamento sono esclusi e gli eventuali crediti non vengono compensati automaticamente. Massimali, altri crediti, arrotondamenti e proroghe non sono considerati: verificare importi e scadenze con il commercialista.

Riferimenti: [Agenzia delle Entrate: imposta e deduzione dei contributi](https://www.agenziaentrate.gov.it/portale/schede/agevolazioni/regime-agevolato-forfettario/reddito-e-tassazione-nuovo-regime-forfettario-agevolato), [scadenze e acconti](https://www.agenziaentrate.gov.it/portale/schede/pagamenti/imposte-sui-redditi/cosa-imposte-sui-redditi), [INPS: versamenti Gestione Separata](https://www.inps.it/it/it/dettaglio-approfondimento.schede-informative.49920.F24-per-professionisti-iscritti-alla-Gestione-Separata.html).
