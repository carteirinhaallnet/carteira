import React from 'react';
import { useNavigate } from 'react-router-dom';

const LimitUsageDetails: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="bg-background-light dark:bg-background-dark font-display text-text-main-light dark:text-text-main-dark transition-colors duration-200 min-h-screen">
      <div className="relative flex min-h-screen w-full flex-col overflow-x-hidden max-w-md mx-auto bg-background-light dark:bg-background-dark">
        <header className="flex items-center justify-between p-4 bg-surface-light dark:bg-surface-dark shadow-sm z-10 sticky top-0">
          <button onClick={() => navigate(-1)} className="flex items-center justify-center p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors text-text-main-light dark:text-text-main-dark">
            <span className="material-symbols-outlined">arrow_back</span>
          </button>
          <h1 className="text-lg font-bold leading-tight tracking-tight text-center flex-1">Telemedicina</h1>
          <div className="w-10"></div>
        </header>

        <main className="flex-1 flex flex-col p-4 gap-6 text-left">
          <section className="bg-surface-light dark:bg-surface-dark rounded-2xl shadow-sm border border-divider-light dark:border-divider-dark p-6 text-left">
            <div className="flex flex-col gap-4 text-left">
              <div className="flex items-center justify-between text-left">
                <h2 className="text-base font-bold text-slate-900 dark:text-white">Uso do Limite Mensal</h2>
                <span className="text-xs font-medium text-primary bg-primary/10 px-2 py-1 rounded-full">Ativo</span>
              </div>
              <div className="flex flex-col gap-2 text-left">
                <div className="flex items-end justify-between text-sm font-semibold text-left">
                  <span className="text-text-sub-light dark:text-text-sub-dark text-left">Slots Utilizados</span>
                  <span className="text-2xl font-bold text-primary text-right">1 <span className="text-sm font-normal text-text-sub-light">/ 3</span></span>
                </div>
                <div className="w-full h-3 bg-gray-100 dark:bg-gray-700 rounded-full overflow-hidden text-left">
                  <div className="h-full bg-primary rounded-full" style={{ width: '33.33%' }}></div>
                </div>
              </div>
            </div>
          </section>
        </main>

        <footer className="p-4 bg-surface-light dark:bg-surface-dark border-t border-divider-light dark:border-divider-dark sticky bottom-0 text-center">
          <button
            onClick={() => navigate('/telemedicine')}
            className="w-full bg-primary hover:bg-blue-700 text-white font-bold py-4 rounded-xl shadow-lg flex items-center justify-center gap-2"
          >
            <span className="material-symbols-outlined text-[24px]">add_circle</span>
            Agendar Nova Consulta
          </button>
        </footer>
      </div>
    </div>
  );
};

export default LimitUsageDetails;
