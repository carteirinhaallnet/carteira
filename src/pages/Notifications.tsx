import React from 'react';
import { useNavigate } from 'react-router-dom';

const Notifications: React.FC = () => {
  const navigate = useNavigate();

  const notifications = [
    {
      id: 1,
      title: 'Novo benefício disponível!',
      description: 'Agora você tem 20% de desconto na Drogaria São Paulo. Aproveite!',
      time: 'Há 2 horas',
      icon: 'redeem',
      iconColor: 'text-blue-600 dark:text-blue-400',
      bgColor: 'bg-blue-50 dark:bg-blue-900/20',
      unread: true,
    },
    {
      id: 2,
      title: 'Sua consulta está chegando',
      description: 'Lembrete: Você tem uma teleconsulta com Dra. Ana Souza hoje às 14:30.',
      time: 'Há 5 horas',
      icon: 'medical_services',
      iconColor: 'text-pink-600 dark:text-pink-400',
      bgColor: 'bg-pink-50 dark:bg-pink-900/20',
      unread: true,
    },
    {
      id: 3,
      title: 'Pagamento confirmado',
      description: 'Sua assinatura Plano Círculo Ouro foi renovada com sucesso.',
      time: 'Ontem',
      icon: 'credit_card',
      iconColor: 'text-green-600 dark:text-green-400',
      bgColor: 'bg-green-50 dark:bg-green-900/20',
      unread: false,
    },
    {
      id: 4,
      title: 'Complete seu perfil',
      description: 'Adicione uma foto e seus dados de endereço para uma melhor experiência.',
      time: 'Há 2 dias',
      icon: 'notifications',
      iconColor: 'text-orange-600 dark:text-orange-400',
      bgColor: 'bg-orange-50 dark:bg-orange-900/20',
      unread: false,
    },
  ];

  return (
    <div className="bg-background-light dark:bg-background-dark min-h-screen flex flex-col font-sans">
      {/* Header */}
      <header className="sticky top-0 z-50 flex items-center justify-between px-4 py-3 bg-surface-light dark:bg-surface-dark border-b border-divider-light dark:border-divider-dark shadow-sm">
        <button
          onClick={() => navigate(-1)}
          className="flex items-center justify-center w-10 h-10 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors text-slate-800 dark:text-white"
        >
          <span className="material-symbols-outlined">arrow_back</span>
        </button>
        <h1 className="text-lg font-bold text-slate-900 dark:text-white">Notificações</h1>
        <div className="w-10"></div>
      </header>

      {/* Main Content */}
      <main className="flex-1 w-full max-w-md mx-auto p-4 flex flex-col gap-4">
        <div className="flex justify-between items-center px-1 mb-2">
          <span className="text-sm font-semibold text-slate-500 dark:text-slate-400">Recentes</span>
          <button className="text-sm font-bold text-primary">Marcar todas como lidas</button>
        </div>

        <div className="flex flex-col gap-3">
          {notifications.map((notification) => (
            <div
              key={notification.id}
              className={`flex items-start gap-4 p-4 rounded-2xl bg-surface-light dark:bg-surface-dark border border-divider-light dark:border-divider-dark shadow-sm transition-all active:scale-[0.98] relative overflow-hidden ${notification.unread ? 'ring-1 ring-primary/20' : ''}`}
            >
              {notification.unread && (
                <div className="absolute top-4 right-4 w-2 h-2 bg-primary rounded-full"></div>
              )}

              <div className={`w-12 h-12 rounded-full ${notification.bgColor} flex items-center justify-center shrink-0`}>
                <span className={`material-symbols-outlined ${notification.iconColor}`} style={{ fontSize: '24px' }}>
                  {notification.icon}
                </span>
              </div>

              <div className="flex-1 flex flex-col gap-1 min-w-0">
                <h3 className={`text-base font-bold leading-tight ${notification.unread ? 'text-slate-900 dark:text-white' : 'text-slate-700 dark:text-slate-300'}`}>
                  {notification.title}
                </h3>
                <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed line-clamp-2">
                  {notification.description}
                </p>
                <span className="text-xs font-medium text-slate-400 dark:text-slate-500 mt-1">
                  {notification.time}
                </span>
              </div>

              <div className="self-center text-slate-300 dark:text-slate-700">
                <span className="material-symbols-outlined">chevron_right</span>
              </div>
            </div>
          ))}
        </div>

        {/* Empty state hint */}
        <div className="mt-8 flex flex-col items-center justify-center text-center opacity-40 py-10">
          <span className="material-symbols-outlined text-slate-300 dark:text-slate-600 mb-4" style={{ fontSize: '48px' }}>
            notifications
          </span>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Você chegou ao fim das suas notificações.
          </p>
        </div>
      </main>
    </div>
  );
};

export default Notifications;
