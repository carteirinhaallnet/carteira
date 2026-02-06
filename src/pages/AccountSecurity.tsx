import React from 'react';
import { useNavigate } from 'react-router-dom';

const AccountSecurity: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="bg-background-light dark:bg-background-dark min-h-screen flex flex-col font-display antialiased selection:bg-primary-green selection:text-background-dark transition-colors duration-300">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-background-light/95 dark:bg-background-dark/95 backdrop-blur-sm px-4 py-4 flex items-center justify-between border-b border-transparent transition-colors">
        <button
          onClick={() => navigate(-1)}
          aria-label="Voltar"
          className="flex items-center justify-center p-2 rounded-full hover:bg-black/5 dark:hover:bg-white/10 transition-colors text-neutral-900 dark:text-white"
        >
          <span className="material-symbols-outlined">arrow_back</span>
        </button>
        <h1 className="text-lg font-bold text-neutral-900 dark:text-white tracking-tight">Segurança</h1>
        <div className="w-10"></div>
      </header>

      {/* Main Content */}
      <main className="flex-1 w-full max-w-md mx-auto p-4 flex flex-col gap-6">
        {/* Security Options Group */}
        <section className="bg-surface-light dark:bg-surface-dark-green rounded-xl shadow-sm overflow-hidden border border-neutral-100 dark:border-white/5">
          {/* Change Password */}
          <button
            onClick={() => navigate('/reset-password')}
            className="w-full flex items-center justify-between p-4 min-h-[64px] hover:bg-neutral-50 dark:hover:bg-white/5 transition-colors group"
          >
            <div className="flex items-center gap-3">
              <div className="flex items-center justify-center w-10 h-10 rounded-full bg-primary-green/10 text-green-700 dark:text-primary-green">
                <span className="material-symbols-outlined text-[20px]">lock</span>
              </div>
              <span className="text-base font-medium text-neutral-900 dark:text-white text-left">Alterar Senha</span>
            </div>
            <span className="material-symbols-outlined text-neutral-400 dark:text-neutral-500 group-hover:text-primary-green transition-colors">chevron_right</span>
          </button>
          <div className="h-px bg-neutral-100 dark:bg-white/5 mx-4"></div>
          {/* 2FA */}
          <div className="flex items-center justify-between p-4 min-h-[64px]">
            <div className="flex items-center gap-3">
              <div className="flex items-center justify-center w-10 h-10 rounded-full bg-primary-green/10 text-green-700 dark:text-primary-green">
                <span className="material-symbols-outlined text-[20px]">verified_user</span>
              </div>
              <div className="flex flex-col items-start text-left">
                <span className="text-base font-medium text-neutral-900 dark:text-white">Verificação em duas etapas</span>
                <span className="text-xs text-neutral-500 dark:text-neutral-400">Recomendado</span>
              </div>
            </div>
            <label className="relative flex h-[31px] w-[51px] cursor-pointer items-center rounded-full border-none bg-neutral-200 dark:bg-neutral-600 p-0.5 has-[:checked]:justify-end has-[:checked]:bg-primary-green transition-all duration-300">
              <div className="h-full w-[27px] rounded-full bg-white shadow-sm transition-all duration-300"></div>
              <input defaultChecked className="invisible absolute" type="checkbox"/>
            </label>
          </div>
          <div className="h-px bg-neutral-100 dark:bg-white/5 mx-4"></div>
          {/* Biometrics */}
          <div className="flex items-center justify-between p-4 min-h-[64px]">
            <div className="flex items-center gap-3">
              <div className="flex items-center justify-center w-10 h-10 rounded-full bg-primary-green/10 text-green-700 dark:text-primary-green">
                <span className="material-symbols-outlined text-[20px]">fingerprint</span>
              </div>
              <span className="text-base font-medium text-neutral-900 dark:text-white">Biometria</span>
            </div>
            <label className="relative flex h-[31px] w-[51px] cursor-pointer items-center rounded-full border-none bg-neutral-200 dark:bg-neutral-600 p-0.5 has-[:checked]:justify-end has-[:checked]:bg-primary-green transition-all duration-300">
              <div className="h-full w-[27px] rounded-full bg-white shadow-sm transition-all duration-300"></div>
              <input className="invisible absolute" type="checkbox"/>
            </label>
          </div>
        </section>

        {/* Connected Devices Section */}
        <section>
          <h3 className="text-lg font-bold text-neutral-900 dark:text-white mb-4 px-1">Dispositivos conectados</h3>
          <div className="space-y-3">
            {/* Current Device */}
            <div className="bg-surface-light dark:bg-surface-dark-green p-4 rounded-xl border border-primary-green/30 shadow-sm relative overflow-hidden">
              <div className="absolute top-0 right-0 px-3 py-1 bg-primary-green/20 rounded-bl-xl">
                <span className="text-[10px] font-bold text-green-800 dark:text-primary-green uppercase tracking-wider">Atual</span>
              </div>
              <div className="flex items-start gap-4">
                <div className="shrink-0 w-12 h-12 rounded-full bg-neutral-100 dark:bg-white/5 flex items-center justify-center">
                  <span className="material-symbols-outlined text-neutral-600 dark:text-neutral-300">smartphone</span>
                </div>
                <div className="flex-1 min-w-0">
                  <h4 className="text-base font-semibold text-neutral-900 dark:text-white truncate">iPhone 13 Pro</h4>
                  <p className="text-sm text-neutral-500 dark:text-neutral-400 mt-0.5">São Paulo, SP • CÍRCULO App</p>
                  <div className="flex items-center gap-1.5 mt-2">
                    <div className="w-2 h-2 rounded-full bg-primary-green animate-pulse"></div>
                    <span className="text-xs font-medium text-green-700 dark:text-primary-green">Online agora</span>
                  </div>
                </div>
              </div>
            </div>
            {/* Other Device 1 */}
            <div className="bg-surface-light dark:bg-surface-dark-green p-4 rounded-xl border border-neutral-100 dark:border-white/5 shadow-sm">
              <div className="flex items-start gap-4">
                <div className="shrink-0 w-12 h-12 rounded-full bg-neutral-100 dark:bg-white/5 flex items-center justify-center">
                  <span className="material-symbols-outlined text-neutral-600 dark:text-neutral-300">laptop_mac</span>
                </div>
                <div className="flex-1 min-w-0">
                  <h4 className="text-base font-semibold text-neutral-900 dark:text-white truncate">MacBook Air</h4>
                  <p className="text-sm text-neutral-500 dark:text-neutral-400 mt-0.5">Rio de Janeiro, RJ • Chrome</p>
                  <p className="text-xs text-neutral-400 dark:text-neutral-500 mt-1">Último acesso há 2 dias</p>
                </div>
                <button aria-label="Desconectar dispositivo" className="shrink-0 text-neutral-400 hover:text-red-500 transition-colors p-2">
                  <span className="material-symbols-outlined">logout</span>
                </button>
              </div>
            </div>
          </div>
          <div className="mt-6 text-center">
            <button className="text-primary-green font-semibold text-sm hover:text-green-400 transition-colors py-2 px-4 rounded-lg hover:bg-primary-green/5">
              Sair de todos os dispositivos
            </button>
          </div>
        </section>
      </main>
    </div>
  );
};

export default AccountSecurity;
