import React from 'react';
import { useNavigate } from 'react-router-dom';

const ReactivateSubscription: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="bg-background-light dark:bg-background-dark font-display text-[#111813] dark:text-gray-100 antialiased selection:bg-primary-green selection:text-background-dark flex justify-center w-full min-h-screen transition-colors duration-300">
      <div className="relative flex h-full min-h-screen w-full max-w-md flex-col overflow-hidden bg-background-light dark:bg-background-dark shadow-2xl">
        {/* Header */}
        <header className="flex items-center justify-between p-4 sticky top-0 z-20 bg-background-light/80 dark:bg-background-dark/80 backdrop-blur-md">
          <button
            onClick={() => navigate(-1)}
            className="flex size-10 items-center justify-center rounded-full hover:bg-black/5 dark:hover:bg-white/10 transition-colors text-[#111813] dark:text-white"
          >
            <span className="material-symbols-outlined text-[24px]">arrow_back</span>
          </button>
          <h2 className="text-lg font-bold leading-tight tracking-tight flex-1 text-center pr-10">Reativar Assinatura</h2>
        </header>

        {/* Main Content Area */}
        <main className="flex-1 overflow-y-auto no-scrollbar pb-32">
          {/* Hero Section */}
          <div className="relative flex flex-col items-center justify-center pt-8 pb-6 px-4">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 bg-primary-green/20 rounded-full blur-3xl dark:bg-primary-green/10"></div>
            <div className="relative z-10 bg-white dark:bg-surface-rich-green rounded-full p-1 shadow-lg shadow-primary-green/20 mb-6 ring-4 ring-primary-green/10">
              <span className="material-symbols-outlined text-[80px] text-primary-green" style={{ fontVariationSettings: "'FILL' 1" }}>play_circle</span>
            </div>
            <h1 className="text-3xl font-extrabold text-center leading-tight mb-2 px-6">
              Bem-vindo de volta!
            </h1>
            <p className="text-center text-gray-500 dark:text-gray-400 text-base font-medium px-8 leading-relaxed">
              Sentimos sua falta. Aproveite todos os benefícios do <span className="text-primary-green font-bold">Clube CÍRCULO</span> novamente.
            </p>
          </div>

          {/* Plan Summary Card */}
          <div className="px-5 mt-4 text-left">
            <div className="bg-surface-light dark:bg-surface-rich-green rounded-2xl p-6 shadow-sm border border-gray-100 dark:border-gray-800 relative overflow-hidden">
              <div className="absolute top-0 left-0 w-1 h-full bg-primary-green"></div>
              <div className="flex justify-between items-start mb-4">
                <div>
                  <p className="text-sm font-bold text-primary-green uppercase tracking-wider mb-1">Seu Plano</p>
                  <h3 className="text-xl font-bold text-[#111813] dark:text-white text-left">CÍRCULO Premium</h3>
                </div>
                <div className="bg-primary-green/10 text-primary-dark dark:text-primary-green font-bold px-3 py-1 rounded-full text-xs">
                  Mensal
                </div>
              </div>
              {/* Benefits List */}
              <ul className="space-y-3 mb-6">
                <li className="flex items-center gap-3">
                  <div className="bg-green-100 dark:bg-green-900/30 p-1 rounded-full flex items-center justify-center shrink-0">
                    <span className="material-symbols-outlined text-primary-green text-[18px]" style={{ fontVariationSettings: "'wght' 600" }}>check</span>
                  </div>
                  <span className="text-gray-600 dark:text-gray-300 font-medium text-sm">Descontos de até 30% em farmácias</span>
                </li>
                <li className="flex items-center gap-3">
                  <div className="bg-green-100 dark:bg-green-900/30 p-1 rounded-full flex items-center justify-center shrink-0">
                    <span className="material-symbols-outlined text-primary-green text-[18px]" style={{ fontVariationSettings: "'wght' 600" }}>check</span>
                  </div>
                  <span className="text-gray-600 dark:text-gray-300 font-medium text-sm text-left">Telemedicina grátis 24h</span>
                </li>
              </ul>
              <div className="h-px w-full bg-gray-100 dark:bg-gray-700 mb-4"></div>
              <div className="flex items-baseline justify-between">
                <span className="text-gray-500 dark:text-gray-400 font-medium">Total a pagar</span>
                <div className="text-right">
                  <span className="text-2xl font-bold text-[#111813] dark:text-white">R$ 24,90</span>
                  <span className="text-sm text-gray-400 font-medium">/ mês</span>
                </div>
              </div>
            </div>
          </div>
        </main>

        {/* Sticky Footer CTA */}
        <div className="fixed bottom-0 w-full max-w-md bg-white/90 dark:bg-background-dark/90 backdrop-blur-lg border-t border-gray-100 dark:border-gray-800 p-5 pb-8 z-30">
          <button
            onClick={() => navigate('/home')}
            className="w-full bg-primary-green hover:bg-[#0fd652] active:scale-[0.98] transition-all duration-200 text-[#102216] font-extrabold text-lg py-4 rounded-xl shadow-lg shadow-primary-green/25 flex items-center justify-center gap-2 group"
          >
            <span>Reativar e Pagar R$ 24,90</span>
            <span className="material-symbols-outlined text-[24px] group-hover:translate-x-1 transition-transform">arrow_forward</span>
          </button>
          <p className="text-center text-xs text-gray-400 dark:text-gray-500 mt-4 font-medium">
            Renovação automática mensal. Cancele quando quiser nas configurações.
          </p>
        </div>
      </div>
    </div>
  );
};

export default ReactivateSubscription;
