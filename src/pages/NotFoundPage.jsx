import { Link } from 'react-router';
import PageHeading from '../components/PageHeading/PageHeading.jsx';

// Mostro questa pagina quando l'indirizzo non esiste.
function NotFoundPage() {
  return (
    <>
      <PageHeading title="Pagina non trovata" />
      <p>L&apos;indirizzo è sbagliato o la pagina non esiste più.</p>
      <Link to="/">Torna alla prima pagina</Link>
    </>
  );
}

export default NotFoundPage;
