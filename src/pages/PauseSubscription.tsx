import React from 'react';
import { useNavigate } from 'react-router-dom';

const PauseSubscription: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="bg-background-light dark:bg-background-dark font-display text-[#111418] dark:text-gray-100 flex justify-center min-h-screen transition-colors duration-300">
      <div className="relative flex h-full min-h-screen w-full max-w-md flex-col overflow-x-hidden bg-background-light dark:bg-background-dark shadow-2xl">
        {/* Header */}
        <header className="flex items-center bg-white dark:bg-surface-dark-gray p-4 pb-2 justify-between sticky top-0 z-10 shadow-sm">
          <button
            onClick={() => navigate(-1)}
            className="text-[#111418] dark:text-white flex size-12 shrink-0 items-center justify-center rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
          >
            <span className="material-symbols-outlined text-[24px]">arrow_back</span>
          </button>
          <h2 className="text-[#111418] dark:text-white text-lg font-bold leading-tight tracking-[-0.015em] flex-1 text-center pr-12">
            Pausar Assinatura
          </h2>
        </header>

        {/* Main Content */}
        <main className="flex-1 flex flex-col pb-24">
          {/* Hero / Savings */}
          <div className="px-4 pt-8 pb-6 text-center">
            <div className="inline-flex items-center justify-center p-3 bg-green-100 dark:bg-green-900/30 rounded-full mb-4">
              <span className="material-symbols-outlined text-green-600 dark:text-green-400 text-3xl font-variation-settings-fill">savings</span>
            </div>
            <h1 className="text-[#111418] dark:text-white tracking-tight text-[32px] font-extrabold leading-tight mb-2">
              Você já economizou <br/>
              <span className="text-green-600 dark:text-green-400">R$ 1.247!</span>
            </h1>
            <p className="text-[#617189] dark:text-gray-400 text-base font-medium">
              Não perca suas conquistas agora.
            </p>
          </div>

          {/* Warning Projection Card */}
          <div className="px-4 mb-6">
            <div className="flex flex-col sm:flex-row items-stretch justify-between gap-4 rounded-xl bg-white dark:bg-surface-dark-gray p-5 shadow-sm border border-gray-100 dark:border-gray-800">
              <div className="flex flex-col gap-2 flex-[2] text-left">
                <div className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-orange-500 text-[20px]">trending_up</span>
                  <p className="text-[#111418] dark:text-white text-base font-bold leading-tight text-left">Perda de economia</p>
                </div>
                <p className="text-[#617189] dark:text-gray-300 text-sm font-normal leading-relaxed text-left">
                  Se você pausar, gastará <span className="font-bold text-red-500">~15% a mais</span> nas suas compras regulares no próximo mês.
                </p>
              </div>
              <div
                className="w-full sm:w-24 h-32 sm:h-auto bg-center bg-no-repeat bg-cover rounded-lg flex-shrink-0"
                style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuBoAEwQlvMVCPy6QgkAqfOwG2S5AXaDeVsOF0MKzkQ-5p4FBhVkKRlFXOFTKrL6fCBa7N_H4fqUtXHtSHM9Q0obH9e6Up6fbElbqwbETWc8PPkM4s-ziz-wH8iuM2gKd3DycuF6LKjufDpJzw3iUCa7bU-fkT71yVSiCMllHci2H9mh3D7DTiltXRUkuoGeQZRPxzbxQv2cOzQM30RsCSvXccNcVdNnawuM2H5JWm-d0N5CQ-OOEJc_tdRPUk6rgMzCK9eyVX4L2Kk')" }}
              ></div>
            </div>
          </div>

          {/* Pause Duration Selector */}
          <div className="flex flex-col gap-3 px-4 mb-6 text-left">
            <p className="text-[#111418] dark:text-white text-sm font-bold uppercase tracking-wider ml-1 mb-1 opacity-70">Tempo de pausa</p>
            <label className="group cursor-pointer relative flex items-center gap-4 rounded-xl border border-solid border-[#dbdfe6] dark:border-gray-700 bg-white dark:bg-surface-dark-gray p-4 transition-all hover:border-primary-blue active:scale-[0.99] has-[:checked]:border-primary-blue has-[:checked]:bg-primary-blue/5 dark:has-[:checked]:bg-primary-blue/10 text-left">
              <input defaultChecked className="peer h-5 w-5 border-2 border-gray-300 dark:border-gray-500 bg-transparent text-primary-blue focus:ring-primary-blue/50 checked:border-primary-blue checked:bg-primary-blue" name="duration" type="radio"/>
              <div className="flex grow flex-col">
                <p className="text-[#111418] dark:text-white text-base font-semibold leading-normal group-has-[:checked]:text-primary-blue">Pausar por 1 mês</p>
                <p className="text-xs text-gray-500 dark:text-gray-400">Retorno automático em 30 dias</p>
              </div>
            </label>
            <label className="group cursor-pointer relative flex items-center gap-4 rounded-xl border border-solid border-[#dbdfe6] dark:border-gray-700 bg-white dark:bg-surface-dark-gray p-4 transition-all hover:border-primary-blue active:scale-[0.99] has-[:checked]:border-primary-blue has-[:checked]:bg-primary-blue/5 dark:has-[:checked]:bg-primary-blue/10 text-left">
              <input className="peer h-5 w-5 border-2 border-gray-300 dark:border-gray-500 bg-transparent text-primary-blue focus:ring-primary-blue/50 checked:border-primary-blue checked:bg-primary-blue" name="duration" type="radio"/>
              <div className="flex grow flex-col">
                <p className="text-[#111418] dark:text-white text-base font-semibold leading-normal group-has-[:checked]:text-primary-blue">Pausar por 3 meses</p>
                <p className="text-xs text-gray-500 dark:text-gray-400">Ideal para viagens longas</p>
              </div>
            </label>
          </div>
        </main>

        {/* Fixed Bottom Actions */}
        <div className="fixed bottom-0 left-0 right-0 max-w-md mx-auto z-20 bg-white dark:bg-surface-dark-gray border-t border-gray-100 dark:border-gray-800 p-4 pb-8 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.1)]">
          <div className="flex flex-col gap-3">
            <button
              onClick={() => navigate(-1)}
              className="flex w-full items-center justify-center rounded-xl bg-primary-blue px-5 py-4 text-white shadow-lg hover:bg-blue-600 hover:scale-[1.01] active:scale-[0.98] transition-all"
            >
              <span className="text-lg font-bold leading-none">Manter meu Plano</span>
            </button>
            <button
              onClick={() => navigate('/exit-survey')}
              className="flex w-full items-center justify-center rounded-xl bg-transparent px-5 py-3 text-gray-500 dark:text-gray-400 hover:text-gray-800 dark:hover:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors font-medium"
            >
              <span className="text-sm">Confirmar e pausar assinatura</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PauseSubscription;
