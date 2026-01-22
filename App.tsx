
import React, { useState } from 'react';
import { HashRouter, Routes, Route, Navigate, Link } from 'react-router-dom';
import { auth } from './services/auth';
import { UserRole, AuthSession } from './types';

// Views
import Landing from './views/Landing';
import Register from './views/Register';
import Login from './views/Login';
import DonorDashboard from './views/DonorDashboard';
import AdminDashboard from './views/AdminDashboard';
import Donate from './views/Donate';
import ReceiptView from './views/ReceiptView';
import Documentation from './views/Documentation';

const HeritageLogo = () => (
  <svg width="40" height="40" viewBox="0 0 100 100" className="drop-shadow-sm">
    <circle cx="50" cy="50" r="45" fill="none" stroke="#92400e" strokeWidth="4" />
    <path d="M50 20 L80 80 L20 80 Z" fill="#92400e" />
    <path d="M40 80 L40 60 L60 60 L60 80" fill="#fafaf9" />
    <circle cx="50" cy="40" r="5" fill="#fafaf9" />
  </svg>
);

const Navbar: React.FC<{ session: AuthSession | null; onLogout: () => void }> = ({ session, onLogout }) => {
  return (
    <nav className="bg-stone-50 border-b border-stone-200 py-4 px-6 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <Link to="/" className="flex items-center space-x-3 group">
          <HeritageLogo />
          <div className="flex flex-col">
            <span className="text-xl font-heritage font-bold text-stone-900 tracking-tighter leading-none group-hover:text-amber-800 transition">ARANERI</span>
            <span className="text-[10px] font-bold text-stone-500 uppercase tracking-widest">Digital Public Trust</span>
          </div>
        </Link>
        <div className="flex items-center space-x-8">
          <Link to="/docs" className="text-sm font-bold text-stone-600 hover:text-amber-800 transition">Architect’s Decree</Link>
          {session ? (
            <div className="flex items-center space-x-4">
              <Link to={session.role === UserRole.ADMIN ? "/admin" : "/dashboard"} className="text-sm font-bold text-stone-800 border-b-2 border-amber-600 pb-1">
                Patron: {session.user.fullName}
              </Link>
              <button 
                onClick={onLogout}
                className="text-xs font-bold uppercase tracking-widest bg-stone-200 text-stone-700 px-4 py-2 rounded-md hover:bg-stone-300 transition"
              >
                Exit Session
              </button>
            </div>
          ) : (
            <div className="space-x-4 flex items-center">
              <Link to="/login" className="text-sm font-bold text-stone-600 hover:text-stone-900 transition">Login</Link>
              <Link to="/register" className="text-sm font-bold bg-stone-900 text-white px-6 py-2.5 rounded-md hover:bg-stone-800 shadow-md transition">Register Identity</Link>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};

const ProtectedRoute: React.FC<{ children: React.ReactNode; role?: UserRole }> = ({ children, role }) => {
  const session = auth.getSession();
  if (!session) return <Navigate to="/login" replace />;
  if (role && session.role !== role) return <Navigate to="/" replace />;
  return <>{children}</>;
};

const App: React.FC = () => {
  const [session, setSession] = useState<AuthSession | null>(auth.getSession());

  const handleAuthChange = () => setSession(auth.getSession());

  const handleLogout = () => {
    auth.logout();
    setSession(null);
    window.location.hash = '#/';
  };

  return (
    <HashRouter>
      <div className="min-h-screen flex flex-col">
        <Navbar session={session} onLogout={handleLogout} />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Landing />} />
            <Route path="/register" element={<Register onAuthChange={handleAuthChange} />} />
            <Route path="/login" element={<Login onAuthChange={handleAuthChange} />} />
            <Route path="/docs" element={<Documentation />} />
            <Route path="/dashboard" element={<ProtectedRoute role={UserRole.DONOR}><DonorDashboard /></ProtectedRoute>} />
            <Route path="/donate" element={<ProtectedRoute role={UserRole.DONOR}><Donate /></ProtectedRoute>} />
            <Route path="/receipt/:id" element={<ProtectedRoute><ReceiptView /></ProtectedRoute>} />
            <Route path="/admin" element={<ProtectedRoute role={UserRole.ADMIN}><AdminDashboard /></ProtectedRoute>} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>
        
        <footer className="bg-stone-950 text-stone-400 py-16 px-6 border-t border-stone-800">
          <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-12">
            <div>
              <h3 className="text-white font-heritage text-2xl font-bold mb-4">ARANERI</h3>
              <p className="text-sm leading-relaxed font-medium">
                A Digital Public Trust System dedicated to the restoration and preservation of Tamil Nadu's living heritage. Every rupee is a stone in the foundation of our future.
              </p>
            </div>
            <div>
              <h4 className="text-stone-200 font-bold uppercase text-xs tracking-widest mb-6">Governance Zones</h4>
              <ul className="text-sm space-y-3 font-medium">
                <li><Link to="/docs" className="hover:text-amber-500 transition">I. Cultural Identity</Link></li>
                <li><Link to="/register" className="hover:text-amber-500 transition">II. Donor Onboarding</Link></li>
                <li><Link to="/docs" className="hover:text-amber-500 transition">III. Audit Principles</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="text-stone-200 font-bold uppercase text-xs tracking-widest mb-6">Ethical Standards</h4>
              <p className="text-xs font-mono leading-relaxed">
                EST. 2024<br />
                SYSTEM_ID: TN-ARANERI-ARCH-V1<br />
                GOVERNANCE: Public Auditor Stewardship<br />
                REGION: Tamil Nadu, IN.
              </p>
            </div>
          </div>
          <div className="max-w-7xl mx-auto border-t border-stone-800 mt-12 pt-8 text-center text-[10px] font-bold uppercase tracking-[0.2em]">
            Trust is earned through transparency. Built for Tamil Nadu.
          </div>
        </footer>
      </div>
    </HashRouter>
  );
};

export default App;
