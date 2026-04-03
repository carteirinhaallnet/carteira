import React from 'react';
import { useNavigate } from 'react-router-dom';

const RescheduleAppointment: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="bg-background-light dark:bg-background-dark min-h-screen flex flex-col font-display text-[#111418] dark:text-gray-100 antialiased transition-colors duration-300">
      <div className="sticky top-0 z-50 bg-white dark:bg-[#111418] border-b border-gray-100 dark:border-gray-800">
        <div className="flex items-center justify-between p-4 h-16 max-w-md mx-auto w-full">
          <button
            onClick={() => navigate(-1)}
            className="flex items-center justify-center size-10 text-[#111418] dark:text-white rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
          >
            <span className="material-symbols-outlined text-2xl">arrow_back_ios_new</span>
          </button>
          <h1 className="text-lg font-bold leading-tight tracking-tight">Reagendar</h1>
          <div className="size-10"></div>
        </div>
      </div>

      <main className="flex-1 flex flex-col w-full max-w-md mx-auto overflow-y-auto pb-24 text-left">
        <div className="px-4 pt-6 pb-2 text-left">
          <h2 className="text-base font-semibold mb-3 px-1 text-left">Agendamento anterior</h2>
          <div className="bg-white dark:bg-[#1e293b] p-4 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 flex gap-4 items-center text-left">
            <div className="relative w-16 h-16 shrink-0">
              <div className="w-full h-full rounded-xl bg-gray-200 bg-center bg-cover" style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuBYBQX9vTKHLFUbeN41xtni3kAQiA4ib7wJaMVlPvbeEuquHbAOIOxbu9ttZfnTBEd-ZLcmNJVMeah4TLEdYmzNpL4t500Up2WNA-nJbASSvsTJPX0jlQBS--RTKtA9lFQzt3-YJhyKwvmrl0ZJaR6oewg487K7w04QgVkQLZy7-scNLuz9y0BR6Shb_qT3pnFca4CkaY9F2vRLv-9YlSeZfXPpHgSvj5cWXS3ndsv0tMGpLdDyMBGR-hyCO-Jc-dFiRgVMFyjiPt0')" }}></div>
            </div>
            <div className="flex flex-col flex-1 text-left">
              <span className="text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wide text-left">Clínico Geral</span>
              <h3 className="text-base font-bold text-[#111418] dark:text-white text-left">Dr. Silva</h3>
              <div className="mt-1 flex items-center gap-2 text-left">
                <span className="text-sm text-gray-400 line-through decoration-red-500/50 decoration-2">Qui, 06/02 às 14:00</span>
              </div>
            </div>
          </div>
        </div>

        <div className="px-4 mt-8 text-left">
          <h2 className="text-lg font-bold mb-4 px-1 text-left">Horários disponíveis</h2>
          <div className="grid grid-cols-4 gap-3 text-left">
            {['08:00', '08:30', '09:00', '10:00', '11:30'].map((time) => (
              <button
                key={time}
                className="py-2.5 px-1 rounded-xl bg-white dark:bg-[#1e293b] border border-gray-200 dark:border-gray-700 text-sm font-medium text-gray-700 dark:text-gray-300 hover:border-primary hover:text-primary transition-colors"
              >
                {time}
              </button>
            ))}
          </div>
        </div>
      </main>

      <div className="fixed bottom-0 left-0 right-0 p-4 bg-white dark:bg-[#111418] border-t border-gray-100 dark:border-gray-800 z-40">
        <div className="max-w-md mx-auto">
          <button
            onClick={() => navigate('/appointment-success')}
            className="w-full bg-primary hover:bg-blue-600 text-white font-bold py-3.5 px-4 rounded-xl shadow-lg transition-all active:scale-[0.98] flex items-center justify-center gap-2"
          >
            <span className="material-symbols-outlined">check_circle</span>
            Confirmar Novo Horário
          </button>
        </div>
      </div>
    </div>
  );
};

export default RescheduleAppointment;
