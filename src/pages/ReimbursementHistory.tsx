import React from 'react';
import { useNavigate } from 'react-router-dom';

const ReimbursementHistory: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="bg-background-light dark:bg-background-dark font-display text-text-main-light dark:text-text-main-dark min-h-screen transition-colors duration-200">
      <div className="relative flex min-h-screen w-full flex-col overflow-x-hidden max-w-md mx-auto bg-background-light dark:bg-background-dark">
        <header className="flex items-center justify-between p-4 bg-surface-light dark:bg-surface-dark shadow-sm z-20 sticky top-0">
          <button onClick={() => navigate(-1)} className="flex items-center justify-center p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors text-text-main-light dark:text-text-main-dark">
            <span className="material-symbols-outlined">arrow_back_ios_new</span>
          </button>
          <h1 className="text-lg font-bold leading-tight tracking-tight text-center flex-1">Histórico de Reembolsos</h1>
          <div className="w-10"></div>
        </header>

        <main className="flex-1 flex flex-col p-4 gap-4 text-left">
          <div className="bg-primary rounded-2xl p-6 text-white shadow-md text-left">
            <div className="flex justify-between items-center mb-4 text-left">
              <span className="text-white/80 text-sm font-medium text-left">Resumo do ano (2023)</span>
            </div>
            <div className="flex flex-col text-left">
              <span className="text-3xl font-bold text-left">R$ 1.250,80</span>
              <span className="text-white/80 text-sm text-left">Total reembolsado em garantia</span>
            </div>
          </div>

          <div className="flex flex-col gap-3 text-left">
            <h3 className="text-xs font-bold text-text-sub-light dark:text-text-sub-dark uppercase tracking-wider px-1 text-left">Últimas Solicitações</h3>
            <div
              onClick={() => navigate('/request-status')}
              className="bg-surface-light dark:bg-surface-dark p-4 rounded-xl border border-divider-light dark:border-divider-dark shadow-sm flex flex-col gap-3 cursor-pointer text-left"
            >
              <div className="flex items-start justify-between text-left">
                <div className="flex gap-3 text-left text-slate-900 dark:text-white">
                  <div className="w-12 h-12 rounded-lg bg-gray-50 border border-gray-100 flex items-center justify-center overflow-hidden">
                    <span className="material-symbols-outlined text-gray-400">medical_services</span>
                  </div>
                  <div className="flex flex-col text-left">
                    <span className="text-base font-bold text-left">Drogaria Central</span>
                    <span className="text-xs text-text-sub-light dark:text-text-sub-dark text-left">12 Out 2023</span>
                  </div>
                </div>
                <span className="px-2 py-1 rounded bg-green-100 text-green-700 text-[10px] font-bold uppercase tracking-tight">Aprovado</span>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default ReimbursementHistory;
