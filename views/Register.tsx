
import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { TN_DISTRICTS } from '../constants';
import { db } from '../services/db';
import { auth } from '../services/auth';

const Register: React.FC<{ onAuthChange: () => void }> = ({ onAuthChange }) => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    mobile: '',
    district: '',
    address: '',
    password: '',
    consent: false
  });
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.consent) {
      setError('You must consent to the donation terms.');
      return;
    }

    try {
      const existing = db.getDonorByEmail(formData.email);
      if (existing) {
        setError('This email is already registered.');
        return;
      }

      await db.createDonor({
        fullName: formData.fullName,
        email: formData.email,
        mobile: formData.mobile,
        district: formData.district,
        address: formData.address,
        passwordHash: formData.password, // In real world, hash this
        consentGiven: formData.consent
      });

      // Auto login
      await auth.login(formData.email, formData.password);
      onAuthChange();
      navigate('/dashboard');
    } catch (err) {
      setError('System error during registration. Please try again.');
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center p-6">
      <div className="max-w-2xl w-full bg-white rounded-2xl shadow-xl border border-slate-200 overflow-hidden">
        <div className="bg-indigo-600 p-8 text-white">
          <h2 className="text-3xl font-bold mb-2">Create Identity</h2>
          <p className="text-indigo-100">Step 1 of the Trust Funnel. Join the Araneri network.</p>
        </div>
        
        <form onSubmit={handleSubmit} className="p-8 space-y-6">
          {error && (
            <div className="bg-red-50 text-red-700 p-4 rounded-lg text-sm font-medium border border-red-100">
              {error}
            </div>
          )}

          <div className="grid md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-sm font-bold text-slate-700">Full Name (Legal)</label>
              <input 
                required
                type="text" 
                className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition"
                placeholder="As per Government ID"
                value={formData.fullName}
                onChange={(e) => setFormData({...formData, fullName: e.target.value})}
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-bold text-slate-700">Mobile Number</label>
              <input 
                required
                type="tel" 
                className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition"
                placeholder="+91 XXXXX XXXXX"
                value={formData.mobile}
                onChange={(e) => setFormData({...formData, mobile: e.target.value})}
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-bold text-slate-700">Email Address</label>
            <input 
              required
              type="email" 
              className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition"
              placeholder="verified.user@domain.com"
              value={formData.email}
              onChange={(e) => setFormData({...formData, email: e.target.value})}
            />
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-sm font-bold text-slate-700">District (Tamil Nadu)</label>
              <select 
                required
                className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition appearance-none bg-white"
                value={formData.district}
                onChange={(e) => setFormData({...formData, district: e.target.value})}
              >
                <option value="">Select District</option>
                {TN_DISTRICTS.map(d => <option key={d} value={d}>{d}</option>)}
              </select>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-bold text-slate-700">Create Password</label>
              <input 
                required
                type="password" 
                className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition"
                placeholder="••••••••"
                value={formData.password}
                onChange={(e) => setFormData({...formData, password: e.target.value})}
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-bold text-slate-700">Residential Address</label>
            <textarea 
              required
              className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition h-24"
              placeholder="Door No, Street Name, Pincode"
              value={formData.address}
              onChange={(e) => setFormData({...formData, address: e.target.value})}
            />
          </div>

          <div className="flex items-start space-x-3 bg-slate-50 p-4 rounded-xl border border-slate-100">
            <input 
              type="checkbox" 
              className="mt-1 w-5 h-5 rounded text-indigo-600 focus:ring-indigo-500"
              checked={formData.consent}
              onChange={(e) => setFormData({...formData, consent: e.target.checked})}
            />
            <p className="text-xs text-slate-600 leading-relaxed">
              I explicitly consent to providing my identity details for donation auditing. I understand that all transactions are final and subject to the NGO's transparency policy. No anonymous donations allowed.
            </p>
          </div>

          <button 
            type="submit"
            className="w-full bg-indigo-600 text-white font-bold py-4 rounded-xl shadow-lg hover:bg-indigo-700 transition transform hover:scale-[1.01] active:scale-[0.99]"
          >
            Complete Onboarding
          </button>

          <p className="text-center text-sm text-slate-600">
            Already registered? <Link to="/login" className="text-indigo-600 font-bold hover:underline">Log in to your account</Link>
          </p>
        </form>
      </div>
    </div>
  );
};

export default Register;
