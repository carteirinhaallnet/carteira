import React from 'react';
import { useNavigate } from 'react-router-dom';

const RequestStatus: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="bg-background-light dark:bg-background-dark font-display text-text-main-light dark:text-text-main-dark transition-colors duration-200 min-h-screen">
      <div className="relative flex min-h-screen w-full flex-col overflow-x-hidden max-w-md mx-auto bg-background-light dark:bg-background-dark">
        <header className="flex items-center justify-between p-4 bg-surface-light dark:bg-surface-dark shadow-sm z-10 sticky top-0">
          <button onClick={() => navigate(-1)} className="flex items-center justify-center p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors">
            <span className="material-symbols-outlined">arrow_back_ios_new</span>
          </button>
          <h1 className="text-lg font-bold leading-tight tracking-tight text-center flex-1">Status da Solicitação</h1>
          <div className="w-10"></div>
        </header>

        <main className="flex-1 flex flex-col p-4 gap-6 text-left">
          <div className="bg-surface-light dark:bg-surface-dark rounded-xl p-5 shadow-sm border border-divider-light dark:border-divider-dark text-left">
            <div className="flex items-center justify-between mb-4 text-left">
              <span className="text-xs font-semibold px-2 py-1 bg-yellow-100 text-yellow-800 dark:bg-yellow-900/40 dark:text-yellow-400 rounded">Em Análise</span>
              <span className="text-xs text-text-sub-light dark:text-text-sub-dark">Ref: #RE-202409</span>
            </div>
            <div className="flex items-center gap-4 text-left">
              <div className="w-14 h-14 bg-blue-50 dark:bg-blue-900/20 rounded-lg flex items-center justify-center">
                <span className="material-symbols-outlined text-primary text-3xl">medical_services</span>
              </div>
              <div className="flex-1 text-left">
                <h2 className="text-sm font-medium text-text-sub-light dark:text-text-sub-dark text-left">Parceiro</h2>
                <p className="text-lg font-bold text-left text-slate-900 dark:text-white">Clínica Popular Saúde</p>
              </div>
            </div>
          </div>

          <div className="bg-surface-light dark:bg-surface-dark rounded-xl p-6 shadow-sm border border-divider-light dark:border-divider-dark text-left">
            <h3 className="text-base font-bold mb-6 text-left">Acompanhamento</h3>
            <div className="flex flex-col gap-8 relative text-left">
              <div className="relative flex gap-4 text-left">
                <div className="w-8 h-8 rounded-full bg-emerald-500 flex items-center justify-center z-10 shrink-0">
                  <span className="material-symbols-outlined text-white text-sm font-variation-settings-fill">check</span>
                </div>
                <div className="flex flex-col text-left">
                  <h4 className="font-bold text-sm text-left">Solicitação Recebida</h4>
                  <p className="text-xs text-text-sub-light dark:text-text-sub-dark text-left">Recebemos seus documentos com sucesso.</p>
                </div>
              </div>
              <div className="relative flex gap-4 text-left">
                <div className="w-8 h-8 rounded-full bg-yellow-500 flex items-center justify-center z-10 shrink-0">
                  <span className="material-symbols-outlined text-white text-sm font-variation-settings-fill">search</span>
                </div>
                <div className="flex flex-col text-left">
                  <h4 className="font-bold text-sm text-yellow-600 text-left">Em Análise</h4>
                  <p className="text-xs text-text-sub-light dark:text-text-sub-dark text-left">Nossa equipe está conferindo os valores.</p>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default RequestStatus;
