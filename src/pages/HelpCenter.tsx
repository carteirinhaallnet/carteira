import React from 'react';
import { useNavigate } from 'react-router-dom';

const HelpCenter: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="bg-background-light dark:bg-background-dark font-display text-text-main-light dark:text-text-main-dark transition-colors duration-200 min-h-screen">
      <div className="relative flex min-h-screen w-full flex-col overflow-x-hidden max-w-md mx-auto bg-background-light dark:bg-background-dark shadow-xl">
        <header className="flex items-center justify-between p-4 bg-surface-light dark:bg-surface-dark shadow-sm z-10 sticky top-0">
          <button onClick={() => navigate(-1)} className="flex items-center justify-center p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors text-text-main-light dark:text-text-main-dark">
            <span className="material-symbols-outlined">arrow_back_ios</span>
          </button>
          <h1 className="text-lg font-bold leading-tight tracking-tight text-center flex-1">Central de Ajuda</h1>
          <div className="w-10"></div>
        </header>

        <main className="flex-1 flex flex-col p-5 gap-6 text-left">
          <section className="flex flex-col gap-4 text-left">
            <h2 className="text-2xl font-bold text-text-main-light dark:text-text-main-dark leading-tight text-left">Como podemos ajudar?</h2>
            <div className="relative text-left">
              <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-text-sub-light dark:text-text-sub-dark">search</span>
              <input className="w-full pl-12 pr-4 py-4 bg-surface-light dark:bg-surface-dark border-divider-light dark:border-divider-dark rounded-2xl shadow-sm focus:ring-primary focus:border-primary transition-all text-base" placeholder="Busque por um assunto..." type="text"/>
            </div>
          </section>

          <section className="grid grid-cols-3 gap-3 text-center">
            <button className="flex flex-col items-center justify-center p-4 bg-surface-light dark:bg-surface-dark rounded-2xl border border-divider-light dark:border-divider-dark shadow-sm hover:border-primary transition-all">
              <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900/30 text-primary rounded-full flex items-center justify-center mb-2">
                <span className="material-symbols-outlined">person</span>
              </div>
              <span className="text-xs font-semibold">Conta</span>
            </button>
            <button className="flex flex-col items-center justify-center p-4 bg-surface-light dark:bg-surface-dark rounded-2xl border border-divider-light dark:border-divider-dark shadow-sm hover:border-primary transition-all">
              <div className="w-12 h-12 bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400 rounded-full flex items-center justify-center mb-2">
                <span className="material-symbols-outlined">payments</span>
              </div>
              <span className="text-xs font-semibold">Pagamento</span>
            </button>
            <button className="flex flex-col items-center justify-center p-4 bg-surface-light dark:bg-surface-dark rounded-2xl border border-divider-light dark:border-divider-dark shadow-sm hover:border-primary transition-all">
              <div className="w-12 h-12 bg-orange-100 dark:bg-orange-900/30 text-orange-600 dark:text-orange-400 rounded-full flex items-center justify-center mb-2">
                <span className="material-symbols-outlined">loyalty</span>
              </div>
              <span className="text-xs font-semibold">Benefícios</span>
            </button>
          </section>

          <div className="bg-primary/5 rounded-2xl p-5 flex flex-col items-center text-center gap-3 mt-4">
            <p className="text-sm text-text-sub-light dark:text-text-sub-dark text-center">Não encontrou o que precisava?</p>
            <button
              onClick={() => navigate('/new-ticket')}
              className="w-full bg-primary hover:bg-blue-700 text-white font-bold py-4 px-6 rounded-2xl shadow-md transition-all flex items-center justify-center gap-2"
            >
              <span className="material-symbols-outlined">headset_mic</span>
              Falar com Atendente
            </button>
          </div>
        </main>
      </div>
    </div>
  );
};

export default HelpCenter;
