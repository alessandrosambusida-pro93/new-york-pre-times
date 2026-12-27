// @vitest-environment jsdom
import { cleanup, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Provider } from 'react-redux';
import { MemoryRouter } from 'react-router';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { createStore } from '../app/store.js';
import { fetchArticles } from '../services/newsService.js';
import SearchPage from './SearchPage.jsx';

vi.mock('../services/newsService.js', async (importOriginal) => ({
  ...(await importOriginal()),
  fetchArticles: vi.fn(),
}));

// Uso lo stesso articolo in tutte le sezioni per controllare i doppioni.
const ARTICLE = {
  id: 'https://www.nytimes.com/music.html',
  url: 'https://www.nytimes.com/music.html',
  title: 'A Year in Music',
  summary: '',
  author: '',
  publishedAt: null,
  image: null,
};

function renderSearch(query) {
  render(
    <Provider store={createStore()}>
      <MemoryRouter initialEntries={[`/ricerca?q=${query}`]}>
        <SearchPage />
      </MemoryRouter>
    </Provider>,
  );
}

describe('SearchPage', () => {
  beforeEach(() => fetchArticles.mockReset().mockResolvedValue([ARTICLE]));
  afterEach(cleanup);

  it('mostra una sola volta un articolo presente in più sezioni', async () => {
    renderSearch('music');

    expect(await screen.findByText('1 risultato per "music"')).toBeTruthy();
    expect(screen.getAllByRole('article')).toHaveLength(1);
  });

  it('spiega quando non ci sono risultati', async () => {
    renderSearch('sport');
    expect(await screen.findByText(/Nessun risultato/)).toBeTruthy();
  });

  it('non scarica nulla se la ricerca è vuota', () => {
    renderSearch('');
    expect(fetchArticles).not.toHaveBeenCalled();
  });

  it('avvisa se una sezione fallisce e riprova solo quella', async () => {
    fetchArticles.mockRejectedValueOnce(new Error('imprevisto'));
    renderSearch('music');

    await screen.findByRole('alert');
    const callsBeforeRetry = fetchArticles.mock.calls.length;
    await userEvent.click(screen.getByRole('button', { name: 'Riprova' }));

    expect(fetchArticles).toHaveBeenCalledTimes(callsBeforeRetry + 1);
    expect(screen.queryByRole('alert')).toBeNull();
  });
});
