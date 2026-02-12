
import React from 'react';
import { AlertTriangle, Info, BellRing } from 'lucide-react';
import { AlertMessage } from '../types';

interface AlertsBannerProps {
  alerts: AlertMessage[];
}

const AlertsBanner: React.FC<AlertsBannerProps> = ({ alerts }) => {
  if (alerts.length === 0) return null;

  return (
    <div className="mb-6 space-y-2">
      {alerts.map((alert) => (
        <div 
          key={alert.id}
          className={`flex items-center justify-between p-3 rounded-2xl border animate-in fade-in slide-in-from-top-4 duration-300 ${
            alert.type === 'critical' 
              ? 'bg-rose-500/10 border-rose-500/30 text-rose-400' 
              : 'bg-amber-500/10 border-amber-500/30 text-amber-400'
          }`}
        >
          <div className="flex items-center gap-3">
            {alert.type === 'critical' ? (
              <AlertTriangle className="w-5 h-5 animate-pulse" />
            ) : (
              <BellRing className="w-5 h-5" />
            )}
            <span className="text-sm font-medium">{alert.message}</span>
          </div>
          <span className="text-[10px] font-mono opacity-60">{alert.timestamp}</span>
        </div>
      ))}
    </div>
  );
};

export default AlertsBanner;
