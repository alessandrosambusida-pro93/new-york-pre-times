import ArticleCard from '../components/ArticleCard/ArticleCard.jsx';
import PageHeading from '../components/PageHeading/PageHeading.jsx';
import SectionContent from '../components/SectionContent/SectionContent.jsx';
import SectionPreview from '../components/SectionPreview/SectionPreview.jsx';
import { HOME_SECTION, SECTIONS } from '../config/sections.js';
import { useSection } from '../features/news/useSection.js';
import styles from './HomePage.module.css';

const HIGHLIGHTS_SIZE = 3;

// Mostro la notizia principale, tre in evidenza e un blocco per sezione.
function HomePage() {
  const home = useSection(HOME_SECTION.id);
  const [leadArticle, ...otherArticles] = home.articles;
  const highlights = otherArticles.slice(0, HIGHLIGHTS_SIZE);

  // Ricordo gli articoli già mostrati per non ripeterli nelle sezioni.
  const shownIds = new Set(
    [leadArticle, ...highlights].filter(Boolean).map(({ id }) => id),
  );

  return (
    <>
      <PageHeading title={HOME_SECTION.name} isHidden />

      <div className={styles.top}>
        <SectionContent section={home} isLead>
          <div className={styles.topNews}>
            {leadArticle && (
              <ArticleCard
                key={leadArticle.id}
                article={leadArticle}
                variant="lead"
                headingTag="h2"
              />
            )}
            <div className={styles.highlights}>
              {highlights.map((article) => (
                <ArticleCard
                  key={article.id}
                  article={article}
                  variant="compact"
                  headingTag="h2"
                />
              ))}
            </div>
          </div>
        </SectionContent>
      </div>

      {SECTIONS.map(({ id, name }) => (
        <SectionPreview key={id} id={id} name={name} excludedIds={shownIds} />
      ))}
    </>
  );
}

export default HomePage;
