import React from "react";
import "./HybridNarrativeFlow.css";

const BIOMARKERS = [
  { id: "01", name: "DHA", description: "The primary structural fat in your brain." },
  { id: "02", name: "EPA", description: "A powerful anti-inflammatory fat." },
  { id: "03", name: "Omega 3 Index", description: "Total EPA and DHA in RBC membranes." },
  { id: "04", name: "AA/EPA Ratio", description: "Balance of pro/anti-inflammatory forces." },
  { id: "05", name: "Omega 6/Omega 3", description: "Overall dietary balance reflection." },
  { id: "06", name: "Oleic Acid", description: "Supports myelin production." },
];

export default function HybridNarrativeFlow() {
  return (
    <section className="w-full min-h-[900px] flex flex-col items-center justify-center hyb-flow-bg font-figtree p-8 md:p-12 overflow-hidden">
      <div className="max-w-6xl w-full mx-auto relative z-10 flex flex-col items-center">
        
        {/* Step 1: Headline */}
        <div className="text-center mb-16 fade-in-up stagger-1 max-w-3xl">
          <div className="mb-4">
            <span className="font-archivo uppercase tracking-widest text-xs font-bold bg-[#1D2939] text-[#F0F4F8] px-3 py-1 rounded-full inline-block">
              Patent Pending
            </span>
          </div>
          <h1 className="font-archivo text-6xl md:text-7xl font-bold uppercase tracking-tight text-[#1D2939] mb-4">
            Brain <span className="text-[#00AEEF]">Omega Index</span>
          </h1>
          <p className="text-xl text-[#1D2939]/80 leading-relaxed font-light">
            A single, powerful metric cutting through the noise. Six crucial biomarkers synthesized into a definitive picture of your cellular health.
          </p>
        </div>

        {/* Step 2: The Six Pillars (Row of Chips) */}
        <div className="w-full mb-8 relative fade-in-up stagger-2">
          <h3 className="font-archivo text-xl font-bold uppercase tracking-widest text-[#1D2939]/50 text-center mb-6">
            The Six Pillars
          </h3>
          
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 relative z-10">
            {BIOMARKERS.map((marker, i) => (
              <div key={marker.id} className={`hyb-chip rounded-xl p-5 flex flex-col items-center text-center group fade-in-up`} style={{ animationDelay: `${0.4 + i * 0.1}s` }}>
                <span className="font-archivo text-sm font-bold text-[#1D2939]/30 mb-1 group-hover:text-[#00AEEF] transition-colors">
                  {marker.id}
                </span>
                <span className="font-bold text-[#1D2939] leading-tight mb-2">{marker.name}</span>
                <span className="text-xs text-[#1D2939]/60 leading-snug">{marker.description}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Step 3: Vertical Flow & Analysis Stage */}
        <div className="w-full flex flex-col items-center justify-center my-6 relative fade-in-up stagger-6">
          {/* Vertical flow lines */}
          <div className="h-16 w-full flex justify-center opacity-60">
            <svg width="40" height="64" viewBox="0 0 40 64" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M20 0 V64" className="hyb-flow-line" />
              <path d="M10 0 V64" className="hyb-flow-line" style={{ animationDelay: "0.5s" }} />
              <path d="M30 0 V64" className="hyb-flow-line" style={{ animationDelay: "0.2s" }} />
            </svg>
          </div>

          <div className="relative z-10 flex flex-col items-center justify-center bg-white border border-[#1D2939]/10 rounded-3xl p-6 shadow-lg z-20">
            <div className="w-24 h-24 rounded-full bg-[#1D2939] flex items-center justify-center text-white text-center shadow-xl border-4 border-[#F0F4F8] z-10">
              <div>
                <svg className="w-6 h-6 mx-auto mb-1 text-[#00AEEF]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
                </svg>
                <div className="font-archivo font-bold text-[10px] tracking-widest uppercase leading-tight">Proprietary<br/>Analysis</div>
              </div>
            </div>
          </div>

          <div className="h-16 w-full flex justify-center opacity-80">
            <svg width="20" height="64" viewBox="0 0 20 64" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M10 0 V64" className="hyb-flow-line hyb-flow-line-active" />
            </svg>
          </div>
        </div>

        {/* Step 4: Spectrum Bar Finale */}
        <div className="w-full max-w-4xl fade-in-up stagger-7 mt-4">
          <h3 className="font-archivo text-xl font-bold uppercase tracking-widest text-[#1D2939]/50 text-center mb-8">
            Composite Score
          </h3>
          
          <div className="bg-white rounded-3xl p-8 md:p-12 shadow-xl border border-[#1D2939]/5">
            <div className="flex justify-between items-end mb-4 font-archivo uppercase font-bold tracking-wider text-xs md:text-sm">
              <div className="text-[#E61E26] w-[45%]">Needs Attention (0-44)</div>
              <div className="text-[#FDBA16] w-[35%]">Building (45-79)</div>
              <div className="text-[#00AEEF] w-[20%] text-right">Optimal (80-100)</div>
            </div>
            
            <div className="relative h-14 md:h-16 w-full flex rounded-full overflow-hidden shadow-inner mb-6 bg-[#F0F4F8]">
              <div className="h-full w-[45%] bg-[#E61E26] opacity-90 relative overflow-hidden">
                <div className="absolute inset-0 bg-white/20 w-full h-full skew-x-12 -ml-10 transform scale-150"></div>
              </div>
              <div className="h-full w-[35%] bg-[#FDBA16] opacity-90"></div>
              <div className="h-full w-[20%] bg-[#00AEEF] opacity-90"></div>
              
              {/* Marker at 84% */}
              <div className="absolute top-1/2 -translate-y-1/2 w-16 h-16 md:w-20 md:h-20 bg-white rounded-full border-4 border-[#00AEEF] flex flex-col items-center justify-center shadow-2xl z-20 hyb-marker-slide hyb-pulse-ring">
                <span className="font-archivo text-3xl md:text-4xl font-bold text-[#1D2939] leading-none tracking-tighter -mb-1 mt-1">84</span>
              </div>
            </div>
            
            <p className="text-center text-[#1D2939]/70 text-sm md:text-base font-light max-w-2xl mx-auto mt-8 fade-in-up stagger-8">
              Excellent neuro-protective profile. Ratios indicate robust support for cognitive function and longevity.
            </p>
          </div>
        </div>

      </div>
    </section>
  );
}