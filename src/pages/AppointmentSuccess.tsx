import React from 'react';
import { useNavigate } from 'react-router-dom';

const AppointmentSuccess: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="bg-background-light dark:bg-background-dark font-display antialiased min-h-screen flex flex-col items-center justify-center transition-colors duration-300">
      <div className="w-full max-w-md bg-white dark:bg-[#1a2e1d] min-h-screen relative flex flex-col shadow-2xl overflow-hidden">
        <div className="flex-1 flex flex-col items-center px-6 pt-12 pb-6 text-center">
          <div className="mb-6 relative">
            <div className="w-24 h-24 rounded-full bg-primary-green/20 flex items-center justify-center animate-bounce">
              <div className="w-16 h-16 rounded-full bg-primary-green flex items-center justify-center shadow-lg shadow-primary-green/40">
                <span className="material-symbols-outlined text-black text-4xl font-bold">check</span>
              </div>
            </div>
          </div>
          <h1 className="text-text-main-light dark:text-white text-[32px] font-bold leading-tight mb-2 text-center">Consulta Agendada!</h1>
          <p className="text-[#618965] dark:text-gray-300 text-base font-normal leading-normal text-center mb-8 px-4">
            Tudo certo! Enviamos os detalhes de confirmação para o seu WhatsApp.
          </p>
          {/* Appointment Card */}
          <div className="w-full bg-background-light dark:bg-background-dark/30 border border-gray-100 dark:border-gray-700 rounded-xl p-5 shadow-sm mb-auto text-left">
            <div className="flex items-start gap-4 mb-4 pb-4 border-b border-gray-200 dark:border-gray-700/50 border-dashed text-left">
              <div className="w-14 h-14 rounded-full bg-gray-200 overflow-hidden flex-shrink-0 border-2 border-white dark:border-gray-600 shadow-sm" style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuBqbE1V_DUdH1mT2WXRqZarIHoe4LpJVz0WBW8s9f5B-NnZ9pesvloRmHuCGD4xoM7lO3mLT3pyIVu4V9POK-zhrTdgvwtAuBr4nBbVqF6QBtujHDFMQKoBbxBs9YQIjtqceA0qbAwfIxoqN1tlBHBv6vU_9BSmc07SX5bLzLKz8Y034z6ObFsStH2Sekssp6BNowEpdonXri3oUp45yabY0E7YXOr1wJh0UQWe8qFtUYK4khYG2h7E0_S1-DPGsHD4ATbjONHWbAA')", backgroundSize: 'cover' }}></div>
              <div className="flex-1 text-left">
                <span className="inline-block px-2 py-0.5 rounded-full bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200 text-xs font-semibold mb-1 text-left">Cardiologia</span>
                <h3 className="text-lg font-bold text-text-main-light dark:text-white leading-tight text-left">Dra. Ana Souza</h3>
              </div>
            </div>
            <div className="grid grid-cols-1 gap-4 text-left">
              <div className="flex items-center gap-3 text-left">
                <div className="w-10 h-10 rounded-lg bg-white dark:bg-gray-800 flex items-center justify-center text-primary-green shadow-sm text-left">
                  <span className="material-symbols-outlined">calendar_month</span>
                </div>
                <div className="text-left">
                  <p className="text-xs text-[#618965] dark:text-gray-400 font-medium uppercase tracking-wider text-left">Data e Hora</p>
                  <p className="text-text-main-light dark:text-white font-semibold text-left">12 Ago • 14:30</p>
                </div>
              </div>
            </div>
          </div>

          <div className="w-full flex flex-col gap-3 mt-6">
            <button className="w-full bg-primary-green hover:bg-green-400 transition-colors text-black font-bold h-14 rounded-lg flex items-center justify-center gap-2 shadow-lg shadow-primary-green/20 active:scale-[0.98]">
              <span className="material-symbols-outlined">event</span>
              Adicionar à Agenda
            </button>
            <button
              onClick={() => navigate('/home')}
              className="w-full bg-transparent hover:bg-gray-50 dark:hover:bg-white/5 text-[#618965] dark:text-gray-300 font-semibold h-12 rounded-lg flex items-center justify-center gap-2 transition-colors"
            >
              Voltar para o Início
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AppointmentSuccess;
