import React from 'react';
import './_grid.css';

export function AnalyteGrid() {
  const regularAnalytes = [
    {
      id: 1,
      name: "DHA",
      desc: "The primary structural lipid of the brain.",
      color: "var(--brand-cyan)",
      abbr: "Dh"
    },
    {
      id: 2,
      name: "EPA",
      desc: "Crucial for modulating cellular inflammation.",
      color: "var(--brand-cyan)",
      abbr: "Ep"
    },
    {
      id: 3,
      name: "Omega 3 Index",
      desc: "Total combined EPA and DHA in RBC membranes.",
      color: "var(--brand-cyan)",
      abbr: "O3"
    },
    {
      id: 4,
      name: "AA/EPA",
      desc: "The balance of pro/anti-inflammatory fatty acids.",
      color: "var(--brand-gold)",
      abbr: "Ae"
    },
    {
      id: 5,
      name: "Omega 6/Omega 3",
      desc: "Overall essential fatty acid inflammatory status.",
      color: "var(--brand-gold)",
      abbr: "63"
    },
    {
      id: 6,
      name: "Oleic Acid",
      desc: "The key monounsaturated fat in your cell membranes.",
      color: "var(--brand-gold)",
      abbr: "Oa"
    }
  ];

  return (
    <section className="analyte-grid-container w-full py-24 px-6 md:px-12 bg-[#F8FAFC]">
      <div className="max-w-7xl mx-auto flex flex-col gap-16">
        
        {/* Header Section */}
        <div className="max-w-3xl flex flex-col gap-4">
          <div className="flex items-center gap-4">
            <span className="text-[var(--brand-text)] font-semibold tracking-[0.2em] text-xs uppercase">
              The Panel
            </span>
            <div className="h-px bg-[var(--brand-border)] flex-grow max-w-[100px]" />
          </div>
          
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-[var(--brand-navy)] leading-tight tracking-tight">
            Essential brain biomarkers.
          </h2>
          
          <p className="text-lg md:text-xl text-[var(--brand-text)] leading-relaxed max-w-2xl font-light">
            A standard lipid panel ignores the specific fatty acids that make up your brain's cellular structure. We measure what actually matters for long-term cognitive health.
          </p>
        </div>

        {/* Grid Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          
          {/* Hero Card (Brain Omega Index) */}
          <div className="col-span-1 md:col-span-2 lg:col-span-2 xl:col-span-2 row-span-2 analyte-card bg-[var(--brand-navy)] rounded-2xl p-8 md:p-10 flex flex-col justify-between relative overflow-hidden group">
            {/* Background Accent */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-[var(--brand-red)] to-[var(--brand-cyan)] opacity-20 blur-3xl -mr-10 -mt-10 rounded-full pointer-events-none" />
            
            <div className="relative z-10 flex flex-col h-full justify-between gap-12">
              <div className="flex justify-between items-start">
                <div className="flex items-center justify-center w-16 h-16 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 text-white font-bold text-2xl">
                  Bx
                </div>
                <div className="bg-[var(--brand-red)] text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                  The Synthesis
                </div>
              </div>
              
              <div className="flex flex-col gap-4">
                <h3 className="text-3xl md:text-4xl font-extrabold text-white">
                  Brain Omega Index
                </h3>
                <p className="text-lg text-white/80 font-light max-w-md">
                  All markers synthesized into one clear 0-100 score. The ultimate measure of your brain's cellular foundation.
                </p>
              </div>
            </div>
            
            {/* Decorative bottom bar */}
            <div className="absolute bottom-0 left-0 w-full h-2 flex">
              <div className="h-full bg-[var(--brand-red)] w-1/2" />
              <div className="h-full bg-[var(--brand-cyan)] w-1/2" />
            </div>
          </div>

          {/* Regular Cards */}
          {regularAnalytes.map((analyte) => (
            <div key={analyte.id} className="analyte-card bg-white border border-[var(--brand-border)] rounded-2xl p-6 flex flex-col gap-6 relative overflow-hidden">
              <div 
                className="absolute top-0 left-0 w-full h-1" 
                style={{ backgroundColor: analyte.color }}
              />
              
              <div className="flex items-center gap-4">
                <div 
                  className="flex items-center justify-center w-12 h-12 rounded-xl text-white font-bold text-lg"
                  style={{ backgroundColor: analyte.color }}
                >
                  {analyte.abbr}
                </div>
                <h3 className="text-xl font-bold text-[var(--brand-navy)] leading-tight">
                  {analyte.name}
                </h3>
              </div>
              
              <p className="text-[var(--brand-text)] font-light leading-relaxed">
                {analyte.desc}
              </p>
            </div>
          ))}

        </div>
      </div>
    </section>
  );
}
