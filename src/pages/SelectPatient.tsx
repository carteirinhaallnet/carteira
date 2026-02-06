import React from 'react';
import { useNavigate } from 'react-router-dom';

const SelectPatient: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="font-display bg-background-light dark:bg-background-dark text-slate-900 dark:text-white min-h-screen flex flex-col antialiased selection:bg-primary/30 transition-colors duration-300">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-surface-light/80 dark:bg-background-dark/80 backdrop-blur-md border-b border-gray-200 dark:border-gray-800">
        <div className="flex items-center justify-between px-4 py-3 max-w-lg mx-auto w-full">
          <button
            onClick={() => navigate(-1)}
            aria-label="Voltar"
            className="flex items-center justify-center w-10 h-10 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors text-slate-900 dark:text-white"
          >
            <span className="material-symbols-outlined">arrow_back</span>
          </button>
          <h1 className="text-base font-semibold text-slate-900 dark:text-white truncate">Agendar Telemedicina</h1>
          <div className="w-10"></div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 w-full max-w-lg mx-auto flex flex-col p-4 pb-24 text-left">
        {/* Progress Bar */}
        <div className="flex flex-col gap-2 mb-8 mt-2 text-left">
          <div className="flex justify-between items-end text-left">
            <span className="text-sm font-medium text-slate-900 dark:text-white text-left">Etapa 2 de 4</span>
            <span className="text-xs text-slate-500 dark:text-slate-400 text-left">50%</span>
          </div>
          <div className="h-2 w-full bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden text-left">
            <div className="h-full bg-primary rounded-full" style={{ width: '50%' }}></div>
          </div>
        </div>

        {/* Headline */}
        <div className="mb-6 text-center">
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white tracking-tight text-center">Quem vai ser atendido?</h2>
          <p className="text-slate-500 dark:text-slate-400 mt-2 text-sm text-center">Selecione o paciente para a consulta.</p>
        </div>

        {/* Patient List */}
        <div className="flex flex-col gap-4 text-left">
          {/* Card 1: Titular (Selected) */}
          <label className="group relative cursor-pointer text-left">
            <input defaultChecked className="peer sr-only" name="patient" type="radio" value="joao"/>
            <div className="flex items-center p-4 rounded-xl border-2 border-transparent bg-surface-light dark:bg-surface-slate shadow-sm ring-1 ring-gray-200 dark:ring-gray-700 transition-all duration-200 peer-checked:ring-primary peer-checked:border-primary peer-checked:bg-primary/5 dark:peer-checked:bg-primary/10 text-left">
              {/* Avatar */}
              <div className="relative shrink-0 mr-4">
                <img
                  alt="Foto de João da Silva"
                  className="h-14 w-14 rounded-full object-cover border-2 border-white dark:border-gray-600 shadow-sm"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuDGPFwu5VEPl_OyqMbR89UT9leo2F-2IoDsp2BuCDaxkrhuGh8i7m1mXRDtu24iQDR32GBX1puspa9R6SDDYCNuXwiN9WHV02Nz8BiAzM3KkjIFVeFNe6mRyUq4_cNC4tQBMrqF4nh02YD94bqRwxPj2IVmUP02QHI5OAq5CR45PbLZlY2hci-97y57JNeRysA4h_95lrxvHWRndaYWiWuhuXcdl-NZgE7hsbec52iL_RF54TeNsnHO9yx2r9Uffr1IsMKe3gK3viE"
                />
                <div className="absolute bottom-0 right-0 h-3.5 w-3.5 bg-green-500 border-2 border-white dark:border-gray-800 rounded-full"></div>
              </div>
              {/* Info */}
              <div className="flex flex-col grow text-left">
                <span className="font-semibold text-slate-900 dark:text-white text-base text-left">João da Silva</span>
                <span className="text-sm text-slate-500 dark:text-slate-400 text-left">Titular</span>
              </div>
              {/* Radio Indicator */}
              <div className="h-6 w-6 rounded-full border-2 border-gray-300 dark:border-gray-600 flex items-center justify-center group-hover:border-primary transition-colors peer-checked:border-primary peer-checked:bg-primary relative">
                <div className="h-2.5 w-2.5 bg-white rounded-full opacity-0 peer-checked:opacity-100 transition-opacity"></div>
              </div>
            </div>
          </label>
        </div>
      </main>

      {/* Sticky Footer */}
      <footer className="fixed bottom-0 left-0 w-full bg-surface-light dark:bg-background-dark border-t border-gray-200 dark:border-gray-800 p-4 pb-8 z-40">
        <div className="max-w-lg mx-auto w-full">
          <button
            onClick={() => navigate('/date-time')}
            className="w-full bg-primary hover:bg-blue-600 active:bg-blue-700 text-white font-bold h-14 rounded-lg shadow-lg shadow-blue-500/20 transition-all transform active:scale-[0.98] flex items-center justify-center gap-2 text-lg"
          >
            <span>Continuar</span>
            <span className="material-symbols-outlined text-xl">arrow_forward</span>
          </button>
        </div>
      </footer>
    </div>
  );
};

export default SelectPatient;
