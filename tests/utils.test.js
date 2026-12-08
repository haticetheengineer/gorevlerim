import { describe, it, expect } from 'vitest';
import {
  gorevBasligiGecerliMi,
  kalanGorevSayisi,
  gorevleriFiltrele,
} from '../src/utils.js';

const ornekGorevler = [
  { id: 1, title: 'Ödev oku', is_done: false },
  { id: 2, title: 'Market', is_done: true },
  { id: 3, title: 'Spor', is_done: false },
];

describe('gorevBasligiGecerliMi', () => {
  it('normal bir başlığı kabul eder', () => {
    expect(gorevBasligiGecerliMi('Ödev oku')).toBe(true);
  });

  it('boş ya da yalnızca boşluktan oluşan başlığı reddeder', () => {
    expect(gorevBasligiGecerliMi('')).toBe(false);
    expect(gorevBasligiGecerliMi('   ')).toBe(false);
  });

  it('100 karakteri kabul eder, 101 karakteri reddeder', () => {
    expect(gorevBasligiGecerliMi('a'.repeat(100))).toBe(true);
    expect(gorevBasligiGecerliMi('a'.repeat(101))).toBe(false);
  });

  it('metin olmayan değerleri reddeder', () => {
    expect(gorevBasligiGecerliMi(null)).toBe(false);
    expect(gorevBasligiGecerliMi(42)).toBe(false);
  });
});

describe('kalanGorevSayisi', () => {
  it('tamamlanmamış görevleri sayar', () => {
    expect(kalanGorevSayisi(ornekGorevler)).toBe(2);
  });

  it('boş listede 0 döndürür', () => {
    expect(kalanGorevSayisi([])).toBe(0);
  });
});

describe('gorevleriFiltrele', () => {
  it('"aktif" yalnızca tamamlanmamışları döndürür', () => {
    const sonuc = gorevleriFiltrele(ornekGorevler, 'aktif');
    expect(sonuc.map((g) => g.id)).toEqual([1, 3]);
  });

  it('"tamamlanan" yalnızca tamamlanmışları döndürür', () => {
    const sonuc = gorevleriFiltrele(ornekGorevler, 'tamamlanan');
    expect(sonuc.map((g) => g.id)).toEqual([2]);
  });

  it('"tumu" ve bilinmeyen durumda hepsini döndürür', () => {
    expect(gorevleriFiltrele(ornekGorevler, 'tumu')).toHaveLength(3);
    expect(gorevleriFiltrele(ornekGorevler, 'xyz')).toHaveLength(3);
  });
});