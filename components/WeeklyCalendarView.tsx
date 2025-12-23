import React from 'react';
import { AppState } from '../types';
import { ChevronLeft, ChevronRight, RotateCcw, Moon, PartyPopper, Milestone as MilestoneIcon } from 'lucide-react';

interface Props {
  state: AppState;
  onSelectDay: (date: string) => void;
  updateState: (updater: (prev: AppState) => AppState) => void;
}

const EGYPT_HOLIDAYS_2026: Record<string, { name: string; type: string; isWorkOff: boolean }> = {
  '2026-01-07': { name: 'Coptic Christmas', type: 'religious', isWorkOff: true },
  '2026-01-25': { name: 'Revolution Day', type: 'national', isWorkOff: true },
  '2026-03-20': { name: 'Eid al-Fitr (Day 1)', type: 'religious', isWorkOff: true },
  '2026-03-21': { name: 'Eid al-Fitr (Day 2)', type: 'religious', isWorkOff: true },
  '2026-03-22': { name: 'Eid al-Fitr (Day 3)', type: 'religious', isWorkOff: true },
  '2026-04-12': { name: 'Coptic Easter Sunday', type: 'religious', isWorkOff: true },
  '2026-04-13': { name: 'Sham el-Nessim', type: 'national', isWorkOff: true },
  '2026-04-25': { name: 'Sinai Liberation Day', type: 'national', isWorkOff: true },
  '2026-05-01': { name: 'Labor Day', type: 'national', isWorkOff: true },
  '2026-05-27': { name: 'Eid al-Adha (Arafat Day)', type: 'religious', isWorkOff: true },
  '2026-05-28': { name: 'Eid al-Adha (Day 1)', type: 'religious', isWorkOff: true },
  '2026-05-29': { name: 'Eid al-Adha (Day 2)', type: 'religious', isWorkOff: true },
  '2026-05-30': { name: 'Eid al-Adha (Day 3)', type: 'religious', isWorkOff: true },
  '2026-06-16': { name: 'Islamic New Year', type: 'religious', isWorkOff: true },
  '2026-06-30': { name: '30 June Revolution Day', type: 'national', isWorkOff: true },
  '2026-07-23': { name: 'Revolution Day', type: 'national', isWorkOff: true },
  '2026-08-25': { name: 'Mawlid al-Nabi', type: 'religious', isWorkOff: true },
  '2026-10-06': { name: 'Armed Forces Day', type: 'national', isWorkOff: true },
};

const RAMADAN_START_2026 = new Date('2026-02-18T00:00:00');
const RAMADAN_END_2026 = new Date('2026-03-19T23:59:59');

const WeeklyCalendarView: React.FC<Props> = ({ state, onSelectDay, updateState }) => {
  const getDayString = (date: Date) => {
    const y = date.getFullYear();
    const m = String(date.getMonth() + 1).padStart(2, '0');
    const d = String(date.getDate()).padStart(2, '0');
    return `${y}-${m}-${d}`;
  };

  const currentWeekStart = (() => {
    const d = new Date(state.selectedDate + 'T00:00:00');
    d.setDate(d.getDate() - d.getDay());
    return d;
  })();

  const weekDays = Array.from({ length: 7 }, (_, i) => {
    const d = new Date(currentWeekStart);
    d.setDate(d.getDate() + i);
    return d;
  });

  const navigateWeek = (offset: number) => {
    const d = new Date(currentWeekStart);
    d.setDate(d.getDate() + offset);
    updateState(prev => ({ ...prev, selectedDate: getDayString(d) }));
  };

  const goToToday = () => {
    updateState(prev => ({ ...prev, selectedDate: new Date().toISOString().split('T')[0] }));
  };

  const getRamadanDay = (date: Date): number | null => {
    if (date >= RAMADAN_START_2026 && date <= RAMADAN_END_2026) {
      return Math.floor(Math.abs(date.getTime() - RAMADAN_START_2026.getTime()) / (1000 * 60 * 60 * 24)) + 1;
    }
    return null;
  };

  const weekLabel = `${weekDays[0].toLocaleDateString('en-US', { month: 'short', day: 'numeric' })} — ${weekDays[6].toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}`;

  return (
    <div className="space-y-8 animate-in fade-in duration-500 pb-20">
      <header className="border-b-4 border-black pb-4 flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
        <div>
          <h1 className="text-4xl font-black uppercase tracking-tighter">Weekly Planner</h1>
          <div className="flex items-center gap-2 mt-2">
             <button onClick={() => navigateWeek(-7)} className="p-2 hover:bg-zinc-100 rounded-lg border border-zinc-200"><ChevronLeft size={20} /></button>
             <div className="bg-zinc-50 px-6 py-2 rounded-lg border border-zinc-100 min-w-[240px] text-center">
               <p className="text-zinc-500 font-bold text-[10px] uppercase tracking-widest">{weekLabel}</p>
             </div>
             <button onClick={() => navigateWeek(7)} className="p-2 hover:bg-zinc-100 rounded-lg border border-zinc-200"><ChevronRight size={20} /></button>
             <button onClick={goToToday} className="ml-2 p-2 hover:bg-black hover:text-white rounded-lg text-zinc-400 border border-zinc-200 flex items-center gap-2">
               <RotateCcw size={16} /><span className="text-[10px] font-bold uppercase hidden sm:inline">Today</span>
             </button>
          </div>
        </div>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-7 gap-4">
        {weekDays.map((dayDate) => {
          const dateStr = getDayString(dayDate);
          const isToday = new Date().toISOString().split('T')[0] === dateStr;
          const isSelected = state.selectedDate === dateStr;
          const holiday = EGYPT_HOLIDAYS_2026[dateStr];
          const ramadanDay = getRamadanDay(dayDate);
          
          const tasks = state.tasks.filter(t => t.date === dateStr);
          const goals = state.goals.filter(g => g.deadline === dateStr);
          const milestones = state.goals.flatMap(g => 
            g.milestones.filter(m => m.date === dateStr).map(m => ({ ...m, goalTitle: g.action }))
          );

          return (
            <div 
              key={dateStr}
              onClick={() => onSelectDay(dateStr)}
              className={`
                flex flex-col min-h-[450px] border rounded-2xl p-4 transition-all cursor-pointer group
                ${isSelected ? 'bg-zinc-900 border-zinc-900 shadow-xl scale-[1.02] z-10' : 'bg-white border-zinc-100 hover:border-zinc-300'}
                ${isToday && !isSelected ? 'border-zinc-900 ring-1 ring-zinc-900' : ''}
              `}
            >
              <div className="flex flex-col items-center mb-6 border-b border-zinc-50 pb-4">
                <span className="text-[10px] font-black uppercase tracking-widest text-zinc-400">
                  {dayDate.toLocaleDateString('en-US', { weekday: 'short' })}
                </span>
                <span className={`text-2xl font-black ${isSelected ? 'text-white' : 'text-zinc-900'}`}>{dayDate.getDate()}</span>
              </div>

              <div className="flex-1 space-y-3 overflow-y-auto no-scrollbar">
                {holiday && (
                  <div className={`p-2 rounded-xl border flex items-center gap-2 ${isSelected ? 'bg-amber-900/30 border-amber-800' : 'bg-amber-50 border-amber-100'}`}>
                    <PartyPopper size={12} className={isSelected ? 'text-amber-400' : 'text-amber-500'} />
                    <span className={`text-[9px] font-bold ${isSelected ? 'text-amber-100' : 'text-amber-900'}`}>{holiday.name}</span>
                  </div>
                )}
                {ramadanDay && (
                  <div className={`p-2 rounded-xl border flex items-center gap-2 ${isSelected ? 'bg-emerald-900/30 border-emerald-800' : 'bg-emerald-50 border-emerald-100'}`}>
                    <Moon size={12} className={isSelected ? 'text-emerald-400' : 'text-emerald-500'} />
                    <span className={`text-[9px] font-bold ${isSelected ? 'text-emerald-100' : 'text-emerald-900'}`}>Ramadan {ramadanDay}</span>
                  </div>
                )}

                {/* Milestones - High Visibility */}
                {milestones.length > 0 && (
                  <div className="space-y-1">
                    <p className={`text-[8px] font-black uppercase tracking-widest ${isSelected ? 'text-blue-400' : 'text-blue-500'}`}>Milestones</p>
                    {milestones.map(m => (
                      <div key={m.id} className={`p-2 rounded-lg border flex flex-col gap-1 ${isSelected ? 'bg-blue-900/40 border-blue-800' : 'bg-blue-50 border-blue-200 shadow-sm'}`}>
                         <div className="flex items-center gap-1">
                           <MilestoneIcon size={10} className="text-blue-400 shrink-0" />
                           <p dir="auto" className={`text-[9px] font-black leading-tight ${isSelected ? 'text-blue-100' : 'text-blue-900'}`}>{m.step}</p>
                         </div>
                         <p dir="auto" className={`text-[7px] font-bold uppercase truncate opacity-60 ${isSelected ? 'text-blue-300' : 'text-blue-600'}`}>{m.goalTitle}</p>
                      </div>
                    ))}
                  </div>
                )}

                {/* Tasks */}
                <div className="space-y-1">
                  {tasks.length > 0 && <p className={`text-[8px] font-black uppercase tracking-widest ${isSelected ? 'text-zinc-500' : 'text-zinc-400'}`}>Tasks</p>}
                  {tasks.slice(0, 4).map(task => (
                    <div key={task.id} className={`flex items-start gap-2 text-[10px] p-1.5 rounded-lg ${isSelected ? 'bg-white/5 text-zinc-300' : 'bg-zinc-50 text-zinc-600'}`}>
                      <div className={`w-1.5 h-1.5 rounded-full mt-1 shrink-0 ${task.urgency === 'High' ? 'bg-red-500' : 'bg-zinc-400'}`}></div>
                      <span dir="auto" className="truncate">{task.title}</span>
                    </div>
                  ))}
                </div>

                {/* Main Goal Deadlines */}
                {goals.length > 0 && (
                   <div className="space-y-1">
                     <p className={`text-[8px] font-black uppercase tracking-widest ${isSelected ? 'text-red-400' : 'text-red-500'}`}>Goal Deadline</p>
                     {goals.map(goal => (
                       <div key={goal.id} className={`p-2 rounded-lg border ${isSelected ? 'border-red-800 bg-red-900/30' : 'border-black bg-black text-white shadow-md'}`}>
                         <p dir="auto" className="text-[9px] font-bold line-clamp-2">{goal.action}</p>
                       </div>
                     ))}
                   </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default WeeklyCalendarView;