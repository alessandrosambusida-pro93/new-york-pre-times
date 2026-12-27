import { useState } from 'react';
import styles from './ArticleImage.module.css';

// Chiedo a Netlify una copia più piccola della foto, per caricarla prima.
function getResizedUrl(url, width) {
  return `/.netlify/images?${new URLSearchParams({ url, w: width })}`;
}

function ArticleImage({ image, title, width, isPriority = false }) {
  // Conto i tentativi falliti per passare alla soluzione successiva.
  const [failedAttempts, setFailedAttempts] = useState(0);

  // Provo prima la foto ridotta e poi quella originale.
  const sources = image ? [getResizedUrl(image.url, width), image.url] : [];
  const source = sources[failedAttempts];

  if (!source) {
    return <div className={styles.placeholder}>Immagine non disponibile</div>;
  }

  return (
    <figure className={styles.figure}>
      <img
        className={styles.image}
        src={source}
        alt={image.alt || `Foto dell'articolo: ${title}`}
        // Carico subito solo la foto principale, le altre quando servono.
        loading={isPriority ? 'eager' : 'lazy'}
        fetchPriority={isPriority ? 'high' : 'auto'}
        onError={() => setFailedAttempts((attempts) => attempts + 1)}
      />
      {image.credit && (
        <figcaption className={styles.credit}>Foto: {image.credit}</figcaption>
      )}
    </figure>
  );
}

export default ArticleImage;
