import React from 'react';
import { useNavigate } from 'react-router-dom';

const Profile: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="bg-background-light dark:bg-background-dark font-display text-slate-900 dark:text-slate-100 min-h-screen flex flex-col items-center">
      <div className="w-full max-w-md bg-background-light dark:bg-background-dark min-h-screen flex flex-col shadow-2xl relative">
        {/* Top App Bar */}
        <header className="flex items-center justify-between p-4 sticky top-0 z-10 bg-background-light/90 dark:bg-background-dark/90 backdrop-blur-md">
          <button
            onClick={() => navigate(-1)}
            aria-label="Voltar"
            className="flex items-center justify-center p-2 rounded-full hover:bg-slate-200 dark:hover:bg-slate-800 transition-colors text-slate-800 dark:text-white"
          >
            <span className="material-symbols-outlined text-[24px]">arrow_back</span>
          </button>
          <h1 className="text-lg font-bold text-slate-900 dark:text-white">Meu Perfil</h1>
          <button
            onClick={() => navigate('/settings')}
            aria-label="Configurações"
            className="flex items-center justify-center p-2 rounded-full hover:bg-slate-200 dark:hover:bg-slate-800 transition-colors text-slate-800 dark:text-white"
          >
            <span className="material-symbols-outlined text-[24px]">settings</span>
          </button>
        </header>

        {/* Main Content */}
        <main className="flex-1 px-5 pb-8 flex flex-col gap-6 overflow-y-auto scrollbar-hide">
          {/* Profile Header */}
          <div className="flex flex-col items-center mt-2">
            <div className="relative group cursor-pointer">
              {/* Avatar Image */}
              <div className="w-28 h-28 rounded-full border-4 border-white dark:border-surface-slate shadow-md overflow-hidden bg-slate-200">
                <img
                  alt="Foto de perfil de João da Silva"
                  className="w-full h-full object-cover"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuCKmNpsojr0yeDOWE2lIHdeJZKlvCjDzgh0vfvwqAziE5s7nmbiKXoYJaDSgO1xLEHhx21uvMgVPePdgprNT2dzleGQLdQ_H7TiP63K7bB3P0xrQfrLhNbU_I0LbvkBhLqYHFjQjlRsOicYNQk2-yI5zQr5wL2qPy7t_lIE0OibNev3Mk1zOFaAc1eT5_Ki9qYAE_CYeMfJH30VwdTVL5p6_zG4OBHLGH3JjoaZ7mnjvsXlNEATg1x96ijn6jBkJ54R1_SQaskfYrM"
                />
              </div>
              {/* Edit Overlay Button */}
              <div className="absolute bottom-0 right-0 bg-primary-blue text-white p-2 rounded-full shadow-lg border-2 border-background-light dark:border-background-dark flex items-center justify-center hover:bg-blue-600 transition-colors">
                <span className="material-symbols-outlined text-[18px]">edit</span>
              </div>
            </div>
            <div className="mt-4 text-center">
              <h2 className="text-2xl font-bold text-slate-900 dark:text-white tracking-tight">João da Silva</h2>
              <div className="mt-2 inline-flex items-center gap-1.5 px-3 py-1 bg-primary-blue/10 dark:bg-primary-blue/20 rounded-full">
                <span className="material-symbols-outlined text-primary-blue text-[16px] font-variation-settings-fill">verified</span>
                <span className="text-sm font-semibold text-primary-blue uppercase tracking-wide">Membro Plus</span>
              </div>
            </div>
          </div>

          {/* Savings Hook Card */}
          <div
            onClick={() => navigate('/economy')}
            className="bg-surface-light dark:bg-surface-slate rounded-2xl p-5 shadow-soft border border-slate-100 dark:border-slate-800 flex items-center justify-between cursor-pointer"
          >
            <div className="flex flex-col gap-1">
              <span className="text-sm font-medium text-slate-500 dark:text-slate-400">Economia este mês</span>
              <div className="flex items-baseline gap-1">
                <span className="text-2xl font-bold text-primary-blue">R$ 52,90</span>
                <span className="text-xs font-bold text-green-600 bg-green-100 dark:bg-green-900/30 px-1.5 py-0.5 rounded">+15%</span>
              </div>
            </div>
            <div className="h-12 w-12 rounded-full bg-primary-blue/10 flex items-center justify-center text-primary-blue shrink-0">
              <span className="material-symbols-outlined text-[24px]">savings</span>
            </div>
          </div>

          {/* Grouped Menu List */}
          <nav className="flex flex-col rounded-2xl bg-surface-light dark:bg-surface-slate shadow-soft overflow-hidden border border-slate-100 dark:border-slate-800">
            {/* Item: Dados Pessoais */}
            <button
              onClick={() => navigate('/personal-data')}
              className="group flex items-center gap-4 p-4 border-b border-slate-100 dark:border-slate-700/50 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors text-left"
            >
              <div className="w-10 h-10 rounded-lg bg-blue-50 dark:bg-blue-900/20 flex items-center justify-center text-primary-blue shrink-0">
                <span className="material-symbols-outlined">person</span>
              </div>
              <span className="flex-1 text-base font-medium text-slate-800 dark:text-slate-100">Dados Pessoais</span>
              <span className="material-symbols-outlined text-slate-400">chevron_right</span>
            </button>
            {/* Item: Minha Assinatura */}
            <button
              onClick={() => navigate('/subscription')}
              className="group flex items-center gap-4 p-4 border-b border-slate-100 dark:border-slate-700/50 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors text-left"
            >
              <div className="w-10 h-10 rounded-lg bg-blue-50 dark:bg-blue-900/20 flex items-center justify-center text-primary-blue shrink-0">
                <span className="material-symbols-outlined">loyalty</span>
              </div>
              <span className="flex-1 text-base font-medium text-slate-800 dark:text-slate-100">Minha Assinatura</span>
              <span className="material-symbols-outlined text-slate-400">chevron_right</span>
            </button>
            {/* Item: Dependentes */}
            <button
              onClick={() => navigate('/dependents')}
              className="group flex items-center gap-4 p-4 border-b border-slate-100 dark:border-slate-700/50 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors text-left"
            >
              <div className="w-10 h-10 rounded-lg bg-blue-50 dark:bg-blue-900/20 flex items-center justify-center text-primary-blue shrink-0">
                <span className="material-symbols-outlined">group</span>
              </div>
              <span className="flex-1 text-base font-medium text-slate-800 dark:text-slate-100">Dependentes</span>
              <span className="material-symbols-outlined text-slate-400">chevron_right</span>
            </button>
            {/* Item: Notificações */}
            <button
              onClick={() => navigate('/notifications-settings')}
              className="group flex items-center gap-4 p-4 border-b border-slate-100 dark:border-slate-700/50 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors text-left"
            >
              <div className="w-10 h-10 rounded-lg bg-blue-50 dark:bg-blue-900/20 flex items-center justify-center text-primary-blue shrink-0">
                <span className="material-symbols-outlined">notifications</span>
              </div>
              <div className="flex-1 flex justify-between items-center">
                <span className="text-base font-medium text-slate-800 dark:text-slate-100">Notificações</span>
                <span className="bg-red-500 text-white text-[10px] font-bold px-1.5 h-4 min-w-[16px] flex items-center justify-center rounded-full">2</span>
              </div>
              <span className="material-symbols-outlined text-slate-400">chevron_right</span>
            </button>
            {/* Item: Ajuda */}
            <button
              onClick={() => navigate('/help')}
              className="group flex items-center gap-4 p-4 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors text-left"
            >
              <div className="w-10 h-10 rounded-lg bg-blue-50 dark:bg-blue-900/20 flex items-center justify-center text-primary-blue shrink-0">
                <span className="material-symbols-outlined">help</span>
              </div>
              <span className="flex-1 text-base font-medium text-slate-800 dark:text-slate-100">Ajuda e Suporte</span>
              <span className="material-symbols-outlined text-slate-400">chevron_right</span>
            </button>
          </nav>

          {/* Logout Area */}
          <div className="mt-2 mb-4">
            <button
              onClick={() => navigate('/login')}
              className="w-full flex items-center justify-center gap-2 py-3 rounded-xl text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors font-semibold"
            >
              <span className="material-symbols-outlined">logout</span>
              <span>Sair da conta</span>
            </button>
            <p className="text-center text-xs text-slate-400 mt-2">Versão 2.4.0</p>
          </div>
        </main>
      </div>
    </div>
  );
};

export default Profile;
