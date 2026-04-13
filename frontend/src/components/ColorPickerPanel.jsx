import React from 'react';
import { useDesignStore } from '../store/useDesignStore';
import { Palette, X } from 'lucide-react';

const COLORS = [
  "#ffffff", "#f8f9fa", "#e9ecef", "#dee2e6", "#ced4da", 
  "#adb5bd", "#6c757d", "#495057", "#343a40", "#212529",
  "#ffadad", "#ffd6a5", "#fdffb6", "#caffbf", "#9bf6ff",
  "#a0c4ff", "#bdb2ff", "#ffc6ff", "#fffffc"
];

export default function ColorPickerPanel() {
  const { selectedRoomId, setSelectedRoom, updateRoomColor, blueprint } = useDesignStore();

  if (!selectedRoomId) return null;

  const room = blueprint?.rooms.find(r => r.id === selectedRoomId);
  if (!room) return null;

  return (
    <div className="absolute right-8 top-8 w-72 glass-panel p-5 animate-in fade-in slide-in-from-right-4 duration-300 z-10">
      <div className="flex justify-between items-center mb-4">
        <div className="flex items-center gap-2 text-indigo-400">
          <Palette size={18} />
          <h3 className="font-bold text-white">Edit {room.name}</h3>
        </div>
        <button 
          onClick={() => setSelectedRoom(null)}
          className="text-zinc-500 hover:text-white transition-colors"
        >
          <X size={18} />
        </button>
      </div>

      <div className="space-y-4">
        <div>
          <label className="text-xs text-zinc-400 mb-2 block">Current Color</label>
          <div className="flex items-center gap-3">
            <div 
              className="w-10 h-10 rounded-full border-2 border-white/20 shadow-inner"
              style={{ backgroundColor: room.color }}
            />
            <span className="text-sm font-mono text-zinc-300 uppercase">{room.color}</span>
          </div>
        </div>

        <div>
          <label className="text-xs text-zinc-400 mb-2 block">Quick Palette</label>
          <div className="grid grid-cols-5 gap-2">
            {COLORS.map(c => (
              <button
                key={c}
                className="w-8 h-8 rounded-full border border-white/10 hover:scale-110 transition-transform shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                style={{ backgroundColor: c }}
                onClick={() => updateRoomColor(room.id, c)}
                title={c}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
