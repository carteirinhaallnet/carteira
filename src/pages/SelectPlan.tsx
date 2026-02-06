import React from 'react';
import { useNavigate } from 'react-router-dom';

const SelectPlan: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="bg-background-light dark:bg-background-dark text-slate-900 dark:text-white antialiased flex flex-col min-h-screen relative overflow-x-hidden transition-colors duration-300">
      {/* Sticky Header */}
      <header className="sticky top-0 z-50 bg-background-light/95 dark:bg-background-dark/95 backdrop-blur-md border-b border-slate-200 dark:border-slate-800 transition-colors duration-300">
        <div className="flex items-center justify-between p-4 h-16">
          <button
            onClick={() => navigate(-1)}
            className="flex items-center justify-center w-10 h-10 rounded-full hover:bg-slate-200 dark:hover:bg-slate-800 transition-colors text-slate-900 dark:text-white"
          >
            <span className="material-symbols-outlined text-2xl">arrow_back</span>
          </button>
          <h1 className="text-base font-bold tracking-tight text-center flex-1 pr-10">Escolha seu plano</h1>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 flex flex-col w-full max-w-md mx-auto pb-24">
        {/* Headlines */}
        <div className="px-5 pt-6 pb-4 text-center">
          <h2 className="text-2xl font-bold leading-tight mb-2">Planos que cabem no bolso</h2>
          <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed">
            Descontos exclusivos e saúde para toda a família com a confiança CÍRCULO.
          </p>
        </div>

        {/* Horizontal Scroll Cards */}
        <div className="flex overflow-x-auto snap-x snap-mandatory gap-4 px-5 py-6 no-scrollbar w-full">
          {/* Card 1: Básico */}
          <div className="flex-none w-[85%] snap-center flex flex-col bg-white dark:bg-surface-slate border border-slate-200 dark:border-slate-700 rounded-2xl p-6 shadow-sm transition-transform duration-300 hover:scale-[1.02]">
            <div className="mb-4">
              <h3 className="text-slate-500 dark:text-slate-400 font-semibold text-sm uppercase tracking-wider mb-1 text-left">Básico</h3>
              <div className="flex items-baseline gap-1">
                <span className="text-3xl font-black text-slate-900 dark:text-white">R$ 9,90</span>
                <span className="text-slate-500 dark:text-slate-400 font-medium">/mês</span>
              </div>
            </div>
            <div className="h-px w-full bg-slate-100 dark:bg-slate-700 mb-5"></div>
            <ul className="flex flex-col gap-3 mb-6 flex-1 text-left">
              <li className="flex items-start gap-3 text-sm text-slate-700 dark:text-slate-300">
                <span className="material-symbols-outlined text-primary-deep-blue text-[20px] shrink-0 font-variation-settings-fill">check_circle</span>
                <span>Descontos em farmácias</span>
              </li>
              <li className="flex items-start gap-3 text-sm text-slate-700 dark:text-slate-300">
                <span className="material-symbols-outlined text-primary-deep-blue text-[20px] shrink-0 font-variation-settings-fill">check_circle</span>
                <span>Carteirinha Digital</span>
              </li>
            </ul>
            <button className="w-full py-3 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-white font-bold text-sm hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors">
              Ver detalhes
            </button>
          </div>

          {/* Card 2: Plus (Highlighted) */}
          <div className="flex-none w-[85%] snap-center relative flex flex-col bg-white dark:bg-surface-dark-highlight border-2 border-primary-deep-blue rounded-2xl p-6 shadow-lg shadow-primary-deep-blue/10 transform scale-[1.02]">
            <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-primary-deep-blue text-white text-xs font-bold px-4 py-1.5 rounded-full shadow-md whitespace-nowrap tracking-wide">
              MAIS VENDIDO
            </div>
            <div className="mb-4 mt-2">
              <h3 className="text-primary-deep-blue font-bold text-sm uppercase tracking-wider mb-1 text-left">Plus</h3>
              <div className="flex items-baseline gap-1">
                <span className="text-4xl font-black text-slate-900 dark:text-white">R$ 24,90</span>
                <span className="text-slate-500 dark:text-slate-300 font-medium">/mês</span>
              </div>
            </div>
            <div className="h-px w-full bg-primary-deep-blue/20 mb-5"></div>
            <ul className="flex flex-col gap-3 mb-6 flex-1 text-left">
              <li className="flex items-start gap-3 text-sm font-medium text-slate-800 dark:text-white">
                <span className="material-symbols-outlined text-primary-deep-blue text-[20px] shrink-0 font-variation-settings-fill">check_circle</span>
                <span>Tudo do Básico</span>
              </li>
              <li className="flex items-start gap-3 text-sm font-medium text-slate-800 dark:text-white">
                <span className="material-symbols-outlined text-primary-deep-blue text-[20px] shrink-0 font-variation-settings-fill">check_circle</span>
                <span>Telemedicina Grátis</span>
              </li>
            </ul>
            <button
              onClick={() => navigate('/payment-method')}
              className="w-full py-3 rounded-lg bg-primary-deep-blue text-white font-bold text-sm hover:bg-blue-600 transition-colors shadow-md shadow-blue-500/20"
            >
              Selecionar Plus
            </button>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="flex justify-center gap-2 mt-2">
          <div className="w-2 h-2 rounded-full bg-slate-300 dark:bg-slate-700"></div>
          <div className="w-6 h-2 rounded-full bg-primary-deep-blue"></div>
          <div className="w-2 h-2 rounded-full bg-slate-300 dark:bg-slate-700"></div>
        </div>
      </main>

      {/* Fixed Bottom Bar */}
      <div className="fixed bottom-0 left-0 w-full bg-background-light/90 dark:bg-background-dark/95 backdrop-blur-lg border-t border-slate-200 dark:border-slate-800 p-4 pb-8 z-40">
        <div className="max-w-md mx-auto flex flex-col gap-3">
          <button
            onClick={() => navigate('/payment-method')}
            className="w-full bg-primary-deep-blue hover:bg-blue-600 text-white text-base font-bold h-12 rounded-xl shadow-lg shadow-blue-600/20 transition-all active:scale-[0.98] flex items-center justify-center gap-2 group"
          >
            <span>Continuar</span>
            <span className="material-symbols-outlined text-xl group-hover:translate-x-1 transition-transform">arrow_forward</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default SelectPlan;
