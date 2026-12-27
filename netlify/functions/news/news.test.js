import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import handleNews from './news.js';

const EMPTY_FEED = '<rss><channel><title>Prova</title></channel></rss>';

function requestSection(section) {
  return handleNews(
    new Request(`https://esempio.it/api/news?section=${section}`),
  );
}

describe('handleNews', () => {
  beforeEach(() => {
    // Sostituisco fetch, così i test non dipendono da Internet.
    vi.stubGlobal('fetch', vi.fn());
    vi.spyOn(console, 'error').mockImplementation(() => {});
  });

  afterEach(() => {
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
  });

  it('scarica il feed giusto e conserva la risposta', async () => {
    fetch.mockResolvedValue(new Response(EMPTY_FEED));

    const response = await requestSection('mondo');

    expect(fetch.mock.calls[0][0]).toBe(
      'https://rss.nytimes.com/services/xml/rss/nyt/World.xml',
    );
    expect(response.status).toBe(200);
    expect(await response.json()).toEqual({ articles: [] });
    expect(response.headers.get('Netlify-CDN-Cache-Control')).toContain(
      'max-age=900',
    );
  });

  it('rifiuta una sezione sconosciuta senza scaricare nulla', async () => {
    const response = await requestSection('../segreto');

    expect(response.status).toBe(400);
    expect(fetch).not.toHaveBeenCalled();
  });

  it.each([
    ['il feed risponde con un errore', () => new Response('', { status: 500 })],
    ['il contenuto non è un feed', () => new Response('<html></html>')],
  ])('non conserva la risposta se %s', async (_, createResponse) => {
    fetch.mockResolvedValue(createResponse());

    const response = await requestSection('home');

    expect(response.status).toBe(502);
    expect(response.headers.get('Cache-Control')).toBe('no-store');
  });

  it('risponde con un errore se la connessione non riesce', async () => {
    fetch.mockRejectedValue(new Error('Connessione assente'));
    expect((await requestSection('home')).status).toBe(502);
  });
});
