"use client";

import DashboardLayout from '@/components/DashboardLayout';
import { 
  PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, CartesianGrid, 
  Tooltip as RechartsTooltip, ResponsiveContainer, Legend, LineChart, Line, AreaChart, Area
} from 'recharts';
import { Activity, ShieldAlert, BarChart3 } from 'lucide-react';

// Mock Data Models
const threatTrendData = [
  { time: '00:00', threats: 12 },
  { time: '04:00', threats: 25 },
  { time: '08:00', threats: 45 },
  { time: '12:00', threats: 80 },
  { time: '16:00', threats: 65 },
  { time: '20:00', threats: 30 },
];

const attackTypesData = [
  { name: 'Port Scan', value: 400 },
  { name: 'DoS', value: 300 },
  { name: 'Brute Force', value: 200 },
  { name: 'Suspicious Burst', value: 100 },
];

const severityData = [
  { name: 'Critical', value: 45 },
  { name: 'High', value: 80 },
  { name: 'Medium', value: 150 },
  { name: 'Low', value: 300 },
];

const protocolData = [
  { name: 'TCP', value: 850 },
  { name: 'UDP', value: 420 },
  { name: 'ICMP', value: 180 },
  { name: 'DNS', value: 250 },
];

const targetHostsData = [
  { host: '10.0.0.10 (DB)', hits: 450 },
  { host: '10.0.0.20 (Web)', hits: 320 },
  { host: '10.0.0.5 (Gateway)', hits: 280 },
  { host: '10.0.0.50 (User)', hits: 150 },
];

const sourceIPsData = [
  { ip: '185.23.44.11', requests: 1250 },
  { ip: '45.33.22.1', requests: 980 },
  { ip: '103.44.55.2', requests: 650 },
  { ip: '192.168.1.100', requests: 400 },
];

// Color Palettes
const COLORS_ATTACK = ['#ef4444', '#f97316', '#eab308', '#3b82f6'];
const COLORS_SEVERITY = ['#991b1b', '#ef4444', '#f59e0b', '#3b82f6'];
const COLORS_PROTOCOL = ['#8b5cf6', '#ec4899', '#14b8a6', '#f97316'];

export default function AnalyticsPage() {
  return (
    <DashboardLayout>
      <div className="space-y-6 max-w-7xl mx-auto pb-8">
        <div>
          <h1 className="text-2xl font-bold text-white flex items-center">
            <BarChart3 className="mr-3 w-8 h-8 text-blue-500" />
            Security Analytics
          </h1>
          <p className="text-gray-400 mt-1">Comprehensive analysis of network traffic, threat vectors, and system vulnerabilities.</p>
        </div>

        {/* Top Row: Trends */}
        <div className="bg-[#121212] border border-gray-800 rounded-xl p-6 shadow-lg">
          <h3 className="text-lg font-medium text-gray-200 mb-6 flex items-center">
            <Activity className="mr-2 w-5 h-5 text-gray-400" /> Threat Detection Trend (24h)
          </h3>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={threatTrendData}>
                <defs>
                  <linearGradient id="colorThreats" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#ef4444" stopOpacity={0.8}/>
                    <stop offset="95%" stopColor="#ef4444" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#333" vertical={false} />
                <XAxis dataKey="time" stroke="#888" />
                <YAxis stroke="#888" />
                <RechartsTooltip contentStyle={{ backgroundColor: '#1a1a1a', border: '1px solid #333' }} />
                <Area type="monotone" dataKey="threats" stroke="#ef4444" fillOpacity={1} fill="url(#colorThreats)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Middle Row: Distributions */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-[#121212] border border-gray-800 rounded-xl p-6 shadow-lg">
            <h3 className="text-lg font-medium text-gray-200 mb-6 text-center">Attack Distribution</h3>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={attackTypesData}
                    cx="50%" cy="50%" innerRadius={60} outerRadius={80} paddingAngle={5} dataKey="value"
                  >
                    {attackTypesData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS_ATTACK[index % COLORS_ATTACK.length]} />
                    ))}
                  </Pie>
                  <RechartsTooltip contentStyle={{ backgroundColor: '#1a1a1a', border: '1px solid #333' }} />
                  <Legend verticalAlign="bottom" height={36}/>
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="bg-[#121212] border border-gray-800 rounded-xl p-6 shadow-lg">
            <h3 className="text-lg font-medium text-gray-200 mb-6 text-center">Severity Breakdown</h3>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={severityData}
                    cx="50%" cy="50%" innerRadius={60} outerRadius={80} paddingAngle={5} dataKey="value"
                  >
                    {severityData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS_SEVERITY[index % COLORS_SEVERITY.length]} />
                    ))}
                  </Pie>
                  <RechartsTooltip contentStyle={{ backgroundColor: '#1a1a1a', border: '1px solid #333' }} />
                  <Legend verticalAlign="bottom" height={36}/>
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="bg-[#121212] border border-gray-800 rounded-xl p-6 shadow-lg">
            <h3 className="text-lg font-medium text-gray-200 mb-6 text-center">Protocol Distribution</h3>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={protocolData}
                    cx="50%" cy="50%" innerRadius={60} outerRadius={80} paddingAngle={5} dataKey="value"
                  >
                    {protocolData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS_PROTOCOL[index % COLORS_PROTOCOL.length]} />
                    ))}
                  </Pie>
                  <RechartsTooltip contentStyle={{ backgroundColor: '#1a1a1a', border: '1px solid #333' }} />
                  <Legend verticalAlign="bottom" height={36}/>
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* Bottom Row: Targets and Sources */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-[#121212] border border-gray-800 rounded-xl p-6 shadow-lg">
            <h3 className="text-lg font-medium text-gray-200 mb-6 flex items-center">
              <ShieldAlert className="mr-2 w-5 h-5 text-gray-400" /> Most Targeted Hosts
            </h3>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={targetHostsData} layout="vertical" margin={{ left: 50 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#333" horizontal={false} />
                  <XAxis type="number" stroke="#888" />
                  <YAxis dataKey="host" type="category" stroke="#888" width={100} tick={{fontSize: 12}} />
                  <RechartsTooltip contentStyle={{ backgroundColor: '#1a1a1a', border: '1px solid #333' }} />
                  <Bar dataKey="hits" fill="#8b5cf6" radius={[0, 4, 4, 0]} barSize={20} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="bg-[#121212] border border-gray-800 rounded-xl p-6 shadow-lg">
            <h3 className="text-lg font-medium text-gray-200 mb-6 flex items-center">
              <ShieldAlert className="mr-2 w-5 h-5 text-gray-400" /> Top Threat Source IPs
            </h3>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={sourceIPsData} layout="vertical" margin={{ left: 50 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#333" horizontal={false} />
                  <XAxis type="number" stroke="#888" />
                  <YAxis dataKey="ip" type="category" stroke="#888" width={100} tick={{fontSize: 12}} />
                  <RechartsTooltip contentStyle={{ backgroundColor: '#1a1a1a', border: '1px solid #333' }} />
                  <Bar dataKey="requests" fill="#ef4444" radius={[0, 4, 4, 0]} barSize={20} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
