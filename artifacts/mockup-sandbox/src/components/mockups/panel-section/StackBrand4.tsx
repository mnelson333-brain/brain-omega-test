import React from "react";
import "./_stack-brand-4.css";

const markers = [
  { id: 1, name: "DHA", description: "Primary structural lipid", score: "8.5%", delay: 100, position: "75%" },
  { id: 2, name: "EPA", description: "Cellular inflammation", score: "2.1%", delay: 200, position: "60%" },
  { id: 3, name: "Omega 3 Index", description: "Total EPA + DHA", score: "10.6%", delay: 300, position: "85%" },
  { id: 4, name: "AA/EPA", description: "Inflammatory balance", score: "1.8", delay: 400, position: "40%" },
  { id: 5, name: "Omega 6/Omega 3", description: "Overall ratio", score: "4.2", delay: 500, position: "55%" },
  { id: 6, name: "Oleic Acid", description: "Monounsaturated fat", score: "14.5%", delay: 600, position: "70%" },
];

export function StackBrand4() {
  return (
    <section className="w-full bg-[#F8FAFC] py-24 px-6 md:px-12 font-sans text-[#1D2939] overflow-hidden min-h-[100dvh] flex items-center">
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-16 xl:gap-24 w-full">
        
        {/* Left Column: Context */}
        <div className="flex-1 flex flex-col justify-center space-y-8">
          <div className="space-y-4 stack-4-animate-fade">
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
        </div>

        {/* Right Column: Brand & Tiles */}
        <div className="flex-[1.2] flex flex-col gap-8">
          
          {/* Brand Lockup Promoted */}
          <div className="stack-4-animate-fade" style={{ animationDelay: '100ms' }}>
            <div className="flex items-center gap-2">
              <span className="text-4xl md:text-5xl font-black text-[#E61E26] tracking-tight">Brain</span>
              <span className="text-4xl md:text-5xl font-light text-[#1D2939] tracking-tight flex items-start">
                Omega Test<sup className="text-xl mt-1.5 ml-1">™</sup>
              </span>
            </div>
          </div>

          <div className="flex flex-col gap-4">
            {/* Hero Tile */}
            <div className="bg-white rounded-2xl p-8 shadow-sm border border-[#E2E8F0] relative overflow-hidden flex flex-col sm:flex-row justify-between items-center gap-8 stack-4-animate-fade" style={{animationDelay: '200ms'}}>
              
              <div className="relative z-10 flex flex-col gap-2 flex-1">
                <h3 className="font-extrabold text-2xl text-[#1D2939] tracking-tight uppercase">Brain Omega Index</h3>
                <p className="text-[#475569] text-sm max-w-[280px]">
                  The synthesis of your essential fatty acid profile, scored for cognitive longevity.
                </p>
              </div>
              
              <div className="relative z-10 flex items-center justify-center shrink-0">
                <div className="relative w-32 h-32 flex items-center justify-center">
                  <svg className="absolute inset-0 w-full h-full -rotate-90 transform" viewBox="0 0 100 100">
                    <circle 
                      cx="50" cy="50" r="45" 
                      fill="none" 
                      stroke="#F1F5F9" 
                      strokeWidth="8" 
                    />
                    <circle 
                      cx="50" cy="50" r="45" 
                      fill="none" 
                      stroke="url(#gradient)" 
                      strokeWidth="8" 
                      strokeLinecap="round"
                      className="stack-4-gauge-fill"
                    />
                    <defs>
                      <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="#E61E26" />
                        <stop offset="100%" stopColor="#00AEEF" />
                      </linearGradient>
                    </defs>
                  </svg>
                  <div className="flex flex-col items-center justify-center">
                    <div className="text-4xl font-black text-[#1D2939] tracking-tighter leading-none">
                      79
                    </div>
                    <div className="text-xs font-medium text-[#64748b] mt-1">
                      /100
                    </div>
                  </div>
                </div>
              </div>

            </div>

            {/* Stat Grid */}
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {markers.map((marker) => (
                <div 
                  key={marker.id} 
                  className="bg-white rounded-xl p-5 shadow-sm border border-[#E2E8F0] flex flex-col gap-4 relative overflow-hidden group stack-4-animate-fade"
                  style={{ animationDelay: `${marker.delay + 200}ms` }}
                >
                  <div>
                    <h4 className="font-bold text-sm uppercase tracking-wider mb-1 text-[#1D2939]">
                      {marker.name}
                    </h4>
                    <p className="text-xs leading-tight line-clamp-2 text-[#475569]">
                      {marker.description}
                    </p>
                  </div>
                  <div className="mt-auto pb-4">
                    <span className="text-3xl font-black tracking-tighter text-[#1D2939]">
                      {marker.score}
                    </span>
                  </div>

                  {/* Gradient spectrum strip at base */}
                  <div className="absolute bottom-0 left-0 right-0 h-1.5 bg-gradient-to-r from-[#E61E26] via-[#FDBA16] to-[#00AEEF] opacity-80" />
                  
                  {/* Position dot */}
                  <div 
                    className="absolute bottom-0 w-2.5 h-2.5 bg-white border-2 border-[#1D2939] rounded-full shadow-sm translate-y-[2px]" 
                    style={{ left: `calc(${marker.position} - 5px)` }}
                  />
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
