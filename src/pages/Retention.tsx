import React from 'react';
import { useNavigate } from 'react-router-dom';

const Retention: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="font-display bg-background-light dark:bg-background-dark text-text-main-light dark:text-text-main-dark min-h-screen flex flex-col antialiased transition-colors duration-300">
      {/* Top App Bar */}
      <div className="sticky top-0 z-50 bg-background-light/95 dark:bg-background-dark/95 backdrop-blur-md px-4 py-3 border-b border-black/5 dark:border-white/5">
        <div className="flex items-center justify-between max-w-md mx-auto">
          <button
            onClick={() => navigate(-1)}
            className="flex items-center justify-center p-2 -ml-2 rounded-full hover:bg-black/5 dark:hover:bg-white/10 transition-colors"
          >
            <span className="material-symbols-outlined text-text-main-light dark:text-text-main-dark">arrow_back</span>
          </button>
          <h1 className="text-lg font-bold tracking-tight text-center flex-1 pr-8 text-text-main-light dark:text-text-main-dark">Sua Assinatura</h1>
        </div>
      </div>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col px-5 pb-8 overflow-y-auto w-full max-w-md mx-auto">
        {/* Persuasion Header */}
        <div className="pt-6 pb-2 text-center">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-yellow-100 dark:bg-yellow-900/30 mb-4 text-yellow-600 dark:text-yellow-400">
            <span className="material-symbols-outlined text-[32px] font-variation-settings-fill">savings</span>
          </div>
          <h2 className="text-2xl font-extrabold leading-tight mb-2">Espere! Veja quanto você já economizou</h2>
          <p className="text-text-sub-light dark:text-text-sub-dark text-sm leading-relaxed max-w-[280px] mx-auto">
            Ao fazer parte do Círculo, você garante vantagens que fazem diferença no seu bolso todo mês.
          </p>
        </div>

        {/* Economy Highlight Card */}
        <div className="mt-6 text-left">
          <div className="bg-gradient-to-br from-[#102216] to-[#1a3825] dark:from-[#1a3324] dark:to-[#254230] rounded-2xl p-6 text-white shadow-xl relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-32 h-32 bg-primary-green/10 rounded-full blur-2xl -mr-10 -mt-10"></div>
            <div className="absolute bottom-0 left-0 w-24 h-24 bg-primary-green/5 rounded-full blur-xl -ml-6 -mb-6"></div>
            <div className="relative z-10">
              <p className="text-white/70 font-medium text-sm uppercase tracking-wider mb-1">Total Economizado</p>
              <div className="flex items-baseline gap-1">
                <span className="text-4xl font-extrabold tracking-tight text-primary-green text-left">R$ 1.200,00</span>
              </div>
              <div className="mt-4 pt-4 border-t border-white/10 flex items-center gap-2 text-sm text-white/80">
                <span className="material-symbols-outlined text-primary-green text-[18px]">trending_up</span>
                <span>Isso é mais que o valor da anuidade!</span>
              </div>
            </div>
          </div>
        </div>

        {/* Loss Aversion Section */}
        <div className="mt-8 text-center">
          <p className="text-text-main-light dark:text-text-main-dark font-semibold text-base mb-4">
            Se cancelar agora, você perderá benefícios em:
          </p>
          <div className="grid grid-cols-2 gap-3 text-left">
            <div className="bg-white dark:bg-surface-rich-green p-3 rounded-xl shadow-sm border border-black/5 dark:border-white/5 flex flex-col items-center text-center gap-2">
              <div className="w-12 h-12 rounded-lg bg-gray-100 dark:bg-gray-800 flex items-center justify-center p-1 overflow-hidden">
                <img alt="Logo Drogasil" className="w-full h-full object-contain" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDJ5vFIkUYnH7NI_QKnFyxLIgVnEP-G2fd5Do1jvV4uxkA3KafCYkzehkyovOCL3YKHZfrN3yPD8_XIYyheLR1cGa20mlLcoQvP8IodvzxKpNewFDLIQzttutCZ2UZ4QMDBkWNT8Y-RRsc8pVo_GEFKa0YreFSJoZrs5VidlEUnF9dxPdsrsSNzPbCy5z57cqldWImh65DgDBixJ1T50iWjxWSuUoiDi20MYx1kisVakDA8t2XuR5HlnNw2Ao6jDMklZJ357l0Ioq8"/>
              </div>
              <div>
                <p className="font-bold text-sm text-text-main-light dark:text-text-main-dark">Drogasil</p>
                <p className="text-xs font-semibold text-green-600 dark:text-green-400 mt-0.5">Até 30% off</p>
              </div>
            </div>
            <div className="bg-white dark:bg-surface-rich-green p-3 rounded-xl shadow-sm border border-black/5 dark:border-white/5 flex flex-col items-center text-center gap-2">
              <div className="w-12 h-12 rounded-lg bg-gray-100 dark:bg-gray-800 flex items-center justify-center p-1 overflow-hidden">
                <img alt="Logo Carrefour" className="w-full h-full object-contain" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCNUm-qOX9GH7N_nkme40u2oI259XCm2O4fx94ANUxu_re5Y3KPD3MHq4UIlYv6VreGusg4jwqfb4DxLTwnDLoS43pHCA2X2qnClGo_ASOGXm7XckxH7xiImR_iB9sEFefVP8McpbI0ckgB-CGtFAc0MQy07wu_UkLpIlA_5JAT6vfaJ45Bg1KhBCb5rJveDXg8RG4xX37PBLJoKrR3nLRFEuA52k8-bp62sQ0BF6lgS-UVt1iF33Q7HSOJlH_-_O3U-05T2maOksI"/>
              </div>
              <div>
                <p className="font-bold text-sm text-text-main-light dark:text-text-main-dark">Carrefour</p>
                <p className="text-xs font-semibold text-green-600 dark:text-green-400 mt-0.5">5% cashback</p>
              </div>
            </div>
          </div>
        </div>

        {/* Social Proof / Alert */}
        <div className="mt-6 bg-red-50 dark:bg-red-900/10 border border-red-100 dark:border-red-900/30 rounded-xl p-4 flex gap-3 items-start text-left">
          <span className="material-symbols-outlined text-red-600 dark:text-red-400 shrink-0 mt-0.5">warning</span>
          <div>
            <h4 className="font-bold text-sm text-red-900 dark:text-red-200">Atenção</h4>
            <p className="text-sm text-red-700 dark:text-red-300 mt-1 leading-snug">
              Seus descontos acumulados serão zerados imediatamente após o cancelamento.
            </p>
          </div>
        </div>
        <div className="flex-1"></div>
      </main>

      {/* Bottom Actions Sticky */}
      <div className="sticky bottom-0 bg-white/80 dark:bg-background-dark/80 backdrop-blur-xl border-t border-black/5 dark:border-white/5 p-5 pb-8 flex flex-col gap-3 w-full max-w-md mx-auto">
        <button
          onClick={() => navigate('/home')}
          className="w-full bg-primary-green hover:bg-green-400 active:bg-green-500 text-black font-bold text-lg py-4 rounded-xl shadow-lg shadow-primary-green/20 transition-all transform active:scale-[0.98] flex items-center justify-center gap-2"
        >
          <span className="material-symbols-outlined">verified</span>
          Manter meus benefícios
        </button>
        <button
          onClick={() => navigate('/login')}
          className="w-full bg-transparent hover:bg-black/5 dark:hover:bg-white/5 text-text-sub-light dark:text-text-sub-dark font-medium text-sm py-3 rounded-xl transition-colors"
        >
          Quero perder meus descontos e cancelar
        </button>
      </div>
    </div>
  );
};

export default Retention;
