import React from 'react';
import { useNavigate } from 'react-router-dom';

const SelectSpecialty: React.FC = () => {
  const navigate = useNavigate();

  const specialties = [
    { name: 'Clínico Geral', icon: 'stethoscope', color: 'blue' },
    { name: 'Pediatria', icon: 'child_care', color: 'orange' },
    { name: 'Ginecologia', icon: 'female', color: 'pink' },
    { name: 'Psicologia', icon: 'psychology', color: 'purple' },
    { name: 'Cardiologia', icon: 'cardiology', color: 'red', selected: true },
    { name: 'Dermatologia', icon: 'face', color: 'amber' },
  ];

  return (
    <div className="bg-background-light dark:bg-background-dark text-slate-900 dark:white antialiased min-h-screen flex flex-col transition-colors duration-300">
      {/* Top Navigation Bar */}
      <div className="sticky top-0 z-50 bg-background-light/95 dark:bg-background-dark/95 backdrop-blur-sm border-b border-slate-200 dark:border-gray-800">
        <div className="flex items-center justify-between px-4 py-3">
          <button
            onClick={() => navigate(-1)}
            className="flex items-center justify-center w-10 h-10 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors text-slate-900 dark:text-white"
          >
            <span className="material-symbols-outlined">arrow_back</span>
          </button>
          <h1 className="text-base font-semibold text-slate-900 dark:text-white">Agendar Telemedicina</h1>
          <div className="w-10"></div>
        </div>
        {/* Progress Bar */}
        <div className="w-full max-w-md mx-auto px-6 pb-4">
          <div className="flex items-center justify-between gap-2">
            <div className="flex-1 h-1.5 rounded-full bg-primary-blue"></div>
            <div className="flex-1 h-1.5 rounded-full bg-slate-200 dark:bg-slate-700"></div>
            <div className="flex-1 h-1.5 rounded-full bg-slate-200 dark:bg-slate-700"></div>
            <div className="flex-1 h-1.5 rounded-full bg-slate-200 dark:bg-slate-700"></div>
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-2 text-center font-medium">Passo 1 de 4</p>
        </div>
      </div>

      {/* Main Content */}
      <main className="flex-1 flex flex-col w-full max-w-md mx-auto px-4 pt-4 pb-24 text-left">
        <div className="mb-6 text-center">
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white leading-tight mb-2 text-center">Qual especialidade você precisa?</h2>
          <p className="text-slate-500 dark:text-slate-400 text-sm text-center">Selecione uma opção para continuar</p>
        </div>

        {/* Search Bar */}
        <div className="relative mb-8 text-left">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-left">
            <span className="material-symbols-outlined text-slate-400">search</span>
          </div>
          <input className="block w-full pl-10 pr-3 py-3 border-none rounded-xl leading-5 bg-surface-light dark:bg-surface-slate text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-primary-blue shadow-soft" placeholder="Buscar especialidade..." type="text"/>
        </div>

        {/* Specialties Grid */}
        <div className="grid grid-cols-3 gap-3 text-left">
          {specialties.map((spec) => (
            <button
              key={spec.name}
              onClick={() => navigate('/select-patient')}
              className={`group flex flex-col items-center justify-center p-3 rounded-xl bg-surface-light dark:bg-surface-slate border-2 transition-all relative overflow-hidden ${spec.selected ? 'border-primary-blue shadow-md' : 'border-transparent hover:border-primary-blue/20 shadow-card'}`}
            >
              {spec.selected && (
                <div className="absolute top-1 right-1">
                  <span className="material-symbols-outlined text-primary-blue text-[16px] font-variation-settings-fill">check_circle</span>
                </div>
              )}
              <div className={`w-12 h-12 rounded-full flex items-center justify-center mb-2 group-hover:scale-110 transition-transform ${spec.selected ? 'bg-primary-blue/10 text-primary-blue' : 'bg-gray-50 dark:bg-gray-800'}`}>
                <span className="material-symbols-outlined font-variation-settings-fill text-[28px]">{spec.icon}</span>
              </div>
              <span className={`text-xs text-center leading-tight ${spec.selected ? 'font-semibold text-primary-blue dark:text-primary-blue' : 'font-medium text-slate-700 dark:text-slate-200'}`}>{spec.name}</span>
            </button>
          ))}
        </div>
      </main>

      {/* Bottom Action Bar */}
      <div className="fixed bottom-0 left-0 w-full bg-surface-light dark:bg-surface-slate border-t border-slate-200 dark:border-slate-800 p-4 pb-6">
        <div className="max-w-md mx-auto">
          <button
            onClick={() => navigate('/select-patient')}
            className="w-full bg-primary-blue hover:bg-blue-600 text-white font-bold py-3.5 px-4 rounded-xl shadow-lg shadow-primary-blue/30 transition-all active:scale-[0.98] flex items-center justify-center gap-2"
          >
            <span>Continuar</span>
            <span className="material-symbols-outlined text-[20px]">arrow_forward</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default SelectSpecialty;
