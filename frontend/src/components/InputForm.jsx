import React from 'react';
import { useDesignStore } from '../store/useDesignStore';
import { Settings, Home, Maximize, Layers, CheckCircle } from 'lucide-react';

export default function InputForm() {
  const { designConfig, setDesignConfig, generateLayout, isGenerating } = useDesignStore();

  const handleApply = (e) => {
    e.preventDefault();
    generateLayout();
  };

  return (
    <div className="w-80 glass-panel p-6 flex flex-col gap-6 text-sm text-zinc-300 z-10 absolute left-8 top-8 bottom-8 overflow-y-auto custom-scrollbar">
      <div className="flex items-center gap-3 border-b border-white/10 pb-4">
        <div className="p-2 bg-indigo-500/20 rounded-lg text-indigo-400">
          <Settings size={20} />
        </div>
        <div>
          <h2 className="text-lg font-bold text-white tracking-wide">AI Designer</h2>
          <p className="text-xs text-zinc-400">Configure parameters</p>
        </div>
      </div>

      <form onSubmit={handleApply} className="flex flex-col gap-5">
        {/* Plot Size */}
        <div className="space-y-3">
          <label className="flex items-center gap-2 text-zinc-200 font-medium">
            <Maximize size={16} className="text-indigo-400" /> Plot Dimensions (m)
          </label>
          <div className="flex gap-3">
            <div className="flex-1 space-y-1">
              <span className="text-xs text-zinc-500">Width</span>
              <input 
                type="number" min="5" max="100" step="0.5"
                className="w-full bg-black/40 border border-white/5 rounded-lg p-2 focus:outline-none focus:border-indigo-500/50 transition-colors"
                value={designConfig.width}
                onChange={e => setDesignConfig({width: parseFloat(e.target.value)})}
              />
            </div>
            <div className="flex-1 space-y-1">
              <span className="text-xs text-zinc-500">Length</span>
              <input 
                type="number" min="5" max="100" step="0.5"
                className="w-full bg-black/40 border border-white/5 rounded-lg p-2 focus:outline-none focus:border-indigo-500/50 transition-colors"
                value={designConfig.length}
                onChange={e => setDesignConfig({length: parseFloat(e.target.value)})}
              />
            </div>
          </div>
        </div>

        {/* Room Conf */}
        <div className="space-y-3">
          <label className="flex items-center gap-2 text-zinc-200 font-medium">
            <Home size={16} className="text-purple-400" /> Interior Spaces
          </label>
          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1">
              <span className="text-xs text-zinc-500">Bedrooms</span>
              <input 
                type="number" min="1" max="10"
                className="w-full bg-black/40 border border-white/5 rounded-lg p-2 focus:outline-none focus:border-purple-500/50 transition-colors"
                value={designConfig.bedrooms}
                onChange={e => setDesignConfig({bedrooms: parseInt(e.target.value)})}
              />
            </div>
            <div className="space-y-1">
              <span className="text-xs text-zinc-500">Bathrooms</span>
              <input 
                type="number" min="1" max="10"
                className="w-full bg-black/40 border border-white/5 rounded-lg p-2 focus:outline-none focus:border-purple-500/50 transition-colors"
                value={designConfig.bathrooms}
                onChange={e => setDesignConfig({bathrooms: parseInt(e.target.value)})}
              />
            </div>
          </div>
        </div>

        {/* Aesthetic */}
        <div className="space-y-3">
          <label className="flex items-center gap-2 text-zinc-200 font-medium">
            <Layers size={16} className="text-pink-400" /> Aesthetic Style
          </label>
          <select 
            className="w-full bg-black/40 border border-white/5 rounded-lg p-2 focus:outline-none focus:border-pink-500/50 transition-colors"
            value={designConfig.style}
            onChange={e => setDesignConfig({style: e.target.value})}
          >
            <option value="Modern">Modern Minimalist</option>
            <option value="Luxury">Luxury Mansion</option>
            <option value="Traditional">Cozy Traditional</option>
            <option value="Industrial">Industrial Loft</option>
          </select>
        </div>

        <button 
          type="submit" 
          disabled={isGenerating}
          className="mt-4 glass-button w-full py-3 rounded-xl font-medium tracking-wide flex items-center justify-center gap-2"
        >
          {isGenerating ? (
            <span className="animate-pulse">Generating...</span>
          ) : (
            <>
              <CheckCircle size={18} /> Generate Layout
            </>
          )}
        </button>
      </form>
    </div>
  );
}
