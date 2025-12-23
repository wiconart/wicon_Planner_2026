import React, { useState } from 'react';
import { AppState, Task, Priority } from '../types';
import { Trash2, AlertCircle, Clock, Calendar as CalIcon, ChevronRight, ChevronLeft, Info, PartyPopper, Moon, RotateCcw, GripVertical, CheckCircle2, Circle, BookOpen, Milestone as MilestoneIcon, Target } from 'lucide-react';

interface Props {
  state: AppState;
  updateState: (updater: (prev: AppState) => AppState) => void;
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

const DailyPlannerView: React.FC<Props> = ({ state, updateState }) => {
  const [taskTitle, setTaskTitle] = useState('');
  const [urgency, setUrgency] = useState<Priority>('High');
  const [importance, setImportance] = useState<Priority>('High');
  const [taskTime, setTaskTimeInput] = useState('');

  const selectedDate = state.selectedDate;
  const holiday = EGYPT_HOLIDAYS_2026[selectedDate];
  
  const d = new Date(selectedDate + 'T00:00:00');
  const ramadanDayNum = (d >= RAMADAN_START_2026 && d <= RAMADAN_END_2026) 
    ? Math.floor((d.getTime() - RAMADAN_START_2026.getTime()) / (1000 * 60 * 60 * 24)) + 1 
    : null;

  const hours = Array.from({ length: 32 }, (_, i) => {
    const hour24 = Math.floor(i / 2) + 7;
    const min = i % 2 === 0 ? '00' : '30';
    const ampm = hour24 >= 12 ? 'PM' : 'AM';
    const hour12 = hour24 > 12 ? hour24 - 12 : (hour24 === 0 ? 12 : hour24);
    return `${String(hour12).padStart(2, '0')}:${min} ${ampm}`;
  });

  const milestonesToday = state.goals.flatMap(g => 
    g.milestones.filter(m => m.date === selectedDate).map(m => ({ ...m, goalTitle: g.action }))
  );

  const deadlinesToday = state.goals.filter(g => g.deadline === selectedDate);

  const addTask = () => {
    if (!taskTitle) return;
    const task: Task = {
      id: crypto.randomUUID(),
      title: taskTitle,
      urgency,
      importance,
      completed: false,
      date: selectedDate,
      scheduledTime: taskTime || undefined
    };
    updateState(prev => ({ ...prev, tasks: [...prev.tasks, task] }));
    setTaskTitle('');
    setTaskTimeInput('');
  };

  const removeTask = (id: string) => {
    updateState(prev => ({ ...prev, tasks: prev.tasks.filter(t => t.id !== id) }));
  };

  const toggleTaskCompletion = (id: string) => {
    updateState(prev => ({
      ...prev,
      tasks: prev.tasks.map(t => t.id === id ? { ...t, completed: !t.completed } : t)
    }));
  };

  const updateTaskTitle = (id: string, title: string) => {
    updateState(prev => ({
      ...prev,
      tasks: prev.tasks.map(t => t.id === id ? { ...t, title } : t)
    }));
  };

  const updateJournal = (content: string) => {
    updateState(prev => ({ ...prev, journals: { ...prev.journals, [selectedDate]: content } }));
  };

  const moveTask = (taskId: string, newUrgency: Priority, newImportance: Priority) => {
    updateState(prev => ({
      ...prev,
      tasks: prev.tasks.map(t => t.id === taskId ? { ...t, urgency: newUrgency, importance: newImportance } : t)
    }));
  };

  const setTaskTime = (taskId: string, time: string) => {
    updateState(prev => ({
      ...prev,
      tasks: prev.tasks.map(t => t.id === taskId ? { ...t, scheduledTime: time } : t)
    }));
  };

  const changeDate = (offset: number) => {
    const current = new Date(selectedDate + 'T00:00:00');
    current.setDate(current.getDate() + offset);
    
    // Construct local date string to avoid UTC-mismatch from toISOString()
    const y = current.getFullYear();
    const m = String(current.getMonth() + 1).padStart(2, '0');
    const day = String(current.getDate()).padStart(2, '0');
    const newDateStr = `${y}-${m}-${day}`;
    
    updateState(prev => ({ ...prev, selectedDate: newDateStr }));
  };

  const goToToday = () => {
    const today = new Date().toISOString().split('T')[0];
    updateState(prev => ({ ...prev, selectedDate: today }));
  };

  const tasksForDay = state.tasks.filter(t => t.date === selectedDate);
  const activeTasks = tasksForDay.filter(t => !t.completed);
  const completedTasks = tasksForDay.filter(t => t.completed);

  const quadrants = {
    DO: activeTasks.filter(t => t.urgency === 'High' && t.importance === 'High'),
    SCHEDULE: activeTasks.filter(t => t.urgency === 'Low' && t.importance === 'High'),
    DELEGATE: activeTasks.filter(t => t.urgency === 'High' && t.importance === 'Low'),
    ELIMINATE: activeTasks.filter(t => t.urgency === 'Low' && t.importance === 'Low'),
  };

  const formattedDate = new Date(selectedDate + 'T00:00:00').toLocaleDateString('en-US', { 
    weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' 
  });

  return (
    <div className="space-y-8 animate-in slide-in-from-right-4 duration-500 pb-20">
      <header className="border-b-4 border-black pb-4 flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
        <div>
          <h1 className="text-4xl font-black uppercase tracking-tighter">Daily Planner</h1>
          <div className="flex items-center gap-2 mt-2">
             <button onClick={() => changeDate(-1)} className="p-2 hover:bg-zinc-100 rounded-lg border border-zinc-200 transition-colors" title="Previous Day"><ChevronLeft size={20}/></button>
             <div className="bg-zinc-50 px-6 py-2 rounded-lg border border-zinc-100 flex flex-col items-center min-w-[240px]">
               <p className="text-zinc-500 font-bold text-[10px] uppercase tracking-widest">{formattedDate}</p>
               <p className="text-black font-black text-xs">{selectedDate}</p>
             </div>
             <button onClick={() => changeDate(1)} className="p-2 hover:bg-zinc-100 rounded-lg border border-zinc-200 transition-colors" title="Next Day"><ChevronRight size={20}/></button>
             <button onClick={goToToday} className="ml-2 p-2 hover:bg-black hover:text-white rounded-lg text-zinc-400 border border-zinc-200 transition-all">
               <RotateCcw size={16}/><span className="text-[10px] font-bold uppercase hidden sm:inline ml-1">Today</span>
             </button>
          </div>
        </div>
      </header>

      {/* Goal & Milestone Visibility Section */}
      {(deadlinesToday.length > 0 || milestonesToday.length > 0) && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Main Goal Deadlines */}
          {deadlinesToday.length > 0 && (
            <div className="p-6 bg-black text-white rounded-2xl shadow-xl border-4 border-red-500/20">
               <h3 className="text-sm font-black uppercase tracking-widest text-red-500 mb-4 flex items-center gap-2">
                 <Target size={18} /> GOAL DEADLINE TODAY
               </h3>
               <div className="space-y-3">
                 {deadlinesToday.map(g => (
                   <div key={g.id} className="bg-zinc-900 p-4 rounded-xl border border-zinc-800">
                     <p dir="auto" className="text-lg font-black leading-tight">{g.action}</p>
                     <p className="text-[10px] font-bold uppercase text-zinc-500 mt-2 tracking-widest">{g.lifeArea}</p>
                   </div>
                 ))}
               </div>
            </div>
          )}

          {/* Goal Milestones */}
          {milestonesToday.length > 0 && (
            <div className={`p-6 bg-blue-50 border border-blue-200 rounded-2xl ${deadlinesToday.length === 0 ? 'col-span-full' : ''}`}>
               <h3 className="text-sm font-black uppercase tracking-widest text-blue-600 mb-4 flex items-center gap-2">
                 <MilestoneIcon size={16} /> Today's Goal Progress
               </h3>
               <div className="grid grid-cols-1 gap-4">
                 {milestonesToday.map(m => (
                   <div key={m.id} className="bg-white p-4 rounded-xl border border-blue-100 shadow-sm flex flex-col gap-1">
                     <p dir="auto" className="text-sm font-black text-blue-900 leading-tight">{m.step}</p>
                     <p dir="auto" className="text-[10px] font-bold uppercase text-blue-400 tracking-tight opacity-80">{m.goalTitle}</p>
                   </div>
                 ))}
               </div>
            </div>
          )}
        </div>
      )}

      {(holiday || ramadanDayNum !== null) && (
        <div className={`p-5 rounded-2xl border flex flex-col sm:flex-row items-center justify-between gap-4 ${holiday ? 'bg-amber-50 border-amber-200' : 'bg-emerald-50 border-emerald-200'}`}>
          <div className="flex items-center gap-4">
            <div className={`p-3 rounded-full ${holiday ? 'bg-amber-100 text-amber-600' : 'bg-emerald-100 text-emerald-600'}`}>{holiday ? <PartyPopper size={24}/> : <Moon size={24}/>}</div>
            <div>
              <h2 className={`text-xl font-black uppercase tracking-tight ${holiday ? 'text-amber-900' : 'text-emerald-900'}`}>{holiday ? holiday.name : `Ramadan Day ${ramadanDayNum}`}</h2>
              <span className={`text-[10px] font-bold uppercase tracking-widest ${holiday ? 'text-amber-700/60' : 'text-emerald-700/60'}`}>{holiday ? `${holiday.type} Holiday` : 'Religious Month'}</span>
            </div>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
          <section className="bg-white p-6 border border-zinc-200 rounded-2xl shadow-sm">
            <h3 className="text-lg font-bold mb-4 flex items-center gap-2"><AlertCircle size={18}/> Brain Dump</h3>
            <div className="space-y-6">
              <input dir="auto" placeholder="What needs to be done for this day?" className="w-full text-xl font-medium bg-zinc-50 border border-zinc-100 rounded-2xl focus:bg-white focus:border-black focus:ring-1 focus:ring-black outline-none py-4 px-6 transition-all" value={taskTitle} onChange={e => setTaskTitle(e.target.value)} onKeyDown={e => e.key === 'Enter' && addTask()} />
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-widest text-zinc-400">Urgency</label>
                  <div className="flex bg-zinc-100 p-1 rounded-lg">
                    {['High', 'Low'].map(p => (
                      <button key={p} onClick={() => setUrgency(p as Priority)} className={`flex-1 px-3 py-1 rounded-md text-[10px] font-bold uppercase transition-all ${urgency === p ? 'bg-black text-white' : 'text-zinc-500'}`}>{p}</button>
                    ))}
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-widest text-zinc-400">Importance</label>
                  <div className="flex bg-zinc-100 p-1 rounded-lg">
                    {['High', 'Low'].map(p => (
                      <button key={p} onClick={() => setImportance(p as Priority)} className={`flex-1 px-3 py-1 rounded-md text-[10px] font-bold uppercase transition-all ${importance === p ? 'bg-black text-white' : 'text-zinc-500'}`}>{p}</button>
                    ))}
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-widest text-zinc-400">Schedule</label>
                  <select value={taskTime} onChange={(e) => setTaskTimeInput(e.target.value)} className="w-full bg-zinc-100 border-none rounded-lg py-1.5 px-3 text-[10px] font-bold uppercase focus:ring-1 focus:ring-black outline-none cursor-pointer">
                    <option value="">Any Time</option>
                    {hours.map(h => <option key={h} value={h}>{h}</option>)}
                  </select>
                </div>
              </div>
              <button onClick={addTask} className="w-full bg-black text-white py-3 rounded-xl text-xs font-black uppercase tracking-widest hover:bg-zinc-800 transition-all">Add to Planner</button>
            </div>
          </section>

          <section className="grid grid-cols-2 gap-px bg-zinc-200 border border-zinc-200 rounded-2xl overflow-hidden shadow-sm">
            <MatrixBox title="Do Now" tasks={quadrants.DO} removeTask={removeTask} updateTaskTitle={updateTaskTitle} toggleTaskCompletion={toggleTaskCompletion} color="text-red-600" bgColor="bg-red-50" label="Urgent & Important" onDrop={(taskId) => moveTask(taskId, 'High', 'High')} onDragStart={(e, id) => { e.dataTransfer.setData('taskId', id); e.dataTransfer.effectAllowed = 'move'; }}/>
            <MatrixBox title="Schedule" tasks={quadrants.SCHEDULE} removeTask={removeTask} updateTaskTitle={updateTaskTitle} toggleTaskCompletion={toggleTaskCompletion} color="text-blue-600" bgColor="bg-blue-50" label="Important / Not Urgent" onDrop={(taskId) => moveTask(taskId, 'Low', 'High')} onDragStart={(e, id) => { e.dataTransfer.setData('taskId', id); e.dataTransfer.effectAllowed = 'move'; }}/>
            <MatrixBox title="Delegate" tasks={quadrants.DELEGATE} removeTask={removeTask} updateTaskTitle={updateTaskTitle} toggleTaskCompletion={toggleTaskCompletion} color="text-orange-600" bgColor="bg-orange-50" label="Urgent / Not Important" onDrop={(taskId) => moveTask(taskId, 'High', 'Low')} onDragStart={(e, id) => { e.dataTransfer.setData('taskId', id); e.dataTransfer.effectAllowed = 'move'; }}/>
            <MatrixBox title="Eliminate" tasks={quadrants.ELIMINATE} removeTask={removeTask} updateTaskTitle={updateTaskTitle} toggleTaskCompletion={toggleTaskCompletion} color="text-zinc-400" bgColor="bg-zinc-50" label="Neither" onDrop={(taskId) => moveTask(taskId, 'Low', 'Low')} onDragStart={(e, id) => { e.dataTransfer.setData('taskId', id); e.dataTransfer.effectAllowed = 'move'; }}/>
          </section>

          {/* Completed Tasks Section */}
          {completedTasks.length > 0 && (
            <section className="bg-zinc-50 p-6 border border-zinc-200 rounded-2xl border-dashed">
              <h3 className="text-sm font-black uppercase tracking-widest text-zinc-400 mb-4 flex items-center gap-2">
                <CheckCircle2 size={16}/> Completed Today ({completedTasks.length})
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {completedTasks.map(t => (
                  <div key={t.id} className="flex items-center gap-3 p-3 bg-white border border-zinc-100 rounded-xl opacity-60 group">
                    <button onClick={() => toggleTaskCompletion(t.id)} className="text-black shrink-0"><CheckCircle2 size={18}/></button>
                    <span dir="auto" className="text-sm line-through text-zinc-400 flex-1 truncate">{t.title}</span>
                    <button onClick={() => removeTask(t.id)} className="text-zinc-300 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-opacity"><Trash2 size={14}/></button>
                  </div>
                ))}
              </div>
            </section>
          )}
        </div>

        <div className="space-y-8">
          <section className="bg-white border border-zinc-200 rounded-2xl p-6 shadow-sm">
            <h3 className="text-lg font-bold mb-6 flex items-center gap-2"><Clock size={18}/> Timebox (30m)</h3>
            <div className="space-y-3 max-h-[600px] overflow-y-auto no-scrollbar pr-1">
              {hours.map(hour => {
                const taskAtTime = activeTasks.find(t => t.scheduledTime === hour);
                const isHalfHour = hour.includes(':30');
                return (
                  <div key={hour} className="group relative flex gap-4 items-start">
                    <span className={`text-[9px] font-bold pt-1 w-16 text-right whitespace-nowrap ${isHalfHour ? 'text-zinc-300' : 'text-zinc-400'}`}>{hour}</span>
                    <div className={`flex-1 min-h-[44px] rounded-xl border-t border-zinc-50 flex items-center px-4 transition-all ${taskAtTime ? 'bg-black text-white shadow-lg' : 'hover:bg-zinc-50 border-2 border-dashed border-zinc-100'}`}>
                      {taskAtTime ? (
                        <div className="flex items-center justify-between w-full">
                          <span dir="auto" className="text-xs font-semibold truncate">{taskAtTime.title}</span>
                          <button onClick={() => setTaskTime(taskAtTime.id, '')} className="text-zinc-500 hover:text-white shrink-0"><Trash2 size={12}/></button>
                        </div>
                      ) : (
                        <select onChange={(e) => setTaskTime(e.target.value, hour)} value="" className="w-full bg-transparent border-none text-[10px] font-bold text-zinc-300 opacity-0 group-hover:opacity-100 cursor-pointer appearance-none outline-none">
                          <option value="">+ Assign Task</option>
                          {activeTasks.filter(t => !t.scheduledTime).map(t => <option key={t.id} value={t.id}>{t.title}</option>)}
                        </select>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          <section className="bg-white border border-zinc-200 rounded-2xl p-6 shadow-sm">
            <h3 className="text-lg font-bold mb-4 flex items-center gap-2 text-zinc-800"><BookOpen size={18} className="text-zinc-400"/> Daily Journal</h3>
            <textarea dir="auto" placeholder="How was today? What did you learn?" className="w-full h-64 p-4 bg-zinc-50 border border-zinc-100 rounded-xl text-sm outline-none focus:bg-white transition-all resize-none shadow-inner" value={state.journals[selectedDate] || ''} onChange={e => updateJournal(e.target.value)} />
          </section>
        </div>
      </div>
    </div>
  );
};

interface MatrixBoxProps {
  title: string; tasks: Task[]; removeTask: (id: string) => void; updateTaskTitle: (id: string, title: string) => void; toggleTaskCompletion: (id: string) => void; color: string; bgColor: string; label: string; onDrop: (taskId: string) => void; onDragStart: (e: React.DragEvent, taskId: string) => void;
}

const MatrixBox: React.FC<MatrixBoxProps> = ({ title, tasks, removeTask, updateTaskTitle, toggleTaskCompletion, color, bgColor, label, onDrop, onDragStart }) => {
  const [isOver, setIsOver] = useState(false);
  return (
    <div className={`p-6 min-h-[320px] flex flex-col border-2 transition-all ${isOver ? 'border-black ring-4 ring-black/5 bg-zinc-100' : 'border-transparent'} ${bgColor}`} onDragOver={(e) => { e.preventDefault(); setIsOver(true); }} onDragLeave={() => setIsOver(false)} onDrop={(e) => { e.preventDefault(); setIsOver(false); const id = e.dataTransfer.getData('taskId'); if (id) onDrop(id); }}>
      <div className="flex items-center justify-between mb-4">
        <h4 className={`text-xl font-black uppercase tracking-tighter ${color}`}>{title}</h4>
        <span className="text-[8px] font-bold text-zinc-400 uppercase tracking-widest">{label}</span>
      </div>
      <div className="flex-1 space-y-2 py-2">
        {tasks.map((t) => (
          <div key={t.id} draggable onDragStart={(e) => onDragStart(e, t.id)} className="group flex items-center gap-3 p-3 bg-white border border-zinc-100 rounded-xl shadow-sm cursor-grab active:cursor-grabbing hover:shadow-md transition-all">
            <button onClick={() => toggleTaskCompletion(t.id)} className="text-zinc-200 hover:text-black transition-colors"><Circle size={18}/></button>
            <input dir="auto" className="flex-1 text-sm font-medium text-zinc-800 bg-transparent border-none p-0 focus:ring-0" value={t.title} onChange={e => updateTaskTitle(t.id, e.target.value)} />
            <GripVertical size={12} className="text-zinc-300 group-hover:text-zinc-400 shrink-0"/>
          </div>
        ))}
      </div>
    </div>
  );
};

export default DailyPlannerView;