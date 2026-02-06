import React from 'react';
import { useNavigate } from 'react-router-dom';

const DateTime: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="bg-background-light dark:bg-background-dark font-display text-slate-900 dark:text-white min-h-screen flex justify-center overflow-x-hidden transition-colors duration-300">
      <div className="w-full max-w-md bg-white dark:bg-background-dark min-h-screen flex flex-col relative shadow-xl">
        {/* Header */}
        <header className="flex items-center justify-between p-4 bg-white dark:bg-background-dark sticky top-0 z-10 border-b border-gray-100 dark:border-gray-800">
          <button
            onClick={() => navigate(-1)}
            className="flex items-center justify-center p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 text-slate-900 dark:text-white transition-colors"
          >
            <span className="material-symbols-outlined">arrow_back_ios_new</span>
          </button>
          <h1 className="text-lg font-bold leading-tight flex-1 text-center pr-10">Data e Horário</h1>
        </header>

        {/* Main Content */}
        <main className="flex-1 overflow-y-auto pb-24 text-left">
          {/* Progress Bar */}
          <div className="px-4 py-4 flex flex-col gap-2 text-left">
            <div className="flex justify-between items-end text-left">
              <span className="text-sm font-semibold text-primary">Etapa 3 de 4</span>
              <span className="text-xs text-slate-500 dark:text-slate-400">Agendamento</span>
            </div>
            <div className="h-2 w-full bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden text-left">
              <div className="h-full bg-primary w-3/4 rounded-full"></div>
            </div>
          </div>

          {/* Calendar Grid */}
          <div className="px-4 mb-6 text-left">
            <h2 className="text-xl font-bold mb-4 text-slate-900 dark:text-white text-left">Escolha o dia</h2>
            <div className="grid grid-cols-7 gap-y-2 mb-2 text-center text-left">
              {['D', 'S', 'T', 'Q', 'Q', 'S', 'S'].map((day) => (
                <div key={day} className="text-xs font-medium text-slate-400 uppercase py-2">{day}</div>
              ))}
              <button className="h-10 w-10 mx-auto flex items-center justify-center rounded-full text-sm font-bold text-white bg-primary shadow-md shadow-primary/30">5</button>
            </div>
          </div>

          <div className="h-px bg-gray-100 dark:bg-gray-800 mx-4 mb-6"></div>

          {/* Time Slots */}
          <div className="px-4 mb-4 text-left">
            <h2 className="text-xl font-bold mb-4 text-slate-900 dark:text-white text-left">Horários disponíveis</h2>
            <div className="grid grid-cols-4 gap-3 text-left">
              {['08:00', '08:30', '09:00', '09:30', '10:00', '10:30'].map((time) => (
                <button
                  key={time}
                  className={`py-2 px-1 rounded-lg border text-sm font-medium transition-all ${time === '09:00' ? 'bg-primary text-white font-bold shadow-md shadow-primary/20 ring-2 ring-primary ring-offset-2' : 'border-gray-200 dark:border-gray-700 text-slate-600 dark:text-slate-300 hover:border-primary hover:text-primary'}`}
                >
                  {time}
                </button>
              ))}
            </div>
          </div>
        </main>

        {/* Fixed Bottom Action */}
        <div className="fixed bottom-0 w-full max-w-md bg-white dark:bg-background-dark border-t border-gray-100 dark:border-gray-800 p-4 pb-6">
          <button
            onClick={() => navigate('/review-appointment')}
            className="w-full bg-primary hover:bg-blue-600 text-white font-bold text-lg py-4 rounded-xl shadow-lg shadow-blue-500/30 transition-all flex items-center justify-center gap-2"
          >
            <span>Confirmar Horário</span>
            <span className="material-symbols-outlined">check_circle</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default DateTime;
