import { useDispatch, useSelector } from 'react-redux';
import {
  savedToggled,
  selectIsSaved,
} from '../../features/saved/savedSlice.js';
import styles from './SaveButton.module.css';

// Uso lo stesso pulsante per salvare un articolo e per toglierlo.
function SaveButton({ article }) {
  const dispatch = useDispatch();
  const isSaved = useSelector((state) => selectIsSaved(state, article.id));
  const label = isSaved ? 'Rimuovi' : 'Salva';
  const description = isSaved ? 'Rimuovi dai salvati' : 'Salva';

  return (
    <button
      className={styles.button}
      type="button"
      // Inizio dal testo visibile, così funzionano anche i comandi vocali.
      aria-label={`${description}: ${article.title}`}
      onClick={() => dispatch(savedToggled(article))}
    >
      {label}
    </button>
  );
}

export default SaveButton;
