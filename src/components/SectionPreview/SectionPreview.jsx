import { Link } from 'react-router';
import { useSection } from '../../features/news/useSection.js';
import ArticleGrid from '../ArticleGrid/ArticleGrid.jsx';
import SectionContent from '../SectionContent/SectionContent.jsx';
import styles from './SectionPreview.module.css';

const PREVIEW_SIZE = 4;

// Mostro nella home le prime notizie di una sezione.
function SectionPreview({ id, name, excludedIds }) {
  const section = useSection(id);
  const titleId = `section-${id}`;

  // Salto gli articoli già presenti in alto nella pagina.
  const articles = section.articles
    .filter((article) => !excludedIds.has(article.id))
    .slice(0, PREVIEW_SIZE);

  return (
    <section className={styles.section} aria-labelledby={titleId}>
      <div className={styles.header}>
        <h2 className={styles.title} id={titleId}>
          {name}
        </h2>
        <Link className={styles.link} to={`/sezione/${id}`}>
          Tutte le notizie: {name}
        </Link>
      </div>
      <SectionContent section={section}>
        <ArticleGrid articles={articles} />
      </SectionContent>
    </section>
  );
}

export default SectionPreview;
