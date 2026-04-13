import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import InputForm from '../components/InputForm';
import CanvasRenderer from '../components/CanvasRenderer';
import ColorPickerPanel from '../components/ColorPickerPanel';
import { useDesignStore, useAuthStore } from '../store/useDesignStore';
import { Save, ArrowLeft } from 'lucide-react';

export default function EditorPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { loadProject, saveProject, projectName, setProjectName, currentProjectId } = useDesignStore();
  const { token } = useAuthStore();
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    if (!token) {
      navigate('/login');
      return;
    }
    if (id) {
      loadProject(id);
    }
  }, [id, token, navigate]);

  const handleSave = async () => {
    setIsSaving(true);
    await saveProject();
    setIsSaving(false);
  };

  return (
    <div className="relative w-full h-screen overflow-hidden bg-zinc-950 font-sans">
      {/* 3D Background & Renderer */}
      <CanvasRenderer />
      
      {/* Absolute Overlays */}
      <InputForm />
      <ColorPickerPanel />

      {/* Editor Top Nav */}
      <header className="absolute top-0 w-full p-6 pointer-events-none z-10 flex justify-between items-start">
        
        <button 
          onClick={() => navigate('/dashboard')}
          className="pointer-events-auto glass-panel px-4 py-2 rounded-full flex items-center gap-2 hover:bg-white/10 transition-colors text-zinc-300"
        >
          <ArrowLeft size={16} /> Dashboard
        </button>

        <div className="glass-panel px-6 py-3 rounded-full flex flex-col items-center pointer-events-auto">
          <input 
            type="text" 
            value={projectName}
            onChange={(e) => setProjectName(e.target.value)}
            className="bg-transparent text-lg font-bold text-center text-white focus:outline-none focus:border-b focus:border-indigo-500 w-48"
          />
        </div>

        <button 
          onClick={handleSave}
          disabled={isSaving}
          className="pointer-events-auto glass-button px-5 py-2 rounded-full flex items-center gap-2"
        >
          <Save size={16} /> {isSaving ? "Saving..." : "Save Project"}
        </button>

      </header>
    </div>
  );
}
