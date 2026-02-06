import React from 'react';
import { useNavigate } from 'react-router-dom';

const DetailedEconomyPharmacy: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="bg-background-light dark:bg-background-dark font-display antialiased text-[#111418] min-h-screen flex flex-col overflow-x-hidden transition-colors duration-300">
      <header className="sticky top-0 z-50 bg-surface-light dark:bg-surface-slate border-b border-gray-100 dark:border-gray-800 px-4 py-3 flex items-center justify-between shadow-sm">
        <button onClick={() => navigate(-1)} aria-label="Voltar" className="flex items-center justify-center p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors text-slate-900 dark:text-white">
          <span className="material-symbols-outlined">arrow_back</span>
        </button>
        <div className="flex items-center gap-2">
          <div className="flex items-center justify-center w-8 h-8 rounded-full bg-primary-blue/10 text-primary-blue">
            <span className="material-symbols-outlined text-[20px]">local_pharmacy</span>
          </div>
          <h1 className="text-lg font-bold text-slate-900 dark:text-white tracking-tight">Farmácia</h1>
        </div>
        <button aria-label="Opções" className="flex items-center justify-center p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors text-slate-900 dark:text-white">
          <span className="material-symbols-outlined">more_vert</span>
        </button>
      </header>

      <main className="flex-1 flex flex-col w-full max-w-md mx-auto pb-6 text-left">
        <section className="p-4 text-left text-slate-900 dark:text-white">
          <div className="bg-surface-light dark:bg-surface-slate rounded-2xl p-6 shadow-soft border border-gray-100 dark:border-gray-700 relative overflow-hidden text-left">
            <div className="relative z-10 text-left">
              <div className="flex items-start justify-between mb-2 text-left">
                <p className="text-slate-500 dark:text-gray-400 text-sm font-medium text-left">Economia Total</p>
                <span className="material-symbols-outlined text-green-500">savings</span>
              </div>
              <div className="flex items-baseline gap-1 text-left">
                <span className="text-slate-500 dark:text-gray-400 text-lg font-medium text-left">R$</span>
                <h2 className="text-4xl font-bold tracking-tight text-left">124,50</h2>
              </div>
              <div className="mt-2 flex items-center gap-1.5 text-left">
                <span className="flex h-2 w-2 rounded-full bg-green-500"></span>
                <p className="text-xs text-slate-500 dark:text-gray-400 font-medium text-left">Nos últimos 6 meses</p>
              </div>
            </div>
          </div>
        </section>

        <section className="px-4 py-2 mb-2 text-left text-slate-900 dark:text-white">
          <div className="bg-surface-light dark:bg-surface-slate rounded-2xl p-5 shadow-soft border border-gray-100 dark:border-gray-700 text-left">
            <div className="flex items-center justify-between mb-4 text-left">
              <h3 className="text-base font-bold text-left">Sua evolução</h3>
              <div className="flex items-center gap-1 text-green-500 bg-green-500/10 px-2 py-0.5 rounded-lg text-left">
                <span className="material-symbols-outlined text-sm">trending_up</span>
                <span className="text-xs font-bold">+12%</span>
              </div>
            </div>
            <div className="relative h-40 w-full text-left">
              <svg className="w-full h-full overflow-visible" preserveAspectRatio="none" viewBox="0 0 100 50">
                <path d="M0,40 C10,40 10,35 20,32 C30,29 30,35 40,25 C50,15 50,20 60,18 C70,16 70,10 80,12 C90,14 90,5 100,5 L100,50 L0,50 Z" fill="rgba(19, 106, 236, 0.1)"></path>
                <path d="M0,40 C10,40 10,35 20,32 C30,29 30,35 40,25 C50,15 50,20 60,18 C70,16 70,10 80,12 C90,14 90,5 100,5" fill="none" stroke="#136aec" strokeWidth="2"></path>
              </svg>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
};

export default DetailedEconomyPharmacy;
