import { useParams } from 'react-router';
import ArticleGrid from '../components/ArticleGrid/ArticleGrid.jsx';
import PageHeading from '../components/PageHeading/PageHeading.jsx';
import SectionContent from '../components/SectionContent/SectionContent.jsx';
import { findSection } from '../config/sections.js';
import { useSection } from '../features/news/useSection.js';
import NotFoundPage from './NotFoundPage.jsx';

// Mostro tutte le notizie di una sezione esistente.
function SectionNews({ id, name }) {
  const section = useSection(id);

  return (
    <>
      <PageHeading title={name} />
      <SectionContent section={section}>
        <ArticleGrid
          articles={section.articles}
          variant="detailed"
          headingTag="h2"
        />
      </SectionContent>
    </>
  );
}

// Uso una sola pagina per tutte le sezioni e la riconosco dall'indirizzo.
function SectionPage() {
  const { sectionId } = useParams();
  const section = findSection(sectionId);

  // Se la sezione non esiste mostro la pagina 404, senza chiedere notizie.
  if (!section) {
    return <NotFoundPage />;
  }

  return <SectionNews id={section.id} name={section.name} />;
}

export default SectionPage;
