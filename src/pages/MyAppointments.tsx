import React from 'react';
import { useNavigate } from 'react-router-dom';

const MyAppointments: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="bg-background-light dark:bg-background-dark text-gray-900 dark:text-gray-100 min-h-screen flex flex-col font-display transition-colors duration-300">
      <header className="sticky top-0 z-50 bg-white dark:bg-surface-navy border-b border-gray-200 dark:border-gray-800 px-4 py-3 shadow-sm">
        <div className="flex items-center justify-between">
          <button
            onClick={() => navigate(-1)}
            className="flex size-10 shrink-0 items-center justify-center rounded-full hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
          >
            <span className="material-symbols-outlined text-2xl">arrow_back</span>
          </button>
          <h1 className="text-lg font-bold leading-tight tracking-tight flex-1 text-center pr-10">Meus Agendamentos</h1>
        </div>
      </header>

      <div className="bg-white dark:bg-surface-navy pt-2 shadow-sm relative z-40">
        <div className="flex px-4">
          <button className="flex flex-col items-center justify-center border-b-[3px] border-primary text-primary pb-3 pt-2 flex-1 font-bold">Próximos</button>
          <button className="flex flex-col items-center justify-center border-b-[3px] border-transparent text-gray-500 dark:text-gray-400 pb-3 pt-2 flex-1 font-bold">Histórico</button>
        </div>
      </div>

      <main className="flex-1 px-4 py-6 space-y-5 overflow-y-auto text-left">
        <p className="text-sm text-gray-500 dark:text-gray-400 px-1 text-left">Você tem <span className="font-semibold text-primary">1 agendamento</span> confirmado.</p>

        <div
          onClick={() => navigate('/appointment-details/1')}
          className="bg-white dark:bg-surface-navy rounded-xl p-5 shadow-sm border border-gray-100 dark:border-gray-800 relative overflow-hidden cursor-pointer text-left"
        >
          <div className="absolute top-0 left-0 w-1.5 h-full bg-primary text-left"></div>
          <div className="flex justify-between items-start mb-4 pl-2 text-left">
            <div className="flex flex-col text-left">
              <span className="text-xs font-bold text-primary uppercase tracking-wider mb-1 text-left">Hoje • 14:00</span>
              <h3 className="text-lg font-bold text-left">Teleconsulta</h3>
            </div>
            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-green-50 dark:bg-green-900/30 text-green-700 dark:text-green-400 text-xs font-bold">
              <span className="material-symbols-outlined text-[16px] font-variation-settings-fill">check_circle</span>
              <span>Confirmado</span>
            </div>
          </div>
          <div className="flex items-center gap-4 mb-6 pl-2 text-left">
            <div className="bg-gray-100 dark:bg-gray-700 rounded-full h-14 w-14 overflow-hidden shrink-0 border-2 border-white dark:border-gray-600 shadow-sm" style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuBNjPsMIWNWQXbLi8E24_rpKwIRS7w_kvZ5txI99GNmOG4U3H1dW6L75kgtQ7_8_i7_61JI6SAeHsqfpYF8V7DmniaKK3HLbe0iMH8-Roep9OrwUwRgV0s1YT86pVARMzLh8eeXVBLeUx28M7AlBfrbhn5wXutiofBFmfqpVAx8YslZISHEXA2Qd-qeGlvRRm_OO5Ht_flhKhDRprNe6z83KZTzyTfhDdZZJv0mGLd2M1dlTGGWzQkOWN497AOgG1Q776Im5VaKqfE')", backgroundSize: 'cover' }}></div>
            <div className="flex flex-col text-left">
              <p className="text-base font-bold leading-tight text-left">Dr. Ana Souza</p>
              <p className="text-sm text-gray-500 text-left">Clínico Geral</p>
            </div>
          </div>
          <button className="w-full flex items-center justify-center gap-2 bg-primary hover:bg-blue-600 text-white font-semibold py-3 px-4 rounded-lg">
            <span className="material-symbols-outlined text-[20px]">videocam</span>
            Entrar na sala
          </button>
        </div>
      </main>
    </div>
  );
};

export default MyAppointments;
