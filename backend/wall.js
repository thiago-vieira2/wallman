import { exec } from 'child_process';
import fs from 'fs';
import path, { dirname } from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const wallpaperdir = path.join(__dirname, "wallpaper")


function ListWallpaper() {
    if (fs.existsSync(wallpaperdir) == false) {
        console.log("pasta nao encontrada");
    }

    const files = fs.readdirSync(wallpaperdir);
    return files.filter(f => ['.jpg', '.jpeg', '.png'].includes(path.extname(f).toLowerCase()));
}

export function setWallpaper(imageName) {
  return new Promise((resolve, reject) => {

    const imagePath = path.join(wallpaperdir, imageName);
    const cmd = `plasma-apply-wallpaperimage "${imagePath}"`;

    exec(cmd, (err, stdout, stderr) => {
      if (err) return reject(stderr || err.message);
      resolve(stdout);
    });

  });
}

export async function setRandomWallpaper() {
  const wallpapers = ListWallpaper();
  const randomImg = wallpapers[Math.floor(Math.random() * wallpapers.length)];
  return setWallpaper(randomImg);
}