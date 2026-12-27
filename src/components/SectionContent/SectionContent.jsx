import StatusMessage from '../StatusMessage/StatusMessage.jsx';

// Decido in un solo punto cosa mostrare: articoli, attesa, errore o vuoto.
function SectionContent({ section, children }) {
  const { articles, status, error, reload } = section;

  // Se ho già degli articoli li mostro, anche mentre li aggiorno.
  if (articles.length > 0) {
    return children;
  }

  if (status === 'failed') {
    return (
      <StatusMessage
        message={error}
        actionLabel="Riprova"
        onAction={reload}
        isError
      />
    );
  }

  if (status === 'succeeded') {
    return <StatusMessage message="Non ci sono articoli in questo momento." />;
  }

  return <StatusMessage message="Sto caricando le notizie…" />;
}

export default SectionContent;
