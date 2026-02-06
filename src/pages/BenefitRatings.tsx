import React from 'react';
import { useNavigate } from 'react-router-dom';

const BenefitRatings: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="bg-background-light dark:bg-background-dark min-h-screen flex flex-col font-display text-[#101418] dark:text-gray-100 overflow-x-hidden pb-24 transition-colors duration-300">
      <header className="sticky top-0 z-50 flex items-center justify-between bg-surface-light dark:bg-surface-dark p-4 shadow-sm">
        <button
          onClick={() => navigate(-1)}
          className="flex size-10 items-center justify-center rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 text-[#101418] dark:text-white transition-colors"
        >
          <span className="material-symbols-outlined">arrow_back</span>
        </button>
        <h2 className="text-lg font-bold leading-tight tracking-[-0.015em] flex-1 text-center pr-10">Avaliações</h2>
      </header>

      <main className="flex-1 overflow-y-auto no-scrollbar w-full max-w-md mx-auto text-left">
        <section className="bg-surface-light dark:bg-surface-dark mt-2 p-6 mx-4 rounded-xl shadow-sm text-left">
          <div className="flex flex-col sm:flex-row gap-6 text-left">
            <div className="flex flex-col items-center justify-center gap-1 sm:w-1/3 border-b sm:border-b-0 sm:border-r border-gray-100 dark:border-gray-700 pb-4 sm:pb-0 sm:pr-4 text-center">
              <span className="text-5xl font-black tracking-tight text-[#101418] dark:text-white text-center">4.8</span>
              <div className="flex text-yellow-400 gap-0.5 text-center">
                {[1, 2, 3, 4, 5].map((star) => (
                  <span key={star} className="material-symbols-outlined font-variation-settings-fill text-[20px]">star</span>
                ))}
              </div>
              <p className="text-slate-500 dark:text-slate-400 text-sm font-medium text-center">120 avaliações</p>
            </div>
          </div>
        </section>

        <section className="flex flex-col gap-4 px-4 mt-6 text-left">
          <article className="flex flex-col gap-3 bg-surface-light dark:bg-surface-dark p-4 rounded-xl shadow-sm text-left">
            <div className="flex items-center gap-3 text-left">
              <div
                className="bg-center bg-no-repeat bg-cover rounded-full size-10 shrink-0 bg-gray-200"
                style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuCAXOxBsU2be58YARxG-lX8FlOictwvjZha-hUm_08vbkgjreS7jTr76BAG4mRgYrvYoUd4XUmTbIrEaWobVG1f0J0fM1azr_YpvLobSHuA7TIDxIeAJVwOjQ0aMg3jlRxBxmLhMDUQBr_3sRZldnFc6W2hT2zf-nib1IlsUKSdXyNPWrbyzCFmAjfHNFAAN1KqyvzwlihF7EkdnCLbnX7924MM40P19E1mFcHj5rwakoEox_wHwSuilekTUArvry8nLl2r8VaBKB4')" }}
              ></div>
              <div className="flex-1 text-left">
                <p className="text-[#101418] dark:text-white text-base font-semibold leading-normal text-left">Maria S.</p>
                <p className="text-slate-500 dark:text-slate-400 text-xs font-normal text-left">12/10/2023</p>
              </div>
            </div>
            <div className="flex text-yellow-400 gap-0.5 text-left">
              {[1, 2, 3, 4, 5].map((star) => (
                <span key={star} className="material-symbols-outlined font-variation-settings-fill text-[18px]">star</span>
              ))}
            </div>
            <p className="text-[#101418] dark:text-gray-200 text-sm leading-relaxed text-left">
              Adorei o desconto! O atendimento foi ótimo e super rápido. Com certeza voltarei mais vezes.
            </p>
          </article>
        </section>
      </main>

      <div className="fixed bottom-0 left-0 right-0 p-4 bg-surface-light/90 dark:bg-surface-dark/90 backdrop-blur-md border-t border-gray-100 dark:border-gray-800 flex justify-center z-40">
        <button
          onClick={() => navigate('/give-rating')}
          className="w-full max-w-md h-12 bg-primary hover:bg-blue-600 active:bg-blue-700 text-white rounded-lg font-bold text-base flex items-center justify-center gap-2 shadow-lg transition-all transform active:scale-[0.98]"
        >
          <span className="material-symbols-outlined text-[24px]">rate_review</span>
          Avaliar Este Lugar
        </button>
      </div>
    </div>
  );
};

export default BenefitRatings;
