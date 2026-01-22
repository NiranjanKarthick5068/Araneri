
import React from 'react';
import { Link } from 'react-router-dom';

const COMPLETED_WORKS = [
  {
    title: "Shore Temple Perimeter Conservation",
    location: "Chengalpattu (Mahabalipuram)",
    year: "2022",
    purpose: "Salt-air erosion prevention & stone fortification",
    funds: "₹18,50,000",
    impact: "Stabilized 14 external relief carvings dating to the 8th century."
  },
  {
    title: "Thinnai School Infrastructure Project",
    location: "Madurai (Rural Districts)",
    year: "2023",
    purpose: "Digital-Traditional hybrid education centers",
    funds: "₹12,20,000",
    impact: "Provided 450 rural students with heritage-integrated literacy programs."
  },
  {
    title: "Cauvery Delta Flood Rehabilitation",
    location: "Thanjavur & Nagapattinam",
    year: "2023",
    purpose: "Emergency community welfare & temple drainage repair",
    funds: "₹25,00,000",
    impact: "Restored access to 12 village community centers post-monsoon."
  },
  {
    title: "Ulavarani: Ancient Step-well Restoration",
    location: "Tiruchirappalli",
    year: "2021",
    purpose: "Water heritage conservation",
    funds: "₹9,80,000",
    impact: "Revived a 1,000-year-old temple tank, restoring local groundwater levels."
  }
];

const Landing: React.FC = () => {
  return (
    <div className="flex flex-col bg-[#fafaf9]">
      {/* Zone 1: Hero & Heritage Identity */}
      <section className="stone-gradient text-white py-32 px-6 relative overflow-hidden border-b-8 border-amber-900">
        <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/granite.png')]"></div>
        <div className="max-w-5xl mx-auto relative z-10">
          <div className="flex justify-center mb-8">
            <div className="bg-amber-900/40 backdrop-blur-sm border border-amber-700 text-amber-200 px-6 py-2 rounded-full text-[10px] font-bold uppercase tracking-[0.4em]">
              Araneri: The Path of Righteousness
            </div>
          </div>
          <h1 className="text-5xl md:text-7xl font-heritage font-bold mb-8 text-center leading-[1.1] tracking-tight">
            The Guardians of <span className="text-amber-600">Dravidian</span> Legacy.
          </h1>
          <p className="text-xl md:text-2xl text-stone-300 mb-12 text-center max-w-3xl mx-auto font-medium leading-relaxed italic">
            "Preserving the chiseled history of Tamil Nadu through modern transparency and ancient stewardship."
          </p>
          <div className="flex flex-col sm:flex-row justify-center items-center gap-6">
            <Link to="/register" className="bg-amber-600 text-white px-10 py-4 rounded-none font-bold text-lg shadow-xl hover:bg-amber-500 transition-all transform hover:-translate-y-1 w-full sm:w-auto text-center border-b-4 border-amber-800 font-heritage">
              Enter Stewardship
            </Link>
          </div>
        </div>
      </section>

      {/* Zone 2: About the NGO - Mission & Narrative */}
      <section className="py-24 px-6 bg-white border-b border-stone-200">
        <div className="max-w-5xl mx-auto space-y-16">
          <div className="text-center space-y-6">
            <h2 className="text-xs font-bold text-amber-800 uppercase tracking-[0.5em]">Institutional Profile</h2>
            <h3 className="text-4xl font-heritage font-bold text-stone-900">The Araneri Foundation Story</h3>
            <div className="w-24 h-1 bg-amber-600 mx-auto"></div>
          </div>

          <div className="grid md:grid-cols-2 gap-12 text-stone-700 leading-relaxed font-medium">
            <div className="space-y-6">
              <p>
                Founded in the heart of Tamil Nadu, **Araneri Heritage Trust** was established to address the silent erosion of our civilization's physical memory. We observed that while our temples and monuments are celebrated as tourism hubs, the granular preservation of their stone chemistry and the welfare of their custodial communities were often neglected.
              </p>
              <p>
                Our mission is simple yet profound: To bridge the gap between ancient stone and modern citizen. We treat every donation not as a gift, but as a **Social Investment** in the continuity of our culture.
              </p>
            </div>
            <div className="space-y-6">
              <p>
                Every rupee flowing through the Araneri system is strictly allocated using a **Triple-Audit Protocol**. We focus on structural conservation (Ulavarani), digital cataloging of epigraphy, and the socio-economic empowerment of rural artisans who carry the lineage of bronze casting and stone carving.
              </p>
              <p>
                By joining Araneri, you aren't just giving; you are becoming an active participant in a **Digital Public Trust** designed to outlast us all, much like the Shore Temple that inspires our work.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Zone 3: Focus Areas - UNESCO Style Documentation */}
      <section className="py-24 px-6 bg-stone-50">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-center text-xs font-bold text-stone-500 uppercase tracking-[0.4em] mb-16">Strategic Preservation Pillars</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: "Temple Preservation",
                prob: "Structural instability in non-protected rural shrines.",
                action: "Technical reinforcement using traditional lime-mortar and stone grafting.",
                impact: "Prevented collapse of 5 Pallava-style shrines in 2023.",
                icon: "🏛️"
              },
              {
                title: "Rural Education",
                prob: "Loss of cultural context in modern rural schooling.",
                action: "Establishing 'Thinnai' hybrid classrooms with heritage curriculum.",
                impact: "Over 1,200 students connected to local history and arts.",
                icon: "📖"
              },
              {
                title: "Artisan Welfare",
                prob: "Dying lineages of bronze casting and stone carving.",
                action: "Providing medical aid and market-linkage for master craftsmen.",
                impact: "Supported 85 artisan families across the Swamimalai region.",
                icon: "🎨"
              }
            ].map((pillar, i) => (
              <div key={i} className="bg-white p-8 border stone-border chiseled-shadow space-y-6">
                <div className="text-4xl">{pillar.icon}</div>
                <h4 className="font-heritage text-xl font-bold text-stone-900 border-b pb-2">{pillar.title}</h4>
                <div className="space-y-3 text-sm">
                  <p><span className="font-bold uppercase text-[10px] text-stone-400">Problem:</span> <br />{pillar.prob}</p>
                  <p><span className="font-bold uppercase text-[10px] text-amber-700">Action:</span> <br />{pillar.action}</p>
                  <p><span className="font-bold uppercase text-[10px] text-emerald-700">Outcome:</span> <br />{pillar.impact}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Zone 4: Completed Works & Impact Ledger */}
      <section className="py-24 px-6 bg-white">
        <div className="max-w-7xl mx-auto space-y-12">
          <div className="flex flex-col md:flex-row justify-between items-end gap-6">
            <div className="space-y-4">
              <h2 className="text-xs font-bold text-amber-800 uppercase tracking-[0.5em]">Audit Record</h2>
              <h3 className="text-4xl font-heritage font-bold text-stone-900">Completed Works Across Tamil Nadu</h3>
            </div>
            <div className="text-right">
              <p className="text-2xl font-black text-stone-900">₹65,50,000+</p>
              <p className="text-xs font-bold text-stone-400 uppercase">Total Verified Project Outlay</p>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-stone-100 border-y-2 border-stone-200">
                  <th className="px-6 py-4 text-xs font-bold uppercase tracking-widest text-stone-500">Project & Location</th>
                  <th className="px-6 py-4 text-xs font-bold uppercase tracking-widest text-stone-500">Year</th>
                  <th className="px-6 py-4 text-xs font-bold uppercase tracking-widest text-stone-500">Expenditure</th>
                  <th className="px-6 py-4 text-xs font-bold uppercase tracking-widest text-stone-500">Impact Summary</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-100 font-medium">
                {COMPLETED_WORKS.map((work, i) => (
                  <tr key={i} className="hover:bg-stone-50 transition-colors">
                    <td className="px-6 py-6">
                      <p className="text-stone-900 font-bold">{work.title}</p>
                      <p className="text-xs text-stone-400">{work.location}</p>
                    </td>
                    <td className="px-6 py-6 text-sm text-stone-600 font-heritage">{work.year}</td>
                    <td className="px-6 py-6 text-amber-800 font-black">{work.funds}</td>
                    <td className="px-6 py-6 text-sm text-stone-600 italic">"{work.impact}"</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Zone 5: Artifact Gallery - Visual Proof */}
      <section className="py-24 px-6 bg-stone-900 text-white overflow-hidden">
        <div className="max-w-7xl mx-auto space-y-16">
          <div className="text-center space-y-4">
            <h2 className="text-xs font-bold text-amber-500 uppercase tracking-[0.5em]">Evidence of Heritage</h2>
            <h3 className="text-4xl font-heritage font-bold">Stewardship Gallery</h3>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-8">
            {[
              { url: "https://images.unsplash.com/photo-1609920658906-8223bd289001?auto=format&fit=crop&w=600&q=80", cap: "Shore Temple: External Fortification" },
              { url: "https://images.unsplash.com/photo-1582510003544-4d00b7f74220?auto=format&fit=crop&w=600&q=80", cap: "Tanjore: Gopuram Structural Audit" },
              { url: "https://images.unsplash.com/photo-1610448721566-47369c768e70?auto=format&fit=crop&w=600&q=80", cap: "Madurai: Stone Relief Conservation" },
              { url: "https://images.unsplash.com/photo-1599661046289-e31897846e41?auto=format&fit=crop&w=600&q=80", cap: "Stone Carving: Heritage Preservation" },
              { url: "https://images.unsplash.com/photo-1577083288073-40892c0860a4?auto=format&fit=crop&w=600&q=80", cap: "Community Welfare: Rural Support" },
              { url: "https://images.unsplash.com/photo-1587474260584-136574528ed5?auto=format&fit=crop&w=600&q=80", cap: "Water Heritage: Well Restoration" }
            ].map((img, i) => (
              <div key={i} className="group relative aspect-square overflow-hidden bg-stone-800 border-4 border-stone-800 hover:border-amber-600 transition-all">
                <img src={img.url} alt={img.cap} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 transform group-hover:scale-110" />
                <div className="absolute inset-0 bg-gradient-to-t from-stone-950/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity p-6 flex items-end">
                  <p className="text-[10px] font-bold uppercase tracking-widest text-amber-400">{img.cap}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Zone 6: Transparency Declaration */}
      <section className="py-24 px-6 bg-amber-50 border-y border-amber-100">
        <div className="max-w-3xl mx-auto text-center space-y-8">
          <div className="inline-block p-4 bg-amber-100 text-amber-900 rounded-full mb-4">
            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04a11.357 11.357 0 00-1.573 11.37c1.29 3.56 4.432 5.807 8.191 5.807 3.759 0 6.901-2.247 8.191-5.807a11.357 11.357 0 00-1.573-11.37z" /></svg>
          </div>
          <h3 className="text-3xl font-heritage font-bold text-stone-900 tracking-tight">Public Trust Declaration</h3>
          <p className="text-stone-600 font-medium leading-relaxed">
            Araneri operates on a **Non-Discretionary Allocation** model. Every fund entered into the system is locked to a specific cause and cannot be diverted. Our transaction engine generates tamper-proof digital receipts, and we provide bi-annual audit reports directly to every registered donor. We ensure that zero anonymous funds enter our ledger to maintain strict anti-money laundering compliance and absolute transparency.
          </p>
          <div className="pt-8 border-t border-amber-200 text-[10px] font-black uppercase tracking-[0.4em] text-amber-800">
            Heritage. Accountability. Future.
          </div>
        </div>
      </section>
    </div>
  );
};

export default Landing;
