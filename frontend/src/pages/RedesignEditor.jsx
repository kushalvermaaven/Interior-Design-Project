import React, { useState, useRef } from 'react';
import { ArrowLeft, UploadCloud, Settings, Wand2, Download } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const STYLES = ["Modern", "Minimalist", "Scandinavian", "Industrial", "Luxury", "Traditional"];
const ROOMS = ["Living Room", "Bedroom", "Kitchen", "Bathroom", "Exterior", "Dining Room"];

export default function RedesignEditor() {
  const navigate = useNavigate();
  const fileInputRef = useRef(null);

  // Core States
  const [baseImage, setBaseImage] = useState(null);
  const [selectedStyle, setSelectedStyle] = useState("Modern");
  const [selectedRoom, setSelectedRoom] = useState("Living Room");
  const [prompt, setPrompt] = useState("");
  
  // Output States
  const [isGenerating, setIsGenerating] = useState(false);
  const [outputs, setOutputs] = useState([]);
  const [activeOutput, setActiveOutput] = useState(null);
  const [showBefore, setShowBefore] = useState(false);

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => setBaseImage(reader.result);
      reader.readAsDataURL(file);
    }
  };

  const handleGenerate = async () => {
    if (!baseImage) return;
    setIsGenerating(true);
    setOutputs([]);
    setActiveOutput(null);

    try {
      const response = await fetch("http://127.0.0.1:8000/api/replicate/render", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          image: baseImage,
          prompt,
          room_type: selectedRoom,
          style: selectedStyle
        })
      });
      const data = await response.json();
      
      if (data.success && data.outputs) {
        // Output might be an array of URIs depending on the model. We'll capture them all.
        const results = Array.isArray(data.outputs) ? data.outputs : [data.outputs];
        setOutputs(results);
        // Usually the last output in array is the final rendered image for controlnet 
        setActiveOutput(results[results.length - 1]);
      } else {
        alert("Generation failed: " + (data.error || "Unknown error"));
      }
    } catch (err) {
      console.error(err);
      alert("Network exception occurred.");
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="w-full h-screen bg-zinc-950 text-zinc-100 flex overflow-hidden">
      
      {/* LEFT PANEL: CONTROLS */}
      <div className="w-80 border-r border-white/5 bg-zinc-900/50 flex flex-col z-10 shrink-0">
        <div className="p-5 border-b border-white/5 flex items-center gap-3">
          <button onClick={() => navigate('/dashboard')} className="p-2 hover:bg-white/5 rounded-full transition-colors">
            <ArrowLeft size={18} />
          </button>
          <h2 className="font-bold text-lg text-white">AI Redesign</h2>
        </div>

        <div className="flex-1 overflow-y-auto p-5 space-y-6 custom-scrollbar">
          {/* UPLOAD STRIP */}
          <div>
            <label className="text-xs text-zinc-400 font-bold uppercase tracking-widest mb-3 block">Base Image</label>
            <div 
              onClick={() => fileInputRef.current?.click()}
              className="w-full h-32 border-2 border-dashed border-zinc-700 hover:border-pink-500/50 bg-zinc-900 rounded-2xl flex flex-col items-center justify-center cursor-pointer transition-colors group"
            >
              <UploadCloud size={24} className="text-zinc-500 group-hover:text-pink-400 mb-2 transition-colors" />
              <span className="text-sm text-zinc-400 font-medium group-hover:text-zinc-200">
                {baseImage ? "Image Uploaded" : "Drag & Drop or Click"}
              </span>
            </div>
            <input type="file" accept="image/*" ref={fileInputRef} className="hidden" onChange={handleImageUpload} />
          </div>

          <div className="space-y-3">
             <label className="text-xs text-zinc-400 font-bold uppercase tracking-widest block">Room Type</label>
             <select 
               className="w-full bg-black/40 border border-white/5 rounded-xl p-3 text-sm focus:outline-none focus:border-pink-500/50"
               value={selectedRoom} onChange={e => setSelectedRoom(e.target.value)}
             >
               {ROOMS.map(r => <option key={r} value={r}>{r}</option>)}
             </select>
          </div>

          <div className="space-y-3">
             <label className="text-xs text-zinc-400 font-bold uppercase tracking-widest block">Design Target</label>
             <div className="grid grid-cols-2 gap-2">
               {STYLES.map(s => (
                 <button
                   key={s}
                   onClick={() => setSelectedStyle(s)}
                   className={`p-2 rounded-lg text-xs font-medium border transition-colors ${
                     selectedStyle === s ? "bg-pink-500/20 border-pink-500 text-pink-300" : "bg-black/20 border-white/5 text-zinc-400 hover:bg-white/5"
                   }`}
                 >
                   {s}
                 </button>
               ))}
             </div>
          </div>

          <div className="space-y-3">
             <label className="text-xs text-zinc-400 font-bold uppercase tracking-widest block">Custom Prompt</label>
             <textarea 
               placeholder="e.g. Add a velvet sofa, warm sunset lighting, highly detailed..."
               className="w-full h-24 bg-black/40 border border-white/5 rounded-xl p-3 text-sm resize-none focus:outline-none focus:border-pink-500/50"
               value={prompt} onChange={e => setPrompt(e.target.value)}
             />
          </div>
        </div>

        <div className="p-5 border-t border-white/5">
          <button 
            onClick={handleGenerate}
            disabled={!baseImage || isGenerating}
            className="w-full py-4 rounded-xl font-bold tracking-wide flex items-center justify-center gap-2 bg-gradient-to-r from-pink-500 to-rose-500 hover:from-pink-400 hover:to-rose-400 shadow-lg text-white disabled:opacity-50 disabled:grayscale transition-all"
          >
            {isGenerating ? "Processing Vision..." : <><Wand2 size={18} /> Render Image</>}
          </button>
        </div>
      </div>

      {/* CENTER PANEL: CANVAS */}
      <div className="flex-1 bg-zinc-950 relative flex flex-col">
        <div className="flex-1 p-8 flex items-center justify-center overflow-hidden">
          {(!baseImage && !activeOutput) ? (
             <div className="text-center space-y-4">
                <div className="w-16 h-16 mx-auto rounded-full bg-white/5 flex items-center justify-center text-zinc-600">
                  <UploadCloud size={32} />
                </div>
                <p className="text-zinc-500 max-w-sm">Upload a photo of your existing room on the left panel to begin the redesign process.</p>
             </div>
          ) : (
            <div className="relative w-full h-full max-w-4xl max-h-[800px] rounded-2xl overflow-hidden glass-panel flex items-center justify-center bg-black/50">
               {isGenerating && (
                 <div className="absolute inset-0 z-20 bg-black/80 flex flex-col items-center justify-center backdrop-blur-sm">
                    <div className="w-12 h-12 border-4 border-pink-500 border-t-transparent rounded-full animate-spin mb-4"></div>
                    <p className="text-pink-400 font-bold tracking-widest uppercase text-sm animate-pulse">Running AI Pipeline...</p>
                 </div>
               )}
               
               <img 
                 src={showBefore ? baseImage : (activeOutput || baseImage)} 
                 alt="Workspace" 
                 className="max-w-full max-h-full object-contain"
               />

               {activeOutput && (
                 <button 
                   onMouseDown={() => setShowBefore(true)}
                   onMouseUp={() => setShowBefore(false)}
                   onMouseLeave={() => setShowBefore(false)}
                   className="absolute bottom-6 right-6 glass-button px-5 py-2 rounded-full font-bold text-sm z-30"
                 >
                   Hold for Before
                 </button>
               )}
            </div>
          )}
        </div>
      </div>

      {/* RIGHT PANEL: GALLERY */}
      <div className="w-72 border-l border-white/5 bg-zinc-900/30 flex flex-col shrink-0">
         <div className="p-5 border-b border-white/5">
           <h3 className="font-bold text-sm text-zinc-300 uppercase tracking-widest mb-1">Generated Output</h3>
           <p className="text-xs text-zinc-500">Select variations</p>
         </div>
         <div className="flex-1 overflow-y-auto p-4 space-y-4 custom-scrollbar">
           {outputs.map((outUri, i) => (
             <div 
               key={i} 
               onClick={() => setActiveOutput(outUri)}
               className={`w-full aspect-square rounded-xl overflow-hidden cursor-pointer border-2 transition-colors ${activeOutput === outUri ? 'border-pink-500 shadow-[0_0_15px_rgba(236,72,153,0.5)]' : 'border-transparent hover:border-white/20'}`}
             >
               <img src={outUri} alt={`Variation ${i}`} className="w-full h-full object-cover" />
             </div>
           ))}
           {outputs.length === 0 && !isGenerating && (
             <div className="w-full aspect-square rounded-xl border-2 border-dashed border-zinc-800 flex items-center justify-center text-zinc-600 text-sm font-medium">
                No renders yet
             </div>
           )}
         </div>
         {activeOutput && (
           <div className="p-5 border-t border-white/5">
             <a href={activeOutput} download="ai_redesign.png" className="w-full py-3 rounded-xl font-bold flex items-center justify-center gap-2 bg-white text-black hover:bg-zinc-200 transition-colors">
               <Download size={16} /> Download High-Res
             </a>
           </div>
         )}
      </div>

    </div>
  );
}
