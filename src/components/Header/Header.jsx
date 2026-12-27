import { useState } from 'react';
import { useSelector } from 'react-redux';
import { Link, NavLink } from 'react-router';
import { SECTIONS } from '../../config/sections.js';
import { selectSavedCount } from '../../features/saved/savedSlice.js';
import { formatLongDate } from '../../utils/formatDate.js';
import SearchForm from '../SearchForm/SearchForm.jsx';
import styles from './Header.module.css';

// Unisco la home alle sezioni, così creo tutti i link con un solo ciclo.
const NAV_LINKS = [
  { path: '/', label: 'Home' },
  ...SECTIONS.map(({ id, name }) => ({ path: `/sezione/${id}`, label: name })),
];

function Header() {
  // Ricordo se il menu del telefono è aperto o chiuso.
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const savedCount = useSelector(selectSavedCount);

  function toggleMenu() {
    setIsMenuOpen((wasOpen) => !wasOpen);
  }

  function closeMenu() {
    setIsMenuOpen(false);
  }

  // Coloro il link della pagina in cui mi trovo.
  function getLinkClass({ isActive }) {
    return isActive ? `${styles.link} ${styles.activeLink}` : styles.link;
  }

  return (
    <header className={styles.header} data-menu-open={isMenuOpen}>
      <button
        className={styles.menuButton}
        type="button"
        aria-expanded={isMenuOpen}
        aria-controls="header-search header-sections"
        onClick={toggleMenu}
      >
        Menu
      </button>

      <div className={styles.search} id="header-search">
        <SearchForm onSearch={closeMenu} />
      </div>

      <p className={styles.date}>{formatLongDate(new Date())}</p>

      <Link className={styles.savedLink} to="/salvati" onClick={closeMenu}>
        Articoli salvati{savedCount > 0 && ` (${savedCount})`}
      </Link>

      <Link className={styles.brand} to="/" onClick={closeMenu}>
        <svg className={styles.logo} viewBox="0 0 64 40" aria-hidden="true">
          <path className={styles.sun} d="M12 32a20 20 0 0 1 40 0z" />
          <path className={styles.horizon} d="M0 36h64" />
        </svg>
        New York Pre-times
      </Link>

      <nav
        className={styles.sections}
        id="header-sections"
        aria-label="Sezioni"
      >
        <ul className={styles.list}>
          {NAV_LINKS.map(({ path, label }) => (
            <li key={path}>
              <NavLink
                className={getLinkClass}
                to={path}
                end
                onClick={closeMenu}
              >
                {label}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}

export default Header;
