import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useTheme } from '../context/ThemeContext';

const UpgradeSuggestion: React.FC = () => {
  const navigate = useNavigate();
  const { theme } = useTheme();

  return (
    <div className={`min-h-screen ${theme === 'dark' ? 'bg-background-dark text-white' : 'bg-background-light text-text-main-light'} flex flex-col`}>
      <header className="flex items-center justify-between p-4">
        <button onClick={() => navigate(-1)} className="p-2 rounded-full hover:bg-black/5 dark:hover:bg-white/5">
          <span className="material-symbols-outlined">close</span>
        </button>
      </header>

      <main className="flex-1 flex flex-col items-center justify-center p-6 text-center gap-6">
        <div className="w-24 h-24 bg-amber-100 rounded-full flex items-center justify-center text-amber-600 mb-2">
          <span className="material-symbols-outlined !text-5xl">trending_up</span>
        </div>

        <div>
          <h1 className="text-2xl font-black mb-2">Você atingiu seu limite</h1>
          <p className="text-text-sub-light dark:text-text-sub-dark px-4">
            Suas consultas de telemedicina acabaram este mês. Que tal fazer um upgrade e ter acesso ilimitado?
          </p>
        </div>

        <div className={`w-full ${theme === 'dark' ? 'bg-surface-dark' : 'bg-white'} p-6 rounded-3xl border-2 border-primary shadow-xl text-left relative overflow-hidden`}>
          <div className="absolute top-0 right-0 bg-primary text-white text-[10px] font-bold px-3 py-1 rounded-bl-xl">RECOMENDADO</div>

          <h2 className="text-xl font-bold mb-1">Plano Master Gold</h2>
          <p className="text-sm text-text-sub-light mb-4">Mais proteção para sua família</p>

          <div className="space-y-3 mb-6">
            <div className="flex items-center gap-3">
              <span className="material-symbols-outlined text-primary text-sm">check_circle</span>
              <span className="text-sm font-medium">Telemedicina Ilimitada</span>
            </div>
            <div className="flex items-center gap-3">
              <span className="material-symbols-outlined text-primary text-sm">check_circle</span>
              <span className="text-sm font-medium">Reembolso em dobro (Garantia)</span>
            </div>
            <div className="flex items-center gap-3">
              <span className="material-symbols-outlined text-primary text-sm">check_circle</span>
              <span className="text-sm font-medium">Sorteios de R$ 50.000,00</span>
            </div>
          </div>

          <div className="flex items-baseline gap-1">
            <span className="text-2xl font-black">R$ 34,90</span>
            <span className="text-xs text-text-sub-light">/ mês</span>
          </div>
        </div>
      </main>

      <footer className="p-6 flex flex-col gap-3">
        <button
          onClick={() => navigate('/compare-plans')}
          className="w-full h-14 bg-primary hover:bg-blue-600 text-white font-bold rounded-xl shadow-lg transition-all"
        >
          Fazer Upgrade Agora
        </button>
        <button
          onClick={() => navigate('/home')}
          className="w-full h-12 text-text-sub-light font-bold text-sm"
        >
          Talvez mais tarde
        </button>
      </footer>
    </div>
  );
};

export default UpgradeSuggestion;
