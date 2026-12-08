import { describe, it, expect } from 'vitest';
import { kalanGorevSayisi } from './hata1-mantik.js';

describe('HATA AVI 1: kalanGorevSayisi', () => {
  it('3 görevden 1i tamamsa 2 döndürmeli', () => {
    const gorevler = [
      { is_done: false },
      { is_done: true },
      { is_done: false },
    ];
    expect(kalanGorevSayisi(gorevler)).toBe(2);
  });
});
