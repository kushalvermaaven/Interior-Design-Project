import React, { useEffect, useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuthStore, useDesignStore } from '../store/useDesignStore';
import { LogOut, Plus, Home as HomeIcon, Image as ImageIcon, Cuboid } from 'lucide-react';

export default function Dashboard() {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  
  const { token, email, logout } = useAuthStore();
  const resetState = useDesignStore(state => state.resetState);
  const navigate = useNavigate();

  useEffect(() => {
    if (!token) {
      navigate('/login');
      return;
    }
    
    fetch('http://127.0.0.1:8000/api/projects', {
      headers: { 'Authorization': `Bearer ${token}` }
    })
    .then(res => res.json())
    .then(data => {
      if (data.projects) setProjects(data.projects);
      setLoading(false);
    })
    .catch(err => {
      console.error(err);
      setLoading(false);
    });
  }, [token, navigate]);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const handleNew3DProject = () => {
    resetState();
    navigate('/editor');
  };

  const handleNewRedesign = () => {
    navigate('/redesign');
  };

  return (
    <div className="w-full min-h-screen bg-zinc-950 text-zinc-100 flex flex-col">
      <header className="w-full p-6 flex justify-between items-center max-w-7xl mx-auto border-b border-white/5">
        <div className="flex items-center gap-3">
          <div className="w-4 h-4 rounded-full bg-gradient-to-r from-indigo-500 to-purple-500"></div>
          <h1 className="text-xl font-bold tracking-widest text-white">
            DASHBOARD
          </h1>
        </div>
        <div className="flex items-center gap-6">
          <span className="text-zinc-400 text-sm">{email}</span>
          <button onClick={handleLogout} className="text-zinc-400 hover:text-white transition-colors flex items-center gap-2 text-sm font-medium">
            <LogOut size={16} /> Logout
          </button>
        </div>
      </header>

      <main className="flex-1 max-w-7xl w-full mx-auto p-6 pt-12">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12 gap-6">
          <h2 className="text-3xl font-bold">Your Projects</h2>
          
          <div className="flex gap-4">
            <button 
              onClick={handleNewRedesign}
              className="glass-button px-6 py-3 rounded-full font-bold flex items-center gap-2 bg-gradient-to-r from-pink-500 to-rose-500 hover:from-pink-400 hover:to-rose-400"
            >
              <ImageIcon size={18} /> New AI Redesign
            </button>
            <button 
              onClick={handleNew3DProject}
              className="glass-button px-6 py-3 rounded-full font-bold flex items-center gap-2"
            >
              <Cuboid size={18} /> New 3D Layout
            </button>
          </div>
        </div>

        {loading ? (
          <div className="text-zinc-500 flex gap-2 items-center">
            <div className="w-4 h-4 border-2 border-indigo-500 border-t-transparent rounded-full animate-spin"></div> Loading projects...
          </div>
        ) : projects.length === 0 ? (
          <div className="glass-panel p-16 rounded-3xl flex flex-col items-center justify-center text-center">
            <div className="w-20 h-20 rounded-full bg-white/5 flex items-center justify-center mb-6 text-zinc-600">
              <HomeIcon size={40} />
            </div>
            <h3 className="text-2xl font-bold mb-2">No projects yet</h3>
            <p className="text-zinc-400 max-w-md">You haven't saved any AI generated layouts yet. Start a new design to see it here.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map(p => (
              <Link 
                to={`/editor/${p.id}`} 
                key={p.id}
                className="glass-panel p-6 rounded-2xl hover:border-indigo-500/50 transition-colors group relative overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-tr from-indigo-500/0 via-purple-500/0 to-indigo-500/10 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                <h3 className="text-xl font-bold mb-2 text-white">{p.name || 'Untitled Project'}</h3>
                <div className="text-sm text-zinc-400 space-y-1">
                  <p>Dimensions: {p.config.width}m x {p.config.length}m</p>
                  <p>Style: {p.config.style}</p>
                </div>
                <div className="mt-6 flex justify-end">
                  <span className="text-indigo-400 text-sm font-bold group-hover:translate-x-2 transition-transform inline-block">Open 3D Editor →</span>
                </div>
              </Link>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
