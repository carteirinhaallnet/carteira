import React from 'react';
import { useNavigate } from 'react-router-dom';

const AppointmentDetails: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="bg-background-light dark:bg-background-dark font-display antialiased text-slate-900 dark:text-white pb-24 transition-colors duration-300">
      {/* Top App Bar */}
      <header className="fixed top-0 z-50 w-full bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 transition-colors duration-200">
        <div className="flex items-center justify-between px-4 h-16 max-w-md mx-auto">
          <button
            onClick={() => navigate(-1)}
            className="p-2 -ml-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300 transition-colors"
          >
            <span className="material-symbols-outlined text-2xl">arrow_back</span>
          </button>
          <h1 className="text-lg font-bold text-center flex-1 pr-8">Detalhes da Consulta</h1>
        </div>
      </header>

      {/* Main Content */}
      <main className="pt-20 px-4 max-w-md mx-auto space-y-6 text-left">
        <section className="flex flex-col items-center justify-center py-6 text-center">
          <div className="flex items-center gap-2 px-4 py-2 bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 rounded-full">
            <span className="material-symbols-outlined font-variation-settings-fill text-xl">check_circle</span>
            <span className="text-sm font-semibold tracking-wide uppercase">Confirmado</span>
          </div>
          <p className="mt-4 text-center text-slate-500 dark:text-slate-400 text-sm px-4">
            Sua consulta está agendada. Prepare-se para falar com o médico no horário marcado.
          </p>
        </section>

        {/* Info Cards */}
        <div className="space-y-3 text-left">
          <div className="flex items-center gap-4 p-4 bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-100 dark:border-slate-700 text-left">
            <div className="flex items-center justify-center size-12 rounded-full bg-blue-50 dark:bg-blue-900/30 text-primary shrink-0">
              <span className="material-symbols-outlined text-2xl">stethoscope</span>
            </div>
            <div className="flex-1 text-left">
              <p className="text-xs font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wide text-left">Especialidade</p>
              <p className="text-base font-semibold text-left">Clínico Geral</p>
            </div>
          </div>
          <div className="flex items-center gap-4 p-4 bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-100 dark:border-slate-700 text-left">
            <div className="flex items-center justify-center size-12 rounded-full bg-blue-50 dark:bg-blue-900/30 text-primary shrink-0 text-left">
              <span className="material-symbols-outlined text-2xl">calendar_month</span>
            </div>
            <div className="flex-1 text-left">
              <p className="text-xs font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wide text-left">Data e Horário</p>
              <p className="text-base font-semibold text-left">12 de Outubro, 2023</p>
              <p className="text-sm text-slate-600 dark:text-slate-300 text-left">14:30 • Quinta-feira</p>
            </div>
          </div>
        </div>
      </main>

      {/* Bottom Action Bar */}
      <div className="fixed bottom-0 w-full bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 p-4 pb-8">
        <div className="max-w-md mx-auto flex flex-col gap-3">
          <button className="w-full h-14 bg-primary hover:bg-blue-600 text-white font-semibold rounded-xl shadow-lg flex items-center justify-center gap-2 group">
            <span className="material-symbols-outlined group-hover:animate-pulse">videocam</span>
            Entrar na Consulta
          </button>
          <button
            onClick={() => navigate('/cancel-appointment')}
            className="w-full py-3 text-red-500 dark:text-red-400 text-sm font-medium hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors"
          >
            Cancelar agendamento
          </button>
        </div>
      </div>
    </div>
  );
};

export default AppointmentDetails;
