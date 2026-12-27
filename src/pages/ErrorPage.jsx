import PageHeading from '../components/PageHeading/PageHeading.jsx';

// Mostro un messaggio chiaro se una pagina si blocca per un errore imprevisto.
function ErrorPage() {
  return (
    <>
      <PageHeading title="Qualcosa è andato storto" />
      <p>La pagina non si è caricata correttamente.</p>
      {/* Uso un link normale per ricaricare l'app da zero. */}
      <a href="/">Ricarica la prima pagina</a>
    </>
  );
}

export default ErrorPage;
