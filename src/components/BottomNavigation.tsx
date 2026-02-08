import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';

interface BottomNavigationProps {
  activeTab?: 'home' | 'benefits' | 'wallet' | 'profile';
}

const BottomNavigation: React.FC<BottomNavigationProps> = ({ activeTab }) => {
  const navigate = useNavigate();
  const location = useLocation();

  const tabs = [
    { id: 'home', label: 'Início', icon: 'home', path: '/home' },
    { id: 'benefits', label: 'Benefícios', icon: 'loyalty', path: '/benefits' },
    { id: 'wallet', label: 'Carteira', icon: 'account_balance_wallet', path: '/wallet' },
    { id: 'profile', label: 'Perfil', icon: 'person', path: '/profile' },
  ];

  return (
    <nav className="fixed bottom-0 left-0 w-full bg-white dark:bg-surface-dark border-t border-gray-100 dark:border-gray-800 pb-safe pt-2 px-6 z-50">
      <div className="flex justify-between items-center pb-5 max-w-md mx-auto">
        {tabs.map((tab) => {
          const isActive = activeTab === tab.id || (tab.id === 'home' && location.pathname === '/home') || (tab.id !== 'home' && location.pathname.startsWith(tab.path));
          return (
            <button
              key={tab.id}
              onClick={() => navigate(tab.path)}
              className={`flex flex-col items-center gap-1 w-12 transition-all duration-200 active:scale-90 ${
                isActive
                  ? 'text-primary-blue dark:text-primary-blue'
                  : 'text-gray-400 dark:text-gray-500 hover:text-gray-600 dark:hover:text-gray-300'
              }`}
            >
              <span
                className={`material-symbols-outlined transition-all duration-300 ${isActive ? 'fill-current scale-110' : ''}`}
                style={{ fontVariationSettings: isActive ? "'FILL' 1" : "'FILL' 0", fontSize: '28px' }}
              >
                {tab.icon}
              </span>
              <span className={`text-[10px] transition-all duration-300 ${isActive ? 'font-bold' : 'font-medium'}`}>
                {tab.label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
};

export default BottomNavigation;
