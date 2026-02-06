import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Login: React.FC = () => {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="font-display bg-white dark:bg-background-dark min-h-screen flex flex-col items-center justify-center p-4">
      {/* Main Container */}
      <div className="w-full max-w-[400px] flex flex-col gap-6">
        {/* Logo Section */}
        <div className="flex flex-col items-center justify-center pt-8 pb-4">
          <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mb-4">
            {/* Abstract Logo Placeholder */}
            <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center text-white" aria-label="Logotipo CÍRCULO azul primário">
              <span className="material-symbols-outlined text-3xl">all_inclusive</span>
            </div>
          </div>
          <h1 className="text-[#101418] dark:text-white tracking-tight text-2xl font-semibold leading-tight text-center">
            Bem-vindo de volta!
          </h1>
          <p className="text-gray-500 dark:text-gray-400 text-sm mt-1 text-center">
            Acesse sua conta para ver seus benefícios
          </p>
        </div>

        {/* Form Section */}
        <div className="flex flex-col gap-4">
          {/* CPF/Email Input */}
          <label className="flex flex-col gap-1.5">
            <span className="sr-only">CPF ou E-mail</span>
            <div className="flex w-full items-center rounded-lg border border-[#dadfe7] bg-white dark:bg-gray-800 dark:border-gray-700 overflow-hidden focus-within:ring-2 focus-within:ring-primary/50 focus-within:border-primary transition-all duration-200">
              <div className="pl-4 pr-2 text-[#5e718d] dark:text-gray-400 flex items-center justify-center">
                <span className="material-symbols-outlined">person</span>
              </div>
              <input
                className="w-full h-14 bg-transparent border-none text-[#101418] dark:text-white placeholder:text-[#5e718d] dark:placeholder:text-gray-500 focus:ring-0 p-0 pr-4 text-base font-normal leading-normal"
                placeholder="CPF ou E-mail"
                type="text"
              />
            </div>
          </label>

          {/* Password Input */}
          <div className="flex flex-col gap-1.5">
            <label className="flex w-full items-center rounded-lg border border-[#dadfe7] bg-white dark:bg-gray-800 dark:border-gray-700 overflow-hidden focus-within:ring-2 focus-within:ring-primary/50 focus-within:border-primary transition-all duration-200">
              <div className="pl-4 pr-2 text-[#5e718d] dark:text-gray-400 flex items-center justify-center">
                <span className="material-symbols-outlined">lock</span>
              </div>
              <input
                className="w-full h-14 bg-transparent border-none text-[#101418] dark:text-white placeholder:text-[#5e718d] dark:placeholder:text-gray-500 focus:ring-0 p-0 text-base font-normal leading-normal"
                placeholder="Senha"
                type={showPassword ? "text" : "password"}
              />
              <button
                onClick={() => setShowPassword(!showPassword)}
                className="pr-4 pl-2 text-[#5e718d] dark:text-gray-400 hover:text-primary dark:hover:text-primary flex items-center justify-center cursor-pointer transition-colors"
                type="button"
              >
                <span className="material-symbols-outlined">{showPassword ? "visibility_off" : "visibility"}</span>
              </button>
            </label>
            <div className="flex justify-end">
              <button
                onClick={() => navigate('/recover-password')}
                className="text-sm font-medium text-primary hover:text-blue-700 transition-colors"
              >
                Esqueci minha senha
              </button>
            </div>
          </div>

          {/* Primary Button */}
          <button
            onClick={() => navigate('/home')}
            className="flex w-full cursor-pointer items-center justify-center rounded-lg h-12 bg-primary hover:bg-blue-700 text-white text-base font-bold leading-normal tracking-[0.015em] transition-colors shadow-sm mt-2"
          >
            Entrar
          </button>
        </div>

        {/* Divider */}
        <div className="relative flex items-center py-2">
          <div className="flex-grow border-t border-gray-200 dark:border-gray-700"></div>
          <span className="flex-shrink-0 mx-4 text-gray-400 dark:text-gray-500 text-sm">ou</span>
          <div className="flex-grow border-t border-gray-200 dark:border-gray-700"></div>
        </div>

        {/* Secondary Button */}
        <button
          onClick={() => navigate('/login-dependent')}
          className="flex w-full cursor-pointer items-center justify-center rounded-lg h-12 border border-primary text-primary dark:text-white dark:border-white hover:bg-primary/5 dark:hover:bg-white/10 text-base font-bold leading-normal tracking-[0.015em] transition-colors bg-transparent"
        >
          Sou Dependente
        </button>

        {/* Footer */}
        <div className="flex justify-center mt-4">
          <p className="text-[#5e718d] dark:text-gray-400 text-sm">
            Não tem conta?
            <button
              onClick={() => navigate('/signup')}
              className="text-primary font-bold hover:underline ml-1"
            >
              Cadastre-se
            </button>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
