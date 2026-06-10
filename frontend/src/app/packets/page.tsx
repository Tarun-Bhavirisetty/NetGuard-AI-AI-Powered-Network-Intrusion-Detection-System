"use client";

import DashboardLayout from '@/components/DashboardLayout';
import { useQuery } from '@tanstack/react-query';
import api from '@/lib/axios';

interface Packet {
  id: number;
  src_ip: string;
  dst_ip: string;
  protocol: string;
  src_port: number;
  dst_port: number;
  packet_size: number;
  timestamp: string;
}

export default function PacketsPage() {
  const { data: packets, isLoading } = useQuery<Packet[]>({
    queryKey: ['packets'],
    queryFn: async () => {
      const res = await api.get('/data/packets');
      return res.data;
    },
    refetchInterval: 5000,
  });

  return (
    <DashboardLayout>
      <div className="bg-[#121212] border border-gray-800 rounded-xl overflow-hidden shadow-lg">
        <div className="px-6 py-4 border-b border-gray-800 bg-[#1a1a1a] flex justify-between items-center">
          <h2 className="text-lg font-medium text-white">Recent Network Packets</h2>
          <span className="text-sm text-gray-400">Auto-refreshing</span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm text-gray-300">
            <thead className="text-xs uppercase bg-[#0a0a0a] text-gray-400 border-b border-gray-800">
              <tr>
                <th className="px-6 py-4 font-semibold">Timestamp</th>
                <th className="px-6 py-4 font-semibold">Source</th>
                <th className="px-6 py-4 font-semibold">Destination</th>
                <th className="px-6 py-4 font-semibold">Protocol</th>
                <th className="px-6 py-4 font-semibold">Size</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-800">
              {isLoading ? (
                <tr><td colSpan={5} className="px-6 py-8 text-center text-gray-500">Loading packets...</td></tr>
              ) : packets?.length === 0 ? (
                <tr><td colSpan={5} className="px-6 py-8 text-center text-gray-500">No packets captured yet.</td></tr>
              ) : (
                packets?.map((packet) => (
                  <tr key={packet.id} className="hover:bg-[#1a1a1a]/50 transition-colors">
                    <td className="px-6 py-4 whitespace-nowrap">{new Date(packet.timestamp).toLocaleString()}</td>
                    <td className="px-6 py-4 font-mono text-blue-400">{packet.src_ip}:{packet.src_port}</td>
                    <td className="px-6 py-4 font-mono text-green-400">{packet.dst_ip}:{packet.dst_port}</td>
                    <td className="px-6 py-4">
                      <span className="px-2 py-1 rounded-md text-xs font-medium bg-gray-800 text-gray-300 border border-gray-700">
                        {packet.protocol}
                      </span>
                    </td>
                    <td className="px-6 py-4">{packet.packet_size} bytes</td>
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
