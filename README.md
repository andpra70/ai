# ChatGPT App

Semplice applicazione Vite + Node che parla con ChatGPT senza esporre la chiave OpenAI nel client.

## Struttura

- `index.html` - pagina front-end
- `src/main.js` - logica UI e chiamata API
- `server.js` - server Node/Express che fa da proxy a OpenAI
- `package.json` - script e dipendenze

## Requisiti

- Node.js 18+
- Una chiave OpenAI valida
- Un token segreto per proteggere l'API del server

## Installazione

1. Copia il file `.env.example` in `.env`.
2. Imposta le tue chiavi:

```env
OPENAI_API_KEY=la_tua_chiave_openai
SERVER_API_TOKEN=un_token_segretissimo
```

3. Installa le dipendenze:

```bash
npm install
```

## Avvio locale

```bash
npm run dev:full
```

Lo script avvia insieme:

- API Express su `http://localhost:3000`
- front-end Vite su `http://localhost:5173`

In alternativa puoi ancora lanciare i due processi separatamente con `npm run server` e `npm run dev`.

## Uso

1. Digita il messaggio nel campo di testo.
2. Inserisci il token del server quando richiesto.
3. Il server inoltra la richiesta a OpenAI e restituisce la risposta.

### Esempio di conversazione

- Utente: `Ciao, come stai?`
- ChatGPT: `Ciao! Sto bene, grazie. Come posso aiutarti oggi?`

## Protezione API

Il front-end chiama `/api/chat` con un header `Authorization: Bearer <SERVER_API_TOKEN>`.

La chiave OpenAI è caricata solo nel server Node e non viene esposta al browser.

## Produzione

Il server Node serve automaticamente la build Vite contenuta in `dist/`.

### Build immagine Docker

```bash
docker build -t chatgpt-app:latest .
```

### Publish immagine

```bash
./publish.sh
```

Default usati dagli script:

- registry: `docker.io`
- utente: `andpra70`
- immagine: `chatgpt-app`
- tag: `latest`

Quindi il publish va su `docker.io/andpra70/chatgpt-app:latest`.

### Deploy container

```bash
./deploy.sh
```

Variabili supportate:

- `IMAGE_NAME`
- `IMAGE_TAG`
- `REGISTRY`
- `REGISTRY_USER`
- `CONTAINER_NAME`
- `HOST_PORT`
- `CONTAINER_PORT`
- `ENV_FILE`
