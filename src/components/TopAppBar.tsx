import React from 'react';
import { useNavigate } from 'react-router-dom';

interface TopAppBarProps {
  title?: string;
  showBackButton?: boolean;
  showNotifications?: boolean;
  onBack?: () => void;
  userName?: string;
  userPhoto?: string;
}

const TopAppBar: React.FC<TopAppBarProps> = ({
  title,
  showBackButton = false,
  showNotifications = true,
  onBack,
  userName,
  userPhoto,
}) => {
  const navigate = useNavigate();

  return (
    <header className="flex items-center justify-between p-4 sticky top-0 z-40 bg-white/80 dark:bg-background-dark/80 backdrop-blur-md">
      <div className="flex items-center gap-3">
        {showBackButton ? (
          <button
            onClick={onBack || (() => navigate(-1))}
            className="text-gray-900 dark:text-white flex size-10 items-center justify-center hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full transition-colors"
          >
            <span className="material-symbols-outlined">arrow_back</span>
          </button>
        ) : userPhoto ? (
          <div className="relative">
            <div
              className="size-10 rounded-full bg-cover bg-center border-2 border-white shadow-sm"
              style={{ backgroundImage: `url('${userPhoto}')` }}
            ></div>
            <div className="absolute bottom-0 right-0 size-3 bg-green-500 rounded-full border-2 border-white"></div>
          </div>
        ) : null}

        {userName && !title && (
          <div className="flex flex-col">
            <h1 className="text-lg font-bold tracking-tight text-gray-900 dark:text-white leading-none">Olá, {userName}!</h1>
            <p className="text-gray-500 dark:text-gray-400 text-xs font-medium">Bem-vinda ao seu clube.</p>
          </div>
        )}
      </div>

      {title && (
        <h2 className="text-gray-900 dark:text-white text-lg font-bold leading-tight tracking-tight flex-1 text-center">
          {title}
        </h2>
      )}

      {showNotifications && (
        <button
          onClick={() => navigate('/notifications')}
          className="relative p-2 rounded-full bg-white dark:bg-surface-dark shadow-sm active:scale-95 transition-transform"
        >
          <span className="material-symbols-outlined text-gray-700 dark:text-gray-200" style={{ fontSize: '24px' }}>notifications</span>
          <span className="absolute top-2 right-2 size-2 bg-red-500 rounded-full border border-white"></span>
        </button>
      )}

      {/* Spacer for centering title if notifications are hidden */}
      {!showNotifications && showBackButton && <div className="size-10"></div>}
    </header>
  );
};

export default TopAppBar;
