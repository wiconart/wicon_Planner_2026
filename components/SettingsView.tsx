import React, { useState } from 'react';
import { AppState, AuthUser } from '../types';
import { User, Image as ImageIcon, Sun, Moon, Check, Upload, Save } from 'lucide-react';

interface Props {
  state: AppState;
  updateState: (updater: (prev: AppState) => AppState) => void;
}

const SettingsView: React.FC<Props> = ({ state, updateState }) => {
  const [name, setName] = useState(state.user?.name || '');
  const [success, setSuccess] = useState(false);

  const handleSaveName = () => {
    updateState(prev => ({
      ...prev,
      user: prev.user ? { ...prev.user, name } : null
    }));
    triggerSuccess();
  };

  const triggerSuccess = () => {
    setSuccess(true);
    setTimeout(() => setSuccess(false), 2000);
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64 = reader.result as string;
        updateState(prev => ({
          ...prev,
          user: prev.user ? { ...prev.user, profileImage: base64 } : null
        }));
        triggerSuccess();
      };
      reader.readAsDataURL(file);
    }
  };

  const toggleTheme = () => {
    updateState(prev => ({
      ...prev,
      theme: prev.theme === 'light' ? 'dark' : 'light'
    }));
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-500 pb-20">
      <header className="border-b-4 border-black dark:border-white pb-4">
        <h1 className="text-4xl font-black uppercase tracking-tighter">System Settings</h1>
        <p className="text-zinc-500 dark:text-zinc-400 font-medium">Personalize your business suite experience</p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Profile Section */}
        <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl p-8 shadow-sm space-y-8">
          <div className="flex items-center gap-3 border-b border-zinc-100 dark:border-zinc-800 pb-4">
            <User className="text-zinc-400" size={20} />
            <h2 className="text-xl font-bold">Profile Identity</h2>
          </div>

          <div className="space-y-6">
            <div className="flex flex-col items-center gap-4 p-6 bg-zinc-50 dark:bg-zinc-800/50 rounded-2xl border border-zinc-100 dark:border-zinc-800">
               <div className="relative group">
                 <div className="w-24 h-24 rounded-full bg-zinc-200 dark:bg-zinc-700 overflow-hidden border-2 border-white dark:border-zinc-800 shadow-lg">
                   {state.user?.profileImage ? (
                     <img src={state.user.profileImage} alt="Profile" className="w-full h-full object-cover" />
                   ) : (
                     <div className="w-full h-full flex items-center justify-center text-3xl font-black text-zinc-400">
                       {state.user?.name.charAt(0)}
                     </div>
                   )}
                 </div>
                 <label className="absolute inset-0 flex items-center justify-center bg-black/50 text-white rounded-full opacity-0 group-hover:opacity-100 cursor-pointer transition-opacity">
                    <Upload size={20} />
                    <input type="file" className="hidden" accept="image/*" onChange={handleImageUpload} />
                 </label>
               </div>
               <p className="text-[10px] font-black uppercase tracking-widest text-zinc-400">Change Profile Image</p>
            </div>

            <div className="space-y-2">
              <label className="text-[10px] font-black uppercase tracking-widest text-zinc-400 ml-1">Display Name</label>
              <div className="flex gap-2">
                <input 
                  type="text" 
                  value={name}
                  onChange={e => setName(e.target.value)}
                  className="flex-1 bg-zinc-50 dark:bg-zinc-800 border border-zinc-100 dark:border-zinc-700 rounded-xl px-4 py-3 outline-none focus:bg-white dark:focus:bg-zinc-800 focus:border-black dark:focus:border-white transition-all text-sm font-medium"
                  placeholder="Enter your name"
                />
                <button 
                  onClick={handleSaveName}
                  className="bg-black dark:bg-white text-white dark:text-black px-6 rounded-xl font-bold text-xs uppercase tracking-widest hover:scale-105 active:scale-95 transition-all flex items-center gap-2"
                >
                  <Save size={16} />
                  Save
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Preferences Section */}
        <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl p-8 shadow-sm space-y-8">
          <div className="flex items-center gap-3 border-b border-zinc-100 dark:border-zinc-800 pb-4">
            <Sun className="text-zinc-400" size={20} />
            <h2 className="text-xl font-bold">Preferences</h2>
          </div>

          <div className="space-y-6">
            <div className="p-6 bg-zinc-50 dark:bg-zinc-800/50 rounded-2xl border border-zinc-100 dark:border-zinc-800 flex items-center justify-between">
              <div>
                <h3 className="font-bold">Dark Mode</h3>
                <p className="text-[10px] text-zinc-500 font-medium uppercase tracking-widest mt-1">
                  Adjust UI for low-light environments
                </p>
              </div>
              <button 
                onClick={toggleTheme}
                className={`
                  relative w-14 h-7 rounded-full transition-colors duration-300 flex items-center px-1
                  ${state.theme === 'dark' ? 'bg-zinc-700' : 'bg-zinc-200'}
                `}
              >
                <div className={`
                  w-5 h-5 rounded-full shadow-md flex items-center justify-center transition-transform duration-300
                  ${state.theme === 'dark' ? 'translate-x-7 bg-white text-black' : 'translate-x-0 bg-black text-white'}
                `}>
                  {state.theme === 'dark' ? <Moon size={12} fill="currentColor" /> : <Sun size={12} fill="currentColor" />}
                </div>
              </button>
            </div>

            <div className="p-6 bg-zinc-50 dark:bg-zinc-800/50 rounded-2xl border border-zinc-100 dark:border-zinc-800">
               <h3 className="font-bold mb-2">System Version</h3>
               <div className="flex items-center justify-between">
                 <span className="text-[10px] text-zinc-400 font-black uppercase tracking-widest">Build 2026.04.1</span>
                 <span className="bg-emerald-50 text-emerald-600 dark:bg-emerald-900/20 dark:text-emerald-400 px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-widest">Up to Date</span>
               </div>
            </div>
          </div>
        </div>
      </div>

      {success && (
        <div className="fixed bottom-10 left-1/2 -translate-x-1/2 bg-black dark:bg-white text-white dark:text-black px-6 py-3 rounded-full shadow-2xl flex items-center gap-3 animate-in slide-in-from-bottom-4">
           <div className="bg-emerald-500 rounded-full p-1"><Check size={12} strokeWidth={4} /></div>
           <span className="text-xs font-bold uppercase tracking-widest">Changes Saved Successfully</span>
        </div>
      )}

      <footer className="pt-12 text-center">
        <p className="text-[10px] text-zinc-400 font-black uppercase tracking-[0.3em]">
          Wicon Performance Suite — Productivity Redefined
        </p>
      </footer>
    </div>
  );
};

export default SettingsView;