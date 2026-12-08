// app.js: Arayüzü yönetir ve Supabase ile konuşur.
import { gorevBasligiGecerliMi, kalanGorevSayisi, gorevleriFiltrele } from './src/utils.js';

const form = document.getElementById('gorev-formu');
const girdi = document.getElementById('gorev-girdisi');
const liste = document.getElementById('gorev-listesi');
const sayac = document.getElementById('sayac');
const hataKutusu = document.getElementById('hata');
const filtreDugmeleri = document.querySelectorAll('.filtreler button');

let gorevler = [];
let seciliDurum = 'tumu';
let db = null;

function hataGoster(mesaj) {
  hataKutusu.textContent = mesaj;
  hataKutusu.hidden = false;
}

function ekraniGuncelle() {
  liste.innerHTML = '';
  for (const gorev of gorevleriFiltrele(gorevler, seciliDurum)) {
    const satir = document.createElement('li');
    if (gorev.is_done) satir.classList.add('tamam');

    const kutu = document.createElement('input');
    kutu.type = 'checkbox';
    kutu.checked = gorev.is_done;
    kutu.addEventListener('change', () => durumDegistir(gorev));

    const yazi = document.createElement('span');
    yazi.textContent = gorev.title; // textContent: kullanıcı metni HTML olarak çalışmaz

    const silDugmesi = document.createElement('button');
    silDugmesi.textContent = 'Sil';
    silDugmesi.className = 'sil';
    silDugmesi.addEventListener('click', () => gorevSil(gorev));

    satir.append(kutu, yazi, silDugmesi);
    liste.append(satir);
  }
  sayac.textContent = `${kalanGorevSayisi(gorevler)} görev kaldı`;
}

async function gorevleriYukle() {
  const { data, error } = await db
    .from('todos')
    .select('*')
    .order('created_at', { ascending: true });
  if (error) return hataGoster('Görevler yüklenemedi: ' + error.message);
  gorevler = data;
  ekraniGuncelle();
}

async function gorevEkle(baslik) {
  const { error } = await db.from('todos').insert({ title: baslik.trim() });
  if (error) return hataGoster('Görev eklenemedi: ' + error.message);
  await gorevleriYukle();
}

async function durumDegistir(gorev) {
  const { error } = await db
    .from('todos')
    .update({ is_done: !gorev.is_done })
    .eq('id', gorev.id);
  if (error) return hataGoster('Görev güncellenemedi: ' + error.message);
  await gorevleriYukle();
}

async function gorevSil(gorev) {
  const { error } = await db.from('todos').delete().eq('id', gorev.id);
  if (error) return hataGoster('Görev silinemedi: ' + error.message);
  await gorevleriYukle();
}

form.addEventListener('submit', async (olay) => {
  olay.preventDefault();
  if (!gorevBasligiGecerliMi(girdi.value)) {
    hataGoster('Görev başlığı 1 ile 100 karakter arasında olmalı.');
    return;
  }
  hataKutusu.hidden = true;
  await gorevEkle(girdi.value);
  girdi.value = '';
});

for (const dugme of filtreDugmeleri) {
  dugme.addEventListener('click', () => {
    seciliDurum = dugme.dataset.durum;
    filtreDugmeleri.forEach((d) => d.classList.toggle('secili', d === dugme));
    ekraniGuncelle();
  });
}

async function baslat() {
  if (!window.api) {
    return hataGoster('Bu uygulama Electron ile çalışır. Terminalde "npm start" yaz.');
  }
  const ayarlar = await window.api.ayarlariGetir();
  if (!ayarlar.supabaseUrl || !ayarlar.supabaseKey) {
    return hataGoster('.env dosyası bulunamadı ya da boş. .env.example dosyasını kopyalayıp doldur.');
  }
  db = window.supabase.createClient(ayarlar.supabaseUrl, ayarlar.supabaseKey);
  await gorevleriYukle();
}

baslat();