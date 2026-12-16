# Casa La Gorga

Sito multilingua per Casa La Gorga, con galleria fotografica, disponibilità, richieste di prenotazione, acconto del 30%, Stripe, bonifico e sincronizzazione iCal.

## 1. Programmi da installare

Per lavorare sul progetto in VS Code servono:

1. **Visual Studio Code**.
2. **Node.js 22.x**, per usare la stessa versione prevista dal Dockerfile. Durante l'installazione lascia attiva l'aggiunta di Node e npm al PATH.
3. **Docker Desktop**, necessario per avere MySQL in locale senza installare MySQL direttamente nel computer. Su Windows completa anche l'eventuale richiesta di installare o aggiornare WSL 2, poi riavvia Docker Desktop.
4. **Git**, facoltativo ma consigliato per salvare le modifiche e ripristinare versioni precedenti.
5. **Stripe CLI**, soltanto più avanti, quando vorrai provare i webhook e i pagamenti di test.

Estensioni VS Code consigliate, non obbligatorie:

- ESLint;
- Prettier - Code formatter;
- Docker;
- Tailwind CSS IntelliSense.

Dopo l'installazione apri un nuovo terminale e controlla:

```bash
node --version
npm --version
docker --version
```

Se uno di questi comandi non viene riconosciuto, chiudi e riapri VS Code o il terminale dopo aver completato l'installazione del programma corrispondente.

## 2. Aprire correttamente il progetto

Estrai lo ZIP in una cartella semplice, per esempio `Documenti/casa-la-gorga`.

In VS Code scegli **File → Apri cartella** e seleziona la cartella che contiene direttamente `package.json`, `src`, `api`, `db` e `public`. Non aprire soltanto la cartella superiore.

Apri poi il terminale integrato con **Terminale → Nuovo terminale**. Su Windows va bene PowerShell.

Verifica di trovarti nella cartella giusta:

```bash
npm ci
```

`npm ci` installa le versioni bloccate in `package-lock.json`. Non modificare `package-lock.json` a mano.

## 3. Avviare il database MySQL locale

Avvia Docker Desktop e attendi che risulti in esecuzione. Poi, nel terminale del progetto:

```bash
docker run --name casa-gorga-mysql -e MYSQL_ROOT_PASSWORD=root -e MYSQL_DATABASE=casa_gorga -p 3306:3306 -d mysql:8.4
```

Questi dati sono soltanto per il database locale:

- utente: `root`;
- password: `root`;
- database: `casa_gorga`;
- porta: `3306`.

Se il contenitore esiste già, non ricrearlo: usa:

```bash
docker start casa-gorga-mysql
```

Per vedere se è attivo:

```bash
docker ps
```

## 4. Creare il file `.env`

Su Windows PowerShell:

```powershell
Copy-Item .env.example .env
```

Su macOS o Linux:

```bash
cp .env.example .env
```

Il `.env.example` fornito contiene già questa configurazione locale:

```dotenv
APP_ID=casa-gorga-local
APP_SECRET=cambia-questa-stringa-lunga-solo-in-locale
DATABASE_URL=mysql://root:root@localhost:3306/casa_gorga
APP_URL=http://localhost:3000
NIGHTLY_RATE_CENTS=15000
STRIPE_SECRET_KEY=
STRIPE_WEBHOOK_SECRET=
BANK_IBAN=
BANK_ACCOUNT_HOLDER=
BOOKING_ICAL_URL=
AIRBNB_ICAL_URL=
```

Punti importanti:

- `NIGHTLY_RATE_CENTS=15000` significa **150 € a notte**, perché il prezzo è espresso in centesimi.
- Con Stripe e banca vuoti, l'invio salva una richiesta senza avviare pagamenti e senza bloccare le date.
- Non inserire IBAN, chiavi Stripe o altri segreti in `src/content.ts` o in altri file del frontend.
- Non caricare mai `.env` su Git, Netlify o altri servizi come file pubblico.
- Dopo ogni modifica a `.env`, riavvia il server.

## 5. Creare le tabelle del database

Con MySQL attivo e `.env` creato:

```bash
npm run db:push
```

Il comando crea o aggiorna le tabelle definite in `db/schema.ts`, comprese quelle per prenotazioni e notti occupate.

Se ricevi un errore di connessione:

1. controlla che Docker Desktop sia aperto;
2. esegui `docker ps` e verifica che `casa-gorga-mysql` sia presente;
3. controlla che `DATABASE_URL` corrisponda esattamente al valore indicato sopra;
4. se MySQL è stato appena avviato, attendi alcuni secondi e riprova.

## 6. Avviare il sito in sviluppo

```bash
npm run dev
```

Apri:

```text
http://localhost:3000
```

Il server di sviluppo ricarica normalmente il sito quando modifichi i file. Per fermarlo usa `Ctrl+C` nel terminale.

Per provare le lingue apri anche:

```text
http://localhost:3000/it
http://localhost:3000/en
http://localhost:3000/de
http://localhost:3000/nl
http://localhost:3000/fr
```

## 7. Controllare le modifiche

Prima di considerare terminata una modifica esegui:

```bash
npm run check
npm run build
```

- `npm run check` controlla i tipi TypeScript.
- `npm run build` compila frontend e server nella cartella `dist`.

Per provare la versione compilata, ferma prima il server di sviluppo e poi esegui:

```bash
npm start
```

Apri di nuovo `http://localhost:3000`. Gli script sono compatibili con Windows, macOS e Linux tramite `cross-env`.

Non modificare direttamente `dist`: viene ricreata a ogni build. Non modificare nemmeno `node_modules`.

## 8. Tariffa attuale e futuro listino ospiti

In questa fase il calcolo è volutamente semplice:

```text
totale = 150 € × numero di notti
acconto = 30% del totale, arrotondato per eccesso al centesimo
```

Esempio: 3 notti costano 450 € e l'acconto è 135 €.

Il numero di ospiti, da 1 a 6, viene registrato ma **non cambia ancora il prezzo**. Non esiste ancora una distinzione tra adulti, bambini o fasce d'età.

Quando il proprietario comunicherà le regole definitive, serviranno normalmente modifiche coordinate in:

- `src/components/BookingDialog.tsx`, per raccogliere adulti, bambini ed età se necessario;
- `api/bookingRouter.ts`, per validare gli ospiti e calcolare il prezzo;
- `db/schema.ts`, se bisogna salvare nuovi campi;
- `src/content.ts`, per spiegare il listino nelle cinque lingue.

Per cambiare soltanto la tariffa unica, invece, basta modificare `NIGHTLY_RATE_CENTS` in `.env` e riavviare il server.

## 9. Mappa dei file da modificare

| Cosa vuoi cambiare | File o cartella |
|---|---|
| Prezzo di prova, Stripe, IBAN, URL pubblico, feed iCal | `.env` |
| Testi nelle cinque lingue, servizi, condizioni, privacy, recensioni e messaggi del modulo | `src/content.ts` |
| Colori, spazi, tipografia, layout e visualizzazione mobile | `src/App.css` |
| Ordine e struttura delle sezioni della pagina | `src/pages/Home.tsx` |
| Menu, navigazione e selettore lingua | `src/components/Header.tsx` |
| Campi del modulo, scelta ospiti e presentazione dei pagamenti | `src/components/BookingDialog.tsx` |
| Elenco e ordine delle foto della galleria | `src/components/Gallery.tsx` |
| File delle fotografie | `public/images/` |
| Dimensioni responsive e caricamento delle immagini | `src/components/SmartImage.tsx` |
| Metadati SEO di base, Open Graph e dati strutturati `VacationRental` | `index.html` |
| Calcolo di totale e acconto, regole di prenotazione e avvio dei pagamenti | `api/bookingRouter.ts` |
| Struttura dei dati salvati nel database | `db/schema.ts` |
| Controllo disponibilità, blocco delle notti, scadenze e conferme | `api/queries/bookings.ts` |
| Lettura dei calendari esterni Booking e Airbnb | `api/services/calendar.ts` |
| Webhook Stripe | `api/routes/stripe.ts` |
| Feed iCal esportato dal sito | `api/routes/calendar.ts` |
| Variabili obbligatorie del backend | `api/lib/env.ts` |

Per le modifiche più comuni parti da `.env`, `src/content.ts`, `src/App.css` e `public/images/`. Gli altri file servono per cambiamenti strutturali.

## 10. Sostituire le fotografie

Ogni soggetto ha tre versioni:

```text
nome.webp
nome-640.webp
nome-tiny.webp
```

Per sostituire una foto mantenendo lo stesso nome, sostituisci tutte e tre le varianti. Per aggiungere o rimuovere un soggetto aggiorna anche l'elenco in `src/components/Gallery.tsx`.

Usa soltanto fotografie di tua proprietà o per le quali hai il permesso d'uso. Dopo la sostituzione controlla la pagina sia sul computer sia su uno schermo mobile.

## 11. Pagamenti e calendari: attivazione successiva

### Stripe

Quando sarai pronto, usa inizialmente soltanto chiavi **di test**:

```dotenv
STRIPE_SECRET_KEY=sk_test_...
STRIPE_WEBHOOK_SECRET=whsec_...
```

Per inoltrare i webhook al server locale tramite Stripe CLI:

```bash
stripe listen --forward-to http://localhost:3000/api/stripe/webhook
```

Il comando mostra il segreto `whsec_...` da copiare in `STRIPE_WEBHOOK_SECRET`. Riavvia il server dopo averlo inserito. Non usare chiavi live durante le prove.

### Bonifico

Compila entrambi i valori con dati reali soltanto quando vuoi attivare questa modalità:

```dotenv
BANK_IBAN=...
BANK_ACCOUNT_HOLDER=...
```

Con bonifico attivo, la prenotazione resta in attesa del trasferimento per 48 ore.

### Booking e Airbnb

Inserisci gli URL esportati dai rispettivi portali:

```dotenv
BOOKING_ICAL_URL=...
AIRBNB_ICAL_URL=...
```

Se lasci vuoti questi valori, la disponibilità considera soltanto le prenotazioni registrate nel database del sito.

## 12. Ordine consigliato di lavoro

1. Installa i programmi e verifica che il sito si avvii senza modifiche.
2. Prova una richiesta locale con la tariffa di 150 € e pagamenti non configurati.
3. Modifica i testi in `src/content.ts`.
4. Sostituisci o riordina le foto, se necessario.
5. Sistema lo stile in `src/App.css`.
6. Esegui `npm run check` e `npm run build`.
7. Attiva e prova separatamente bonifico, Stripe e iCal.
8. Implementa il listino adulti/bambini solo dopo aver ricevuto le regole del proprietario.

## 13. Prima della pubblicazione reale

La pubblicazione non fa parte di questa configurazione locale. Prima di renderla operativa servono ancora:

- dominio o URL pubblico definitivo in `APP_URL`;
- database remoto persistente e credenziali di produzione;
- nuovi valori sicuri per `APP_ID` e `APP_SECRET`;
- chiavi Stripe e webhook configurati sull'ambiente pubblico;
- IBAN reale, se attivi il bonifico;
- feed iCal reali;
- controllo finale di testi, privacy, condizioni, CIN e dati della struttura;
- un sistema di notifica al proprietario: al momento non sono presenti né email automatiche né un pannello amministrativo.

Netlify da solo non basta per la versione completa, perché il progetto include server, database e webhook: non è un sito statico.
