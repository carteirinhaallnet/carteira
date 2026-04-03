import React from 'react';
import { useNavigate } from 'react-router-dom';

const LoginDependent: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="bg-background-light dark:bg-background-dark font-display text-slate-900 dark:text-slate-50 min-h-screen flex flex-col justify-center items-center p-4">
      {/* Main Container */}
      <div className="w-full max-w-[480px] bg-white dark:bg-[#1a2634] shadow-lg rounded-xl overflow-hidden min-h-[600px] flex flex-col relative ring-1 ring-slate-900/5 dark:ring-white/10">
        {/* Top Navigation Bar */}
        <header className="flex items-center p-4 absolute top-0 left-0 w-full z-10">
          <button
            onClick={() => navigate(-1)}
            className="flex items-center justify-center size-10 rounded-full text-primary hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors focus:outline-none focus:ring-2 focus:ring-primary/20"
          >
            <span className="material-symbols-outlined text-[24px]">arrow_back_ios_new</span>
          </button>
        </header>

        {/* Content Area */}
        <main className="flex-1 flex flex-col px-6 pt-20 pb-8">
          {/* Logo & Badge Section */}
          <div className="flex flex-col items-center mb-8 gap-4 text-center">
            {/* Logo Graphic Placeholder */}
            <div className="size-16 bg-primary rounded-xl flex items-center justify-center shadow-md shadow-primary/20">
              <span className="material-symbols-outlined text-white text-4xl">groups</span>
            </div>
            <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">CÍRCULO</h1>
            {/* Acesso Dependente Badge */}
            <div className="flex h-8 items-center justify-center rounded-full bg-slate-100 dark:bg-slate-700 px-4">
              <p className="text-slate-600 dark:text-slate-300 text-xs font-semibold uppercase tracking-wider">Acesso Dependente</p>
            </div>
          </div>

          {/* Info Alert Box */}
          <div className="bg-blue-50 dark:bg-blue-500/10 border border-blue-100 dark:border-blue-500/20 rounded-lg p-4 mb-8 flex gap-3 items-start">
            <span className="material-symbols-outlined text-primary shrink-0 text-[20px] mt-0.5">info</span>
            <p className="text-sm font-normal text-slate-700 dark:text-blue-100 leading-relaxed">
              Como dependente, você terá acesso à sua carteirinha e benefícios.
            </p>
          </div>

          {/* Login Form */}
          <form className="flex flex-col gap-5 w-full">
            {/* CPF Input Group */}
            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-900 dark:text-slate-100 ml-1" htmlFor="cpf">Seu CPF</label>
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                  <span className="material-symbols-outlined text-[20px]">badge</span>
                </div>
                <input
                  className="w-full h-12 pl-10 pr-4 rounded-lg bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-600 focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all placeholder:text-slate-400 dark:placeholder:text-slate-500 text-base shadow-sm"
                  id="cpf"
                  inputMode="numeric"
                  placeholder="000.000.000-00"
                  type="text"
                />
              </div>
            </div>

            {/* Password Input Group */}
            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-900 dark:text-slate-100 ml-1" htmlFor="password">Sua Senha</label>
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                  <span className="material-symbols-outlined text-[20px]">lock</span>
                </div>
                <input
                  className="w-full h-12 pl-10 pr-12 rounded-lg bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-600 focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all placeholder:text-slate-400 dark:placeholder:text-slate-500 text-base shadow-sm"
                  id="password"
                  placeholder="••••••••"
                  type="password"
                />
                <button className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-primary dark:hover:text-white transition-colors" type="button">
                  <span className="material-symbols-outlined text-[20px] align-middle">visibility</span>
                </button>
              </div>
            </div>

            {/* Submit Button */}
            <button
              onClick={() => navigate('/home')}
              className="mt-4 w-full h-12 bg-primary hover:bg-blue-600 active:bg-blue-700 text-white font-semibold rounded-lg shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2 text-base"
              type="button"
            >
              Entrar
            </button>
          </form>

          {/* Footer Link */}
          <div className="mt-auto pt-8 flex justify-center w-full">
            <button className="inline-flex items-center gap-1 text-sm font-medium text-primary hover:text-blue-700 dark:hover:text-blue-400 transition-colors p-2 rounded-lg hover:bg-blue-50 dark:hover:bg-slate-800">
              Não recebi minha senha
              <span className="material-symbols-outlined text-[16px]">chevron_right</span>
            </button>
          </div>
        </main>
      </div>
    </div>
  );
};

export default LoginDependent;
