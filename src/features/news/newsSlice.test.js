// @vitest-environment jsdom
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { createStore } from '../../app/store.js';
import { fetchArticles } from '../../services/newsService.js';
import { loadSection, selectSection } from './newsSlice.js';

// Sostituisco solo la richiesta e tengo i veri messaggi di errore.
vi.mock('../../services/newsService.js', async (importOriginal) => ({
  ...(await importOriginal()),
  fetchArticles: vi.fn(),
}));

const ARTICLES = [{ id: 'a', title: 'Prova' }];

describe('loadSection', () => {
  let store;

  beforeEach(() => {
    fetchArticles.mockReset();
    store = createStore();
  });

  it('salva gli articoli scaricati', async () => {
    fetchArticles.mockResolvedValue(ARTICLES);
    await store.dispatch(loadSection('mondo'));

    expect(selectSection(store.getState(), 'mondo')).toMatchObject({
      status: 'succeeded',
      articles: ARTICLES,
      error: null,
    });
  });

  it('non ripete una richiesta in corso o appena fatta', async () => {
    fetchArticles.mockResolvedValue(ARTICLES);

    await Promise.all([
      store.dispatch(loadSection('mondo')),
      store.dispatch(loadSection('mondo')),
    ]);
    await store.dispatch(loadSection('mondo'));

    expect(fetchArticles).toHaveBeenCalledTimes(1);
  });

  it('dopo un errore mostra un messaggio e permette di riprovare', async () => {
    fetchArticles.mockRejectedValueOnce({ code: 'ERR_NETWORK' });
    await store.dispatch(loadSection('mondo'));

    const failedSection = selectSection(store.getState(), 'mondo');
    expect(failedSection.status).toBe('failed');
    expect(failedSection.error).toContain('connessione');

    fetchArticles.mockResolvedValue(ARTICLES);
    await store.dispatch(loadSection('mondo'));
    expect(selectSection(store.getState(), 'mondo').status).toBe('succeeded');
  });
});
