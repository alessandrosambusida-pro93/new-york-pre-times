import { useParams } from 'react-router';
import PageHeading from '../components/PageHeading/PageHeading.jsx';
import { findSection } from '../config/sections.js';
import NotFoundPage from './NotFoundPage.jsx';

// Uso una sola pagina per tutte le sezioni e la riconosco dall'indirizzo.
function SectionPage() {
  const { sectionId } = useParams();
  const section = findSection(sectionId);

  // Se la sezione non esiste mostro la pagina 404.
  if (!section) {
    return <NotFoundPage />;
  }

  return (
    <>
      <PageHeading title={section.name} />
      <p>Le notizie di questa sezione saranno disponibili a breve.</p>
    </>
  );
}

export default SectionPage;
