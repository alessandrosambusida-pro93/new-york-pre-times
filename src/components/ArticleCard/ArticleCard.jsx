import { formatArticleDate } from '../../utils/formatDate.js';
import ArticleImage from '../ArticleImage/ArticleImage.jsx';
import SaveButton from '../SaveButton/SaveButton.jsx';
import styles from './ArticleCard.module.css';

// Raccolgo qui le differenze tra le card, invece di creare quattro componenti.
const VARIANTS = {
  lead: { hasImage: true, hasSummary: true, imageWidth: 1200 },
  compact: { hasImage: false, hasSummary: true },
  standard: { hasImage: true, hasSummary: false, imageWidth: 640 },
  detailed: { hasImage: true, hasSummary: true, imageWidth: 640 },
};

// Ricevo l'articolo dalla pagina e scelgo il titolo giusto (h2 o h3).
function ArticleCard({
  article,
  variant = 'standard',
  headingTag: Heading = 'h3',
}) {
  const { hasImage, hasSummary, imageWidth } = VARIANTS[variant];
  const { image, title, summary, author, publishedAt, url } = article;

  return (
    <article className={`${styles.card} ${styles[variant]}`}>
      {hasImage && (
        <ArticleImage
          image={image}
          title={title}
          width={imageWidth}
          isPriority={variant === 'lead'}
        />
      )}

      {/* Indico che titolo e riassunto sono in inglese agli screen reader. */}
      <Heading className={styles.title}>
        {/* Apro l'articolo in una nuova scheda, senza dare accesso al sito. */}
        <a
          className={styles.link}
          href={url}
          target="_blank"
          rel="noopener noreferrer"
        >
          <span lang="en">{title}</span>
          <span className="visually-hidden">
            {' '}
            (si apre in una nuova scheda)
          </span>
        </a>
      </Heading>

      {hasSummary && summary && (
        <p className={styles.summary} lang="en">
          {summary}
        </p>
      )}

      <div className={styles.footer}>
        <p className={styles.details}>
          {author && <span>{author}</span>}
          {publishedAt && (
            <time dateTime={publishedAt}>{formatArticleDate(publishedAt)}</time>
          )}
        </p>
        <SaveButton article={article} />
      </div>
    </article>
  );
}

export default ArticleCard;
