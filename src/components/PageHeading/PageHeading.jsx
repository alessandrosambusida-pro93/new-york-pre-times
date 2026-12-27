import { useEffect } from 'react';
import styles from './PageHeading.module.css';

const SITE_NAME = 'New York Pre-times';

// Mostro il titolo della pagina e aggiorno anche quello della scheda.
function PageHeading({ title }) {
  useEffect(() => {
    document.title = `${title} | ${SITE_NAME}`;
  }, [title]);

  return <h1 className={styles.heading}>{title}</h1>;
}

export default PageHeading;
