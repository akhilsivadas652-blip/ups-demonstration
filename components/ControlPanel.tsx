
import React from 'react';
import { Power, Settings, Zap, Clock, ListChecks, ShieldCheck, ToggleLeft } from 'lucide-react';
import { SystemMetrics } from '../types';

interface ControlPanelProps {
  metrics: SystemMetrics;
  onUpdate: (update: Partial<SystemMetrics>) => void;
}

const ControlPanel: React.FC<ControlPanelProps> = ({ metrics, onUpdate }) => {
  return (
    <div className="bg-slate-900/50 border border-slate-800 rounded-3xl p-6 backdrop-blur-sm overflow-hidden relative shadow-lg">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-bold flex items-center gap-2 text-slate-100">
          <Settings className="w-5 h-5 text-slate-400" />
          System Control
        </h2>
        <div className="flex items-center gap-2 bg-slate-950 px-3 py-1 rounded-full border border-slate-800">
          <Clock className="w-3 h-3 text-indigo-400" />
          <span className="text-[10px] font-mono text-slate-400">RTC SYNCED</span>
        </div>
      </div>

      <div className="space-y-6">
        {/* MODE TOGGLE */}
        <div className="bg-slate-950/80 p-1 rounded-xl border border-slate-800 flex gap-1 mb-2">
          <button 
            onClick={() => onUpdate({ systemMode: 'Auto' })}
            className={`flex-1 py-2 text-xs font-bold rounded-lg transition-all ${metrics.systemMode === 'Auto' ? 'bg-indigo-600 text-white shadow-lg' : 'text-slate-500 hover:text-slate-300'}`}
          >
            AUTO / ONLINE
          </button>
          <button 
            onClick={() => onUpdate({ systemMode: 'Manual' })}
            className={`flex-1 py-2 text-xs font-bold rounded-lg transition-all ${metrics.systemMode === 'Manual' ? 'bg-slate-700 text-white shadow-lg' : 'text-slate-500 hover:text-slate-300'}`}
          >
            MANUAL MODE
          </button>
        </div>

        <div className="grid grid-cols-1 gap-4">
          {/* AC MASTER OUTPUT SWITCH */}
          <div className={`p-4 rounded-2xl border transition-all ${metrics.acLoadActive ? 'bg-indigo-950/20 border-indigo-500/40' : 'bg-slate-950 border-slate-800'}`}>
            <div className="flex justify-between items-center mb-3">
              <div>
                <h3 className="text-xs font-bold text-slate-300 flex items-center gap-2">
                  <Zap className={`w-3 h-3 ${metrics.acLoadActive ? 'text-sky-400' : 'text-slate-600'}`} />
                  AC MASTER OUTPUT
                </h3>
                <span className={`text-[10px] font-mono ${metrics.acLoadActive ? 'text-emerald-400' : 'text-slate-500'}`}>
                  {metrics.acLoadActive ? 'LOAD CONNECTED' : 'SYSTEM ISOLATED'}
                </span>
              </div>
              <button
                disabled={metrics.systemMode === 'Auto'}
                onClick={() => onUpdate({ acLoadActive: !metrics.acLoadActive })}
                className={`w-12 h-6 rounded-full relative transition-all ${metrics.systemMode === 'Auto' ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'} ${metrics.acLoadActive ? 'bg-emerald-600' : 'bg-slate-700'}`}
              >
                <div className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-all ${metrics.acLoadActive ? 'left-7' : 'left-1'}`} />
              </button>
            </div>
            {metrics.systemMode === 'Auto' && (
              <div className="flex items-center gap-1.5 px-2 py-1 bg-indigo-500/10 rounded border border-indigo-500/20">
                <ShieldCheck className="w-3 h-3 text-indigo-400" />
                <span className="text-[9px] text-indigo-400 uppercase font-bold tracking-tight">AI Controlled • Bypass Safety Active</span>
              </div>
            )}
          </div>

          {/* INVERTER SWITCH */}
          <div className={`p-4 rounded-2xl border transition-all ${metrics.inverterStatus ? 'bg-emerald-950/20 border-emerald-500/40' : 'bg-slate-950 border-slate-800'}`}>
            <div className="flex justify-between items-center mb-3">
              <div>
                <h3 className="text-xs font-bold text-slate-300 flex items-center gap-2">
                  <Power className={`w-3 h-3 ${metrics.inverterStatus ? 'text-emerald-400' : 'text-slate-600'}`} />
                  DC-AC INVERTER
                </h3>
                <span className={`text-[10px] font-mono ${metrics.inverterStatus ? 'text-emerald-400' : 'text-slate-500'}`}>
                  {metrics.inverterStatus ? 'CONVERSION ACTIVE' : 'INVERTER STANDBY'}
                </span>
              </div>
              <button
                disabled={metrics.systemMode === 'Auto'}
                onClick={() => onUpdate({ inverterStatus: !metrics.inverterStatus })}
                className={`w-12 h-6 rounded-full relative transition-all ${metrics.systemMode === 'Auto' ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'} ${metrics.inverterStatus ? 'bg-emerald-600' : 'bg-slate-700'}`}
              >
                <div className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-all ${metrics.inverterStatus ? 'left-7' : 'left-1'}`} />
              </button>
            </div>
            <div className="flex justify-between items-center px-2 py-1 bg-slate-900 rounded border border-slate-800">
               <span className="text-[9px] text-slate-500 uppercase font-bold">Inverter Temp</span>
               <span className="text-[9px] font-mono text-slate-400">{metrics.temperature.toFixed(1)}°C</span>
            </div>
          </div>
        </div>

        {/* PRIORITY SELECTION */}
        <div>
          <label className="text-[10px] uppercase tracking-wider text-slate-500 font-bold mb-2 block">Priority Hierarchy</label>
          <div className="flex gap-2">
            {['Solar', 'Grid', 'Battery'].map((p) => (
              <button
                key={p}
                disabled={metrics.systemMode === 'Auto'}
                onClick={() => onUpdate({ prioritySource: p as any })}
                className={`flex-1 py-1.5 rounded-lg text-[10px] font-bold border transition-all ${
                  metrics.prioritySource === p 
                    ? 'bg-indigo-600/20 border-indigo-500 text-indigo-400' 
                    : 'bg-slate-950 border-slate-800 text-slate-600 grayscale opacity-50'
                }`}
              >
                {p}
              </button>
            ))}
          </div>
        </div>

        <div className="bg-slate-950/50 rounded-2xl p-4 border border-slate-800">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-xs font-bold text-slate-400 flex items-center gap-2">
              <ListChecks className="w-3.5 h-3.5" />
              Smart Scheduler
            </h3>
            <span className="text-[9px] bg-emerald-500/10 text-emerald-500 px-2 py-0.5 rounded border border-emerald-500/20 uppercase font-bold">Active</span>
          </div>
          <div className="flex justify-between items-center text-[11px] p-2 bg-slate-900/50 rounded-lg border border-slate-800">
            <span className="text-slate-300 font-medium">{metrics.nextScheduledTask?.task}</span>
            <span className="text-indigo-400 font-mono">{metrics.nextScheduledTask?.time}</span>
          </div>
        </div>

        <div className="mt-4 pt-4 border-t border-slate-800">
           <div className="flex items-center justify-between text-[10px] text-slate-500 mb-2 font-bold uppercase">
             <span>Hardware Health Check</span>
             <span className={metrics.relayFault ? "text-rose-500" : "text-emerald-500"}>
               {metrics.relayFault ? "RELAY_ERR" : "OPERATIONAL"}
             </span>
           </div>
           <div className="h-1 w-full bg-slate-800 rounded-full overflow-hidden">
             <div className={`h-full transition-all duration-1000 ${metrics.relayFault ? 'w-[40%] bg-rose-500' : 'w-full bg-emerald-500 shadow-[0_0_10px_rgba(16,185,129,0.3)]'}`} />
           </div>
        </div>
      </div>
    </div>
  );
};

export default ControlPanel;
