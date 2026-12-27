// @vitest-environment jsdom
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import {
  SAVED_STORAGE_KEY,
  readSavedArticles,
  writeSavedArticles,
} from './savedStorage.js';

const ARTICLE = {
  id: 'https://www.nytimes.com/prova.html',
  url: 'https://www.nytimes.com/prova.html',
  title: 'Prova',
  summary: 'Riassunto',
  author: 'Anna Rossi',
  publishedAt: '2026-12-27T10:00:59.000Z',
  image: { url: 'https://static01.nyt.com/prova.jpg', alt: '', credit: '' },
};

describe('savedStorage', () => {
  beforeEach(() => localStorage.clear());
  afterEach(() => vi.restoreAllMocks());

  it('rilegge gli articoli che ha scritto', () => {
    writeSavedArticles([ARTICLE]);
    expect(readSavedArticles()).toEqual([ARTICLE]);
  });

  it.each(['non è JSON', 'null', '42', '{"id":1}', '[null, 1, "a", {}]'])(
    'ignora il contenuto rovinato: %s',
    (value) => {
      localStorage.setItem(SAVED_STORAGE_KEY, value);
      expect(readSavedArticles()).toEqual([]);
    },
  );

  it('scarta un link pericoloso', () => {
    writeSavedArticles([{ ...ARTICLE, url: 'javascript:alert(1)' }]);
    expect(readSavedArticles()).toEqual([]);
  });

  it('non si blocca se il browser impedisce il salvataggio', () => {
    const blockStorage = () => {
      throw new Error('Accesso negato');
    };
    vi.spyOn(Storage.prototype, 'getItem').mockImplementation(blockStorage);
    vi.spyOn(Storage.prototype, 'setItem').mockImplementation(blockStorage);

    expect(readSavedArticles()).toEqual([]);
    expect(() => writeSavedArticles([ARTICLE])).not.toThrow();
  });
});
