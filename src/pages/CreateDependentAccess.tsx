import React from 'react';
import { useNavigate } from 'react-router-dom';

const CreateDependentAccess: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="relative flex h-full min-h-screen w-full max-w-[480px] flex-col bg-background-light dark:bg-background-dark shadow-2xl overflow-x-hidden font-display mx-auto transition-colors duration-300">
      {/* Top App Bar */}
      <div className="sticky top-0 z-20 flex items-center bg-surface-light dark:bg-surface-dark p-4 pb-2 justify-between border-b border-gray-100 dark:border-gray-800/50 shadow-sm">
        <button
          onClick={() => navigate(-1)}
          className="text-[#111418] dark:text-white flex size-12 shrink-0 items-center justify-center rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
        >
          <span className="material-symbols-outlined text-[24px]">arrow_back</span>
        </button>
        <h2 className="text-[#111418] dark:text-white text-lg font-bold leading-tight tracking-[-0.015em] flex-1 text-center pr-12">
          Novo Acesso
        </h2>
      </div>

      {/* Main Content */}
      <div className="flex-1 overflow-y-auto pb-24">
        {/* Dependent Profile Section */}
        <div className="flex flex-col items-center pt-8 pb-6 px-4">
          <div className="relative mb-4">
            <div
              className="bg-center bg-no-repeat bg-cover rounded-full h-28 w-28 border-4 border-white dark:border-surface-dark shadow-lg"
              style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuA8Vb-Uh5SflZOap-UYUW0NPgwH7BHtdh9IKE4KeCCUVHdBdma-v8ZyBAd195RQUU5pmXIzBdByVJ5YEOhNXfrMW-IQc0eHqMBX9pzAGNyRdi2gmqoFzW_TmjQ5hib41hD85ZxiNBqiw7IHJfoGoU5XAf-NU6x51L_ZoFWnKght2gFSs6krb-gCZ1uuHVDpOiuBmtuKmxeSur_uAN2E8xPTdf137R17lGcyL6w41EcWe5EkSi-tt794b8_K_4C1gCOCMFs3DgjV8-c')" }}
            ></div>
            <div className="absolute bottom-0 right-0 bg-primary-deep-blue text-white p-1.5 rounded-full border-2 border-white dark:border-surface-dark flex items-center justify-center">
              <span className="material-symbols-outlined text-[18px]">family_restroom</span>
            </div>
          </div>
          <div className="flex flex-col items-center justify-center">
            <p className="text-[#111418] dark:text-white text-[22px] font-bold leading-tight tracking-[-0.015em] text-center">Maria Silva</p>
            <p className="text-[#60718a] dark:text-gray-400 text-base font-normal leading-normal text-center mt-1">Filha</p>
          </div>
        </div>

        {/* Info Box */}
        <div className="px-4 mb-6">
          <div className="flex gap-4 rounded-xl bg-blue-50 dark:bg-blue-900/20 border border-blue-100 dark:border-blue-800 p-5 items-start">
            <span className="material-symbols-outlined text-primary-deep-blue shrink-0 mt-0.5">info</span>
            <div className="flex flex-col gap-1 text-left">
              <p className="text-[#111418] dark:text-white text-base font-bold leading-tight text-left">Acesso Limitado</p>
              <p className="text-[#60718a] dark:text-blue-100/80 text-sm font-normal leading-normal text-left">
                O dependente poderá ver a carteirinha e usar descontos, mas não poderá alterar seu plano.
              </p>
            </div>
          </div>
        </div>

        {/* Password Fields */}
        <div className="flex flex-col gap-5 px-4 text-left">
          <label className="flex flex-col w-full">
            <p className="text-[#111418] dark:text-white text-base font-medium leading-normal pb-2 ml-1 text-left">Crie uma senha de 6 números</p>
            <div className="flex w-full items-center rounded-xl bg-gray-100 dark:bg-gray-700 overflow-hidden focus-within:ring-2 focus-within:ring-primary-deep-blue transition-all">
              <input
                className="flex-1 h-14 bg-transparent border-none p-4 text-[#111418] dark:text-white placeholder:text-[#60718a] text-lg tracking-widest focus:ring-0"
                inputMode="numeric"
                maxLength={6}
                placeholder="******"
                type="password"
              />
              <div className="pr-4 text-[#60718a]">
                <span className="material-symbols-outlined text-[24px]">lock</span>
              </div>
            </div>
          </label>
        </div>

        {/* Delivery Selector */}
        <div className="px-4 mt-8 text-left">
          <p className="text-[#111418] dark:text-white text-base font-medium leading-normal pb-3 ml-1 text-left">Como enviar o acesso?</p>
          <div className="grid grid-cols-2 gap-4">
            {/* WhatsApp Option */}
            <label className="cursor-pointer relative group">
              <input defaultChecked className="peer sr-only" name="delivery_method" type="radio"/>
              <div className="flex flex-col items-center justify-center h-32 rounded-xl border-2 border-transparent bg-white dark:bg-surface-dark shadow-md peer-checked:border-primary-deep-blue peer-checked:bg-blue-50/50 dark:peer-checked:bg-primary-deep-blue/10 transition-all">
                <div className="mb-2 p-2 bg-green-100 dark:bg-green-900/30 rounded-full text-green-600 dark:text-green-400">
                  <span className="material-symbols-outlined text-[32px] block">chat</span>
                </div>
                <span className="text-base font-semibold text-[#111418] dark:text-white">WhatsApp</span>
              </div>
              <div className="absolute top-3 right-3 opacity-0 peer-checked:opacity-100 transition-opacity text-primary-deep-blue">
                <span className="material-symbols-outlined text-[24px] font-variation-settings-fill">check_circle</span>
              </div>
            </label>
            {/* SMS Option */}
            <label className="cursor-pointer relative group">
              <input className="peer sr-only" name="delivery_method" type="radio"/>
              <div className="flex flex-col items-center justify-center h-32 rounded-xl border-2 border-transparent bg-white dark:bg-surface-dark shadow-md peer-checked:border-primary-deep-blue peer-checked:bg-blue-50/50 dark:peer-checked:bg-primary-deep-blue/10 transition-all">
                <div className="mb-2 p-2 bg-gray-100 dark:bg-gray-700/50 rounded-full text-gray-600 dark:text-gray-300">
                  <span className="material-symbols-outlined text-[32px] block">sms</span>
                </div>
                <span className="text-base font-semibold text-[#111418] dark:text-white">SMS</span>
              </div>
            </label>
          </div>
        </div>
      </div>

      {/* Sticky Bottom Button */}
      <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-background-light via-background-light to-transparent dark:from-background-dark dark:via-background-dark pt-8">
        <button
          onClick={() => navigate(-1)}
          className="w-full flex items-center justify-center gap-2 bg-primary-deep-blue hover:bg-blue-700 active:bg-blue-800 text-white text-lg font-bold h-14 rounded-xl shadow-lg shadow-blue-500/30 transition-all transform active:scale-[0.98]"
        >
          <span>Criar Acesso e Enviar</span>
          <span className="material-symbols-outlined text-[20px]">send</span>
        </button>
      </div>
    </div>
  );
};

export default CreateDependentAccess;
