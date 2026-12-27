import { configureStore } from '@reduxjs/toolkit';
import newsReducer from '../features/news/newsSlice.js';
import savedReducer, {
  savedReplaced,
  selectSavedArticles,
} from '../features/saved/savedSlice.js';
import {
  SAVED_STORAGE_KEY,
  readSavedArticles,
  writeSavedArticles,
} from '../utils/savedStorage.js';

// Creo lo store con una funzione, così ogni test può averne uno pulito.
export function createStore() {
  const store = configureStore({
    reducer: { news: newsReducer, saved: savedReducer },
    preloadedState: { saved: { articles: readSavedArticles() } },
  });

  let lastArticles = selectSavedArticles(store.getState());

  // Scrivo nel browser solo quando cambia l'elenco degli articoli salvati.
  store.subscribe(() => {
    const articles = selectSavedArticles(store.getState());

    if (articles !== lastArticles) {
      lastArticles = articles;
      writeSavedArticles(articles);
    }
  });

  // Aggiorno l'elenco se lo modifico da un'altra scheda del browser.
  window.addEventListener('storage', ({ key }) => {
    if (key === SAVED_STORAGE_KEY || key === null) {
      store.dispatch(savedReplaced(readSavedArticles()));
    }
  });

  return store;
}
