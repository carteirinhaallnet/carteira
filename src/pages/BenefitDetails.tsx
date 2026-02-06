import React from 'react';
import { useNavigate } from 'react-router-dom';

const BenefitDetails: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="bg-background-light dark:bg-background-dark text-slate-900 dark:text-slate-100 min-h-screen flex justify-center transition-colors duration-300">
      {/* Mobile Container */}
      <div className="w-full max-w-md bg-white dark:bg-slate-900 relative pb-24 shadow-2xl overflow-hidden min-h-screen">
        {/* Header / Hero Section */}
        <div className="relative w-full h-72">
          {/* Background Image */}
          <div
            className="absolute inset-0 w-full h-full bg-cover bg-center"
            style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuCVEyhsAiV_7D28gCjHdNwEfafgMphBspgBRJU-pF4_XPn8gmmqU-cOKQ3nwYQcGpDu-PB-oDzDvv62JSegazznx1a03i77XA_QQUYKCuJP4zJ-o-brlxP7TkhYWISAGN2HAwvnlGb1SjuOvZkOPypzYj1UsaMxGTdptQlI9ELtsG4Anl6iLvQcGpkRWYjYbrSDEqHKh5kzTpNEF_8WhmvUxo2tZEWkw5EDO9kQFERLlEmvxI6O9_RYiUgu8n_rChVLaV4GB-Ev2Uk')" }}
          >
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
          </div>
          {/* Top Navigation */}
          <div className="absolute top-0 left-0 w-full p-4 flex justify-between items-center z-10 pt-12">
            <button
              onClick={() => navigate(-1)}
              className="bg-white/20 backdrop-blur-md hover:bg-white/30 text-white rounded-full p-2 transition-colors"
            >
              <span className="material-symbols-outlined">arrow_back</span>
            </button>
            <div className="flex gap-3">
              <button className="bg-white/20 backdrop-blur-md hover:bg-white/30 text-white rounded-full p-2 transition-colors">
                <span className="material-symbols-outlined">share</span>
              </button>
              <button className="bg-white/20 backdrop-blur-md hover:bg-white/30 text-white rounded-full p-2 transition-colors">
                <span className="material-symbols-outlined">favorite_border</span>
              </button>
            </div>
          </div>
        </div>

        {/* Overlapping Card */}
        <div className="relative px-4 -mt-16 z-20">
          <div className="bg-white dark:bg-surface-slate rounded-xl shadow-soft p-5 flex items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-full border border-slate-100 dark:border-slate-700 bg-white p-1 shadow-sm shrink-0 overflow-hidden flex items-center justify-center">
                <img
                  alt="Drogasil Logo"
                  className="w-full h-full object-contain"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuB95yjLaQFhOs0IxCWsdP0FEBLa9G-kREZRWYfr6vqCx1SRkpdsiJroIeMwC5Eqk_q7AQJE9RtuKbaUDhnkmunXsE7ad9T5N16qPmHJ0t3Pu95jTCAhKC6f0ZcCUjKRka691kpvQ33R94R0vYnj2ch9xwuKbfjVM3Kw3OtUVAnT9K9bDjbEDMjfS6B6NEqaZN69oyVaUOv-4nCVNZeNaWDGDPYWlqIDCR5zsi7i7zDN6_TTbgBtsYvgYwZ_ypYYGoKyAzEFtC2Est0"
                />
              </div>
              <div className="flex flex-col text-left">
                <h1 className="text-xl font-bold text-slate-900 dark:text-white leading-tight text-left">Drogasil</h1>
                <p className="text-slate-500 dark:text-slate-400 text-sm">Farmácia e Bem-estar</p>
              </div>
            </div>
            <div className="flex flex-col items-end">
              <span className="bg-primary-bright-blue text-white text-sm font-bold px-3 py-1 rounded-full shadow-sm whitespace-nowrap">
                30% OFF
              </span>
            </div>
          </div>
        </div>

        {/* Content Body */}
        <div className="px-5 py-6 space-y-8 text-left">
          {/* Description Snippet */}
          <div className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed text-left">
            <p>Economize em medicamentos de referência e genéricos. Válido em todas as unidades físicas apresentando o cupom digital.</p>
          </div>

          {/* Como Usar Section */}
          <div className="text-left">
            <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-5 flex items-center gap-2">
              <span className="material-symbols-outlined text-primary-bright-blue">info</span>
              Como Usar
            </h3>
            <div className="relative pl-2 text-left">
              {/* Vertical Line */}
              <div className="absolute left-[19px] top-2 bottom-6 w-0.5 bg-slate-200 dark:bg-slate-700 -z-10"></div>
              {/* Steps */}
              {[
                { step: 1, title: 'Ative o cupom', desc: 'Clique no botão "Usar Benefício" abaixo para gerar seu código.' },
                { step: 2, title: 'Vá até a loja', desc: 'Visite a unidade Drogasil mais próxima de você.' },
                { step: 3, title: 'Apresente no caixa', desc: 'Mostre o código ao atendente antes de pagar.' }
              ].map((item) => (
                <div key={item.step} className="flex gap-4 mb-6">
                  <div className="w-10 h-10 rounded-full bg-primary-bright-blue/10 text-primary-bright-blue flex items-center justify-center shrink-0 border-2 border-white dark:border-slate-900 shadow-sm font-bold">
                    {item.step}
                  </div>
                  <div className="pt-1 text-left">
                    <h4 className="font-semibold text-slate-900 dark:text-white text-left">{item.title}</h4>
                    <p className="text-sm text-slate-500 dark:text-slate-400 mt-1 text-left">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Location Section */}
          <div className="text-left">
            <div className="flex justify-between items-end mb-4">
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">Localização</h3>
              <button
                onClick={() => navigate('/partners-map')}
                className="text-primary-bright-blue text-sm font-medium flex items-center hover:underline"
              >
                Ver no mapa <span className="material-symbols-outlined text-base ml-1">open_in_new</span>
              </button>
            </div>
            <div className="bg-white dark:bg-surface-slate rounded-xl overflow-hidden shadow-sm border border-slate-100 dark:border-slate-800">
              <div className="h-32 bg-slate-200 w-full relative">
                <div
                  className="absolute inset-0 bg-cover bg-center grayscale opacity-80"
                  style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuDhfFxNGF2Sm4FD9bveHhYXL-zkUist-Ii8lKaWWIUXhEkV0mfNw1SjKw6q_3IXd3R8cKCOfzyRnGOEMmnCuGzhUhuOXVSVEfCuWk4yc09D2gshWGlXFgODvCrZL7h_CWtLUfIWKE_BEBP-Mh4hrHrUdOS_85vmaBF23PWmRNC-lu5VSHDm04EQXJXRh2FgrgN5GeCLkZmNVeYFxqVEW9Dsev9g_UqzGe8_b60JqRZVyIWjjp7HRjhB1U78fkJvJfwhBdYMorvbdu8')" }}
                ></div>
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-8 h-8 bg-primary-bright-blue rounded-full flex items-center justify-center shadow-lg animate-bounce">
                    <span className="material-symbols-outlined text-white text-sm">location_on</span>
                  </div>
                </div>
              </div>
              <div className="p-4 flex gap-3 items-start text-left">
                <span className="material-symbols-outlined text-slate-400 mt-0.5 shrink-0">storefront</span>
                <div className="text-left">
                  <p className="font-medium text-slate-900 dark:text-white text-sm text-left">Unidade Paulista</p>
                  <p className="text-slate-500 dark:text-slate-400 text-sm mt-0.5 text-left">Av. Paulista, 1000 - Bela Vista, São Paulo - SP</p>
                  <p className="text-slate-400 text-xs mt-2 text-left">Aberto agora • Fecha às 22:00</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Sticky Footer CTA */}
        <div className="fixed bottom-0 w-full max-w-md bg-white dark:bg-surface-slate border-t border-slate-100 dark:border-slate-800 p-4 shadow-nav z-50">
          <button
            onClick={() => navigate('/coupon-details')}
            className="w-full bg-primary-bright-blue hover:bg-primary-dark text-white font-semibold py-3.5 px-6 rounded-lg shadow-lg shadow-primary-bright-blue/30 active:scale-[0.98] transition-all flex justify-center items-center gap-2"
          >
            <span className="material-symbols-outlined">confirmation_number</span>
            Usar Este Benefício
          </button>
        </div>
      </div>
    </div>
  );
};

export default BenefitDetails;
