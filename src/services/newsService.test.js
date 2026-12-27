import { describe, expect, it } from 'vitest';
import { getErrorMessage } from './newsService.js';

describe('getErrorMessage', () => {
  it('riconosce troppe richieste', () => {
    const error = { response: { status: 429 } };
    expect(getErrorMessage(error)).toContain('troppe richieste');
  });

  it('riconosce un caricamento troppo lento', () => {
    expect(getErrorMessage({ code: 'ECONNABORTED' })).toContain('troppo tempo');
  });

  it('riconosce la mancanza di connessione', () => {
    expect(getErrorMessage({ code: 'ERR_NETWORK' })).toContain('connessione');
  });

  it('usa un messaggio generico per gli altri errori', () => {
    expect(getErrorMessage(new Error('imprevisto'))).toContain('Riprova');
  });
});
