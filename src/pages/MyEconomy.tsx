import React from 'react';
import { useNavigate } from 'react-router-dom';

const MyEconomy: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="bg-background-light dark:bg-background-dark font-display text-slate-900 dark:text-white antialiased transition-colors duration-200">
      <div className="mx-auto max-w-md min-h-screen flex flex-col relative pb-24">
        {/* Header */}
        <header className="flex items-center justify-between p-4 sticky top-0 z-10 bg-background-light/90 dark:bg-background-dark/90 backdrop-blur-md">
          <button
            onClick={() => navigate(-1)}
            className="p-2 rounded-full hover:bg-black/5 dark:hover:bg-white/10 transition-colors"
          >
            <span className="material-symbols-outlined text-slate-800 dark:text-white">arrow_back</span>
          </button>
          <h1 className="text-lg font-bold text-center flex-1">Minha Economia</h1>
          <button className="p-2 rounded-full hover:bg-black/5 dark:hover:bg-white/10 transition-colors text-slate-800 dark:text-white">
            <span className="material-symbols-outlined">more_vert</span>
          </button>
        </header>

        <main className="flex flex-col gap-6 px-4 pt-2 text-left">
          {/* Hero Savings Card */}
          <div className="relative w-full rounded-2xl overflow-hidden shadow-lg group text-left">
            <div className="absolute inset-0 bg-gradient-to-br from-primary-green to-primary-dark"></div>
            <div className="relative p-6 flex flex-col gap-2 text-left">
              <div className="flex items-center justify-between">
                <p className="text-slate-900/80 font-medium text-sm uppercase tracking-wider text-left">Economia Total</p>
                <span className="material-symbols-outlined text-slate-900/60">savings</span>
              </div>
              <div className="flex flex-col mt-2 text-left">
                <h2 className="text-4xl font-bold text-slate-900 tracking-tight text-left">R$ 1.247</h2>
                <p className="text-slate-900/80 font-medium mt-1 text-left">economizados este ano</p>
              </div>
            </div>
          </div>

          {/* Bar Chart Section */}
          <div className="bg-surface-light dark:bg-surface-forest rounded-2xl p-5 shadow-sm border border-slate-100 dark:border-slate-800 text-left">
            <div className="flex justify-between items-end mb-6 text-left">
              <div className="text-left">
                <h3 className="text-base font-semibold text-left">Histórico semestral</h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 text-left">Últimos 6 meses</p>
              </div>
              <div className="text-right">
                <p className="text-primary-green font-bold text-lg">+R$ 450</p>
                <p className="text-[10px] text-slate-400 uppercase font-bold tracking-wider">Mês Atual</p>
              </div>
            </div>
            <div className="h-40 w-full flex items-end justify-between gap-2 px-2">
              {[1, 2, 3, 4, 5, 6].map((i) => (
                <div key={i} className="flex flex-col items-center gap-2 flex-1 group cursor-pointer">
                  <div className="w-full bg-slate-100 dark:bg-slate-700 rounded-t-md relative h-32 flex items-end overflow-hidden">
                    <div className={`w-full bg-primary-green transition-all rounded-t-md ${i === 6 ? 'h-[85%] shadow-[0_0_15px_rgba(19,236,91,0.3)]' : 'h-[40%] opacity-30 group-hover:opacity-50'}`}></div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <button
            onClick={() => navigate('/economy-report')}
            className="w-full py-4 px-6 rounded-xl border-2 border-primary-green text-slate-900 dark:text-white font-bold hover:bg-primary-green/10 transition-colors flex items-center justify-center gap-2 mb-6"
          >
            <span className="material-symbols-outlined">download</span>
            Baixar Relatório Completo
          </button>
        </main>

        {/* Bottom Nav */}
        <nav className="fixed bottom-0 w-full max-w-md bg-white dark:bg-surface-deep-forest border-t border-slate-200 dark:border-slate-800 pb-safe pt-2 px-6 flex justify-between items-center z-20 transition-colors">
          <button onClick={() => navigate('/home')} className="flex flex-col items-center gap-1 p-2 text-slate-400 hover:text-primary transition-colors">
            <span className="material-symbols-outlined">home</span>
            <span className="text-[10px] font-medium">Início</span>
          </button>
          <button className="flex flex-col items-center gap-1 p-2 text-primary">
            <span className="material-symbols-outlined font-variation-settings-fill">account_balance_wallet</span>
            <span className="text-[10px] font-medium">Economia</span>
          </button>
          <button onClick={() => navigate('/profile')} className="flex flex-col items-center gap-1 p-2 text-slate-400 hover:text-primary transition-colors">
            <span className="material-symbols-outlined">person</span>
            <span className="text-[10px] font-medium">Perfil</span>
          </button>
        </nav>
      </div>
    </div>
  );
};

export default MyEconomy;
