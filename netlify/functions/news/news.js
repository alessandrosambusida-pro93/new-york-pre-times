import { HOME_SECTION, findSection } from '../../../src/config/sections.js';
import { parseFeed } from './parseFeed.js';

const FEED_BASE_URL = 'https://rss.nytimes.com/services/xml/rss/nyt';
const FEED_TIMEOUT_MS = 8000;

// Conservo le notizie sui server di Netlify per 15 minuti. Nell'ora successiva
// mostro la copia salvata mentre Netlify ne scarica una nuova.
const SUCCESS_HEADERS = {
  'Cache-Control': 'public, max-age=60',
  'Netlify-CDN-Cache-Control':
    'public, durable, max-age=900, stale-while-revalidate=3600',
  // Considero solo "section": altri parametri non creano copie inutili.
  'Netlify-Vary': 'query=section',
};

// Non conservo gli errori, così il tentativo successivo può riuscire.
const ERROR_HEADERS = { 'Cache-Control': 'no-store' };

function createErrorResponse(message, status) {
  return Response.json({ message }, { status, headers: ERROR_HEADERS });
}

// Accetto solo le sezioni previste: nessuno può farmi aprire altri indirizzi.
function getFeedName(sectionId) {
  const section =
    sectionId === HOME_SECTION.id ? HOME_SECTION : findSection(sectionId);

  return section?.feed;
}

async function downloadFeed(feedName) {
  const response = await fetch(`${FEED_BASE_URL}/${feedName}.xml`, {
    // Interrompo l'attesa se il New York Times non risponde in tempo.
    signal: AbortSignal.timeout(FEED_TIMEOUT_MS),
  });

  if (!response.ok) {
    throw new Error(`Il feed ha risposto con lo stato ${response.status}.`);
  }

  return response.text();
}

// Rispondo a /api/news?section=mondo con gli articoli in formato JSON.
export default async function handleNews(request) {
  const sectionId = new URL(request.url).searchParams.get('section');
  const feedName = getFeedName(sectionId);

  if (!feedName) {
    return createErrorResponse('La sezione richiesta non esiste.', 400);
  }

  try {
    const articles = parseFeed(await downloadFeed(feedName));
    return Response.json({ articles }, { headers: SUCCESS_HEADERS });
  } catch (error) {
    // Tengo i dettagli nei log e mostro all'utente un messaggio semplice.
    console.error(`Errore nel feed ${feedName}:`, error);
    return createErrorResponse('Le notizie non sono disponibili ora.', 502);
  }
}

export const config = {
  path: '/api/news',
  method: 'GET',
  // Blocco chi supera 60 richieste al minuto, per evitare sovraccarichi.
  rateLimit: {
    windowLimit: 60,
    windowSize: 60,
    aggregateBy: ['ip', 'domain'],
  },
};
