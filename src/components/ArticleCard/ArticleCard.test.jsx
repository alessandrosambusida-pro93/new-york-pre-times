// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Provider } from 'react-redux';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { createStore } from '../../app/store.js';
import ArticleCard from './ArticleCard.jsx';

const ARTICLE = {
  id: 'https://www.nytimes.com/prova.html',
  url: 'https://www.nytimes.com/prova.html',
  title: 'Titolo di prova',
  summary: 'Riassunto',
  author: 'Anna Rossi',
  publishedAt: null,
  image: { url: 'https://static01.nyt.com/prova.jpg', alt: '', credit: '' },
};

function renderCard(article) {
  render(
    <Provider store={createStore()}>
      <ArticleCard article={article} />
    </Provider>,
  );
}

describe('ArticleCard', () => {
  beforeEach(() => localStorage.clear());
  afterEach(cleanup);

  it('apre l’articolo originale in una nuova scheda sicura', () => {
    renderCard(ARTICLE);
    const link = screen.getByRole('link', { name: /Titolo di prova/ });

    expect(link.getAttribute('href')).toBe(ARTICLE.url);
    expect(link.getAttribute('rel')).toContain('noopener');
  });

  it('salva e rimuove l’articolo', async () => {
    const user = userEvent.setup();
    renderCard(ARTICLE);

    await user.click(screen.getByRole('button', { name: /^Salva/ }));
    expect(localStorage.length).toBe(1);

    await user.click(screen.getByRole('button', { name: /^Rimuovi/ }));
    expect(screen.getByRole('button', { name: /^Salva/ })).toBeTruthy();
  });

  it('mostra un riquadro se la foto manca', () => {
    renderCard({ ...ARTICLE, image: null });
    expect(screen.getByText('Immagine non disponibile')).toBeTruthy();
  });

  it('prova la foto originale e poi il riquadro se non si caricano', () => {
    renderCard(ARTICLE);

    fireEvent.error(screen.getByRole('img'));
    expect(screen.getByRole('img').getAttribute('src')).toBe(ARTICLE.image.url);

    fireEvent.error(screen.getByRole('img'));
    expect(screen.getByText('Immagine non disponibile')).toBeTruthy();
  });
});
