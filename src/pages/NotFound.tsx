import React from 'react';
import { useNavigate } from 'react-router-dom';

const NotFound: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="bg-background-light dark:bg-background-dark font-display min-h-screen flex flex-col items-center justify-center p-6 text-center transition-colors duration-300">
      <div className="max-w-md w-full">
        <div className="mb-6 inline-flex h-24 w-24 items-center justify-center rounded-full bg-primary-green/10 text-primary-green">
          <span className="material-symbols-outlined text-6xl">error_outline</span>
        </div>
        <h1 className="text-6xl font-black text-text-main dark:text-[#ecf2ee] mb-4">404</h1>
        <h2 className="text-2xl font-bold text-text-main dark:text-[#ecf2ee] mb-2">Página não encontrada</h2>
        <p className="text-[#61896f] dark:text-[#a3c2af] mb-8">
          Desculpe, a página que você está procurando não existe ou foi movida.
        </p>
        <button
          onClick={() => navigate('/home')}
          className="w-full py-4 bg-primary-green hover:bg-primary-dark text-background-dark font-bold rounded-xl shadow-lg transition-all active:scale-95"
        >
          Voltar para o Início
        </button>
      </div>
    </div>
  );
};

export default NotFound;
