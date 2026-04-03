import React from 'react';
import { useNavigate } from 'react-router-dom';
import Layout from '../components/Layout';

const ComparePlans: React.FC = () => {
  const navigate = useNavigate();

  return (
    <Layout
      title="Comparar Planos"
      showBackButton
      showBottomNav={false}
      showNotifications={false}
    >
      <div className="flex-1 flex flex-col w-full max-w-md mx-auto relative pb-32">
        {/* Intro Section */}
        <div className="px-5 pt-8 pb-6 text-center">
          <h1 className="text-3xl font-black tracking-tighter mb-2 text-gray-900 dark:text-gray-50 uppercase italic">Escolha o seu nível</h1>
          <p className="text-gray-500 dark:text-gray-400 text-sm leading-relaxed px-4">
            Maximize sua economia com o plano ideal para seu estilo de vida.
          </p>
        </div>

        {/* Pricing Cards Horizontal Scroll */}
        <div className="flex gap-4 overflow-x-auto px-5 pb-8 no-scrollbar -mx-5 scroll-px-5">
          {/* Plan Básico */}
          <div className="min-w-[280px] bg-white dark:bg-surface-dark p-6 rounded-3xl border border-gray-100 dark:border-gray-800 shadow-sm flex flex-col">
            <span className="text-gray-400 text-xs font-bold uppercase tracking-widest mb-1">Básico</span>
            <div className="flex items-baseline gap-1 mb-6">
              <span className="text-3xl font-black text-gray-900 dark:text-white">R$ 19,90</span>
              <span className="text-gray-400 text-sm">/mês</span>
            </div>
            <ul className="flex flex-col gap-4 mb-8 flex-1">
              <li className="flex items-center gap-3 text-sm text-gray-600 dark:text-gray-300">
                <span className="material-symbols-outlined text-green-500 text-[20px]">check_circle</span>
                Telemedicina 24h
              </li>
              <li className="flex items-center gap-3 text-sm text-gray-600 dark:text-gray-300">
                <span className="material-symbols-outlined text-green-500 text-[20px]">check_circle</span>
                Até 20% em Farmácias
              </li>
              <li className="flex items-center gap-3 text-sm text-gray-400 line-through">
                <span className="material-symbols-outlined text-gray-300 text-[20px]">cancel</span>
                Meia Entrada Cinema
              </li>
            </ul>
            <button
              onClick={() => navigate('/select-plan')}
              className="w-full py-3 rounded-xl border-2 border-primary-blue text-primary-blue font-bold text-sm hover:bg-primary-blue/5 transition-colors"
            >
              Começar com Básico
            </button>
          </div>

          {/* Plan Plus (Featured) */}
          <div className="min-w-[280px] bg-primary-blue p-6 rounded-3xl shadow-xl shadow-primary-blue/20 flex flex-col relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full blur-2xl -mr-16 -mt-16"></div>
            <div className="absolute top-4 right-6 bg-white/20 backdrop-blur-md px-2 py-1 rounded text-[10px] font-black text-white uppercase tracking-widest">Recomendado</div>

            <span className="text-white/70 text-xs font-bold uppercase tracking-widest mb-1">Plus</span>
            <div className="flex items-baseline gap-1 mb-6">
              <span className="text-3xl font-black text-white">R$ 29,90</span>
              <span className="text-white/70 text-sm">/mês</span>
            </div>
            <ul className="flex flex-col gap-4 mb-8 flex-1">
              <li className="flex items-center gap-3 text-sm text-white font-medium">
                <span className="material-symbols-outlined text-green-400 text-[20px] font-variation-settings-fill">check_circle</span>
                Tudo do Básico
              </li>
              <li className="flex items-center gap-3 text-sm text-white font-medium">
                <span className="material-symbols-outlined text-green-400 text-[20px] font-variation-settings-fill">check_circle</span>
                Até 40% em Farmácias
              </li>
              <li className="flex items-center gap-3 text-sm text-white font-medium">
                <span className="material-symbols-outlined text-green-400 text-[20px] font-variation-settings-fill">check_circle</span>
                Meia Entrada Cinemark
              </li>
            </ul>
            <button
              onClick={() => navigate('/select-plan')}
              className="w-full py-3 rounded-xl bg-white text-primary-blue font-black text-sm shadow-lg hover:bg-gray-50 transition-colors"
            >
              Assinar Plus
            </button>
          </div>

          {/* Plan Black */}
          <div className="min-w-[280px] bg-slate-900 dark:bg-black p-6 rounded-3xl shadow-xl flex flex-col border border-slate-800">
            <span className="text-slate-500 text-xs font-bold uppercase tracking-widest mb-1">Black</span>
            <div className="flex items-baseline gap-1 mb-6">
              <span className="text-3xl font-black text-white">R$ 49,90</span>
              <span className="text-slate-500 text-sm">/mês</span>
            </div>
            <ul className="flex flex-col gap-4 mb-8 flex-1">
              <li className="flex items-center gap-3 text-sm text-slate-300 font-medium">
                <span className="material-symbols-outlined text-primary-blue text-[20px] font-variation-settings-fill">verified</span>
                Tudo do Plus
              </li>
              <li className="flex items-center gap-3 text-sm text-slate-300 font-medium">
                <span className="material-symbols-outlined text-primary-blue text-[20px] font-variation-settings-fill">verified</span>
                Até 80% em Farmácias
              </li>
              <li className="flex items-center gap-3 text-sm text-slate-300 font-medium">
                <span className="material-symbols-outlined text-primary-blue text-[20px] font-variation-settings-fill">verified</span>
                Checkup Anual Grátis
              </li>
            </ul>
            <button
              onClick={() => navigate('/select-plan')}
              className="w-full py-3 rounded-xl bg-gradient-to-r from-primary-blue to-indigo-600 text-white font-black text-sm shadow-lg active:scale-95 transition-all"
            >
              Assinar Black
            </button>
          </div>
        </div>

        {/* Detailed Comparison Link */}
        <div className="px-6 py-4 flex flex-col items-center gap-4">
          <p className="text-xs text-gray-400 dark:text-gray-500 flex items-center justify-center gap-1">
            <span className="material-symbols-outlined text-sm">lock</span>
            Pagamento 100% seguro. Cancele quando quiser.
          </p>
        </div>
      </div>
    </Layout>
  );
};

export default ComparePlans;
