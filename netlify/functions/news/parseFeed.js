import { XMLParser } from 'fast-xml-parser';

const LIST_TAGS = ['item', 'media:content'];

const parser = new XMLParser({
  ignoreAttributes: false,
  attributeNamePrefix: '@',
  // Lascio tutto come testo: un titolo come "2026" non deve diventare numero.
  parseTagValue: false,
  // Converto i simboli scritti in codice, per esempio &#8217; in ’.
  htmlEntities: true,
  // Ottengo sempre una lista, anche quando c'è un solo elemento.
  isArray: (tagName) => LIST_TAGS.includes(tagName),
});

// Leggo un testo anche quando il tag manca o contiene attributi.
function readText(value) {
  const text = typeof value === 'object' ? value?.['#text'] : value;
  return String(text ?? '').trim();
}

// Accetto solo indirizzi https del dominio previsto, per sicurezza.
function readSafeUrl(value, domain) {
  try {
    const url = new URL(readText(value));
    const isAllowed =
      url.hostname === domain || url.hostname.endsWith(`.${domain}`);

    return url.protocol === 'https:' && isAllowed ? url.href : null;
  } catch {
    return null;
  }
}

// Converto la data nel formato ISO e ignoro quelle non valide.
function readDate(value) {
  const date = new Date(readText(value));
  return Number.isNaN(date.getTime()) ? null : date.toISOString();
}

// Preparo la foto e restituisco null se l'articolo non ne ha una.
function readImage(item) {
  const media = item['media:content']?.[0];
  const url = readSafeUrl(media?.['@url'], 'nyt.com');

  if (!url) {
    return null;
  }

  return {
    url,
    alt: readText(item['media:description']),
    credit: readText(item['media:credit']),
  };
}

// Trasformo un elemento del feed in un articolo con campi sempre uguali.
function toArticle(item) {
  const url = readSafeUrl(item.link, 'nytimes.com');

  return {
    // Uso l'indirizzo come id, perché è diverso per ogni articolo.
    id: url,
    url,
    title: readText(item.title),
    summary: readText(item.description),
    author: readText(item['dc:creator']),
    publishedAt: readDate(item.pubDate),
    image: readImage(item),
  };
}

// Leggo il feed XML e restituisco solo gli articoli completi e senza doppioni.
export function parseFeed(xml) {
  const channel = parser.parse(xml)?.rss?.channel;

  // Segnalo l'errore se ricevo qualcosa che non è un feed RSS.
  if (!channel) {
    throw new Error('Il contenuto ricevuto non è un feed RSS valido.');
  }

  const articles = (channel.item ?? [])
    .map(toArticle)
    .filter((article) => article.url && article.title);

  // Uso una Map per tenere un solo articolo per ogni id.
  const articlesById = new Map(
    articles.map((article) => [article.id, article]),
  );

  return [...articlesById.values()];
}
