
import React from 'react';
import { Sun, Battery, Zap, Building2, Home } from 'lucide-react';
import { SystemMetrics } from '../types';

interface PowerFlowProps {
  metrics: SystemMetrics;
}

const PowerFlow: React.FC<PowerFlowProps> = ({ metrics }) => {
  const isCharging = metrics.solarPower > 20 || metrics.acInputStatus === 'Online';
  const isActiveLoad = metrics.acLoadActive && (metrics.inverterStatus || metrics.acInputStatus === 'Online');

  return (
    <div className="relative h-64 flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(#1e293b_1px,transparent_1px)] [background-size:20px_20px] [mask-image:radial-gradient(ellipse_50%_50%_at_50%_50%,#000_70%,transparent_100%)] opacity-20" />

      <svg className="absolute inset-0 w-full h-full pointer-events-none">
        <defs>
          <filter id="glow">
            <feGaussianBlur stdDeviation="2.5" result="coloredBlur"/>
            <feMerge>
              <feMergeNode in="coloredBlur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>
        </defs>
        
        {/* Solar to UPS */}
        <path d="M 150 120 L 350 120" stroke="#1e293b" strokeWidth="4" fill="none" />
        {metrics.solarPower > 10 && (
          <path d="M 150 120 L 350 120" stroke="#f59e0b" strokeWidth="2" fill="none" filter="url(#glow)">
            <animate attributeName="stroke-dasharray" from="0, 200" to="200, 0" dur="2s" repeatCount="indefinite" />
          </path>
        )}

        {/* AC to UPS */}
        <path d="M 350 50 L 350 120" stroke="#1e293b" strokeWidth="4" fill="none" />
        {metrics.acInputStatus === 'Online' && (
          <path d="M 350 50 L 350 120" stroke="#10b981" strokeWidth="2" fill="none" filter="url(#glow)">
            <animate attributeName="stroke-dasharray" from="0, 70" to="70, 0" dur="2s" repeatCount="indefinite" />
          </path>
        )}

        {/* UPS to Battery */}
        <path d="M 350 120 L 350 200" stroke="#1e293b" strokeWidth="4" fill="none" />
        {isCharging && (
          <path d="M 350 120 L 350 200" stroke="#3b82f6" strokeWidth="2" fill="none" filter="url(#glow)">
            <animate attributeName="stroke-dasharray" from="0, 80" to="80, 0" dur="1.5s" repeatCount="indefinite" />
          </path>
        )}

        {/* UPS to Load */}
        <path d="M 350 120 L 550 120" stroke="#1e293b" strokeWidth="4" fill="none" />
        {isActiveLoad && (
          <path d="M 350 120 L 550 120" stroke="#38bdf8" strokeWidth="2" fill="none" filter="url(#glow)">
            <animate attributeName="stroke-dasharray" from="0, 200" to="200, 0" dur="2s" repeatCount="indefinite" />
          </path>
        )}
      </svg>

      <div className="absolute left-[80px] top-[100px] flex flex-col items-center">
        <div className="bg-amber-950/40 border border-amber-500/50 p-3 rounded-full text-amber-500 mb-2">
          <Sun size={24} />
        </div>
        <span className="text-[10px] text-slate-400 uppercase font-mono">Solar Array</span>
      </div>

      <div className="absolute left-[330px] top-[20px] flex flex-col items-center">
        <div className="bg-emerald-950/40 border border-emerald-500/50 p-2 rounded-lg text-emerald-500 mb-1">
          <Building2 size={20} />
        </div>
        <span className="text-[10px] text-slate-400 uppercase font-mono">Grid</span>
      </div>

      <div className="absolute left-[315px] top-[95px] w-[70px] h-[50px] bg-slate-950 border-2 border-slate-700 rounded-xl flex items-center justify-center shadow-xl z-10">
        <Zap className="text-indigo-400 animate-pulse" size={24} />
      </div>
      <span className="absolute left-[335px] top-[150px] text-[10px] text-indigo-400 font-bold uppercase font-mono">Hybrid UPS</span>

      <div className="absolute left-[330px] top-[210px] flex flex-col items-center">
        <div className="bg-sky-950/40 border border-sky-500/50 p-2 rounded-lg text-sky-500 mb-1">
          <Battery size={20} />
        </div>
        <span className="text-[10px] text-slate-400 uppercase font-mono">Storage</span>
      </div>

      <div className="absolute left-[550px] top-[100px] flex flex-col items-center">
        <div className={`p-3 rounded-full mb-2 transition-all ${isActiveLoad ? 'bg-indigo-950/40 border-indigo-500/50 text-indigo-500' : 'bg-slate-900 border-slate-800 text-slate-700 grayscale'}`}>
          <Home size={24} />
        </div>
        <span className="text-[10px] text-slate-400 uppercase font-mono">Load Center</span>
      </div>
    </div>
  );
};

export default PowerFlow;
