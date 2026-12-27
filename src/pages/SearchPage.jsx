import { useSearchParams } from 'react-router';
import PageHeading from '../components/PageHeading/PageHeading.jsx';
import SearchResults from '../components/SearchResults/SearchResults.jsx';
import StatusMessage from '../components/StatusMessage/StatusMessage.jsx';

// Leggo la ricerca dall'indirizzo, così posso condividerla o ricaricarla.
function SearchPage() {
  const [searchParams] = useSearchParams();
  const query = searchParams.get('q')?.trim() ?? '';

  return (
    <>
      <PageHeading title="Ricerca" />
      {query ? (
        <SearchResults query={query} />
      ) : (
        <StatusMessage message="Scrivi una parola nel campo di ricerca." />
      )}
    </>
  );
}

export default SearchPage;
