import React from 'react';
import { useNavigate } from 'react-router-dom';

const OnlineCoupons: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="bg-background-light dark:bg-background-dark font-display antialiased text-gray-900 dark:text-gray-100 min-h-screen flex flex-col transition-colors duration-300">
      {/* Top Header */}
      <header className="sticky top-0 z-50 bg-surface-light dark:bg-surface-slate border-b border-gray-100 dark:border-gray-800 shadow-sm">
        <div className="px-4 h-14 flex items-center justify-between">
          <button
            onClick={() => navigate(-1)}
            className="flex items-center justify-center p-2 -ml-2 text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-full transition-colors"
          >
            <span className="material-symbols-outlined text-2xl">arrow_back</span>
          </button>
          <h1 className="text-lg font-bold text-center flex-1 pr-8 text-gray-900 dark:text-white">Cupons Online</h1>
        </div>
        {/* Tabs */}
        <div className="px-4">
          <div className="flex items-center justify-between">
            <button className="flex flex-1 flex-col items-center justify-center pb-3 pt-3 relative group">
              <span className="text-primary font-bold text-sm tracking-wide">Mais usados</span>
              <div className="absolute bottom-0 w-full h-[3px] bg-primary rounded-t-full"></div>
            </button>
            <button className="flex flex-1 flex-col items-center justify-center pb-3 pt-3 relative group">
              <span className="text-gray-500 dark:text-gray-400 font-medium text-sm tracking-wide group-hover:text-primary transition-colors">Novos</span>
              <div className="absolute bottom-0 w-full h-[3px] bg-transparent group-hover:bg-primary/30 rounded-t-full transition-colors"></div>
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto p-4 pb-24 text-left">
        <div className="grid grid-cols-2 gap-4">
          {/* Coupon Card 1 */}
          <div
            onClick={() => navigate('/coupon-details')}
            className="bg-surface-light dark:bg-surface-slate rounded-xl shadow-sm border border-gray-100 dark:border-gray-800 overflow-hidden flex flex-col group active:scale-95 transition-transform duration-100 cursor-pointer"
          >
            <div className="p-4 flex flex-col items-center gap-3 flex-1">
              <div className="w-16 h-16 rounded-full bg-gray-50 dark:bg-gray-700 flex items-center justify-center shadow-inner overflow-hidden relative">
                <img
                  alt="Magazine Luiza"
                  className="absolute inset-0 w-full h-full object-contain"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuABnT-BK47K9faJ9K7yehIx5hCzParD9aPxzRNjRXepJIAKhZSUSa_nOHa9b19WjL2p3hjUf9M7Px04VfFmYTeuy4m42BKIdhJMadIOBJDqNXOvS-g3dQvnW6wtr0CmAwPQpXjfwDDOPqze5isVd3QS0eE72qZZqXtNbiMMhthAwjlnSV66aaeWaQLe2uEyiFeUMjyE0-eVXNwDfZ8AGMw_YV-l2uABBHmXHJO1D1O3ypb3MgwRazVHU7hsWaIQlNvS2p9NRfdXPDc"
                />
              </div>
              <div className="text-center">
                <h3 className="text-gray-900 dark:text-white font-semibold text-sm line-clamp-1">Magazine Luiza</h3>
                <p className="text-success font-extrabold text-lg mt-1">15% OFF</p>
              </div>
            </div>
            <div className="bg-gray-50 dark:bg-gray-800/50 p-3 border-t border-gray-100 dark:border-gray-800 text-center">
              <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-primary/10 text-primary text-xs font-bold uppercase tracking-wider">
                <span className="material-symbols-outlined text-sm">confirmation_number</span>
                VER CUPOM
              </div>
            </div>
          </div>
          {/* Coupon Card 2 */}
          <div
            onClick={() => navigate('/coupon-details')}
            className="bg-surface-light dark:bg-surface-slate rounded-xl shadow-sm border border-gray-100 dark:border-gray-800 overflow-hidden flex flex-col group active:scale-95 transition-transform duration-100 cursor-pointer"
          >
            <div className="p-4 flex flex-col items-center gap-3 flex-1 text-center">
              <div className="w-16 h-16 rounded-full bg-red-50 dark:bg-red-900/20 flex items-center justify-center shadow-inner overflow-hidden relative text-center">
                <img
                  alt="iFood"
                  className="absolute inset-0 w-full h-full object-contain"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuDwkMHCL0jWUvbPCGaUj9I4TD-09ezW1m1W4XD65ljZr5QGYmqPIqdI9Vz5EnkvCFXycoCwTn4_X3REE8w7Ys6pNkzEwuVO2xR0bn-dsnpdqDt5IFrtzOZu2bdvpXeO4Ghy5hLhP4W0Tu3H4opDdnaPtDI-Fn3hvAmzFLuhecA2qlHAsbEeTusidO-5j-3hll1oy606AM752Gi4V-83dNIEs3OUv_fUvCGLjCWy9D_MLBcfWrZf1eCtpv5wUmleNZbBh9hGziDzjlg"
                />
              </div>
              <div className="text-center">
                <h3 className="text-gray-900 dark:text-white font-semibold text-sm line-clamp-1">iFood</h3>
                <p className="text-success font-extrabold text-lg mt-1">R$ 20 OFF</p>
              </div>
            </div>
            <div className="bg-gray-50 dark:bg-gray-800/50 p-3 border-t border-gray-100 dark:border-gray-800 text-center">
              <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-primary/10 text-primary text-xs font-bold uppercase tracking-wider">
                <span className="material-symbols-outlined text-sm">confirmation_number</span>
                VER CUPOM
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 w-full bg-surface-light dark:bg-surface-slate border-t border-gray-200 dark:border-gray-800 flex justify-around pb-6 pt-3 px-2 z-40">
        <div onClick={() => navigate('/home')} className="flex flex-col items-center justify-center gap-1 w-16 text-gray-400 dark:text-gray-500 hover:text-primary cursor-pointer">
          <span className="material-symbols-outlined">home</span>
          <span className="text-[10px] font-medium">Início</span>
        </div>
        <div className="flex flex-col items-center justify-center gap-1 w-16 text-primary cursor-pointer">
          <span className="material-symbols-outlined font-variation-settings-fill">local_activity</span>
          <span className="text-[10px] font-medium">Cupons</span>
        </div>
        <div onClick={() => navigate('/profile')} className="flex flex-col items-center justify-center gap-1 w-16 text-gray-400 dark:text-gray-500 hover:text-primary cursor-pointer">
          <span className="material-symbols-outlined">person</span>
          <span className="text-[10px] font-medium">Perfil</span>
        </div>
      </nav>
    </div>
  );
};

export default OnlineCoupons;
