import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useTheme } from '../context/ThemeContext';

const AnnualCheckup: React.FC = () => {
  const navigate = useNavigate();
  const { theme } = useTheme();

  return (
    <div className={`min-h-screen ${theme === 'dark' ? 'bg-background-dark text-white' : 'bg-background-light text-text-main-light'}`}>
      <header className={`sticky top-0 z-10 flex items-center px-4 py-4 ${theme === 'dark' ? 'bg-surface-dark' : 'bg-white'} border-b border-divider-light dark:border-divider-dark`}>
        <button onClick={() => navigate(-1)} className="p-2 rounded-full hover:bg-black/5 dark:hover:bg-white/5">
          <span className="material-symbols-outlined">arrow_back</span>
        </button>
        <h1 className="flex-1 text-center text-lg font-bold">Check-up Anual</h1>
        <div className="w-10"></div>
      </header>

      <main className="p-5 flex flex-col gap-6">
        <section className="bg-slate-900 rounded-2xl p-6 text-white relative overflow-hidden shadow-xl">
          <div className="absolute top-0 right-0 p-4 opacity-20">
            <span className="material-symbols-outlined !text-6xl">diamond</span>
          </div>
          <p className="text-amber-400 text-xs font-bold uppercase tracking-widest mb-1">Benefício Black</p>
          <h2 className="text-2xl font-black mb-2">Prevenção Total</h2>
          <p className="text-sm opacity-80 leading-relaxed mb-6">
            Como assinante Black, você tem direito a um conjunto completo de exames preventivos todos os anos, sem custo adicional.
          </p>
          <div className="bg-white/10 rounded-xl p-3 flex justify-between items-center border border-white/10">
            <span className="text-xs font-bold">DISPONÍVEL ATÉ DEZ/2024</span>
            <span className="material-symbols-outlined text-sm">event</span>
          </div>
        </section>

        <section>
          <h3 className="text-lg font-bold mb-4">Exames Inclusos</h3>
          <div className="grid grid-cols-2 gap-3">
            {[
              { name: 'Hemograma', icon: 'bloodtype' },
              { name: 'Glicemia', icon: 'monitor_heart' },
              { name: 'Colesterol', icon: 'heart_check' },
              { name: 'Urina', icon: 'biotech' },
              { name: 'Raio-X Tórax', icon: 'settings_overscan' },
              { name: 'Eletro', icon: 'ecg' },
            ].map((exam, idx) => (
              <div key={idx} className={`${theme === 'dark' ? 'bg-surface-dark' : 'bg-white'} p-4 rounded-xl border border-divider-light dark:border-divider-dark flex flex-col gap-2 items-center text-center shadow-sm`}>
                <span className="material-symbols-outlined text-primary">{exam.icon}</span>
                <span className="text-xs font-bold">{exam.name}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="bg-blue-50 dark:bg-blue-900/10 p-4 rounded-xl border border-blue-100 dark:border-blue-900/30">
          <div className="flex gap-3">
            <span className="material-symbols-outlined text-primary">info</span>
            <p className="text-xs text-blue-900 dark:text-blue-100 leading-relaxed">
              O agendamento deve ser feito com pelo menos 7 dias de antecedência em um de nossos laboratórios parceiros.
            </p>
          </div>
        </section>
      </main>

      <footer className={`fixed bottom-0 left-0 right-0 p-6 border-t border-divider-light dark:border-divider-dark ${theme === 'dark' ? 'bg-surface-dark' : 'bg-white'}`}>
        <button
          onClick={() => navigate('/schedule-exams')}
          className="w-full h-14 bg-primary hover:bg-blue-600 text-white font-bold rounded-xl shadow-lg transition-all flex items-center justify-center gap-2"
        >
          Agendar Bateria de Exames
        </button>
      </footer>
    </div>
  );
};

export default AnnualCheckup;
