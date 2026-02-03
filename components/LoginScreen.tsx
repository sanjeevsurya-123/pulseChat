
import React, { useState } from 'react';

interface LoginScreenProps {
  onLogin: (username: string) => void;
}

const LoginScreen: React.FC<LoginScreenProps> = ({ onLogin }) => {
  const [username, setUsername] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!username.trim()) {
      setError('Please enter a username');
      return;
    }
    if (username.length < 3) {
      setError('Username must be at least 3 characters');
      return;
    }
    onLogin(username.trim());
  };

  return (
    <div className="flex-1 flex items-center justify-center p-4 sm:p-6 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-slate-900 via-slate-950 to-black">
      <div className="w-full max-w-md bg-slate-900/50 backdrop-blur-xl border border-slate-800 rounded-3xl shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-500">
        <div className="p-8 sm:p-10">
          <div className="flex justify-center mb-8">
            <div className="w-16 h-16 bg-gradient-to-tr from-indigo-600 to-violet-500 rounded-2xl flex items-center justify-center shadow-lg shadow-indigo-500/20 rotate-12">
              <i className="fas fa-comment-dots text-2xl text-white"></i>
            </div>
          </div>
          
          <h2 className="text-3xl font-bold text-center mb-2 tracking-tight">Gemini Pulse</h2>
          <p className="text-slate-400 text-center mb-8 text-sm">Join the real-time conversation</p>
          
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label htmlFor="username" className="block text-xs font-semibold text-slate-500 uppercase tracking-widest mb-2 ml-1">
                Display Name
              </label>
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-500 group-focus-within:text-indigo-400 transition-colors">
                  <i className="fas fa-user text-sm"></i>
                </div>
                <input
                  type="text"
                  id="username"
                  value={username}
                  onChange={(e) => {
                    setUsername(e.target.value);
                    setError('');
                  }}
                  className="block w-full pl-11 pr-4 py-4 bg-slate-800/50 border border-slate-700 rounded-2xl text-slate-100 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500 transition-all duration-300"
                  placeholder="e.g. AstroExplorer"
                  autoComplete="off"
                />
              </div>
              {error && (
                <p className="mt-2 text-xs text-rose-400 ml-1 animate-pulse">
                  <i className="fas fa-exclamation-circle mr-1"></i> {error}
                </p>
              )}
            </div>
            
            <button
              type="submit"
              className="w-full py-4 bg-indigo-600 hover:bg-indigo-500 text-white font-bold rounded-2xl shadow-lg shadow-indigo-600/20 active:scale-[0.98] transition-all duration-200"
            >
              Start Chatting
            </button>
          </form>
        </div>
        
        <div className="px-8 py-4 bg-slate-950/50 border-t border-slate-800 flex justify-between items-center text-[10px] text-slate-500 uppercase tracking-tighter">
          <span>v1.0.4 - Secure</span>
          <span>Latency: Ultra Low</span>
        </div>
      </div>
    </div>
  );
};

export default LoginScreen;
