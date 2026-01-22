
import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { db } from '../services/db';
import { TransactionStatus } from '../types';

const ReceiptView: React.FC = () => {
  const { id } = useParams();
  const allDonations = db.getAllDonations();
  const donation = allDonations.find(d => d.id === id);
  const donor = db.getAllDonors().find(dr => dr.id === donation?.donorId);

  if (!donation || donation.status !== TransactionStatus.COMPLETED) {
    return (
      <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center p-6">
        <h2 className="text-2xl font-bold text-slate-800 mb-4">Invalid Receipt</h2>
        <Link to="/dashboard" className="text-indigo-600 font-bold hover:underline">Return to Dashboard</Link>
      </div>
    );
  }

  const handlePrint = () => window.print();

  return (
    <div className="min-h-screen bg-slate-100 py-12 px-6 flex flex-col items-center">
      <div className="print:shadow-none print:border-none w-full max-w-3xl bg-white rounded-xl shadow-2xl border border-slate-200 overflow-hidden" id="receipt">
        {/* Header */}
        <div className="bg-indigo-600 text-white p-10 flex justify-between items-start">
           <div>
             <h1 className="text-4xl font-black tracking-tighter mb-2">ARANERI</h1>
             <p className="text-indigo-100 font-medium">Digital Public Trust Receipt</p>
           </div>
           <div className="text-right">
             <p className="text-sm font-bold opacity-80">Reference No:</p>
             <p className="font-mono text-lg">{donation.txnRef}</p>
           </div>
        </div>

        <div className="p-10 space-y-10">
          {/* Main Info */}
          <div className="flex flex-col md:flex-row justify-between gap-8">
            <div className="space-y-4">
              <div>
                <p className="text-xs font-bold text-slate-400 uppercase">Donor Information</p>
                <p className="text-lg font-bold text-slate-900">{donor?.fullName}</p>
                <p className="text-sm text-slate-600">{donor?.email}</p>
                <p className="text-sm text-slate-600">{donor?.district}, Tamil Nadu</p>
              </div>
              <div>
                <p className="text-xs font-bold text-slate-400 uppercase">NGO Recipient</p>
                <p className="text-lg font-bold text-indigo-600">{donation.ngoName}</p>
                <p className="text-sm text-slate-600">Verification ID: VRC-TN-MOCK-99</p>
              </div>
            </div>
            <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100 text-right min-w-[200px]">
              <p className="text-xs font-bold text-slate-400 uppercase mb-1">Donation Amount</p>
              <p className="text-4xl font-black text-slate-900">₹{donation.amount.toLocaleString()}</p>
              <div className="mt-4 pt-4 border-t border-slate-200">
                <p className="text-xs text-emerald-600 font-bold">✓ Transaction Reconciled</p>
              </div>
            </div>
          </div>

          {/* Audit Trail */}
          <div className="space-y-4">
            <h3 className="text-sm font-bold text-slate-800 uppercase tracking-widest border-b border-slate-100 pb-2">Blockchain-Simulated Audit Log</h3>
            <div className="space-y-3">
              {donation.auditTrail.map((log, idx) => (
                <div key={idx} className="flex items-start space-x-4 text-xs">
                  <span className="font-mono text-slate-400 w-32 shrink-0">{new Date(log.timestamp).toLocaleTimeString()}</span>
                  <div className="flex flex-col">
                    <span className="font-bold text-slate-700">{log.action}</span>
                    <span className="text-slate-500">{log.details}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="pt-8 border-t border-slate-100 flex justify-between items-center text-[10px] text-slate-400">
             <p>This is a computer-generated document. No signature required. Validated by Araneri Trust Engine.</p>
             <div className="bg-slate-100 p-2 rounded">
                QR CODE MOCK
             </div>
          </div>
        </div>
      </div>

      <div className="mt-8 flex space-x-4 no-print">
        <button 
          onClick={handlePrint}
          className="bg-slate-900 text-white px-6 py-3 rounded-lg font-bold hover:bg-black transition shadow-lg"
        >
          Print Receipt
        </button>
        <Link to="/dashboard" className="bg-white text-slate-900 px-6 py-3 rounded-lg font-bold hover:bg-slate-50 transition border border-slate-200">
          Back to Dashboard
        </Link>
      </div>
    </div>
  );
};

export default ReceiptView;
