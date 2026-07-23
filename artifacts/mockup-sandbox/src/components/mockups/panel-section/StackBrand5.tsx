import React from "react";
import "./_stack-brand-5.css";

const markers = [
  { id: 1, name: "DHA", description: "Primary structural lipid", color: "cyan", hex: "#00AEEF", score: "8.5%", delay: 100 },
  { id: 2, name: "EPA", description: "Cellular inflammation", color: "cyan", hex: "#00AEEF", score: "2.1%", delay: 150 },
  { id: 3, name: "Omega 3 Index", description: "Total EPA + DHA", color: "cyan", hex: "#00AEEF", score: "10.6%", delay: 200 },
  { id: 4, name: "AA/EPA", description: "Inflammatory balance", color: "gold", hex: "#FDBA16", score: "1.8", delay: 250 },
  { id: 5, name: "Omega 6/Omega 3", description: "Overall ratio", color: "gold", hex: "#FDBA16", score: "4.2", delay: 300 },
  { id: 6, name: "Oleic Acid", description: "Monounsaturated fat", color: "gold", hex: "#FDBA16", score: "14.5%", delay: 350 },
];

const HexagonMotif = ({ className, color }: { className?: string; color: string }) => (
  <svg className={className} viewBox="0 0 100 100" style={{ color }}>
    <polygon points="50 5 95 28 95 72 50 95 5 72 5 28" fill="none" stroke="currentColor" strokeWidth="2" />
    <circle cx="50" cy="50" r="12" fill="none" stroke="currentColor" strokeWidth="1.5" />
    <line x1="50" y1="5" x2="50" y2="38" stroke="currentColor" strokeWidth="1.5" />
    <line x1="95" y1="72" x2="60" y2="56" stroke="currentColor" strokeWidth="1.5" />
    <line x1="5" y1="72" x2="40" y2="56" stroke="currentColor" strokeWidth="1.5" />
  </svg>
);

export function StackBrand5() {
  return (
    <section className="w-full bg-[#F8FAFC] py-24 px-6 md:px-12 font-sans text-[#1D2939] overflow-hidden min-h-[100dvh] flex items-center">
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-16 xl:gap-24 w-full">
        
        {/* Left Column: Context */}
        <div className="flex-1 flex flex-col justify-center space-y-8">
          <div className="space-y-6">
            <p className="text-[#E61E26] font-bold tracking-[0.2em] uppercase text-sm sb5-animate-fade">
              The Panel
            </p>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-[#1D2939] leading-[1.1] tracking-tight sb5-animate-fade" style={{ animationDelay: '100ms' }}>
              Essential brain biomarkers.
            </h2>
            <p className="text-lg md:text-xl text-[#475569] leading-relaxed max-w-xl sb5-animate-fade" style={{ animationDelay: '200ms' }}>
              A standard lipid panel ignores the specific fatty acids that make up your brain's cellular structure. We measure what actually matters for long-term cognitive health.
            </p>
          </div>
        </div>

        {/* Right Column: Stat Tiles & Brand Lockup */}
        <div className="flex-[1.3] flex flex-col">
          
          {/* Promoted Brand Lockup */}
          <div className="mb-10 text-5xl md:text-6xl flex items-center gap-3 sb5-animate-fade">
            <span className="font-black text-[#E61E26] tracking-tight">Brain</span>
            <span className="font-light text-[#1D2939] tracking-tight flex items-start">
              Omega Test<sup className="text-2xl mt-2 ml-1 text-[#1D2939]/50">™</sup>
            </span>
          </div>

          <div className="flex flex-col gap-6">
            {/* Hero Tile */}
            <div className="bg-white rounded-2xl p-8 shadow-[0_8px_30px_rgb(0,0,0,0.04)] relative overflow-hidden flex flex-col md:flex-row justify-between items-center gap-8 sb5-animate-fade border border-slate-100" style={{animationDelay: '300ms'}}>
              {/* Gradient Band */}
              <div className="absolute top-0 left-0 right-0 h-2 bg-gradient-to-r from-[#FDBA16] to-[#E61E26]" />
              
              <HexagonMotif className="absolute -right-12 -bottom-12 w-64 h-64 text-[#E61E26] opacity-[0.03]" color="currentColor" />
              
              <div className="relative z-10 flex flex-col gap-3 flex-1">
                <div className="inline-flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-[#E61E26]"></span>
                  <h3 className="font-extrabold text-lg text-[#1D2939] tracking-widest uppercase">Brain Omega Index</h3>
                </div>
                <p className="text-[#64748b] text-sm max-w-[280px] leading-relaxed">
                  The synthesis of your essential fatty acid profile, scored for cognitive longevity.
                </p>
              </div>
              
              <div className="relative z-10 flex flex-col items-end">
                <div className="text-6xl md:text-7xl font-black text-[#1D2939] font-mono tracking-tighter flex items-baseline">
                  79<span className="text-2xl md:text-3xl text-[#94a3b8] font-sans font-medium ml-1">/100</span>
                </div>
                <div className="text-xs font-bold uppercase tracking-widest text-[#00AEEF] mt-2 bg-[#00AEEF]/10 px-3 py-1 rounded-full">
                  Optimal Zone
                </div>
              </div>
            </div>

            {/* Stat Grid */}
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {markers.map((marker) => (
                <div 
                  key={marker.id} 
                  className="bg-white rounded-xl p-6 shadow-[0_4px_20px_rgb(0,0,0,0.03)] border border-slate-100 flex flex-col gap-5 relative overflow-hidden group sb5-animate-fade"
                  style={{ animationDelay: `${marker.delay + 300}ms` }}
                >
                  <HexagonMotif 
                    className="absolute -right-6 -bottom-6 w-32 h-32 opacity-10 transition-transform duration-700 group-hover:scale-110" 
                    color={marker.hex} 
                  />
                  
                  <div className="relative z-10">
                    <h4 className="font-bold text-sm uppercase tracking-wider mb-1.5 text-[#1D2939]">
                      {marker.name}
                    </h4>
                    <p className="text-xs leading-relaxed text-[#64748b]">
                      {marker.description}
                    </p>
                  </div>
                  <div className="mt-auto relative z-10">
                    <span 
                      className="text-4xl font-mono font-bold tracking-tighter"
                      style={{ color: marker.hex }}
                    >
                      {marker.score}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
