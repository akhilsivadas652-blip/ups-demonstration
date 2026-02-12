
import { GoogleGenAI, Type } from "@google/genai";
import { SystemMetrics, WeatherData } from "../types";

export const getSmartInsights = async (metrics: SystemMetrics, weather: WeatherData) => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
  
  const prompt = `
    As a Senior Energy Systems Engineer, analyze the following real-time data from a Hybrid Solar-AC UPS system:
    
    SYSTEM METRICS:
    - Solar Voltage: ${metrics.solarVoltage}V
    - Solar Power: ${metrics.solarPower}W
    - Battery: ${metrics.batteryLevel}% (Health: ${metrics.batteryHealth}%)
    - AC Input: ${metrics.acInputStatus}
    - Current Load: ${metrics.loadPower}W
    - Inverter: ${metrics.inverterStatus ? 'ON' : 'OFF'}
    
    WEATHER CONTEXT:
    - Current: ${weather.condition}, ${weather.temp}°C
    - Cloud Cover: ${weather.cloudCover}%
    
    Provide 3 actionable insights for the user in a JSON format.
    Focus on: efficiency improvements, battery longevity, and cost saving (Solar vs Grid usage).
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              title: { type: Type.STRING },
              description: { type: Type.STRING },
              type: { type: Type.STRING, enum: ['info', 'warning', 'success'] }
            },
            required: ['title', 'description', 'type']
          }
        }
      }
    });

    return JSON.parse(response.text || "[]");
  } catch (error) {
    console.error("Gemini Error:", error);
    return [
      {
        title: "Manual Recommendation",
        description: metrics.solarPower > 200 ? "Solar production is high. Consider turning off heavy AC loads." : "Solar production is low. Ensure AC backup is connected.",
        type: "info"
      }
    ];
  }
};
