# New York Pre-times

Sito di notizie in React ispirato alla home del New York Times. Mostra notizie
reali, si adatta a ogni schermo e permette di cercare e salvare gli articoli.

**Sito online:** https://new-york-pre-times.netlify.app

> Progetto didattico per Start2Impact, non affiliato al New York Times.

| Prototipo desktop                                           | Prototipo telefono                                               |
| ----------------------------------------------------------- | ---------------------------------------------------------------- |
| ![Prototipo della home desktop](docs/prototipo-desktop.png) | ![Prototipo della home su telefono](docs/prototipo-telefono.png) |

## Funzionalità

- Home con notizia principale, tre in evidenza e un blocco per sezione
- Sei sezioni: Mondo, Stati Uniti, Economia, Tecnologia, Scienza e Cultura
- Ricerca nei titoli e nei riassunti di tutte le sezioni
- Articoli salvati nel browser
- Messaggi di caricamento, errore ed elenco vuoto, con il pulsante "Riprova"
- Pagina 404 per gli indirizzi che non esistono

## Perché uso i feed RSS

La traccia chiede l'API del New York Times, ma il portale per sviluppatori non
accetta più nuove registrazioni (ho verificato il 27 dicembre 2026) e senza
account non posso ottenere una chiave. Uso quindi i feed RSS ufficiali del
giornale, che offrono notizie reali senza registrazione.

Tutta la lettura dei dati sta in `netlify/functions/news`: se in futuro potessi
usare l'API, cambierei solo quella cartella.

## Tecnologie

| Tecnologia              | A cosa mi serve                              |
| ----------------------- | -------------------------------------------- |
| React e React Hooks     | Componenti riutilizzabili                    |
| React Router            | Pagine, sezioni e ricerca nell'indirizzo     |
| Redux Toolkit           | Notizie già scaricate e articoli salvati     |
| Axios                   | Richieste con tempo massimo ed errori chiari |
| CSS Modules             | Stili separati per componente                |
| Netlify Functions       | Conversione dei feed da XML a JSON e cache   |
| Vite                    | Avvio in locale e build                      |
| Vitest, Testing Library | Test automatici                              |
| ESLint, Prettier        | Controllo degli errori e stile uniforme      |

## Come funziona

```text
Feed RSS → Netlify Function → Axios → Redux → Pagine e componenti
```

- La funzione risponde a `/api/news?section=mondo` e accetta solo le sezioni
  previste.
- Netlify conserva ogni risposta per 15 minuti, Redux per 10. Così evito le
  richieste ripetute.
- Ogni visitatore può fare al massimo 60 richieste al minuto.

## Struttura

```text
docs/               Prototipo
netlify/functions/  Lettura dei feed
src/
  app/              Store Redux
  components/       Componenti riutilizzabili
  config/           Elenco delle sezioni
  features/         Stato di notizie e articoli salvati
  pages/            Una pagina per ogni indirizzo
  services/         Richieste con Axios
  styles/           Colori, caratteri e regole globali
  utils/            Date, ricerca, localStorage e controllo dei link
```

I test stanno accanto al file che controllano.

## Avvio in locale

Serve Node.js 22.22 o una versione più recente (linee 22, 24 o 26).

```bash
git clone https://github.com/alessandrosambusida-pro93/new-york-pre-times.git
cd new-york-pre-times
npm install
npm run dev
```

Il sito si apre su http://localhost:5173. Non servono chiavi o altre
configurazioni.

| Comando                | A cosa serve                   |
| ---------------------- | ------------------------------ |
| `npm run dev`          | Avvio il sito in locale        |
| `npm test`             | Eseguo i test                  |
| `npm run lint`         | Cerco errori nel codice        |
| `npm run format`       | Sistemo la formattazione       |
| `npm run format:check` | Controllo la formattazione     |
| `npm run build`        | Creo la versione da pubblicare |

## Sicurezza e accessibilità

- Accetto solo link `https` del New York Times, anche quando rileggo gli
  articoli salvati.
- Una Content-Security-Policy blocca il codice che non arriva dal mio sito.
- Se il browser impedisce l'uso del `localStorage`, il sito funziona lo stesso.
- Il sito si usa da tastiera e segnala agli screen reader i testi in inglese.

## Limiti

- La ricerca copre solo gli articoli presenti nei feed, non l'archivio.
- Il testo completo si legge sul sito del New York Times.
- Gli articoli salvati restano nel browser in cui li ho salvati.

## Autore

Alessandro Sambusida
