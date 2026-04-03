import React from 'react';
import { useNavigate } from 'react-router-dom';

const PrivacyData: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="relative flex h-full w-full max-w-md flex-col bg-background-light dark:bg-background-dark overflow-x-hidden min-h-screen mx-auto transition-colors duration-300">
      {/* Header */}
      <header className="sticky top-0 z-10 flex items-center bg-background-light dark:bg-background-dark p-4 pb-2 justify-between">
        <button
          onClick={() => navigate(-1)}
          className="text-[#111813] dark:text-white flex size-12 shrink-0 items-center justify-center rounded-full hover:bg-gray-200 dark:hover:bg-gray-800 transition-colors"
        >
          <span className="material-symbols-outlined" style={{ fontSize: '24px' }}>arrow_back</span>
        </button>
        <h2 className="text-[#111813] dark:text-white text-lg font-bold leading-tight tracking-[-0.015em] flex-1 text-center pr-12">Privacidade</h2>
      </header>

      {/* Preferences Section */}
      <section className="mt-4">
        <h3 className="text-[#111813] dark:text-white text-lg font-bold leading-tight tracking-[-0.015em] px-6 pb-4 pt-2">Preferências</h3>
        <div className="flex flex-col gap-2 px-4">
          {/* Analytics Toggle */}
          <div className="flex items-center gap-4 bg-white dark:bg-surface-dark-green p-4 rounded-xl shadow-sm border border-gray-100 dark:border-gray-800 justify-between">
            <div className="flex items-center gap-3 overflow-hidden">
              <div className="flex items-center justify-center size-10 rounded-full bg-blue-50 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400 shrink-0">
                <span className="material-symbols-outlined">analytics</span>
              </div>
              <div className="flex flex-col">
                <p className="text-[#111813] dark:text-white text-base font-semibold leading-normal truncate text-left">Permitir Analytics</p>
                <p className="text-gray-500 dark:text-gray-400 text-xs leading-normal truncate">Ajude a melhorar o app</p>
              </div>
            </div>
            <div className="shrink-0">
              <label className="relative flex h-[31px] w-[51px] cursor-pointer items-center rounded-full border-none bg-[#f0f4f2] dark:bg-gray-700 p-0.5 has-[:checked]:justify-end has-[:checked]:bg-primary-green transition-colors">
                <div className="h-full w-[27px] rounded-full bg-white shadow-sm"></div>
                <input defaultChecked className="invisible absolute" type="checkbox"/>
              </label>
            </div>
          </div>
          {/* Location Toggle */}
          <div className="flex items-center gap-4 bg-white dark:bg-surface-dark-green p-4 rounded-xl shadow-sm border border-gray-100 dark:border-gray-800 justify-between">
            <div className="flex items-center gap-3 overflow-hidden">
              <div className="flex items-center justify-center size-10 rounded-full bg-purple-50 text-purple-600 dark:bg-purple-900/30 dark:text-purple-400 shrink-0">
                <span className="material-symbols-outlined">location_on</span>
              </div>
              <div className="flex flex-col">
                <p className="text-[#111813] dark:text-white text-base font-semibold leading-normal truncate text-left">Localização</p>
                <p className="text-gray-500 dark:text-gray-400 text-xs leading-normal truncate">Ofertas perto de você</p>
              </div>
            </div>
            <div className="shrink-0">
              <label className="relative flex h-[31px] w-[51px] cursor-pointer items-center rounded-full border-none bg-[#f0f4f2] dark:bg-gray-700 p-0.5 has-[:checked]:justify-end has-[:checked]:bg-primary-green transition-colors">
                <div className="h-full w-[27px] rounded-full bg-white shadow-sm"></div>
                <input className="invisible absolute" type="checkbox"/>
              </label>
            </div>
          </div>
        </div>
      </section>

      {/* LGPD Section */}
      <section className="mt-8 flex-1">
        <h3 className="text-[#111813] dark:text-white text-lg font-bold leading-tight tracking-[-0.015em] px-6 pb-4 pt-2">LGPD e Dados</h3>
        <div className="px-4 flex flex-col gap-3">
          <button className="flex items-center justify-between w-full bg-white dark:bg-surface-dark-green p-4 rounded-xl shadow-sm border border-gray-100 dark:border-gray-800 group active:scale-[0.98] transition-all">
            <div className="flex items-center gap-3 text-left">
              <div className="flex items-center justify-center size-10 rounded-full bg-emerald-50 text-emerald-600 dark:bg-emerald-900/30 dark:text-emerald-400">
                <span className="material-symbols-outlined">download</span>
              </div>
              <span className="text-[#111813] dark:text-white text-base font-medium">Baixar meus dados</span>
            </div>
            <span className="material-symbols-outlined text-gray-400 group-hover:text-primary-green transition-colors">chevron_right</span>
          </button>
          <div className="p-4 bg-gray-50 dark:bg-[#15261d] rounded-xl border border-dashed border-gray-300 dark:border-gray-700">
            <div className="flex gap-3 mb-2">
              <span className="material-symbols-outlined text-gray-500 text-[20px] mt-0.5">info</span>
              <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed text-left">
                De acordo com a Lei Geral de Proteção de Dados (LGPD), você tem o direito de solicitar uma cópia de todos os seus dados pessoais armazenados em nossa plataforma.
              </p>
            </div>
          </div>
        </div>

        {/* Danger Zone */}
        <div className="mt-8 px-4 pb-8">
          <button className="w-full flex items-center justify-center gap-2 py-4 rounded-xl bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 font-semibold border border-transparent hover:border-red-200 active:bg-red-100 transition-colors">
            <span className="material-symbols-outlined">delete</span>
            Excluir minha conta
          </button>
          <p className="text-center text-xs text-gray-400 mt-3 px-6 leading-relaxed">
            Esta ação é irreversível e excluirá todos os seus dados e benefícios acumulados.
          </p>
        </div>
      </section>
    </div>
  );
};

export default PrivacyData;
