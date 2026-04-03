import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useTheme } from '../context/ThemeContext';

const LegalPartners: React.FC = () => {
  const navigate = useNavigate();
  const { theme } = useTheme();

  const partners = [
    { id: 1, name: 'NPJ Mackenzie', location: 'São Paulo - SP', distance: '2.5 km', rating: '4.8' },
    { id: 2, name: 'NPJ PUC-SP', location: 'São Paulo - SP', distance: '5.0 km', rating: '4.9' },
    { id: 3, name: 'NPJ USP', location: 'São Paulo - SP', distance: '8.2 km', rating: '4.7' },
  ];

  return (
    <div className={`min-h-screen ${theme === 'dark' ? 'bg-background-dark text-white' : 'bg-background-light text-text-main-light'}`}>
      <header className={`sticky top-0 z-10 flex items-center px-4 py-4 ${theme === 'dark' ? 'bg-surface-dark' : 'bg-white'} border-b border-divider-light dark:border-divider-dark`}>
        <button onClick={() => navigate(-1)} className="p-2 rounded-full hover:bg-black/5 dark:hover:bg-white/5">
          <span className="material-symbols-outlined">arrow_back</span>
        </button>
        <h1 className="flex-1 text-center text-lg font-bold">Assistência Jurídica</h1>
        <div className="w-10"></div>
      </header>

      <main className="p-4 flex flex-col gap-6">
        <div className="bg-[#1a2432] rounded-2xl p-6 text-white shadow-lg">
          <div className="flex items-center gap-4 mb-4">
            <div className="w-12 h-12 bg-primary/20 rounded-full flex items-center justify-center">
              <span className="material-symbols-outlined text-primary text-3xl">gavel</span>
            </div>
            <div>
              <h2 className="text-xl font-bold">Orientação Grátis</h2>
              <p className="text-sm opacity-80">Você tem direito a 3 consultas anuais.</p>
            </div>
          </div>
          <div className="bg-white/10 rounded-xl p-3 flex justify-between items-center">
            <span className="text-sm">Limites disponíveis</span>
            <span className="font-bold">2 / 3</span>
          </div>
        </div>

        <section>
          <h3 className="text-lg font-bold mb-4">NPJs Parceiros</h3>
          <div className="flex flex-col gap-3">
            {partners.map((partner) => (
              <div
                key={partner.id}
                onClick={() => navigate(`/legal-partner/${partner.id}`)}
                className={`flex items-center gap-4 p-4 rounded-xl shadow-sm border border-divider-light dark:border-divider-dark cursor-pointer transition-all active:scale-[0.98] ${theme === 'dark' ? 'bg-surface-dark' : 'bg-white'}`}
              >
                <div className="w-12 h-12 rounded-lg bg-gray-100 dark:bg-gray-800 flex items-center justify-center text-gray-400">
                  <span className="material-symbols-outlined text-2xl">account_balance</span>
                </div>
                <div className="flex-1">
                  <h4 className="font-bold text-sm">{partner.name}</h4>
                  <p className="text-xs text-text-sub-light dark:text-text-sub-dark">{partner.location} • {partner.distance}</p>
                </div>
                <div className="flex items-center gap-1 text-yellow-500 text-xs font-bold">
                  <span className="material-symbols-outlined filled !text-[14px]">star</span>
                  {partner.rating}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="bg-blue-50 dark:bg-blue-900/10 p-4 rounded-xl border border-blue-100 dark:border-blue-900/30 flex gap-3">
          <span className="material-symbols-outlined text-primary">info</span>
          <p className="text-xs text-blue-900 dark:text-blue-100 leading-relaxed">
            O Núcleo de Prática Jurídica (NPJ) oferece suporte gratuito em diversas áreas para sócios CÍRCULO.
          </p>
        </section>
      </main>
    </div>
  );
};

export default LegalPartners;
