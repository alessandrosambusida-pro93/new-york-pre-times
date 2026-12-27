// Elenco le sezioni in un solo punto: menu, pagine e notizie leggono da qui.
// "id" è il nome usato nell'indirizzo, "feed" è il nome del feed RSS.
export const SECTIONS = [
  { id: 'mondo', name: 'Mondo', feed: 'World' },
  { id: 'stati-uniti', name: 'Stati Uniti', feed: 'US' },
  { id: 'economia', name: 'Economia', feed: 'Business' },
  { id: 'tecnologia', name: 'Tecnologia', feed: 'Technology' },
  { id: 'scienza', name: 'Scienza', feed: 'Science' },
  { id: 'cultura', name: 'Cultura', feed: 'Arts' },
];

// Cerco una sezione dal suo id e restituisco undefined se non esiste.
export function findSection(sectionId) {
  return SECTIONS.find((section) => section.id === sectionId);
}
