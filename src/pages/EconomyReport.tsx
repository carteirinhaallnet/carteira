import React from 'react';
import { /* useNavigate */ } from 'react-router-dom';
import Layout from '../components/Layout';

const EconomyReport: React.FC = () => {
  // const navigate = useNavigate();

  return (
    <Layout
      title="Relatório de Economia"
      showBackButton
      showBottomNav={false}
    >
      <div className="flex-1 flex flex-col pb-32 max-w-md mx-auto w-full">
        {/* Month Selector */}
        <div className="pt-4 pb-6 overflow-x-auto no-scrollbar">
          <div className="flex items-center justify-center gap-3 px-4 min-w-max">
            <button className="flex h-9 items-center px-5 rounded-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-500 dark:text-slate-400 text-sm font-medium transition-all hover:border-primary-blue">Setembro</button>
            <button className="flex h-9 items-center px-6 rounded-full bg-primary-blue text-white shadow-md text-sm font-bold transition-transform active:scale-95">Outubro 2023</button>
            <button className="flex h-9 items-center px-5 rounded-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-500 dark:text-slate-400 text-sm font-medium transition-all hover:border-primary-blue">Novembro</button>
          </div>
        </div>

        {/* Hero Card */}
        <div className="px-4 mb-8 text-left">
          <div className="bg-gradient-to-br from-primary-blue to-blue-700 rounded-3xl p-8 text-white shadow-xl relative overflow-hidden group">
            <div className="absolute top-0 right-0 -mt-8 -mr-8 w-48 h-48 bg-white/10 rounded-full blur-2xl"></div>
            <div className="relative z-10">
              <div className="flex items-center gap-2 mb-1 opacity-90">
                <span className="material-symbols-outlined text-[20px]">savings</span>
                <p className="text-sm font-bold uppercase tracking-widest">Total economizado</p>
              </div>
              <h2 className="text-5xl font-black tracking-tighter mb-4 italic text-left">R$ 150,00</h2>

              <div className="flex items-start gap-3 mt-6 bg-black/10 rounded-2xl p-4 backdrop-blur-sm border border-white/10">
                <div className="bg-white text-primary-blue rounded-full p-1.5 shrink-0 flex items-center justify-center">
                  <span className="material-symbols-outlined text-[18px]">lightbulb</span>
                </div>
                <div>
                  <p className="text-sm font-bold leading-snug">Isso paga uma conta de luz!</p>
                  <p className="text-xs opacity-80 mt-0.5">Baseado na média nacional de consumo.</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Categories */}
        <div className="px-4 mb-8 text-left">
          <h3 className="text-lg font-black uppercase tracking-tight mb-4 px-1 flex items-center gap-2">
            <span className="material-symbols-outlined text-primary-blue">pie_chart</span>
            Por Categoria
          </h3>
          <div className="grid grid-cols-2 gap-4">
            {[
              { label: 'Saúde', amount: 'R$ 67,50', color: 'bg-emerald-500', percent: '45%' },
              { label: 'Farmácia', amount: 'R$ 42,30', color: 'bg-blue-500', percent: '30%' },
              { label: 'Lazer', amount: 'R$ 25,00', color: 'bg-orange-500', percent: '15%' },
              { label: 'Outros', amount: 'R$ 15,20', color: 'bg-purple-500', percent: '10%' },
            ].map((cat) => (
              <div key={cat.label} className="bg-white dark:bg-surface-dark p-5 rounded-2xl border border-gray-100 dark:border-gray-800 shadow-sm flex flex-col justify-between h-32 relative overflow-hidden">
                <div className="relative z-10">
                  <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">{cat.label}</span>
                  <p className="text-xl font-bold text-gray-900 dark:text-white mt-1">{cat.amount}</p>
                </div>
                <div className="w-full bg-gray-100 dark:bg-gray-800 h-1.5 rounded-full mt-2 relative z-10">
                  <div className={`${cat.color} h-1.5 rounded-full`} style={{ width: cat.percent }}></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Footer Action */}
      <div className="fixed bottom-0 left-0 right-0 bg-white/95 dark:bg-background-dark/95 border-t border-gray-100 dark:border-gray-800 p-5 pb-8 shadow-[0_-4px_12px_rgba(0,0,0,0.05)] z-40">
        <div className="max-w-md mx-auto">
          <button className="w-full bg-slate-900 dark:bg-white text-white dark:text-slate-900 font-bold py-4 px-6 rounded-xl flex items-center justify-center gap-2 shadow-lg active:scale-[0.98] transition-all">
            <span className="material-symbols-outlined">download</span>
            Baixar PDF Completo
          </button>
        </div>
      </div>
    </Layout>
  );
};

export default EconomyReport;
