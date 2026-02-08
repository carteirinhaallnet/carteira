import React from 'react';
import { useNavigate } from 'react-router-dom';

const FacialValidation: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="bg-background-light dark:bg-background-dark font-display text-slate-900 dark:text-white flex flex-col min-h-screen overflow-hidden">
      {/* Header Navigation */}
      <div className="flex items-center justify-between px-4 py-3 bg-white dark:bg-background-dark shadow-sm z-20">
        <button
          onClick={() => navigate(-1)}
          className="p-2 -ml-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors text-slate-900 dark:text-white"
        >
          <span className="material-symbols-outlined">arrow_back</span>
        </button>
        <h2 className="text-lg font-bold text-center flex-1 pr-8">Validação</h2>
      </div>

      {/* Progress Steps */}
      <div className="bg-white dark:bg-background-dark pb-4 pt-2 px-6 w-full z-20">
        <div className="flex gap-2">
          <div className="h-1.5 flex-1 rounded-full bg-primary"></div>
          <div className="h-1.5 flex-1 rounded-full bg-primary"></div>
          <div className="h-1.5 flex-1 rounded-full bg-primary"></div>
        </div>
        <p className="text-xs text-center mt-2 text-slate-500 dark:text-slate-400 font-medium">Etapa 3 de 3</p>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col items-center justify-start w-full max-w-md mx-auto px-4 pb-6 pt-2 overflow-y-auto">
        {/* Instruction Badges */}
        <div className="flex flex-wrap justify-center gap-3 mb-4 w-full">
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-white dark:bg-slate-800 shadow-sm border border-slate-100 dark:border-slate-700">
            <span className="material-symbols-outlined text-amber-500 text-[20px] font-variation-settings-fill">wb_sunny</span>
            <span className="text-xs font-semibold text-slate-700 dark:text-slate-200">Boa iluminação</span>
          </div>
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-white dark:bg-slate-800 shadow-sm border border-slate-100 dark:border-slate-700">
            <span className="material-symbols-outlined text-slate-900 dark:text-slate-100 text-[20px]">visibility_off</span>
            <span className="text-xs font-semibold text-slate-700 dark:text-slate-200">Sem óculos</span>
          </div>
        </div>

        {/* Camera Viewport Card */}
        <div className="relative w-full aspect-[3/4] max-h-[500px] rounded-2xl overflow-hidden bg-slate-900 shadow-xl ring-1 ring-slate-200 dark:ring-slate-700 isolate">
          {/* Simulated Camera Feed */}
          <img
            className="w-full h-full object-cover opacity-90 scale-105 transform"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuDenLqgSxShh74pG2yt7nWmkdIM-m_G0R1kSEoBqStqmEw7RJc773bqaaRyZoQncHyZwEre5U_lJE-x-0bwtyRGz7zYhuFU5Wu4TK_cdexqjfT7p-PRj9L-jwwxUJeN6_Ar8yL-aOh_TIdtlyNoGf_avcZUYTf7l0mRIbkQjCj9mqDZpFLCxHcAjs0GwVvDiEIq2kSNt-SinrhE7zc2uEmlO48uG-0PbUT1RBfXG2ZBosSZoH7rGqbep1Gu4JwrPToWaruhkSmc8kg"
            alt="Simulated camera feed"
          />
          {/* Dark overlay with hole for face */}
          <div className="absolute inset-0 z-10 overflow-hidden flex items-center justify-center">
            <div className="w-[65%] h-[75%] rounded-[50%] border-2 border-dashed border-white/80 shadow-[0_0_0_9999px_rgba(0,0,0,0.5)]"></div>
          </div>
          {/* Additional on-camera guides */}
          <div className="absolute top-4 left-0 w-full text-center z-20">
            <span className="inline-block px-2 py-1 bg-black/40 rounded text-[10px] text-white backdrop-blur-sm font-medium tracking-wide uppercase">Rosto frontal</span>
          </div>
        </div>

        {/* Primary Instruction */}
        <div className="mt-5 mb-2 text-center">
          <h1 className="text-xl md:text-2xl font-bold text-slate-900 dark:text-white leading-tight">Posicione seu rosto<br/>dentro do círculo</h1>
        </div>

        <div className="flex-1 min-h-[20px]"></div>

        {/* Action Controls */}
        <div className="w-full flex items-center justify-between px-6 pb-2">
          {/* Gallery Button */}
          <button className="flex items-center justify-center w-12 h-12 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-white hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors shadow-sm">
            <span className="material-symbols-outlined">photo_library</span>
          </button>
          {/* Shutter Button */}
          <button
            onClick={() => navigate('/signup-success')}
            className="relative group flex items-center justify-center transition-transform active:scale-95"
          >
            {/* Outer Ring */}
            <div className="w-20 h-20 rounded-full border-[3px] border-slate-200 dark:border-slate-600 group-hover:border-primary/30 transition-colors"></div>
            {/* Inner Button */}
            <div className="absolute w-[68px] h-[68px] rounded-full bg-primary shadow-lg shadow-primary/40 flex items-center justify-center group-hover:bg-blue-600 transition-colors">
              <span className="material-symbols-outlined text-white text-[32px] font-variation-settings-fill">photo_camera</span>
            </div>
          </button>
          {/* Switch Camera Button */}
          <button className="flex items-center justify-center w-12 h-12 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-white hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors shadow-sm">
            <span className="material-symbols-outlined">cached</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default FacialValidation;
