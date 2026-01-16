
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { User } from '../types';

interface LoginProps {
  onLogin: (user: User) => void;
}

const Login: React.FC<LoginProps> = ({ onLogin }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Simple simulated auth
    let user: User;
    if (email === 'admin@storylease.com') {
      user = { id: 'admin', email, name: 'Main Admin', role: 'admin' };
    } else {
      user = { id: 'user123', email, name: email.split('@')[0], role: 'customer' };
    }
    
    onLogin(user);
    navigate('/');
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center bg-slate-50 px-4">
      <div className="max-w-md w-full">
        <div className="text-center mb-10">
          <div className="w-16 h-16 bg-sky-500 rounded-2xl flex items-center justify-center text-white font-kids text-4xl mx-auto mb-6 shadow-xl shadow-sky-200">S</div>
          <h1 className="text-3xl font-kids font-bold text-slate-900">Welcome Back</h1>
          <p className="text-slate-500 mt-2">Sign in to manage your rentals</p>
        </div>

        <form onSubmit={handleSubmit} className="bg-white p-8 rounded-3xl shadow-xl border border-slate-100">
          <div className="space-y-6">
            <div>
              <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wide">Email Address</label>
              <input 
                type="email" 
                required 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 focus:ring-2 focus:ring-sky-500 focus:outline-none transition-all"
              />
            </div>
            <div>
              <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wide">Password</label>
              <input 
                type="password" 
                required 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 focus:ring-2 focus:ring-sky-500 focus:outline-none transition-all"
              />
            </div>

            <div className="flex items-center justify-between text-sm">
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" className="rounded border-slate-300 text-sky-500" />
                <span className="text-slate-600">Remember me</span>
              </label>
              <a href="#" className="text-sky-500 font-bold hover:underline">Forgot password?</a>
            </div>

            <button 
              type="submit" 
              className="w-full bg-slate-900 text-white py-4 rounded-xl font-bold text-lg hover:bg-slate-800 transition-all shadow-xl shadow-slate-200"
            >
              Sign In
            </button>
          </div>
        </form>

        <div className="mt-8 p-6 bg-amber-50 rounded-2xl border border-amber-100 text-amber-800 text-sm">
          <p className="font-bold mb-2">Demo Accounts:</p>
          <ul className="space-y-1 opacity-80">
            <li>• Admin: <code className="bg-amber-100 px-1 rounded">admin@storylease.com</code></li>
            <li>• Customer: Any other email</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Login;
