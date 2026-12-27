import { useEffect, useMemo } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { HOME_SECTION, SECTIONS } from '../../config/sections.js';
import { loadSection, selectSection } from './newsSlice.js';

const ALL_SECTION_IDS = [HOME_SECTION, ...SECTIONS].map(({ id }) => id);

// Unisco gli articoli di tutte le sezioni, per esempio per la ricerca.
export function useAllArticles() {
  const dispatch = useDispatch();
  const newsState = useSelector((state) => state.news);

  // Scarico solo le sezioni mancanti: quelle recenti sono già in Redux.
  useEffect(() => {
    ALL_SECTION_IDS.forEach((id) => dispatch(loadSection(id)));
  }, [dispatch]);

  const sections = ALL_SECTION_IDS.map((id) =>
    selectSection({ news: newsState }, id),
  );

  // Ricalcolo l'elenco solo quando cambiano le notizie.
  const articles = useMemo(() => {
    const allArticles = ALL_SECTION_IDS.flatMap(
      (id) => selectSection({ news: newsState }, id).articles,
    );

    // Tengo una sola copia degli articoli presenti in più sezioni.
    return [
      ...new Map(allArticles.map((article) => [article.id, article])).values(),
    ];
  }, [newsState]);

  // Riprovo solo le sezioni fallite, senza riscaricare le altre.
  function reloadFailed() {
    ALL_SECTION_IDS.forEach((id) => {
      if (selectSection({ news: newsState }, id).status === 'failed') {
        dispatch(loadSection(id));
      }
    });
  }

  return {
    articles,
    isLoading: sections.some(
      ({ status }) => status === 'idle' || status === 'loading',
    ),
    hasFailed: sections.some(({ status }) => status === 'failed'),
    reloadFailed,
  };
}
