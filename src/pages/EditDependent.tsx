import React from 'react';
import { useNavigate } from 'react-router-dom';

const EditDependent: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="font-display bg-background-light dark:bg-background-dark text-text-main-light dark:text-white transition-colors duration-200">
      <div className="relative flex min-h-screen w-full flex-col mx-auto max-w-md bg-background-light dark:bg-background-dark shadow-xl overflow-hidden">
        {/* Header */}
        <header className="sticky top-0 z-20 flex items-center justify-between bg-background-light/95 dark:bg-background-dark/95 backdrop-blur-sm p-4 pb-2 border-b border-transparent dark:border-divider-dark">
          <button
            onClick={() => navigate(-1)}
            aria-label="Voltar"
            className="flex size-10 items-center justify-center rounded-full hover:bg-black/5 dark:hover:bg-white/10 transition-colors text-text-main-light dark:text-white"
          >
            <span className="material-symbols-outlined text-[24px]">arrow_back_ios_new</span>
          </button>
          <h1 className="text-lg font-bold leading-tight tracking-tight text-center flex-1 pr-10">Editar Dependente</h1>
        </header>

        {/* Main Content */}
        <main className="flex-1 flex flex-col p-4 gap-6 pb-24 overflow-y-auto no-scrollbar">
          {/* Avatar Section */}
          <div className="flex flex-col items-center gap-4 pt-2">
            <div className="relative group cursor-pointer">
              <div className="h-32 w-32 rounded-full overflow-hidden border-4 border-white dark:border-surface-light shadow-sm bg-gray-200">
                <img
                  alt="Foto de perfil de mulher jovem sorrindo"
                  className="h-full w-full object-cover"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuA9_PGHryEMZoGPP6hgrI4mfabxb0RCXh-w17c1t4xV4yNXK0Rn1rllLvRxELTwcG9izU3xHOEVsBgVhQVZCXJUTvdzttNyJouFkdpELIM4pEGSTToTRmlf06P6_igoeNrbYezSTv5rQB2WRcRUMfs9f49o4Bw3_G_HpXGZ6Az-GI2t8sRPphIaRnwwHJuiEr1aoe1TcmHKvntZi90GEcTlfRIeWM5cGWsdxvSxdAMVf09Ij-rNZUcLEL-Ey-hKBqxHCcDndXZF5FA"
                />
              </div>
              <div className="absolute bottom-0 right-0 bg-primary-blue text-white rounded-full p-2 border-4 border-background-light dark:border-background-dark flex items-center justify-center">
                <span className="material-symbols-outlined text-[20px]">photo_camera</span>
              </div>
            </div>
            <button className="text-primary-blue font-semibold text-base hover:text-blue-700 transition-colors">
              Alterar foto
            </button>
          </div>

          {/* Form Fields */}
          <form className="flex flex-col gap-5 text-left">
            <div className="flex flex-col gap-1.5">
              <label className="text-text-main-light dark:text-gray-200 text-sm font-medium ml-1" htmlFor="name">Nome Completo</label>
              <input
                className="form-input w-full rounded-xl border border-[#dadfe7] dark:border-gray-600 bg-surface-light dark:bg-surface-slate text-text-main-light dark:text-white h-12 px-4 focus:ring-2 focus:ring-primary-blue/20 focus:border-primary-blue transition-all"
                id="name"
                defaultValue="Mariana Silva"
                type="text"
              />
            </div>
            <div className="flex gap-4">
              <div className="flex flex-col gap-1.5 flex-1">
                <label className="text-text-main-light dark:text-gray-200 text-sm font-medium ml-1" htmlFor="relationship">Parentesco</label>
                <div className="relative">
                  <select
                    className="form-select w-full rounded-xl border border-[#dadfe7] dark:border-gray-600 bg-surface-light dark:bg-surface-slate text-text-main-light dark:text-white h-12 pl-4 pr-10 focus:ring-2 focus:ring-primary-blue/20 focus:border-primary-blue transition-all appearance-none cursor-pointer"
                    id="relationship"
                    defaultValue="filha"
                  >
                    <option value="filha">Filha</option>
                    <option value="filho">Filho</option>
                    <option value="esposa">Esposa</option>
                    <option value="marido">Marido</option>
                  </select>
                  <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-3 text-text-sub-light">
                    <span className="material-symbols-outlined text-[20px]">expand_more</span>
                  </div>
                </div>
              </div>
              <div className="flex flex-col gap-1.5 flex-1">
                <label className="text-text-main-light dark:text-gray-200 text-sm font-medium ml-1" htmlFor="dob">Nascimento</label>
                <input
                  className="form-input w-full rounded-xl border border-[#dadfe7] dark:border-gray-600 bg-surface-light dark:bg-surface-slate text-text-main-light dark:text-white h-12 px-4 focus:ring-2 focus:ring-primary-blue/20 focus:border-primary-blue transition-all"
                  id="dob"
                  defaultValue="12/05/2010"
                  type="text"
                />
              </div>
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="text-text-main-light dark:text-gray-200 text-sm font-medium ml-1" htmlFor="cpf">CPF</label>
              <input
                className="form-input w-full rounded-xl border border-[#dadfe7] dark:border-gray-600 bg-surface-light dark:bg-surface-slate text-text-main-light dark:text-white h-12 px-4 focus:ring-2 focus:ring-primary-blue/20 focus:border-primary-blue transition-all"
                id="cpf"
                defaultValue="123.456.789-00"
                type="text"
              />
            </div>
          </form>

          {/* Access Card */}
          <div className="mt-2">
            <button
              onClick={() => navigate('/create-dependent-access')}
              className="w-full flex items-center justify-between p-4 bg-surface-light dark:bg-surface-slate border border-[#dadfe7] dark:border-gray-600 rounded-xl shadow-sm active:scale-[0.99] transition-transform group text-left"
            >
              <div className="flex items-center gap-4">
                <div className="size-10 rounded-full bg-primary-blue/10 flex items-center justify-center text-primary-blue group-hover:bg-primary-blue group-hover:text-white transition-colors">
                  <span className="material-symbols-outlined">lock_person</span>
                </div>
                <div className="flex flex-col items-start text-left">
                  <span className="text-base font-semibold text-text-main-light dark:text-white">Criar acesso do dependente</span>
                  <span className="text-sm text-text-sub-light">Gerenciar login e senha</span>
                </div>
              </div>
              <span className="material-symbols-outlined text-text-sub-light">chevron_right</span>
            </button>
          </div>
        </main>

        {/* Footer Actions */}
        <div className="absolute bottom-0 left-0 w-full p-4 bg-background-light/80 dark:bg-background-dark/80 backdrop-blur-md border-t border-transparent dark:border-divider-dark z-20 flex flex-col gap-3">
          <button
            onClick={() => navigate(-1)}
            className="w-full bg-primary-blue hover:bg-blue-700 text-white h-12 rounded-xl font-semibold text-base shadow-lg shadow-primary-blue/20 transition-all active:scale-[0.98]"
          >
            Salvar Alterações
          </button>
          <button className="w-full h-10 rounded-xl font-medium text-sm text-red-600 hover:text-red-700 dark:text-red-400 transition-colors flex items-center justify-center gap-2">
            <span className="material-symbols-outlined text-[18px]">delete</span>
            Remover Dependente
          </button>
        </div>
      </div>
    </div>
  );
};

export default EditDependent;
