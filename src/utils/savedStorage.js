import { readSafeUrl } from './readSafeUrl.js';

// Uso il nome del progetto nella chiave per non mescolare i dati di altri siti.
export const SAVED_STORAGE_KEY = 'new-york-pre-times:saved-articles';

function readText(value) {
  return typeof value === 'string' ? value : '';
}

function readImage(image) {
  const url = readSafeUrl(image?.url, 'nyt.com');

  return url
    ? { url, alt: readText(image.alt), credit: readText(image.credit) }
    : null;
}

// Ricostruisco l'articolo campo per campo, perché chiunque può modificare
// il localStorage. Restituisco null se mancano link o titolo.
function readArticle(value) {
  const url = readSafeUrl(value?.url, 'nytimes.com');
  const title = readText(value?.title);

  if (!url || !title) {
    return null;
  }

  const hasValidDate = !Number.isNaN(Date.parse(value.publishedAt));

  return {
    id: url,
    url,
    title,
    summary: readText(value.summary),
    author: readText(value.author),
    publishedAt: hasValidDate ? value.publishedAt : null,
    image: readImage(value.image),
  };
}

// Leggo gli articoli salvati. Se il browser blocca il localStorage o i dati
// sono rovinati parto da un elenco vuoto, e il sito funziona lo stesso.
export function readSavedArticles() {
  try {
    const value = JSON.parse(localStorage.getItem(SAVED_STORAGE_KEY));
    const articles = Array.isArray(value) ? value : [];

    return articles.map(readArticle).filter(Boolean);
  } catch {
    return [];
  }
}

// Scrivo gli articoli salvati e ignoro l'errore se il browser lo impedisce.
export function writeSavedArticles(articles) {
  try {
    localStorage.setItem(SAVED_STORAGE_KEY, JSON.stringify(articles));
  } catch {
    // Gli articoli restano disponibili finché la pagina è aperta.
  }
}
