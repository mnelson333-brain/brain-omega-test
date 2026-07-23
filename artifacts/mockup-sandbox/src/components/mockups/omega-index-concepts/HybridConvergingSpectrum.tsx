import React, { useEffect, useState } from "react";
import "./HybridConvergingSpectrum.css";

const BIOMARKERS = [
  { id: "01", name: "DHA", description: "The primary structural fat in your brain, crucial for membrane health." },
  { id: "02", name: "EPA", description: "A powerful anti-inflammatory fat that supports mood and cellular signaling." },
  { id: "03", name: "Omega 3 Index", description: "The total percentage of EPA and DHA in your red blood cell membranes." },
  { id: "04", name: "AA/EPA Ratio", description: "The balance between pro-inflammatory and anti-inflammatory cellular forces." },
  { id: "05", name: "Omega 6/Omega 3 Ratio", description: "Overall dietary balance reflecting systemic inflammatory potential." },
  { id: "06", name: "Oleic Acid", description: "A monounsaturated fat that supports myelin production and nerve signaling." },
];

export default function HybridConvergingSpectrum() {
  const [mounted, setMounted] = useState(false);
  
  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <section className="w-full min-h-screen flex items-center justify-center hcs-bg py-16 px-6 font-figtree overflow-hidden relative">
      <div className="max-w-6xl w-full mx-auto flex flex-col relative z-10">
        
        {/* Header */}
        <div className="text-center mb-16 hcs-slide-in hcs-stagger-1" style={{ opacity: mounted ? 1 : 0, animationFillMode: 'forwards' }}>
          <span className="font-archivo uppercase tracking-widest text-xs font-bold bg-[#1D2939] text-[#F0F4F8] px-3 py-1 rounded-full inline-block mb-6">
            Patent Pending
          </span>
          <h1 className="font-archivo text-5xl md:text-7xl font-bold uppercase tracking-tighter text-[#1D2939] mb-4 leading-none">
            Brain Omega Index
          </h1>
          <p className="text-lg md:text-xl text-[#1D2939]/80 leading-relaxed max-w-2xl mx-auto">
            A single, powerful metric from 0 to 100. Computed from six critical blood biomarkers to give you a definitive picture of your cellular health.
          </p>
        </div>

        {/* Converging Graphic Area */}
        <div className="relative w-full max-w-5xl mx-auto mb-20 flex flex-col items-center">
          
          {/* Top Biomarker Chips (converging down) */}
          <div className="flex flex-wrap justify-center gap-4 mb-24 relative z-10 w-full px-4">
            {BIOMARKERS.map((marker, i) => (
              <div 
                key={marker.id} 
                className={`hcs-chip rounded-xl px-4 py-3 flex flex-col items-center justify-center w-36 md:w-40 hcs-slide-in hcs-stagger-${i+1}`}
                style={{ opacity: mounted ? 1 : 0, animationFillMode: 'forwards' }}
              >
                <div className="text-xs font-bold text-[#1D2939]/40 mb-1 font-archivo">{marker.id}</div>
                <div className="font-semibold text-[#1D2939] text-xs md:text-sm text-center leading-tight">{marker.name}</div>
              </div>
            ))}
          </div>

          {/* Converging Lines SVG */}
          <div className="absolute top-[80px] left-0 w-full h-[180px] pointer-events-none hidden md:block z-0">
            <svg className="w-full h-full" viewBox="0 0 1024 180" preserveAspectRatio="none">
              {/* Path 1 */}
              <path d="M 120 0 C 120 100, 860 50, 860 140" className="hcs-flow-line" />
              {/* Path 2 */}
              <path d="M 276 0 C 276 100, 860 50, 860 140" className="hcs-flow-line" />
              {/* Path 3 */}
              <path d="M 432 0 C 432 100, 860 50, 860 140" className="hcs-flow-line" />
              {/* Path 4 */}
              <path d="M 588 0 C 588 100, 860 80, 860 140" className="hcs-flow-line" />
              {/* Path 5 */}
              <path d="M 744 0 C 744 100, 860 100, 860 140" className="hcs-flow-line" />
              {/* Path 6 */}
              <path d="M 900 0 C 900 100, 860 100, 860 140" className="hcs-flow-line" />

              {/* Converged Active Line highlighting to 84 */}
              {mounted && (
                <path d="M 512 70 C 680 90, 860 110, 860 140" className="hcs-flow-line-active" style={{ strokeWidth: 3 }} />
              )}
            </svg>
          </div>

          {/* Spectrum Bar (The Destination) */}
          <div className="w-full relative z-10 hcs-slide-in hcs-stagger-7" style={{ opacity: mounted ? 1 : 0, animationFillMode: 'forwards' }}>
            <div className="flex justify-between items-end mb-4 font-archivo uppercase font-bold tracking-wider text-[10px] md:text-sm">
              <div className="text-[#E61E26] w-[45%]">Needs Attention (0-44)</div>
              <div className="text-[#FDBA16] w-[35%] text-center">Building (45-79)</div>
              <div className="text-[#00AEEF] w-[20%] text-right">Optimal (80-100)</div>
            </div>
            
            <div className="relative h-12 md:h-16 w-full flex rounded-full overflow-hidden shadow-inner bg-white/50">
              <div className="h-full w-[45%] bg-[#E61E26] opacity-90 hcs-spectrum-grow"></div>
              <div className="h-full w-[35%] bg-[#FDBA16] opacity-90 hcs-spectrum-grow" style={{ animationDelay: '0.2s' }}></div>
              <div className="h-full w-[20%] bg-[#00AEEF] opacity-90 hcs-spectrum-grow" style={{ animationDelay: '0.4s' }}></div>
              
              {/* Marker at 84% */}
              {mounted && (
                <div 
                  className="absolute top-1/2 -translate-y-1/2 w-12 h-12 md:w-16 md:h-16 bg-white rounded-full border-[3px] md:border-4 border-[#1D2939] flex items-center justify-center shadow-2xl z-20 hcs-marker-slide hcs-pulse-marker" 
                  style={{ transform: 'translate(-50%, -50%)', left: '0%' }}
                >
                  <span className="font-archivo font-bold text-[#1D2939] text-lg md:text-2xl mt-1">84</span>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Editorial One-liners */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-6 max-w-5xl mx-auto w-full hcs-slide-in hcs-stagger-8" style={{ opacity: mounted ? 1 : 0, animationFillMode: 'forwards' }}>
          {BIOMARKERS.map((biomarker) => (
            <div key={biomarker.id} className="group relative pl-10 border-l border-[#1D2939]/10 py-2 hover:border-[#1D2939]/40 transition-colors">
              <span className="absolute left-3 top-2 font-archivo text-xl font-bold text-[#1D2939]/20 group-hover:text-[#00AEEF] transition-colors">
                {biomarker.id}
              </span>
              <h4 className="font-archivo text-lg font-bold uppercase tracking-tight mb-1 text-[#1D2939]">
                {biomarker.name}
              </h4>
              <p className="text-[#1D2939]/70 leading-relaxed text-sm">
                {biomarker.description}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
