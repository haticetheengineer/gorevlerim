// Saf fonksiyonlar: yalnızca girdilerine bakar, dışarıya (ekran, Supabase) dokunmaz.
// Bu yüzden test etmesi kolaydır.

/**
 * Görev başlığı geçerli mi? Boşlukları sayma, 1-100 karakter arası olmalı.
 * @param {unknown} baslik
 * @returns {boolean}
 */
export function gorevBasligiGecerliMi(baslik) {
  if (typeof baslik !== 'string') return false;
  const temiz = baslik.trim();
  return temiz.length >= 1 && temiz.length <= 100;
}

/**
 * Henüz tamamlanmamış görevlerin sayısı.
 * @param {{ is_done: boolean }[]} gorevler
 * @returns {number}
 */
export function kalanGorevSayisi(gorevler) {
  return gorevler.filter((gorev) => gorev.is_done === false).length;
  
}

/**
 * Görevleri duruma göre süzer: 'tumu', 'aktif' veya 'tamamlanan'.
 * Bilinmeyen bir durum gelirse tüm görevleri döndürür.
 * @param {{ is_done: boolean }[]} gorevler
 * @param {string} durum
 * @returns {{ is_done: boolean }[]}
 */
export function gorevleriFiltrele(gorevler, durum) {
  if (durum === 'aktif') return gorevler.filter((gorev) => !gorev.is_done);
  if (durum === 'tamamlanan') return gorevler.filter((gorev) => gorev.is_done);
  return [...gorevler];
}