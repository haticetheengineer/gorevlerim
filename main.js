// main.js: Electron'un "ana süreci". Pencereyi açar, .env dosyasını okur.
const { app, BrowserWindow, ipcMain } = require('electron');
const path = require('node:path');
const fs = require('node:fs');
const { parseEnv } = require('node:util');

// .env dosyasını okuyup Supabase ayarlarını döndürür.
function ayarlariOku() {
  const envYolu = path.join(app.getAppPath(), '.env');
  try {
    const icerik = fs.readFileSync(envYolu, 'utf8');
    const env = parseEnv(icerik);
    return {
      supabaseUrl: env.SUPABASE_URL || '',
      supabaseKey: env.SUPABASE_PUBLISHABLE_KEY || '',
    };
  } catch (hata) {
    console.error('.env dosyası okunamadı:', envYolu);
    return { supabaseUrl: '', supabaseKey: '' };
  }
}

function pencereOlustur() {
  const pencere = new BrowserWindow({
    width: 900,
    height: 700,
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true, // Sayfa ile Electron'un iç dünyası birbirinden ayrı
      nodeIntegration: false, // Sayfadaki kod Node.js'e (dosyalara) erişemez
      sandbox: true, // Sayfa kum havuzunda (sınırlı yetkiyle) çalışır
    },
  });

  // Uygulama içinden yeni pencere açılmasını engelle
  pencere.webContents.setWindowOpenHandler(() => ({ action: 'deny' }));

  pencere.loadFile('index.html');
}

app.whenReady().then(() => {
  const ayarlar = ayarlariOku();
  // Sayfa "ayarları ver" diye sorduğunda bu cevap gider
  ipcMain.handle('ayarlari-getir', () => ayarlar);

  pencereOlustur();

  // macOS: Dock simgesine tıklanınca pencere yoksa yeniden aç
  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) pencereOlustur();
  });
});

// Windows/Linux: tüm pencereler kapanınca uygulamadan çık
app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});