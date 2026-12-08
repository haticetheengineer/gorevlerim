// DÜZELTİLMİŞ: Anahtar koda yazılmaz. Ana süreç .env'den okur,
// preload üzerinden gelir. Yalnızca PUBLISHABLE anahtar kullanılır.
const ayarlar = await window.api.ayarlariGetir();
const db = window.supabase.createClient(ayarlar.supabaseUrl, ayarlar.supabaseKey);

export async function tumGorevleriSil() {
  const { error } = await db.from('todos').delete().neq('id', 0);
  if (error) console.error(error);
}