
import React from 'react';
import { Sparkles, RefreshCcw, Info, AlertTriangle, CheckCircle } from 'lucide-react';
import { Insight } from '../types';

interface AIInsightsProps {
  insights: Insight[];
  onRefresh: () => void;
  isLoading: boolean;
}

const AIInsights: React.FC<AIInsightsProps> = ({ insights, onRefresh, isLoading }) => {
  return (
    <div className="bg-gradient-to-br from-indigo-950/40 to-slate-900/50 border border-indigo-500/20 rounded-3xl p-6 backdrop-blur-sm relative overflow-hidden group">
      {/* Decorative gradient blur */}
      <div className="absolute -top-12 -right-12 w-32 h-32 bg-indigo-500/20 rounded-full blur-3xl group-hover:bg-indigo-500/30 transition-colors" />

      <div className="flex justify-between items-center mb-6">
        <h2 className="text-lg font-bold flex items-center gap-2">
          <Sparkles className="w-5 h-5 text-indigo-400" />
          AI Energy Advisor
        </h2>
        <button 
          onClick={onRefresh}
          disabled={isLoading}
          className="p-2 hover:bg-white/5 rounded-xl transition-colors disabled:opacity-50"
        >
          <RefreshCcw className={`w-4 h-4 text-slate-400 ${isLoading ? 'animate-spin' : ''}`} />
        </button>
      </div>

      <div className="space-y-4">
        {isLoading && insights.length === 0 ? (
          <div className="space-y-3">
            {[1, 2, 3].map(i => (
              <div key={i} className="h-16 bg-white/5 rounded-2xl animate-pulse" />
            ))}
          </div>
        ) : (
          insights.map((insight, idx) => (
            <div 
              key={idx} 
              className={`flex gap-3 p-3 rounded-2xl border transition-all hover:translate-x-1 ${
                insight.type === 'warning' ? 'bg-rose-500/5 border-rose-500/20' :
                insight.type === 'success' ? 'bg-emerald-500/5 border-emerald-500/20' :
                'bg-white/5 border-white/10'
              }`}
            >
              <div className="mt-1">
                {insight.type === 'warning' ? <AlertTriangle className="w-4 h-4 text-rose-400" /> :
                 insight.type === 'success' ? <CheckCircle className="w-4 h-4 text-emerald-400" /> :
                 <Info className="w-4 h-4 text-indigo-400" />}
              </div>
              <div>
                <h4 className="text-sm font-semibold text-white leading-tight">{insight.title}</h4>
                <p className="text-xs text-slate-400 mt-1">{insight.description}</p>
              </div>
            </div>
          ))
        )}
      </div>

      <div className="mt-6 pt-4 border-t border-white/5">
        <p className="text-[10px] text-slate-500 text-center italic">
          Powered by Gemini 3 Flash Intelligence
        </p>
      </div>
    </div>
  );
};

export default AIInsights;
