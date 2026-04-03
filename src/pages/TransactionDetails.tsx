import React from 'react';
import { useNavigate } from 'react-router-dom';

const TransactionDetails: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="bg-background-light dark:bg-background-dark text-[#111418] dark:text-gray-100 flex flex-col min-h-screen overflow-x-hidden antialiased selection:bg-primary/30 transition-colors duration-300">
      <header className="sticky top-0 z-10 bg-background-light/95 dark:bg-background-dark/95 backdrop-blur-md px-4 py-3 flex items-center justify-between border-b border-gray-200 dark:border-gray-800">
        <button onClick={() => navigate(-1)} aria-label="Voltar" className="flex items-center justify-center w-10 h-10 rounded-full active:bg-gray-200 dark:active:bg-gray-700 transition-colors text-[#111418] dark:text-white">
          <span className="material-symbols-outlined">arrow_back</span>
        </button>
        <h1 className="text-lg font-bold leading-tight tracking-tight flex-1 text-center pr-10 truncate">Detalhes da Transação</h1>
      </header>

      <main className="flex-1 flex flex-col items-center w-full max-w-md mx-auto p-4 pb-8 space-y-6 text-left">
        <section className="flex flex-col items-center gap-3 pt-2 text-center">
          <div className="relative group text-center">
            <div className="w-20 h-20 rounded-full bg-white dark:bg-surface-slate shadow-sm border border-gray-100 dark:border-gray-700 p-1 flex items-center justify-center">
              <div
                className="w-full h-full rounded-full bg-center bg-cover bg-no-repeat"
                style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuDyXaWFxy6RokpwzfVbTUG5cNAgj8BbcsrmnHlrAyIS_JWDvzEImorc91ljKwIOFHpZhx0zIYAFr0E1ueQ6YhJdcH_ek-pJLiCpNpQw-w2PuCEmKtx4MTg2l0CyaN-7GZJddyjFAqrxfTdjLieKw-qECuRellquiyfqUSOm3h7sggukejVIp37XraBztuFJhO4AoMQXg_9KZiP6W2tInq3oBgI_QhWlJegAPspjxKU2RGQXdiYhzHit2Stzq0JhETamEfVasUBaRCM')" }}
              ></div>
            </div>
            <div className="absolute -bottom-1 -right-1 bg-primary text-white rounded-full p-1 border-2 border-background-light dark:border-background-dark">
              <span className="material-symbols-outlined text-[16px] block font-variation-settings-fill">verified</span>
            </div>
          </div>
          <div className="text-center text-slate-900 dark:text-white">
            <h2 className="text-xl font-bold leading-tight text-center">Drogaria São Paulo</h2>
            <p className="text-gray-500 dark:text-gray-400 text-sm font-medium text-center">Parceiro Oficial Círculo</p>
          </div>
        </section>

        <section className="w-full text-left">
          <div className="bg-white dark:bg-surface-slate rounded-2xl shadow-lg border border-gray-100 dark:border-gray-800 overflow-hidden relative text-left">
            <div className="h-2 w-full bg-primary text-left"></div>
            <div className="p-6 flex flex-col gap-6 text-left">
              <div className="flex flex-col items-center gap-1 text-center text-slate-900 dark:text-white">
                <div className="flex items-center gap-2 mb-1 text-center">
                  <span className="text-gray-400 dark:text-gray-500 line-through text-lg font-medium">R$ 100,00</span>
                  <span className="bg-primary/10 dark:bg-primary/20 text-primary text-xs font-bold px-2.5 py-1 rounded-full">-20% OFF</span>
                </div>
                <div className="flex flex-col items-center text-center">
                  <span className="text-sm text-gray-500 dark:text-gray-400 font-medium mb-1">Você pagou</span>
                  <span className="text-5xl font-black tracking-tighter">R$ 80,00</span>
                </div>
              </div>

              <div className="bg-primary/5 dark:bg-primary/10 rounded-xl p-4 border border-primary/10 dark:border-primary/20 text-left">
                <div className="flex items-center justify-between mb-2 text-left">
                  <span className="text-sm font-medium text-gray-600 dark:text-gray-300">Economia Total</span>
                  <span className="text-lg font-bold text-primary">R$ 20,00</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="w-full px-2 text-left text-slate-900 dark:text-white">
          <h3 className="text-xs font-bold text-gray-400 dark:text-gray-500 uppercase tracking-wider mb-3 px-2 text-left">Dados da Operação</h3>
          <div className="bg-white dark:bg-surface-slate rounded-xl border border-gray-100 dark:border-gray-800 divide-y divide-gray-100 dark:divide-gray-800 text-left">
            <div className="p-4 grid grid-cols-[auto_1fr] gap-4 items-center text-left">
              <div className="w-10 h-10 rounded-full bg-gray-50 dark:bg-gray-800 flex items-center justify-center text-gray-500 dark:text-gray-400">
                <span className="material-symbols-outlined">calendar_today</span>
              </div>
              <div className="text-left">
                <p className="text-xs text-gray-500 dark:text-gray-400 font-medium text-left">Data</p>
                <p className="text-sm font-semibold text-left">15 de Outubro, 2023</p>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
};

export default TransactionDetails;
