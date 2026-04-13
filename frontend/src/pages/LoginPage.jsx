import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuthStore } from '../store/useDesignStore';
import { LogIn, UserPlus } from 'lucide-react';

export default function LoginPage() {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState(null);
  
  const navigate = useNavigate();
  const setAuth = useAuthStore(state => state.setAuth);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    
    const endpoint = isLogin ? '/api/auth/login' : '/api/auth/register';
    
    try {
      const res = await fetch(`http://127.0.0.1:8000${endpoint}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      });
      const data = await res.json();
      
      if (!res.ok) {
        setError(data.detail || "Authentication failed");
        return;
      }
      
      if (!isLogin) {
        // Automatically switch to login upon successful registration
        setIsLogin(true);
        setError("Registration successful! Please log in.");
        return;
      }
      
      // Handle login token
      setAuth(data.access_token, data.email);
      navigate('/dashboard');
      
    } catch (err) {
      console.error(err);
      setError("Network or server error.");
    }
  };

  return (
    <div className="w-full min-h-screen bg-zinc-950 flex items-center justify-center p-4">
      <div className="w-full max-w-md glass-panel p-8 rounded-3xl relative overflow-hidden">
        <div className="absolute -top-20 -right-20 w-40 h-40 bg-indigo-500/20 blur-3xl rounded-full"></div>
        <div className="absolute -bottom-20 -left-20 w-40 h-40 bg-purple-500/20 blur-3xl rounded-full"></div>
        
        <div className="flex justify-center mb-8 relative">
           <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-indigo-500 to-purple-500 flex items-center justify-center text-white font-bold text-xl shadow-lg">
             AI
           </div>
        </div>

        <h2 className="text-2xl font-bold text-white text-center mb-8 tracking-wide">
          {isLogin ? 'Welcome Back' : 'Create Account'}
        </h2>
        
        {error && (
          <div className="mb-6 px-4 py-3 bg-red-500/10 border border-red-500/20 rounded-xl text-red-400 text-sm font-medium text-center">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5 relative">
          <div>
             <label className="text-xs text-zinc-400 font-medium ml-1 mb-1 block uppercase tracking-wider">Email Address</label>
             <input 
               type="email" 
               required
               className="w-full bg-black/40 border border-white/10 rounded-xl p-3 text-white focus:outline-none focus:border-indigo-500/50 transition-colors"
               value={email}
               onChange={e => setEmail(e.target.value)}
             />
          </div>
          <div>
             <label className="text-xs text-zinc-400 font-medium ml-1 mb-1 block uppercase tracking-wider">Password</label>
             <input 
               type="password" 
               required
               className="w-full bg-black/40 border border-white/10 rounded-xl p-3 text-white focus:outline-none focus:border-indigo-500/50 transition-colors"
               value={password}
               onChange={e => setPassword(e.target.value)}
             />
          </div>
          
          <button type="submit" className="glass-button w-full py-4 rounded-xl font-bold tracking-wide mt-4 flex items-center justify-center gap-2">
            {isLogin ? <><LogIn size={18} /> Sign In</> : <><UserPlus size={18} /> Register</>}
          </button>
        </form>

        <div className="mt-8 text-center text-sm text-zinc-500">
          {isLogin ? "Don't have an account? " : "Already have an account? "}
          <button 
            type="button"
            onClick={() => {setIsLogin(!isLogin); setError(null);}}
            className="text-indigo-400 font-bold hover:text-indigo-300 transition-colors"
          >
            {isLogin ? "Sign up" : "Log in"}
          </button>
        </div>
      </div>
    </div>
  );
}
