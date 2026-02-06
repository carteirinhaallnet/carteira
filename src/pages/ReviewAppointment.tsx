import React from 'react';
import { useNavigate } from 'react-router-dom';

const ReviewAppointment: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="relative flex flex-col min-h-screen max-w-md mx-auto bg-background-light dark:bg-background-dark shadow-2xl overflow-hidden transition-colors duration-300">
      {/* Header */}
      <header className="flex items-center justify-between px-4 py-3 bg-surface-light dark:bg-surface-dark sticky top-0 z-10 border-b border-slate-100 dark:border-gray-800">
        <button
          onClick={() => navigate(-1)}
          className="flex items-center justify-center w-10 h-10 rounded-full text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
        >
          <span className="material-symbols-outlined">arrow_back_ios_new</span>
        </button>
        <h1 className="text-lg font-bold tracking-tight text-center flex-1 pr-10">Revisar Agendamento</h1>
      </header>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto pb-32 text-left">
        {/* Progress Bar */}
        <div className="px-6 pt-6 pb-2 text-left">
          <div className="flex justify-between items-end mb-2 text-left">
            <p className="text-sm font-semibold text-primary">Etapa 4 de 4</p>
            <span className="text-xs text-slate-500 dark:text-slate-400 font-medium">Confirmação</span>
          </div>
          <div className="h-2 w-full bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden text-left">
            <div className="h-full bg-primary w-full rounded-full transition-all duration-500 ease-out"></div>
          </div>
        </div>

        <div className="p-6 space-y-6 text-left">
          <section className="text-left">
            <div className="bg-surface-light dark:bg-surface-dark rounded-2xl shadow-sm border border-slate-100 dark:border-slate-800 overflow-hidden text-left">
              <div className="bg-primary/5 p-4 flex items-center gap-4 border-b border-primary/10 text-left">
                <div className="w-12 h-12 rounded-xl bg-white dark:bg-slate-800 flex items-center justify-center text-primary shadow-sm shrink-0">
                  <span className="material-symbols-outlined text-2xl">stethoscope</span>
                </div>
                <div className="text-left">
                  <p className="text-xs font-semibold text-primary uppercase tracking-wide text-left">Especialidade</p>
                  <p className="text-lg font-bold text-slate-900 dark:text-white leading-tight text-left">Clínico Geral</p>
                </div>
              </div>
              <div className="p-4 space-y-4 text-left">
                <div className="flex items-start gap-3 text-left">
                  <span className="material-symbols-outlined text-[20px] text-slate-400">person</span>
                  <div className="text-left">
                    <p className="text-xs text-slate-500 dark:text-slate-400 mb-0.5 text-left">Quem vai consultar?</p>
                    <p className="text-sm font-semibold text-slate-900 dark:text-white text-left">João da Silva</p>
                  </div>
                </div>
                <div className="h-px bg-slate-100 dark:bg-slate-700/50 w-full"></div>
                <div className="flex items-start gap-3 text-left">
                  <span className="material-symbols-outlined text-[20px] text-slate-400">event</span>
                  <div className="text-left">
                    <p className="text-xs text-slate-500 dark:text-slate-400 mb-0.5 text-left">Quando?</p>
                    <p className="text-sm font-semibold text-slate-900 dark:text-white capitalize text-left">24 de Outubro • 14:00</p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <section className="space-y-3 text-left">
            <label className="block text-sm font-bold text-slate-900 dark:text-white pl-1 text-left" htmlFor="observations">Observações para o médico</label>
            <textarea className="w-full min-h-[140px] rounded-xl border-slate-200 dark:border-slate-700 bg-surface-light dark:bg-surface-dark text-slate-900 dark:text-white placeholder:text-slate-400 focus:border-primary focus:ring-primary p-4 resize-none shadow-sm text-base leading-relaxed" id="observations" placeholder="Sente dor em algum lugar? Tem alergia? Escreva aqui..."></textarea>
          </section>
        </div>
      </main>

      <footer className="absolute bottom-0 left-0 w-full bg-surface-light dark:bg-surface-dark border-t border-slate-100 dark:border-slate-800 p-6 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.05)] z-20">
        <button
          onClick={() => navigate('/appointment-success')}
          className="w-full bg-primary hover:bg-primary-dark text-white font-bold text-lg py-4 rounded-2xl shadow-lg shadow-primary/30 active:scale-[0.98] transition-all flex items-center justify-center gap-2"
        >
          <span>Confirmar Agendamento</span>
          <span className="material-symbols-outlined">check_circle</span>
        </button>
      </footer>
    </div>
  );
};

export default ReviewAppointment;
