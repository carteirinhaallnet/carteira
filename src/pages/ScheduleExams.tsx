import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useTheme } from '../context/ThemeContext';

const ScheduleExams: React.FC = () => {
  const navigate = useNavigate();
  const { theme } = useTheme();

  const labs = [
    { name: 'Laboratório Fleury', location: 'Bela Vista, SP', rating: '4.9' },
    { name: 'A+ Medicina Diagnóstica', location: 'Pinheiros, SP', rating: '4.8' },
    { name: 'Lavoisier', location: 'Consolação, SP', rating: '4.7' },
  ];

  return (
    <div className={`min-h-screen ${theme === 'dark' ? 'bg-background-dark text-white' : 'bg-background-light text-text-main-light'}`}>
      <header className={`sticky top-0 z-10 flex items-center px-4 py-4 ${theme === 'dark' ? 'bg-surface-dark' : 'bg-white'} border-b border-divider-light dark:border-divider-dark`}>
        <button onClick={() => navigate(-1)} className="p-2 rounded-full hover:bg-black/5 dark:hover:bg-white/5">
          <span className="material-symbols-outlined">arrow_back</span>
        </button>
        <h1 className="flex-1 text-center text-lg font-bold">Escolher Laboratório</h1>
        <div className="w-10"></div>
      </header>

      <main className="p-4 flex flex-col gap-4">
        <div className="relative mb-2">
          <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">search</span>
          <input
            type="text"
            placeholder="Buscar laboratório ou bairro"
            className={`w-full h-12 pl-10 pr-4 rounded-xl border border-divider-light dark:border-divider-dark ${theme === 'dark' ? 'bg-surface-dark' : 'bg-white'} focus:ring-2 focus:ring-primary outline-none`}
          />
        </div>

        <h2 className="text-sm font-bold uppercase tracking-widest text-text-sub-light px-1">Unidades Recomendadas</h2>

        <div className="flex flex-col gap-3">
          {labs.map((lab, idx) => (
            <div
              key={idx}
              className={`${theme === 'dark' ? 'bg-surface-dark' : 'bg-white'} p-5 rounded-2xl border border-divider-light dark:border-divider-dark shadow-sm flex items-center justify-between group active:scale-[0.98] transition-all cursor-pointer`}
              onClick={() => {}}
            >
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center text-blue-600">
                  <span className="material-symbols-outlined">biotech</span>
                </div>
                <div>
                  <h3 className="font-bold text-base leading-tight">{lab.name}</h3>
                  <p className="text-xs text-text-sub-light mt-1">{lab.location}</p>
                </div>
              </div>
              <div className="text-right flex flex-col items-end gap-1">
                <div className="flex items-center gap-1 text-yellow-500 text-xs font-bold">
                  <span className="material-symbols-outlined filled !text-[14px]">star</span>
                  {lab.rating}
                </div>
                <span className="material-symbols-outlined text-gray-300">chevron_right</span>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-4 p-4 rounded-xl bg-primary/5 border border-primary/10 flex gap-3">
          <span className="material-symbols-outlined text-primary">verified</span>
          <p className="text-xs text-text-sub-light dark:text-text-sub-dark leading-relaxed">
            Todos os laboratórios listados são parceiros oficiais e atendem aos critérios de qualidade CÍRCULO.
          </p>
        </div>
      </main>
    </div>
  );
};

export default ScheduleExams;
