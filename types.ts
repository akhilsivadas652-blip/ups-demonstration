
export interface SystemMetrics {
  solarVoltage: number;
  solarCurrent: number;
  solarPower: number;
  batteryLevel: number;
  batteryVoltage: number;
  batteryHealth: number;
  acInputVoltage: number;
  acInputStatus: 'Online' | 'Offline';
  loadPower: number;
  loadCurrent: number;
  inverterStatus: boolean;
  acLoadActive: boolean; // New: Master switch for AC Output
  temperature: number;
  lastUpdate: string;
  // Safety & Control
  systemMode: 'Auto' | 'Manual';
  prioritySource: 'Solar' | 'Grid' | 'Battery';
  relayFault: boolean;
  activeAlerts: AlertMessage[];
  // Scheduling
  nextScheduledTask?: {
    task: string;
    time: string;
  };
}

export interface AlertMessage {
  id: string;
  type: 'critical' | 'warning' | 'info';
  message: string;
  timestamp: string;
}

export interface WeatherData {
  condition: string;
  temp: number;
  humidity: number;
  cloudCover: number;
  prediction: string;
}

export interface Insight {
  title: string;
  description: string;
  type: 'info' | 'warning' | 'success';
}
