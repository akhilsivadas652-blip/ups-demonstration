
import React from 'react';
import { Cpu, Power, ShieldCheck } from 'lucide-react';
import { SystemMetrics } from '../types';

interface HeaderProps {
  metrics: SystemMetrics;
}

const Header: React.FC<HeaderProps> = ({ metrics }) => {
  return (
    <header className="sticky top-0 z-50 bg-slate-950/80 backdrop-blur-md border-b border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="bg-indigo-600 p-2 rounded-xl shadow-lg shadow-indigo-500/20">
            <Cpu className="text-white w-6 h-6" />
          </div>
          <div>
            <h1 className="text-lg font-bold leading-none">SmartUPS Pro</h1>
            <span className="text-[10px] text-indigo-400 font-mono tracking-widest uppercase">Hybrid Solar-AC System</span>
          </div>
        </div>

        <div className="hidden md:flex items-center gap-6">
          <div className="flex items-center gap-2">
            <div className={`w-2 h-2 rounded-full animate-pulse ${metrics.inverterStatus ? 'bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.8)]' : 'bg-rose-500'}`} />
            <span className="text-sm font-medium text-slate-300">System Live</span>
          </div>
          <div className="h-6 w-px bg-slate-800" />
          <div className="flex items-center gap-2 text-slate-400">
            <ShieldCheck className="w-4 h-4" />
            <span className="text-xs">Security Active</span>
          </div>
          <div className="flex items-center gap-2 text-slate-400">
            <Power className="w-4 h-4 text-emerald-500" />
            <span className="text-xs font-mono">{metrics.lastUpdate}</span>
          </div>
        </div>

        <button className="md:hidden p-2 text-slate-400 hover:text-white transition-colors">
          <ShieldCheck className="w-6 h-6" />
        </button>
      </div>
    </header>
  );
};

export default Header;
