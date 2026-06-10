"use client";

import DashboardLayout from '@/components/DashboardLayout';
import { useState } from 'react';
import api from '@/lib/axios';
import { Crosshair, Play, StopCircle, AlertTriangle, Activity } from 'lucide-react';

export default function SimulatorPage() {
  const [attackType, setAttackType] = useState('port_scan');
  const [intensity, setIntensity] = useState('medium');
  const [duration, setDuration] = useState(30);
  const [isSimulating, setIsSimulating] = useState(false);
  const [message, setMessage] = useState('');

  const handleSimulate = async () => {
    setIsSimulating(true);
    setMessage('');
    try {
      const res = await api.post('/simulator/start', {
        attack_type: attackType,
        intensity: intensity,
        duration_seconds: duration
      });
      setMessage(res.data.message);
      
      // Auto reset after duration
      setTimeout(() => {
        setIsSimulating(false);
        setMessage('Simulation completed.');
      }, duration * 1000);
      
    } catch (err: any) {
      setMessage('Failed to start simulation.');
      setIsSimulating(false);
    }
  };

  return (
    <DashboardLayout>
      <div className="max-w-4xl mx-auto space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-white flex items-center">
            <Crosshair className="mr-3 w-8 h-8 text-red-500" />
            Attack Simulation Center
          </h1>
          <p className="text-gray-400 mt-2">
            Generate synthetic attack traffic to test the detection pipeline and AI explanation engine.
          </p>
        </div>

        <div className="bg-[#121212] border border-gray-800 rounded-xl p-8 shadow-lg">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-400 mb-2">Attack Type</label>
                <select 
                  value={attackType} 
                  onChange={(e) => setAttackType(e.target.value)}
                  disabled={isSimulating}
                  className="w-full bg-[#1a1a1a] border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-red-500"
                >
                  <option value="port_scan">Port Scan (Nmap style)</option>
                  <option value="dos">Denial of Service (DoS)</option>
                  <option value="brute_force">Brute Force Attempt</option>
                  <option value="suspicious_burst">Suspicious Connection Burst</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-400 mb-2">Intensity</label>
                <div className="flex space-x-4">
                  {['low', 'medium', 'high'].map(level => (
                    <button
                      key={level}
                      onClick={() => setIntensity(level)}
                      disabled={isSimulating}
                      className={`flex-1 py-2 px-4 rounded-lg capitalize border font-medium transition-colors ${
                        intensity === level 
                        ? 'bg-red-900/40 border-red-500 text-red-400' 
                        : 'bg-[#1a1a1a] border-gray-700 text-gray-400 hover:bg-[#222]'
                      }`}
                    >
                      {level}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-400 mb-2">
                  Duration: {duration} seconds
                </label>
                <input 
                  type="range" 
                  min="5" 
                  max="120" 
                  value={duration}
                  onChange={(e) => setDuration(parseInt(e.target.value))}
                  disabled={isSimulating}
                  className="w-full accent-red-500"
                />
              </div>

              <button
                onClick={handleSimulate}
                disabled={isSimulating}
                className={`w-full py-4 rounded-lg font-bold flex items-center justify-center transition-all ${
                  isSimulating 
                  ? 'bg-gray-800 text-gray-500 cursor-not-allowed' 
                  : 'bg-red-600 hover:bg-red-700 text-white shadow-[0_0_15px_rgba(220,38,38,0.4)]'
                }`}
              >
                {isSimulating ? (
                  <><Activity className="mr-2 w-5 h-5 animate-spin" /> Simulating Attack...</>
                ) : (
                  <><Play className="mr-2 w-5 h-5" /> Launch Simulation</>
                )}
              </button>
              
              {message && (
                <div className={`p-4 rounded-lg border ${isSimulating ? 'bg-orange-900/20 border-orange-800 text-orange-400' : 'bg-green-900/20 border-green-800 text-green-400'}`}>
                  {message}
                </div>
              )}
            </div>

            <div className="bg-[#0a0a0a] border border-gray-800 rounded-lg p-6 relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-red-500 to-orange-500"></div>
              <h3 className="text-lg font-semibold text-white mb-4 flex items-center">
                <AlertTriangle className="mr-2 w-5 h-5 text-yellow-500" />
                Warning
              </h3>
              <p className="text-gray-400 text-sm leading-relaxed mb-4">
                Running a simulation will inject synthetic malicious packets directly into the live capture stream.
              </p>
              <ul className="text-sm text-gray-500 space-y-2 list-disc list-inside">
                <li>Alerts will be generated in real-time.</li>
                <li>The AI Explanation Engine will analyze these events.</li>
                <li>This data will affect overall dashboard statistics.</li>
              </ul>
              
              {isSimulating && (
                <div className="mt-8 p-4 bg-red-900/20 border border-red-500/30 rounded-lg animate-pulse flex items-center justify-center text-red-400 font-mono text-sm">
                  ATTACK IN PROGRESS: {attackType.toUpperCase()}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
