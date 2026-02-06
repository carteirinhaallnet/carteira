import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const SignUp: React.FC = () => {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="bg-background-light dark:bg-background-dark font-display antialiased min-h-screen flex flex-col text-text-main-light dark:text-gray-100">
      {/* Top App Bar & Progress */}
      <header className="sticky top-0 z-30 bg-background-light/95 dark:bg-background-dark/95 backdrop-blur-sm border-b border-gray-100 dark:border-gray-800">
        <div className="flex items-center justify-between px-4 pt-4 pb-2">
          <button
            onClick={() => navigate(-1)}
            aria-label="Voltar"
            className="flex h-10 w-10 items-center justify-center rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 text-text-main-light dark:text-white transition-colors"
          >
            <span className="material-symbols-outlined" style={{ fontSize: '24px' }}>arrow_back_ios_new</span>
          </button>
          <h2 className="text-base font-semibold tracking-wide uppercase text-text-sub-light dark:text-gray-400">Cadastro</h2>
          <div className="w-10"></div> {/* Spacer for visual balance */}
        </div>
        {/* Progress Steps */}
        <div className="px-6 pb-4 pt-2">
          <div className="flex justify-between items-end mb-2">
            <span className="text-sm font-bold text-primary">Dados</span>
            <span className="text-xs font-medium text-gray-400">Endereço</span>
            <span className="text-xs font-medium text-gray-400">Confirmar</span>
          </div>
          <div className="h-1.5 w-full bg-gray-200 dark:bg-gray-800 rounded-full overflow-hidden flex">
            <div className="h-full w-1/3 bg-primary rounded-full relative">
              {/* Subtle shine effect on progress bar */}
              <div className="absolute inset-0 bg-white/20"></div>
            </div>
          </div>
          <p className="text-xs text-right text-gray-400 mt-1">Passo 1 de 3</p>
        </div>
      </header>

      {/* Scrollable Content */}
      <main className="flex-1 flex flex-col px-5 pt-6 pb-32 w-full max-w-lg mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-text-main-light dark:text-white leading-tight tracking-tight mb-2">Vamos começar!</h1>
          <p className="text-text-sub-light dark:text-gray-400 text-base leading-relaxed">Preencha seus dados pessoais para garantir sua vaga no clube.</p>
        </div>
        <form className="flex flex-col gap-5" onSubmit={(e) => e.preventDefault()}>
          {/* CPF Field */}
          <div className="flex flex-col gap-1.5">
            <label className="text-sm font-medium text-text-main-light dark:text-gray-200 ml-1" htmlFor="cpf">CPF</label>
            <div className="relative">
              <input
                className="w-full h-14 rounded-xl border border-[#dadfe7] dark:border-[#2a3441] bg-white dark:bg-gray-900 px-4 text-base text-text-main-light dark:text-white placeholder:text-gray-400 focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none transition-all"
                id="cpf"
                placeholder="000.000.000-00"
                type="tel"
              />
              <span className="material-symbols-outlined absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none">badge</span>
            </div>
          </div>
          {/* Full Name Field */}
          <div className="flex flex-col gap-1.5">
            <label className="text-sm font-medium text-text-main-light dark:text-gray-200 ml-1" htmlFor="name">Nome Completo</label>
            <input
              autoCapitalize="words"
              className="w-full h-14 rounded-xl border border-[#dadfe7] dark:border-[#2a3441] bg-white dark:bg-gray-900 px-4 text-base text-text-main-light dark:text-white placeholder:text-gray-400 focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none transition-all"
              id="name"
              placeholder="Como está no seu RG"
              type="text"
            />
          </div>
          {/* Email Field */}
          <div className="flex flex-col gap-1.5">
            <label className="text-sm font-medium text-text-main-light dark:text-gray-200 ml-1" htmlFor="email">E-mail</label>
            <input
              className="w-full h-14 rounded-xl border border-[#dadfe7] dark:border-[#2a3441] bg-white dark:bg-gray-900 px-4 text-base text-text-main-light dark:text-white placeholder:text-gray-400 focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none transition-all"
              id="email"
              placeholder="seu@email.com.br"
              type="email"
            />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {/* Phone Field */}
            <div className="flex flex-col gap-1.5">
              <label className="text-sm font-medium text-text-main-light dark:text-gray-200 ml-1" htmlFor="phone">Celular</label>
              <input
                className="w-full h-14 rounded-xl border border-[#dadfe7] dark:border-[#2a3441] bg-white dark:bg-gray-900 px-4 text-base text-text-main-light dark:text-white placeholder:text-gray-400 focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none transition-all"
                id="phone"
                placeholder="(00) 00000-0000"
                type="tel"
              />
            </div>
            {/* Date of Birth Field */}
            <div className="flex flex-col gap-1.5">
              <label className="text-sm font-medium text-text-main-light dark:text-gray-200 ml-1" htmlFor="dob">Data de Nascimento</label>
              <div className="relative">
                <input
                  className="w-full h-14 rounded-xl border border-[#dadfe7] dark:border-[#2a3441] bg-white dark:bg-gray-900 px-4 text-base text-text-main-light dark:text-white placeholder:text-gray-400 focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none transition-all"
                  id="dob"
                  placeholder="DD/MM/AAAA"
                  type="text"
                />
                <span className="material-symbols-outlined absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none">calendar_today</span>
              </div>
            </div>
          </div>
          {/* Password Field */}
          <div className="flex flex-col gap-1.5 mt-2">
            <label className="text-sm font-medium text-text-main-light dark:text-gray-200 ml-1" htmlFor="password">Crie sua Senha</label>
            <div className="relative group">
              <input
                className="w-full h-14 rounded-xl border border-[#dadfe7] dark:border-[#2a3441] bg-white dark:bg-gray-900 px-4 text-base text-text-main-light dark:text-white placeholder:text-gray-400 focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none pr-12 transition-all"
                id="password"
                placeholder="Mínimo de 6 caracteres"
                type={showPassword ? "text" : "password"}
              />
              <button
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-0 top-0 h-14 w-12 flex items-center justify-center text-gray-400 hover:text-primary transition-colors focus:outline-none"
                type="button"
              >
                <span className="material-symbols-outlined">{showPassword ? "visibility_off" : "visibility"}</span>
              </button>
            </div>
            {/* Strength Meter */}
            <div className="mt-1">
              <div className="flex gap-1.5 h-1.5 w-full mb-1.5">
                <div className="flex-1 rounded-full bg-yellow-500/80"></div> {/* Weak state example */}
                <div className="flex-1 rounded-full bg-gray-200 dark:bg-gray-800"></div>
                <div className="flex-1 rounded-full bg-gray-200 dark:bg-gray-800"></div>
                <div className="flex-1 rounded-full bg-gray-200 dark:bg-gray-800"></div>
              </div>
              <p className="text-xs text-yellow-600 dark:text-yellow-500 font-medium ml-1">Senha média</p>
            </div>
          </div>
          {/* Terms Checkbox */}
          <label className="group flex items-start gap-3 mt-4 cursor-pointer select-none">
            <div className="relative flex items-center">
              <input className="peer h-6 w-6 cursor-pointer appearance-none rounded-md border-2 border-[#dadfe7] dark:border-gray-600 bg-white dark:bg-gray-800 checked:border-primary checked:bg-primary transition-all" type="checkbox"/>
              <span className="material-symbols-outlined absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-white text-[18px] opacity-0 peer-checked:opacity-100 transition-opacity pointer-events-none">check</span>
            </div>
            <span className="text-sm text-text-sub-light dark:text-gray-300 leading-tight pt-0.5">
              Li e concordo com os <button className="font-semibold text-primary hover:text-blue-600 underline decoration-primary/30 underline-offset-2">Termos de Uso</button> e Políticas de Privacidade do Círculo.
            </span>
          </label>
        </form>
      </main>

      {/* Sticky Footer */}
      <footer className="fixed bottom-0 left-0 right-0 p-4 bg-white/90 dark:bg-background-dark/95 backdrop-blur-md border-t border-gray-100 dark:border-gray-800 z-40">
        <div className="max-w-lg mx-auto">
          <button
            onClick={() => navigate('/verify-phone')}
            className="w-full bg-primary hover:bg-blue-600 active:scale-[0.98] transition-all duration-200 text-white font-semibold text-lg py-4 rounded-xl shadow-glow flex items-center justify-center gap-2 group"
          >
            Continuar
            <span className="material-symbols-outlined group-hover:translate-x-1 transition-transform">arrow_forward</span>
          </button>
        </div>
      </footer>
    </div>
  );
};

export default SignUp;
