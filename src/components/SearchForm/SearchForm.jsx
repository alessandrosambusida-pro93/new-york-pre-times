import { useNavigate, useSearchParams } from 'react-router';
import styles from './SearchForm.module.css';

const MAX_QUERY_LENGTH = 100;

// Leggo il testo cercato e apro la pagina dei risultati.
function SearchForm({ onSearch }) {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const currentQuery = searchParams.get('q') ?? '';

  function handleSubmit(event) {
    // Evito che il browser ricarichi tutta la pagina.
    event.preventDefault();

    const formData = new FormData(event.currentTarget);
    const query = formData.get('q').trim();

    // Ignoro le ricerche vuote o fatte solo di spazi.
    if (!query) {
      return;
    }

    // Uso URLSearchParams per gestire in sicurezza i caratteri speciali.
    navigate(`/ricerca?${new URLSearchParams({ q: query })}`);
    onSearch();
  }

  return (
    <form className={styles.form} role="search" onSubmit={handleSubmit}>
      <label className={styles.label} htmlFor="search-query">
        Cerca
      </label>
      {/* Uso key per allineare il campo quando cambia la ricerca nell'URL. */}
      <input
        key={currentQuery}
        className={styles.input}
        id="search-query"
        name="q"
        type="search"
        defaultValue={currentQuery}
        maxLength={MAX_QUERY_LENGTH}
        placeholder="Titolo o riassunto"
        autoComplete="off"
      />
      <button className={styles.button} type="submit">
        Vai
      </button>
    </form>
  );
}

export default SearchForm;
