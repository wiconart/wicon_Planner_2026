import React from 'react';
import { AppState, Tab } from '../types';
import { ArrowUpRight } from 'lucide-react';

interface Props {
  state: AppState;
  onNavigateTab?: (tab: Tab) => void;
}

const YearlyView: React.FC<Props> = ({ state, onNavigateTab }) => {
  const months = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'];
  
  return (
    <div className="space-y-8 animate-in zoom-in-95 duration-500">
      <header className="border-b-4 border-black pb-4 flex justify-between items-end">
        <div>
          <h1 className="text-4xl font-black uppercase tracking-tighter">Yearly Planner</h1>
          <p className="text-zinc-500 font-medium">Progress Visualization 2026</p>
        </div>
      </header>

      <div className="bg-white border border-zinc-200 shadow-sm overflow-x-auto rounded-xl">
        <table className="w-full border-collapse">
          <thead>
            <tr className="bg-zinc-50 border-b border-zinc-200">
              <th className="p-4 text-left font-bold text-xs border-r border-zinc-200 w-64">TASK / ACTIVITY</th>
              {months.map(m => (
                <th key={m} className="p-4 text-center font-bold text-[10px] border-r border-zinc-200 w-16">
                  {m}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {state.goals.length > 0 ? state.goals.map(goal => {
               // Logic to highlight month if goal deadline or milestone falls in it
               const getMonthIndex = (dateStr: string) => {
                 if (!dateStr) return -1;
                 return new Date(dateStr).getMonth();
               };
               const targetMonth = getMonthIndex(goal.deadline);
               const milestoneMonths = goal.milestones.map(m => getMonthIndex(m.date));

               return (
                <tr key={goal.id} className="border-b border-zinc-100 group">
                  <td 
                    className="p-4 border-r border-zinc-200 cursor-pointer hover:bg-zinc-50 transition-colors"
                    onClick={() => onNavigateTab?.('goals')}
                  >
                    <div className="flex justify-between items-start gap-2">
                      <div className="flex-1">
                        <p className="text-xs font-bold leading-tight group-hover:underline text-zinc-900">{goal.action}</p>
                        <p className="text-[10px] text-zinc-400">{goal.lifeAreas?.join(', ') || 'N/A'}</p>
                      </div>
                      <ArrowUpRight size={12} className="text-zinc-200 group-hover:text-zinc-400 mt-0.5" />
                    </div>
                  </td>
                  {months.map((_, i) => {
                    const isDeadline = i === targetMonth;
                    const isMilestone = milestoneMonths.includes(i);
                    return (
                      <td key={i} className={`p-2 border-r border-zinc-100 text-center relative h-16`}>
                        {isDeadline && (
                          <div className="absolute inset-x-2 top-2 bottom-2 bg-black/10 border-l-2 border-black flex items-center justify-center">
                            <div className="w-2 h-2 rounded-full bg-black"></div>
                          </div>
                        )}
                        {isMilestone && !isDeadline && (
                          <div className="mx-auto w-1.5 h-1.5 rounded-full bg-zinc-300"></div>
                        )}
                      </td>
                    );
                  })}
                </tr>
              )
            }) : (
              <tr>
                <td colSpan={13} className="p-20 text-center text-zinc-300 italic">
                  Add goals to see your year take shape.
                </td>
              </tr>
            )}
            {/* Fill remaining space */}
            {[...Array(8)].map((_, i) => (
              <tr key={i} className="border-b border-zinc-50">
                <td className="p-4 border-r border-zinc-200 h-14"></td>
                {months.map((_, j) => <td key={j} className="p-4 border-r border-zinc-50"></td>)}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-12">
        <div className="p-6 bg-white border border-zinc-200 rounded-xl">
            <h4 className="text-sm font-bold uppercase tracking-widest mb-4">Legend</h4>
            <div className="space-y-3">
              <div className="flex items-center gap-3 text-xs">
                <div className="w-3 h-3 bg-black/10 border-l-2 border-black rounded-sm"></div>
                <span className="text-zinc-600">Goal Target Month</span>
              </div>
              <div className="flex items-center gap-3 text-xs">
                <div className="w-2 h-2 bg-zinc-300 rounded-full"></div>
                <span className="text-zinc-600">Planned Milestone</span>
              </div>
            </div>
        </div>
        <div className="p-6 bg-white border border-zinc-200 rounded-xl">
            <h4 className="text-sm font-bold uppercase tracking-widest mb-4">Notes / Ideas</h4>
            <textarea 
              className="w-full h-24 border-none focus:ring-0 text-sm italic text-zinc-400 bg-transparent resize-none"
              placeholder="What else is coming up in 2026?"
            />
        </div>
      </div>
    </div>
  );
};

export default YearlyView;