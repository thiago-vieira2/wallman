import './App.css'
import { BsArrowLeftCircleFill, BsArrowRightCircleFill } from "react-icons/bs";
import { useEffect, useState } from 'react';


function App() {

  const [wallpaper, setWallpaper] = useState([])
  const [currentIndex, setCurrentIndex] = useState(0);
  const wallpaperPreview = wallpaper[currentIndex] ?? undefined;

  useEffect(() => {
    window.electronAPI.getWallpapers().then((files) => {
      setWallpapers(files);
      setCurrentIndex(0);
    });
  }, []);

  const aplicarWallpaper = () => {
    window.electronAPI.setWallpaper(wallpapers[currentIndex]);
  };

  const randomWallpaper = () => {
    window.electronAPI.randomWallpaper();
  };


  const proximoWallpaper = () => {
    setCurrentIndex((i) => (i === 0 ? wallpaper.length - 1 : i - 1))
  }
  const AnteriorWallpaper = () => {
    setCurrentIndex((i) => (i - 1 + wallpaper.length) % wallpaper.length);
  }


  return (
    <div className="bg-gradient-to-tr from-[#0d0d0d] via-[#1a1a1a] to-[#0d0d0d] min-h-screen w-screen text-white font-orbitron overflow-hidden flex flex-col items-center justify-between py-10 px-4 relative">

      {/* Linhas de grade no fundo */}
      <div className="absolute inset-0 bg-[radial-gradient(#333_1px,transparent_1px)] bg-[size:20px_20px] opacity-10 z-0 pointer-events-none" />

      {/* Título */}
      <h1 className="text-[3.5rem] text-transparent bg-clip-text bg-gradient-to-r from-purple-500 via-pink-500 to-blue-500 font-bold z-10 drop-shadow-[0_0_10px_rgba(255,0,255,0.5)]">
        WALLMAN
      </h1>

      {/* Container principal */}
      <div className="flex flex-row gap-10 items-center justify-center flex-grow z-10">

        {/* Botão esquerdo */}
        <button onClick={proximoWallpaper} className="text-[4rem] text-purple-500 hover:text-pink-500 transition-all drop-shadow-[0_0_10px_rgba(136,0,255,0.6)]">
          <BsArrowLeftCircleFill />
        </button>

        {/* Wallpaper Preview */}
        <div className="bg-zinc-900/50 border border-purple-800 backdrop-blur-xl rounded-3xl h-[50vh] w-[60vw] flex items-center justify-center shadow-[0_0_30px_5px_rgba(165,0,255,0.2)] hover:shadow-[0_0_40px_10px_rgba(255,0,255,0.3)] transition-all duration-500">
          <img src={wallpaperPreview} alt="" />
        </div>

        {/* Botão direito */}
        <button onClick={AnteriorWallpaper} className="text-[4rem] text-purple-500 hover:text-pink-500 transition-all drop-shadow-[0_0_10px_rgba(136,0,255,0.6)]">
          <BsArrowRightCircleFill />
        </button>
      </div>

      {/* Botões aplicar + random */}
      <div className="flex gap-6 mt-8 z-10">
        <button onClick={AplicarWallpaper} className="bg-gradient-to-r from-green-500 via-green-600 to-green-700 text-white px-8 py-3 rounded-full text-lg shadow-xl hover:shadow-[0_0_20px_5px_rgba(0,255,0,0.5)] transition-all duration-300">
          Aplicar
        </button>
        <button onClick={RandomWallpaper} className="bg-gradient-to-r from-purple-600 via-pink-600 to-blue-600 text-white px-8 py-3 rounded-full text-lg shadow-xl hover:shadow-[0_0_20px_5px_rgba(255,0,255,0.4)] transition-all duration-300">
          Random Wallpaper
        </button>
      </div>
    </div>
  )
}

export default App;
