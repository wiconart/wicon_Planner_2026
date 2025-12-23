import React from 'react';
import { AppState, MonthReflection } from '../types';
import { Star, Smile, TrendingUp, AlertTriangle, Lightbulb } from 'lucide-react';

interface Props {
  state: AppState;
  updateState: (updater: (prev: AppState) => AppState) => void;
}

const ReflectionView: React.FC<Props> = ({ state, updateState }) => {
  const currentMonth = new Date().toLocaleString('default', { month: 'long' });
  const reflection = state.reflections[currentMonth] || {
    month: currentMonth,
    rating: 0,
    mood: '',
    glance: '',
    highlights: '',
    different: '',
    challenges: '',
    improvements: { doMore: '', doLess: '' },
    nextMonth: { start: '', continue: '', stop: '' }
  };

  const updateReflection = (field: string, value: any) => {
    updateState(prev => ({
      ...prev,
      reflections: {
        ...prev.reflections,
        [currentMonth]: { ...reflection, [field]: value }
      }
    }));
  };

  const updateSubfield = (parent: 'improvements' | 'nextMonth', field: string, value: string) => {
    updateState(prev => ({
      ...prev,
      reflections: {
        ...prev.reflections,
        [currentMonth]: { 
          ...reflection, 
          [parent]: { ...reflection[parent], [field]: value }
        }
      }
    }));
  };

  return (
    <div className="space-y-12 animate-in fade-in duration-500 pb-20">
      <header className="border-b-4 border-black pb-4 flex justify-between items-end">
        <div>
          <h1 className="text-4xl font-black uppercase tracking-tighter">{currentMonth} Reflection</h1>
          <p className="text-zinc-500 font-medium">Monthly evaluation and planning</p>
        </div>
        <div className="flex items-center gap-8">
           <div className="flex flex-col items-end">
              <span className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest mb-1">Mood</span>
              <input 
                dir="auto"
                placeholder="..." 
                className="bg-transparent border-b border-zinc-200 outline-none text-right font-medium focus:border-black"
                value={reflection.mood}
                onChange={e => updateReflection('mood', e.target.value)}
              />
           </div>
           <div className="flex flex-col items-end">
              <span className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest mb-1">Rating</span>
              <div className="flex gap-1">
                {[1, 2, 3, 4, 5].map(star => (
                  <button 
                    key={star} 
                    onClick={() => updateReflection('rating', star)}
                    className={`${reflection.rating >= star ? 'text-black' : 'text-zinc-200'} transition-colors`}
                  >
                    <Star size={18} fill={reflection.rating >= star ? 'currentColor' : 'none'} />
                  </button>
                ))}
              </div>
           </div>
        </div>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <ReflectionCard 
          title="The month at a glance" 
          value={reflection.glance} 
          onChange={v => updateReflection('glance', v)} 
          icon={TrendingUp} 
        />
        <ReflectionCard 
          title="Highlights of the month" 
          value={reflection.highlights} 
          onChange={v => updateReflection('highlights', v)} 
          icon={Smile} 
        />
        <ReflectionCard 
          title="How am I different?" 
          value={reflection.different} 
          onChange={v => updateReflection('different', v)} 
          icon={Lightbulb} 
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <ReflectionCard 
          title="Challenges" 
          value={reflection.challenges} 
          onChange={v => updateReflection('challenges', v)} 
          icon={AlertTriangle} 
          large
        />
        <div className="bg-white border border-zinc-200 rounded-2xl p-6 shadow-sm flex flex-col h-[300px]">
          <h4 className="text-sm font-bold uppercase tracking-widest mb-6 border-b border-zinc-100 pb-2">Improvements</h4>
          <div className="flex-1 flex flex-col gap-4">
            <div className="flex-1">
              <label className="text-[10px] font-bold text-zinc-400 uppercase">Do More Of</label>
              <textarea 
                dir="auto"
                className="w-full h-20 border-none focus:ring-0 text-zinc-600 text-sm resize-none bg-zinc-50 rounded-lg p-2 mt-1"
                value={reflection.improvements.doMore}
                onChange={e => updateSubfield('improvements', 'doMore', e.target.value)}
              />
            </div>
            <div className="flex-1">
              <label className="text-[10px] font-bold text-zinc-400 uppercase">Do Less Of</label>
              <textarea 
                dir="auto"
                className="w-full h-20 border-none focus:ring-0 text-zinc-600 text-sm resize-none bg-zinc-50 rounded-lg p-2 mt-1"
                value={reflection.improvements.doLess}
                onChange={e => updateSubfield('improvements', 'doLess', e.target.value)}
              />
            </div>
          </div>
        </div>
      </div>

      <section className="bg-black text-white rounded-3xl p-10">
        <h3 className="text-2xl font-black uppercase tracking-tighter mb-8">Planning for success next month</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
           <div className="space-y-4">
             <h5 className="text-xs font-bold uppercase tracking-widest text-zinc-500">To Start</h5>
             <textarea 
               dir="auto"
               className="w-full h-32 bg-zinc-900 border border-zinc-800 rounded-xl p-4 text-sm outline-none focus:border-zinc-400"
               value={reflection.nextMonth.start}
               onChange={e => updateSubfield('nextMonth', 'start', e.target.value)}
             />
           </div>
           <div className="space-y-4">
             <h5 className="text-xs font-bold uppercase tracking-widest text-zinc-500">To Continue</h5>
             <textarea 
               dir="auto"
               className="w-full h-32 bg-zinc-900 border border-zinc-800 rounded-xl p-4 text-sm outline-none focus:border-zinc-400"
               value={reflection.nextMonth.continue}
               onChange={e => updateSubfield('nextMonth', 'continue', e.target.value)}
             />
           </div>
           <div className="space-y-4">
             <h5 className="text-xs font-bold uppercase tracking-widest text-zinc-500">To Stop</h5>
             <textarea 
               dir="auto"
               className="w-full h-32 bg-zinc-900 border border-zinc-800 rounded-xl p-4 text-sm outline-none focus:border-zinc-400"
               value={reflection.nextMonth.stop}
               onChange={e => updateSubfield('nextMonth', 'stop', e.target.value)}
             />
           </div>
        </div>
      </section>
    </div>
  );
};

const ReflectionCard = ({ title, value, onChange, icon: Icon, large }: any) => (
  <div className={`bg-white border border-zinc-200 rounded-2xl p-6 shadow-sm flex flex-col ${large ? 'h-[300px]' : 'h-[250px]'}`}>
    <div className="flex items-center justify-between mb-4 border-b border-zinc-100 pb-2">
      <h4 className="text-sm font-bold uppercase tracking-widest">{title}</h4>
      <Icon size={16} className="text-zinc-300" />
    </div>
    <textarea 
      dir="auto"
      className="flex-1 w-full border-none focus:ring-0 text-zinc-600 text-sm resize-none no-scrollbar bg-transparent p-0"
      placeholder="Type your reflections..."
      value={value}
      onChange={e => onChange(e.target.value)}
    />
  </div>
);

export default ReflectionView;