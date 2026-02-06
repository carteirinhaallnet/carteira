import React from 'react';
import { useNavigate } from 'react-router-dom';

const PaymentDeclined: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="bg-background-light dark:bg-background-dark min-h-screen flex flex-col items-center justify-center font-display antialiased text-slate-900 dark:text-white transition-colors duration-200">
      <div className="relative w-full max-w-md h-full min-h-screen flex flex-col bg-background-light dark:bg-background-dark shadow-2xl overflow-hidden text-center">
        <header className="flex items-center justify-between p-4 pt-6 bg-background-light dark:bg-background-dark z-10 text-center">
          <button onClick={() => navigate(-1)} className="p-2 rounded-full hover:bg-black/5 dark:hover:bg-white/10 transition-colors text-slate-900 dark:text-white">
            <span className="material-symbols-outlined">arrow_back</span>
          </button>
          <h1 className="text-lg font-bold tracking-tight text-center">Pagamento</h1>
          <div className="w-10 text-center"></div>
        </header>

        <main className="flex-1 flex flex-col items-center px-6 pt-4 pb-8 overflow-y-auto no-scrollbar text-center">
          <div className="mt-4 mb-8 relative text-center flex items-center justify-center">
            <div className="absolute inset-0 bg-red-100 dark:bg-red-900/20 rounded-full scale-150 opacity-50 animate-pulse text-center"></div>
            <div className="relative flex items-center justify-center w-24 h-24 bg-red-50 dark:bg-red-900/30 rounded-full border-4 border-white dark:border-background-dark shadow-sm text-center">
              <span className="material-symbols-outlined text-[48px] text-danger-text dark:text-red-400 font-bold font-variation-settings-fill">close</span>
            </div>
          </div>

          <div className="text-center w-full max-w-[320px] mb-8 text-center">
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-3 text-center">Pagamento Recusado</h2>
            <p className="text-slate-600 dark:text-slate-400 text-base leading-relaxed text-center">
              Não foi possível processar sua compra devido a <span className="font-bold text-slate-800 dark:text-slate-200">saldo insuficiente</span>.
            </p>
          </div>

          <div className="w-full bg-white dark:bg-surface-navy rounded-2xl p-5 shadow-sm border border-slate-200 dark:border-slate-700/50 mb-8 text-left">
            <div className="flex items-center gap-2 mb-4 text-left">
              <span className="material-symbols-outlined text-primary text-xl text-left">lightbulb</span>
              <h3 className="font-semibold text-slate-800 dark:text-slate-100 text-sm text-left">O que você pode fazer:</h3>
            </div>
            <ul className="space-y-3 text-left">
              <li className="flex items-start gap-3 text-left">
                <div className="bg-slate-100 dark:bg-slate-700/50 rounded-full p-1 mt-0.5 shrink-0 text-left">
                  <span className="material-symbols-outlined text-slate-500 dark:text-slate-400 text-[16px] text-left">credit_card</span>
                </div>
                <span className="text-sm text-slate-600 dark:text-slate-300 text-left">Tente usar um cartão diferente</span>
              </li>
            </ul>
          </div>

          <div className="w-full mt-auto space-y-3 text-center">
            <button onClick={() => navigate(-1)} className="w-full h-14 bg-primary hover:bg-blue-600 active:scale-[0.98] transition-all rounded-xl flex items-center justify-center gap-2 text-white font-bold text-base shadow-lg shadow-blue-500/20 text-center">
              <span className="material-symbols-outlined">refresh</span>
              <span>Tentar Novamente</span>
            </button>
            <button onClick={() => navigate('/payment-method')} className="w-full h-14 bg-transparent border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-gray-800 active:scale-[0.98] transition-all rounded-xl flex items-center justify-center gap-2 text-slate-700 dark:text-slate-200 font-bold text-base text-center">
              <span>Usar Outro Método</span>
            </button>
          </div>
        </main>
      </div>
    </div>
  );
};

export default PaymentDeclined;
