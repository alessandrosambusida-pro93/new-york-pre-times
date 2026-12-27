import { useEffect } from 'react';
import styles from './PageHeading.module.css';

const SITE_NAME = 'New York Pre-times';

// Mostro il titolo della pagina e aggiorno anche quello della scheda.
function PageHeading({ title, isHidden = false }) {
  useEffect(() => {
    document.title = `${title} | ${SITE_NAME}`;
  }, [title]);

  // Nella home lo lascio solo agli screen reader, per dare spazio alle notizie.
  return (
    <h1 className={isHidden ? 'visually-hidden' : styles.heading}>{title}</h1>
  );
}

export default PageHeading;
