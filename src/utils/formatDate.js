// Creo i formati una volta sola, perché costruirli ogni volta è più lento.
const longDateFormat = new Intl.DateTimeFormat('it-IT', {
  weekday: 'long',
  day: 'numeric',
  month: 'long',
  year: 'numeric',
});

const dayFormat = new Intl.DateTimeFormat('it-IT', {
  day: 'numeric',
  month: 'long',
});

const timeFormat = new Intl.DateTimeFormat('it-IT', {
  hour: '2-digit',
  minute: '2-digit',
});

// Trasformo una data in testo, per esempio "domenica 27 dicembre 2026".
export function formatLongDate(date) {
  return longDateFormat.format(date);
}

// Mostro giorno e ora nel fuso orario di chi legge: "27 dicembre, 11:00".
export function formatArticleDate(isoDate) {
  const date = new Date(isoDate);
  return `${dayFormat.format(date)}, ${timeFormat.format(date)}`;
}
