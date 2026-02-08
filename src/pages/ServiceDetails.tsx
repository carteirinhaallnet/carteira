import React from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useTheme } from '../context/ThemeContext';

const ServiceDetails: React.FC = () => {
  const navigate = useNavigate();
  const { theme } = useTheme();
  const { id: _id } = useParams();

  return (
    <div className={`min-h-screen ${theme === 'dark' ? 'bg-background-dark text-white' : 'bg-background-light text-text-main-light'}`}>
      <div className="relative h-64">
        <img
          src="https://images.unsplash.com/photo-1581578731548-c64695cc6958?q=80&w=2070&auto=format&fit=crop"
          alt="Service Provider"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
        <button
          onClick={() => navigate(-1)}
          className="absolute top-12 left-4 p-2 rounded-full bg-white/20 backdrop-blur-md text-white"
        >
          <span className="material-symbols-outlined">arrow_back</span>
        </button>
      </div>

      <main className="p-5 flex flex-col gap-6 -mt-6 relative z-10">
        <div className={`${theme === 'dark' ? 'bg-surface-dark' : 'bg-white'} rounded-2xl p-6 shadow-lg border border-divider-light dark:border-divider-dark`}>
          <div className="flex justify-between items-start mb-4">
            <div>
              <h1 className="text-2xl font-bold">Maria Limpezas</h1>
              <p className="text-text-sub-light dark:text-text-sub-dark">Limpeza Residencial e Comercial</p>
            </div>
            <div className="bg-primary/10 text-primary px-3 py-1 rounded-full text-xs font-bold">
              PARCEIRO OURO
            </div>
          </div>

          <div className="flex items-center gap-4 mb-6">
            <div className="flex items-center gap-1 text-yellow-500">
              <span className="material-symbols-outlined filled text-lg">star</span>
              <span className="font-bold">4.9</span>
            </div>
            <span className="text-sm text-text-sub-light">(124 avaliações)</span>
            <span className="text-sm text-text-sub-light">•</span>
            <span className="text-sm text-green-600 font-bold">10% OFF</span>
          </div>

          <p className="text-sm leading-relaxed text-text-sub-light dark:text-text-sub-dark">
            Profissional com mais de 10 anos de experiência em higienização e organização de ambientes.
            Utilizamos produtos biodegradáveis e equipamentos de última geração.
          </p>
        </div>

        <section>
          <h3 className="text-lg font-bold mb-4">Serviços e Preços</h3>
          <div className="flex flex-col gap-3">
            {[
              { name: 'Limpeza Express (2h)', price: 'R$ 80,00', memberPrice: 'R$ 72,00' },
              { name: 'Limpeza Padrão (4h)', price: 'R$ 150,00', memberPrice: 'R$ 135,00' },
              { name: 'Limpeza Pesada (8h)', price: 'R$ 280,00', memberPrice: 'R$ 252,00' },
            ].map((item, idx) => (
              <div key={idx} className={`${theme === 'dark' ? 'bg-surface-dark' : 'bg-white'} p-4 rounded-xl border border-divider-light dark:border-divider-dark flex justify-between items-center`}>
                <span className="font-medium">{item.name}</span>
                <div className="text-right">
                  <p className="text-xs text-gray-400 line-through">{item.price}</p>
                  <p className="text-primary font-bold">{item.memberPrice}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>

      <footer className={`fixed bottom-0 left-0 right-0 p-4 border-t border-divider-light dark:border-divider-dark ${theme === 'dark' ? 'bg-surface-dark' : 'bg-white'}`}>
        <button
          onClick={() => navigate('/chat/maria')}
          className="w-full h-14 bg-primary hover:bg-blue-600 text-white font-bold rounded-xl shadow-lg transition-all flex items-center justify-center gap-2"
        >
          <span className="material-symbols-outlined">chat_bubble</span>
          Contratar via Chat
        </button>
      </footer>
    </div>
  );
};

export default ServiceDetails;
