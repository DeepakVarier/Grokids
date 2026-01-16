
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { User } from '../types';

interface AdminLoginProps {
  onLogin: (user: User) => void;
}

const AdminLogin: React.FC<AdminLoginProps> = ({ onLogin }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Strict admin authentication simulation
    if (email === 'admin@storylease.in' && password === 'admin123') {
      const adminUser: User = { 
        id: 'admin_primary', 
        email, 
        name: 'System Admin', 
        role: 'admin' 
      };
      onLogin(adminUser);
      navigate('/admin');
    } else {
      setError('Invalid admin credentials. Please try again.');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-900 px-4">
      <div className="max-w-md w-full">
        <div className="text-center mb-8">
          <div className="w-20 h-20 bg-orange-500 rounded-3xl flex items-center justify-center text-white font-kids text-5xl mx-auto mb-6 shadow-2xl shadow-orange-500/20">S</div>
          <h1 className="text-3xl font-bold text-white tracking-tight">Staff Portal</h1>
          <p className="text-slate-400 mt-2 font-medium">Internal Management System</p>
        </div>

        <div className="bg-white/5 backdrop-blur-xl p-8 rounded-[2rem] border border-white/10 shadow-2xl">
          <form onSubmit={handleSubmit} className="space-y-6">
            {error && (
              <div className="p-4 bg-rose-500/10 border border-rose-500/20 text-rose-400 text-sm rounded-xl font-medium animate-shake">
                {error}
              </div>
            )}
            
            <div>
              <label className="block text-xs font-bold text-slate-400 mb-2 uppercase tracking-widest">Admin ID / Email</label>
              <input 
                type="email" 
                required 
                value={email}
                onChange={(e) => {setEmail(e.target.value); setError('');}}
                placeholder="admin@storylease.in"
                className="w-full bg-slate-800/50 border border-white/5 rounded-xl px-4 py-4 text-white focus:ring-2 focus:ring-orange-500 focus:outline-none transition-all placeholder:text-slate-600"
              />
            </div>
            
            <div>
              <label className="block text-xs font-bold text-slate-400 mb-2 uppercase tracking-widest">Secure Password</label>
              <input 
                type="password" 
                required 
                value={password}
                onChange={(e) => {setPassword(e.target.value); setError('');}}
                placeholder="••••••••"
                className="w-full bg-slate-800/50 border border-white/5 rounded-xl px-4 py-4 text-white focus:ring-2 focus:ring-orange-500 focus:outline-none transition-all placeholder:text-slate-600"
              />
            </div>

            <button 
              type="submit" 
              className="w-full bg-orange-500 text-white py-4 rounded-xl font-bold text-lg hover:bg-orange-600 transition-all shadow-xl shadow-orange-500/20 active:scale-[0.98]"
            >
              Authorize Access
            </button>
          </form>

          <div className="mt-8 pt-8 border-t border-white/5">
            <div className="bg-orange-500/10 p-4 rounded-2xl border border-orange-500/20 text-xs">
              <p className="text-orange-400 font-bold mb-2 flex items-center gap-2">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
                </svg>
                FOR SYSTEM DEMO:
              </p>
              <div className="text-slate-300 space-y-1">
                <p>User: <span className="font-mono text-white select-all">admin@storylease.in</span></p>
                <p>Pass: <span className="font-mono text-white select-all">admin123</span></p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-8 text-center">
          <button 
            onClick={() => navigate('/')}
            className="text-slate-500 hover:text-slate-300 text-sm font-medium transition-colors"
          >
            &larr; Return to Customer Store
          </button>
        </div>
      </div>
    </div>
  );
};

export default AdminLogin;
