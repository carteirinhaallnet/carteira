import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTheme } from '../context/ThemeContext';

const ScheduleLegal: React.FC = () => {
  const navigate = useNavigate();
  const { theme } = useTheme();
  const [selectedDay, setSelectedDay] = useState(15);

  const days = [12, 13, 14, 15, 16];
  const slots = ['09:00', '10:00', '14:00', '15:30'];

  return (
    <div className={`min-h-screen ${theme === 'dark' ? 'bg-background-dark text-white' : 'bg-background-light text-text-main-light'}`}>
      <header className={`sticky top-0 z-10 flex items-center px-4 py-4 ${theme === 'dark' ? 'bg-surface-dark' : 'bg-white'} border-b border-divider-light dark:border-divider-dark`}>
        <button onClick={() => navigate(-1)} className="p-2 rounded-full hover:bg-black/5 dark:hover:bg-white/5">
          <span className="material-symbols-outlined">arrow_back</span>
        </button>
        <h1 className="flex-1 text-center text-lg font-bold">Agendar Orientação</h1>
        <div className="w-10"></div>
      </header>

      <main className="p-5 flex flex-col gap-8 pb-32">
        <section>
          <h3 className="text-sm font-bold uppercase tracking-wider text-text-sub-light mb-4">Selecione o Dia</h3>
          <div className="flex gap-3 overflow-x-auto no-scrollbar pb-2">
            {days.map((day) => (
              <button
                key={day}
                onClick={() => setSelectedDay(day)}
                className={`flex flex-col items-center justify-center min-w-[64px] h-20 rounded-2xl border transition-all ${
                  selectedDay === day
                  ? 'bg-primary text-white border-primary shadow-lg shadow-primary/20'
                  : `${theme === 'dark' ? 'bg-surface-dark' : 'bg-white'} border-divider-light dark:border-divider-dark`
                }`}
              >
                <span className="text-[10px] uppercase font-bold opacity-60">Out</span>
                <span className="text-xl font-black">{day}</span>
              </button>
            ))}
          </div>
        </section>

        <section>
          <h3 className="text-sm font-bold uppercase tracking-wider text-text-sub-light mb-4">Horários Disponíveis</h3>
          <div className="grid grid-cols-2 gap-3">
            {slots.map((slot) => (
              <button
                key={slot}
                className={`py-4 rounded-xl border border-divider-light dark:border-divider-dark font-bold transition-all active:scale-[0.98] ${theme === 'dark' ? 'bg-surface-dark hover:bg-gray-800' : 'bg-white hover:bg-gray-50'}`}
              >
                {slot}
              </button>
            ))}
          </div>
        </section>

        <section className="bg-yellow-50 dark:bg-yellow-900/10 p-4 rounded-xl border border-yellow-100 dark:border-yellow-900/30 flex gap-3">
          <span className="material-symbols-outlined text-yellow-600 dark:text-yellow-500">warning</span>
          <p className="text-xs text-yellow-800 dark:text-yellow-200 leading-relaxed">
            Certifique-se de levar todos os documentos relacionados ao seu caso no dia da consulta.
          </p>
        </section>
      </main>

      <footer className={`fixed bottom-0 left-0 right-0 p-6 border-t border-divider-light dark:border-divider-dark ${theme === 'dark' ? 'bg-surface-dark' : 'bg-white'}`}>
        <button
          onClick={() => navigate('/legal-success')}
          className="w-full h-14 bg-primary hover:bg-blue-600 text-white font-bold rounded-xl shadow-lg transition-all flex items-center justify-center gap-2"
        >
          Confirmar Agendamento
        </button>
      </footer>
    </div>
  );
};

export default ScheduleLegal;
