const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('electronAPI', {
  getWallpapers: () => ipcRenderer.invoke('get-wallpapers'),
  setWallpaper: (name) => ipcRenderer.invoke('set-wallpaper', name),
  randomWallpaper: () => ipcRenderer.invoke('set-wallpaper-random'),
});
