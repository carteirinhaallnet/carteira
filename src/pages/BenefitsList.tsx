import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import Layout from '../components/Layout';

const BenefitsList: React.FC = () => {
  const navigate = useNavigate();
  const [activeCategory, setActiveCategory] = useState('Todos');

  const benefits = [
    {
      id: 1,
      name: 'Droga Raia',
      category: 'Farmácia',
      distance: '2.5 km',
      discount: 'Até 40% OFF',
      tags: 'Remédios Genéricos e Perfumaria',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDEKog5c6PBf7Zi4XtrksXAkGk5kU_Eow9WBIyFn_JcWwvC9M1WGBDEQO4YWAzx4j6oQKYUZI3O9LgiuToQ58tCy_eqstY8Oio02_Jw0nBNCQftlrU-0mDsMooMy7nAcdNKm3qqotcJUpH4viqqqWiQB-TRhv5zPvQoxBCRcbuzhOu4aKiCGdeAS8vqvC0380BxV6sEqCkDbOCwyXkvxbLqL1HEBWfpNnuRU12Nn_b0IFUC64Wumd3g5bONwRuIlwRt4IuUNirbCu4',
      icon: 'medication'
    },
    {
      id: 2,
      name: 'Cinemark',
      category: 'Lazer',
      distance: '5.0 km',
      discount: '50% OFF',
      tags: 'Ingressos 2D e Pipoca Pequena',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA9_GTCRNoU1OECi6FuALbEYdSG5rVeXX2ScjEPNI44PPJZ8rRcfF3KGpV98o5rTO670vefTREIbOc_x1SE_jIUosG7iWFv2j0lxBtxq_krzdCduFMWSykpI3EByZ7AMeXmnzomwvT5OcqyFE9vLJ_jiixBWtMUmkUp0kbTHTkZdo7fnm_6daedd02i7HOHAtzRYJ9l40VotPG7MIdIJw-RO2LD6O1J3zcxWaiZAqSeteswkERecCyMP41_NecV8x-qdeqiXToAR4frU',
      icon: 'movie'
    },
    {
      id: 3,
      name: 'Hospital Albert Einstein',
      category: 'Saúde',
      distance: '1.2 km',
      discount: '20% OFF',
      tags: 'Exames e Consultas',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCHm_DqH9-Y2-vGfW2H0S-9u7oIu-G2p-C_R1-Z4-J0-K2-L3-M4-N5-O6-P7-Q8-R9-S0-T1-U2-V3-W4-X5-Y6-Z7',
      icon: 'medical_services'
    },
    {
      id: 4,
      name: 'CNA Idiomas',
      category: 'Educação',
      distance: '3.1 km',
      discount: '30% OFF',
      tags: 'Cursos de Inglês e Espanhol',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDH_E1-F2-G3-H4-I5-J6-K7-L8-M9-N0-O1-P2-Q3-R4-S5-T6-U7-V8-W9-X0-Y1-Z2',
      icon: 'school'
    }
  ];

  const categories = ['Todos', 'Saúde', 'Farmácia', 'Lazer', 'Educação'];

  const filteredBenefits = useMemo(() => {
    if (activeCategory === 'Todos') return benefits;
    return benefits.filter(b => b.category === activeCategory);
  }, [activeCategory]);

  return (
    <Layout
      activeTab="benefits"
      title="Benefícios Círculo"
      showBackButton
    >
      {/* Search Area */}
      <div className="px-4 py-3 bg-white dark:bg-surface-dark">
        <label className="relative flex w-full items-center">
          <span className="absolute left-4 text-text-sub-light">
            <span className="material-symbols-outlined text-xl">search</span>
          </span>
          <input
            onClick={() => navigate('/search')}
            className="h-12 w-full rounded-lg bg-background-light dark:bg-gray-800 text-text-main-light dark:text-white placeholder:text-text-sub-light pl-11 pr-4 text-base focus:outline-none focus:ring-2 focus:ring-primary-blue/50 border-none transition-shadow"
            placeholder="O que você procura hoje?"
            type="text"
            readOnly
          />
        </label>
      </div>

      {/* Category Chips */}
      <div className="flex gap-3 px-4 py-2 pb-4 overflow-x-auto no-scrollbar bg-white dark:bg-surface-dark border-b border-gray-100 dark:border-gray-800 sticky top-16 z-10">
        {categories.map((cat) => {
          const isActive = activeCategory === cat;
          return (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`flex h-9 min-w-fit items-center justify-center rounded-full px-5 transition-all active:scale-95 ${
                isActive
                  ? 'bg-primary-blue text-white shadow-md'
                  : 'bg-background-light dark:bg-gray-800 border border-transparent hover:border-gray-200 dark:hover:border-gray-700 text-text-main-light dark:text-white'
              }`}
            >
              <p className={`text-sm ${isActive ? 'font-semibold' : 'font-medium'}`}>{cat}</p>
            </button>
          );
        })}
      </div>

      {/* Content List */}
      <div className="flex-1 flex flex-col gap-4 p-4 bg-background-light dark:bg-background-dark">
        {filteredBenefits.length > 0 ? (
          filteredBenefits.map((benefit) => (
            <article
              key={benefit.id}
              onClick={() => navigate(`/benefit-details/${benefit.id}`)}
              className="flex flex-col gap-3 rounded-lg bg-white dark:bg-surface-dark p-4 shadow-sm hover:shadow-md transition-shadow cursor-pointer text-left"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-center gap-4 flex-1">
                  <div className={`relative h-14 w-14 shrink-0 overflow-hidden rounded-full border border-gray-100 dark:border-gray-700 ${benefit.name === 'Cinemark' ? 'bg-black' : 'bg-white'}`}>
                    <img
                      alt={`Logo ${benefit.name}`}
                      className="h-full w-full object-cover"
                      src={benefit.image}
                      onError={(e) => {
                        (e.target as HTMLImageElement).src = 'https://via.placeholder.com/150?text=' + benefit.name[0];
                      }}
                    />
                  </div>
                  <div className="flex flex-col text-left">
                    <h3 className="text-text-main-light dark:text-white text-base font-bold leading-tight text-left">{benefit.name}</h3>
                    <p className="text-text-sub-light text-sm mt-0.5">{benefit.category} • {benefit.distance}</p>
                  </div>
                </div>
                {/* Badge */}
                <div className="shrink-0 rounded-full bg-green-50 dark:bg-green-900/30 px-3 py-1">
                  <p className="text-green-600 dark:text-green-400 text-xs font-bold uppercase tracking-wide">{benefit.discount}</p>
                </div>
              </div>
              <div className="mt-1 h-px w-full bg-gray-100 dark:bg-gray-800"></div>
              <div className="flex items-center gap-1 text-text-sub-light text-xs">
                <span className="material-symbols-outlined text-sm">{benefit.icon}</span>
                <span>{benefit.tags}</span>
              </div>
            </article>
          ))
        ) : (
          <div className="flex flex-col items-center justify-center py-20 text-center">
            <span className="material-symbols-outlined text-gray-300 dark:text-gray-700 text-6xl mb-4">search_off</span>
            <p className="text-gray-500 dark:text-gray-400 font-medium">Nenhum benefício encontrado nesta categoria.</p>
          </div>
        )}
      </div>

      {/* FAB */}
      <button
        onClick={() => navigate('/partners-map')}
        className="fixed bottom-28 right-6 z-30 flex h-14 w-14 items-center justify-center rounded-full bg-primary-blue text-white shadow-lg transition-transform hover:scale-105 active:scale-95 focus:outline-none"
      >
        <span className="material-symbols-outlined text-2xl">map</span>
      </button>
    </Layout>
  );
};

export default BenefitsList;
