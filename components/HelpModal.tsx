import React from 'react';
import { X, BookOpen, Target, Calendar, Clock, BarChart, Lightbulb } from 'lucide-react';

interface Props {
  onClose: () => void;
}

const HelpModal: React.FC<Props> = ({ onClose }) => {
  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 animate-in fade-in duration-300">
      <div className="bg-white dark:bg-zinc-900 w-full max-w-4xl max-h-[90vh] rounded-3xl shadow-2xl overflow-hidden flex flex-col relative animate-in zoom-in-95 duration-300">
        {/* Header */}
        <div className="p-6 border-b border-zinc-100 dark:border-zinc-800 flex items-center justify-between bg-zinc-50 dark:bg-zinc-950">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-black dark:bg-white text-white dark:text-black rounded-xl">
              <BookOpen size={20} />
            </div>
            <div>
              <h2 className="text-xl font-black uppercase tracking-tighter">Performance Management System</h2>
              <p className="text-[10px] font-black uppercase tracking-widest text-zinc-400">User Guide & Strategic Analysis</p>
            </div>
          </div>
          <button 
            onClick={onClose}
            className="p-2 hover:bg-zinc-200 dark:hover:bg-zinc-800 rounded-full transition-colors text-zinc-400 hover:text-black dark:hover:text-white"
          >
            <X size={24} />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-8 no-scrollbar space-y-12">
          {/* Intro */}
          <section className="bg-zinc-50 dark:bg-zinc-800/50 p-6 rounded-2xl border border-zinc-100 dark:border-zinc-800">
            <p className="text-lg font-medium leading-relaxed italic text-zinc-700 dark:text-zinc-300">
              "This tool is not merely a calendar; it is an integrated Performance Management System that combines long-term strategic planning with precise daily execution."
            </p>
          </section>

          {/* Section I */}
          <section className="space-y-6">
            <h3 className="text-2xl font-black uppercase tracking-tighter border-b-2 border-zinc-100 dark:border-zinc-800 pb-2">I. General Structure & Design Philosophy</h3>
            <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
              The planner adopts a <span className="font-bold text-black dark:text-white">"Funnel Approach"</span>, starting from a broad vision (Dreams) and narrowing gradually down to hourly specific daily tasks, interspersed with checkpoints for review and evaluation.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {[
                { title: 'Foundation Phase', desc: 'Vision & Goals (Dream Board and Goal Overview).' },
                { title: 'Strategic Planning', desc: 'Annual roadmap and Yearly view.' },
                { title: 'Tactical Planning', desc: 'Monthly & Weekly distribution with Habit Tracking.' },
                { title: 'Operational Execution', desc: 'Daily "Timebox" system and Priority Matrix.' },
                { title: 'Feedback Loop', desc: 'Monthly evaluation and Reflection checkpoints.' },
              ].map((item, i) => (
                <div key={i} className="flex gap-4 items-start p-4 bg-white dark:bg-zinc-950 border border-zinc-100 dark:border-zinc-800 rounded-xl shadow-sm">
                  <div className="font-black text-zinc-200 dark:text-zinc-800 text-3xl">0{i+1}</div>
                  <div>
                    <h4 className="font-bold text-sm uppercase tracking-tight">{item.title}</h4>
                    <p className="text-xs text-zinc-500 mt-1">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Section II */}
          <section className="space-y-8">
            <h3 className="text-2xl font-black uppercase tracking-tighter border-b-2 border-zinc-100 dark:border-zinc-800 pb-2">II. Step-by-Step Guide</h3>
            
            <div className="space-y-12">
              <div className="space-y-4">
                <div className="flex items-center gap-2 text-zinc-900 dark:text-white">
                  <Lightbulb size={20} className="text-amber-500" />
                  <h4 className="font-black uppercase tracking-widest text-sm">1. The Launch Phase</h4>
                </div>
                <div className="pl-7 space-y-4 text-sm text-zinc-600 dark:text-zinc-400">
                  <p><span className="font-bold text-black dark:text-white">Dream Board:</span> Categorize aspirations into Economics, Personal Growth, etc. Place no restrictions; offload all desires.</p>
                  <p><span className="font-bold text-black dark:text-white">Goal Overview:</span> Select top 5 dreams and use the <span className="font-black">SMART</span> framework (Specific, Measurable, Achievable, Relevant, Time-bound).</p>
                </div>
              </div>

              <div className="space-y-4">
                <div className="flex items-center gap-2 text-zinc-900 dark:text-white">
                  <Calendar size={20} className="text-blue-500" />
                  <h4 className="font-black uppercase tracking-widest text-sm">2. Annual Planning</h4>
                </div>
                <div className="pl-7 space-y-4 text-sm text-zinc-600 dark:text-zinc-400">
                  <p><span className="font-bold text-black dark:text-white">Yearly View:</span> Bird's-eye view to distribute projects across the year to prevent bottlenecks.</p>
                </div>
              </div>

              <div className="space-y-4">
                <div className="flex items-center gap-2 text-zinc-900 dark:text-white">
                  <Clock size={20} className="text-emerald-500" />
                  <h4 className="font-black uppercase tracking-widest text-sm">3. The Daily Engine (Timeboxing)</h4>
                </div>
                <div className="pl-7 space-y-4 text-sm text-zinc-600 dark:text-zinc-400">
                  <p><span className="font-bold text-black dark:text-white">Priority Matrix:</span> Based on Eisenhower (Urgent vs Important). "Schedule" (Important/Not Urgent) is the <span className="italic">Success Box</span>.</p>
                  <p><span className="font-bold text-black dark:text-white">Timebox:</span> Map tasks to specific hours to prevent procrastination and add realism.</p>
                </div>
              </div>
            </div>
          </section>

          {/* Section III */}
          <section className="bg-black text-white p-8 rounded-3xl">
            <h3 className="text-2xl font-black uppercase tracking-tighter border-b border-zinc-800 pb-4 mb-6">III. Relationships & Flow</h3>
            <div className="space-y-6">
              {[
                { label: 'Source', val: 'Write "Fitness" on Dream Board.' },
                { label: 'Conversion', val: 'Turn it into SMART: "Lose 10kg by Dec".' },
                { label: 'Distribution', val: 'Mark gym attendance in Yearly Planner.' },
                { label: 'Segmentation', val: 'Assign gym days in Weekly Planner.' },
                { label: 'Execution', val: 'Block 7:00 PM in Daily Timebox.' },
                { label: 'Evaluation', val: 'Review progress in Month Reflection.' },
              ].map((step, i) => (
                <div key={i} className="flex gap-4 items-center group">
                  <div className="w-8 h-8 rounded-full border border-zinc-700 flex items-center justify-center text-xs font-black shrink-0 group-hover:bg-white group-hover:text-black transition-colors">
                    {i+1}
                  </div>
                  <div className="flex-1">
                    <span className="text-[10px] font-black uppercase tracking-widest text-zinc-500 mr-2">{step.label}:</span>
                    <span className="text-sm font-medium">{step.val}</span>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Section IV */}
          <section className="space-y-6">
            <h3 className="text-2xl font-black uppercase tracking-tighter border-b-2 border-zinc-100 dark:border-zinc-800 pb-2">IV. Expert Tips</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {[
                { icon: Clock, title: 'Respect Timeboxing', text: 'Tasks not scheduled often don\'t get done. Treat appointments with yourself seriously.' },
                { icon: Target, title: 'Power of the Matrix', text: 'Daily filter: Avoid spending too much time in "Urgent but Not Important" tasks.' },
                { icon: BarChart, title: 'Don\'t Skip Reviews', text: 'Monthly reviews are your opportunity for course correction before it\'s too late.' },
                { icon: Lightbulb, title: 'Flexibility', text: 'Use the "Brain Dump" for surprises; decide when to deal with them using the Matrix.' },
              ].map((tip, i) => (
                <div key={i} className="p-5 border border-zinc-100 dark:border-zinc-800 rounded-2xl flex flex-col gap-3">
                  <tip.icon size={20} className="text-zinc-400" />
                  <h4 className="font-bold text-sm uppercase tracking-tight">{tip.title}</h4>
                  <p className="text-xs text-zinc-500 leading-relaxed">{tip.text}</p>
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* Footer */}
        <div className="p-6 bg-zinc-50 dark:bg-zinc-950 border-t border-zinc-100 dark:border-zinc-800 text-center">
          <p className="text-[10px] font-black uppercase tracking-[0.4em] text-zinc-400">Wicon Performance Suite — Efficiency Through Design</p>
        </div>
      </div>
    </div>
  );
};

export default HelpModal;