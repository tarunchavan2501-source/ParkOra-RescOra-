import {
  Home,
  Brain,
  Car,
  Ticket,
  BarChart2,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useAuth } from '../context/AuthContext';

export default function BottomNav({
  activeTab,
  setActiveTab,
  passesCount = 0,
  onOpenPasses,
}) {
  const { t } = useLanguage();
  const { requireAuth } = useAuth();

  const tabs = [
    { id: 'home', label: t('nav.home', 'Home'), icon: Home },
    { id: 'ai', label: t('nav.ai', 'AI Predict'), icon: Brain },
    { id: 'finder', label: t('nav.finder', 'Find Bay'), icon: Car },
    { id: 'passes', label: t('nav.passes', 'Passes'), icon: Ticket, badge: passesCount },
    { id: 'dashboard', label: t('nav.dashboard', 'Insights'), icon: BarChart2 },
  ];

  return (
    <nav className="sm:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 dark:bg-dark-card/95 backdrop-blur-md border-t border-slate-200/80 dark:border-dark-border px-2 py-1.5 flex items-center justify-around shadow-2xl safe-area-bottom">
      {tabs.map(({ id, label, icon: Icon, badge }) => {
        const isActive = id === 'passes' ? false : activeTab === id;

        return (
          <button
            key={id}
            onClick={() => {
              if (id === 'passes') {
                requireAuth(onOpenPasses, 'passes');
              } else {
                setActiveTab(id);
              }
            }}
            className={`relative flex flex-col items-center justify-center py-1 px-2 rounded-xl transition-all cursor-pointer min-w-[56px] min-h-[44px] ${
              isActive
                ? 'text-primary font-bold'
                : 'text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            <div className="relative">
              <Icon className={`w-5 h-5 ${isActive ? 'scale-110 text-primary' : ''} transition-transform`} />
              {badge > 0 && (
                <span className="absolute -top-1.5 -right-2 w-4 h-4 rounded-full bg-primary text-white text-[9px] font-black flex items-center justify-center border-2 border-white dark:border-dark-card animate-pulse-subtle">
                  {badge}
                </span>
              )}
            </div>
            <span className="text-[10px] mt-0.5 tracking-tight">{label}</span>
          </button>
        );
      })}
    </nav>
  );
}

