import React from 'react';
import './_editorial-split.css';

export function EditorialSplit() {
  const analytes = [
    { num: '01', name: 'DHA', desc: 'The primary structural lipid of the brain.', color: 'es-brand-cyan' },
    { num: '02', name: 'EPA', desc: 'Crucial for modulating cellular inflammation.', color: 'es-brand-cyan' },
    { num: '03', name: 'Omega 3 Index', desc: 'Total combined EPA and DHA in RBC membranes.', color: 'es-brand-cyan' },
    { num: '04', name: 'AA/EPA', desc: 'The balance of pro/anti-inflammatory fatty acids.', color: 'es-brand-gold' },
    { num: '05', name: 'Omega 6/Omega 3', desc: 'Overall essential fatty acid inflammatory status.', color: 'es-brand-gold' },
    { num: '06', name: 'Oleic Acid', desc: 'The key monounsaturated fat in your cell membranes.', color: 'es-brand-gold' },
    { num: '07', name: 'Brain Omega Index', desc: 'All markers synthesized into one clear 0-100 score.', color: 'es-brand-red' },
  ];

  return (
    <section className="es-panel w-full py-24 px-6 md:px-12 lg:px-24">
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-16 lg:gap-24 relative">
        
        {/* Left: Graphic & Header (Sticky) */}
        <div className="lg:w-5/12 lg:sticky lg:top-24 h-max">
          <div className="mb-12">
            <h2 className="uppercase tracking-[0.2em] text-sm font-bold es-brand-navy mb-4">THE PANEL</h2>
            <h3 className="text-4xl md:text-5xl font-black leading-tight mb-6">Essential brain biomarkers.</h3>
            <p className="text-lg es-text-body max-w-md">
              A standard lipid panel ignores the specific fatty acids that make up your brain's cellular structure. We measure what actually matters for long-term cognitive health.
            </p>
          </div>
          
          {/* Abstract Graphic */}
          <div className="relative w-full aspect-square max-w-sm mix-blend-multiply">
            <svg viewBox="0 0 400 400" className="w-full h-full opacity-90">
              {/* Cyan circle */}
              <circle cx="150" cy="150" r="100" fill="#00AEEF" fillOpacity="0.85" style={{ mixBlendMode: 'multiply' }} />
              {/* Gold circle */}
              <circle cx="250" cy="180" r="110" fill="#FDBA16" fillOpacity="0.85" style={{ mixBlendMode: 'multiply' }} />
              {/* Red circle */}
              <circle cx="200" cy="280" r="90" fill="#E61E26" fillOpacity="0.9" style={{ mixBlendMode: 'multiply' }} />
              
              {/* Abstract connection lines / structure */}
              <path d="M150 150 L250 180 L200 280 Z" fill="none" stroke="#1D2939" strokeWidth="2" strokeDasharray="4 4" opacity="0.4" />
              <circle cx="150" cy="150" r="5" fill="#1D2939" />
              <circle cx="250" cy="180" r="5" fill="#1D2939" />
              <circle cx="200" cy="280" r="5" fill="#1D2939" />
            </svg>
          </div>
          
          {/* Brand Lockup */}
          <div className="mt-12 flex items-baseline">
            <span className="text-2xl font-black es-brand-red tracking-tight">Brain</span>
            <span className="text-2xl font-light es-brand-navy tracking-tight ml-1">Omega Test&trade;</span>
          </div>
        </div>
        
        {/* Right: List */}
        <div className="lg:w-7/12 pt-8 lg:pt-0">
          <div className="flex flex-col border-t es-border-brand">
            {analytes.map((analyte, i) => (
              <div key={i} className="py-12 border-b es-border-brand flex flex-col md:flex-row gap-6 md:gap-10 group hover:bg-white/60 transition-all duration-300 px-6 -mx-6 md:mx-0 md:px-8 rounded-2xl cursor-default">
                <div className={`text-6xl md:text-7xl font-black opacity-30 group-hover:opacity-100 transition-opacity duration-300 ${analyte.color}`}>
                  {analyte.num}
                </div>
                <div className="flex-1 mt-2 md:mt-4">
                  <h4 className="text-3xl md:text-4xl font-black es-brand-navy mb-4 tracking-tight">{analyte.name}</h4>
                  <p className="text-xl md:text-2xl es-text-body font-light leading-relaxed">
                    {analyte.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
        
      </div>
    </section>
  );
}
