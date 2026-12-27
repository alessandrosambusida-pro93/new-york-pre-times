import { useAllArticles } from '../../features/news/useAllArticles.js';
import { searchArticles } from '../../utils/searchArticles.js';
import ArticleGrid from '../ArticleGrid/ArticleGrid.jsx';
import StatusMessage from '../StatusMessage/StatusMessage.jsx';
import styles from './SearchResults.module.css';

// Scrivo il messaggio giusto per nessuno, uno o più risultati.
function getResultMessage(count, query) {
  if (count === 0) {
    return `Nessun risultato per "${query}". Le notizie sono in inglese: prova per esempio "music" o "science".`;
  }

  return count === 1
    ? `1 risultato per "${query}"`
    : `${count} risultati per "${query}"`;
}

function SearchResults({ query }) {
  const { articles, isLoading, hasFailed, reloadFailed } = useAllArticles();
  const results = searchArticles(articles, query);

  return (
    <div className={styles.results}>
      {/* Aspetto tutte le sezioni prima di dire quanti risultati ci sono. */}
      <StatusMessage
        message={
          isLoading
            ? 'Sto cercando tra le notizie…'
            : getResultMessage(results.length, query)
        }
      />

      {/* Avviso che i risultati possono essere incompleti. */}
      {hasFailed && (
        <StatusMessage
          message="Alcune sezioni non si sono caricate, quindi può mancare qualche risultato."
          actionLabel="Riprova"
          onAction={reloadFailed}
          isError
        />
      )}

      <ArticleGrid articles={results} variant="detailed" headingTag="h2" />
    </div>
  );
}

export default SearchResults;
