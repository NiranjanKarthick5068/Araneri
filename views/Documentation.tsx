
import React from 'react';

const Documentation: React.FC = () => {
  return (
    <div className="min-h-screen bg-[#fafaf9] py-20 px-6">
      <div className="max-w-5xl mx-auto space-y-16">
        <header className="text-center border-b border-stone-200 pb-12">
          <h1 className="text-5xl font-heritage font-bold text-stone-900 mb-4">Architectural Decree</h1>
          <p className="text-stone-500 font-bold uppercase tracking-[0.3em] text-xs">Araneri Digital Trust Framework v1.0</p>
        </header>

        {/* The Pillars */}
        <section className="space-y-10">
          <h2 className="text-2xl font-heritage font-bold bronze-text border-l-4 border-amber-600 pl-4">Impact-Centric Engineering</h2>
          <div className="grid md:grid-cols-1 gap-6">
            <div className="bg-white border stone-border p-8 chiseled-shadow">
              <h3 className="font-heritage text-lg mb-2">Evidence-Based UI</h3>
              <p className="text-sm text-stone-600 leading-relaxed">The 'About NGO' and 'Completed Works' sections are not static text. They are designed as a **Technical Portfolio**. Every completed work is listed with geographic metadata and fund allocation amounts to ensure 'Traceable Impact'.</p>
            </div>
            <div className="bg-white border stone-border p-8 chiseled-shadow">
              <h3 className="font-heritage text-lg mb-2">Visual Authenticity</h3>
              <p className="text-sm text-stone-600 leading-relaxed">The stewardship gallery uses 'Unfiltered Documentation Style' photography. Grayscale treatments and stone borders are used to evoke a sense of timelessness and institutional gravity, moving away from the 'flashy' nature of modern charity marketing.</p>
            </div>
          </div>
        </section>

        {/* Technical Viva Section */}
        <section className="bg-stone-900 text-stone-300 p-12 chiseled-shadow border-8 border-stone-800">
          <h2 className="text-3xl font-heritage font-bold text-white mb-8 text-center">Viva-Ready: Institutional Justification</h2>
          <div className="space-y-6 text-sm">
            <div className="border-b border-stone-800 pb-4">
              <p className="font-bold text-amber-500 uppercase tracking-widest mb-1">Q: How does this design improve NGO trust?</p>
              <p>A: By replacing generalities with specific, auditable data. The 'Completed Works' table serves as a 'Public Ledger of Success'. When a donor sees exactly what was done in Madurai or Thanjavur, with a corresponding price tag and timestamp, the cognitive trust-load is significantly reduced.</p>
            </div>
            <div className="border-b border-stone-800 pb-4">
              <p className="font-bold text-amber-500 uppercase tracking-widest mb-1">Q: Why the Mahabalipuram aesthetic?</p>
              <p>A: Aesthetics communicate values. Stone (Granite/Sandstone) represents permanence and reliability. Bronze represents heritage and tradition. By aligning the UI with Tamil Nadu's architectural pinnacle, we signal that the organization is a 'Steward' of something larger than itself.</p>
            </div>
            <div className="border-b border-stone-800 pb-4">
              <p className="font-bold text-amber-500 uppercase tracking-widest mb-1">Q: How is data integrity maintained in the 'About' section?</p>
              <p>A: The narrative is structured around 'Focus Areas' which correspond exactly to the 'Donation Purposes' in the transaction zone. This creates a closed-loop system where the mission (what we say) perfectly matches the allocation (what we do).</p>
            </div>
          </div>
        </section>

        <footer className="text-center pt-12">
          <p className="text-[10px] font-bold text-stone-400 uppercase tracking-[0.5em]">Authenticity is the soul of Araneri.</p>
        </footer>
      </div>
    </div>
  );
};

export default Documentation;
