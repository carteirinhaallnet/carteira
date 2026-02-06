import React from 'react';
import { useNavigate } from 'react-router-dom';

const MyLimits: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="bg-background-light dark:bg-background-dark font-display text-text-main-light dark:text-text-main-dark transition-colors duration-200 min-h-screen">
      <div className="relative flex min-h-screen w-full flex-col overflow-x-hidden max-w-md mx-auto bg-background-light dark:bg-background-dark pb-10">
        <header className="flex items-center justify-between px-4 py-6 bg-surface-light dark:bg-surface-dark shadow-sm z-10 sticky top-0">
          <button onClick={() => navigate(-1)} className="flex items-center justify-center p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors text-text-main-light dark:text-text-main-dark">
            <span className="material-symbols-outlined">arrow_back</span>
          </button>
          <h1 className="text-xl font-bold leading-tight tracking-tight text-center flex-1 text-slate-900 dark:text-white">Meus Limites</h1>
          <div className="w-10"></div>
        </header>

        <main className="flex-1 flex flex-col p-4 gap-6 text-left">
          <div className="bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800/50 rounded-xl p-4 flex gap-3 items-start text-left">
            <span className="material-symbols-outlined text-warning shrink-0 text-left">warning</span>
            <div className="flex flex-col gap-1 text-left">
              <p className="text-sm font-bold text-amber-900 dark:text-amber-100 text-left">Atenção ao uso!</p>
              <p className="text-xs text-amber-800 dark:text-amber-200 leading-relaxed text-left">Você atingiu mais de 80% do seu limite de Telemedicina este mês.</p>
            </div>
          </div>

          <div className="flex flex-col gap-4 text-left">
            <div
              onClick={() => navigate('/limit-usage-details/telemedicine')}
              className="bg-surface-light dark:bg-surface-dark p-5 rounded-2xl shadow-sm border border-divider-light dark:border-divider-dark cursor-pointer text-left"
            >
              <div className="flex items-center justify-between mb-4 text-left">
                <div className="flex items-center gap-3 text-left">
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                    <span className="material-symbols-outlined">medical_services</span>
                  </div>
                  <div className="text-left text-slate-900 dark:text-white">
                    <h3 className="font-bold text-base leading-tight text-left">Telemedicina</h3>
                    <p className="text-xs text-text-sub-light dark:text-text-sub-dark text-left">Consultas online 24h</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-lg font-bold text-danger leading-tight">4/5</p>
                  <p className="text-[10px] uppercase tracking-wider text-text-sub-light dark:text-text-sub-dark">Usado</p>
                </div>
              </div>
              <div className="h-2 w-full bg-gray-100 dark:bg-gray-700 rounded-full overflow-hidden text-left">
                <div className="h-full bg-danger rounded-full" style={{ width: '80%' }}></div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default MyLimits;
