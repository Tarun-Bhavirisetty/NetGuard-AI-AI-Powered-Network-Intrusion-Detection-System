"use client";

import DashboardLayout from '@/components/DashboardLayout';
import { useQuery } from '@tanstack/react-query';
import api from '@/lib/axios';
import Link from 'next/link';

interface Threat {
  id: number;
  threat_type: string;
  severity: string;
  confidence_score: number;
  created_at: string;
}

export default function ThreatsPage() {
  const { data: threats, isLoading } = useQuery<Threat[]>({
    queryKey: ['threats'],
    queryFn: async () => {
      const res = await api.get('/data/threats');
      return res.data;
    },
    refetchInterval: 5000,
  });

  const getSeverityBadge = (severity: string) => {
    switch (severity) {
      case 'Critical': return 'bg-red-900/50 text-red-400 border-red-700';
      case 'High': return 'bg-orange-900/50 text-orange-400 border-orange-700';
      case 'Medium': return 'bg-yellow-900/50 text-yellow-400 border-yellow-700';
      default: return 'bg-blue-900/50 text-blue-400 border-blue-700';
    }
  };

  return (
    <DashboardLayout>
      <div className="bg-[#121212] border border-gray-800 rounded-xl overflow-hidden shadow-lg">
        <div className="px-6 py-4 border-b border-gray-800 bg-[#1a1a1a] flex justify-between items-center">
          <h2 className="text-lg font-medium text-white">Detected Threats Log</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm text-gray-300">
            <thead className="text-xs uppercase bg-[#0a0a0a] text-gray-400 border-b border-gray-800">
              <tr>
                <th className="px-6 py-4 font-semibold">Time</th>
                <th className="px-6 py-4 font-semibold">Threat Type</th>
                <th className="px-6 py-4 font-semibold">Severity</th>
                <th className="px-6 py-4 font-semibold">Confidence</th>
                <th className="px-6 py-4 font-semibold">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-800">
              {isLoading ? (
                <tr><td colSpan={5} className="px-6 py-8 text-center text-gray-500">Loading threats...</td></tr>
              ) : threats?.length === 0 ? (
                <tr><td colSpan={5} className="px-6 py-8 text-center text-gray-500">No threats detected. System secure.</td></tr>
              ) : (
                threats?.map((threat) => (
                  <tr key={threat.id} className="hover:bg-[#1a1a1a]/50 transition-colors">
                    <td className="px-6 py-4 whitespace-nowrap">{new Date(threat.created_at).toLocaleString()}</td>
                    <td className="px-6 py-4 font-medium text-white">{threat.threat_type}</td>
                    <td className="px-6 py-4">
                      <span className={`px-2 py-1 rounded-md text-xs font-medium border ${getSeverityBadge(threat.severity)}`}>
                        {threat.severity}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center">
                        <span className="mr-2 text-xs">{(threat.confidence_score * 100).toFixed(1)}%</span>
                        <div className="w-24 h-1.5 bg-gray-800 rounded-full overflow-hidden">
                          <div 
                            className="h-full bg-blue-500" 
                            style={{ width: `${threat.confidence_score * 100}%` }}
                          ></div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <Link href={`/threats/${threat.id}`} className="text-blue-400 hover:text-blue-300 hover:underline text-sm font-medium">
                        Investigate
                      </Link>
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
