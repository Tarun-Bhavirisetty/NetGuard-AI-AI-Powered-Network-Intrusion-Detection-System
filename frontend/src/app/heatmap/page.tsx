"use client";

import DashboardLayout from '@/components/DashboardLayout';
import { ResponsiveContainer, ScatterChart, Scatter, XAxis, YAxis, ZAxis, Tooltip as RechartsTooltip, CartesianGrid } from 'recharts';

const heatmapData = [
  { hour: '00:00', day: 'Mon', severity: 1, value: 5 },
  { hour: '04:00', day: 'Mon', severity: 2, value: 10 },
  { hour: '08:00', day: 'Mon', severity: 1, value: 3 },
  { hour: '12:00', day: 'Mon', severity: 3, value: 45 },
  { hour: '16:00', day: 'Mon', severity: 4, value: 80 },
  { hour: '20:00', day: 'Mon', severity: 2, value: 15 },
  
  { hour: '00:00', day: 'Tue', severity: 1, value: 2 },
  { hour: '04:00', day: 'Tue', severity: 1, value: 4 },
  { hour: '08:00', day: 'Tue', severity: 2, value: 12 },
  { hour: '12:00', day: 'Tue', severity: 1, value: 8 },
  { hour: '16:00', day: 'Tue', severity: 3, value: 50 },
  { hour: '20:00', day: 'Tue', severity: 1, value: 5 },
];

export default function HeatmapPage() {
  const getFillColor = (severity: number) => {
    switch (severity) {
      case 4: return '#ef4444'; // Red (Critical)
      case 3: return '#f97316'; // Orange (High)
      case 2: return '#eab308'; // Yellow (Medium)
      default: return '#3b82f6'; // Blue (Low)
    }
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-white">Threat Heatmap</h1>
          <p className="text-gray-400 mt-1">Visualize attack intensity across time and severity.</p>
        </div>

        <div className="bg-[#121212] border border-gray-800 rounded-xl p-6 shadow-lg">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-lg font-medium text-gray-200">Weekly Activity Concentration</h3>
            <div className="flex space-x-4 text-xs">
              <div className="flex items-center"><div className="w-3 h-3 rounded-full bg-blue-500 mr-2"></div>Low</div>
              <div className="flex items-center"><div className="w-3 h-3 rounded-full bg-yellow-500 mr-2"></div>Medium</div>
              <div className="flex items-center"><div className="w-3 h-3 rounded-full bg-orange-500 mr-2"></div>High</div>
              <div className="flex items-center"><div className="w-3 h-3 rounded-full bg-red-500 mr-2"></div>Critical</div>
            </div>
          </div>
          
          <div className="h-96 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <ScatterChart margin={{ top: 20, right: 20, bottom: 20, left: 20 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#333" />
                <XAxis type="category" dataKey="hour" name="Time" stroke="#888" />
                <YAxis type="category" dataKey="day" name="Day" stroke="#888" />
                <ZAxis type="number" dataKey="value" range={[50, 400]} name="Volume" />
                <RechartsTooltip cursor={{ strokeDasharray: '3 3' }} contentStyle={{ backgroundColor: '#1a1a1a', border: '1px solid #333' }} />
                
                {/* We map different severities to different scatters to color them */}
                {[1, 2, 3, 4].map(sev => (
                  <Scatter 
                    key={sev}
                    name={`Severity ${sev}`} 
                    data={heatmapData.filter(d => d.severity === sev)} 
                    fill={getFillColor(sev)} 
                    opacity={0.8}
                  />
                ))}
              </ScatterChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
