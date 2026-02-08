import React from 'react';
import Layout from '../components/Layout';

const ReferEarn: React.FC = () => {
  return (
    <Layout title="Indique e Ganhe" showBottomNav={true}>
      <main className="flex-1 overflow-y-auto pb-6 text-left">
        {/* Hero Section */}
        <section className="p-5 text-left">
          <div className="bg-surface-light dark:bg-surface-rich-green rounded-xl p-5 shadow-sm border border-gray-100 dark:border-gray-800 relative overflow-hidden">
            <div className="flex items-start justify-between gap-4 mb-4 z-10 relative">
              <div className="flex-1">
                <h2 className="text-text-main dark:text-[#ecf2ee] text-lg font-bold mb-1 text-left">Convide amigos</h2>
                <p className="text-[#61896f] dark:text-[#a3c2af] text-sm mb-4">Envie seu link exclusivo para seus contatos.</p>
                <div className="flex flex-col gap-2">
                  <label className="text-xs font-semibold uppercase tracking-wider text-[#61896f] dark:text-[#a3c2af] text-left">Seu link</label>
                  <div className="flex items-center gap-2 bg-background-light dark:bg-background-dark p-1.5 pl-3 rounded-lg border border-gray-200 dark:border-gray-700">
                    <span className="text-sm font-medium text-text-main dark:text-[#ecf2ee] truncate flex-1">circulo.app/u/joao</span>
                    <button className="bg-primary-green hover:bg-primary-dark text-background-dark font-bold text-xs px-3 py-2 rounded-md flex items-center gap-1 transition-colors">
                      <span className="material-symbols-outlined text-[16px]">content_copy</span>
                      Copiar
                    </button>
                  </div>
                </div>
              </div>
              {/* Decorative Illustration */}
              <div className="w-20 h-20 bg-gradient-to-br from-primary-green/20 to-primary-green/5 rounded-full flex items-center justify-center shrink-0 border border-primary-green/10">
                <span className="material-symbols-outlined text-4xl text-primary-green">diversity_3</span>
              </div>
            </div>
          </div>
        </section>

        {/* Goal Section */}
        <section className="px-5 pb-2 text-left">
          <h3 className="text-text-main dark:text-[#ecf2ee] text-lg font-bold mb-3 text-left">Meta do mês</h3>
          <div className="bg-surface-light dark:bg-surface-rich-green rounded-xl p-5 shadow-sm border border-gray-100 dark:border-gray-800">
            <div className="flex items-center justify-between mb-3">
              <span className="text-text-main dark:text-[#ecf2ee] font-semibold">1 mês grátis</span>
              <span className="text-primary-green font-bold text-sm bg-primary-green/10 px-2 py-0.5 rounded-full">Conquistado!</span>
            </div>
            <div className="relative h-3 w-full bg-gray-100 dark:bg-gray-700 rounded-full overflow-hidden mb-2">
              <div className="absolute top-0 left-0 h-full bg-primary-green w-full rounded-full"></div>
            </div>
            <div className="flex justify-between items-center text-sm">
              <p className="text-[#61896f] dark:text-[#a3c2af]">Você indicou 3 de 3 amigos</p>
              <span className="font-bold text-text-main dark:text-[#ecf2ee]">3/3</span>
            </div>
          </div>
        </section>

        {/* Ranking Section */}
        <section className="px-5 pb-6 mt-4">
          <div className="flex items-center justify-between mb-4 px-1">
            <h3 className="text-text-main dark:text-[#ecf2ee] text-lg font-bold">Ranking de indicações</h3>
            <button className="text-primary-green text-sm font-semibold hover:underline">Ver todos</button>
          </div>
          <div className="flex flex-col gap-3">
            {/* User Self */}
            <div className="flex items-center gap-4 bg-surface-light dark:bg-surface-rich-green p-3 rounded-xl border-l-4 border-primary-green shadow-sm text-left">
              <div className="flex flex-col items-center justify-center w-8">
                <span className="text-sm font-bold text-primary-green">#4</span>
              </div>
              <div
                className="h-10 w-10 rounded-full bg-gray-200 dark:bg-gray-700 bg-cover bg-center border-2 border-primary-green"
                style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuAWMOISmZiZBnE2NHfIN01A-6sU8a8T9325BV_6HvudAqzTSMtu8cwIMbnQBJ5pcOaYakKi83TIFxTvDtzHQYQfQbu0-v0QclM1YwkCWnUcYKrjtN5mN33OX_WMlZEwT_mbKKkKnFzYjl4XWU6auBcoJ3FXPq2Dxmj-kbj8XnTHAzyiOEmSzBHiZm1C_gWeBhopo_mJtuOd9ChcNmFdXx2G2ocFQhLURvBZvQobPLBbwbDxdubL2-Z9JtWoDKPRFbe3j6IS_oP3Eso')" }}
              ></div>
              <div className="flex-1 text-left">
                <p className="text-sm font-bold text-text-main dark:text-[#ecf2ee]">Você</p>
                <p className="text-xs text-[#61896f] dark:text-[#a3c2af]">8 indicações</p>
              </div>
              <div className="text-primary-green">
                <span className="material-symbols-outlined">trending_up</span>
              </div>
            </div>
          </div>
        </section>
      </main>
    </Layout>
  );
};

export default ReferEarn;
