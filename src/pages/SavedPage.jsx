import { useSelector } from 'react-redux';
import ArticleGrid from '../components/ArticleGrid/ArticleGrid.jsx';
import PageHeading from '../components/PageHeading/PageHeading.jsx';
import StatusMessage from '../components/StatusMessage/StatusMessage.jsx';
import { selectSavedArticles } from '../features/saved/savedSlice.js';

// Mostro gli articoli salvati, che restano solo in questo browser.
function SavedPage() {
  const articles = useSelector(selectSavedArticles);

  return (
    <>
      <PageHeading title="Articoli salvati" />
      {articles.length > 0 ? (
        <ArticleGrid articles={articles} variant="detailed" headingTag="h2" />
      ) : (
        <StatusMessage message="Non hai articoli salvati. Premi Salva su una notizia per ritrovarla qui." />
      )}
    </>
  );
}

export default SavedPage;
