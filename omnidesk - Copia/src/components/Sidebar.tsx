import React from 'react';
import { NavLink } from 'react-router-dom';
import { 
  LayoutDashboard, 
  MessageSquare, 
  Users, 
  Bot, 
  BarChart2, 
  Settings,
  LogOut 
} from 'lucide-react';
import clsx from 'clsx';

const SidebarItem = ({ to, icon: Icon, label, disabled = false }: { to: string; icon: any; label: string, disabled?: boolean }) => (
  <NavLink
    to={to}
    className={({ isActive }) =>
      clsx(
        "flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group relative",
        isActive 
          ? "bg-indigo-600 text-white shadow-lg shadow-indigo-500/30" 
          : "text-slate-400 hover:bg-slate-800 hover:text-indigo-400",
        disabled && "opacity-50 cursor-not-allowed pointer-events-none"
      )
    }
  >
    <Icon size={20} strokeWidth={1.5} />
    <span className="font-medium text-sm hidden lg:block">{label}</span>
    
    {/* Tooltip for small screens */}
    <div className="absolute left-14 bg-slate-800 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 lg:hidden pointer-events-none transition-opacity whitespace-nowrap border border-slate-700 z-50">
      {label}
    </div>
  </NavLink>
);

export const Sidebar = () => {
  return (
    <aside className="h-screen w-20 lg:w-64 bg-slate-950 border-r border-slate-800/50 flex flex-col p-4 z-20 transition-all duration-300">
      {/* Logo */}
      <div className="flex items-center gap-3 px-2 mb-8 mt-2">
        <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-indigo-500 to-emerald-500 flex items-center justify-center shrink-0 shadow-lg shadow-indigo-500/20">
          <span className="text-white font-bold text-lg">O</span>
        </div>
        <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-400 hidden lg:block">
          OmniDesk
        </span>
      </div>

      {/* Navigation */}
      <nav className="flex-1 space-y-2">
        <SidebarItem to="/kanban" icon={LayoutDashboard} label="Kanban Pipeline" />
        <SidebarItem to="/chat" icon={MessageSquare} label="Super Chat" />
        <SidebarItem to="/contacts" icon={Users} label="Contacts" disabled />
        <SidebarItem to="/automations" icon={Bot} label="Automations (AI)" disabled />
        <SidebarItem to="/insights" icon={BarChart2} label="Insights" disabled />
      </nav>

      {/* Bottom Actions */}
      <div className="pt-4 border-t border-slate-800/50 space-y-2">
        <SidebarItem to="/settings" icon={Settings} label="Settings" />
        <button className="w-full flex items-center gap-3 px-4 py-3 text-slate-400 hover:text-red-400 hover:bg-red-500/10 rounded-xl transition-colors">
          <LogOut size={20} strokeWidth={1.5} />
          <span className="font-medium text-sm hidden lg:block">Logout</span>
        </button>
      </div>
    </aside>
  );
};
