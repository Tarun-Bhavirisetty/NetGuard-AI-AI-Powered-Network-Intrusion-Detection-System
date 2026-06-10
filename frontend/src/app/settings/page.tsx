"use client";

import DashboardLayout from '@/components/DashboardLayout';
import { useState } from 'react';
import { Save, Server, Shield, Database } from 'lucide-react';

export default function SettingsPage() {
  const [captureMode, setCaptureMode] = useState('simulation');
  const [retentionDays, setRetentionDays] = useState('30');
  const [isSaving, setIsSaving] = useState(false);
  const [message, setMessage] = useState('');

  const handleSave = () => {
    setIsSaving(true);
    // Simulate API call
    setTimeout(() => {
      setIsSaving(false);
      setMessage('Settings saved successfully.');
      setTimeout(() => setMessage(''), 3000);
    }, 1000);
  };

  return (
    <DashboardLayout>
      <div className="max-w-3xl mx-auto space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-white">System Settings</h1>
          <p className="text-gray-400 mt-1">Configure NetGuard AI operational parameters.</p>
        </div>

        <div className="bg-[#121212] border border-gray-800 rounded-xl p-6 shadow-lg space-y-8">
          
          {/* Capture Mode */}
          <div>
            <h3 className="text-lg font-medium text-white flex items-center mb-4 border-b border-gray-800 pb-2">
              <Server className="mr-2 w-5 h-5 text-blue-500" /> Capture Mode Configuration
            </h3>
            
            <div className="space-y-4">
              <label className="flex items-start p-4 bg-[#1a1a1a] border border-gray-800 rounded-lg cursor-pointer hover:border-blue-500/50 transition-colors">
                <input 
                  type="radio" 
                  name="mode" 
                  value="simulation"
                  checked={captureMode === 'simulation'}
                  onChange={(e) => setCaptureMode(e.target.value)}
                  className="mt-1 mr-4 accent-blue-500"
                />
                <div>
                  <div className="font-medium text-white">Simulation Mode</div>
                  <div className="text-sm text-gray-400 mt-1">
                    Generates realistic synthetic background traffic. Best for demonstration and safe testing without requiring elevated privileges.
                  </div>
                </div>
              </label>

              <label className="flex items-start p-4 bg-[#1a1a1a] border border-gray-800 rounded-lg cursor-pointer hover:border-red-500/50 transition-colors">
                <input 
                  type="radio" 
                  name="mode" 
                  value="real"
                  checked={captureMode === 'real'}
                  onChange={(e) => setCaptureMode(e.target.value)}
                  className="mt-1 mr-4 accent-red-500"
                />
                <div>
                  <div className="font-medium text-white flex items-center">
                    Real Capture Mode <span className="ml-2 px-2 py-0.5 bg-red-900/50 text-red-400 text-xs rounded border border-red-800">Requires Root</span>
                  </div>
                  <div className="text-sm text-gray-400 mt-1">
                    Uses Scapy/PyShark to capture physical network interface packets. Ensure backend docker container has host networking enabled.
                  </div>
                </div>
              </label>
            </div>
          </div>

          {/* Database */}
          <div>
            <h3 className="text-lg font-medium text-white flex items-center mb-4 border-b border-gray-800 pb-2">
              <Database className="mr-2 w-5 h-5 text-green-500" /> Data Retention
            </h3>
            <div className="max-w-xs">
              <label className="block text-sm font-medium text-gray-400 mb-2">Keep logs for (days)</label>
              <select 
                value={retentionDays} 
                onChange={(e) => setRetentionDays(e.target.value)}
                className="w-full bg-[#1a1a1a] border border-gray-700 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-green-500"
              >
                <option value="7">7 Days</option>
                <option value="30">30 Days</option>
                <option value="90">90 Days</option>
                <option value="365">1 Year</option>
              </select>
            </div>
          </div>

          {/* Actions */}
          <div className="pt-4 flex items-center justify-between border-t border-gray-800">
            <span className="text-green-400 text-sm font-medium">{message}</span>
            <button
              onClick={handleSave}
              disabled={isSaving}
              className="px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg flex items-center transition-colors"
            >
              {isSaving ? 'Saving...' : <><Save className="mr-2 w-4 h-4" /> Save Changes</>}
            </button>
          </div>
          
        </div>
      </div>
    </DashboardLayout>
  );
}
