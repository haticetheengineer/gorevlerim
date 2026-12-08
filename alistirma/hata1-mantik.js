// HATA AVI 1: Bu fonksiyon "kalan" görev sayısını döndürmeli.
// Ekranda 3 görevden 1'i tamamlanmışken "1 görev kaldı" yazıyor. Neden?

export function kalanGorevSayisi(gorevler) {
  let sayac = 0;
  for (const gorev of gorevler) {
    if (gorev.is_done === false) {
      sayac = sayac + 1;
    }
  }
  return sayac;
}
