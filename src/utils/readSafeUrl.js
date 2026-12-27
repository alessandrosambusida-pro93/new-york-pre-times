// Accetto solo indirizzi https del dominio previsto. Restituisco null per gli
// altri, così un link pericoloso non arriva mai nella pagina.
export function readSafeUrl(value, domain) {
  try {
    const url = new URL(value);
    const isAllowed =
      url.hostname === domain || url.hostname.endsWith(`.${domain}`);

    return url.protocol === 'https:' && isAllowed ? url.href : null;
  } catch {
    return null;
  }
}
