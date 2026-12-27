import ArticleCard from '../ArticleCard/ArticleCard.jsx';
import styles from './ArticleGrid.module.css';

// Mostro un elenco di articoli in una griglia che si adatta allo schermo.
function ArticleGrid({ articles, variant, headingTag }) {
  return (
    <ul className={styles.grid}>
      {articles.map((article) => (
        <li className={styles.item} key={article.id}>
          <ArticleCard
            article={article}
            variant={variant}
            headingTag={headingTag}
          />
        </li>
      ))}
    </ul>
  );
}

export default ArticleGrid;
