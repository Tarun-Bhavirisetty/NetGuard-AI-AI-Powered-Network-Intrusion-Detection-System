"use client";

import DashboardLayout from '@/components/DashboardLayout';
import {
  ReactFlow,
  Background,
  Controls,
  MiniMap,
  MarkerType
} from '@xyflow/react';

import type { Node, Edge } from '@xyflow/react';
import { useState } from 'react';

const initialNodes: Node[] = [
  { 
    id: 'internet', 
    position: { x: 400, y: 50 }, 
    data: { label: 'Internet / External' },
    style: { background: '#1a1a1a', color: '#fff', border: '1px solid #333', borderRadius: '8px', padding: '10px' }
  },
  { 
    id: 'firewall', 
    position: { x: 400, y: 150 }, 
    data: { label: 'Gateway / Firewall' },
    style: { background: '#1e3a8a', color: '#fff', border: '1px solid #1d4ed8', borderRadius: '8px', padding: '10px' }
  },
  { 
    id: 'web', 
    position: { x: 200, y: 300 }, 
    data: { label: 'Web Server (10.0.0.10)' },
    style: { background: '#064e3b', color: '#fff', border: '1px solid #047857', borderRadius: '8px', padding: '10px' }
  },
  { 
    id: 'db', 
    position: { x: 400, y: 300 }, 
    data: { label: 'Database (10.0.0.20)' },
    style: { background: '#064e3b', color: '#fff', border: '1px solid #047857', borderRadius: '8px', padding: '10px' }
  },
  { 
    id: 'attacker', 
    position: { x: 600, y: 50 }, 
    data: { label: 'Suspicious IP (185.23.x.x)' },
    style: { background: '#7f1d1d', color: '#fff', border: '1px solid #b91c1c', borderRadius: '8px', padding: '10px' }
  },
];

const initialEdges: Edge[] = [
  { id: 'e1', source: 'internet', target: 'firewall', animated: true, style: { stroke: '#4b5563' } },
  { id: 'e2', source: 'firewall', target: 'web', animated: true, style: { stroke: '#10b981' } },
  { id: 'e3', source: 'firewall', target: 'db', style: { stroke: '#4b5563' } },
  { id: 'e4', source: 'web', target: 'db', animated: true, style: { stroke: '#10b981' } },
  // Attack path
  { 
    id: 'e5', 
    source: 'attacker', 
    target: 'firewall', 
    animated: true, 
    style: { stroke: '#ef4444', strokeWidth: 2 },
    markerEnd: { type: MarkerType.ArrowClosed, color: '#ef4444' }
  },
];

export default function TopologyPage() {
  const [nodes, setNodes] = useState(initialNodes);
  const [edges, setEdges] = useState(initialEdges);

  return (
    <DashboardLayout>
      <div className="h-full w-full flex flex-col space-y-4">
        <div>
          <h1 className="text-2xl font-bold text-white">Network Topology</h1>
          <p className="text-gray-400 mt-1">Live visualization of active connections and attack paths.</p>
        </div>
        
        <div className="flex-1 bg-[#0a0a0a] border border-gray-800 rounded-xl overflow-hidden relative">
          <ReactFlow 
            nodes={nodes} 
            edges={edges}
            fitView
            className="bg-[#050505]"
            colorMode="dark"
          >
            <Background color="#333" gap={16} />
            <Controls className="bg-[#1a1a1a] border-gray-800 fill-white" />
            <MiniMap 
              nodeColor={(n) => {
                if (n.style?.background) return n.style.background as string;
                return '#333';
              }} 
              maskColor="rgba(0,0,0,0.7)"
              className="bg-[#1a1a1a] border border-gray-800"
            />
          </ReactFlow>

          <div className="absolute top-4 left-4 bg-[#121212]/90 backdrop-blur border border-gray-800 p-4 rounded-lg shadow-lg">
            <h4 className="text-sm font-semibold text-white mb-2">Legend</h4>
            <div className="space-y-2 text-xs text-gray-300">
              <div className="flex items-center"><div className="w-3 h-3 rounded-full bg-[#10b981] mr-2"></div> Normal Traffic</div>
              <div className="flex items-center"><div className="w-3 h-3 rounded-full bg-[#ef4444] mr-2"></div> Attack Path</div>
              <div className="flex items-center"><div className="w-3 h-3 rounded-full bg-[#064e3b] mr-2"></div> Secured Host</div>
              <div className="flex items-center"><div className="w-3 h-3 rounded-full bg-[#7f1d1d] mr-2"></div> Suspicious Host</div>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
