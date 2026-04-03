import React from 'react';
import { useNavigate } from 'react-router-dom';

const MyAchievements: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="bg-background-light dark:bg-background-dark text-slate-900 dark:text-white antialiased min-h-screen flex flex-col items-center">
      <div className="w-full max-w-md bg-background-light dark:bg-background-dark min-h-screen relative shadow-2xl flex flex-col">
        {/* Top App Bar */}
        <header className="sticky top-0 z-50 bg-surface-light/95 dark:bg-background-dark/95 backdrop-blur-sm px-4 py-3 flex items-center justify-between border-b border-gray-100 dark:border-gray-800">
          <button
            onClick={() => navigate(-1)}
            className="flex items-center justify-center w-10 h-10 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors text-slate-700 dark:text-slate-200"
          >
            <span className="material-symbols-outlined">arrow_back</span>
          </button>
          <h1 className="text-lg font-bold text-slate-900 dark:text-white flex-1 text-center pr-10">Minhas Conquistas</h1>
        </header>

        {/* Main Content */}
        <main className="flex-1 overflow-y-auto no-scrollbar pb-8 text-left">
          {/* Hero Section */}
          <div className="relative bg-surface-light dark:bg-surface-slate m-4 p-6 rounded-2xl shadow-soft flex flex-col items-center gap-4 border border-gray-100 dark:border-gray-700">
            <div className="absolute top-0 left-0 w-full h-1/2 bg-gradient-to-b from-blue-50 to-transparent dark:from-blue-900/10 dark:to-transparent rounded-t-2xl pointer-events-none"></div>
            <div className="relative z-10 w-24 h-24 flex items-center justify-center bg-yellow-100 dark:bg-yellow-900/30 rounded-full mb-2 shadow-glow ring-4 ring-white dark:ring-surface-slate">
              <span className="material-symbols-outlined text-6xl text-yellow-500 font-variation-settings-fill" style={{ fontSize: '56px' }}>emoji_events</span>
            </div>
            <div className="text-center z-10 w-full">
              <p className="text-slate-500 dark:text-slate-400 text-sm font-medium uppercase tracking-wider mb-1">Nível Atual</p>
              <h2 className="text-2xl font-bold text-primary-blue dark:text-blue-400 mb-4">Economizador Prata</h2>
              {/* Progress Bar */}
              <div className="w-full bg-gray-100 dark:bg-gray-700 rounded-full h-4 mb-2 overflow-hidden shadow-inner">
                <div className="bg-primary-blue h-4 rounded-full transition-all duration-1000 ease-out flex items-center justify-end pr-1" style={{ width: '75%' }}>
                  <div className="w-1.5 h-1.5 bg-white/50 rounded-full"></div>
                </div>
              </div>
              <div className="flex justify-between items-center text-xs font-medium text-slate-500 dark:text-slate-400">
                <span>Nível Prata</span>
                <span>Faltam 120 pontos para Ouro</span>
              </div>
            </div>
          </div>

          {/* Badge Collection Section */}
          <div className="px-4 py-2">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">Sua Coleção</h3>
              <button className="text-sm font-medium text-primary-blue hover:text-blue-700 transition-colors">Ver todas</button>
            </div>
            <div className="grid grid-cols-3 gap-4">
              {/* Badge 1 */}
              <div className="flex flex-col items-center gap-2 group cursor-pointer">
                <div className="w-20 h-20 rounded-full bg-amber-100 dark:bg-amber-900/20 border-2 border-amber-200 dark:border-amber-800 flex items-center justify-center transition-transform group-hover:scale-105">
                  <span className="material-symbols-outlined text-4xl text-amber-700 dark:text-amber-500 font-variation-settings-fill">military_tech</span>
                </div>
                <span className="text-xs font-semibold text-center text-slate-700 dark:text-slate-300">Iniciante</span>
              </div>
              {/* Badge 2 */}
              <div className="flex flex-col items-center gap-2 group cursor-pointer">
                <div className="relative w-20 h-20 rounded-full bg-slate-100 dark:bg-slate-800 border-2 border-slate-300 dark:border-slate-600 flex items-center justify-center transition-transform group-hover:scale-105 shadow-md">
                  <span className="material-symbols-outlined text-4xl text-slate-500 dark:text-slate-400 font-variation-settings-fill">workspace_premium</span>
                  <div className="absolute -top-1 -right-1 bg-red-500 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full border border-white dark:border-background-dark">NOVO</div>
                </div>
                <span className="text-xs font-semibold text-center text-slate-700 dark:text-slate-300">Economizador</span>
              </div>
            </div>
          </div>

          {/* Active Challenges Section */}
          <div className="px-4 py-2 mb-6 mt-4">
            <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-4">Desafios Ativos</h3>
            <div className="flex flex-col gap-4">
              <div className="bg-surface-light dark:bg-surface-slate p-4 rounded-xl border border-gray-100 dark:border-gray-700 shadow-sm flex gap-4 items-center">
                <div className="flex-shrink-0 w-12 h-12 bg-green-100 dark:bg-green-900/20 rounded-full flex items-center justify-center text-green-600 dark:text-green-400">
                  <span className="material-symbols-outlined font-variation-settings-fill">shopping_bag</span>
                </div>
                <div className="flex-1 text-left">
                  <h4 className="text-sm font-bold text-slate-900 dark:text-white leading-tight mb-1">Use 5 benefícios diferentes</h4>
                  <div className="flex justify-between items-center mb-1.5">
                    <span className="text-xs text-slate-500 dark:text-slate-400">Ganhe a medalha Explorador</span>
                    <span className="text-xs font-bold text-primary-blue">3/5</span>
                  </div>
                  <div className="w-full bg-gray-100 dark:bg-gray-700 rounded-full h-2">
                    <div className="bg-primary-blue h-2 rounded-full" style={{ width: '60%' }}></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </main>

        {/* Bottom Nav */}
        <nav className="bg-surface-light dark:bg-surface-slate border-t border-gray-100 dark:border-gray-800 px-6 py-3 flex justify-between items-center sticky bottom-0 z-50 transition-colors">
          <button onClick={() => navigate('/home')} className="flex flex-col items-center gap-1 text-slate-400 hover:text-primary-blue transition-colors">
            <span className="material-symbols-outlined text-2xl">home</span>
            <span className="text-[10px] font-medium">Início</span>
          </button>
          <button className="flex flex-col items-center gap-1 text-primary-blue">
            <span className="material-symbols-outlined text-2xl font-variation-settings-fill">emoji_events</span>
            <span className="text-[10px] font-medium">Conquistas</span>
          </button>
          <button onClick={() => navigate('/profile')} className="flex flex-col items-center gap-1 text-slate-400 hover:text-primary-blue transition-colors">
            <span className="material-symbols-outlined text-2xl">person</span>
            <span className="text-[10px] font-medium">Perfil</span>
          </button>
        </nav>
      </div>
    </div>
  );
};

export default MyAchievements;
