import { useSearchParams } from 'react-router';
import PageHeading from '../components/PageHeading/PageHeading.jsx';

// Leggo la ricerca dall'indirizzo, così posso condividerla o ricaricarla.
function SearchPage() {
  const [searchParams] = useSearchParams();
  const query = searchParams.get('q')?.trim() ?? '';

  return (
    <>
      <PageHeading title="Ricerca" />
      {query ? (
        <p>Hai cercato: {query}</p>
      ) : (
        <p>Scrivi una parola nel campo di ricerca.</p>
      )}
    </>
  );
}

export default SearchPage;
