import React from 'react';
import { useNavigate } from 'react-router-dom';

const VerifyPhone: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="bg-background-light dark:bg-background-dark font-display antialiased text-[#101418] dark:text-white transition-colors duration-200">
      <div className="mx-auto flex flex-col min-h-screen max-w-md w-full bg-white dark:bg-[#1a202c] shadow-sm overflow-hidden relative">
        {/* Header Section */}
        <header className="flex items-center justify-between px-4 py-4 bg-white dark:bg-[#1a202c]">
          <button
            onClick={() => navigate(-1)}
            aria-label="Voltar"
            className="flex items-center justify-center w-10 h-10 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors text-[#101418] dark:text-white"
          >
            <span className="material-symbols-outlined text-2xl">arrow_back_ios_new</span>
          </button>
          {/* Progress Bar (Step 2 of 3) */}
          <div className="flex items-center gap-2">
            <div className="h-2 w-8 rounded-full bg-primary"></div>
            <div className="h-2 w-8 rounded-full bg-primary"></div>
            <div className="h-2 w-8 rounded-full bg-gray-200 dark:bg-gray-700"></div>
          </div>
          {/* Spacer for alignment */}
          <div className="w-10"></div>
        </header>

        {/* Main Content */}
        <main className="flex-1 flex flex-col px-6 pt-2 pb-8">
          {/* Hero Illustration */}
          <div className="flex justify-center mb-6 mt-4">
            <div className="w-48 h-48 rounded-full bg-blue-50 dark:bg-blue-900/20 flex items-center justify-center p-4">
              <img
                alt="Ilustração de celular recebendo mensagem"
                className="w-full h-full object-contain mix-blend-multiply dark:mix-blend-normal opacity-90"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCaiwk-KfjrR0OQ7ljDxvHCGSTuclVqcKyzwOVL2XPQEv6WaJiIFzq1VAPEWHsbfgZw4zOrafPvaxqrers4Z2Cs1QGxFUM7mSIier__SVbjVylnkscnQ6_ZczxZ__5FNiOE4GW2V49Fl5OF6OIMriuTYTr789lJQtXuw0n0uH-he0_e3qn19vHvQk2WpHk7s1ccIAqZZlnd_qQNYp1LcMg6Qa6TO7ODlABRl5rPbz3NoKaRS8jOvw-EPBoRI2PSvoyelHpiK93joxE"
              />
            </div>
          </div>

          {/* Title & Description */}
          <div className="text-center mb-8">
            <h1 className="text-2xl font-bold tracking-tight mb-3 text-[#101418] dark:text-white">Verificar Celular</h1>
            <p className="text-gray-500 dark:text-gray-400 text-base leading-relaxed">
              Enviamos um código de 6 dígitos para o número <span className="font-semibold text-gray-800 dark:text-gray-200 whitespace-nowrap">(11) 98765-4321</span>.
            </p>
          </div>

          {/* OTP Input Fields */}
          <div aria-label="Código de verificação" className="flex justify-between gap-2 mb-8" role="group">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <input
                key={i}
                aria-label={`Dígito ${i}`}
                className="w-full h-14 text-center text-2xl font-semibold border border-gray-300 dark:border-gray-600 rounded-xl bg-white dark:bg-gray-800 focus:border-primary focus:ring-2 focus:ring-primary/50 focus:outline-none transition-all shadow-sm"
                inputMode="numeric"
                maxLength={1}
                type="text"
              />
            ))}
          </div>

          {/* Timer and Resend */}
          <div className="text-center space-y-4 mb-auto">
            <div className="flex items-center justify-center gap-2 text-gray-500 dark:text-gray-400 font-medium">
              <span className="material-symbols-outlined text-lg">timer</span>
              <span>Reenviar código em <span className="text-primary font-semibold">00:59</span></span>
            </div>
            <button className="text-primary hover:text-blue-700 dark:hover:text-blue-400 text-sm font-semibold transition-colors py-2 px-4 rounded-lg hover:bg-blue-50 dark:hover:bg-blue-900/20" type="button">
              Alterar número de telefone
            </button>
          </div>

          {/* Sticky Bottom Action */}
          <div className="mt-8">
            <button
              onClick={() => navigate('/home')}
              className="w-full bg-primary hover:bg-blue-700 text-white font-semibold text-lg py-4 px-6 rounded-xl shadow-md hover:shadow-lg transition-all active:scale-[0.98] flex items-center justify-center gap-2"
            >
              Verificar
              <span className="material-symbols-outlined">arrow_forward</span>
            </button>
          </div>
        </main>
      </div>
    </div>
  );
};

export default VerifyPhone;
