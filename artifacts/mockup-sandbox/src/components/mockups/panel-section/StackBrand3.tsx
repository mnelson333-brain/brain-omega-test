import React from "react";
import "./_stackbrand3.css";

const markers = [
  { id: 1, name: "DHA", description: "Primary structural lipid", color: "cyan", score: "8.5%", delay: 100 },
  { id: 2, name: "EPA", description: "Cellular inflammation", color: "cyan", score: "2.1%", delay: 200 },
  { id: 3, name: "Omega 3 Index", description: "Total EPA + DHA", color: "cyan", score: "10.6%", delay: 300 },
  { id: 4, name: "AA/EPA", description: "Inflammatory balance", color: "gold", score: "1.8", delay: 400 },
  { id: 5, name: "Omega 6/Omega 3", description: "Overall ratio", color: "gold", score: "4.2", delay: 500 },
  { id: 6, name: "Oleic Acid", description: "Monounsaturated fat", color: "gold", score: "14.5%", delay: 600 },
];

export function StackBrand3() {
  return (
    <section className="w-full bg-[#F8FAFC] py-24 px-6 md:px-12 font-sans text-[#1D2939] overflow-hidden min-h-[100dvh] flex items-center">
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-16 xl:gap-24 w-full">
        
        {/* Left Column: Context */}
        <div className="flex-1 flex flex-col justify-center space-y-8">
          <div className="space-y-4">
            <p className="text-[#E61E26] font-bold tracking-[0.2em] uppercase text-sm stack-3-animate-fade" style={{animationDelay: '0ms'}}>
              The Panel
            </p>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-[#1D2939] leading-[1.1] tracking-tight stack-3-animate-fade" style={{animationDelay: '100ms'}}>
              Essential brain biomarkers.
            </h2>
            <p className="text-lg md:text-xl text-[#475569] leading-relaxed max-w-xl stack-3-animate-fade" style={{animationDelay: '200ms'}}>
              A standard lipid panel ignores the specific fatty acids that make up your brain's cellular structure. We measure what actually matters for long-term cognitive health.
            </p>
          </div>
        </div>

        {/* Right Column: Stat Tiles & Brand Lockup */}
        <div className="flex-[1.2] flex flex-col gap-8">
          
          {/* Promoted Brand Lockup */}
          <div className="flex items-center gap-3 stack-3-animate-fade pb-2 border-b-2 border-[#E2E8F0]" style={{animationDelay: '100ms'}}>
            <span className="text-5xl md:text-6xl font-black text-[#E61E26] tracking-tighter">Brain</span>
            <span className="text-5xl md:text-6xl font-light text-[#1D2939] tracking-tighter flex items-start">
              Omega Test<sup className="text-2xl mt-2 ml-1">™</sup>
            </span>
          </div>

          <div className="flex flex-col gap-4">
            {/* Hero Tile - Restyled */}
            <div className="bg-[#00AEEF] rounded-2xl p-8 md:p-10 shadow-lg relative overflow-hidden flex flex-col md:flex-row justify-between items-center gap-8 stack-3-animate-fade border border-[#0090c7]" style={{animationDelay: '200ms'}}>
              {/* Decorative accent graphic */}
              <div className="absolute top-0 right-0 w-64 h-64 border-[40px] border-white opacity-10 rounded-full translate-x-1/3 -translate-y-1/3 pointer-events-none" />
              
              <div className="relative z-10 flex flex-col gap-3">
                <h3 className="font-black text-3xl text-white tracking-tight uppercase">Brain Omega Index</h3>
                <p className="text-white/90 text-base max-w-[280px] font-medium">
                  The synthesis of your essential fatty acid profile, scored for cognitive longevity.
                </p>
              </div>
              
              <div className="relative z-10 flex flex-col items-end">
                <div className="text-7xl md:text-8xl font-black text-white tracking-tighter flex items-baseline drop-shadow-sm">
                  79<span className="text-3xl md:text-4xl text-white/80 font-medium ml-1">/100</span>
                </div>
                <div className="text-sm font-bold uppercase tracking-widest text-[#FDBA16] mt-2 bg-white/10 px-3 py-1 rounded-full border border-[#FDBA16]/30 backdrop-blur-sm">
                  Optimal Zone
                </div>
              </div>
            </div>

            {/* Stat Grid - Light Tints */}
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {markers.map((marker) => (
                <div 
                  key={marker.id} 
                  className={`rounded-2xl p-6 shadow-sm flex flex-col gap-4 relative overflow-hidden group stack-3-animate-fade border transition-transform hover:-translate-y-1 hover:shadow-md ${
                    marker.color === 'cyan' 
                      ? 'bg-[#00AEEF]/5 border-[#00AEEF]/20' 
                      : 'bg-[#FDBA16]/5 border-[#FDBA16]/30'
                  }`}
                  style={{ animationDelay: `${marker.delay + 300}ms` }}
                >
                  <div className="relative z-10">
                    <h4 className="font-extrabold text-sm uppercase tracking-wider mb-1 text-[#1D2939]">
                      {marker.name}
                    </h4>
                    <p className="text-xs leading-tight text-[#475569]">
                      {marker.description}
                    </p>
                  </div>
                  <div className="mt-auto relative z-10">
                    <span className={`text-4xl font-black tracking-tighter ${
                      marker.color === 'cyan' ? 'text-[#00AEEF]' : 'text-[#d69800]' // Slightly darker gold for readability
                    }`}>
                      {marker.score}
                    </span>
                  </div>
                  {/* Subtle background icon/shape */}
                  <div className={`absolute -bottom-4 -right-4 w-24 h-24 rounded-full opacity-10 pointer-events-none ${
                    marker.color === 'cyan' ? 'bg-[#00AEEF]' : 'bg-[#FDBA16]'
                  }`} />
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
