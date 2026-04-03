import React from 'react';
import { useNavigate } from 'react-router-dom';

const EconomyHistory: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="bg-background-light dark:bg-background-dark font-display text-gray-900 dark:text-white antialiased selection:bg-primary selection:text-black transition-colors duration-200 min-h-screen">
      <div className="relative flex h-full min-h-screen w-full max-w-md mx-auto flex-col overflow-x-hidden shadow-2xl bg-background-light dark:bg-background-dark">
        <header className="sticky top-0 z-20 flex items-center justify-between bg-surface-light dark:bg-surface-forest px-4 py-3 shadow-sm">
          <button onClick={() => navigate(-1)} className="flex size-10 items-center justify-center rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors text-gray-900 dark:text-white">
            <span className="material-symbols-outlined text-2xl">arrow_back</span>
          </button>
          <h1 className="text-lg font-bold leading-tight tracking-tight flex-1 text-center pr-10">Histórico de Economia</h1>
        </header>

        <main className="flex-1 flex flex-col gap-6 p-4 text-left">
          <section className="text-left">
            <div className="flex items-baseline justify-between mb-3 px-1 text-left">
              <h2 className="text-gray-900 dark:text-white text-lg font-bold tracking-tight text-left">Janeiro 2026</h2>
              <span className="text-sm font-medium text-emerald-700 dark:text-primary-green bg-primary-green/10 dark:bg-primary-green/20 px-2 py-0.5 rounded-md">R$ 234 economizados</span>
            </div>
            <div className="flex flex-col gap-3 text-left">
              <div
                onClick={() => navigate('/transaction-details/1')}
                className="group flex items-center gap-4 bg-surface-light dark:bg-surface-forest p-4 rounded-xl shadow-sm border border-gray-100 dark:border-gray-800 transition-all active:scale-[0.99] cursor-pointer text-left"
              >
                <div className="relative shrink-0 text-left">
                  <div className="bg-center bg-no-repeat bg-cover rounded-full size-12 shadow-inner border border-gray-100 dark:border-gray-700" style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuDEEjpm3PrjQ3CQyngRjao8Nkk9ajFQczfZ0u7WO78AVJq2mLkL8SOa_I56nXQHPCBNv1SEKrX97M7aO_jIVs7sHwvuayi9S8weClRgaZTNdr4tOr8iEoYa5wlgJngUW9RCX-ldug-22hHy0KMX7_9pzOtjDvj0i-dkVcDuhU-JXBQQ72kTs-jU9UHhy7dzCsEziddF10qpd1yi9vidlnr6VfrCm7Lx9rL-yTfYlDKzQGCUxi5fKk4HLWex1CxKDbwntKVoFwS-tMo')" }}></div>
                  <div className="absolute -bottom-1 -right-1 bg-white dark:bg-gray-800 rounded-full p-0.5 border border-gray-100 dark:border-gray-700">
                    <span className="material-symbols-outlined text-[12px] text-primary-green">local_pharmacy</span>
                  </div>
                </div>
                <div className="flex flex-col justify-center flex-1 min-w-0 text-left">
                  <p className="text-gray-900 dark:text-white text-base font-semibold leading-tight truncate group-hover:text-primary-green transition-colors text-left">Droga Raia</p>
                  <p className="text-gray-500 dark:text-gray-400 text-xs font-medium leading-normal truncate mt-1 text-left">12 Jan • Medicamentos</p>
                </div>
                <div className="shrink-0 text-right">
                  <p className="text-emerald-600 dark:text-primary-green text-base font-bold leading-normal text-right">+ R$ 45,00</p>
                </div>
              </div>
            </div>
          </section>
        </main>
      </div>
    </div>
  );
};

export default EconomyHistory;
