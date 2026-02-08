import React from 'react';
import { useNavigate } from 'react-router-dom';

const DependentSelector: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="font-display antialiased text-gray-900 dark:text-gray-100 bg-background-light dark:bg-background-dark h-screen overflow-hidden transition-colors duration-300">
      <div className="relative flex h-full w-full flex-col overflow-hidden">
        {/* Mock Background Content */}
        <div aria-hidden="true" className="flex-1 flex flex-col p-6 gap-4 opacity-20 pointer-events-none text-left">
          <div className="h-12 w-12 bg-gray-300 dark:bg-gray-700 rounded-full"></div>
          <div className="h-8 w-3/4 bg-gray-300 dark:bg-gray-700 rounded-lg"></div>
          <div className="h-40 w-full bg-gray-200 dark:bg-gray-800 rounded-2xl"></div>
        </div>

        {/* Bottom Sheet Overlay */}
        <div className="absolute inset-0 z-50 flex flex-col justify-end bg-black/60 backdrop-blur-[2px]">
          <div className="w-full bg-surface-light dark:bg-surface-navy rounded-t-3xl shadow-2xl flex flex-col max-h-[85vh]">
            {/* Drag Handle */}
            <div className="w-full flex justify-center pt-3 pb-2">
              <div className="h-1.5 w-12 bg-gray-300 dark:bg-gray-600 rounded-full"></div>
            </div>
            {/* Header */}
            <div className="px-6 pb-4 pt-2 text-left">
              <h2 className="text-2xl font-bold tracking-tight text-gray-900 dark:text-white text-left">Escolher Carteirinha</h2>
              <p className="text-sm text-gray-500 dark:text-gray-400 mt-1 text-left">Selecione quem irá utilizar o benefício agora.</p>
            </div>
            {/* List Area */}
            <div className="flex-1 overflow-y-auto no-scrollbar px-4 pb-4 space-y-3 text-left">
              <label className="group relative flex items-center justify-between p-4 rounded-2xl border-2 border-primary bg-primary/5 dark:bg-primary/10 cursor-pointer transition-all">
                <div className="flex items-center gap-4">
                  <div className="relative">
                    <div className="h-14 w-14 rounded-full bg-gray-200 bg-cover bg-center ring-2 ring-white dark:ring-surface-navy" style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuDLnJZR8FBkEuBK_V3h1227BpT_PZI-UnGPeAXvR5X0G9H-Je2aB4bubTRRGB5Nyj5KjHK_G4BjVY5Xis6MXqEGtDrD0Agj7vOYKNz1SjKsFCZFWb9RlAxGQKvT5gU5YjRsTyA7ujR2vSEsrNSDhwB_eEujCMjT1157dP1NPIk58ZTwGQ6JNN9zIDDi0KSxONfG3PGrzrsuR6hGWNLE-dPmdNk3ipKngKMxfnNgvsCsqxiZqOqAFlPsx5mLxyDoptL5ehlMHdMtIT0')" }}></div>
                    <div className="absolute -bottom-1 -right-1 bg-white dark:bg-surface-navy rounded-full p-0.5">
                      <span className="material-symbols-outlined text-primary text-[18px] font-variation-settings-fill">stars</span>
                    </div>
                  </div>
                  <div className="flex flex-col text-left">
                    <span className="text-gray-900 dark:text-white text-base font-semibold leading-tight text-left">João Silva</span>
                    <div className="mt-1 flex items-center text-left">
                      <span className="inline-flex items-center px-2 py-0.5 rounded-md text-xs font-medium bg-primary text-white">Titular</span>
                    </div>
                  </div>
                </div>
                <span className="material-symbols-outlined text-primary text-3xl font-variation-settings-fill">radio_button_checked</span>
                <input defaultChecked className="sr-only" name="carteirinha" type="radio" value="joao"/>
              </label>
            </div>
            {/* Footer */}
            <div className="p-4 border-t border-gray-100 dark:border-gray-800 bg-white dark:bg-surface-navy pb-8">
              <button
                onClick={() => navigate('/card')}
                className="w-full bg-primary hover:bg-blue-600 text-white font-semibold h-12 rounded-xl transition-colors shadow-lg shadow-blue-500/20 flex items-center justify-center gap-2"
              >
                <span>Confirmar Seleção</span>
                <span className="material-symbols-outlined text-sm">arrow_forward</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DependentSelector;
