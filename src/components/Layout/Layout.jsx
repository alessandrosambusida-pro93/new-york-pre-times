import { useEffect, useRef } from 'react';
import { Outlet, ScrollRestoration, useLocation } from 'react-router';
import Footer from '../Footer/Footer.jsx';
import Header from '../Header/Header.jsx';
import styles from './Layout.module.css';

// Tengo fissi testata e piè di pagina e cambio solo il contenuto centrale.
function Layout() {
  const { pathname } = useLocation();
  const contentRef = useRef(null);
  const lastPathnameRef = useRef(pathname);

  // Quando cambio pagina sposto il focus sul nuovo contenuto, così chi usa
  // la tastiera o uno screen reader non riparte ogni volta dal menu.
  useEffect(() => {
    if (lastPathnameRef.current !== pathname) {
      lastPathnameRef.current = pathname;
      contentRef.current.focus({ preventScroll: true });
    }
  }, [pathname]);

  return (
    <div className={styles.page}>
      {/* Permetto a chi usa la tastiera di saltare il menu. */}
      <a className={styles.skipLink} href="#content">
        Vai al contenuto
      </a>
      <Header />
      <main
        className={styles.content}
        id="content"
        ref={contentRef}
        tabIndex={-1}
      >
        <Outlet />
      </main>
      <Footer />
      {/* Riparto dall'inizio della pagina quando cambio indirizzo. */}
      <ScrollRestoration />
    </div>
  );
}

export default Layout;
