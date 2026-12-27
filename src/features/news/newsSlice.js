import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { fetchArticles, getErrorMessage } from '../../services/newsService.js';

// Considero aggiornate le notizie scaricate negli ultimi 10 minuti.
const FRESH_TIME_MS = 10 * 60 * 1000;

const EMPTY_SECTION = {
  status: 'idle',
  articles: [],
  error: null,
  loadedAt: null,
};

export const selectSection = (state, sectionId) =>
  state.news.sections[sectionId] ?? EMPTY_SECTION;

// Evito richieste inutili: salto quelle in corso e quelle appena fatte.
function shouldLoad(sectionId, { getState }) {
  const { status, loadedAt } = selectSection(getState(), sectionId);

  if (status === 'loading') {
    return false;
  }

  const isFresh = loadedAt !== null && Date.now() - loadedAt < FRESH_TIME_MS;
  return status !== 'succeeded' || !isFresh;
}

// Scarico una sezione e, se qualcosa va male, salvo un messaggio chiaro.
export const loadSection = createAsyncThunk(
  'news/loadSection',
  async (sectionId, { rejectWithValue }) => {
    try {
      const articles = await fetchArticles(sectionId);
      return { articles, loadedAt: Date.now() };
    } catch (error) {
      return rejectWithValue(getErrorMessage(error));
    }
  },
  { condition: shouldLoad },
);

const newsSlice = createSlice({
  name: 'news',
  // Uso l'id della sezione come chiave, così le trovo subito.
  initialState: { sections: {} },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(loadSection.pending, (state, action) => {
        const sectionId = action.meta.arg;
        const section = state.sections[sectionId] ?? EMPTY_SECTION;

        // Tengo gli articoli già presenti mentre scarico quelli nuovi.
        state.sections[sectionId] = {
          ...section,
          status: 'loading',
          error: null,
        };
      })
      .addCase(loadSection.fulfilled, (state, action) => {
        state.sections[action.meta.arg] = {
          status: 'succeeded',
          error: null,
          ...action.payload,
        };
      })
      .addCase(loadSection.rejected, (state, action) => {
        const section = state.sections[action.meta.arg];
        section.status = 'failed';
        section.error = action.payload;
      });
  },
});

export default newsSlice.reducer;
