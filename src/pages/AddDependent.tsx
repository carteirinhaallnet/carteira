import React from 'react';
import { useNavigate } from 'react-router-dom';

const AddDependent: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="bg-background-light dark:bg-background-dark font-display text-slate-900 dark:text-white h-screen flex flex-col overflow-hidden transition-colors duration-300">
      {/* Top Navigation */}
      <header className="shrink-0 bg-surface-light dark:bg-surface-dark px-4 py-3 flex items-center justify-between border-b border-slate-100 dark:border-gray-800 relative z-20">
        <button
          onClick={() => navigate(-1)}
          className="text-slate-900 dark:text-white flex size-10 shrink-0 items-center justify-center rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
        >
          <span className="material-symbols-outlined">arrow_back</span>
        </button>
        <h1 className="text-lg font-bold leading-tight tracking-tight flex-1 text-center pr-10">Adicionar Dependente</h1>
      </header>

      {/* Progress Bar */}
      <div className="w-full h-1 bg-slate-200 dark:bg-slate-800 shrink-0">
        <div className="h-full bg-primary-blue w-1/2 rounded-r-full"></div>
      </div>

      {/* Scrollable Content */}
      <main className="flex-1 overflow-y-auto no-scrollbar p-4 pb-32 relative w-full max-w-md mx-auto">
        <div className="mt-2 mb-6 text-left">
          <h2 className="text-xl font-bold text-slate-900 dark:text-white">Quem vai aproveitar com você?</h2>
          <p className="text-slate-500 dark:text-slate-400 text-sm">Passo 5 de 10</p>
        </div>

        {/* Info Alert */}
        <div className="flex flex-col gap-3 rounded-2xl bg-blue-50 dark:bg-blue-900/20 border border-blue-100 dark:border-blue-800/30 p-4 mb-6">
          <div className="flex items-start gap-3">
            <span className="material-symbols-outlined text-primary-blue shrink-0 mt-0.5">info</span>
            <div className="flex flex-col gap-1 text-left">
              <p className="text-slate-900 dark:text-white text-sm font-semibold">Quem você pode adicionar?</p>
              <p className="text-slate-600 dark:text-blue-200 text-sm leading-relaxed">Você pode incluir cônjuges, filhos até 21 anos e pais. Aproveitem os benefícios do Círculo juntos!</p>
            </div>
          </div>
        </div>

        {/* Counter Header */}
        <div className="flex items-center justify-between px-1 mb-4">
          <h3 className="text-slate-900 dark:text-white text-base font-bold">Dependentes cadastrados</h3>
          <span className="px-2.5 py-1 rounded-full bg-slate-200 dark:bg-slate-800 text-xs font-bold text-slate-700 dark:text-slate-300">2/5</span>
        </div>

        {/* Dependent List */}
        <div className="flex flex-col gap-3">
          {/* Card 1 */}
          <div className="flex items-center gap-4 bg-surface-light dark:bg-surface-dark px-4 py-4 rounded-xl shadow-sm border border-slate-100 dark:border-slate-800 relative group">
            <div className="shrink-0 relative">
              <div
                className="bg-center bg-no-repeat bg-cover rounded-full h-12 w-12 ring-2 ring-white dark:ring-slate-700"
                style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuDhSZJEHiTTEGxEIVcVLTr-ge5viCKx-wUZf76rn0L8q0ugh38EqI9WXUGxsjJaNOwomEdbo2D33HYRAg8sJtd7lnh608n69F-GQihoIO7wGWNFEv2aTHylIWTg9-dJesVq_05oMgRkNb3QORZAM-sRQ3uo9V7fwyXO-5XE9XNkfPq8YOrRSiyBF4QF7rfpjCAj2hqaXiCzuouOg3ZVhf43aSy3kxaWDph3udTqNj1BRd63FjaZDQrthlyurIUS0AVk7SGxu_1maZA')" }}
              ></div>
            </div>
            <div className="flex flex-col justify-center flex-1 min-w-0 text-left">
              <p className="text-slate-900 dark:text-white text-base font-bold leading-tight truncate">Maria Silva</p>
              <p className="text-slate-500 dark:text-slate-400 text-sm font-medium leading-normal truncate">Esposa</p>
            </div>
            <button className="shrink-0 text-slate-400 hover:text-primary-blue dark:hover:text-primary-blue transition-colors p-2 rounded-full hover:bg-blue-50 dark:hover:bg-blue-900/20">
              <span className="material-symbols-outlined text-[20px]">edit</span>
            </button>
          </div>
          {/* Card 2 */}
          <div className="flex items-center gap-4 bg-surface-light dark:bg-surface-dark px-4 py-4 rounded-xl shadow-sm border border-slate-100 dark:border-slate-800 relative group">
            <div className="shrink-0 relative">
              <div
                className="bg-center bg-no-repeat bg-cover rounded-full h-12 w-12 ring-2 ring-white dark:ring-slate-700"
                style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuB7v1p09_EyI7ot6nmwn8QCEv1H1WicJDIiz2RpH1yvUzRn8ndLxRnS71fGIL8Cq_8E_ISkrlkGMCyKKYeB1VjdlKBBxx5vTCMyWk7AXnFwKW_ew6xOEaI2o3ZJqPC8rFBOppTeBjyRc8Vr0wJCWgbvaJ7g1XsgrCK5nXt0V7PLyUPcZAWGJOt1RQPaJ6lnVpf5nWTRXFhGdKSJEZnIbacgsGaraCycI1Nt0VbiUIUukiFLgf0wMalBMR9Z_uGKlL3IwE6vrcxnGDw')" }}
              ></div>
            </div>
            <div className="flex flex-col justify-center flex-1 min-w-0 text-left">
              <p className="text-slate-900 dark:text-white text-base font-bold leading-tight truncate">João Silva</p>
              <p className="text-slate-500 dark:text-slate-400 text-sm font-medium leading-normal truncate">Filho</p>
            </div>
            <button className="shrink-0 text-slate-400 hover:text-primary-blue dark:hover:text-primary-blue transition-colors p-2 rounded-full hover:bg-blue-50 dark:hover:bg-blue-900/20">
              <span className="material-symbols-outlined text-[20px]">edit</span>
            </button>
          </div>
          {/* Empty slot indicator */}
          <div className="border-2 border-dashed border-slate-200 dark:border-slate-700 rounded-xl p-4 flex items-center justify-center gap-2 text-slate-400 dark:text-slate-500">
            <span className="text-sm font-medium">Você ainda pode adicionar 3 pessoas</span>
          </div>
        </div>
      </main>

      {/* FAB */}
      <div className="absolute bottom-[100px] right-5 z-30">
        <button
          onClick={() => navigate('/edit-dependent')}
          aria-label="Adicionar dependente"
          className="flex items-center justify-center size-14 rounded-full bg-primary-blue text-white shadow-lg hover:bg-blue-600 active:scale-95 transition-all focus:outline-none"
        >
          <span className="material-symbols-outlined text-3xl">add</span>
        </button>
      </div>

      {/* Footer Actions */}
      <footer className="bg-surface-light dark:bg-surface-dark border-t border-slate-200 dark:border-slate-800 p-4 pb-8 flex flex-col gap-3 shrink-0 z-20 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.05)]">
        <button
          onClick={() => navigate('/home')}
          className="w-full h-12 bg-primary-blue hover:bg-blue-600 text-white font-bold rounded-lg flex items-center justify-center transition-colors shadow-sm active:translate-y-0.5"
        >
          Continuar
        </button>
        <button
          onClick={() => navigate('/home')}
          className="w-full h-10 text-slate-500 dark:text-slate-400 font-medium text-sm hover:text-slate-700 dark:hover:text-slate-200 transition-colors"
        >
          Pular esta etapa
        </button>
      </footer>
    </div>
  );
};

export default AddDependent;
