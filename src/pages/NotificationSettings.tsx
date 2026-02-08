import React from 'react';
import { useNavigate } from 'react-router-dom';

const NotificationSettings: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="bg-background-light dark:bg-background-dark font-display antialiased text-text-main-light dark:text-text-main-dark selection:bg-primary-green/30 min-h-screen flex flex-col">
      {/* Top App Bar */}
      <header className="sticky top-0 z-50 flex items-center justify-between px-4 py-3 bg-surface-light/90 dark:bg-surface-rich-green/90 backdrop-blur-md border-b border-gray-100 dark:border-gray-800/50">
        <button
          onClick={() => navigate(-1)}
          aria-label="Voltar"
          className="flex items-center justify-center w-10 h-10 rounded-full hover:bg-gray-100 dark:hover:bg-white/5 active:scale-95 transition-transform text-text-main-light dark:text-text-main-dark"
        >
          <span className="material-symbols-outlined text-[24px]">arrow_back</span>
        </button>
        <h1 className="text-lg font-bold text-center flex-1 pr-10 truncate">Notificações</h1>
      </header>

      {/* Main Content */}
      <main className="flex-1 w-full max-w-md mx-auto p-4 space-y-6 overflow-y-auto no-scrollbar pb-10">
        {/* Master Toggle Section */}
        <section className="bg-surface-light dark:bg-surface-rich-green rounded-xl shadow-[0_2px_8px_rgba(0,0,0,0.04)] dark:shadow-none overflow-hidden">
          <div className="flex items-center gap-4 p-4">
            <div className="flex items-center justify-center shrink-0 w-12 h-12 rounded-full bg-primary-green/10 text-primary-dark dark:text-primary-green">
              <span className="material-symbols-outlined text-[28px]">notifications_active</span>
            </div>
            <div className="flex-1 min-w-0">
              <h2 className="text-base font-bold leading-tight">Receber Notificações</h2>
              <p className="text-sm text-text-sub-light dark:text-text-sub-dark mt-0.5">Ativar ou desativar todas as notificações</p>
            </div>
            <div className="shrink-0">
              <label className="relative flex h-[31px] w-[51px] cursor-pointer items-center rounded-full border-none bg-gray-200 dark:bg-gray-700 p-0.5 transition-colors has-[:checked]:bg-primary-green">
                <input defaultChecked className="peer sr-only" type="checkbox"/>
                <div className="h-[27px] w-[27px] rounded-full bg-white shadow-sm ring-0 transition-all peer-checked:translate-x-full"></div>
              </label>
            </div>
          </div>
        </section>

        {/* Push Notifications Group */}
        <section>
          <h3 className="px-2 pb-3 text-sm font-semibold text-text-sub-light dark:text-text-sub-dark uppercase tracking-wider">Push Notifications</h3>
          <div className="bg-surface-light dark:bg-surface-rich-green rounded-xl shadow-[0_2px_8px_rgba(0,0,0,0.04)] dark:shadow-none overflow-hidden divide-y divide-gray-100 dark:divide-gray-800">
            {/* Item: Novos Benefícios */}
            <div className="flex items-center gap-4 p-4 hover:bg-gray-50 dark:hover:bg-white/5 transition-colors">
              <div className="flex items-center justify-center shrink-0 w-10 h-10 rounded-lg bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400">
                <span className="material-symbols-outlined text-[24px]">redeem</span>
              </div>
              <div className="flex-1 truncate">
                <p className="text-base font-medium">Novos Benefícios</p>
              </div>
              <div className="shrink-0">
                <label className="relative flex h-[31px] w-[51px] cursor-pointer items-center rounded-full border-none bg-gray-200 dark:bg-gray-700 p-0.5 transition-colors has-[:checked]:bg-primary-green">
                  <input defaultChecked className="peer sr-only" type="checkbox"/>
                  <div className="h-[27px] w-[27px] rounded-full bg-white shadow-sm ring-0 transition-all peer-checked:translate-x-full"></div>
                </label>
              </div>
            </div>
            {/* Item: Resumo de Economia */}
            <div className="flex items-center gap-4 p-4 hover:bg-gray-50 dark:hover:bg-white/5 transition-colors">
              <div className="flex items-center justify-center shrink-0 w-10 h-10 rounded-lg bg-emerald-50 dark:bg-emerald-900/20 text-emerald-600 dark:text-emerald-400">
                <span className="material-symbols-outlined text-[24px]">savings</span>
              </div>
              <div className="flex-1 truncate">
                <p className="text-base font-medium">Resumo de Economia</p>
              </div>
              <div className="shrink-0">
                <label className="relative flex h-[31px] w-[51px] cursor-pointer items-center rounded-full border-none bg-gray-200 dark:bg-gray-700 p-0.5 transition-colors has-[:checked]:bg-primary-green">
                  <input defaultChecked className="peer sr-only" type="checkbox"/>
                  <div className="h-[27px] w-[27px] rounded-full bg-white shadow-sm ring-0 transition-all peer-checked:translate-x-full"></div>
                </label>
              </div>
            </div>
            {/* Item: Lembretes de Consultas */}
            <div className="flex items-center gap-4 p-4 hover:bg-gray-50 dark:hover:bg-white/5 transition-colors">
              <div className="flex items-center justify-center shrink-0 w-10 h-10 rounded-lg bg-purple-50 dark:bg-purple-900/20 text-purple-600 dark:text-purple-400">
                <span className="material-symbols-outlined text-[24px]">calendar_clock</span>
              </div>
              <div className="flex-1 truncate">
                <p className="text-base font-medium">Lembretes de Consultas</p>
              </div>
              <div className="shrink-0">
                <label className="relative flex h-[31px] w-[51px] cursor-pointer items-center rounded-full border-none bg-gray-200 dark:bg-gray-700 p-0.5 transition-colors has-[:checked]:bg-primary-green">
                  <input defaultChecked className="peer sr-only" type="checkbox"/>
                  <div className="h-[27px] w-[27px] rounded-full bg-white shadow-sm ring-0 transition-all peer-checked:translate-x-full"></div>
                </label>
              </div>
            </div>
          </div>
          <p className="px-4 pt-2 text-xs text-text-sub-light dark:text-text-sub-dark">
            Receba alertas sobre seus agendamentos e oportunidades exclusivas.
          </p>
        </section>

        {/* Email Preferences Group */}
        <section>
          <h3 className="px-2 pb-3 text-sm font-semibold text-text-sub-light dark:text-text-sub-dark uppercase tracking-wider">Email</h3>
          <div className="bg-surface-light dark:bg-surface-rich-green rounded-xl shadow-[0_2px_8px_rgba(0,0,0,0.04)] dark:shadow-none overflow-hidden divide-y divide-gray-100 dark:divide-gray-800">
            {/* Item: Newsletter Semanal */}
            <div className="flex items-center gap-4 p-4 hover:bg-gray-50 dark:hover:bg-white/5 transition-colors">
              <div className="flex items-center justify-center shrink-0 w-10 h-10 rounded-lg bg-orange-50 dark:bg-orange-900/20 text-orange-600 dark:text-orange-400">
                <span className="material-symbols-outlined text-[24px]">mail</span>
              </div>
              <div className="flex-1 truncate">
                <p className="text-base font-medium">Newsletter Semanal</p>
              </div>
              <div className="shrink-0">
                <label className="relative flex h-[31px] w-[51px] cursor-pointer items-center rounded-full border-none bg-gray-200 dark:bg-gray-700 p-0.5 transition-colors has-[:checked]:bg-primary-green">
                  <input className="peer sr-only" type="checkbox"/>
                  <div className="h-[27px] w-[27px] rounded-full bg-white shadow-sm ring-0 transition-all peer-checked:translate-x-full"></div>
                </label>
              </div>
            </div>
            {/* Item: Ofertas de Parceiros */}
            <div className="flex items-center gap-4 p-4 hover:bg-gray-50 dark:hover:bg-white/5 transition-colors">
              <div className="flex items-center justify-center shrink-0 w-10 h-10 rounded-lg bg-pink-50 dark:bg-pink-900/20 text-pink-600 dark:text-pink-400">
                <span className="material-symbols-outlined text-[24px]">local_offer</span>
              </div>
              <div className="flex-1 truncate">
                <p className="text-base font-medium">Ofertas de Parceiros</p>
              </div>
              <div className="shrink-0">
                <label className="relative flex h-[31px] w-[51px] cursor-pointer items-center rounded-full border-none bg-gray-200 dark:bg-gray-700 p-0.5 transition-colors has-[:checked]:bg-primary-green">
                  <input defaultChecked className="peer sr-only" type="checkbox"/>
                  <div className="h-[27px] w-[27px] rounded-full bg-white shadow-sm ring-0 transition-all peer-checked:translate-x-full"></div>
                </label>
              </div>
            </div>
          </div>
        </section>
      </main>
      {/* Bottom Decorative / Safe Area Spacer */}
      <div className="h-6"></div>
    </div>
  );
};

export default NotificationSettings;
