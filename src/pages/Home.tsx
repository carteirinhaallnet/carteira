import React from 'react';
import { useNavigate } from 'react-router-dom';

const Home: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="bg-background-light dark:bg-background-dark text-[#111814] dark:text-gray-100 flex flex-col min-h-screen">
      {/* Top Status Bar Area (Placeholder for iOS status bar) */}
      <div className="h-10 w-full bg-transparent shrink-0"></div>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col px-5 pb-24 overflow-y-auto no-scrollbar">
        {/* Header */}
        <header className="flex items-center justify-between py-2 mb-2">
          <div className="flex items-center gap-3">
            <div className="relative">
              <div
                className="size-10 rounded-full bg-cover bg-center border-2 border-white shadow-sm"
                style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuDpodFzkIN8BxrIZjp-uBQ-hCODVu_iBtB62gLmNFTqU19NaA6ieA0fRWcq6MVCEE6DX798Wj-aoZ3e6Q8lqGJ4bfbP4_4uEVLSKd7yZ-Lj4oB9xctI68LfFhcVEufJmJbFKT6P31p-JsizkuDuGNBZssr8Oq4QEyCrUY2abgEUNQ5zn8qX0RkBOBuH6Vj4ocur4uLlooJQcIU2dZDzTCy4p13VwMOw0o-g1AiOfzr-GSaPaKLnTJ95HvaNO7EZNW_eHvxy26ZALxY')" }}
              ></div>
              <div className="absolute bottom-0 right-0 size-3 bg-primary rounded-full border-2 border-white"></div>
            </div>
          </div>
          <button
            onClick={() => navigate('/notifications')}
            className="relative p-2 rounded-full bg-white dark:bg-surface-dark shadow-sm active:scale-95 transition-transform"
          >
            <span className="material-symbols-outlined text-gray-700 dark:text-gray-200" style={{ fontSize: '24px' }}>notifications</span>
            <span className="absolute top-2 right-2 size-2 bg-red-500 rounded-full border border-white"></span>
          </button>
        </header>

        {/* Greeting */}
        <div className="mb-5">
          <h1 className="text-3xl font-bold tracking-tight text-[#111814] dark:text-white">Olá, Maria!</h1>
          <p className="text-gray-500 dark:text-gray-400 text-sm font-medium">Bem-vinda ao seu clube.</p>
        </div>

        {/* Hero Stat Card (Green Gradient) */}
        <section className="mb-6 relative group overflow-hidden rounded-2xl shadow-lg shadow-primary/20">
          <div className="absolute inset-0 bg-gradient-to-br from-primary to-emerald-600"></div>
          {/* Decorative circles */}
          <div className="absolute -right-8 -top-8 w-32 h-32 bg-white/10 rounded-full blur-xl"></div>
          <div className="absolute -left-4 -bottom-4 w-24 h-24 bg-black/5 rounded-full blur-lg"></div>
          <div className="relative p-6 flex flex-col gap-1">
            <div className="flex justify-between items-start">
              <p className="text-emerald-900 dark:text-white/90 text-sm font-semibold uppercase tracking-wider opacity-80">Economia este mês</p>
              <div className="bg-white/20 backdrop-blur-md rounded-lg p-1.5 flex items-center justify-center">
                <span className="material-symbols-outlined text-emerald-900 dark:text-white" style={{ fontSize: '20px' }}>trending_up</span>
              </div>
            </div>
            <div className="mt-2">
              <p className="text-emerald-950 dark:text-white text-[40px] font-extrabold leading-tight tracking-tight">R$ 247,00</p>
            </div>
            <div className="mt-3 flex items-center gap-2">
              <span className="flex items-center justify-center bg-white/30 rounded-full size-5">
                <span className="material-symbols-outlined text-emerald-900 dark:text-white" style={{ fontSize: '14px' }}>check</span>
              </span>
              <p className="text-emerald-900 dark:text-white/90 text-sm font-medium">Parabéns! Você usou 5 benefícios.</p>
            </div>
          </div>
        </section>

        {/* Quick Actions Grid */}
        <section className="grid grid-cols-2 gap-3 mb-8">
          {/* Carteirinha */}
          <button
            onClick={() => navigate('/card')}
            className="flex flex-col items-start p-4 rounded-xl bg-surface-light dark:bg-surface-dark border border-gray-100 dark:border-gray-800 shadow-sm active:scale-[0.98] transition-all group"
          >
            <div className="p-2.5 rounded-lg bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 mb-3 group-hover:bg-blue-100 dark:group-hover:bg-blue-900/30 transition-colors">
              <span className="material-symbols-outlined" style={{ fontSize: '28px' }}>credit_card</span>
            </div>
            <span className="font-bold text-base text-gray-900 dark:text-white">Carteirinha</span>
          </button>
          {/* Telemedicina */}
          <button
            onClick={() => navigate('/telemedicine')}
            className="flex flex-col items-start p-4 rounded-xl bg-surface-light dark:bg-surface-dark border border-gray-100 dark:border-gray-800 shadow-sm active:scale-[0.98] transition-all group"
          >
            <div className="p-2.5 rounded-lg bg-pink-50 dark:bg-pink-900/20 text-pink-600 dark:text-pink-400 mb-3 group-hover:bg-pink-100 dark:group-hover:bg-pink-900/30 transition-colors">
              <span className="material-symbols-outlined" style={{ fontSize: '28px' }}>stethoscope</span>
            </div>
            <span className="font-bold text-base text-gray-900 dark:text-white">Telemedicina</span>
          </button>
          {/* Benefícios */}
          <button
            onClick={() => navigate('/benefits')}
            className="flex flex-col items-start p-4 rounded-xl bg-surface-light dark:bg-surface-dark border border-gray-100 dark:border-gray-800 shadow-sm active:scale-[0.98] transition-all group"
          >
            <div className="p-2.5 rounded-lg bg-orange-50 dark:bg-orange-900/20 text-orange-600 dark:text-orange-400 mb-3 group-hover:bg-orange-100 dark:group-hover:bg-orange-900/30 transition-colors">
              <span className="material-symbols-outlined" style={{ fontSize: '28px' }}>loyalty</span>
            </div>
            <span className="font-bold text-base text-gray-900 dark:text-white">Benefícios</span>
          </button>
          {/* Serviços */}
          <button
            onClick={() => navigate('/services')}
            className="flex flex-col items-start p-4 rounded-xl bg-surface-light dark:bg-surface-dark border border-gray-100 dark:border-gray-800 shadow-sm active:scale-[0.98] transition-all group"
          >
            <div className="p-2.5 rounded-lg bg-indigo-50 dark:bg-indigo-900/20 text-indigo-600 dark:text-indigo-400 mb-3 group-hover:bg-indigo-100 dark:group-hover:bg-indigo-900/30 transition-colors">
              <span className="material-symbols-outlined" style={{ fontSize: '28px' }}>business_center</span>
            </div>
            <span className="font-bold text-base text-gray-900 dark:text-white">Serviços</span>
          </button>
          {/* Indicar */}
          <button
            onClick={() => navigate('/referral')}
            className="flex flex-col items-start p-4 rounded-xl bg-surface-light dark:bg-surface-dark border border-gray-100 dark:border-gray-800 shadow-sm active:scale-[0.98] transition-all group"
          >
            <div className="p-2.5 rounded-lg bg-green-50 dark:bg-green-900/20 text-green-600 dark:text-green-400 mb-3 group-hover:bg-green-100 dark:group-hover:bg-green-900/30 transition-colors">
              <span className="material-symbols-outlined" style={{ fontSize: '28px' }}>share</span>
            </div>
            <span className="font-bold text-base text-gray-900 dark:text-white">Indicar</span>
          </button>
          {/* Extrato */}
          <button
            onClick={() => navigate('/economy-history')}
            className="flex flex-col items-start p-4 rounded-xl bg-surface-light dark:bg-surface-dark border border-gray-100 dark:border-gray-800 shadow-sm active:scale-[0.98] transition-all group"
          >
            <div className="p-2.5 rounded-lg bg-emerald-50 dark:bg-emerald-900/20 text-emerald-600 dark:text-emerald-400 mb-3 group-hover:bg-emerald-100 dark:group-hover:bg-emerald-900/30 transition-colors">
              <span className="material-symbols-outlined" style={{ fontSize: '28px' }}>savings</span>
            </div>
            <span className="font-bold text-base text-gray-900 dark:text-white">Extrato</span>
          </button>
          {/* Garantia */}
          <button
            onClick={() => navigate('/guarantee')}
            className="flex flex-col items-start p-4 rounded-xl bg-surface-light dark:bg-surface-dark border border-gray-100 dark:border-gray-800 shadow-sm active:scale-[0.98] transition-all group"
          >
            <div className="p-2.5 rounded-lg bg-yellow-50 dark:bg-yellow-900/20 text-yellow-600 dark:text-yellow-400 mb-3 group-hover:bg-yellow-100 dark:group-hover:bg-yellow-900/30 transition-colors">
              <span className="material-symbols-outlined" style={{ fontSize: '28px' }}>shield</span>
            </div>
            <span className="font-bold text-base text-gray-900 dark:text-white">Garantia</span>
          </button>
        </section>

        {/* AI Recommendation Card (Para Você) */}
        <section className="mb-8">
          <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-violet-600 to-indigo-600 p-5 shadow-lg shadow-indigo-500/20">
            <div className="absolute top-0 right-0 -mr-4 -mt-4 h-24 w-24 rounded-full bg-white/20 blur-2xl"></div>
            <div className="flex items-start gap-4 relative z-10">
              <div className="bg-white/20 p-2 rounded-lg backdrop-blur-sm shrink-0">
                <span className="material-symbols-outlined text-white" style={{ fontSize: '24px' }}>auto_awesome</span>
              </div>
              <div>
                <h3 className="text-white font-bold text-lg mb-1">Para Você</h3>
                <p className="text-indigo-100 text-sm leading-relaxed">
                  Vimos que você gosta de <span className="font-semibold text-white">Burger King</span>. Aqui está um cupom exclusivo de 30% OFF!
                </p>
                <button className="mt-3 text-xs font-bold bg-white text-indigo-600 px-3 py-1.5 rounded-lg shadow-sm">
                  Ver Cupom
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Highlights Carousel */}
        <section>
          <div className="flex justify-between items-center px-1 mb-4">
            <h3 className="text-xl font-bold text-[#111814] dark:text-white">Destaques</h3>
            <button className="text-sm font-semibold text-primary dark:text-primary-dark">Ver todos</button>
          </div>
          <div className="flex gap-4 overflow-x-auto no-scrollbar pb-4 -mx-5 px-5">
            {/* Highlight Card 1 */}
            <div className="min-w-[260px] h-[160px] rounded-2xl relative overflow-hidden group shrink-0">
              <div className="absolute inset-0 bg-gray-900/40 group-hover:bg-gray-900/30 transition-colors z-10"></div>
              <img alt="Pharmacy shelf" className="absolute inset-0 w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDDdxnehiB1mnXwuDt75vJIjIqn0mjU8pu-QVlpifZIUoF-Gt9TXliN9rz7_V19MUr4i6_lHDiMGHbkp24hwIY8cRmCNIravD0Qu5YocbuIZ4lulfPz5n4DzXZKQq5b2cdtHKBj4XdB-qh5jiQnPoAWRI4q3kk-jXdfNxw1_Ixn1UYs3FzNtLhAySooS_TJcAqjR8DsU8p_0EC7lk-OIdsaWow6i79mzJeaGiMS57t5HEf2GmkoddixP6eITz22eAzJTe4HfWRaKgY"/>
              <div className="absolute bottom-0 left-0 w-full p-4 z-20 bg-gradient-to-t from-black/80 to-transparent">
                <span className="inline-block px-2 py-1 bg-primary text-[#111814] text-[10px] font-bold uppercase rounded mb-2">Farmácia</span>
                <h4 className="text-white font-bold text-lg leading-tight">Desconto de 20% na Drogaria SP</h4>
              </div>
            </div>
            {/* Highlight Card 2 */}
            <div className="min-w-[260px] h-[160px] rounded-2xl relative overflow-hidden group shrink-0">
              <div className="absolute inset-0 bg-gray-900/40 group-hover:bg-gray-900/30 transition-colors z-10"></div>
              <img alt="Cinema seats" className="absolute inset-0 w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDCKm4jxLZisgPIUjtQbyc28gJJPvnKGed1cxSPbohumXuxng1FSGeMuIJDlc8fYgQlC41WdYFZ8PT2alQqao7lKSqEqXXXKEykfqq2h9pN2V05gWA6YzhnMi7aKicmY91aTHhvcM9c3IYBcTnXRU4UryM7x3osQVnqJQ10PhwCdghogJfTLAJlm0eC6mmeXKuHyQ4krfMWMPBWf4iR2AuNSzuMza11PlkSYBIsXU_4SsqR9nTGfkfhCPS2wJ1TIomQ0OopWlz2VtY"/>
              <div className="absolute bottom-0 left-0 w-full p-4 z-20 bg-gradient-to-t from-black/80 to-transparent">
                <span className="inline-block px-2 py-1 bg-purple-500 text-white text-[10px] font-bold uppercase rounded mb-2">Lazer</span>
                <h4 className="text-white font-bold text-lg leading-tight">Cinema 2 por 1 no Cinemark</h4>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 w-full bg-surface-light dark:bg-surface-dark border-t border-gray-200 dark:border-gray-800 pb-safe pt-2 px-6 z-50">
        <div className="flex justify-between items-center pb-5">
          <button onClick={() => navigate('/home')} className="flex flex-col items-center gap-1 w-12 group">
            <span className="material-symbols-outlined text-primary dark:text-primary fill-current" style={{ fontVariationSettings: "'FILL' 1", fontSize: '28px' }}>home</span>
            <span className="text-[10px] font-semibold text-primary dark:text-primary">Início</span>
          </button>
          <button onClick={() => navigate('/search')} className="flex flex-col items-center gap-1 w-12 group text-gray-400 dark:text-gray-500 hover:text-gray-600 dark:hover:text-gray-300">
            <span className="material-symbols-outlined" style={{ fontSize: '28px' }}>search</span>
            <span className="text-[10px] font-medium">Busca</span>
          </button>
          <button onClick={() => navigate('/wallet')} className="flex flex-col items-center gap-1 w-12 group text-gray-400 dark:text-gray-500 hover:text-gray-600 dark:hover:text-gray-300">
            <span className="material-symbols-outlined" style={{ fontSize: '28px' }}>account_balance_wallet</span>
            <span className="text-[10px] font-medium">Carteira</span>
          </button>
          <button onClick={() => navigate('/profile')} className="flex flex-col items-center gap-1 w-12 group text-gray-400 dark:text-gray-500 hover:text-gray-600 dark:hover:text-gray-300">
            <div className="size-7 rounded-full bg-gray-200 overflow-hidden">
              <img
                alt="User profile"
                className="w-full h-full object-cover opacity-80"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDSqJtovU5rUPfRwSacKfxTGN-IsdCrulDaBblpfH2DmeEIdX33FQMbybZb3W98ZvaK4hh-k5tjlF36X0RffQQZE3eKew1Hq91x7oU_LZ3JFRrhpsMQomRnPPI474UqIS9vIeN5aJRdX92jOw9PnUXzjCROvpmUHwqu1UCQKdY4d7ofOenS6ghoi28M8AhDkHVLlaeFZfbUwP-hSjY1cBJQCd0gh8_yC7tLNukRsaS_d3EtTsLT6EQJxuO9z6hR4RFpeGjpHUJMNl0"
              />
            </div>
            <span className="text-[10px] font-medium mt-0.5">Perfil</span>
          </button>
        </div>
      </nav>
    </div>
  );
};

export default Home;
