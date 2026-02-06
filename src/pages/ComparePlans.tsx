import React from 'react';
import { useNavigate } from 'react-router-dom';

const ComparePlans: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="bg-background-light dark:bg-background-dark font-display text-[#111418] dark:text-white flex flex-col min-h-screen overflow-x-hidden transition-colors duration-300">
      {/* Top App Bar */}
      <header className="sticky top-0 z-50 bg-white/90 dark:bg-[#101722]/90 backdrop-blur-md border-b border-gray-200 dark:border-gray-800">
        <div className="flex items-center p-4 justify-between h-16">
          <button
            onClick={() => navigate(-1)}
            className="text-[#111418] dark:text-white flex size-12 shrink-0 items-center justify-start cursor-pointer"
          >
            <span className="material-symbols-outlined text-2xl">arrow_back</span>
          </button>
          <h2 className="text-[#111418] dark:text-white text-lg font-bold leading-tight tracking-[-0.015em] flex-1 text-center pr-12">
            Comparar Planos
          </h2>
        </div>
      </header>

      <main className="flex-1 flex flex-col w-full max-w-md mx-auto relative pb-24">
        {/* Intro Section */}
        <div className="px-5 pt-6 pb-4 text-center">
          <h1 className="text-2xl font-bold tracking-tight mb-2 text-gray-900 dark:text-gray-50">Compare e escolha</h1>
          <p className="text-gray-500 dark:text-gray-400 text-sm leading-relaxed">
            Veja o que cada plano oferece e descubra o melhor custo-benefício para você e sua família.
          </p>
        </div>

        {/* Sticky Table Header */}
        <div className="sticky top-16 z-40 bg-background-light dark:bg-background-dark pt-2 pb-2 shadow-sm">
          <div className="grid grid-cols-[30%_1fr_1fr_1fr] px-2 gap-1 text-center items-end">
            <div className="pb-2 text-left pl-2 text-xs font-semibold text-gray-400 dark:text-gray-500 self-end uppercase">Recursos</div>
            {/* Basic Header */}
            <div className="flex flex-col items-center pb-2 rounded-t-lg">
              <span className="text-xs font-semibold text-gray-500 dark:text-gray-400 mb-1">Básico</span>
              <span className="text-sm font-bold text-gray-900 dark:text-white">R$ 19</span>
              <span className="text-[10px] text-gray-400">/mês</span>
            </div>
            {/* Plus Header (Highlighted) */}
            <div className="flex flex-col items-center pb-2 bg-white dark:bg-gray-800 rounded-t-xl border-t-2 border-primary-deep-blue shadow-sm relative pt-6 -mt-4">
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-primary-deep-blue text-white text-[9px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wide whitespace-nowrap shadow-sm">
                Popular
              </div>
              <span className="text-sm font-bold text-primary-deep-blue mb-0.5">Plus</span>
              <span className="text-base font-black text-gray-900 dark:text-white">R$ 29</span>
              <span className="text-[10px] text-gray-400">/mês</span>
            </div>
            {/* Black Header */}
            <div className="flex flex-col items-center pb-2 rounded-t-lg">
              <span className="text-xs font-semibold text-gray-500 dark:text-gray-400 mb-1">Black</span>
              <span className="text-sm font-bold text-gray-900 dark:text-white">R$ 49</span>
              <span className="text-[10px] text-gray-400">/mês</span>
            </div>
          </div>
        </div>

        {/* Comparison Table Body */}
        <div className="flex flex-col px-2 gap-[1px] bg-gray-200 dark:bg-gray-800 rounded-b-lg overflow-hidden border border-gray-200 dark:border-gray-800">
          {/* Row 1: Telemedicina */}
          <div className="grid grid-cols-[30%_1fr_1fr_1fr] bg-white dark:bg-surface-rich-green items-center py-3 min-h-[60px]">
            <div className="pl-3 text-xs font-medium text-gray-700 dark:text-gray-300 leading-tight">Telemedicina 24h</div>
            <div className="flex justify-center text-green-600 dark:text-green-500">
              <span className="material-symbols-outlined text-xl font-variation-settings-fill">check_circle</span>
            </div>
            <div className="flex justify-center text-primary-deep-blue bg-primary-deep-blue/5 dark:bg-primary-deep-blue/10 h-full items-center -my-3 py-3 w-full">
              <span className="material-symbols-outlined text-xl font-variation-settings-fill">check_circle</span>
            </div>
            <div className="flex justify-center text-green-600 dark:text-green-500">
              <span className="material-symbols-outlined text-xl font-variation-settings-fill">check_circle</span>
            </div>
          </div>
          {/* Row 2: Farmácia */}
          <div className="grid grid-cols-[30%_1fr_1fr_1fr] bg-gray-50 dark:bg-surface-deep-forest items-center py-3 min-h-[60px]">
            <div className="pl-3 text-xs font-medium text-gray-700 dark:text-gray-300 leading-tight text-left">Desconto Farmácia</div>
            <div className="flex justify-center text-xs font-bold text-gray-600 dark:text-gray-400">5%</div>
            <div className="flex justify-center text-xs font-bold text-primary-deep-blue bg-primary-deep-blue/5 dark:bg-primary-deep-blue/10 h-full items-center -my-3 py-3 w-full border-l border-r border-transparent dark:border-gray-700/30">15%</div>
            <div className="flex justify-center text-xs font-bold text-gray-900 dark:text-white">30%</div>
          </div>
          {/* Row 3: Cinema */}
          <div className="grid grid-cols-[30%_1fr_1fr_1fr] bg-white dark:bg-surface-rich-green items-center py-3 min-h-[60px]">
            <div className="pl-3 text-xs font-medium text-gray-700 dark:text-gray-300 leading-tight text-left">Cinema</div>
            <div className="flex justify-center text-gray-300 dark:text-gray-600">
              <span className="material-symbols-outlined text-xl">close</span>
            </div>
            <div className="flex justify-center flex-col items-center bg-primary-deep-blue/5 dark:bg-primary-deep-blue/10 h-full -my-3 py-3 w-full">
              <span className="text-xs font-bold text-primary-deep-blue">50% OFF</span>
              <span className="text-[9px] text-gray-500 dark:text-gray-400">1x mês</span>
            </div>
            <div className="flex justify-center flex-col items-center">
              <span className="text-xs font-bold text-gray-900 dark:text-white">100% OFF</span>
              <span className="text-[9px] text-gray-500 dark:text-gray-400">1x mês</span>
            </div>
          </div>
        </div>

        {/* Trust Indicators */}
        <div className="px-6 py-6 text-center">
          <p className="text-xs text-gray-400 dark:text-gray-500 flex items-center justify-center gap-1">
            <span className="material-symbols-outlined text-sm">lock</span>
            Pagamento 100% seguro. Cancele quando quiser.
          </p>
        </div>
      </main>

      {/* Footer CTA */}
      <footer className="fixed bottom-0 w-full z-50 bg-white dark:bg-[#101722] border-t border-gray-200 dark:border-gray-800 p-4 pb-8">
        <div className="max-w-md mx-auto flex flex-col gap-2">
          <button
            onClick={() => navigate('/select-plan')}
            className="flex w-full cursor-pointer items-center justify-center rounded-xl h-14 px-5 bg-primary-deep-blue hover:bg-blue-600 active:bg-blue-700 transition-colors shadow-lg shadow-blue-500/20 group"
          >
            <span className="text-white text-base font-bold tracking-wide mr-2">Assinar Plano Plus</span>
            <span className="material-symbols-outlined text-white group-hover:translate-x-1 transition-transform">arrow_forward</span>
          </button>
        </div>
      </footer>
    </div>
  );
};

export default ComparePlans;
