import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const ResetPassword: React.FC = () => {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  return (
    <div className="bg-background-light dark:bg-background-dark text-[#111418] dark:text-white min-h-screen flex flex-col font-display antialiased overflow-x-hidden selection:bg-primary/20 selection:text-primary">
      {/* Top Navigation Bar */}
      <header className="sticky top-0 z-20 flex items-center justify-between px-4 py-3 bg-background-light dark:bg-background-dark/95 backdrop-blur-sm">
        <button
          onClick={() => navigate(-1)}
          aria-label="Voltar"
          className="flex items-center justify-center size-10 rounded-full hover:bg-black/5 dark:hover:bg-white/10 transition-colors active:scale-95 text-[#111418] dark:text-white"
        >
          <span className="material-symbols-outlined" style={{ fontSize: '24px' }}>arrow_back_ios_new</span>
        </button>
        <h1 className="text-base font-bold text-center absolute left-1/2 -translate-x-1/2 text-[#111418] dark:text-white">Redefinir Senha</h1>
        <div className="size-10"></div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col px-6 w-full max-w-md mx-auto pt-4 pb-24">
        {/* Hero Visual */}
        <div className="flex flex-col items-center justify-center mb-8">
          <div className="relative mb-6 group">
            {/* Icon Background */}
            <div className="flex items-center justify-center size-24 rounded-full bg-white dark:bg-[#1a2636] shadow-sm ring-1 ring-gray-100 dark:ring-gray-800">
              <span className="material-symbols-outlined text-primary" style={{ fontSize: '48px' }}>lock</span>
            </div>
            {/* Checkmark Badge */}
            <div className="absolute -bottom-1 -right-1 bg-background-light dark:bg-background-dark p-1 rounded-full">
              <div className="bg-green-500 rounded-full p-1.5 flex items-center justify-center shadow-sm">
                <span className="material-symbols-outlined text-white font-bold" style={{ fontSize: '14px' }}>check</span>
              </div>
            </div>
          </div>
          <h2 className="text-[22px] font-bold text-center mb-2 text-[#111418] dark:text-white tracking-tight">Criar nova senha</h2>
          <p className="text-center text-gray-500 dark:text-gray-400 text-base font-normal leading-relaxed max-w-[280px]">
            Sua nova senha deve ser diferente da anterior para sua segurança.
          </p>
        </div>

        {/* Form Inputs */}
        <div className="flex flex-col gap-5 w-full">
          {/* Nova Senha Input */}
          <div className="flex flex-col gap-2 group/input">
            <label className="text-sm font-medium text-[#111418] dark:text-gray-200 ml-1" htmlFor="new-password">Nova Senha</label>
            <div className="relative flex items-center">
              <input
                className="w-full bg-white dark:bg-[#1a2636] text-[#111418] dark:text-white border border-[#dbdfe6] dark:border-gray-700 rounded-xl pl-4 pr-12 h-14 outline-none focus:ring-0 focus:border-primary transition-colors placeholder:text-[#60718a] dark:placeholder:text-gray-500 text-base"
                id="new-password"
                placeholder="Digite sua nova senha"
                type={showPassword ? "text" : "password"}
              />
              <button
                onClick={() => setShowPassword(!showPassword)}
                aria-label="Mostrar senha"
                className="absolute right-0 top-0 h-full w-12 flex items-center justify-center text-[#60718a] hover:text-primary transition-colors focus:outline-none"
                type="button"
              >
                <span className="material-symbols-outlined" style={{ fontSize: '24px' }}>{showPassword ? "visibility" : "visibility_off"}</span>
              </button>
            </div>
          </div>

          {/* Confirmar Senha Input */}
          <div className="flex flex-col gap-2 group/input">
            <label className="text-sm font-medium text-[#111418] dark:text-gray-200 ml-1" htmlFor="confirm-password">Confirmar Senha</label>
            <div className="relative flex items-center">
              <input
                className="w-full bg-white dark:bg-[#1a2636] text-[#111418] dark:text-white border border-[#dbdfe6] dark:border-gray-700 rounded-xl pl-4 pr-12 h-14 outline-none focus:ring-0 focus:border-primary transition-colors placeholder:text-[#60718a] dark:placeholder:text-gray-500 text-base"
                id="confirm-password"
                placeholder="Repita a nova senha"
                type={showConfirmPassword ? "text" : "password"}
              />
              <button
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                aria-label="Mostrar senha"
                className="absolute right-0 top-0 h-full w-12 flex items-center justify-center text-[#60718a] hover:text-primary transition-colors focus:outline-none"
                type="button"
              >
                <span className="material-symbols-outlined" style={{ fontSize: '24px' }}>{showConfirmPassword ? "visibility" : "visibility_off"}</span>
              </button>
            </div>
          </div>
        </div>

        {/* Password Rules Checklist */}
        <div className="mt-8 p-4 bg-white dark:bg-[#1a2636] rounded-xl border border-[#dbdfe6] dark:border-gray-800 shadow-sm">
          <p className="text-xs font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400 mb-3">Requisitos da senha</p>
          <div className="space-y-3">
            <div className="flex items-start gap-3">
              <div className="flex-shrink-0 mt-0.5">
                <span className="material-symbols-outlined text-green-500" style={{ fontSize: '20px' }}>check_circle</span>
              </div>
              <span className="text-sm font-medium text-[#111418] dark:text-gray-200">Mínimo de 8 caracteres</span>
            </div>
            <div className="flex items-start gap-3">
              <div className="flex-shrink-0 mt-0.5">
                <span className="material-symbols-outlined text-green-500" style={{ fontSize: '20px' }}>check_circle</span>
              </div>
              <span className="text-sm font-medium text-[#111418] dark:text-gray-200">Pelo menos 1 letra maiúscula</span>
            </div>
            <div className="flex items-start gap-3 opacity-60">
              <div className="flex-shrink-0 mt-0.5">
                <span className="material-symbols-outlined text-gray-400 dark:text-gray-500" style={{ fontSize: '20px' }}>radio_button_unchecked</span>
              </div>
              <span className="text-sm font-medium text-[#111418] dark:text-gray-200">Pelo menos 1 número</span>
            </div>
          </div>
        </div>
      </main>

      {/* Bottom Action Button (Sticky) */}
      <div className="fixed bottom-0 left-0 w-full bg-background-light dark:bg-background-dark border-t border-transparent dark:border-gray-800 pb-8 pt-2 z-10">
        <div className="max-w-md mx-auto px-6 py-4">
          <button
            onClick={() => navigate('/login')}
            className="w-full bg-primary hover:bg-blue-600 text-white font-bold h-14 rounded-xl shadow-lg shadow-blue-500/20 transition-transform active:scale-[0.98] flex items-center justify-center gap-2 text-[17px]"
          >
            <span>Salvar Nova Senha</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default ResetPassword;
