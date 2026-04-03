import React from 'react';
import { useNavigate } from 'react-router-dom';
import Layout from '../components/Layout';

const ServiceMarketplace: React.FC = () => {
  const navigate = useNavigate();

  const services = [
    {
      id: 'gas',
      title: 'Pedir Gás',
      description: 'O melhor preço da sua região',
      icon: 'local_gas_station',
      color: 'bg-orange-100 text-orange-600',
      route: '/order-gas'
    },
    {
      id: 'water',
      title: 'Água Mineral',
      description: 'Entrega rápida em casa',
      icon: 'water_drop',
      color: 'bg-blue-100 text-blue-600',
      route: '/service-details/water'
    },
    {
      id: 'pet',
      title: 'Pet Shop',
      description: 'Ração e banho com desconto',
      icon: 'pets',
      color: 'bg-purple-100 text-purple-600',
      route: '/service-details/pet'
    },
    {
      id: 'legal',
      title: 'Jurídico',
      description: 'Orientação gratuita para membros',
      icon: 'gavel',
      color: 'bg-slate-100 text-slate-700',
      route: '/legal-partners'
    }
  ];

  return (
    <Layout
      title="Serviços Círculo"
      showBackButton
      activeTab="home"
    >
      <div className="px-5 py-6">
        <h2 className="text-2xl font-black text-gray-900 dark:text-white mb-2 text-left">O que você precisa?</h2>
        <p className="text-gray-500 dark:text-gray-400 text-sm mb-8 text-left">Serviços essenciais com a qualidade CÍRCULO.</p>

        <div className="grid grid-cols-1 gap-4">
          {services.map((service) => (
            <button
              key={service.id}
              onClick={() => navigate(service.route)}
              className="flex items-center gap-4 p-5 bg-white dark:bg-surface-dark rounded-2xl border border-gray-100 dark:border-gray-800 shadow-sm active:scale-[0.98] transition-all group"
            >
              <div className={`w-14 h-14 rounded-xl flex items-center justify-center ${service.color} shrink-0`}>
                <span className="material-symbols-outlined text-3xl">{service.icon}</span>
              </div>
              <div className="flex-1 text-left">
                <h3 className="font-bold text-gray-900 dark:text-white text-base leading-tight text-left">{service.title}</h3>
                <p className="text-gray-500 dark:text-gray-400 text-xs mt-1 text-left">{service.description}</p>
              </div>
              <span className="material-symbols-outlined text-gray-400 group-hover:translate-x-1 transition-transform">chevron_right</span>
            </button>
          ))}
        </div>

        {/* Support Section */}
        <div className="mt-12 p-6 bg-primary-blue/5 dark:bg-primary-blue/10 rounded-2xl border border-primary-blue/10">
          <h4 className="font-bold text-primary-blue text-sm mb-2 text-left">Precisa de outro serviço?</h4>
          <p className="text-gray-600 dark:text-gray-400 text-xs leading-relaxed text-left">
            Estamos sempre expandindo nossa rede. Sugira um serviço que você gostaria de ver aqui.
          </p>
          <button className="mt-4 text-xs font-black uppercase tracking-widest text-primary-blue hover:underline">Enviar Sugestão</button>
        </div>
      </div>
    </Layout>
  );
};

export default ServiceMarketplace;
