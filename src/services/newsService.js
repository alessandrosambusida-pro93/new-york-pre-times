import axios from 'axios';

// Configuro Axios una volta sola per tutte le richieste.
const newsClient = axios.create({
  baseURL: '/api',
  timeout: 12000,
});

const DEFAULT_ERROR_MESSAGE =
  'Non riesco a caricare le notizie. Riprova tra poco.';

// Traduco l'errore tecnico in un messaggio utile per chi legge.
export function getErrorMessage(error) {
  if (error.response?.status === 429) {
    return 'Hai fatto troppe richieste. Aspetta un minuto e riprova.';
  }

  if (error.code === 'ECONNABORTED' || error.code === 'ETIMEDOUT') {
    return 'Il caricamento sta impiegando troppo tempo. Riprova.';
  }

  if (error.code === 'ERR_NETWORK') {
    return 'Controlla la connessione a Internet e riprova.';
  }

  return DEFAULT_ERROR_MESSAGE;
}

// Chiedo gli articoli di una sezione alla mia funzione Netlify.
export async function fetchArticles(sectionId, { signal } = {}) {
  const { data } = await newsClient.get('/news', {
    params: { section: sectionId },
    // Permetto di annullare la richiesta se l'utente cambia pagina.
    signal,
  });

  // Controllo la risposta prima di usarla, per non bloccare la pagina.
  if (!Array.isArray(data?.articles)) {
    throw new Error('La risposta non contiene un elenco di articoli.');
  }

  return data.articles;
}
