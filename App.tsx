import React, { useState, useEffect } from 'react';
import { 
  Home, 
  Cloud, 
  Target, 
  Calendar, 
  ClipboardList, 
  BarChart2, 
  Menu, 
  X,
  ChevronRight,
  CalendarDays,
  LayoutGrid,
  LogOut,
  Settings as SettingsIcon,
  HelpCircle
} from 'lucide-react';
import { AppState, Tab, AuthUser } from './types';
import DashboardView from './components/DashboardView';
import DreamBoardView from './components/DreamBoardView';
import GoalSettingView from './components/GoalSettingView';
import YearlyView from './components/YearlyView';
import CalendarView from './components/CalendarView';
import DailyPlannerView from './components/DailyPlannerView';
import ReflectionView from './components/ReflectionView';
import WeeklyCalendarView from './components/WeeklyCalendarView';
import SettingsView from './components/SettingsView';
import HelpModal from './components/HelpModal';
import AuthScreen from './components/AuthScreen';

const STORAGE_KEY = 'wicon_planner_state_2026';
const SESSION_KEY = 'wicon_active_session';

const getTodayString = () => new Date().toISOString().split('T')[0];

const DEFAULT_STATE: AppState = {
  user: null,
  dreams: {
    lifeGoals: [],
    economics: [],
    things: [],
    personalDevelopment: [],
    professional: []
  },
  goals: [],
  tasks: [],
  reflections: {},
  journals: {},
  selectedDate: getTodayString(),
  theme: 'light'
};

const WiconLogo: React.FC<{ className?: string; color?: string }> = ({ className, color = "#E5E0D8" }) => (
  <div className={`flex flex-col items-center select-none ${className}`}>
    <span 
      className="logo-font text-5xl -mb-4 transform -rotate-2" 
      style={{ color }}
    >
      Wicon
    </span>
    <svg viewBox="0 0 100 20" className="w-24 h-4" style={{ color }}>
      <path 
        d="M5,15 Q50,22 95,10" 
        stroke="currentColor" 
        strokeWidth="3.5" 
        fill="none" 
        strokeLinecap="round" 
        opacity="0.8"
      />
    </svg>
  </div>
);

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<Tab>('home');
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [showHelp, setShowHelp] = useState(false);
  
  const [state, setState] = useState<AppState>(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        return { ...DEFAULT_STATE, ...parsed };
      } catch (e) {
        return DEFAULT_STATE;
      }
    }
    return DEFAULT_STATE;
  });

  // Handle Theme Effect
  useEffect(() => {
    if (state.theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [state.theme]);

  // Check session on mount
  useEffect(() => {
    const session = localStorage.getItem(SESSION_KEY);
    if (session) {
      const user = JSON.parse(session);
      setState(prev => ({ ...prev, user }));
      setIsAuthenticated(true);
    }
  }, []);

  useEffect(() => {
    if (isAuthenticated) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    }
  }, [state, isAuthenticated]);

  const handleLogin = (user: AuthUser) => {
    localStorage.setItem(SESSION_KEY, JSON.stringify(user));
    setState(prev => ({ ...prev, user }));
    setIsAuthenticated(true);
  };

  const handleLogout = () => {
    localStorage.removeItem(SESSION_KEY);
    setIsAuthenticated(false);
    setState(prev => ({ ...prev, user: null }));
  };

  const updateState = (updater: (prev: AppState) => AppState) => {
    setState(prev => updater(prev));
  };

  const menuItems = [
    { id: 'home', label: 'Home & Dashboard', icon: Home },
    { id: 'dreams', label: 'Dream Board', icon: Cloud },
    { id: 'goals', label: 'Goal Setting', icon: Target },
    { id: 'yearly', label: 'Yearly View', icon: Calendar },
    { id: 'weekly', label: 'Weekly Planner', icon: LayoutGrid },
    { id: 'calendar', label: 'Monthly Calendar', icon: CalendarDays },
    { id: 'daily', label: 'Daily Planner', icon: ClipboardList },
    { id: 'reflection', label: 'Monthly Reflection', icon: BarChart2 },
  ];

  if (!isAuthenticated) {
    return <AuthScreen onLogin={handleLogin} />;
  }

  const navigateToDay = (date: string) => {
    updateState(prev => ({ ...prev, selectedDate: date }));
    setActiveTab('daily');
  };

  const navigateToTab = (tab: Tab) => {
    setActiveTab(tab);
  };

  return (
    <div className="flex min-h-screen bg-[#fcfcfc] dark:bg-[#09090b] text-[#1a1a1a] dark:text-[#f4f4f5] overflow-hidden transition-colors duration-300">
      {/* Sidebar */}
      <aside className={`
        ${sidebarOpen ? 'w-72' : 'w-20'} 
        bg-black text-white transition-all duration-300 ease-in-out flex flex-col z-50
      `}>
        <div className="p-6 flex flex-col items-center justify-center border-b border-zinc-800 gap-4 relative">
          <button 
            onClick={() => setSidebarOpen(!sidebarOpen)} 
            className="absolute top-4 right-4 p-1 hover:bg-zinc-800 rounded transition-colors"
          >
            {sidebarOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
          
          <div className={`flex flex-col items-center ${!sidebarOpen && 'hidden'}`}>
            <WiconLogo className="mb-2" />
            <div className="flex flex-col items-center gap-1">
              <span className="text-sm font-black tracking-widest uppercase text-zinc-400">Performance Planner</span>
              <span className="text-[10px] font-bold text-zinc-500 bg-zinc-900 px-3 py-0.5 rounded-full border border-zinc-800">2026 EDITION</span>
            </div>
          </div>
        </div>

        <nav className="flex-1 mt-6 px-3 space-y-2 overflow-y-auto no-scrollbar">
          {menuItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id as Tab)}
              className={`
                w-full flex items-center gap-4 px-4 py-3 rounded-xl transition-all
                ${activeTab === item.id ? 'bg-white text-black font-bold shadow-lg shadow-white/5' : 'text-zinc-500 hover:text-white hover:bg-zinc-900'}
              `}
            >
              <item.icon size={20} strokeWidth={activeTab === item.id ? 2.5 : 2} />
              {sidebarOpen && <span className="text-sm tracking-tight">{item.label}</span>}
              {sidebarOpen && activeTab === item.id && <ChevronRight size={14} className="ml-auto opacity-40" />}
            </button>
          ))}
        </nav>

        <div className="p-4 border-t border-zinc-900 space-y-2">
           {sidebarOpen && (
             <div className="flex items-center gap-3 px-2 mb-2">
                <div className="w-8 h-8 rounded-full bg-zinc-800 flex items-center justify-center font-black text-xs uppercase text-white overflow-hidden">
                  {state.user?.profileImage ? (
                    <img src={state.user.profileImage} alt="Avatar" className="w-full h-full object-cover" />
                  ) : (
                    state.user?.name.charAt(0)
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-[10px] font-black text-white truncate uppercase tracking-tight">{state.user?.name}</p>
                  <p className="text-[8px] text-zinc-500 truncate">{state.user?.email}</p>
                </div>
             </div>
           )}
           
           <button 
             onClick={() => setActiveTab('settings')}
             className={`
               w-full flex items-center gap-4 px-4 py-3 rounded-xl transition-all
               ${activeTab === 'settings' ? 'bg-zinc-800 text-white' : 'text-zinc-500 hover:text-white hover:bg-zinc-900'}
             `}
           >
             <SettingsIcon size={20} />
             {sidebarOpen && <span className="text-sm font-bold uppercase tracking-widest text-[10px]">Settings</span>}
             {sidebarOpen && activeTab === 'settings' && <ChevronRight size={14} className="ml-auto opacity-40" />}
           </button>

           {/* Help Button */}
           <button 
             onClick={() => setShowHelp(true)}
             className="w-full flex items-center gap-4 px-4 py-3 rounded-xl text-zinc-500 hover:text-white hover:bg-zinc-900 transition-all"
           >
             <HelpCircle size={20} />
             {sidebarOpen && <span className="text-sm font-bold uppercase tracking-widest text-[10px]">Help Guide</span>}
           </button>

           <button 
             onClick={handleLogout}
             className="w-full flex items-center gap-4 px-4 py-3 rounded-xl text-zinc-500 hover:text-red-400 hover:bg-red-500/10 transition-all"
           >
             <LogOut size={20} />
             {sidebarOpen && <span className="text-sm font-bold uppercase tracking-widest text-[10px]">Logout</span>}
           </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto no-scrollbar relative p-8 bg-inherit">
        <div className="max-w-6xl mx-auto">
          {activeTab === 'home' && <DashboardView state={state} onNavigate={navigateToDay} onNavigateTab={navigateToTab} />}
          {activeTab === 'dreams' && <DreamBoardView state={state} updateState={updateState} />}
          {activeTab === 'goals' && <GoalSettingView state={state} updateState={updateState} />}
          {activeTab === 'yearly' && <YearlyView state={state} onNavigateTab={navigateToTab} />}
          {activeTab === 'weekly' && <WeeklyCalendarView state={state} onSelectDay={navigateToDay} updateState={updateState} />}
          {activeTab === 'calendar' && <CalendarView state={state} onSelectDate={navigateToDay} />}
          {activeTab === 'daily' && <DailyPlannerView state={state} updateState={updateState} />}
          {activeTab === 'reflection' && <ReflectionView state={state} updateState={updateState} />}
          {activeTab === 'settings' && <SettingsView state={state} updateState={updateState} />}
        </div>
      </main>

      {/* Help Modal Popup */}
      {showHelp && <HelpModal onClose={() => setShowHelp(false)} />}
    </div>
  );
};

export default App;