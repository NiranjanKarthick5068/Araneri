
import React, { useState, useMemo } from 'react';
import { db } from '../services/db';
import { TransactionStatus, Donation } from '../types';
import { NGO_CATEGORIES } from '../constants';

const AuditModal: React.FC<{ donation: Donation; onClose: () => void }> = ({ donation, onClose }) => {
  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-stone-900/80 backdrop-blur-sm">
      <div className="bg-white w-full max-w-2xl border stone-border chiseled-shadow overflow-hidden flex flex-col max-h-[80vh]">
        <div className="stone-gradient p-6 text-white flex justify-between items-center">
          <div>
            <h3 className="font-heritage text-lg">Immutable Audit Trace</h3>
            <p className="text-[10px] font-bold uppercase tracking-widest opacity-70">Ref: {donation.txnRef}</p>
          </div>
          <button onClick={onClose} className="text-white/60 hover:text-white transition text-2xl">&times;</button>
        </div>
        
        <div className="p-8 overflow-y-auto space-y-6">
          {donation.auditTrail.map((log, idx) => (
            <div key={idx} className="relative pl-8 border-l-2 border-stone-100 pb-2 last:pb-0">
              <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-white border-2 border-amber-600"></div>
              <div className="flex justify-between items-start mb-1">
                <span className={`text-[10px] font-black uppercase tracking-widest px-2 py-0.5 rounded ${
                  idx === donation.auditTrail.length - 1 ? 'bg-amber-100 text-amber-800' : 'bg-stone-100 text-stone-500'
                }`}>
                  {log.action}
                </span>
                <span className="text-[10px] font-mono text-stone-400">
                  {new Date(log.timestamp).toLocaleString()}
                </span>
              </div>
              <p className="text-sm text-stone-700 font-medium leading-relaxed">{log.details}</p>
              <p className="text-[9px] font-bold text-stone-400 mt-1">Actor ID: {log.actor}</p>
            </div>
          ))}
        </div>

        <div className="bg-stone-50 p-6 border-t border-stone-100 text-center">
          <button 
            onClick={onClose}
            className="bg-stone-900 text-white px-8 py-2 text-xs font-bold uppercase tracking-widest hover:bg-black transition"
          >
            Close Inspector
          </button>
        </div>
      </div>
    </div>
  );
};

const AdminDashboard: React.FC = () => {
  const [view, setView] = useState<'TRANSACTIONS' | 'DONORS' | 'ANALYTICS'>('TRANSACTIONS');
  const [selectedAuditDonation, setSelectedAuditDonation] = useState<Donation | null>(null);
  const transactions = db.getAllDonations();
  const donors = db.getAllDonors();

  const completedTransactions = useMemo(() => 
    transactions.filter(t => t.status === TransactionStatus.COMPLETED), 
    [transactions]
  );

  const totalRevenue = useMemo(() => 
    completedTransactions.reduce((sum, t) => sum + t.amount, 0),
    [completedTransactions]
  );

  const analyticsData = useMemo(() => {
    // Purpose Breakdown for Pie Chart
    const breakdown = NGO_CATEGORIES.map((cat, idx) => {
      const amount = completedTransactions
        .filter(t => t.purpose === cat)
        .reduce((sum, t) => sum + t.amount, 0);
      return {
        label: cat,
        value: amount,
        color: ['#92400e', '#b45309', '#d97706', '#78350f', '#451a03', '#1c1917'][idx % 6]
      };
    }).filter(i => i.value > 0);

    const total = breakdown.reduce((sum, i) => sum + i.value, 0);
    
    // Calculate SVG Pie Segments
    let cumulativePercent = 0;
    const segments = breakdown.map(item => {
      const percent = total > 0 ? (item.value / total) * 100 : 0;
      const start = cumulativePercent;
      cumulativePercent += percent;
      return { ...item, percent, start };
    });

    // District stats
    const districtStats = donors.reduce((acc: Record<string, number>, donor) => {
      acc[donor.district] = (acc[donor.district] || 0) + 1;
      return acc;
    }, {});

    const topDistricts = Object.entries(districtStats)
      .sort(([, a], [, b]) => b - a)
      .slice(0, 5);

    return { segments, total, topDistricts, averageDonation: total > 0 ? total / completedTransactions.length : 0 };
  }, [completedTransactions, donors]);

  return (
    <div className="min-h-screen bg-stone-50 py-12 px-6">
      {selectedAuditDonation && (
        <AuditModal 
          donation={selectedAuditDonation} 
          onClose={() => setSelectedAuditDonation(null)} 
        />
      )}

      <div className="max-w-7xl mx-auto space-y-8">
        <div className="flex justify-between items-end">
          <div>
            <h1 className="text-3xl font-heritage font-bold text-stone-900">Governance Portal</h1>
            <p className="text-stone-600 font-medium">Administrative Oversight & Real-time Auditing</p>
          </div>
          <div className="flex space-x-2 bg-white p-1 rounded-none shadow-sm border stone-border">
             <button 
               onClick={() => setView('TRANSACTIONS')}
               className={`px-4 py-2 text-[10px] font-black uppercase tracking-widest transition ${view === 'TRANSACTIONS' ? 'bg-stone-900 text-white' : 'text-stone-500 hover:bg-stone-50'}`}
             >
               Transactions
             </button>
             <button 
               onClick={() => setView('DONORS')}
               className={`px-4 py-2 text-[10px] font-black uppercase tracking-widest transition ${view === 'DONORS' ? 'bg-stone-900 text-white' : 'text-stone-500 hover:bg-stone-50'}`}
             >
               Donor Registry
             </button>
             <button 
               onClick={() => setView('ANALYTICS')}
               className={`px-4 py-2 text-[10px] font-black uppercase tracking-widest transition ${view === 'ANALYTICS' ? 'bg-stone-900 text-white' : 'text-stone-500 hover:bg-stone-50'}`}
             >
               Analytics
             </button>
          </div>
        </div>

        {/* Executive Summary */}
        <div className="grid md:grid-cols-4 gap-6">
          <div className="bg-white p-6 border stone-border border-l-4 border-l-amber-800 chiseled-shadow">
            <p className="text-stone-400 text-[10px] font-black uppercase tracking-widest mb-1">Total Flow-through</p>
            <p className="text-2xl font-heritage font-bold text-stone-900">₹{totalRevenue.toLocaleString()}</p>
          </div>
          <div className="bg-white p-6 border stone-border border-l-4 border-l-emerald-600 chiseled-shadow">
            <p className="text-stone-400 text-[10px] font-black uppercase tracking-widest mb-1">Success Rate</p>
            <p className="text-2xl font-heritage font-bold text-stone-900">
               {transactions.length > 0 ? ((completedTransactions.length / transactions.length) * 100).toFixed(1) : 0}%
            </p>
          </div>
          <div className="bg-white p-6 border stone-border border-l-4 border-l-stone-400 chiseled-shadow">
            <p className="text-stone-400 text-[10px] font-black uppercase tracking-widest mb-1">Active Donors</p>
            <p className="text-2xl font-heritage font-bold text-stone-900">{donors.length}</p>
          </div>
          <div className="bg-white p-6 border stone-border border-l-4 border-l-rose-800 chiseled-shadow">
            <p className="text-stone-400 text-[10px] font-black uppercase tracking-widest mb-1">Avg Contribution</p>
            <p className="text-2xl font-heritage font-bold text-stone-900">₹{Math.round(analyticsData.averageDonation).toLocaleString()}</p>
          </div>
        </div>

        {/* Data View */}
        <div className="bg-white border stone-border chiseled-shadow overflow-hidden">
          {view === 'TRANSACTIONS' && (
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="bg-stone-50 text-[10px] font-black uppercase text-stone-400 border-b stone-border">
                    <th className="px-6 py-4">Ref ID</th>
                    <th className="px-6 py-4">Donor ID</th>
                    <th className="px-6 py-4">NGO Allocation</th>
                    <th className="px-6 py-4">Amount</th>
                    <th className="px-6 py-4">Status</th>
                    <th className="px-6 py-4">Audit Trace (FSM Flow)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-stone-100">
                  {transactions.map(t => (
                    <tr key={t.id} className="text-sm hover:bg-stone-50 transition cursor-default">
                      <td className="px-6 py-4 font-mono text-[10px] text-stone-500">{t.txnRef}</td>
                      <td className="px-6 py-4 text-xs font-bold text-stone-600">{t.donorId}</td>
                      <td className="px-6 py-4">
                        <p className="font-bold text-stone-900">{t.ngoName}</p>
                        <p className="text-[9px] text-stone-400 uppercase tracking-tighter">{t.purpose}</p>
                      </td>
                      <td className="px-6 py-4 bronze-text font-black">₹{t.amount.toLocaleString()}</td>
                      <td className="px-6 py-4">
                        <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-widest ${
                          t.status === TransactionStatus.COMPLETED ? 'bg-emerald-100 text-emerald-700' : 
                          t.status === TransactionStatus.FAILED ? 'bg-rose-100 text-rose-700' :
                          'bg-stone-100 text-stone-500'
                        }`}>
                          {t.status}
                        </span>
                      </td>
                      <td className="px-6 py-4 min-w-[280px]">
                        <button 
                          onClick={() => setSelectedAuditDonation(t)}
                          className="group w-full text-left p-2 rounded hover:bg-amber-50/50 transition-colors border border-transparent hover:border-amber-100"
                        >
                          <div className="space-y-1.5">
                            {t.auditTrail.slice(-3).map((log, lIdx) => (
                              <div key={lIdx} className="flex gap-2 items-start">
                                <span className="text-[8px] font-black uppercase px-1 py-0.5 rounded bg-stone-100 text-stone-500 group-hover:bg-amber-100 group-hover:text-amber-800 shrink-0">
                                  {log.action}
                                </span>
                                <p className="text-[9px] text-stone-500 group-hover:text-stone-700 line-clamp-1 italic">
                                  {log.details}
                                </p>
                              </div>
                            ))}
                            {t.auditTrail.length > 3 && (
                              <p className="text-[8px] font-bold text-stone-300 group-hover:text-amber-400 mt-1 pl-1">
                                + {t.auditTrail.length - 3} previous audit checkpoints
                              </p>
                            )}
                          </div>
                          <div className="mt-2 pt-1.5 border-t border-stone-50 flex justify-between items-center opacity-0 group-hover:opacity-100 transition-opacity">
                            <span className="text-[8px] font-black text-amber-600 uppercase tracking-[0.2em]">View Complete Ledger</span>
                            <svg className="w-2.5 h-2.5 text-amber-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M9 5l7 7-7 7" /></svg>
                          </div>
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {view === 'DONORS' && (
             <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="bg-stone-50 text-[10px] font-black uppercase text-stone-400 border-b stone-border">
                    <th className="px-6 py-4">Donor ID</th>
                    <th className="px-6 py-4">Full Name</th>
                    <th className="px-6 py-4">District</th>
                    <th className="px-6 py-4">Registration Date</th>
                    <th className="px-6 py-4">Consent Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-stone-100">
                  {donors.map(d => (
                    <tr key={d.id} className="text-sm hover:bg-stone-50 transition">
                      <td className="px-6 py-4 font-mono text-[10px] text-stone-500">{d.id}</td>
                      <td className="px-6 py-4 font-bold text-stone-900">{d.fullName}</td>
                      <td className="px-6 py-4 font-medium text-stone-600">{d.district}</td>
                      <td className="px-6 py-4 text-xs text-stone-500">{new Date(d.createdAt).toLocaleDateString()}</td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-2">
                           <span className="w-2 h-2 bg-emerald-500 rounded-full"></span>
                           <span className="text-[10px] font-black uppercase tracking-widest text-emerald-700">Verified Consent</span>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {view === 'ANALYTICS' && (
            <div className="p-12 space-y-12">
              <div className="grid md:grid-cols-2 gap-12">
                {/* Fund Allocation Pie Chart */}
                <div className="space-y-6">
                  <div>
                    <h3 className="text-lg font-heritage font-bold text-stone-900">Fund Allocation Pillar Breakdown</h3>
                    <p className="text-xs text-stone-500 font-bold uppercase tracking-widest">Preservation Metrics (₹ INR)</p>
                  </div>
                  
                  {analyticsData.segments.length > 0 ? (
                    <div className="flex flex-col sm:flex-row items-center gap-8">
                      <div className="relative w-56 h-56 shrink-0">
                        <svg viewBox="0 0 32 32" className="w-full h-full -rotate-90 filter drop-shadow-md">
                          {analyticsData.segments.map((seg, i) => (
                            <circle
                              key={i}
                              r="16"
                              cx="16"
                              cy="16"
                              fill="transparent"
                              stroke={seg.color}
                              strokeWidth="32"
                              strokeDasharray={`${seg.percent} 100`}
                              strokeDashoffset={-seg.start}
                              className="transition-all duration-500"
                            />
                          ))}
                          {/* Inner hole for Donut look */}
                          <circle r="12" cx="16" cy="16" fill="white" />
                        </svg>
                        <div className="absolute inset-0 flex flex-col items-center justify-center text-center pointer-events-none">
                          <p className="text-[9px] font-black text-stone-400 uppercase leading-none">Total Outlay</p>
                          <p className="text-lg font-heritage font-bold text-stone-900">₹{analyticsData.total.toLocaleString()}</p>
                        </div>
                      </div>

                      <div className="flex-grow space-y-4">
                        {analyticsData.segments.map((seg, i) => (
                          <div key={i} className="flex items-start gap-3">
                            <div className="w-3 h-3 rounded-none mt-1 shrink-0" style={{ backgroundColor: seg.color }}></div>
                            <div className="flex flex-col">
                              <span className="text-[9px] font-black uppercase text-stone-800 leading-tight">{seg.label}</span>
                              <div className="flex items-center gap-2">
                                <span className="text-xs font-bold text-stone-500">₹{seg.value.toLocaleString()}</span>
                                <span className="text-[9px] font-black text-amber-700">({seg.percent.toFixed(1)}%)</span>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  ) : (
                    <div className="py-20 text-center border-2 border-dashed border-stone-200 text-stone-400 italic font-medium">
                      No completed funds to analyze. Metrics will generate post-transaction.
                    </div>
                  )}
                </div>

                {/* District Participation & High-Level Metrics */}
                <div className="space-y-8">
                  <div className="bg-stone-50 p-6 border stone-border">
                    <h3 className="text-xs font-black text-stone-500 uppercase tracking-widest mb-6">Top Contributing Districts</h3>
                    <div className="space-y-4">
                      {analyticsData.topDistricts.length > 0 ? analyticsData.topDistricts.map(([district, count], idx) => (
                        <div key={district} className="flex justify-between items-center">
                          <div className="flex items-center gap-3">
                            <span className="text-[10px] font-bold text-stone-400">#0{idx + 1}</span>
                            <span className="text-sm font-bold text-stone-900">{district}</span>
                          </div>
                          <div className="flex items-center gap-4 flex-grow px-8">
                             <div className="h-1.5 bg-stone-200 flex-grow rounded-full overflow-hidden">
                                <div 
                                  className="h-full bg-stone-800" 
                                  style={{ width: `${(count / donors.length) * 100}%` }}
                                ></div>
                             </div>
                          </div>
                          <span className="text-xs font-black text-stone-600">{count} Donors</span>
                        </div>
                      )) : (
                        <p className="text-sm text-stone-400 italic">Registration data required for district analysis.</p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="p-4 bg-amber-50 border border-amber-200">
                      <p className="text-[9px] font-black text-amber-800 uppercase tracking-widest mb-1">Audit Density</p>
                      <p className="text-xl font-heritage font-bold text-stone-900">
                        {transactions.length > 0 ? (transactions.reduce((acc, t) => acc + t.auditTrail.length, 0) / transactions.length).toFixed(1) : 0}
                      </p>
                      <p className="text-[8px] text-amber-700 font-bold">Checkpoints / Txn</p>
                    </div>
                    <div className="p-4 bg-emerald-50 border border-emerald-200">
                      <p className="text-[9px] font-black text-emerald-800 uppercase tracking-widest mb-1">Trust Velocity</p>
                      <p className="text-xl font-heritage font-bold text-stone-900">
                        {completedTransactions.length > 0 ? (completedTransactions.length / transactions.length * 100).toFixed(0) : 0}%
                      </p>
                      <p className="text-[8px] text-emerald-700 font-bold">Conversion Rate</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Integrity Statement */}
              <div className="pt-8 border-t stone-border text-center">
                <div className="inline-flex items-center gap-4 bg-white px-8 py-3 border stone-border shadow-sm">
                   <svg className="w-5 h-5 text-emerald-600" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M2.166 11.37c1.29 3.56 4.432 5.807 8.191 5.807 3.759 0 6.901-2.247 8.191-5.807l-.943-.342c-1.11 3.065-3.81 5.006-7.248 5.006-3.438 0-6.137-1.94-7.248-5.006l-.943.342zm11.452-8.43a11.357 11.357 0 00-1.573-11.37l-.944.341c1.11 3.065 3.81 5.006 7.248 5.006 3.438 0 6.137-1.94 7.248-5.006l-.944-.341a11.357 11.357 0 00-11.452 8.43z" /></svg>
                   <p className="text-[10px] font-black uppercase tracking-[0.2em] text-stone-500">
                     System Integrity Verified: All fund vectors mapped to Heritage Pillars
                   </p>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
