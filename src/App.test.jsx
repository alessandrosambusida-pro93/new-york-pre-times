// @vitest-environment jsdom
import { cleanup, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Provider } from 'react-redux';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import App from './App.jsx';
import { createStore } from './app/store.js';
import { fetchArticles } from './services/newsService.js';

vi.mock('./services/newsService.js', async (importOriginal) => ({
  ...(await importOriginal()),
  fetchArticles: vi.fn(),
}));

describe('App', () => {
  beforeEach(() => {
    // La simulazione del browser non sa scorrere la pagina, quindi lo evito.
    vi.stubGlobal('scrollTo', vi.fn());
    fetchArticles.mockReset().mockResolvedValue([]);
  });

  afterEach(() => {
    cleanup();
    vi.unstubAllGlobals();
  });

  it('passa dalla home a una sezione e sposta il focus', async () => {
    render(
      <Provider store={createStore()}>
        <App />
      </Provider>,
    );

    await userEvent.click(screen.getByRole('link', { name: 'Scienza' }));

    expect(
      await screen.findByRole('heading', { level: 1, name: 'Scienza' }),
    ).toBeTruthy();
    expect(document.activeElement).toBe(screen.getByRole('main'));
    expect(document.title).toContain('Scienza');
  });
});
