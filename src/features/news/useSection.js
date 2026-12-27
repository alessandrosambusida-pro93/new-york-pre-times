import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { loadSection, selectSection } from './newsSlice.js';

// Creo un hook mio: ogni pagina chiede una sezione e riceve dati e stato.
export function useSection(sectionId) {
  const dispatch = useDispatch();
  const section = useSelector((state) => selectSection(state, sectionId));

  // Scarico le notizie quando apro la pagina o cambio sezione.
  useEffect(() => {
    dispatch(loadSection(sectionId));
  }, [dispatch, sectionId]);

  function reload() {
    dispatch(loadSection(sectionId));
  }

  return { ...section, reload };
}
