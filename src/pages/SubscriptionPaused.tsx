import React from 'react';
import { useNavigate } from 'react-router-dom';

const SubscriptionPaused: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="bg-background-light dark:bg-background-dark font-display text-[#111418] dark:text-white antialiased overflow-x-hidden transition-colors duration-200 min-h-screen">
      <div className="relative flex flex-col min-h-screen w-full max-w-md mx-auto bg-white dark:bg-[#101722] shadow-2xl overflow-hidden">
        <main className="flex-1 flex flex-col px-6 pt-10 pb-24 overflow-y-auto text-center">
          <div className="flex flex-col items-center justify-center text-center mb-10 text-center">
            <div className="mb-6 relative text-center flex items-center justify-center">
              <div className="absolute inset-0 bg-orange-100 dark:bg-orange-900/20 rounded-full blur-xl transform scale-150 text-center"></div>
              <span className="material-symbols-outlined text-orange-500 relative z-10" style={{ fontSize: '88px' }}>pause_circle</span>
            </div>
            <h1 className="text-[#111418] dark:text-white text-2xl font-bold leading-tight tracking-tight mb-3 text-center">
              Sua assinatura está pausada
            </h1>
            <p className="text-[#617189] dark:text-gray-400 text-base font-normal leading-relaxed max-w-[280px] text-center">
              Esperamos ver você de volta em breve para continuar aproveitando.
            </p>
          </div>

          <div className="w-full mb-8 text-center">
            <div className="flex flex-col items-center gap-2 rounded-2xl p-6 bg-[#f0f2f4] dark:bg-[#1e2732] border border-transparent dark:border-gray-800 shadow-sm relative overflow-hidden group text-center">
              <p className="text-[#617189] dark:text-gray-400 text-sm font-medium uppercase tracking-wider text-center z-10">
                Você está deixando de economizar
              </p>
              <p className="text-[#111418] dark:text-white tracking-tight text-4xl font-bold leading-tight z-10 mt-1 text-center">
                ~R$ 103<span className="text-xl text-[#617189] dark:text-gray-500 font-normal">/mês</span>
              </p>
            </div>
          </div>
        </main>

        <footer className="absolute bottom-0 left-0 w-full p-6 bg-white dark:bg-[#101722] border-t border-gray-100 dark:border-gray-800 shadow-[0_-4px_20px_rgba(0,0,0,0.05)] z-20 text-center">
          <button
            onClick={() => navigate('/reactivate-subscription')}
            className="w-full flex items-center justify-center gap-2 bg-primary hover:bg-blue-700 active:scale-[0.98] transition-all text-white text-base font-bold h-14 rounded-xl shadow-lg"
          >
            <span>Reativar Agora</span>
            <span className="material-symbols-outlined text-xl">arrow_forward</span>
          </button>
        </footer>
      </div>
    </div>
  );
};

export default SubscriptionPaused;
