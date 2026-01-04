import React from 'react';
import { Search, Bell, ChevronDown } from 'lucide-react';

export const TopBar = () => {
  return (
    <header className="h-16 px-8 flex items-center justify-between bg-slate-950/50 backdrop-blur-md border-b border-slate-800/50 sticky top-0 z-10">
      {/* Search */}
      <div className="flex-1 max-w-xl">
        <div className="relative group">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-indigo-400 transition-colors" size={18} />
          <input 
            type="text" 
            placeholder="Search clients, cases, or messages..." 
            className="w-full bg-slate-900/50 border border-slate-700/50 rounded-full py-2 pl-10 pr-4 text-sm text-slate-200 focus:outline-none focus:border-indigo-500/50 focus:ring-1 focus:ring-indigo-500/50 placeholder:text-slate-600 transition-all"
          />
        </div>
      </div>

      {/* Right Actions */}
      <div className="flex items-center gap-6">
        {/* Status Toggle */}
        <div className="flex items-center gap-2 px-3 py-1.5 bg-slate-900/50 border border-slate-700/50 rounded-full cursor-pointer hover:bg-slate-800/50 transition-colors">
          <div className="w-2 h-2 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.5)]"></div>
          <span className="text-xs font-medium text-slate-300">Online</span>
          <ChevronDown size={14} className="text-slate-500" />
        </div>

        {/* Notifications */}
        <button className="relative text-slate-400 hover:text-indigo-400 transition-colors">
          <Bell size={20} strokeWidth={1.5} />
          <span className="absolute top-0 right-0 w-2 h-2 bg-indigo-500 rounded-full border-2 border-slate-950"></span>
        </button>

        {/* Profile */}
        <div className="flex items-center gap-3 cursor-pointer pl-4 border-l border-slate-800/50">
          <div className="text-right hidden sm:block">
            <p className="text-sm font-medium text-slate-200">Dr. Ricardo</p>
            <p className="text-xs text-slate-500">Sócio Sênior</p>
          </div>
          <div className="w-9 h-9 rounded-full bg-gradient-to-tr from-indigo-500 to-purple-500 p-[2px]">
            <img 
              src="https://ui-avatars.com/api/?name=Ricardo+M&background=0f172a&color=fff" 
              alt="Profile" 
              className="w-full h-full rounded-full border-2 border-slate-950"
            />
          </div>
        </div>
      </div>
    </header>
  );
};
