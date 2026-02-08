import React from 'react';
import { useNavigate } from 'react-router-dom';
import Layout from '../components/Layout';

const DigitalCardFront: React.FC = () => {
  const navigate = useNavigate();

  return (
    <Layout
      title="Carteirinha Digital"
      showBackButton
      activeTab="wallet"
    >
      <div className="flex-1 flex flex-col items-center justify-start px-6 pt-4 pb-20 w-full max-w-md mx-auto relative">
        {/* Ambient Background Glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-primary-blue/10 blur-[100px] rounded-full pointer-events-none"></div>

        {/* Digital Card (Front) */}
        <div className="group relative w-full aspect-[1.58/1] bg-gradient-to-br from-[#0066ff] to-[#0044aa] rounded-2xl shadow-2xl p-6 text-white overflow-hidden flex flex-col justify-between transform transition-all duration-500 hover:scale-[1.02]">
          <div className="absolute top-0 right-0 -mr-12 -mt-12 w-48 h-48 bg-white/10 rounded-full blur-2xl"></div>
          <div className="absolute bottom-0 left-0 -ml-12 -mb-12 w-32 h-32 bg-blue-400/20 rounded-full blur-xl"></div>

          <div className="relative z-10 flex justify-between items-start">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center border border-white/10">
                <span className="material-symbols-outlined text-lg">all_inclusive</span>
              </div>
              <span className="font-black tracking-tighter text-xl italic">CÍRCULO</span>
            </div>
            <div className="flex items-center gap-1.5 bg-green-400 text-[#0044aa] px-2.5 py-1 rounded-full">
              <span className="w-1.5 h-1.5 rounded-full bg-[#0044aa] animate-pulse"></span>
              <span className="text-[10px] font-black uppercase tracking-wide">Ativo</span>
            </div>
          </div>

          <div className="relative z-10 flex flex-col items-center justify-center flex-1 my-2">
            <div className="bg-white p-2 rounded-xl shadow-lg">
              <img
                alt="QR Code"
                className="w-24 h-24 md:w-28 md:h-28"
                src="https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=CÍRCULO-12345678"
              />
            </div>
            <div className="mt-3 flex items-center gap-1.5 bg-black/20 backdrop-blur-sm px-3 py-1 rounded-full border border-white/10">
              <span className="material-symbols-outlined text-xs animate-spin" style={{ animationDuration: '3s' }}>sync</span>
              <p className="text-xs font-medium text-white/90 tabular-nums">Novo código em <span className="font-mono font-bold text-white">00:56</span></p>
            </div>
          </div>

          <div className="relative z-10 text-left">
            <p className="text-[10px] uppercase text-white/60 font-medium mb-0.5 ml-0.5">MARIA OLIVEIRA</p>
            <p className="font-mono text-sm text-white/80 tracking-widest drop-shadow-sm">MAT: 12345678</p>
          </div>
        </div>

        {/* Flip Action */}
        <button
          onClick={() => navigate('/card-back')}
          className="mt-8 flex items-center gap-2 text-primary-blue dark:text-blue-400 hover:text-blue-300 transition-colors group"
        >
          <div className="p-2 rounded-full bg-primary-blue/10 group-hover:bg-primary-blue/20 transition-colors">
            <span className="material-symbols-outlined text-xl">flip_camera_android</span>
          </div>
          <span className="text-sm font-bold">Virar cartão (Verso)</span>
        </button>

        <p className="mt-8 text-center text-gray-500 dark:text-gray-400 text-sm max-w-[260px]">
          Apresente este código no caixa para validar seus benefícios exclusivos.
        </p>

        {/* Action Buttons Section (Scrollable, not fixed) */}
        <div className="w-full flex flex-col gap-3 mt-10 mb-6">
          <button
            onClick={() => navigate('/add-to-wallet')}
            className="w-full h-14 bg-slate-900 dark:bg-white text-white dark:text-slate-900 rounded-xl font-bold flex items-center justify-center gap-3 shadow-lg hover:shadow-xl active:scale-[0.98] transition-all"
          >
            <span className="material-symbols-outlined">wallet</span>
            <span>Adicionar à Wallet</span>
          </button>
          <button
            onClick={() => navigate('/card-pdf')}
            className="w-full py-3 text-gray-500 dark:text-gray-400 font-bold text-sm hover:text-primary-blue transition-colors flex items-center justify-center gap-2"
          >
            <span className="material-symbols-outlined text-[18px]">picture_as_pdf</span>
            Visualizar em PDF
          </button>
        </div>
      </div>
    </Layout>
  );
};

export default DigitalCardFront;
