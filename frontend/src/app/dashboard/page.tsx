"use client";

import DashboardLayout from '@/components/DashboardLayout';
import { useQuery } from '@tanstack/react-query';
import api from '@/lib/axios';
import { Activity, ShieldAlert, AlertTriangle, Zap, Server, Clock } from 'lucide-react';
import { useEffect, useState } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

export default function DashboardPage() {
  const { data: stats, isLoading } = useQuery({
    queryKey: ['dashboard-stats'],
    queryFn: async () => {
      const res = await api.get('/data/stats');
      return res.data;
    },
    refetchInterval: 10000,
  });

  const [wsStats, setWsStats] = useState({ packets: 0, threats: 0 });
  const [trafficData, setTrafficData] = useState<{time: string, packets: number}[]>([]);

  useEffect(() => {
    // Initial fetch to fill traffic data
    const now = new Date();
    const initialData = Array.from({ length: 15 }).map((_, i) => ({
      time: new Date(now.getTime() - (14 - i) * 1000).toLocaleTimeString([], {minute: '2-digit', second:'2-digit'}),
      packets: Math.floor(Math.random() * 50) + 10
    }));
    setTrafficData(initialData);

    const wsUrl = process.env.NEXT_PUBLIC_WS_URL || 'ws://localhost:8000/ws';
    const ws = new WebSocket(wsUrl);
    
    ws.onmessage = (event) => {
      const data = JSON.parse(event.data);
      if (data.type === 'NEW_PACKET') {
        setWsStats(prev => ({ ...prev, packets: prev.packets + 1 }));
      } else if (data.type === 'NEW_THREAT') {
        setWsStats(prev => ({ ...prev, threats: prev.threats + 1 }));
      }
    };

    return () => ws.close();
  }, []);

  // Simulate live traffic chart
  useEffect(() => {
    const interval = setInterval(() => {
      setTrafficData(prev => {
        const newData = [...prev.slice(1)];
        newData.push({
          time: new Date().toLocaleTimeString([], {minute: '2-digit', second:'2-digit'}),
          packets: Math.floor(Math.random() * 100) + 20
        });
        return newData;
      });
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* KPI Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <StatCard title="Total Packets" value={stats?.total_packets + wsStats.packets || 0} icon={Activity} color="text-blue-500" />
          <StatCard title="Threats Detected" value={stats?.threats_detected + wsStats.threats || 0} icon={ShieldAlert} color="text-red-500" />
          <StatCard title="Critical Alerts" value={stats?.critical_alerts || 0} icon={AlertTriangle} color="text-orange-500" />
          <StatCard title="Active Connections" value={stats?.active_connections || 0} icon={Server} color="text-green-500" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Chart */}
          <div className="lg:col-span-2 bg-[#121212] border border-gray-800 rounded-xl p-6 shadow-lg">
            <h3 className="text-lg font-medium text-gray-200 mb-4">Live Network Traffic</h3>
            <div className="h-[300px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={trafficData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#333" />
                  <XAxis dataKey="time" stroke="#888" fontSize={12} />
                  <YAxis stroke="#888" fontSize={12} />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#1a1a1a', border: '1px solid #333' }}
                    itemStyle={{ color: '#fff' }}
                  />
                  <Line type="monotone" dataKey="packets" stroke="#3b82f6" strokeWidth={2} dot={false} isAnimationActive={false} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Additional Metrics */}
          <div className="space-y-6">
            <div className="bg-[#121212] border border-gray-800 rounded-xl p-6 shadow-lg">
              <h3 className="text-lg font-medium text-gray-200 mb-4">System Performance</h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between p-4 bg-[#1a1a1a] rounded-lg">
                  <div className="flex items-center text-gray-400">
                    <Zap className="w-5 h-5 mr-3 text-yellow-500" />
                    Detection Accuracy
                  </div>
                  <span className="text-xl font-bold text-white">{stats?.detection_accuracy || '0%'}</span>
                </div>
                <div className="flex items-center justify-between p-4 bg-[#1a1a1a] rounded-lg">
                  <div className="flex items-center text-gray-400">
                    <Clock className="w-5 h-5 mr-3 text-purple-500" />
                    Avg Response Time
                  </div>
                  <span className="text-xl font-bold text-white">{stats?.avg_response_time || '0ms'}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}

function StatCard({ title, value, icon: Icon, color }: { title: string, value: number | string, icon: any, color: string }) {
  return (
    <div className="bg-[#121212] border border-gray-800 rounded-xl p-6 shadow-lg relative overflow-hidden group hover:border-gray-700 transition-colors">
      <div className="absolute -right-4 -top-4 opacity-5 group-hover:opacity-10 transition-opacity">
        <Icon className="w-32 h-32" />
      </div>
      <div className="flex justify-between items-start">
        <div>
          <p className="text-sm font-medium text-gray-400">{title}</p>
          <p className="text-3xl font-bold text-white mt-2">{value.toLocaleString()}</p>
        </div>
        <div className={`p-3 rounded-lg bg-[#1a1a1a] ${color}`}>
          <Icon className="w-6 h-6" />
        </div>
      </div>
    </div>
  );
}
