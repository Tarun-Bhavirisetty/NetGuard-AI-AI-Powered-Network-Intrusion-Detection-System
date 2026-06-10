"use client";

import DashboardLayout from '@/components/DashboardLayout';
import { useQuery } from '@tanstack/react-query';
import api from '@/lib/axios';

interface Alert {
  id: number;
  title: string;
  description: string;
  status: string;
  created_at: string;
}

export default function AlertsPage() {
  const { data: alerts, isLoading } = useQuery<Alert[]>({
    queryKey: ['alerts'],
    queryFn: async () => {
      const res = await api.get('/data/alerts');
      return res.data;
    },
    refetchInterval: 5000,
  });

  return (
    <DashboardLayout>
      <div className="bg-[#121212] border border-gray-800 rounded-xl overflow-hidden shadow-lg">
        <div className="px-6 py-4 border-b border-gray-800 bg-[#1a1a1a] flex justify-between items-center">
          <h2 className="text-lg font-medium text-white">System Alerts</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm text-gray-300">
            <thead className="text-xs uppercase bg-[#0a0a0a] text-gray-400 border-b border-gray-800">
              <tr>
                <th className="px-6 py-4 font-semibold">Time</th>
                <th className="px-6 py-4 font-semibold">Title</th>
                <th className="px-6 py-4 font-semibold">Description</th>
                <th className="px-6 py-4 font-semibold">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-800">
              {isLoading ? (
                <tr><td colSpan={4} className="px-6 py-8 text-center text-gray-500">Loading alerts...</td></tr>
              ) : alerts?.length === 0 ? (
                <tr><td colSpan={4} className="px-6 py-8 text-center text-gray-500">No alerts found.</td></tr>
              ) : (
                alerts?.map((alert) => (
                  <tr key={alert.id} className="hover:bg-[#1a1a1a]/50 transition-colors">
                    <td className="px-6 py-4 whitespace-nowrap">{new Date(alert.created_at).toLocaleString()}</td>
                    <td className="px-6 py-4 font-medium text-red-400">{alert.title}</td>
                    <td className="px-6 py-4 text-gray-400 max-w-md truncate" title={alert.description}>{alert.description}</td>
                    <td className="px-6 py-4">
                      <span className="px-2 py-1 rounded-md text-xs font-medium bg-gray-800 text-gray-300 border border-gray-700">
                        {alert.status}
                      </span>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </DashboardLayout>
  );
}
