import React from "react";
import "./_stackbrand1.css";

const markers = [
  { id: 1, name: "DHA", description: "Primary structural lipid", color: "cyan", hex: "#00AEEF", score: "8.5%", delay: 0 },
  { id: 2, name: "EPA", description: "Cellular inflammation", color: "cyan", hex: "#00AEEF", score: "2.1%", delay: 100 },
  { id: 3, name: "Omega 3 Index", description: "Total EPA + DHA", color: "cyan", hex: "#00AEEF", score: "10.6%", delay: 200 },
  { id: 4, name: "AA/EPA", description: "Inflammatory balance", color: "gold", hex: "#FDBA16", score: "1.8", delay: 300 },
  { id: 5, name: "Omega 6/Omega 3", description: "Overall ratio", color: "gold", hex: "#FDBA16", score: "4.2", delay: 400 },
  { id: 6, name: "Oleic Acid", description: "Monounsaturated fat", color: "gold", hex: "#FDBA16", score: "14.5%", delay: 500 },
];

export function StackBrand1() {
  return (
    <section className="w-full bg-[#F8FAFC] py-24 px-6 md:px-12 font-sans text-[#1D2939] overflow-hidden min-h-[100dvh] flex items-center">
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-16 xl:gap-24 w-full items-start">
        
        {/* Left Column: Context */}
        <div className="flex-[0.8] flex flex-col justify-center space-y-8 lg:sticky lg:top-24">
          <div className="space-y-6">
            <p className="text-[#E61E26] font-bold tracking-[0.2em] uppercase text-sm stackbrand1-animate">
              The Panel
            </p>
            <h2 className="text-5xl lg:text-6xl font-extrabold text-[#1D2939] leading-[1.05] tracking-tight stackbrand1-animate" style={{animationDelay: '100ms'}}>
              Essential brain biomarkers.
            </h2>
            <p className="text-xl text-[#475569] leading-relaxed max-w-xl stackbrand1-animate" style={{animationDelay: '200ms'}}>
              A standard lipid panel ignores the specific fatty acids that make up your brain's cellular structure. We measure what actually matters for long-term cognitive health.
            </p>
          </div>
        </div>

        {/* Right Column: Stat Tiles & Brand Lockup */}
        <div className="flex-[1.2] flex flex-col gap-8 w-full">
          
          {/* Promoted Brand Lockup */}
          <div className="stackbrand1-animate flex items-center gap-3 border-b-2 border-[#E2E8F0] pb-6 mb-2" style={{animationDelay: '300ms'}}>
            <span className="text-5xl md:text-6xl font-black text-[#E61E26] tracking-tighter">Brain</span>
            <span className="text-5xl md:text-6xl font-light text-[#1D2939] tracking-tighter flex items-start">
              Omega Test<sup className="text-2xl mt-2 ml-1 font-medium">™</sup>
            </span>
          </div>
          
          {/* Hero Tile */}
          <div 
            className="bg-white rounded-2xl p-1.5 relative overflow-hidden shadow-lg stackbrand1-animate"
            style={{
              animationDelay: '400ms',
              background: 'linear-gradient(to right, #E61E26, #00AEEF)'
            }}
          >
            <div className="bg-white rounded-xl p-8 h-full w-full flex flex-col md:flex-row justify-between items-center gap-8">
              <div className="relative z-10 flex flex-col gap-3 flex-1">
                <h3 className="font-black text-3xl text-[#1D2939] tracking-tight uppercase">Brain Omega Index</h3>
                <p className="text-[#64748b] text-base max-w-[320px] leading-snug">
                  The synthesis of your essential fatty acid profile, scored for cognitive longevity.
                </p>
              </div>
              
              <div className="relative z-10 flex flex-col items-end shrink-0">
                <div className="text-7xl md:text-8xl font-black text-[#1D2939] tracking-tighter flex items-baseline">
                  79<span className="text-3xl md:text-4xl text-[#94a3b8] font-medium ml-1">/100</span>
                </div>
                <div className="text-sm font-bold uppercase tracking-[0.2em] text-[#00AEEF] mt-2">
                  Optimal Zone
                </div>
              </div>
            </div>
          </div>

          {/* Stat Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {markers.map((marker) => (
              <div 
                key={marker.id} 
                className="bg-white rounded-xl shadow-sm flex relative overflow-hidden group stackbrand1-animate border border-[#E2E8F0] hover:shadow-md transition-shadow"
                style={{ animationDelay: `${500 + marker.delay}ms` }}
              >
                {/* Left Edge Band */}
                <div 
                  className="w-4 shrink-0" 
                  style={{ backgroundColor: marker.hex }}
                />
                
                <div className="p-6 flex flex-col justify-between flex-1 gap-4">
                  <div>
                    <h4 className="font-bold text-[#1D2939] text-base uppercase tracking-wider mb-1">
                      {marker.name}
                    </h4>
                    <p className="text-sm leading-snug text-[#64748b]">
                      {marker.description}
                    </p>
                  </div>
                  <div className="mt-auto">
                    <span className="text-4xl font-black tracking-tighter text-[#1D2939]">
                      {marker.score}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}
