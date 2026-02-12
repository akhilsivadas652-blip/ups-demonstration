
import React, { useState, useEffect, useCallback } from 'react';
import { 
  Sun, 
  Battery, 
  Zap, 
  Activity, 
  CloudRain, 
  RefreshCw
} from 'lucide-react';
import { 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  AreaChart,
  Area
} from 'recharts';
import { SystemMetrics, WeatherData, Insight, AlertMessage } from './types';
import { getSmartInsights } from './services/gemini';

// Helper components
import Header from './components/Header';
import MetricCard from './components/MetricCard';
import PowerFlow from './components/PowerFlow';
import AIInsights from './components/AIInsights';
import ControlPanel from './components/ControlPanel';
import AlertsBanner from './components/AlertsBanner';

const initialMetrics: SystemMetrics = {
  solarVoltage: 18.5,
  solarCurrent: 4.2,
  solarPower: 77.7,
  batteryLevel: 85,
  batteryVoltage: 13.2,
  batteryHealth: 98,
  acInputVoltage: 230,
  acInputStatus: 'Online',
  loadPower: 120,
  loadCurrent: 0.52,
  inverterStatus: true,
  acLoadActive: true, // Master switch initially ON
  temperature: 32,
  lastUpdate: new Date().toLocaleTimeString(),
  systemMode: 'Auto',
  prioritySource: 'Solar',
  relayFault: false,
  activeAlerts: [],
  nextScheduledTask: { task: "Water Pump Cycle", time: "14:00" }
};

const initialWeather: WeatherData = {
  condition: 'Sunny',
  temp: 28,
  humidity: 45,
  cloudCover: 10,
  prediction: 'High solar output expected for next 4 hours'
};

const App: React.FC = () => {
  const [metrics, setMetrics] = useState<SystemMetrics>(initialMetrics);
  const [weather, setWeather] = useState<WeatherData>(initialWeather);
  const [insights, setInsights] = useState<Insight[]>([]);
  const [history, setHistory] = useState<any[]>([]);
  const [isLoadingInsights, setIsLoadingInsights] = useState(false);

  const detectAlerts = useCallback((m: SystemMetrics): AlertMessage[] => {
    const alerts: AlertMessage[] = [];
    const ts = new Date().toLocaleTimeString();

    if (m.batteryLevel < 15) alerts.push({ id: 'low-batt', type: 'critical', message: 'Low Battery Alert: Critical SoC reached', timestamp: ts });
    if (m.temperature > 48) alerts.push({ id: 'over-temp', type: 'critical', message: 'Battery Over-Temperature: Shutdown imminent', timestamp: ts });
    if (m.solarVoltage > 22) alerts.push({ id: 'ov-solar', type: 'warning', message: 'Over-Voltage: Solar Panel array peak exceeded', timestamp: ts });
    if (m.acInputStatus === 'Online' && m.acInputVoltage > 255) alerts.push({ id: 'ov-ac', type: 'critical', message: 'AC Over-Voltage: Grid unstable', timestamp: ts });
    if (m.loadPower > 450) alerts.push({ id: 'overload', type: 'critical', message: 'Overload Protection: Load exceeds capacity', timestamp: ts });
    if (m.acInputStatus === 'Offline' && !m.inverterStatus && m.acLoadActive) alerts.push({ id: 'no-source', type: 'critical', message: 'Source Failure: Output Active but no Grid or Inverter power', timestamp: ts });
    if (m.relayFault) alerts.push({ id: 'relay-err', type: 'critical', message: 'Relay Fault: Internal switching failure', timestamp: ts });
    if (!m.acLoadActive) alerts.push({ id: 'output-off', type: 'info', message: 'Output Disabled: Master AC Relay is open', timestamp: ts });

    return alerts;
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setMetrics(prev => {
        const time = new Date().toLocaleTimeString();
        const rand = Math.random();
        
        let nextSolar = Math.max(0, prev.solarPower + (rand - 0.5) * 15);
        let nextACVoltage = prev.acInputStatus === 'Online' ? 230 + (rand - 0.5) * 10 : 0;
        
        // Determine if AC Output can actually deliver power
        const hasPowerSource = prev.acInputStatus === 'Online' || prev.inverterStatus;
        let nextLoad = (prev.acLoadActive && hasPowerSource) 
          ? Math.max(10, prev.loadPower + (rand - 0.5) * 20) 
          : 0;
        
        let nextInverter = prev.inverterStatus;
        let nextBatteryTemp = prev.temperature + (nextLoad > 300 ? 0.1 : -0.05);

        // Emergency protections (Auto override even in Manual for hardware safety)
        if (prev.batteryLevel < 10 || nextLoad > 550 || nextBatteryTemp > 50) {
          nextInverter = false;
        }

        let nextPriority = prev.prioritySource;
        if (prev.systemMode === 'Auto') {
          if (nextSolar > 120) nextPriority = 'Solar';
          else if (prev.acInputStatus === 'Online') nextPriority = 'Grid';
          else nextPriority = 'Battery';
        }

        const newMetrics: SystemMetrics = {
          ...prev,
          solarPower: nextSolar,
          solarVoltage: nextSolar > 5 ? 18 + (rand - 0.5) * 2 : 0,
          loadPower: nextLoad,
          acInputVoltage: nextACVoltage,
          temperature: nextBatteryTemp,
          batteryLevel: Math.min(100, Math.max(0, prev.batteryLevel + (nextSolar > (nextLoad * 0.8) ? 0.08 : -0.1))),
          prioritySource: nextPriority,
          inverterStatus: nextInverter,
          lastUpdate: time,
          activeAlerts: [] 
        };

        newMetrics.activeAlerts = detectAlerts(newMetrics);

        setHistory(h => [...h.slice(-19), { 
          time, 
          solar: parseFloat(newMetrics.solarPower.toFixed(1)), 
          load: parseFloat(newMetrics.loadPower.toFixed(1)),
          battery: parseFloat(newMetrics.batteryLevel.toFixed(1))
        }]);

        return newMetrics;
      });
    }, 3000);

    return () => clearInterval(interval);
  }, [detectAlerts]);

  const fetchAIInsights = useCallback(async () => {
    setIsLoadingInsights(true);
    const data = await getSmartInsights(metrics, weather);
    setInsights(data);
    setIsLoadingInsights(false);
  }, [metrics, weather]);

  useEffect(() => {
    fetchAIInsights();
  }, []);

  return (
    <div className="min-h-screen pb-12">
      <Header metrics={metrics} />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-6">
        <AlertsBanner alerts={metrics.activeAlerts} />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <MetricCard 
            label="Solar Generation" 
            value={`${metrics.solarPower.toFixed(1)} W`} 
            subValue={`${metrics.solarVoltage.toFixed(1)} V DC`}
            icon={<Sun className="text-amber-400" />}
            trend={metrics.solarPower > 50 ? 'up' : 'down'}
          />
          <MetricCard 
            label="Battery State" 
            value={`${metrics.batteryLevel.toFixed(1)} %`} 
            subValue={`${metrics.temperature.toFixed(1)} °C`}
            icon={<Battery className={metrics.batteryLevel > 20 ? "text-emerald-400" : "text-rose-500"} />}
            progress={metrics.batteryLevel}
          />
          <MetricCard 
            label="AC Output Load" 
            value={`${metrics.loadPower.toFixed(1)} W`} 
            subValue={metrics.acLoadActive ? (metrics.loadPower > 0 ? 'Flowing' : 'No Source') : 'Relay Open'}
            icon={<Zap className={metrics.acLoadActive && metrics.loadPower > 0 ? "text-sky-400" : "text-slate-500"} />}
            color="sky"
          />
          <MetricCard 
            label="Grid Supply" 
            value={metrics.acInputStatus} 
            subValue={`${metrics.acInputVoltage.toFixed(0)} V AC`}
            icon={<Activity className={metrics.acInputStatus === 'Online' ? "text-emerald-400" : "text-slate-500"} />}
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          <div className="lg:col-span-2 bg-slate-900/50 border border-slate-800 rounded-3xl p-6 backdrop-blur-sm shadow-xl">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-bold flex items-center gap-2">
                <RefreshCw className="w-5 h-5 text-indigo-400" />
                Live Power Flow
              </h2>
              <div className="flex gap-2">
                 <div className="text-[10px] font-mono text-emerald-400 bg-emerald-500/10 px-2 py-1 rounded border border-emerald-500/20">
                   MODE: {metrics.systemMode}
                 </div>
                 <div className="text-[10px] font-mono text-sky-400 bg-sky-500/10 px-2 py-1 rounded border border-sky-500/20">
                   PRIMARY: {metrics.prioritySource}
                 </div>
              </div>
            </div>
            <PowerFlow metrics={metrics} />
          </div>
          
          <div className="flex flex-col gap-6">
            <AIInsights 
              insights={insights} 
              onRefresh={fetchAIInsights} 
              isLoading={isLoadingInsights} 
            />
            <div className="bg-slate-900/50 border border-slate-800 rounded-3xl p-6 backdrop-blur-sm">
              <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
                <CloudRain className="w-5 h-5 text-sky-400" />
                Environmental Sensor
              </h3>
              <div className="space-y-4">
                <div className="flex justify-between items-center text-sm">
                  <span className="text-slate-400">Panel Surface Temp</span>
                  <span className="font-semibold text-orange-400">{weather.temp + 5}°C</span>
                </div>
                <div className="flex justify-between items-center text-sm">
                  <span className="text-slate-400">Humidity (RH)</span>
                  <span className="font-semibold text-sky-400">{weather.humidity}%</span>
                </div>
                <div className="p-3 bg-slate-950/50 rounded-xl border border-slate-800 text-xs text-slate-300">
                  <span className="text-indigo-400 font-bold block mb-1">STC Prediction</span>
                  {weather.prediction}
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 bg-slate-900/50 border border-slate-800 rounded-3xl p-6 backdrop-blur-sm">
            <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
              <Activity className="w-5 h-5 text-rose-400" />
              Efficiency Analytics
            </h2>
            <div className="h-72 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={history}>
                  <defs>
                    <linearGradient id="colorSolar" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#f59e0b" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#f59e0b" stopOpacity={0}/>
                    </linearGradient>
                    <linearGradient id="colorLoad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#38bdf8" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#38bdf8" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
                  <XAxis dataKey="time" stroke="#64748b" fontSize={10} hide />
                  <YAxis stroke="#64748b" fontSize={10} axisLine={false} tickLine={false} />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#0f172a', border: '1px solid #1e293b', borderRadius: '12px' }}
                    itemStyle={{ fontSize: '12px' }}
                  />
                  <Area type="monotone" dataKey="solar" stroke="#f59e0b" fillOpacity={1} fill="url(#colorSolar)" name="Solar (W)" />
                  <Area type="monotone" dataKey="load" stroke="#38bdf8" fillOpacity={1} fill="url(#colorLoad)" name="Load (W)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          <ControlPanel 
            metrics={metrics} 
            onUpdate={(update) => setMetrics(m => ({ ...m, ...update }))}
          />
        </div>
      </main>
    </div>
  );
};

export default App;
