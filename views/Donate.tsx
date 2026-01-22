
import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { NGO_CATEGORIES } from '../constants';
import { db } from '../services/db';
import { auth } from '../services/auth';
import { TransactionStatus } from '../types';

const Donate: React.FC = () => {
  const navigate = useNavigate();
  const session = auth.getSession();
  const [amount, setAmount] = useState('');
  const [ngo, setNgo] = useState('Araneri Heritage Trust');
  const [purpose, setPurpose] = useState(NGO_CATEGORIES[0]);
  const [isProcessing, setIsProcessing] = useState(false);
  const [step, setStep] = useState<TransactionStatus | 'START'>('START');

  // Real-time calculation of fund allocation across categories
  const allocationData = useMemo(() => {
    const completedDonations = db.getAllDonations().filter(d => d.status === TransactionStatus.COMPLETED);
    const totalDonated = completedDonations.reduce((acc, d) => acc + d.amount, 0);

    return NGO_CATEGORIES.map(cat => {
      const catTotal = completedDonations
        .filter(d => d.purpose === cat)
        .reduce((acc, d) => acc + d.amount, 0);
      
      return {
        category: cat,
        total: catTotal,
        percentage: totalDonated > 0 ? (catTotal / totalDonated) * 100 : 0
      };
    });
  }, [isProcessing]); // Re-calculate when donation finishes

  const handleDonation = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!session || !amount || !ngo) return;

    setIsProcessing(true);
    
    // Zone 3 Logic: Multi-stage Stewardship Verification
    setStep(TransactionStatus.INITIATED);
    const donation = await db.createDonation({
      donorId: session.user.id,
      ngoName: ngo,
      amount: parseFloat(amount),
      purpose: purpose,
      status: TransactionStatus.INITIATED,
      timestamp: new Date().toISOString()
    });

    await new Promise(r => setTimeout(r, 1500));
    setStep(TransactionStatus.PROCESSING);
    await db.updateDonationStatus(donation.id, TransactionStatus.PROCESSING, "Syncing with Heritage Treasury Gateway...");

    await new Promise(r => setTimeout(r, 2000));
    setStep(TransactionStatus.AUTHORIZED);
    await db.updateDonationStatus(donation.id, TransactionStatus.AUTHORIZED, "Identity verified against Aadhaar/PAN mock database.");

    await new Promise(r => setTimeout(r, 1500));
    const isSuccess = Math.random() > 0.05; // High reliability system

    if (isSuccess) {
      setStep(TransactionStatus.COMPLETED);
      await db.updateDonationStatus(donation.id, TransactionStatus.COMPLETED, "Transaction reconciled by Senior Auditor.");
      setTimeout(() => navigate(`/receipt/${donation.id}`), 2000);
    } else {
      setStep(TransactionStatus.FAILED);
      await db.updateDonationStatus(donation.id, TransactionStatus.FAILED, "Security Handshake Failed. Funds reversed.");
      setTimeout(() => setIsProcessing(false), 3000);
    }
  };

  if (isProcessing) {
    return (
      <div className="min-h-screen stone-gradient flex items-center justify-center p-6 text-white text-center">
        <div className="max-w-md w-full space-y-8">
          <div className="flex justify-center mb-12">
             <div className="w-20 h-20 border-t-4 border-amber-600 border-r-4 border-r-transparent rounded-full animate-spin"></div>
          </div>
          <h2 className="text-3xl font-heritage font-bold">Stewardship Flow</h2>
          <div className="space-y-3">
             {[
               { id: TransactionStatus.INITIATED, label: 'Initiating Record' },
               { id: TransactionStatus.PROCESSING, label: 'Treasury Handshake' },
               { id: TransactionStatus.AUTHORIZED, label: 'Identity Authorization' },
               { id: TransactionStatus.COMPLETED, label: 'Public Audit Finalized' }
             ].map((s) => (
               <div key={s.id} className={`p-4 border chiseled-shadow transition-all ${step === s.id ? 'bg-amber-800 border-amber-500' : 'bg-stone-900/50 border-stone-700 opacity-40'}`}>
                 <p className="text-[10px] font-bold uppercase tracking-widest">{s.label}</p>
               </div>
             ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#fafaf9] py-16 px-6">
      <div className="max-w-5xl mx-auto grid md:grid-cols-5 gap-8">
        
        {/* Real-time Allocation Section */}
        <div className="md:col-span-2 space-y-6">
          <div className="bg-white border stone-border chiseled-shadow p-8">
            <h3 className="text-xs font-bold text-stone-500 uppercase tracking-[0.3em] mb-6">Treasury Allocation Insight</h3>
            <p className="text-sm text-stone-600 mb-8 font-medium leading-relaxed">
              A real-time visual representation of how community funds are currently distributed across our heritage pillars.
            </p>
            
            <div className="space-y-6">
              {allocationData.map((item, idx) => (
                <div key={idx} className="space-y-2">
                  <div className="flex justify-between items-end">
                    <p className="text-[10px] font-black text-stone-800 uppercase tracking-wider max-w-[70%]">{item.category}</p>
                    <p className="text-xs font-heritage bronze-text font-bold">₹{item.total.toLocaleString()}</p>
                  </div>
                  <div className="w-full bg-stone-100 h-2 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-amber-700 transition-all duration-1000 ease-out"
                      style={{ width: `${Math.max(item.percentage, 2)}%` }}
                    ></div>
                  </div>
                  <p className="text-[9px] text-stone-400 font-bold text-right">{item.percentage.toFixed(1)}% OF TRUST</p>
                </div>
              ))}
            </div>

            <div className="mt-10 pt-6 border-t border-stone-100">
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></div>
                <p className="text-[10px] font-bold text-stone-400 uppercase tracking-widest">Live Audit Synchronized</p>
              </div>
            </div>
          </div>

          <div className="bg-amber-900 text-amber-100 p-6 chiseled-shadow">
            <h4 className="font-heritage text-sm mb-2">Architect's Note</h4>
            <p className="text-[10px] leading-relaxed opacity-80">
              Allocation is strictly managed by our non-discretionary engine. Funds cannot be shifted between pillars without a verified governance decree.
            </p>
          </div>
        </div>

        {/* Donation Form Section */}
        <div className="md:col-span-3">
          <div className="bg-white border stone-border chiseled-shadow overflow-hidden">
            <div className="stone-gradient p-10 text-white border-b-4 border-amber-800">
              <h2 className="text-3xl font-heritage font-bold mb-2">Fund Allocation</h2>
              <p className="text-stone-400 text-xs font-bold uppercase tracking-widest">Zone III: Donation Management</p>
            </div>

            <form onSubmit={handleDonation} className="p-10 space-y-8">
              <div className="space-y-2">
                <label className="text-[10px] font-black text-stone-500 uppercase tracking-[0.2em]">Primary Trust</label>
                <input readOnly value={ngo} className="w-full px-4 py-3 bg-stone-50 border stone-border text-stone-800 font-bold outline-none" />
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-black text-stone-500 uppercase tracking-[0.2em]">Preservation Category</label>
                <select 
                  className="w-full px-4 py-4 bg-white border stone-border focus:border-amber-600 outline-none transition font-bold text-stone-800"
                  value={purpose}
                  onChange={(e) => setPurpose(e.target.value)}
                >
                  {NGO_CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
                </select>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-black text-stone-500 uppercase tracking-[0.2em]">Contribution Amount (₹ INR)</label>
                <div className="relative">
                  <span className="absolute left-6 top-1/2 -translate-y-1/2 font-heritage text-xl bronze-text">₹</span>
                  <input 
                    required
                    type="number" 
                    min="500"
                    className="w-full pl-12 pr-6 py-6 bg-stone-50 border-2 stone-border focus:border-amber-600 focus:bg-white outline-none transition text-3xl font-black text-stone-900"
                    placeholder="0.00"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                  />
                </div>
                <p className="text-[10px] font-bold text-stone-400 italic">Historical Preservation requires a minimum support of ₹500.</p>
              </div>

              <div className="bg-stone-50 p-6 border-l-4 border-amber-600">
                <div className="flex space-x-4">
                  <svg className="w-6 h-6 bronze-text shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                  </svg>
                  <p className="text-xs text-stone-600 leading-relaxed font-medium">
                    This transaction is identity-verified. By authorizing, you become a Patron (Kavalar) of the selected heritage category. Your donation is fully traceable in the Araneri Public Ledger.
                  </p>
                </div>
              </div>

              <button 
                type="submit"
                className="w-full stone-gradient text-white font-heritage font-bold py-5 rounded-none shadow-xl hover:bg-black transition-all transform active:scale-[0.98] border border-stone-700"
              >
                Authorize Fund Allocation
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Donate;
