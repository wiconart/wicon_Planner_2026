import React from 'react';
import { AppState, DreamBoard } from '../types';
import { Plus, Trash2, GripVertical } from 'lucide-react';

interface Props {
  state: AppState;
  updateState: (updater: (prev: AppState) => AppState) => void;
}

const DreamBoardView: React.FC<Props> = ({ state, updateState }) => {
  const addDream = (category: keyof DreamBoard) => {
    updateState(prev => ({
      ...prev,
      dreams: {
        ...prev.dreams,
        [category]: [...(prev.dreams[category] || []), '']
      }
    }));
  };

  const removeDream = (category: keyof DreamBoard, index: number) => {
    updateState(prev => ({
      ...prev,
      dreams: {
        ...prev.dreams,
        [category]: prev.dreams[category].filter((_, i) => i !== index)
      }
    }));
  };

  const updateDream = (category: keyof DreamBoard, index: number, value: string) => {
    updateState(prev => {
      const newCategoryArray = [...prev.dreams[category]];
      newCategoryArray[index] = value;
      return {
        ...prev,
        dreams: {
          ...prev.dreams,
          [category]: newCategoryArray
        }
      };
    });
  };

  const categories: { id: keyof DreamBoard; title: string; desc: string }[] = [
    { id: 'lifeGoals', title: 'Life Goals', desc: 'Imagine your life and future. Dream big.' },
    { id: 'economics', title: 'Economics', desc: 'Money, income, business, profit.' },
    { id: 'things', title: 'Things', desc: 'List all things you want. Major or minor.' },
    { id: 'personalDevelopment', title: 'Personal Growth', desc: 'Learning, improving, and growing.' },
    { id: 'professional', title: 'Professional', desc: 'Your profession and career.' },
  ];

  return (
    <div className="space-y-8 animate-in slide-in-from-bottom-4 duration-500 pb-20">
      <header className="border-b-4 border-black pb-4 flex justify-between items-end">
        <div>
          <h1 className="text-4xl font-black uppercase tracking-tighter">My (Dream) Board</h1>
          <p className="text-zinc-500 font-medium tracking-tight">Visualize your 2026 aspirations</p>
        </div>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4">
        {categories.map((cat) => (
          <div key={cat.id} className="bg-white border border-zinc-200 rounded-2xl p-5 shadow-sm flex flex-col min-h-[500px] hover:border-zinc-300 transition-colors">
            <div className="mb-6">
              <h3 className="text-lg font-black uppercase tracking-tight text-zinc-900 border-b-2 border-zinc-100 pb-2 mb-2">
                {cat.title}
              </h3>
              <p className="text-[10px] text-zinc-400 font-medium leading-tight">
                {cat.desc}
              </p>
            </div>
            
            <div className="flex-1 space-y-3 overflow-y-auto no-scrollbar pb-4">
              {state.dreams[cat.id]?.map((dream, index) => (
                <div key={index} className="group relative bg-zinc-50 rounded-xl p-3 border border-transparent hover:border-zinc-200 hover:bg-white transition-all">
                  <div className="flex items-start gap-2">
                    <textarea
                      dir="auto"
                      className="flex-1 w-full border-none focus:ring-0 p-0 text-sm text-zinc-700 bg-transparent resize-none leading-relaxed min-h-[60px] no-scrollbar"
                      placeholder="Enter dream..."
                      value={dream}
                      onChange={(e) => updateDream(cat.id, index, e.target.value)}
                    />
                    <button 
                      onClick={() => removeDream(cat.id, index)}
                      className="opacity-0 group-hover:opacity-100 text-zinc-300 hover:text-red-500 transition-all p-1"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>
              ))}
              
              {(!state.dreams[cat.id] || state.dreams[cat.id].length === 0) && (
                <div className="h-32 flex flex-col items-center justify-center border-2 border-dashed border-zinc-100 rounded-2xl">
                   <p className="text-[10px] font-bold text-zinc-300 uppercase tracking-widest">Empty Space</p>
                </div>
              )}
            </div>

            <button 
              onClick={() => addDream(cat.id)}
              className="mt-4 w-full py-3 border-2 border-dashed border-zinc-200 rounded-xl text-zinc-400 hover:text-black hover:border-black hover:bg-zinc-50 transition-all flex items-center justify-center gap-2 group"
            >
              <Plus size={16} className="group-hover:scale-125 transition-transform" />
              <span className="text-[10px] font-black uppercase tracking-widest">Add Dream</span>
            </button>
          </div>
        ))}
      </div>

      <footer className="text-center py-8 bg-zinc-50 rounded-3xl border border-zinc-100">
        <p className="text-xs text-zinc-500 font-medium italic max-w-2xl mx-auto leading-relaxed px-6">
          "Understand that there's a difference between dreams and goals. 
          Use this board to capture every possibility, then select the most resonant to transform into your actionable goals."
        </p>
      </footer>
    </div>
  );
};

export default DreamBoardView;