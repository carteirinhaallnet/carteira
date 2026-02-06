import React from 'react';
import { useNavigate } from 'react-router-dom';

const RecoverPassword: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="bg-background-light dark:bg-background-dark font-display antialiased text-slate-900 dark:text-white flex items-center justify-center min-h-screen p-0 sm:p-4">
      {/* Mobile Container */}
      <div className="w-full max-w-[480px] h-full sm:h-auto min-h-screen sm:min-h-0 bg-white dark:bg-[#1a2634] sm:rounded-2xl shadow-xl overflow-hidden flex flex-col relative">
        {/* Header */}
        <header className="flex items-center justify-between p-4 pt-6 sm:pt-4 sticky top-0 bg-white dark:bg-[#1a2634] z-10">
          <button
            onClick={() => navigate(-1)}
            aria-label="Voltar"
            className="group p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
          >
            <span className="material-symbols-outlined text-slate-900 dark:text-white" style={{ fontSize: '24px' }}>arrow_back_ios_new</span>
          </button>
          <div className="w-8"></div> {/* Spacer for optical center alignment */}
        </header>

        {/* Content Scroll Area */}
        <main className="flex-1 flex flex-col px-6 pb-8 overflow-y-auto">
          {/* Hero Illustration */}
          <div className="w-full flex flex-col items-center justify-center py-6">
            <div className="w-48 h-48 bg-blue-50 dark:bg-blue-900/20 rounded-full flex items-center justify-center mb-6 relative overflow-hidden">
              <span className="material-symbols-outlined text-primary text-[80px]">lock_reset</span>
            </div>
          </div>

          {/* Headings */}
          <div className="text-center mb-8">
            <h1 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">Esqueceu sua senha?</h1>
            <p className="text-slate-500 dark:text-slate-400 text-base leading-relaxed max-w-xs mx-auto">
              Não se preocupe, vamos ajudar você a recuperar seu acesso ao Clube Círculo.
            </p>
          </div>

          {/* Form Fields */}
          <form className="flex flex-col gap-6" onSubmit={(e) => { e.preventDefault(); navigate('/reset-password'); }}>
            {/* Input: CPF/Email */}
            <div className="flex flex-col gap-2">
              <label className="text-sm font-semibold text-slate-700 dark:text-slate-300 ml-1" htmlFor="identity">CPF ou e-mail</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <span className="material-symbols-outlined text-slate-400">person</span>
                </div>
                <input
                  className="w-full pl-11 pr-4 py-3.5 bg-slate-50 dark:bg-slate-800 border-none rounded-xl text-slate-900 dark:text-white placeholder:text-slate-400 focus:ring-2 focus:ring-primary focus:bg-white dark:focus:bg-slate-800 transition-all font-medium"
                  id="identity"
                  placeholder="000.000.000-00 ou email@exemplo.com"
                  type="text"
                />
              </div>
            </div>

            {/* Method Selector */}
            <div className="flex flex-col gap-3">
              <span className="text-sm font-semibold text-slate-700 dark:text-slate-300 ml-1">Como deseja receber o código?</span>
              <div className="grid grid-cols-1 gap-3">
                {/* Email Option (Active) */}
                <label className="relative flex items-center p-4 rounded-xl border-2 border-primary bg-primary/5 cursor-pointer transition-all">
                  <input defaultChecked className="sr-only peer" name="recovery_method" type="radio" value="email"/>
                  <div className="p-2 bg-white dark:bg-slate-700 rounded-lg text-primary shadow-sm mr-4 flex items-center justify-center">
                    <span className="material-symbols-outlined">mail</span>
                  </div>
                  <div className="flex-1">
                    <span className="block font-semibold text-slate-900 dark:text-white">Enviar por E-mail</span>
                    <span className="block text-xs text-slate-500 dark:text-slate-400">Receba um link de acesso</span>
                  </div>
                  <div className="w-6 h-6 rounded-full border-2 border-primary flex items-center justify-center">
                    <div className="w-3 h-3 rounded-full bg-primary"></div>
                  </div>
                </label>

                {/* SMS Option (Inactive) */}
                <label className="relative flex items-center p-4 rounded-xl border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer transition-all">
                  <input className="sr-only peer" name="recovery_method" type="radio" value="sms"/>
                  <div className="p-2 bg-slate-100 dark:bg-slate-700 rounded-lg text-slate-500 dark:text-slate-300 mr-4 flex items-center justify-center">
                    <span className="material-symbols-outlined">sms</span>
                  </div>
                  <div className="flex-1">
                    <span className="block font-semibold text-slate-900 dark:text-white">Enviar por SMS</span>
                    <span className="block text-xs text-slate-500 dark:text-slate-400">Receba um código numérico</span>
                  </div>
                  <div className="w-6 h-6 rounded-full border-2 border-slate-300 dark:border-slate-600"></div>
                </label>
              </div>
            </div>

            {/* Preview Feedback */}
            <div className="bg-blue-50 dark:bg-blue-900/10 p-3 rounded-lg text-center animate-pulse">
              <p className="text-sm text-slate-600 dark:text-blue-200">
                Enviaremos para: <span className="font-bold text-slate-900 dark:text-white">j***@gmail.com</span>
              </p>
            </div>

            {/* Spacer to push button down */}
            <div className="h-4"></div>

            {/* Submit Button */}
            <button
              className="w-full bg-primary hover:bg-blue-600 text-white font-bold py-4 px-6 rounded-xl shadow-lg shadow-blue-500/30 transition-all transform active:scale-[0.98] flex items-center justify-center gap-2"
              type="submit"
            >
              <span>Enviar Instruções</span>
              <span className="material-symbols-outlined text-[20px]">arrow_forward</span>
            </button>
          </form>
        </main>
      </div>
    </div>
  );
};

export default RecoverPassword;
