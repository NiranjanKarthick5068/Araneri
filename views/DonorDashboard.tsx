
import React, { useState, useEffect, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { auth } from '../services/auth';
import { db } from '../services/db';
import { Donation, TransactionStatus } from '../types';
import { NGO_CATEGORIES } from '../constants';

const DonorDashboard: React.FC = () => {
  const session = auth.getSession();
  const [donations, setDonations] = useState<Donation[]>([]);
  const [hoveredSegment, setHoveredSegment] = useState<any | null>(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    if (session && session.user.id) {
      setDonations(db.getDonationsByDonor(session.user.id));
    }
  }, [session]);

  const completedDonations = useMemo(() => 
    donations.filter(d => d.status === TransactionStatus.COMPLETED), 
  [donations]);

  const totalImpact = useMemo(() => 
    completedDonations.reduce((sum, d) => sum + d.amount, 0),
  [completedDonations]);

  const purposeBreakdown = useMemo(() => {
    const categories = NGO_CATEGORIES.map((cat, idx) => {
      const amount = completedDonations
        .filter(d => d.purpose === cat)
        .reduce((sum, d) => sum + d.amount, 0);
      return { 
        category: cat, 
        amount, 
        percentage: totalImpact > 0 ? (amount / totalImpact) * 100 : 0,
        color: [
          '#92400e', // amber-800
          '#b45309', // amber-700
          '#d97706', // amber-600
          '#78350f', // amber-900
          '#451a03', // amber-950
          '#1c1917'  // stone-900
        ][idx % 6]
      };
    }).filter(item => item.amount > 0);
    return categories;
  }, [completedDonations, totalImpact]);

  // Donut Chart logic
  let cumulativePercentage = 0;
  const donutSegments = purposeBreakdown.map(item => {
    const start = cumulativePercentage;
    cumulativePercentage += item.percentage;
    return { ...item, start };
  });

  const handleMouseMove = (e: React.MouseEvent) => {
    setMousePos({ x: e.clientX, y: e.clientY });
  };

  return (
    <div className="min-h-screen bg-slate-50 py-12 px-6">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <h1 className="text-3xl font-bold text-slate-900">Donor Dashboard</h1>
            <p className="text-slate-600">Impact tracking for {session?.user.fullName}</p>
          </div>
          <Link to="/donate" className="bg-indigo-600 text-white px-8 py-4 rounded-xl font-bold shadow-lg hover:bg-indigo-700 transition text-center">
            Initiate New Donation
          </Link>
        </div>

        {/* Stats Grid */}
        <div className="grid md:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
            <p className="text-slate-500 text-sm font-bold uppercase tracking-wider mb-2">Total Contributions</p>
            <p className="text-4xl font-extrabold text-indigo-600">₹{totalImpact.toLocaleString()}</p>
          </div>
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
            <p className="text-slate-500 text-sm font-bold uppercase tracking-wider mb-2">NGOs Supported</p>
            <p className="text-4xl font-extrabold text-slate-900">{new Set(donations.map(d => d.ngoName)).size}</p>
          </div>
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
            <p className="text-slate-500 text-sm font-bold uppercase tracking-wider mb-2">Status</p>
            <div className="flex items-center space-x-2">
               <span className="w-3 h-3 bg-emerald-500 rounded-full animate-pulse"></span>
               <p className="text-lg font-bold text-emerald-600">Verified Citizen Donor</p>
            </div>
          </div>
        </div>

        {/* Impact Visualizer & Breakdown */}
        <div className="grid md:grid-cols-2 gap-8">
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-8 relative overflow-visible">
            <h2 className="text-xs font-bold text-stone-500 uppercase tracking-widest mb-8 border-b border-stone-100 pb-2">Cultural Investment Breakdown</h2>
            
            {purposeBreakdown.length > 0 ? (
              <div className="flex flex-col sm:flex-row items-center gap-12">
                <div className="relative w-48 h-48 shrink-0">
                  <svg viewBox="0 0 32 32" className="w-full h-full -rotate-90 filter drop-shadow-sm">
                    {donutSegments.map((seg, i) => (
                      <circle
                        key={i}
                        r="16"
                        cx="16"
                        cy="16"
                        fill="transparent"
                        stroke={seg.color}
                        strokeWidth="8"
                        strokeDasharray={`${seg.percentage} 100`}
                        strokeDashoffset={-seg.start}
                        className="cursor-pointer transition-all duration-300 hover:stroke-[10px] origin-center"
                        onMouseEnter={() => setHoveredSegment(seg)}
                        onMouseMove={handleMouseMove}
                        onMouseLeave={() => setHoveredSegment(null)}
                      />
                    ))}
                    <circle r="12" cx="16" cy="16" fill="white" />
                  </svg>
                  <div className="absolute inset-0 flex flex-col items-center justify-center text-center pointer-events-none">
                    <p className="text-[10px] font-bold text-stone-400 uppercase leading-none mb-1">Total</p>
                    <p className="text-xl font-heritage font-bold text-stone-900 leading-none">₹{totalImpact.toLocaleString()}</p>
                  </div>
                </div>

                <div className="flex-grow space-y-4">
                  {donutSegments.map((seg, i) => (
                    <div 
                      key={i} 
                      className={`flex items-start gap-3 group cursor-default transition-all duration-300 ${hoveredSegment && hoveredSegment.category !== seg.category ? 'opacity-30 blur-[0.5px]' : 'opacity-100'}`}
                      onMouseEnter={() => setHoveredSegment(seg)}
                      onMouseLeave={() => setHoveredSegment(null)}
                    >
                      <div 
                        className="w-3 h-3 rounded-full mt-1 shrink-0 transition-transform group-hover:scale-125 shadow-sm" 
                        style={{ backgroundColor: seg.color }}
                      ></div>
                      <div className="flex flex-col">
                        <span className="text-[10px] font-black uppercase tracking-tight text-stone-800 leading-tight">
                          {seg.category}
                        </span>
                        <div className="flex items-center gap-2">
                          <span className="text-xs font-bold text-stone-500">₹{seg.amount.toLocaleString()}</span>
                          <span className="text-[9px] font-bold text-amber-600 bg-amber-50 px-1.5 py-0.5 rounded border border-amber-100">{seg.percentage.toFixed(1)}%</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center py-12 text-center space-y-4">
                <div className="w-20 h-20 border-2 border-dashed border-stone-200 rounded-full flex items-center justify-center text-stone-300">
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 3.055A9.001 9.001 0 1020.945 13H11V3.055z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M20.488 9H15V3.512A9.025 9.025 0 0120.488 9z" /></svg>
                </div>
                <p className="text-sm text-stone-400 font-medium italic">No completed contributions yet. <br/>Historical data will appear after your first donation.</p>
              </div>
            )}

            {/* Floating Heritage Tooltip */}
            {hoveredSegment && (
              <div 
                className="fixed z-[200] pointer-events-none bg-stone-900 text-white p-4 shadow-2xl border-l-4 border-amber-500 backdrop-blur-md transition-opacity duration-200 animate-in fade-in zoom-in-95"
                style={{ 
                  left: mousePos.x + 20, 
                  top: mousePos.y + 20,
                  width: '240px'
                }}
              >
                <div className="flex items-center justify-between mb-3 border-b border-stone-800 pb-2">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full animate-pulse" style={{ backgroundColor: hoveredSegment.color }}></div>
                    <p className="text-[8px] font-black uppercase tracking-[0.2em] text-amber-500">Audit Insight</p>
                  </div>
                  <p className="text-[7px] font-mono text-stone-500 uppercase tracking-tighter">REF: LDGR-{Math.random().toString(36).substr(2,4).toUpperCase()}</p>
                </div>
                
                <h4 className="text-[11px] font-heritage font-bold leading-tight mb-3 text-stone-100">{hoveredSegment.category}</h4>
                
                <div className="space-y-2">
                  <div className="flex justify-between items-baseline">
                    <span className="text-[9px] font-bold text-stone-500 uppercase">Total Support</span>
                    <span className="text-sm font-heritage font-bold text-amber-500">₹{hoveredSegment.amount.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between items-baseline">
                    <span className="text-[9px] font-bold text-stone-500 uppercase">Trust Portion</span>
                    <span className="text-xs font-black text-white">{hoveredSegment.percentage.toFixed(1)}%</span>
                  </div>
                </div>

                <div className="mt-4 pt-2 border-t border-stone-800 flex items-center gap-2">
                   <svg className="w-3 h-3 text-emerald-500" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M2.166 11.37c1.29 3.56 4.432 5.807 8.191 5.807 3.759 0 6.901-2.247 8.191-5.807l-.943-.342c-1.11 3.065-3.81 5.006-7.248 5.006-3.438 0-6.137-1.94-7.248-5.006l-.943.342zm11.452-8.43a11.357 11.357 0 00-1.573-11.37l-.944.341c1.11 3.065 3.81 5.006 7.248 5.006 3.438 0 6.137-1.94 7.248-5.006l-.944-.341a11.357 11.357 0 00-11.452 8.43z" /></svg>
                   <span className="text-[7px] font-bold text-stone-500 uppercase tracking-widest">Verified by Public Stewardship Engine</span>
                </div>
              </div>
            )}
          </div>

          <div className="bg-stone-900 rounded-2xl p-8 text-white relative overflow-hidden flex flex-col justify-center shadow-xl">
            <div className="absolute top-0 right-0 p-8 opacity-10">
               <svg width="120" height="120" viewBox="0 0 100 100"><path d="M50 20 L80 80 L20 80 Z" fill="currentColor" /></svg>
            </div>
            <div className="relative z-10 space-y-6">
              <h3 className="text-amber-500 font-heritage text-xl font-bold">Patronage Verification</h3>
              <p className="text-stone-400 text-sm leading-relaxed">
                As a registered patron of Araneri, your contributions directly fund verified heritage restoration projects. Each slice of your investment represents a commitment to preserving the living legacy of Tamil Nadu.
              </p>
              <div className="pt-6 border-t border-stone-800">
                <p className="text-[10px] font-bold text-stone-500 uppercase tracking-widest mb-2">Governance Seal</p>
                <div className="inline-flex items-center gap-2 bg-stone-800 px-4 py-2 rounded-full border border-stone-700">
                  <div className="w-2 h-2 bg-amber-500 rounded-full shadow-[0_0_8px_rgba(245,158,11,0.5)]"></div>
                  <span className="text-[10px] font-black uppercase text-amber-200">System Integrity: Nominal</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Recent Transactions */}
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="px-6 py-4 border-b border-slate-200 bg-slate-50 flex justify-between items-center">
            <h2 className="font-bold text-slate-800">Transaction History</h2>
            <button className="text-sm font-bold text-indigo-600 hover:underline">Download Report</button>
          </div>
          
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="text-xs uppercase text-slate-400 font-bold bg-slate-50">
                  <th className="px-6 py-4">Transaction ID</th>
                  <th className="px-6 py-4">NGO Name</th>
                  <th className="px-6 py-4">Amount</th>
                  <th className="px-6 py-4">Date</th>
                  <th className="px-6 py-4">Status</th>
                  <th className="px-6 py-4">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {donations.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="px-6 py-12 text-center text-slate-400 italic font-medium">No transactions found. Start your journey by making a donation.</td>
                  </tr>
                ) : donations.map((donation) => (
                  <tr key={donation.id} className="hover:bg-slate-50 transition group">
                    <td className="px-6 py-4 font-mono text-xs text-slate-500 group-hover:text-slate-900">{donation.txnRef}</td>
                    <td className="px-6 py-4">
                      <p className="font-semibold text-slate-800">{donation.ngoName}</p>
                      <p className="text-[9px] text-slate-400 uppercase tracking-tighter">{donation.purpose}</p>
                    </td>
                    <td className="px-6 py-4 font-bold text-indigo-600">₹{donation.amount.toLocaleString()}</td>
                    <td className="px-6 py-4 text-sm text-slate-600">{new Date(donation.timestamp).toLocaleDateString()}</td>
                    <td className="px-6 py-4">
                      <span className={`px-2 py-1 rounded-full text-[10px] font-extrabold uppercase tracking-widest ${
                        donation.status === TransactionStatus.COMPLETED ? 'bg-emerald-100 text-emerald-700 border border-emerald-200' :
                        donation.status === TransactionStatus.FAILED ? 'bg-red-100 text-red-700 border border-red-200' :
                        'bg-amber-100 text-amber-700 border border-amber-200'
                      }`}>
                        {donation.status}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      {donation.status === TransactionStatus.COMPLETED && (
                        <Link to={`/receipt/${donation.id}`} className="inline-flex items-center gap-1.5 text-xs font-bold text-indigo-600 hover:text-indigo-800 transition group/link">
                          <span>View Receipt</span>
                          <svg className="w-3 h-3 transition-transform group-hover/link:translate-x-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" /></svg>
                        </Link>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DonorDashboard;
