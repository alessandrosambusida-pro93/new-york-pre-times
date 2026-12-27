import { Outlet, ScrollRestoration } from 'react-router';
import Footer from '../Footer/Footer.jsx';
import Header from '../Header/Header.jsx';
import styles from './Layout.module.css';

// Tengo fissi testata e piè di pagina e cambio solo il contenuto centrale.
function Layout() {
  return (
    <div className={styles.page}>
      {/* Permetto a chi usa la tastiera di saltare il menu. */}
      <a className={styles.skipLink} href="#content">
        Vai al contenuto
      </a>
      <Header />
      <main className={styles.content} id="content" tabIndex={-1}>
        <Outlet />
      </main>
      <Footer />
      {/* Riparto dall'inizio della pagina quando cambio indirizzo. */}
      <ScrollRestoration />
    </div>
  );
}

export default Layout;
