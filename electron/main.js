import { app, BrowserWindow } from 'electron';
import path from 'path';
import { fileURLToPath } from 'url';
import { ipcMain } from 'electron';
import fs from 'fs'
const __dirname = path.dirname(fileURLToPath(import.meta.url));
function createWindow() {
  console.log('foi2');
  
  const win = new BrowserWindow({
    width: 900,
    height: 700,
    webPreferences: {
      preload: path.join(__dirname, "preload.js"),
      nodeIntegration: true,
      contextIsolation: false,
    },
  });
  const isDev = !app.isPackaged;
  if (isDev) {
    win.loadURL('http://localhost:5173');
  } else {
    win.loadFile(path.join(__dirname, '../dist/index.html'));
  }
}
function listWallpapers() {
  const wallpaperDir = path.join(__dirname, 'backend/wallpaper');
  const files = fs.readdirSync(wallpaperDir);

  // Transforma os nomes dos arquivos em paths absolutos com file://
  return files.map(file => `file://${path.join(wallpaperDir, file)}`);
}


ipcMain.handle('get-wallpapers', () => listWallpapers());
ipcMain.handle('set-wallpaper', (_e, imageName) => setWallpaper(imageName));
ipcMain.handle('set-wallpaper-random', () => setRandomWallpaper());

app.disableHardwareAcceleration();
app.whenReady().then(createWindow);
app.on('window-all-closed', () => {
  console.log("foi");
  
  if (process.platform !== 'darwin') app.quit();
});
