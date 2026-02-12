
import React from 'react';
import { TrendingUp, TrendingDown } from 'lucide-react';

interface MetricCardProps {
  label: string;
  value: string;
  subValue: string;
  icon: React.ReactNode;
  progress?: number;
  trend?: 'up' | 'down';
  color?: 'amber' | 'emerald' | 'sky' | 'indigo' | 'rose';
}

const MetricCard: React.FC<MetricCardProps> = ({ label, value, subValue, icon, progress, trend, color = 'indigo' }) => {
  return (
    <div className="bg-slate-900/50 border border-slate-800 rounded-3xl p-5 hover:border-slate-700 transition-all group backdrop-blur-sm">
      <div className="flex justify-between items-start mb-4">
        <div className="p-3 bg-slate-950 rounded-2xl group-hover:scale-110 transition-transform">
          {icon}
        </div>
        {trend && (
          <div className={`flex items-center gap-1 text-xs px-2 py-1 rounded-lg ${trend === 'up' ? 'text-emerald-400 bg-emerald-400/10' : 'text-rose-400 bg-rose-400/10'}`}>
            {trend === 'up' ? <TrendingUp size={12} /> : <TrendingDown size={12} />}
            {trend === 'up' ? '+5.2%' : '-2.1%'}
          </div>
        )}
      </div>
      <div>
        <p className="text-slate-500 text-sm mb-1">{label}</p>
        <h3 className="text-2xl font-bold text-white tracking-tight">{value}</h3>
        <p className="text-slate-400 text-xs font-mono mt-1">{subValue}</p>
      </div>
      
      {progress !== undefined && (
        <div className="mt-4">
          <div className="h-1.5 w-full bg-slate-800 rounded-full overflow-hidden">
            <div 
              className={`h-full transition-all duration-1000 ${progress < 20 ? 'bg-rose-500 shadow-[0_0_10px_rgba(244,63,94,0.5)]' : 'bg-emerald-500 shadow-[0_0_10px_rgba(16,185,129,0.5)]'}`}
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      )}
    </div>
  );
};

export default MetricCard;
