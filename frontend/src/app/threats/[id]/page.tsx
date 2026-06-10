"use client";

import DashboardLayout from '@/components/DashboardLayout';
import { useQuery } from '@tanstack/react-query';
import api from '@/lib/axios';
import { useParams, useRouter } from 'next/navigation';
import { ArrowLeft, ShieldAlert, Cpu, Activity, Info, CheckCircle2 } from 'lucide-react';
import Link from 'next/link';

export default function ThreatDetailsPage() {
  const params = useParams();
  const router = useRouter();
  const id = params.id;

  const { data, isLoading } = useQuery({
    queryKey: ['threat', id],
    queryFn: async () => {
      const res = await api.get(`/data/threats/${id}`);
      return res.data;
    },
  });

  if (isLoading) {
    return (
      <DashboardLayout>
        <div className="flex items-center justify-center h-64 text-gray-400 animate-pulse">
          Loading threat details...
        </div>
      </DashboardLayout>
    );
  }

  if (!data || data.error) {
    return (
      <DashboardLayout>
        <div className="text-center mt-20">
          <h2 className="text-2xl font-bold text-red-500">Threat not found</h2>
          <button onClick={() => router.back()} className="mt-4 text-blue-400 hover:underline">
            Go Back
          </button>
        </div>
      </DashboardLayout>
    );
  }

  const { threat, packet } = data;

  return (
    <DashboardLayout>
      <div className="space-y-6 max-w-5xl mx-auto">
        <div className="flex items-center space-x-4">
          <Link href="/threats" className="p-2 bg-[#1a1a1a] hover:bg-gray-800 rounded-lg text-gray-400 transition-colors">
            <ArrowLeft className="w-5 h-5" />
          </Link>
          <h1 className="text-2xl font-bold text-white">Threat Investigation</h1>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Main Info */}
          <div className="md:col-span-2 space-y-6">
            <div className="bg-[#121212] border border-red-900/30 rounded-xl p-6 shadow-lg shadow-red-900/10">
              <div className="flex items-start justify-between">
                <div>
                  <h2 className="text-3xl font-bold text-red-500 flex items-center">
                    <ShieldAlert className="mr-3 w-8 h-8" />
                    {threat.threat_type}
                  </h2>
                  <p className="text-gray-400 mt-2">Detected at {new Date(threat.created_at).toLocaleString()}</p>
                </div>
                <div className="px-4 py-2 bg-red-900/20 border border-red-800 rounded-lg text-red-400 font-bold uppercase tracking-wider">
                  {threat.severity}
                </div>
              </div>
            </div>

            {/* AI Explanation Engine */}
            <div className="bg-gradient-to-br from-blue-900/20 to-purple-900/20 border border-blue-800/30 rounded-xl p-6 shadow-lg relative overflow-hidden">
              <div className="absolute -right-4 -top-4 opacity-10">
                <Cpu className="w-48 h-48 text-blue-400" />
              </div>
              <h3 className="text-xl font-semibold text-blue-400 flex items-center mb-4">
                <Cpu className="mr-2 w-5 h-5" /> AI Analysis & Explanation
              </h3>
              
              <div className="space-y-6 relative z-10">
                <div>
                  <h4 className="text-sm font-medium text-gray-400 flex items-center mb-2">
                    <Info className="mr-2 w-4 h-4 text-blue-500" /> Detection Reason
                  </h4>
                  <p className="text-gray-200 bg-[#0a0a0a]/50 p-4 rounded-lg border border-gray-800 leading-relaxed">
                    {threat.explanation || "The AI model flagged this activity due to anomalous packet characteristics deviating significantly from established baselines."}
                  </p>
                </div>
                
                <div>
                  <h4 className="text-sm font-medium text-gray-400 flex items-center mb-2">
                    <CheckCircle2 className="mr-2 w-4 h-4 text-green-500" /> Recommended Mitigation
                  </h4>
                  <p className="text-green-300/90 bg-green-900/10 p-4 rounded-lg border border-green-800/30 leading-relaxed">
                    {threat.mitigation || "Investigate the source IP, check firewall logs for similar traffic patterns, and consider implementing rate limiting."}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Sidebar Info */}
          <div className="space-y-6">
            <div className="bg-[#121212] border border-gray-800 rounded-xl p-6 shadow-lg">
              <h3 className="text-lg font-semibold text-white flex items-center mb-4">
                <Activity className="mr-2 w-5 h-5 text-gray-400" /> Packet Metadata
              </h3>
              {packet ? (
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between border-b border-gray-800 pb-2">
                    <span className="text-gray-500">Source IP</span>
                    <span className="font-mono text-blue-400">{packet.src_ip}</span>
                  </div>
                  <div className="flex justify-between border-b border-gray-800 pb-2">
                    <span className="text-gray-500">Dest IP</span>
                    <span className="font-mono text-green-400">{packet.dst_ip}</span>
                  </div>
                  <div className="flex justify-between border-b border-gray-800 pb-2">
                    <span className="text-gray-500">Source Port</span>
                    <span className="font-mono text-gray-300">{packet.src_port}</span>
                  </div>
                  <div className="flex justify-between border-b border-gray-800 pb-2">
                    <span className="text-gray-500">Dest Port</span>
                    <span className="font-mono text-gray-300">{packet.dst_port}</span>
                  </div>
                  <div className="flex justify-between border-b border-gray-800 pb-2">
                    <span className="text-gray-500">Protocol</span>
                    <span className="font-mono text-gray-300">{packet.protocol}</span>
                  </div>
                  <div className="flex justify-between border-b border-gray-800 pb-2">
                    <span className="text-gray-500">Size</span>
                    <span className="font-mono text-gray-300">{packet.packet_size} bytes</span>
                  </div>
                </div>
              ) : (
                <p className="text-gray-500 text-sm">No packet data available.</p>
              )}
            </div>
            
            <div className="bg-[#121212] border border-gray-800 rounded-xl p-6 shadow-lg">
               <h3 className="text-lg font-semibold text-white mb-4">Confidence Score</h3>
               <div className="flex items-end space-x-2">
                 <span className="text-4xl font-bold text-white">{(threat.confidence_score * 100).toFixed(1)}</span>
                 <span className="text-xl text-gray-500 mb-1">%</span>
               </div>
               <div className="w-full h-2 bg-gray-800 rounded-full overflow-hidden mt-4">
                  <div 
                    className="h-full bg-blue-500" 
                    style={{ width: `${threat.confidence_score * 100}%` }}
                  ></div>
               </div>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
