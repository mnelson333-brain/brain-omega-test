import React from "react";
import "./_spectrum-stack-2.css";

const markers = [
  { id: 1, name: "DHA", description: "Primary structural lipid", color: "cyan", score: "8.5%", delay: 0 },
  { id: 2, name: "EPA", description: "Cellular inflammation", color: "cyan", score: "2.1%", delay: 100 },
  { id: 3, name: "Omega 3 Index", description: "Total EPA + DHA", color: "cyan", score: "10.6%", delay: 200 },
  { id: 4, name: "AA/EPA", description: "Inflammatory balance", color: "gold", score: "1.8", delay: 300 },
  { id: 5, name: "Omega 6/Omega 3", description: "Overall ratio", color: "gold", score: "4.2", delay: 400 },
  { id: 6, name: "Oleic Acid", description: "Monounsaturated fat", color: "gold", score: "14.5%", delay: 500 },
];

export function SpectrumStack2() {
  return (
    <section className="w-full bg-[#F8FAFC] py-24 px-6 md:px-12 font-sans text-[#1D2939] overflow-hidden min-h-[100dvh] flex items-center">
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-16 xl:gap-24 w-full">
        
        {/* Left Column: Context & Brand */}
        <div className="flex-1 flex flex-col justify-center space-y-8">
          <div className="space-y-4">
            <p className="text-[#E61E26] font-bold tracking-[0.2em] uppercase text-sm">
              The Panel
            </p>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-[#1D2939] leading-[1.1] tracking-tight">
              Essential brain biomarkers.
            </h2>
            <p className="text-lg md:text-xl text-[#475569] leading-relaxed max-w-xl">
              A standard lipid panel ignores the specific fatty acids that make up your brain's cellular structure. We measure what actually matters for long-term cognitive health.
            </p>
          </div>

          <div className="pt-8 border-t border-[#E2E8F0]">
            <p className="text-xs uppercase tracking-widest text-[#475569] mb-4 font-semibold">Included in the</p>
            <div className="flex items-center gap-2">
              <span className="text-3xl font-black text-[#E61E26] tracking-tight">Brain</span>
              <span className="text-3xl font-light text-[#1D2939] tracking-tight flex items-start">
                Omega Test<sup className="text-sm mt-1 ml-0.5">™</sup>
              </span>
            </div>
          </div>
        </div>

        {/* Right Column: Stat Tiles */}
        <div className="flex-[1.2] flex flex-col gap-4">
          
          {/* Hero Tile */}
          <div className="bg-[#1D2939] rounded-xl p-8 shadow-xl relative overflow-hidden flex flex-col md:flex-row justify-between items-center gap-8 stack-2-animate-fade border-b-4 border-[#E61E26]" style={{animationDelay: '600ms'}}>
            <div className="absolute top-0 right-0 w-64 h-64 bg-[#00AEEF] opacity-10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/4 pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-[#E61E26] opacity-10 rounded-full blur-3xl translate-y-1/2 -translate-x-1/4 pointer-events-none" />
            
            <div className="relative z-10 flex flex-col gap-2">
              <h3 className="font-extrabold text-2xl text-white tracking-tight uppercase">Brain Omega Index</h3>
              <p className="text-[#94a3b8] text-sm max-w-[280px]">
                The synthesis of your essential fatty acid profile, scored for cognitive longevity.
              </p>
            </div>
            
            <div className="relative z-10 flex flex-col items-end">
              <div className="text-6xl md:text-7xl font-black text-white tracking-tighter flex items-baseline">
                79<span className="text-2xl md:text-3xl text-[#64748b] font-medium ml-1">/100</span>
              </div>
              <div className="text-xs font-bold uppercase tracking-widest text-[#00AEEF] mt-2">
                Optimal Zone
              </div>
            </div>
          </div>

          {/* Stat Grid */}
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {markers.map((marker) => (
              <div 
                key={marker.id} 
                className={`rounded-xl p-6 shadow-sm flex flex-col gap-4 relative overflow-hidden group stack-2-animate-fade ${
                  marker.color === 'cyan' 
                    ? 'bg-[#00AEEF] text-white' 
                    : 'bg-[#FDBA16] text-[#1D2939]'
                }`}
                style={{ animationDelay: `${marker.delay}ms` }}
              >
                <div>
                  <h4 className={`font-bold text-sm uppercase tracking-wider mb-1 ${marker.color === 'cyan' ? 'text-white' : 'text-[#1D2939]'}`}>
                    {marker.name}
                  </h4>
                  <p className={`text-xs leading-tight line-clamp-2 ${marker.color === 'cyan' ? 'text-white/80' : 'text-[#1D2939]/70'}`}>
                    {marker.description}
                  </p>
                </div>
                <div className="mt-auto">
                  <span className="text-4xl font-black tracking-tighter">
                    {marker.score}
                  </span>
                </div>
              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}
