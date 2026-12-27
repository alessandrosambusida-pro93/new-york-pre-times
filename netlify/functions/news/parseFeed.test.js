import { describe, expect, it } from 'vitest';
import { parseFeed } from './parseFeed.js';

// Creo un piccolo feed con la stessa struttura di quello reale.
function createFeed(items) {
  return `<?xml version="1.0" encoding="UTF-8"?>
    <rss xmlns:dc="dc" xmlns:media="media" version="2.0">
      <channel><title>Feed di prova</title>${items}</channel>
    </rss>`;
}

const COMPLETE_ITEM = `
  <item>
    <title>Arte &amp; musica: l&#8217;anno in breve</title>
    <link>https://www.nytimes.com/2026/12/27/arts/prova.html</link>
    <description>Riassunto di prova.</description>
    <dc:creator>Anna Rossi</dc:creator>
    <pubDate>Sun, 27 Dec 2026 10:00:59 +0000</pubDate>
    <media:content url="https://static01.nyt.com/images/prova.jpg" />
    <media:credit>Foto di prova</media:credit>
    <media:description>Una sala da concerto.</media:description>
  </item>`;

describe('parseFeed', () => {
  it('trasforma un elemento completo in un articolo', () => {
    expect(parseFeed(createFeed(COMPLETE_ITEM))).toEqual([
      {
        id: 'https://www.nytimes.com/2026/12/27/arts/prova.html',
        url: 'https://www.nytimes.com/2026/12/27/arts/prova.html',
        title: 'Arte & musica: l’anno in breve',
        summary: 'Riassunto di prova.',
        author: 'Anna Rossi',
        publishedAt: '2026-12-27T10:00:59.000Z',
        image: {
          url: 'https://static01.nyt.com/images/prova.jpg',
          alt: 'Una sala da concerto.',
          credit: 'Foto di prova',
        },
      },
    ]);
  });

  it('accetta un articolo senza foto, autore, riassunto e data', () => {
    const [article] = parseFeed(
      createFeed(`<item>
        <title>2026</title>
        <link>https://www.nytimes.com/minimo.html</link>
      </item>`),
    );

    expect(article).toMatchObject({
      title: '2026',
      summary: '',
      author: '',
      publishedAt: null,
      image: null,
    });
  });

  it('elimina i doppioni', () => {
    const articles = parseFeed(createFeed(COMPLETE_ITEM + COMPLETE_ITEM));
    expect(articles).toHaveLength(1);
  });

  it('scarta gli articoli con un link non sicuro', () => {
    const unsafeLinks = [
      'javascript:alert(1)',
      'http://www.nytimes.com/non-sicuro.html',
      'https://nytimes.com.sito-falso.com/articolo.html',
    ];
    const items = unsafeLinks
      .map((link) => `<item><title>Prova</title><link>${link}</link></item>`)
      .join('');

    expect(parseFeed(createFeed(items))).toEqual([]);
  });

  it('restituisce un elenco vuoto se il feed non ha articoli', () => {
    expect(parseFeed(createFeed(''))).toEqual([]);
  });

  it('segnala un errore se non riceve un feed RSS', () => {
    expect(() => parseFeed('<html><body>Errore</body></html>')).toThrow();
  });
});
