import React from 'react';
import { useNavigate } from 'react-router-dom';

const EconomyReport: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="bg-background-light dark:bg-background-dark font-display text-slate-900 dark:text-white flex flex-col min-h-screen selection:bg-primary selection:text-white overflow-x-hidden transition-colors duration-300">
      <header className="sticky top-0 z-20 bg-background-light/95 dark:bg-background-dark/95 backdrop-blur-sm border-b border-slate-200 dark:border-slate-800 transition-colors duration-300">
        <div className="flex items-center justify-between p-4 h-16 max-w-md mx-auto w-full">
          <button onClick={() => navigate(-1)} aria-label="Voltar" className="flex items-center justify-center size-10 rounded-full hover:bg-slate-200 dark:hover:bg-slate-800 transition-colors">
            <span className="material-symbols-outlined text-slate-900 dark:text-white">arrow_back</span>
          </button>
          <h1 className="text-lg font-bold text-center flex-1 pr-10">Relatório de Economia</h1>
        </div>
      </header>

      <main className="flex-1 flex flex-col pb-32 max-w-md mx-auto w-full text-left">
        <div className="pt-4 pb-6 overflow-x-auto no-scrollbar text-center">
          <div className="flex items-center justify-center gap-3 px-4 min-w-max text-center">
            <button className="flex h-9 items-center px-5 rounded-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-500 dark:text-slate-400 text-sm font-medium transition-all hover:border-primary">Setembro</button>
            <button className="flex h-9 items-center px-6 rounded-full bg-primary-deep-blue text-white shadow-md text-sm font-bold transition-transform active:scale-95">Outubro 2023</button>
            <button className="flex h-9 items-center px-5 rounded-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-500 dark:text-slate-400 text-sm font-medium transition-all hover:border-primary">Novembro</button>
          </div>
        </div>

        <div className="px-4 mb-8 text-left">
          <div className="bg-primary-deep-blue rounded-2xl p-6 text-white shadow-xl relative overflow-hidden group text-left">
            <div className="absolute top-0 right-0 -mt-8 -mr-8 w-48 h-48 bg-white/10 rounded-full blur-2xl"></div>
            <div className="relative z-10 text-left">
              <div className="flex items-center gap-2 mb-1 opacity-90 text-left">
                <span className="material-symbols-outlined text-[20px]">savings</span>
                <p className="text-sm font-medium text-left">Total economizado</p>
              </div>
              <h2 className="text-4xl font-extrabold tracking-tight mb-2 text-left">R$ 150,00</h2>
              <div className="flex items-start gap-3 mt-4 bg-white/20 dark:bg-black/20 rounded-xl p-3 backdrop-blur-sm border border-white/10 text-left">
                <div className="bg-white text-primary rounded-full p-1.5 shrink-0 flex items-center justify-center">
                  <span className="material-symbols-outlined text-[18px]">lightbulb</span>
                </div>
                <div className="text-left">
                  <p className="text-sm font-medium leading-snug text-left">Isso paga uma conta de luz!</p>
                  <p className="text-xs opacity-80 mt-0.5 text-left">Baseado na média nacional.</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="px-4 mb-8 text-left">
          <h3 className="text-lg font-bold mb-4 px-1 flex items-center gap-2 text-left">
            <span className="material-symbols-outlined text-primary-deep-blue">pie_chart</span>
            Por Categoria
          </h3>
          <div className="grid grid-cols-2 gap-3 text-left">
            <div className="bg-white dark:bg-slate-800 p-4 rounded-xl border border-slate-100 dark:border-slate-700 shadow-sm flex flex-col justify-between h-28 relative overflow-hidden text-left">
              <div className="relative z-10 text-left">
                <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider text-left">Saúde</span>
                <p className="text-2xl font-bold text-slate-900 dark:text-white mt-1 text-left">R$ 67,50</p>
              </div>
              <div className="w-full bg-slate-100 dark:bg-slate-700 h-1.5 rounded-full mt-2 relative z-10">
                <div className="bg-emerald-500 h-1.5 rounded-full" style={{ width: '45%' }}></div>
              </div>
            </div>
          </div>
        </div>
      </main>

      <footer className="fixed bottom-0 left-0 right-0 bg-white dark:bg-background-dark border-t border-slate-200 dark:border-slate-800 p-5 shadow-[0_-4px_20px_-5px_rgba(0,0,0,0.1)] z-30 transition-colors">
        <div className="flex flex-col gap-3 max-w-md mx-auto text-center">
          <button className="w-full bg-primary-deep-blue hover:bg-blue-700 text-white font-bold py-3.5 px-6 rounded-xl flex items-center justify-center gap-2 shadow-lg transition-all active:scale-[0.98]">
            <span className="material-symbols-outlined">download</span>
            Baixar PDF Completo
          </button>
        </div>
      </footer>
    </div>
  );
};

export default EconomyReport;
