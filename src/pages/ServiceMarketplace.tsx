import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useTheme } from '../context/ThemeContext';

const ServiceMarketplace: React.FC = () => {
  const navigate = useNavigate();
  const { theme } = useTheme();

  const categories = [
    { id: 'gas', name: 'Gás', icon: 'propane_tank', color: 'text-blue-500', bg: 'bg-blue-50' },
    { id: 'cleaning', name: 'Limpeza', icon: 'cleaning_services', color: 'text-green-500', bg: 'bg-green-50' },
    { id: 'repairs', name: 'Reparos', icon: 'home_repair_service', color: 'text-orange-500', bg: 'bg-orange-50' },
    { id: 'beauty', name: 'Beleza', icon: 'spa', color: 'text-pink-500', bg: 'bg-pink-50' },
    { id: 'pet', name: 'Pet', icon: 'pets', color: 'text-purple-500', bg: 'bg-purple-50' },
    { id: 'auto', name: 'Auto', icon: 'directions_car', color: 'text-red-500', bg: 'bg-red-50' },
  ];

  return (
    <div className={`min-h-screen ${theme === 'dark' ? 'bg-background-dark text-white' : 'bg-background-light text-text-main-light'}`}>
      {/* Header */}
      <header className={`sticky top-0 z-10 flex items-center px-4 py-4 ${theme === 'dark' ? 'bg-surface-dark' : 'bg-white'} border-b border-divider-light dark:border-divider-dark`}>
        <button onClick={() => navigate('/home')} className="p-2 rounded-full hover:bg-black/5 dark:hover:bg-white/5">
          <span className="material-symbols-outlined">arrow_back</span>
        </button>
        <h1 className="flex-1 text-center text-lg font-bold">Serviços</h1>
        <div className="w-10"></div>
      </header>

      <main className="p-4 flex flex-col gap-6">
        {/* Banner Section */}
        <div className="bg-[#1a2432] rounded-2xl p-6 text-white shadow-lg">
          <h2 className="text-xl font-bold mb-2">Precisa de ajuda?</h2>
          <p className="text-sm opacity-80 mb-6">Encontre profissionais qualificados com desconto.</p>

          {/* Search Bar */}
          <div className="relative">
            <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">search</span>
            <input
              type="text"
              placeholder="O que você precisa?"
              className="w-full h-12 pl-10 pr-4 rounded-xl bg-gray-800 border-none text-white placeholder:text-gray-500 focus:ring-2 focus:ring-primary"
            />
          </div>
        </div>

        {/* Categories Grid */}
        <section>
          <h3 className="text-lg font-bold mb-4">Categorias</h3>
          <div className="grid grid-cols-3 gap-3">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => category.id === 'gas' ? navigate('/order-gas') : navigate(`/services/category/${category.id}`)}
                className={`flex flex-col items-center justify-center p-4 rounded-xl shadow-sm border border-divider-light dark:border-divider-dark transition-all active:scale-95 ${theme === 'dark' ? 'bg-surface-dark' : 'bg-white'}`}
              >
                <div className={`w-12 h-12 rounded-full ${category.bg} flex items-center justify-center ${category.color} mb-2`}>
                  <span className="material-symbols-outlined text-2xl">{category.icon}</span>
                </div>
                <span className="text-xs font-semibold">{category.name}</span>
              </button>
            ))}
          </div>
        </section>

        {/* Recommended Section */}
        <section>
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-bold">Recomendados</h3>
            <button className="text-primary text-sm font-semibold">Ver todos</button>
          </div>

          <div
            onClick={() => navigate('/service-details/1')}
            className={`flex items-center gap-4 p-4 rounded-2xl shadow-sm border border-divider-light dark:border-divider-dark cursor-pointer transition-all active:scale-[0.98] ${theme === 'dark' ? 'bg-surface-dark' : 'bg-white'}`}
          >
            <div className="w-16 h-16 rounded-xl overflow-hidden shrink-0">
              <img
                src="https://images.unsplash.com/photo-1581578731548-c64695cc6958?q=80&w=2070&auto=format&fit=crop"
                alt="Maria Limpezas"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="flex-1 min-w-0">
              <h4 className="font-bold text-base truncate">Maria Limpezas</h4>
              <p className="text-sm text-text-sub-light dark:text-text-sub-dark">Limpeza Residencial • 4.9 ★</p>
              <p className="text-sm text-green-600 font-bold mt-1">10% OFF para sócios</p>
            </div>
            <span className="material-symbols-outlined text-gray-400">chevron_right</span>
          </div>
        </section>
      </main>
    </div>
  );
};

export default ServiceMarketplace;
