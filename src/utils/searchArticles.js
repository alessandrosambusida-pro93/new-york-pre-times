// Uniformo il testo: tolgo accenti e maiuscole, così "Beyoncé" trova "beyonce".
function normalizeText(text) {
  return text
    .normalize('NFD')
    .replace(/\p{Diacritic}/gu, '')
    .toLowerCase();
}

// Tengo gli articoli che contengono tutte le parole, in qualsiasi ordine.
export function searchArticles(articles, query) {
  const words = normalizeText(query).split(/\s+/).filter(Boolean);

  if (words.length === 0) {
    return [];
  }

  return articles.filter(({ title, summary }) => {
    const text = normalizeText(`${title} ${summary}`);
    return words.every((word) => text.includes(word));
  });
}
