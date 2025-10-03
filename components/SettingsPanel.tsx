import React from 'react';
import type { Resolution } from '../types';
import { Lighting } from '../types';

interface SettingsPanelProps {
  lighting: Lighting;
  setLighting: (lighting: Lighting) => void;
  resolution: string;
  setResolution: (resolution: string) => void;
  resolutions: Resolution[];
}

const SettingsPanel: React.FC<SettingsPanelProps> = ({ lighting, setLighting, resolution, setResolution, resolutions }) => {
  return (
    <div className="bg-gray-800/50 p-4 rounded-lg">
      <h3 className="text-sm font-medium text-gray-300 mb-3">4. Final Settings</h3>
      <div className="space-y-4">
        <div>
          <label className="text-sm text-gray-400">Lighting</label>
          <div className="mt-2 grid grid-cols-2 gap-2">
            {/* FIX: Use Object.keys() instead of Object.values() to correctly iterate over the keys of the Lighting enum. */}
            {(Object.keys(Lighting) as Array<keyof typeof Lighting>).map((key) => (
              <button
                key={key}
                onClick={() => setLighting(Lighting[key])}
                className={`px-3 py-2 text-sm rounded-md transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-900 focus:ring-cyan-500
                  ${
                    lighting === Lighting[key]
                      ? 'bg-cyan-500 text-white font-semibold shadow-lg'
                      : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                  }`}
              >
                {Lighting[key]}
              </button>
            ))}
          </div>
        </div>
        <div>
          <label className="text-sm text-gray-400">Quality</label>
          <div className="mt-2 grid grid-cols-3 gap-2">
            {resolutions.map((res) => (
              <button
                key={res.id}
                onClick={() => setResolution(res.id)}
                className={`px-3 py-2 text-sm rounded-md transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-900 focus:ring-cyan-500
                  ${
                    resolution === res.id
                      ? 'bg-cyan-500 text-white font-semibold shadow-lg'
                      : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                  }`}
              >
                {res.name}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default SettingsPanel;
