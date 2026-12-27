import { createSlice } from '@reduxjs/toolkit';

const savedSlice = createSlice({
  name: 'saved',
  initialState: { articles: [] },
  reducers: {
    // Sostituisco tutto l'elenco, per esempio quando lo leggo dal browser.
    savedReplaced(state, action) {
      state.articles = action.payload;
    },
    // Tolgo l'articolo se è già salvato, altrimenti lo metto in cima.
    savedToggled(state, action) {
      const article = action.payload;
      const index = state.articles.findIndex(({ id }) => id === article.id);

      if (index >= 0) {
        state.articles.splice(index, 1);
      } else {
        state.articles.unshift(article);
      }
    },
  },
});

export const { savedReplaced, savedToggled } = savedSlice.actions;

export const selectSavedArticles = (state) => state.saved.articles;
export const selectSavedCount = (state) => state.saved.articles.length;
export const selectIsSaved = (state, articleId) =>
  state.saved.articles.some(({ id }) => id === articleId);

export default savedSlice.reducer;
