import React from 'react';
import { useNavigate } from 'react-router-dom';
import Layout from '../components/Layout';

const DigitalCardBack: React.FC = () => {
  const navigate = useNavigate();

  return (
    <Layout
      title="Verso do Cartão"
      showBackButton
      activeTab="wallet"
    >
      <div className="flex-1 flex flex-col items-center justify-start px-6 pt-4 pb-20 w-full max-w-md mx-auto relative">
        {/* Ambient Background Glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-primary-blue/10 blur-[100px] rounded-full pointer-events-none"></div>

        {/* Digital Card (Back) */}
        <div className="group relative w-full aspect-[1.58/1] bg-gradient-to-br from-[#0044aa] to-[#002266] rounded-2xl shadow-2xl text-white overflow-hidden flex flex-col transform transition-all duration-500 hover:scale-[1.02]">
          {/* Subtle patterns instead of magnetic strip */}
          <div className="w-full h-8 bg-black/30 mt-6 backdrop-blur-sm"></div>

          <div className="p-6 flex flex-col flex-1 justify-between">
            {/* Info Section */}
            <div className="grid grid-cols-2 gap-y-4 gap-x-4 text-left">
              <div className="col-span-2">
                <p className="text-[8px] font-bold text-white/50 uppercase tracking-widest mb-0.5">Plano</p>
                <p className="text-sm font-bold text-green-400">Família CÍRCULO PLUS</p>
              </div>
              <div>
                <p className="text-[8px] font-bold text-white/50 uppercase tracking-widest mb-0.5">Validade</p>
                <p className="text-xs font-bold">12/2025</p>
              </div>
              <div>
                <p className="text-[8px] font-bold text-white/50 uppercase tracking-widest mb-0.5">Membro Desde</p>
                <p className="text-xs font-bold">01/01/2025</p>
              </div>
            </div>

            {/* Barcode Section */}
            <div className="flex flex-col items-center gap-1.5 bg-white/10 backdrop-blur-md rounded-lg p-3 border border-white/5">
              <div
                className="w-full h-8 opacity-90 invert dark:invert-0"
                style={{
                  backgroundImage: 'linear-gradient(90deg, #fff 0%, #fff 2%, transparent 2%, transparent 3%, #fff 3%, #fff 6%, transparent 6%, transparent 8%, #fff 8%, #fff 9%, transparent 9%, transparent 12%, #fff 12%, #fff 14%, transparent 14%, transparent 15%, #fff 15%, #fff 20%)',
                  backgroundSize: '40px 100%'
                }}
              ></div>
              <p className="font-mono text-[10px] tracking-[0.2em] font-bold text-white/80">12345678000190</p>
            </div>
          </div>

          {/* Bottom Branding */}
          <div className="px-6 pb-4 flex justify-between items-center opacity-50">
            <span className="text-[8px] font-bold italic tracking-tighter">CÍRCULO MEMBER</span>
            <span className="material-symbols-outlined text-sm">all_inclusive</span>
          </div>
        </div>

        {/* Flip Action */}
        <button
          onClick={() => navigate('/card')}
          className="mt-8 flex items-center gap-2 text-primary-blue dark:text-blue-400 hover:text-blue-300 transition-colors group"
        >
          <div className="p-2 rounded-full bg-primary-blue/10 group-hover:bg-primary-blue/20 transition-colors">
            <span className="material-symbols-outlined text-xl">flip_camera_android</span>
          </div>
          <span className="text-sm font-bold">Ver frente</span>
        </button>

        {/* Support Section */}
        <div className="w-full flex flex-col gap-4 mt-10">
          <h3 className="text-sm font-bold text-gray-900 dark:text-white text-left px-1">Central de Atendimento</h3>
          <a
            className="flex items-center justify-between p-4 bg-white dark:bg-surface-dark rounded-xl shadow-sm border border-gray-100 dark:border-gray-800 active:scale-[0.98] transition-all"
            href="tel:08001234567"
          >
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-full bg-primary-blue/10 flex items-center justify-center text-primary-blue">
                <span className="material-symbols-outlined">call</span>
              </div>
              <div className="flex flex-col text-left">
                <span className="text-[10px] font-bold text-gray-500 uppercase tracking-wider">Suporte 24h</span>
                <span className="text-base font-bold text-gray-900 dark:text-white">0800 123 4567</span>
              </div>
            </div>
            <span className="material-symbols-outlined text-gray-400">chevron_right</span>
          </a>
        </div>
      </div>
    </Layout>
  );
};

export default DigitalCardBack;
