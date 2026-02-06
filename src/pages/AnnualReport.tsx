import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useTheme } from '../context/ThemeContext';

const AnnualReport: React.FC = () => {
  const navigate = useNavigate();
  const { theme } = useTheme();

  return (
    <div className={`min-h-screen ${theme === 'dark' ? 'bg-background-dark text-white' : 'bg-background-light text-text-main-light'}`}>
      <header className={`sticky top-0 z-10 flex items-center px-4 py-4 ${theme === 'dark' ? 'bg-surface-dark' : 'bg-white'} border-b border-divider-light dark:border-divider-dark`}>
        <button onClick={() => navigate(-1)} className="p-2 rounded-full hover:bg-black/5 dark:hover:bg-white/5">
          <span className="material-symbols-outlined">arrow_back</span>
        </button>
        <h1 className="flex-1 text-center text-lg font-bold">Relatório Anual 2023</h1>
        <button onClick={() => navigate('/share-report')} className="p-2 text-primary">
          <span className="material-symbols-outlined">share</span>
        </button>
      </header>

      <main className="p-4 flex flex-col gap-6">
        <section className="bg-gradient-to-br from-primary to-blue-700 rounded-3xl p-8 text-white text-center shadow-xl">
          <p className="text-sm font-bold uppercase tracking-widest opacity-80 mb-2">Seu ano no Círculo</p>
          <h2 className="text-4xl font-black mb-6">R$ 1.247,00</h2>
          <p className="text-lg leading-relaxed opacity-90">
            Esta foi a sua economia total em 2023. <br/>
            Você economizou em média <span className="font-bold">R$ 103,91</span> por mês.
          </p>
        </section>

        <section className="grid grid-cols-2 gap-4">
          <div className={`${theme === 'dark' ? 'bg-surface-dark' : 'bg-white'} p-5 rounded-2xl border border-divider-light dark:border-divider-dark shadow-sm`}>
            <div className="flex items-center gap-2 mb-2 text-green-500">
              <span className="material-symbols-outlined">local_pharmacy</span>
              <span className="text-xs font-bold uppercase">Farmácia</span>
            </div>
            <p className="text-2xl font-black">R$ 645,00</p>
          </div>
          <div className={`${theme === 'dark' ? 'bg-surface-dark' : 'bg-white'} p-5 rounded-2xl border border-divider-light dark:border-divider-dark shadow-sm`}>
            <div className="flex items-center gap-2 mb-2 text-orange-500">
              <span className="material-symbols-outlined">shopping_cart</span>
              <span className="text-xs font-bold uppercase">Mercado</span>
            </div>
            <p className="text-2xl font-black">R$ 382,00</p>
          </div>
        </section>

        <section className={`${theme === 'dark' ? 'bg-surface-dark' : 'bg-white'} p-6 rounded-2xl border border-divider-light dark:border-divider-dark shadow-sm`}>
          <h3 className="text-lg font-bold mb-4">Destaques do Ano</h3>
          <div className="space-y-6">
            <div className="flex gap-4">
              <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 shrink-0">
                <span className="material-symbols-outlined">event_note</span>
              </div>
              <div>
                <p className="font-bold text-sm">Agendamentos</p>
                <p className="text-xs text-text-sub-light">Você realizou 12 consultas via telemedicina.</p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="w-10 h-10 rounded-full bg-purple-100 flex items-center justify-center text-purple-600 shrink-0">
                <span className="material-symbols-outlined">loyalty</span>
              </div>
              <div>
                <p className="font-bold text-sm">Cupons Ativos</p>
                <p className="text-xs text-text-sub-light">Utilizou 45 benefícios diferentes em 2023.</p>
              </div>
            </div>
          </div>
        </section>

        <button
          className="w-full h-14 bg-primary text-white font-bold rounded-xl flex items-center justify-center gap-2"
          onClick={() => {}}
        >
          <span className="material-symbols-outlined">download</span>
          Baixar PDF Completo
        </button>
      </main>
    </div>
  );
};

export default AnnualReport;
