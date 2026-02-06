import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useTheme } from '../context/ThemeContext';

const ShareReport: React.FC = () => {
  const navigate = useNavigate();
  const { theme } = useTheme();

  return (
    <div className={`min-h-screen ${theme === 'dark' ? 'bg-background-dark text-white' : 'bg-background-light text-text-main-light'} flex flex-col`}>
      <header className="flex items-center justify-between p-4">
        <button onClick={() => navigate(-1)} className="p-2 rounded-full hover:bg-black/5 dark:hover:bg-white/5">
          <span className="material-symbols-outlined">close</span>
        </button>
        <h1 className="text-lg font-bold">Compartilhar</h1>
        <div className="w-10"></div>
      </header>

      <main className="flex-1 flex flex-col items-center justify-center p-6 gap-8">
        {/* Report Preview */}
        <div className="w-full max-w-[280px] aspect-[9/16] bg-gradient-to-br from-primary to-blue-700 rounded-3xl p-6 text-white flex flex-col justify-between shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 p-4 opacity-20">
            <span className="material-symbols-outlined !text-7xl">stars</span>
          </div>

          <div className="relative z-10">
            <p className="text-xs font-bold uppercase tracking-widest opacity-80">CÍRCULO BENEFÍCIOS</p>
            <p className="text-xl font-black mt-1">Meu 2023</p>
          </div>

          <div className="relative z-10 text-center">
            <p className="text-sm opacity-80">Economizei</p>
            <p className="text-4xl font-black">R$ 1.247</p>
          </div>

          <div className="relative z-10 flex flex-col gap-2">
            <div className="h-1 w-full bg-white/20 rounded-full">
              <div className="h-full w-full bg-white rounded-full"></div>
            </div>
            <p className="text-[10px] text-center opacity-80">Orgulho de ser sócio!</p>
          </div>
        </div>

        <div className="text-center">
          <h2 className="text-xl font-bold mb-2">Espalhe a economia</h2>
          <p className="text-sm text-text-sub-light dark:text-text-sub-dark">Seus amigos também podem economizar com o Círculo.</p>
        </div>

        <div className="grid grid-cols-4 gap-6">
          {[
            { name: 'Stories', icon: 'auto_awesome', color: 'bg-gradient-to-tr from-yellow-400 to-purple-600' },
            { name: 'WhatsApp', icon: 'chat', color: 'bg-green-500' },
            { name: 'Baixar', icon: 'download', color: 'bg-gray-800' },
            { name: 'Mais', icon: 'more_horiz', color: 'bg-gray-200 text-gray-800' },
          ].map((app, idx) => (
            <div key={idx} className="flex flex-col items-center gap-2">
              <div className={`w-14 h-14 rounded-2xl ${app.color} flex items-center justify-center text-white shadow-lg cursor-pointer`}>
                <span className="material-symbols-outlined">{app.icon}</span>
              </div>
              <span className="text-[10px] font-bold uppercase tracking-tight">{app.name}</span>
            </div>
          ))}
        </div>
      </main>

      <footer className="p-8">
        <button
          onClick={() => navigate('/referral')}
          className="w-full h-14 bg-primary/10 text-primary font-bold rounded-xl flex items-center justify-center gap-2"
        >
          <span className="material-symbols-outlined">share</span>
          Enviar link de indicação
        </button>
      </footer>
    </div>
  );
};

export default ShareReport;
