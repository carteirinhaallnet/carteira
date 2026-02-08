import React from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useTheme } from '../context/ThemeContext';

const LegalPartnerDetails: React.FC = () => {
  const navigate = useNavigate();
  const { theme } = useTheme();
  const { id: _id } = useParams();

  return (
    <div className={`min-h-screen ${theme === 'dark' ? 'bg-background-dark text-white' : 'bg-background-light text-text-main-light'}`}>
      <header className={`sticky top-0 z-10 flex items-center px-4 py-4 ${theme === 'dark' ? 'bg-surface-dark' : 'bg-white'} border-b border-divider-light dark:border-divider-dark`}>
        <button onClick={() => navigate(-1)} className="p-2 rounded-full hover:bg-black/5 dark:hover:bg-white/5">
          <span className="material-symbols-outlined">arrow_back</span>
        </button>
        <h1 className="flex-1 text-center text-lg font-bold">Detalhes do NPJ</h1>
        <div className="w-10"></div>
      </header>

      <main className="p-5 flex flex-col gap-6">
        <div className="flex flex-col items-center gap-4 text-center">
          <div className="w-20 h-20 rounded-full bg-gray-100 dark:bg-gray-800 flex items-center justify-center text-gray-400">
            <span className="material-symbols-outlined !text-4xl">account_balance</span>
          </div>
          <div>
            <h2 className="text-2xl font-black">NPJ Mackenzie</h2>
            <p className="text-text-sub-light dark:text-text-sub-dark">Núcleo de Prática Jurídica</p>
          </div>
        </div>

        <section className="grid grid-cols-2 gap-3">
          <div className={`${theme === 'dark' ? 'bg-surface-dark' : 'bg-white'} p-4 rounded-xl border border-divider-light dark:border-divider-dark flex flex-col items-center gap-1`}>
            <span className="material-symbols-outlined text-primary">location_on</span>
            <span className="text-xs text-text-sub-light">Endereço</span>
            <span className="text-xs font-bold text-center">Rua Maria Antonia, 403</span>
          </div>
          <div className={`${theme === 'dark' ? 'bg-surface-dark' : 'bg-white'} p-4 rounded-xl border border-divider-light dark:border-divider-dark flex flex-col items-center gap-1`}>
            <span className="material-symbols-outlined text-primary">schedule</span>
            <span className="text-xs text-text-sub-light">Horário</span>
            <span className="text-xs font-bold text-center">09:00 - 18:00</span>
          </div>
        </section>

        <section>
          <h3 className="text-lg font-bold mb-4">Áreas de Atuação</h3>
          <div className="flex flex-wrap gap-2">
            {['Direito Civil', 'Direito da Família', 'Direito do Consumidor', 'Direito do Trabalho'].map((area) => (
              <span key={area} className="px-3 py-1.5 bg-primary/10 text-primary text-xs font-bold rounded-lg uppercase">
                {area}
              </span>
            ))}
          </div>
        </section>

        <section>
          <h3 className="text-lg font-bold mb-4">Sobre o Núcleo</h3>
          <p className="text-sm leading-relaxed text-text-sub-light dark:text-text-sub-dark">
            O NPJ Mackenzie presta assistência jurídica gratuita à população carente e sócios CÍRCULO.
            O atendimento é realizado por alunos sob supervisão de advogados experientes e professores da instituição.
          </p>
        </section>
      </main>

      <footer className={`fixed bottom-0 left-0 right-0 p-4 border-t border-divider-light dark:border-divider-dark ${theme === 'dark' ? 'bg-surface-dark' : 'bg-white'}`}>
        <button
          onClick={() => navigate('/schedule-legal')}
          className="w-full h-14 bg-primary hover:bg-blue-600 text-white font-bold rounded-xl shadow-lg transition-all flex items-center justify-center gap-2"
        >
          Agendar Orientação
        </button>
      </footer>
    </div>
  );
};

export default LegalPartnerDetails;
