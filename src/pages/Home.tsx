import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Layout from '../components/Layout';
import Skeleton from '../components/Skeleton';

const Home: React.FC = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 800);
    return () => clearTimeout(timer);
  }, []);

  return (
    <Layout
      activeTab="home"
      userName="Maria"
      userPhoto="https://lh3.googleusercontent.com/aida-public/AB6AXuDpodFzkIN8BxrIZjp-uBQ-hCODVu_iBtB62gLmNFTqU19NaA6ieA0fRWcq6MVCEE6DX798Wj-aoZ3e6Q8lqGJ4bfbP4_4uEVLSKd7yZ-Lj4oB9xctI68LfFhcVEufJmJbFKT6P31p-JsizkuDuGNBZssr8Oq4QEyCrUY2abgEUNQ5zn8qX0RkBOBuH6Vj4ocur4uLlooJQcIU2dZDzTCy4p13VwMOw0o-g1AiOfzr-GSaPaKLnTJ95HvaNO7EZNW_eHvxy26ZALxY"
    >
      <div className="px-5">
        {/* Hero Stat Card */}
        <section className="mb-6 relative group overflow-hidden rounded-2xl shadow-lg shadow-primary/20 min-h-[160px]">
          {loading ? (
            <Skeleton className="absolute inset-0 w-full h-full" />
          ) : (
            <>
              <div className="absolute inset-0 bg-gradient-to-br from-primary-blue to-emerald-600 animate-in fade-in duration-500"></div>
              <div className="absolute -right-8 -top-8 w-32 h-32 bg-white/10 rounded-full blur-xl"></div>
              <div className="absolute -left-4 -bottom-4 w-24 h-24 bg-black/5 rounded-full blur-lg"></div>
              <div className="relative p-6 flex flex-col gap-1">
                <div className="flex justify-between items-start">
                  <p className="text-emerald-900 dark:text-white/90 text-sm font-semibold uppercase tracking-wider opacity-80">Economia este mês</p>
                  <div className="bg-white/20 backdrop-blur-md rounded-lg p-1.5 flex items-center justify-center">
                    <span className="material-symbols-outlined text-emerald-900 dark:text-white" style={{ fontSize: '20px' }}>trending_up</span>
                  </div>
                </div>
                <div className="mt-2 text-left">
                  <p className="text-emerald-950 dark:text-white text-[40px] font-extrabold leading-tight tracking-tight text-left">R$ 247,00</p>
                </div>
                <div className="mt-3 flex items-center gap-2">
                  <span className="flex items-center justify-center bg-white/30 rounded-full size-5">
                    <span className="material-symbols-outlined text-emerald-900 dark:text-white" style={{ fontSize: '14px' }}>check</span>
                  </span>
                  <p className="text-emerald-900 dark:text-white/90 text-sm font-medium">Parabéns! Você usou 5 benefícios.</p>
                </div>
              </div>
            </>
          )}
        </section>

        {/* Quick Actions Grid */}
        <section className="grid grid-cols-2 gap-3 mb-8">
          {[
            { label: 'Carteirinha', icon: 'credit_card', color: 'bg-blue-50 text-blue-600', route: '/card' },
            { label: 'Telemedicina', icon: 'stethoscope', color: 'bg-pink-50 text-pink-600', route: '/telemedicine' },
            { label: 'Benefícios', icon: 'loyalty', color: 'bg-orange-50 text-orange-600', route: '/benefits' },
            { label: 'Serviços', icon: 'business_center', color: 'bg-indigo-50 text-indigo-600', route: '/services' },
          ].map(item => (
            <button
              key={item.label}
              onClick={() => navigate(item.route)}
              className="flex flex-col items-start p-4 rounded-xl bg-white dark:bg-surface-dark border border-gray-100 dark:border-gray-800 shadow-sm active:scale-[0.98] hover:shadow-md transition-all group"
            >
              <div className={`p-2.5 rounded-lg ${item.color} mb-3 group-hover:scale-110 transition-transform`}>
                <span className="material-symbols-outlined" style={{ fontSize: '28px' }}>{item.icon}</span>
              </div>
              <span className="font-bold text-base text-gray-900 dark:text-white">{item.label}</span>
            </button>
          ))}
        </section>

        {/* AI Recommendation Card */}
        <section className="mb-8">
          <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-violet-600 to-indigo-600 p-5 shadow-lg shadow-indigo-500/20 active:scale-[0.99] transition-transform cursor-pointer">
            <div className="absolute top-0 right-0 -mr-4 -mt-4 h-24 w-24 rounded-full bg-white/20 blur-2xl"></div>
            <div className="flex items-start gap-4 relative z-10">
              <div className="bg-white/20 p-2 rounded-lg backdrop-blur-sm shrink-0">
                <span className="material-symbols-outlined text-white" style={{ fontSize: '24px' }}>auto_awesome</span>
              </div>
              <div className="text-left">
                <h3 className="text-white font-bold text-lg mb-1 text-left">Para Você</h3>
                <p className="text-indigo-100 text-sm leading-relaxed text-left">
                  Vimos que você gosta de <span className="font-semibold text-white">Burger King</span>. Aqui está um cupom exclusivo de 30% OFF!
                </p>
                <button
                  onClick={(e) => { e.stopPropagation(); navigate('/coupon-details'); }}
                  className="mt-3 text-xs font-bold bg-white text-indigo-600 px-4 py-2 rounded-lg shadow-sm hover:bg-gray-50 transition-colors"
                >
                  Ver Cupom
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Highlights Carousel */}
        <section className="mb-8">
          <div className="flex justify-between items-center px-1 mb-4">
            <h3 className="text-xl font-bold text-[#111814] dark:text-white text-left">Destaques</h3>
            <button
              onClick={() => navigate('/benefits')}
              className="text-sm font-semibold text-primary-blue dark:text-primary-blue hover:underline"
            >
              Ver todos
            </button>
          </div>
          <div className="flex gap-4 overflow-x-auto no-scrollbar pb-4 -mx-5 px-5">
            {/* Highlight Card 1 */}
            <div
              onClick={() => navigate('/benefit-details/1')}
              className="min-w-[260px] h-[160px] rounded-2xl relative overflow-hidden group shrink-0 cursor-pointer shadow-md hover:shadow-xl transition-all"
            >
              <div className="absolute inset-0 bg-gray-900/40 group-hover:bg-gray-900/20 transition-colors z-10"></div>
              <img alt="Pharmacy shelf" className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDDdxnehiB1mnXwuDt75vJIjIqn0mjU8pu-QVlpifZIUoF-Gt9TXliN9rz7_V19MUr4i6_lHDiMGHbkp24hwIY8cRmCNIravD0Qu5YocbuIZ4lulfPz5n4DzXZKQq5b2cdtHKBj4XdB-qh5jiQnPoAWRI4q3kk-jXdfNxw1_Ixn1UYs3FzNtLhAySooS_TJcAqjR8DsU8p_0EC7lk-OIdsaWow6i79mzJeaGiMS57t5HEf2GmkoddixP6eITz22eAzJTe4HfWRaKgY"/>
              <div className="absolute bottom-0 left-0 w-full p-4 z-20 bg-gradient-to-t from-black/80 to-transparent text-left">
                <span className="inline-block px-2 py-1 bg-primary-blue text-white text-[10px] font-black uppercase rounded mb-2">Farmácia</span>
                <h4 className="text-white font-bold text-lg leading-tight text-left">Desconto de 20% na Drogaria SP</h4>
              </div>
            </div>
            {/* Highlight Card 2 */}
            <div
              onClick={() => navigate('/benefit-details/2')}
              className="min-w-[260px] h-[160px] rounded-2xl relative overflow-hidden group shrink-0 cursor-pointer shadow-md hover:shadow-xl transition-all"
            >
              <div className="absolute inset-0 bg-gray-900/40 group-hover:bg-gray-900/20 transition-colors z-10"></div>
              <img alt="Cinema seats" className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDCKm4jxLZisgPIUjtQbyc28gJJPvnKGed1cxSPbohumXuxng1FSGeMuIJDlc8fYgQlC41WdYFZ8PT2alQqao7lKSqEqXXXKEykfqq2h9pN2V05gWA6YzhnMi7aKicmY91aTHhvcM9c3IYBcTnXRU4UryM7x3osQVnqJQ10PhwCdghogJfTLAJlm0eC6mmeXKuHyQ4krfMWMPBWf4iR2AuNSzuMza11PlkSYBIsXU_4SsqR9nTGfkfhCPS2wJ1TIomQ0OopWlz2VtY"/>
              <div className="absolute bottom-0 left-0 w-full p-4 z-20 bg-gradient-to-t from-black/80 to-transparent text-left">
                <span className="inline-block px-2 py-1 bg-purple-500 text-white text-[10px] font-black uppercase rounded mb-2">Lazer</span>
                <h4 className="text-white font-bold text-lg leading-tight text-left">Cinema 2 por 1 no Cinemark</h4>
              </div>
            </div>
          </div>
        </section>
      </div>
    </Layout>
  );
};

export default Home;
