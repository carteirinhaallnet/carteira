import React from 'react';
import { useNavigate } from 'react-router-dom';

const PaymentApproved: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="bg-background-light dark:bg-background-dark text-slate-900 dark:text-white font-display antialiased min-h-screen flex flex-col selection:bg-primary/30 overflow-x-hidden transition-colors duration-300">
      <div className="flex items-center justify-end px-4 py-4 sm:pt-6 w-full max-w-md mx-auto text-right">
        <button onClick={() => navigate('/home')} className="flex items-center justify-end cursor-pointer group text-right">
          <p className="text-slate-500 dark:text-slate-400 text-sm font-bold leading-normal tracking-[0.015em] group-hover:text-primary transition-colors">Fechar</p>
          <span className="material-symbols-outlined text-slate-500 dark:text-slate-400 ml-1 text-xl group-hover:text-primary transition-colors font-variation-settings-fill">close</span>
        </button>
      </div>

      <main className="flex-grow flex flex-col px-6 pb-6 pt-4 max-w-md mx-auto w-full text-center">
        <div className="flex flex-col items-center justify-center mb-10 relative text-center">
          <div className="relative w-32 h-32 flex items-center justify-center mb-6 text-center">
            <div className="w-24 h-24 rounded-full bg-success/10 dark:bg-success/20 flex items-center justify-center ring-8 ring-success/5 dark:ring-success/10 shadow-lg shadow-success/10 text-center">
              <span className="material-symbols-outlined text-success text-[56px] font-variation-settings-fill">check_circle</span>
            </div>
          </div>
          <h1 className="text-[32px] font-bold text-success text-center mb-3 leading-tight tracking-tight text-center">Pagamento Aprovado!</h1>
          <p className="text-slate-600 dark:text-slate-300 text-center text-base leading-normal max-w-[280px]">
            Bem-vindo ao CÍRCULO. Sua proteção já está ativa.
          </p>
        </div>

        <div className="bg-surface-light dark:bg-surface-dark rounded-xl shadow-soft dark:shadow-none border border-slate-100 dark:border-slate-800 p-4 mb-8 w-full text-left">
          <div className="flex items-center justify-between gap-4 text-left">
            <div className="flex flex-col gap-1 flex-1 text-left">
              <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-0.5 text-left">Resumo</p>
              <h3 className="text-slate-900 dark:text-white text-lg font-bold leading-tight text-left">Plano CÍRCULO Ouro</h3>
              <p className="text-slate-500 dark:text-slate-400 text-sm font-medium text-left">R$ 29,90 / mês</p>
            </div>
            <div
              className="w-24 bg-center bg-no-repeat bg-cover aspect-[1.6/1] rounded-lg shadow-sm"
              style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuCSMv_tGmeihqviZPfCRdMxtnkd0r0NzQDBcQsH-mRdUtpjj5yBGQaO8F6UYwxYvCrOybKulbf_AT9_zfjNmlec0xiT0-ek9UnTM_D1lI8iZT7AXebvJCvvBg-ToqVuqlq6YHRORyWwvEmWH6_vP73DGCO8g4tvwtd6Cqwer7dAzrY58y7jBf5w7hMASuY7EeCgfkh-fuYSxEe8QuDbaOSfwI4_Bw9DW_Z1eMIG5X3Yual01Pvi74hjNA3O2v51IqtB7N7ZrIBxgK8')" }}
            ></div>
          </div>
        </div>

        <div className="w-full flex-grow text-left">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white mb-5 pl-1 text-left">Primeiros Passos:</h2>
          <div className="flex flex-col gap-5 text-left">
            <div className="flex items-start gap-4 group text-left">
              <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-primary/10 dark:bg-primary/20 flex items-center justify-center transition-transform group-hover:scale-105">
                <span className="material-symbols-outlined text-primary text-2xl font-variation-settings-fill">badge</span>
              </div>
              <div className="flex flex-col pt-0.5 text-left">
                <span className="text-base font-bold text-slate-900 dark:text-white mb-1 text-left">1. Veja sua carteirinha</span>
                <span className="text-sm text-slate-500 dark:text-slate-400 leading-snug text-left">Acesse sua identificação digital para usar na rede credenciada.</span>
              </div>
            </div>
          </div>
        </div>
      </main>

      <div className="p-6 pt-4 w-full max-w-md mx-auto mt-auto bg-background-light dark:bg-background-dark sticky bottom-0 z-10 pb-8 text-center">
        <button
          onClick={() => navigate('/card')}
          className="w-full bg-primary hover:bg-sky-500 active:scale-[0.98] transition-all duration-200 text-white font-bold text-[17px] py-4 rounded-xl shadow-lg shadow-primary/20 mb-3 flex items-center justify-center gap-2"
        >
          <span>Ver Minha Carteirinha</span>
          <span className="material-symbols-outlined text-[20px]">arrow_forward</span>
        </button>
        <button
          onClick={() => navigate('/home')}
          className="w-full bg-transparent hover:bg-slate-200/50 dark:hover:bg-white/5 text-slate-500 dark:text-slate-400 font-semibold text-sm py-3 rounded-lg transition-colors"
        >
          Voltar ao Início
        </button>
      </div>
    </div>
  );
};

export default PaymentApproved;
