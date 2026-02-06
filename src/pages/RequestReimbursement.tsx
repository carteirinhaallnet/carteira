import React from 'react';
import { useNavigate } from 'react-router-dom';

const RequestReimbursement: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="bg-background-light dark:bg-background-dark font-display text-text-main-light dark:text-text-main-dark transition-colors duration-200 min-h-screen">
      <div className="relative flex min-h-screen w-full flex-col overflow-x-hidden max-w-md mx-auto bg-background-light dark:bg-background-dark">
        <header className="flex items-center justify-between p-4 bg-surface-light dark:bg-surface-dark shadow-sm z-10 sticky top-0 border-b border-divider-light dark:border-divider-dark">
          <button onClick={() => navigate(-1)} className="flex items-center justify-center p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors text-text-main-light dark:text-text-main-dark">
            <span className="material-symbols-outlined">arrow_back_ios_new</span>
          </button>
          <h1 className="text-lg font-bold leading-tight tracking-tight text-center flex-1">Solicitar Reembolso</h1>
          <div className="w-10"></div>
        </header>

        <main className="flex-1 flex flex-col p-5 gap-6 text-left">
          <div className="flex justify-center text-center">
            <div className="bg-primary/10 dark:bg-primary/20 border border-primary/20 px-4 py-2 rounded-full flex items-center gap-2 text-center">
              <span className="material-symbols-outlined text-primary text-[20px]">account_balance_wallet</span>
              <span className="text-primary font-bold">Disponível: R$ 155,00</span>
            </div>
          </div>

          <form className="space-y-5 text-left" onSubmit={(e) => { e.preventDefault(); navigate('/request-status'); }}>
            <div className="space-y-2 text-left">
              <label className="block text-sm font-semibold text-text-sub-light dark:text-text-sub-dark ml-1 text-left">Valor do Gasto</label>
              <div className="relative text-left">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 font-bold text-text-main-light dark:text-text-main-dark">R$</span>
                <input className="w-full h-14 pl-12 pr-4 bg-surface-light dark:bg-surface-dark border border-divider-light dark:border-divider-dark rounded-xl focus:ring-2 focus:ring-primary focus:border-primary transition-all font-bold text-lg text-left" placeholder="0,00" step="0.01" type="number"/>
              </div>
            </div>

            <div className="space-y-2 text-left">
              <label className="block text-sm font-semibold text-text-sub-light dark:text-text-sub-dark ml-1 text-left">Comprovante</label>
              <button className="w-full h-24 border-2 border-dashed border-divider-light dark:border-divider-dark rounded-xl flex flex-col items-center justify-center gap-2 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors text-center" type="button">
                <span className="material-symbols-outlined text-text-sub-light text-3xl text-center">upload_file</span>
                <span className="text-sm text-text-sub-light font-medium text-center">Anexar nota fiscal ou recibo</span>
              </button>
            </div>

            <div className="mt-auto pt-6 pb-2 text-center">
              <button
                type="submit"
                className="w-full bg-primary hover:bg-blue-700 text-white font-bold py-4 rounded-xl shadow-lg shadow-primary/20 flex items-center justify-center gap-2 active:scale-[0.98] transition-all text-center"
              >
                <span>Enviar Solicitação</span>
                <span className="material-symbols-outlined">send</span>
              </button>
            </div>
          </form>
        </main>
      </div>
    </div>
  );
};

export default RequestReimbursement;
