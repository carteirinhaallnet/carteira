import React from 'react';
import { useNavigate } from 'react-router-dom';
import Layout from '../components/Layout';

const WalletOverview: React.FC = () => {
  const navigate = useNavigate();

  return (
    <Layout activeTab="wallet" title="Minha Carteira">
      <div className="px-5 py-6">
        {/* Card Preview */}
        <div
          onClick={() => navigate('/card')}
          className="relative w-full aspect-[1.586/1] rounded-2xl bg-gradient-to-br from-[#0066ff] to-[#0044aa] p-6 shadow-xl text-white overflow-hidden mb-8 cursor-pointer active:scale-[0.98] transition-all"
        >
          <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full blur-2xl -mr-16 -mt-16"></div>
          <div className="relative z-10 flex flex-col h-full justify-between">
            <div className="flex justify-between items-start">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-widest opacity-80">CÍRCULO MEMBER</p>
                <div className="flex items-center gap-2 mt-1">
                  <span className="bg-green-400 text-[#0044aa] text-[9px] font-black px-1.5 py-0.5 rounded uppercase">ATIVO</span>
                </div>
              </div>
              <h2 className="text-xl font-black italic tracking-tighter">CÍRCULO</h2>
            </div>

            <div>
              <p className="text-lg font-bold tracking-tight">MARIA OLIVEIRA</p>
              <p className="text-[10px] font-medium opacity-70 mt-1">MAT: 12345678</p>
            </div>
          </div>
        </div>

        {/* Apple/Google Wallet Promotion Card */}
        <div className="mb-8">
          <button
            onClick={() => navigate('/add-to-wallet')}
            className="w-full flex items-center justify-between p-5 bg-slate-900 dark:bg-white rounded-2xl shadow-lg group active:scale-[0.98] transition-all"
          >
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-white/10 dark:bg-slate-100 rounded-xl flex items-center justify-center text-white dark:text-slate-900">
                <span className="material-symbols-outlined text-3xl">wallet</span>
              </div>
              <div className="flex flex-col text-left">
                <p className="text-white dark:text-slate-900 font-bold text-base leading-tight">Integração com Wallet</p>
                <p className="text-white/60 dark:text-slate-500 text-xs mt-1">Adicione ao Apple ou Google Pay</p>
              </div>
            </div>
            <div className="bg-white/20 dark:bg-slate-200 p-2 rounded-full text-white dark:text-slate-900">
              <span className="material-symbols-outlined text-sm">add</span>
            </div>
          </button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 gap-4 mb-8">
          <div className="bg-white dark:bg-surface-dark p-4 rounded-2xl border border-gray-100 dark:border-gray-800 shadow-sm text-left">
            <p className="text-gray-500 dark:text-gray-400 text-xs font-bold uppercase tracking-wider mb-1">Economia Total</p>
            <p className="text-2xl font-black text-gray-900 dark:text-white text-left">R$ 1.247</p>
          </div>
          <div className="bg-white dark:bg-surface-dark p-4 rounded-2xl border border-gray-100 dark:border-gray-800 shadow-sm text-left">
            <p className="text-gray-500 dark:text-gray-400 text-xs font-bold uppercase tracking-wider mb-1">Nível</p>
            <div className="flex items-center gap-1">
              <p className="text-2xl font-black text-gray-900 dark:text-white text-left">Prata</p>
              <span className="text-xl">⭐</span>
            </div>
          </div>
        </div>

        {/* Menu */}
        <div className="flex flex-col gap-2">
          <button className="flex items-center justify-between p-4 bg-white dark:bg-surface-dark rounded-xl border border-gray-100 dark:border-gray-800 group active:scale-[0.98] transition-all text-left">
            <div className="flex items-center gap-3">
              <span className="material-symbols-outlined text-primary-blue">payments</span>
              <span className="font-bold text-gray-900 dark:text-white">Métodos de Pagamento</span>
            </div>
            <span className="material-symbols-outlined text-gray-400 group-hover:translate-x-1 transition-transform">chevron_right</span>
          </button>
          <button className="flex items-center justify-between p-4 bg-white dark:bg-surface-dark rounded-xl border border-gray-100 dark:border-gray-800 group active:scale-[0.98] transition-all text-left">
            <div className="flex items-center gap-3">
              <span className="material-symbols-outlined text-primary-blue">history</span>
              <span className="font-bold text-gray-900 dark:text-white">Histórico</span>
            </div>
            <span className="material-symbols-outlined text-gray-400 group-hover:translate-x-1 transition-transform">chevron_right</span>
          </button>
          <button
            onClick={() => navigate('/guarantee')}
            className="flex items-center justify-between p-4 bg-white dark:bg-surface-dark rounded-xl border border-gray-100 dark:border-gray-800 group active:scale-[0.98] transition-all text-left"
          >
            <div className="flex items-center gap-3">
              <span className="material-symbols-outlined text-primary-blue">shield_with_heart</span>
              <span className="font-bold text-gray-900 dark:text-white">Garantia Círculo</span>
            </div>
            <span className="material-symbols-outlined text-gray-400 group-hover:translate-x-1 transition-transform">chevron_right</span>
          </button>
        </div>
      </div>
    </Layout>
  );
};

export default WalletOverview;
