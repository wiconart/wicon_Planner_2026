import React, { useState } from 'react';
import { AppState, Goal, Milestone } from '../types';
import { Plus, Trash2, CheckCircle2 } from 'lucide-react';

interface Props {
  state: AppState;
  updateState: (updater: (prev: AppState) => AppState) => void;
}

const LIFE_AREAS = [
  'Financial', 'Professional', 'Mental', 'Emotional',
  'Health', 'Fitness', 'Spiritual', 'Educational',
  'Social', 'Recreational'
];

const RESOURCES = [
  'Time', 'Money', 'Energy', 'Education',
  'Expertise', 'Physical Space'
];

const GoalSettingView: React.FC<Props> = ({ state, updateState }) => {
  const [newGoal, setNewGoal] = useState<Partial<Goal>>({
    lifeAreas: [],
    resourcesNeeded: [],
    milestones: [],
    motivation: '',
    outcome: '',
    action: '',
    deadline: '',
    method: '',
    alignment: '',
    progressCriteria: ''
  });

  // Local extension for "Other" field management
  const [lifeAreaOther, setLifeAreaOther] = useState('');
  const [resourcesOther, setResourcesOther] = useState('');

  const addGoal = () => {
    if (!newGoal.action) return;
    
    const finalLifeAreas = [...(newGoal.lifeAreas || [])];
    if (lifeAreaOther) finalLifeAreas.push(`Other: ${lifeAreaOther}`);
    
    const finalResources = [...(newGoal.resourcesNeeded || [])];
    if (resourcesOther) finalResources.push(`Other: ${resourcesOther}`);

    const goal: Goal = {
      id: crypto.randomUUID(),
      deadline: newGoal.deadline || '',
      action: newGoal.action || '',
      method: newGoal.method || '',
      alignment: newGoal.alignment || '',
      progressCriteria: newGoal.progressCriteria || '',
      lifeAreas: finalLifeAreas,
      resourcesNeeded: finalResources,
      motivation: newGoal.motivation || '',
      outcome: newGoal.outcome || '',
      milestones: newGoal.milestones || []
    };
    
    updateState(prev => ({ ...prev, goals: [...prev.goals, goal] }));
    setNewGoal({ 
      lifeAreas: [], 
      resourcesNeeded: [], 
      milestones: [],
      motivation: '',
      outcome: '',
      action: '',
      deadline: '',
      method: '',
      alignment: '',
      progressCriteria: ''
    });
    setLifeAreaOther('');
    setResourcesOther('');
  };

  const removeGoal = (id: string) => {
    updateState(prev => ({ ...prev, goals: prev.goals.filter(g => g.id !== id) }));
  };

  const updateExistingGoal = (id: string, updates: Partial<Goal>) => {
    updateState(prev => ({
      ...prev,
      goals: prev.goals.map(g => g.id === id ? { ...g, ...updates } : g)
    }));
  };

  const toggleSelection = (field: 'lifeAreas' | 'resourcesNeeded', value: string) => {
    const current = newGoal[field] || [];
    const updated = current.includes(value) 
      ? current.filter(item => item !== value) 
      : [...current, value];
    setNewGoal({ ...newGoal, [field]: updated });
  };

  const addMilestoneToGoal = (goalId: string) => {
    const ms: Milestone = { id: crypto.randomUUID(), step: '', date: '' };
    updateState(prev => ({
      ...prev,
      goals: prev.goals.map(g => g.id === goalId ? { ...g, milestones: [...g.milestones, ms] } : g)
    }));
  };

  const updateExistingMilestone = (goalId: string, milestoneId: string, field: 'step' | 'date', val: string) => {
    updateState(prev => ({
      ...prev,
      goals: prev.goals.map(g => {
        if (g.id !== goalId) return g;
        return {
          ...g,
          milestones: g.milestones.map(m => m.id === milestoneId ? { ...m, [field]: val } : m)
        };
      })
    }));
  };

  const addMilestoneToNewGoal = () => {
    const ms: Milestone = { id: crypto.randomUUID(), step: '', date: '' };
    setNewGoal(prev => ({ ...prev, milestones: [...(prev.milestones || []), ms] }));
  };

  const updateNewMilestone = (id: string, field: 'step' | 'date', val: string) => {
    setNewGoal(prev => ({
      ...prev,
      milestones: prev.milestones?.map(m => m.id === id ? { ...m, [field]: val } : m)
    }));
  };

  return (
    <div className="space-y-8 pb-20">
      <header className="border-b-4 border-black pb-4">
        <h1 className="text-4xl font-black uppercase tracking-tighter">Goal Overview</h1>
      </header>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-8 items-start">
        {/* Left Column: Goal Creator */}
        <div className="bg-white border border-zinc-200 rounded-2xl p-6 shadow-sm sticky top-8 max-h-[90vh] overflow-y-auto no-scrollbar">
          <h2 className="text-2xl font-bold mb-6">Set a New SMART Goal</h2>
          
          <div className="space-y-6">
            {/* Primary Action Inputs - Sentence Style */}
            <div className="p-8 bg-[#f2f2f2] rounded-lg space-y-6">
              <div className="flex flex-wrap items-center gap-2 text-lg">
                <span className="font-bold text-black shrink-0">By</span>
                <input 
                  type="date" 
                  className="bg-transparent border-none focus:ring-0 outline-none p-0 flex-1 min-w-[150px] placeholder:text-zinc-400 text-zinc-600 font-medium"
                  onChange={e => setNewGoal({...newGoal, deadline: e.target.value})}
                  value={newGoal.deadline || ''}
                  placeholder="[specific deadline]"
                />
                <span className="font-medium text-black">,</span>
              </div>
              
              <div className="flex flex-wrap items-center gap-2 text-lg">
                <span className="font-bold text-black shrink-0">I will</span>
                <input 
                  dir="auto"
                  placeholder="[specific action or achievement]" 
                  className="bg-transparent border-none focus:ring-0 outline-none p-0 flex-1 min-w-[200px] placeholder:text-zinc-400 text-zinc-600 font-medium"
                  onChange={e => setNewGoal({...newGoal, action: e.target.value})}
                  value={newGoal.action || ''}
                />
              </div>
              
              <div className="flex flex-wrap items-center gap-2 text-lg">
                <span className="font-bold text-black shrink-0">by</span>
                <input 
                  dir="auto"
                  placeholder="[specific steps or methods]" 
                  className="bg-transparent border-none focus:ring-0 outline-none p-0 flex-1 min-w-[200px] placeholder:text-zinc-400 text-zinc-600 font-medium"
                  onChange={e => setNewGoal({...newGoal, method: e.target.value})}
                  value={newGoal.method || ''}
                />
                <span className="font-medium text-black">,</span>
              </div>
              
              <div className="flex flex-wrap items-center gap-2 text-lg">
                <span className="font-bold text-black shrink-0">aligning with</span>
                <input 
                  dir="auto"
                  placeholder="[relevance to larger dream]" 
                  className="bg-transparent border-none focus:ring-0 outline-none p-0 flex-1 min-w-[200px] placeholder:text-zinc-400 text-zinc-600 font-medium"
                  onChange={e => setNewGoal({...newGoal, alignment: e.target.value})}
                  value={newGoal.alignment || ''}
                />
              </div>
              
              <div className="flex flex-wrap items-center gap-2 text-lg">
                <span className="font-bold text-black shrink-0">and tracking progress through</span>
                <input 
                  dir="auto"
                  placeholder="[measurable criteria]" 
                  className="bg-transparent border-none focus:ring-0 outline-none p-0 flex-1 min-w-[200px] placeholder:text-zinc-400 text-zinc-600 font-medium"
                  onChange={e => setNewGoal({...newGoal, progressCriteria: e.target.value})}
                  value={newGoal.progressCriteria || ''}
                />
              </div>
            </div>

            {/* 4-Quadrant Design Section */}
            <div className="grid grid-cols-1 md:grid-cols-2 border border-zinc-200 rounded-xl overflow-hidden relative">
              {/* Divider lines */}
              <div className="absolute inset-0 pointer-events-none">
                <div className="w-px h-full bg-zinc-200 absolute left-1/2 top-0 hidden md:block"></div>
                <div className="h-px w-full bg-zinc-200 absolute top-1/2 left-0"></div>
              </div>

              {/* LIFE AREA - CHIP SELECTOR */}
              <div className="p-5 bg-[#fefefe] min-h-[300px] relative">
                <h3 className="text-xs font-black uppercase mb-4 tracking-widest text-zinc-900 border-b border-zinc-100 pb-2">Life Area:</h3>
                <div className="flex flex-wrap gap-2">
                  {LIFE_AREAS.map(area => (
                    <button
                      key={area}
                      onClick={() => toggleSelection('lifeAreas', area)}
                      className={`px-3 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-wider transition-all border ${
                        newGoal.lifeAreas?.includes(area)
                          ? 'bg-black text-white border-black shadow-md'
                          : 'bg-white text-zinc-500 border-zinc-200 hover:border-black hover:text-black'
                      }`}
                    >
                      {area}
                    </button>
                  ))}
                  <div className="w-full mt-2 pt-2 border-t border-zinc-50">
                    <p className="text-[10px] font-black uppercase text-zinc-300 mb-1">Other Area:</p>
                    <input 
                      className="w-full border-b border-zinc-100 border-dashed text-xs py-1 outline-none bg-transparent placeholder:text-zinc-200"
                      placeholder="Specify other..."
                      value={lifeAreaOther}
                      onChange={e => setLifeAreaOther(e.target.value)}
                    />
                  </div>
                </div>
              </div>

              {/* RESOURCES NEEDED - CHIP SELECTOR */}
              <div className="p-5 bg-[#fcfcfc] min-h-[300px]">
                <h3 className="text-xs font-black uppercase mb-4 tracking-widest text-zinc-900 border-b border-zinc-100 pb-2">Resources Needed:</h3>
                <div className="flex flex-wrap gap-2">
                  {RESOURCES.map(resource => (
                    <button
                      key={resource}
                      onClick={() => toggleSelection('resourcesNeeded', resource)}
                      className={`px-3 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-wider transition-all border ${
                        newGoal.resourcesNeeded?.includes(resource)
                          ? 'bg-black text-white border-black shadow-md'
                          : 'bg-white text-zinc-500 border-zinc-200 hover:border-black hover:text-black'
                      }`}
                    >
                      {resource}
                    </button>
                  ))}
                  <div className="w-full mt-2 pt-2 border-t border-zinc-50">
                    <p className="text-[10px] font-black uppercase text-zinc-300 mb-1">Other Resource:</p>
                    <input 
                      className="w-full border-b border-zinc-100 border-dashed text-xs py-1 outline-none bg-transparent placeholder:text-zinc-200"
                      placeholder="Specify other..."
                      value={resourcesOther}
                      onChange={e => setResourcesOther(e.target.value)}
                    />
                  </div>
                </div>
              </div>

              {/* MOTIVATION */}
              <div className="p-5 bg-[#fafafa] min-h-[200px]">
                <h3 className="text-xs font-black uppercase tracking-wider text-zinc-900 border-b border-zinc-100 pb-2">Motivation:</h3>
                <p className="text-[10px] text-zinc-400 my-2 italic">Why is this goal important?</p>
                <textarea 
                  dir="auto"
                  className="w-full h-32 bg-transparent border-none focus:ring-0 text-sm p-0 resize-none placeholder:text-zinc-300"
                  placeholder="Describe your deep why..."
                  value={newGoal.motivation}
                  onChange={e => setNewGoal({...newGoal, motivation: e.target.value})}
                />
              </div>

              {/* DESIRED OUTCOME */}
              <div className="p-5 bg-[#f9f9f9] min-h-[200px]">
                <h3 className="text-xs font-black uppercase tracking-wider text-zinc-900 border-b border-zinc-100 pb-2">Desired Outcome:</h3>
                <p className="text-[10px] text-zinc-400 my-2 italic">How will success be measured?</p>
                <textarea 
                  dir="auto"
                  className="w-full h-32 bg-transparent border-none focus:ring-0 text-sm p-0 resize-none placeholder:text-zinc-300"
                  placeholder="Define the metrics for success..."
                  value={newGoal.outcome}
                  onChange={e => setNewGoal({...newGoal, outcome: e.target.value})}
                />
              </div>
            </div>

            {/* Milestones Section */}
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-bold">Goal Milestones</h3>
                <button 
                  onClick={addMilestoneToNewGoal}
                  className="flex items-center gap-2 text-xs font-bold px-3 py-1.5 bg-black text-white rounded-lg hover:bg-zinc-800 transition-colors shadow-sm"
                >
                  <Plus size={14} /> Add Milestone
                </button>
              </div>
              
              <div className="space-y-3 max-h-[200px] overflow-y-auto pr-2 no-scrollbar border-t border-zinc-50 pt-4">
                {newGoal.milestones?.map((m, idx) => (
                  <div key={m.id} className="p-3 border border-zinc-100 rounded-xl flex gap-3 bg-zinc-50/50">
                    <span className="text-xs font-black text-zinc-300 mt-1">{idx + 1}</span>
                    <div className="flex-1 space-y-2">
                      <input 
                        dir="auto"
                        placeholder="Step description" 
                        className="w-full bg-transparent border-b border-zinc-100 text-sm outline-none"
                        value={m.step}
                        onChange={e => updateNewMilestone(m.id, 'step', e.target.value)}
                      />
                      <input 
                        type="date"
                        className="w-full bg-transparent text-[10px] text-zinc-400 outline-none"
                        value={m.date}
                        onChange={e => updateNewMilestone(m.id, 'date', e.target.value)}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-8 flex justify-end">
            <button 
              onClick={addGoal}
              className="w-full sm:w-auto px-8 py-3 bg-black text-white rounded-full font-bold hover:scale-105 transition-transform flex items-center justify-center gap-2 shadow-xl"
            >
              Create Goal <CheckCircle2 size={18} />
            </button>
          </div>
        </div>

        {/* Right Column: Existing Goals */}
        <div className="space-y-6">
          <div className="flex justify-between items-center">
            <h2 className="text-2xl font-bold">Your 2026 Commitments</h2>
            <span className="text-xs font-bold text-zinc-400 bg-zinc-100 px-2 py-1 rounded-md">
              {state.goals.length} Goals
            </span>
          </div>
          
          <div className="space-y-4">
            {state.goals.length > 0 ? state.goals.map(goal => (
              <div key={goal.id} className="bg-white border border-zinc-200 rounded-2xl p-6 shadow-sm group hover:border-zinc-300 transition-colors">
                <div className="flex justify-between items-start mb-4">
                  <div className="flex flex-wrap items-center gap-2">
                    {goal.lifeAreas.map(area => (
                      <span key={area} className="text-[9px] font-black uppercase text-white bg-black px-2 py-0.5 rounded">
                        {area}
                      </span>
                    ))}
                    <input 
                      type="date"
                      className="text-[10px] text-zinc-400 font-bold bg-transparent outline-none focus:text-black"
                      value={goal.deadline}
                      onChange={e => updateExistingGoal(goal.id, { deadline: e.target.value })}
                    />
                  </div>
                  <button onClick={() => removeGoal(goal.id)} className="text-zinc-200 hover:text-red-500 transition-colors p-1">
                    <Trash2 size={16} />
                  </button>
                </div>
                <input 
                  dir="auto"
                  className="w-full text-lg font-bold text-zinc-900 mb-2 leading-tight bg-transparent border-none p-0 focus:ring-0"
                  value={goal.action}
                  onChange={e => updateExistingGoal(goal.id, { action: e.target.value })}
                />
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4 border-t border-zinc-100 pt-4">
                  <div>
                    <h4 className="text-[10px] font-black uppercase text-zinc-400 mb-1">Motivation</h4>
                    <p className="text-xs text-zinc-600 line-clamp-3" dir="auto">{goal.motivation || 'N/A'}</p>
                  </div>
                  <div>
                    <h4 className="text-[10px] font-black uppercase text-zinc-400 mb-1">Desired Outcome</h4>
                    <p className="text-xs text-zinc-600 line-clamp-3" dir="auto">{goal.outcome || 'N/A'}</p>
                  </div>
                </div>
                
                <div className="space-y-2 border-t border-zinc-100 mt-4 pt-4">
                  <div className="flex items-center justify-between">
                    <p className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest">Milestones</p>
                    <button 
                      onClick={() => addMilestoneToGoal(goal.id)}
                      className="text-[10px] text-black font-bold hover:underline"
                    >
                      + Add Step
                    </button>
                  </div>
                  <div className="space-y-1">
                    {goal.milestones.map(m => (
                      <div key={m.id} className="flex items-center gap-2 group/ms">
                        <input 
                          dir="auto"
                          className="flex-1 text-xs text-zinc-600 bg-transparent border-none p-0 focus:ring-0"
                          value={m.step}
                          onChange={e => updateExistingMilestone(goal.id, m.id, 'step', e.target.value)}
                          placeholder="Step..."
                        />
                        <input 
                          type="date"
                          className="text-[10px] text-zinc-400 font-medium shrink-0 bg-transparent border-none p-0 focus:ring-0 text-right"
                          value={m.date}
                          onChange={e => updateExistingMilestone(goal.id, m.id, 'date', e.target.value)}
                        />
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )) : (
              <div className="py-20 text-center border-2 border-dashed border-zinc-100 rounded-3xl">
                <p className="text-zinc-300 font-medium">No goals committed yet.</p>
                <p className="text-[10px] text-zinc-400 mt-2 uppercase tracking-widest">Start by creating one on the left</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default GoalSettingView;