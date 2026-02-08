import React from 'react';
import TopAppBar from './TopAppBar';
import BottomNavigation from './BottomNavigation';

interface LayoutProps {
  children: React.ReactNode;
  title?: string;
  showBackButton?: boolean;
  showNotifications?: boolean;
  showBottomNav?: boolean;
  activeTab?: 'home' | 'benefits' | 'wallet' | 'profile';
  userName?: string;
  userPhoto?: string;
}

const Layout: React.FC<LayoutProps> = ({
  children,
  title,
  showBackButton,
  showNotifications,
  showBottomNav = true,
  activeTab,
  userName,
  userPhoto,
}) => {
  return (
    <div className="bg-background-light dark:bg-background-dark text-gray-900 dark:text-gray-100 flex flex-col min-h-screen">
      <TopAppBar
        title={title}
        showBackButton={showBackButton}
        showNotifications={showNotifications}
        userName={userName}
        userPhoto={userPhoto}
      />

      <main className={`flex-1 flex flex-col ${showBottomNav ? 'pb-24' : 'pb-8'}`}>
        {children}
      </main>

      {showBottomNav && <BottomNavigation activeTab={activeTab} />}
    </div>
  );
};

export default Layout;
