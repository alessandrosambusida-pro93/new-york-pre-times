import styles from './Footer.module.css';

// Dichiaro la natura del progetto e la fonte delle notizie.
function Footer() {
  return (
    <footer className={styles.footer}>
      <p>Progetto didattico, non affiliato al New York Times.</p>
      <p>
        Notizie dai feed RSS del{' '}
        <a href="https://www.nytimes.com">New York Times</a>. Sviluppato da
        Alessandro Sambusida.
      </p>
    </footer>
  );
}

export default Footer;
