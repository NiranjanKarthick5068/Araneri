
import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { auth } from '../services/auth';
import { UserRole } from '../types';

const Login: React.FC<{ onAuthChange: () => void }> = ({ onAuthChange }) => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const session = await auth.login(formData.email, formData.password);
    if (session) {
      onAuthChange();
      navigate(session.role === UserRole.ADMIN ? '/admin' : '/dashboard');
    } else {
      setError('Invalid email or password. Please try again.');
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-6">
      <div className="max-w-md w-full bg-white rounded-2xl shadow-xl border border-slate-200 overflow-hidden">
        <div className="p-8 text-center bg-slate-900 text-white">
          <h2 className="text-3xl font-bold mb-2 tracking-tight">Access Trust</h2>
          <p className="text-slate-400 text-sm">Secure login to the Digital Public System.</p>
        </div>

        <form onSubmit={handleSubmit} className="p-8 space-y-6">
          {error && (
            <div className="bg-red-50 text-red-700 p-4 rounded-lg text-sm font-medium border border-red-100 text-center">
              {error}
            </div>
          )}

          <div className="space-y-2">
            <label className="text-sm font-bold text-slate-700">Verified Email</label>
            <input 
              required
              type="email" 
              className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:ring-2 focus:ring-slate-900 focus:border-slate-900 outline-none transition"
              placeholder="name@example.com"
              value={formData.email}
              onChange={(e) => setFormData({...formData, email: e.target.value})}
            />
          </div>

          <div className="space-y-2">
            <div className="flex justify-between">
              <label className="text-sm font-bold text-slate-700">Password</label>
              <a href="#" className="text-xs font-semibold text-indigo-600 hover:underline">Forgot?</a>
            </div>
            <input 
              required
              type="password" 
              className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:ring-2 focus:ring-slate-900 focus:border-slate-900 outline-none transition"
              placeholder="••••••••"
              value={formData.password}
              onChange={(e) => setFormData({...formData, password: e.target.value})}
            />
          </div>

          <button 
            type="submit"
            className="w-full bg-slate-900 text-white font-bold py-4 rounded-xl shadow-lg hover:bg-black transition transform active:scale-[0.98]"
          >
            Authenticate Session
          </button>

          <div className="text-center text-sm text-slate-600 space-y-4">
            <p>New to Araneri? <Link to="/register" className="text-indigo-600 font-bold hover:underline">Register Now</Link></p>
            <div className="pt-4 border-t border-slate-100 text-xs text-slate-400">
              Session is secured with encrypted cookies and activity logging. 
              Unauthorized access attempts are reported to the Cyber Cell.
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Login;
