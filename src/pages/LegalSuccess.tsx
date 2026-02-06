import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useTheme } from '../context/ThemeContext';

const LegalSuccess: React.FC = () => {
  const navigate = useNavigate();
  const { theme } = useTheme();

  return (
    <div className={`min-h-screen ${theme === 'dark' ? 'bg-background-dark text-white' : 'bg-background-light text-text-main-light'} flex flex-col`}>
      <main className="flex-1 flex flex-col items-center justify-center p-8 text-center">
        <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center text-green-600 mb-8 animate-bounce">
          <span className="material-symbols-outlined !text-5xl">check_circle</span>
        </div>

        <h1 className="text-3xl font-black mb-4">Agendamento Realizado!</h1>
        <p className="text-text-sub-light dark:text-text-sub-dark leading-relaxed mb-12">
          Sua orientação jurídica no **NPJ Mackenzie** foi confirmada para o dia **15 de Outubro às 14:00**.
        </p>

        <div className={`w-full ${theme === 'dark' ? 'bg-surface-dark' : 'bg-white'} p-6 rounded-2xl shadow-sm border border-divider-light dark:border-divider-dark flex flex-col gap-4 text-left`}>
          <div className="flex items-start gap-4">
            <span className="material-symbols-outlined text-primary">location_on</span>
            <div>
              <p className="font-bold text-sm">Local do Atendimento</p>
              <p className="text-xs text-text-sub-light">Rua Maria Antonia, 403 - Prédio 3, Térreo</p>
            </div>
          </div>
          <div className="flex items-start gap-4">
            <span className="material-symbols-outlined text-primary">event_available</span>
            <div>
              <p className="font-bold text-sm">O que levar?</p>
              <p className="text-xs text-text-sub-light">RG, CPF, Comprovante de Residência e documentos do processo.</p>
            </div>
          </div>
        </div>
      </main>

      <footer className="p-6 flex flex-col gap-3">
        <button
          onClick={() => navigate('/home')}
          className="w-full h-14 bg-primary hover:bg-blue-600 text-white font-bold rounded-xl shadow-lg transition-all"
        >
          Voltar para Início
        </button>
        <button
          className="w-full h-12 text-primary font-bold text-sm"
          onClick={() => {}}
        >
          Adicionar ao Calendário
        </button>
      </footer>
    </div>
  );
};

export default LegalSuccess;
