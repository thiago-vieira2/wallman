export {};

declare global {
  interface Window {
    electronAPI: {
      getWallpapers: () => Promise<string[]>;
      setWallpaper: (imageName: string) => Promise<void>;
      randomWallpaper: () => Promise<void>;
    };
  }
}
