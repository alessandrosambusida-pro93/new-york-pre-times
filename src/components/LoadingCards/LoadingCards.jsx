import styles from './LoadingCards.module.css';

const GRID_CARDS = [1, 2, 3, 4];

// Occupo lo spazio delle notizie in arrivo, così la pagina si muove meno.
function LoadingCards({ isLead = false }) {
  const cards = isLead ? [1] : GRID_CARDS;

  return (
    <div role="status">
      <span className="visually-hidden">Sto caricando le notizie…</span>
      {/* Nascondo i riquadri grigi agli screen reader: sono solo grafica. */}
      <div className={isLead ? styles.lead : styles.grid} aria-hidden="true">
        {cards.map((card) => (
          <div className={styles.card} key={card}>
            <div className={styles.image} />
            <div className={styles.line} />
            <div className={`${styles.line} ${styles.shortLine}`} />
          </div>
        ))}
      </div>
    </div>
  );
}

export default LoadingCards;
