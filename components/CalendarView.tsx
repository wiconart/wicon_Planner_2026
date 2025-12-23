import React from 'react';
import { AppState } from '../types';
import { Info, Moon, Milestone as MilestoneIcon, Target } from 'lucide-react';

interface Props {
  state: AppState;
  onSelectDate: (date: string) => void;
}

interface Holiday {
  date: string;
  name: string;
  isWorkOff: boolean;
  type: 'national' | 'religious';
}

const EGYPT_HOLIDAYS_2026: Record<string, Holiday> = {
  '2026-01-07': { date: '2026-01-07', name: 'Coptic Christmas', isWorkOff: true, type: 'religious' },
  '2026-01-25': { date: '2026-01-25', name: 'Revolution Day / Police Day', isWorkOff: true, type: 'national' },
  '2026-03-20': { date: '2026-03-20', name: 'Eid al-Fitr (Day 1)', isWorkOff: true, type: 'religious' },
  '2026-03-21': { date: '2026-03-21', name: 'Eid al-Fitr (Day 2)', isWorkOff: true, type: 'religious' },
  '2026-03-22': { date: '2026-03-22', name: 'Eid al-Fitr (Day 3)', isWorkOff: true, type: 'religious' },
  '2026-04-12': { date: '2026-04-12', name: 'Coptic Easter Sunday', isWorkOff: true, type: 'religious' },
  '2026-04-13': { date: '2026-04-13', name: 'Sham el-Nessim', isWorkOff: true, type: 'national' },
  '2026-04-25': { date: '2026-04-25', name: 'Sinai Liberation Day', isWorkOff: true, type: 'national' },
  '2026-05-01': { date: '2026-05-01', name: 'Labor Day', isWorkOff: true, type: 'national' },
  '2026-05-27': { date: '2026-05-27', name: 'Eid al-Adha (Arafat Day)', isWorkOff: true, type: 'religious' },
  '2026-05-28': { date: '2026-05-28', name: 'Eid al-Adha (Day 1)', isWorkOff: true, type: 'religious' },
  '2026-05-29': { date: '2026-05-29', name: 'Eid al-Adha (Day 2)', isWorkOff: true, type: 'religious' },
  '2026-05-30': { date: '2026-05-30', name: 'Eid al-Adha (Day 3)', isWorkOff: true, type: 'religious' },
  '2026-06-16': { date: '2026-06-16', name: 'Islamic New Year', isWorkOff: true, type: 'religious' },
  '2026-06-30': { date: '2026-06-30', name: '30 June Revolution Day', isWorkOff: true, type: 'national' },
  '2026-07-23': { date: '2026-07-23', name: 'Revolution Day', isWorkOff: true, type: 'national' },
  '2026-08-25': { date: '2026-08-25', name: 'Mawlid al-Nabi (Prophet\'s Birthday)', isWorkOff: true, type: 'religious' },
  '2026-10-06': { date: '2026-10-06', name: 'Armed Forces Day', isWorkOff: true, type: 'national' },
};

const RAMADAN_START_2026 = new Date('2026-02-18T00:00:00');
const RAMADAN_END_2026 = new Date('2026-03-19T23:59:59');

const CalendarView: React.FC<Props> = ({ state, onSelectDate }) => {
  const months = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];

  const daysOfWeek = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];

  const getDaysInMonth = (month: number, year: number) => {
    return new Date(year, month + 1, 0).getDate();
  };

  const getFirstDayOfMonth = (month: number, year: number) => {
    return new Date(year, month, 1).getDay();
  };

  const hasTasks = (dateStr: string) => state.tasks.some(t => t.date === dateStr);
  const hasGoalDeadlines = (dateStr: string) => state.goals.some(g => g.deadline === dateStr);
  const hasMilestones = (dateStr: string) => state.goals.some(g => g.milestones.some(m => m.date === dateStr));

  const getDayDetails = (dateStr: string) => {
    const holiday = EGYPT_HOLIDAYS_2026[dateStr];
    const ramadanDayNum = (() => {
      const d = new Date(dateStr + 'T00:00:00');
      if (d >= RAMADAN_START_2026 && d <= RAMADAN_END_2026) {
        return Math.floor(Math.abs(d.getTime() - RAMADAN_START_2026.getTime()) / (1000 * 60 * 60 * 24)) + 1;
      }
      return null;
    })();
    
    const milestoneItems = state.goals.flatMap(g => 
      g.milestones.filter(m => m.date === dateStr).map(m => ({ goal: g.action, step: m.step }))
    );

    return { holiday, ramadanDayNum, milestoneItems };
  };

  return (
    <div className="space-y-12 animate-in fade-in duration-500 pb-20">
      <header className="border-b-4 border-black pb-4">
        <h1 className="text-4xl font-black uppercase tracking-tighter">2026 Calendar</h1>
        <p className="text-zinc-500 font-medium">Tracking Goals, Milestones, and Regional Context</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
        {months.map((monthName, monthIndex) => {
          const daysInMonth = getDaysInMonth(monthIndex, 2026);
          const firstDay = getFirstDayOfMonth(monthIndex, 2026);
          
          return (
            <div key={monthName} className="bg-white border border-zinc-200 rounded-xl p-4 shadow-sm">
              <h3 className="text-center font-black uppercase tracking-widest text-sm mb-4 border-b border-zinc-50 pb-2">
                {monthName}
              </h3>
              
              <div className="grid grid-cols-7 gap-1 text-center mb-2">
                {daysOfWeek.map(day => (
                  <span key={day} className="text-[10px] font-bold text-zinc-400">{day}</span>
                ))}
              </div>

              <div className="grid grid-cols-7 gap-1">
                {Array.from({ length: firstDay }).map((_, i) => (
                  <div key={`empty-${i}`} className="h-8"></div>
                ))}
                
                {Array.from({ length: daysInMonth }).map((_, i) => {
                  const day = i + 1;
                  const dateStr = `2026-${String(monthIndex + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
                  const isToday = new Date().toISOString().split('T')[0] === dateStr;
                  const isSelected = state.selectedDate === dateStr;
                  
                  const { holiday, ramadanDayNum, milestoneItems } = getDayDetails(dateStr);
                  const showMilestone = milestoneItems.length > 0;
                  const showGoal = hasGoalDeadlines(dateStr);
                  const showTask = hasTasks(dateStr);

                  return (
                    <button
                      key={day}
                      onClick={() => onSelectDate(dateStr)}
                      className={`
                        h-10 w-full flex flex-col items-center justify-center rounded-lg text-xs transition-all relative group
                        ${isSelected ? 'bg-black text-white font-bold scale-110 z-10' : 'hover:bg-zinc-100 text-zinc-700'}
                        ${isToday && !isSelected ? 'border border-black' : ''}
                        ${showGoal && !isSelected ? 'bg-red-50 ring-1 ring-red-400 ring-inset' : ''}
                        ${holiday && !isSelected && !showGoal ? 'bg-amber-50 text-amber-900' : ''}
                        ${ramadanDayNum !== null && !isSelected && !holiday && !showGoal ? 'bg-emerald-50 text-emerald-900' : ''}
                      `}
                    >
                      <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 hidden group-hover:flex flex-col items-center z-[100] pointer-events-none">
                        <div className="bg-zinc-900 text-white text-[10px] py-2 px-3 rounded-lg shadow-2xl whitespace-nowrap border border-zinc-800 text-center max-w-[200px]">
                          {holiday && <p className="font-black uppercase">{holiday.name}</p>}
                          {ramadanDayNum && <p className="text-emerald-400 font-bold">Ramadan Day {ramadanDayNum}</p>}
                          {showGoal && <p className="text-red-400 font-bold uppercase tracking-tighter">Goal Deadline Today</p>}
                          {milestoneItems.map((m, idx) => (
                            <p key={idx} className="text-blue-300 italic border-t border-zinc-700 mt-1 pt-1 truncate" dir="auto">
                              Milestone: {m.step}
                            </p>
                          ))}
                        </div>
                        <div className="w-2 h-2 bg-zinc-900 rotate-45 -mt-1 border-r border-b border-zinc-800"></div>
                      </div>

                      <span className="z-10">{day}</span>
                      
                      {showGoal && (
                        <div className="absolute top-0.5 right-0.5">
                          <Target size={9} className={`${isSelected ? 'text-white/50' : 'text-red-500 animate-pulse'}`} />
                        </div>
                      )}
                      
                      {holiday && !showGoal && (
                        <div className="absolute top-0.5 right-0.5">
                          <Info size={8} className={`${isSelected ? 'text-white/50' : 'text-amber-500'}`} />
                        </div>
                      )}

                      {ramadanDayNum !== null && (
                         <div className="absolute top-0.5 left-0.5 flex items-center gap-0.5">
                           <Moon size={8} className={`${isSelected ? 'text-white/50' : 'text-emerald-500'}`} />
                           <span className={`text-[6px] font-black ${isSelected ? 'text-white/40' : 'text-emerald-400'}`}>{ramadanDayNum}</span>
                         </div>
                      )}

                      <div className="absolute bottom-1 flex gap-0.5">
                        {showTask && <div className={`w-1 h-1 rounded-full ${isSelected ? 'bg-white' : 'bg-zinc-300'}`}></div>}
                        {showMilestone && <div className={`w-1 h-1 rounded-full ${isSelected ? 'bg-white' : 'bg-blue-400'}`}></div>}
                        {showGoal && <div className={`w-1 h-1 rounded-full ${isSelected ? 'bg-white' : 'bg-red-500'}`}></div>}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>

      <div className="flex flex-wrap gap-x-6 gap-y-3 justify-center text-[10px] font-bold text-zinc-400 uppercase tracking-widest mt-8 border-t border-zinc-100 pt-8">
        <div className="flex items-center gap-2"><div className="w-2 h-2 rounded-full bg-zinc-400"></div><span>Task</span></div>
        <div className="flex items-center gap-2"><div className="w-2 h-2 rounded-full bg-blue-400"></div><span>Goal Milestone</span></div>
        <div className="flex items-center gap-2"><div className="w-2 h-2 rounded-full bg-red-500"></div><span>Goal Deadline</span></div>
        <div className="flex items-center gap-2"><div className="w-3 h-3 bg-amber-50 border border-amber-200 rounded"></div><span>Holiday</span></div>
        <div className="flex items-center gap-2"><div className="w-3 h-3 bg-emerald-50 border border-emerald-200 rounded"></div><span>Ramadan</span></div>
      </div>
    </div>
  );
};

export default CalendarView;