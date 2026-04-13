import React from 'react';
import { Link } from 'react-router-dom';
import { Cuboid, Sparkles, Layout } from 'lucide-react';

export default function LandingPage() {
  return (
    <div className="w-full min-h-screen bg-zinc-950 text-zinc-100 flex flex-col overflow-y-auto">
      <header className="w-full p-6 flex justify-between items-center max-w-7xl mx-auto">
        <div className="flex items-center gap-3">
          <div className="w-4 h-4 rounded-full bg-gradient-to-r from-indigo-500 to-purple-500"></div>
          <h1 className="text-xl font-bold tracking-widest text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-400">
            AI HOUSE DESIGNER
          </h1>
        </div>
        <div className="flex gap-4">
          <Link to="/login" className="px-5 py-2 rounded-full font-medium text-zinc-300 hover:text-white transition-colors">
            Log in
          </Link>
          <Link to="/login" className="px-5 py-2 rounded-full font-medium bg-white text-black hover:bg-zinc-200 transition-colors">
            Get Started
          </Link>
        </div>
      </header>

      <main className="flex-1 flex flex-col items-center justify-center text-center px-4 pt-20">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-sm font-medium mb-8">
          <Sparkles size={16} /> Beta Version 1.0 Live
        </div>
        
        <h2 className="text-5xl md:text-7xl font-bold tracking-tight mb-6 max-w-4xl">
          Design your dream home in <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-400">True 3D</span>
        </h2>
        
        <p className="text-lg md:text-xl text-zinc-400 max-w-2xl mb-12">
          Harness the power of AI to procedurally generate intelligent floor plans and visualize them instantly in a breathtaking 3D environment.
        </p>

        <div className="flex gap-4 mb-24">
          <Link to="/login" className="glass-button px-8 py-4 rounded-full font-bold text-lg flex items-center gap-2">
            <Cuboid size={20} /> Launch App
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl w-full px-6 pb-20">
          <div className="glass-panel p-8 rounded-3xl text-left">
            <div className="w-12 h-12 rounded-2xl bg-indigo-500/20 text-indigo-400 flex items-center justify-center mb-6">
              <Layout size={24} />
            </div>
            <h3 className="text-xl font-bold mb-3">Instant Floor Plans</h3>
            <p className="text-zinc-400 leading-relaxed">
              Input your plot dimensions and room requirements. Our AI intelligently divides the space for optimal layouts.
            </p>
          </div>
          <div className="glass-panel p-8 rounded-3xl text-left relative overflow-hidden">
             <div className="absolute top-0 right-0 w-32 h-32 bg-purple-500/10 blur-3xl rounded-full"></div>
            <div className="w-12 h-12 rounded-2xl bg-purple-500/20 text-purple-400 flex items-center justify-center mb-6">
              <Cuboid size={24} />
            </div>
            <h3 className="text-xl font-bold mb-3">Live 3D Editing</h3>
            <p className="text-zinc-400 leading-relaxed">
              Interact with the geometric volumes in real-time. Apply colors, textures, and visually trace the space like never before.
            </p>
          </div>
          <div className="glass-panel p-8 rounded-3xl text-left">
            <div className="w-12 h-12 rounded-2xl bg-pink-500/20 text-pink-400 flex items-center justify-center mb-6">
              <Sparkles size={24} />
            </div>
            <h3 className="text-xl font-bold mb-3">Cloud Persistence</h3>
            <p className="text-zinc-400 leading-relaxed">
              Sync your designs securely to our dedicated servers. Pick up where you left off across any device.
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}
