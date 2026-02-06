import React from 'react';
import { useNavigate } from 'react-router-dom';

const CirculoGuarantee: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="bg-background-light dark:bg-background-dark font-display text-text-main-light dark:text-text-main-dark transition-colors duration-200 min-h-screen">
      <div className="relative flex min-h-screen w-full flex-col overflow-x-hidden max-w-md mx-auto bg-background-light dark:bg-background-dark">
        <header className="flex items-center justify-between p-4 bg-surface-light dark:bg-surface-dark shadow-sm z-10 sticky top-0">
          <button onClick={() => navigate(-1)} className="flex items-center justify-center p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors text-text-main-light dark:text-text-main-dark">
            <span className="material-symbols-outlined">arrow_back</span>
          </button>
          <h1 className="text-lg font-bold leading-tight tracking-tight text-center flex-1">Garantia Círculo</h1>
          <button
            onClick={() => navigate('/reimbursement-history')}
            className="flex items-center justify-center p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors text-text-main-light dark:text-text-main-dark"
          >
            <span className="material-symbols-outlined">history</span>
          </button>
        </header>

        <main className="flex-1 flex flex-col p-4 gap-6 text-left">
          <div className="bg-surface-light dark:bg-surface-dark p-6 rounded-xl shadow-sm border border-divider-light dark:border-divider-dark flex flex-col items-center text-center gap-4">
            <div className="w-16 h-16 bg-blue-50 dark:bg-blue-900/20 rounded-full flex items-center justify-center text-primary mb-2">
              <span className="material-symbols-outlined !text-4xl font-variation-settings-fill">shield</span>
            </div>
            <div className="text-center">
              <h2 className="text-xl font-bold mb-2 text-center text-slate-900 dark:text-white">Proteção Garantida</h2>
              <p className="text-sm text-text-sub-light dark:text-text-sub-dark leading-relaxed text-center">
                A Garantia Círculo oferece reembolso parcial para imprevistos domésticos e reparos urgentes.
              </p>
            </div>
          </div>

          <div className="bg-surface-light dark:bg-surface-dark p-6 rounded-xl shadow-sm border border-divider-light dark:border-divider-dark flex flex-col gap-5 text-left">
            <div className="flex items-end justify-between text-left">
              <div className="flex flex-col text-left">
                <span className="text-xs font-medium text-text-sub-light dark:text-text-sub-dark uppercase tracking-wider text-left">Limite Disponível</span>
                <span className="text-3xl font-black text-primary text-left">R$ 200/ano</span>
              </div>
              <div className="text-right">
                <span className="text-xs font-medium text-text-sub-light dark:text-text-sub-dark uppercase tracking-wider">Seu Plano</span>
                <p className="font-bold text-sm">Família Plus</p>
              </div>
            </div>
            <div className="flex flex-col gap-2 text-left">
              <div className="w-full h-3 bg-gray-100 dark:bg-gray-700 rounded-full overflow-hidden text-left">
                <div className="h-full bg-primary" style={{ width: '22.5%' }}></div>
              </div>
              <div className="flex justify-between text-xs font-semibold text-left">
                <span className="text-primary font-bold">R$ 45 usados</span>
                <span className="text-text-sub-light dark:text-text-sub-dark">R$ 155 restantes</span>
              </div>
            </div>
          </div>
        </main>

        <div className="p-4 bg-surface-light dark:bg-surface-dark border-t border-divider-light dark:border-divider-dark sticky bottom-0 text-center">
          <button
            onClick={() => navigate('/request-reimbursement')}
            className="w-full bg-primary hover:bg-blue-700 text-white font-bold py-4 rounded-xl shadow-md transition-all active:scale-[0.98] flex items-center justify-center gap-2"
          >
            <span className="material-symbols-outlined">receipt_long</span>
            Solicitar Reembolso
          </button>
        </div>
      </div>
    </div>
  );
};

export default CirculoGuarantee;
