import React from 'react';
import { AppState, Tab } from '../types';
import { Target, CheckCircle, Flame, Clock, ArrowUpRight } from 'lucide-react';

interface Props {
  state: AppState;
  onNavigate?: (date: string) => void;
  onNavigateTab?: (tab: Tab) => void;
}

const DashboardView: React.FC<Props> = ({ state, onNavigate, onNavigateTab }) => {
  const goalCount = state.goals.length;
  const taskCount = state.tasks.length;
  const scheduledTasks = state.tasks.filter(t => t.scheduledTime).length;

  const urgentTasks = state.tasks.filter(t => t.date === state.selectedDate && t.urgency === 'High' && t.importance === 'High');

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <header>
        <h1 className="text-4xl font-bold tracking-tight mb-2 dark:text-white">My 2026 Overview</h1>
        <p className="text-zinc-500 dark:text-zinc-400">Welcome back. Currently focused on: <span className="font-semibold text-black dark:text-white">{state.selectedDate}</span></p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard 
          title="Active Goals" 
          value={goalCount} 
          icon={Target} 
          color="bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400" 
          onClick={() => onNavigateTab?.('goals')}
        />
        <StatCard 
          title="Total Tasks" 
          value={taskCount} 
          icon={CheckCircle} 
          color="bg-green-50 dark:bg-green-900/20 text-green-600 dark:text-green-400" 
          onClick={() => onNavigateTab?.('calendar')}
        />
        <StatCard 
          title="Urgent Today" 
          value={urgentTasks.length} 
          icon={Flame} 
          color="bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400" 
          onClick={() => onNavigateTab?.('daily')}
        />
        <StatCard 
          title="Scheduled Today" 
          value={state.tasks.filter(t => t.date === state.selectedDate && t.scheduledTime).length} 
          icon={Clock} 
          color="bg-purple-50 dark:bg-purple-900/20 text-purple-600 dark:text-purple-400" 
          onClick={() => onNavigateTab?.('daily')}
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <section className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl p-6 shadow-sm">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-bold dark:text-white">Focus Goals</h2>
            <button 
              onClick={() => onNavigateTab?.('goals')}
              className="text-xs font-bold text-zinc-400 hover:text-black dark:hover:text-white flex items-center gap-1 transition-colors"
            >
              View All <ArrowUpRight size={14} />
            </button>
          </div>
          <div className="space-y-4">
            {state.goals.length > 0 ? state.goals.slice(0, 3).map(goal => (
              <div 
                key={goal.id} 
                onClick={() => onNavigateTab?.('goals')}
                className="p-4 border border-zinc-100 dark:border-zinc-800 rounded-xl hover:bg-zinc-50 dark:hover:bg-zinc-800/50 transition-colors cursor-pointer group"
              >
                <div className="flex justify-between items-start">
                  <div>
                    <p className="text-xs uppercase tracking-widest text-zinc-400 font-bold mb-1">{goal.lifeAreas?.join(', ') || 'General'}</p>
                    <p className="font-semibold text-zinc-900 dark:text-white group-hover:underline">{goal.action}</p>
                  </div>
                  <ArrowUpRight size={14} className="text-zinc-200 dark:text-zinc-700 group-hover:text-zinc-400" />
                </div>
                <div className="mt-2 h-1.5 w-full bg-zinc-100 dark:bg-zinc-800 rounded-full overflow-hidden">
                  <div className="h-full bg-black dark:bg-white w-1/3"></div>
                </div>
              </div>
            )) : (
              <p className="text-zinc-400 text-sm">No goals set yet. Visit the Goal Setting tab.</p>
            )}
          </div>
        </section>

        <section className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl p-6 shadow-sm">
          <h2 className="text-xl font-bold mb-4 dark:text-white">Urgent Highlights ({state.selectedDate})</h2>
          {urgentTasks.length > 0 ? (
            <div className="space-y-4">
              {urgentTasks.slice(0, 5).map(task => (
                <div 
                  key={task.id} 
                  className="flex items-center gap-3 p-3 bg-red-50/50 dark:bg-red-900/10 rounded-lg cursor-pointer hover:bg-red-100 dark:hover:bg-red-900/20 transition-colors group" 
                  onClick={() => onNavigate?.(task.date)}
                >
                  <div className="w-2 h-2 rounded-full bg-red-500"></div>
                  <span className="text-zinc-800 dark:text-zinc-200 font-medium flex-1 group-hover:underline">{task.title}</span>
                  <ArrowUpRight size={14} className="text-zinc-300 dark:text-zinc-700" />
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
               <p className="text-zinc-400">Clear for now. Time to focus on scheduling!</p>
            </div>
          )}
        </section>
      </div>
    </div>
  );
};

const StatCard = ({ title, value, icon: Icon, color, onClick }: any) => (
  <div 
    onClick={onClick}
    className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl p-6 shadow-sm hover:border-zinc-400 dark:hover:border-zinc-600 cursor-pointer transition-all group active:scale-95"
  >
    <div className="flex items-center justify-between mb-4">
      <div className={`p-2 rounded-lg ${color}`}>
        <Icon size={20} />
      </div>
      <ArrowUpRight size={14} className="text-zinc-200 dark:text-zinc-700 group-hover:text-zinc-400" />
    </div>
    <p className="text-zinc-500 dark:text-zinc-400 text-sm font-medium">{title}</p>
    <p className="text-3xl font-bold text-zinc-900 dark:text-white">{value}</p>
  </div>
);

export default DashboardView;