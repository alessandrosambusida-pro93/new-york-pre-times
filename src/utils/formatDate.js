// Creo il formato una volta sola, perché costruirlo ogni volta è più lento.
const longDateFormat = new Intl.DateTimeFormat('it-IT', {
  weekday: 'long',
  day: 'numeric',
  month: 'long',
  year: 'numeric',
});

// Trasformo una data in testo, per esempio "domenica 27 dicembre 2026".
export function formatLongDate(date) {
  return longDateFormat.format(date);
}
