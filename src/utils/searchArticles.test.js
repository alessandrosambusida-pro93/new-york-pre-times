import { describe, expect, it } from 'vitest';
import { searchArticles } from './searchArticles.js';

const ARTICLES = [
  { id: '1', title: 'New Music From Beyoncé', summary: 'A review.' },
  { id: '2', title: 'Science in 2026', summary: 'New ideas (and costs).' },
];

function findIds(query) {
  return searchArticles(ARTICLES, query).map(({ id }) => id);
}

describe('searchArticles', () => {
  it('ignora maiuscole e accenti', () => {
    expect(findIds('BEYONCE')).toEqual(['1']);
  });

  it('cerca nel titolo e nel riassunto', () => {
    expect(findIds('new')).toEqual(['1', '2']);
  });

  it('richiede tutte le parole, in qualsiasi ordine', () => {
    expect(findIds('ideas  science')).toEqual(['2']);
    expect(findIds('science music')).toEqual([]);
  });

  it('accetta i simboli senza errori', () => {
    expect(findIds('(and')).toEqual(['2']);
    expect(findIds('[*')).toEqual([]);
  });

  it('non mostra nulla se la ricerca è vuota', () => {
    expect(findIds('   ')).toEqual([]);
  });
});
