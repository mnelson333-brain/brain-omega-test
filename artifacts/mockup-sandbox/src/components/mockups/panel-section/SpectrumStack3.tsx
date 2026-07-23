import React from "react";
import "./_spectrum-stack3.css";

const markers = [
  { id: 1, name: "DHA", description: "The primary structural lipid of the brain.", color: "cyan", score: 85, delay: 100 },
  { id: 2, name: "EPA", description: "Crucial for modulating cellular inflammation.", color: "cyan", score: 78, delay: 200 },
  { id: 3, name: "Omega 3 Index", description: "Total combined EPA and DHA in RBC membranes.", color: "cyan", score: 82, delay: 300 },
  { id: 4, name: "AA/EPA", description: "The balance of pro/anti-inflammatory fatty acids.", color: "gold", score: 65, delay: 400 },
  { id: 5, name: "Omega 6/Omega 3", description: "Overall essential fatty acid inflammatory status.", color: "gold", score: 70, delay: 500 },
  { id: 6, name: "Oleic Acid", description: "The key monounsaturated fat in your cell membranes.", color: "gold", score: 60, delay: 600 },
];

export function SpectrumStack3() {
  return (
    <section className="w-full bg-[#F8FAFC] py-24 px-6 md:px-12 font-sans text-[#1D2939] overflow-hidden">
      <div className="max-w-6xl mx-auto flex flex-col lg:flex-row gap-16 xl:gap-24">
        
        {/* Left Column: Context & Brand */}
        <div className="flex-1 flex flex-col justify-center space-y-8 lg:sticky lg:top-24 h-max lg:py-12">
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
                Omega Test<sup className="text-xs mt-1.5 ml-0.5">™</sup>
              </span>
            </div>
          </div>
        </div>

        {/* Right Column: Vertical Rail & Chips */}
        <div className="flex-[1.2] relative pl-8 lg:pl-16 py-8">
          
          {/* The Vertical Rail */}
          <div className="absolute left-0 top-0 bottom-0 w-2 lg:w-3 rounded-full rail-gradient animate-ss3-slide-down-rail shadow-sm z-0 opacity-0" />
          
          <div className="relative z-10 flex flex-col gap-6 w-full">
            {markers.map((marker) => (
              <div 
                key={marker.id} 
                className="flex items-center gap-6 opacity-0 animate-ss3-slide-in-chip"
                style={{ animationDelay: `${marker.delay}ms` }}
              >
                {/* Node on Rail Indicator */}
                <div className="absolute left-[-35px] lg:left-[-19px] w-5 h-5 rounded-full bg-white border-4 flex items-center justify-center shadow-sm"
                     style={{ borderColor: marker.color === 'cyan' ? '#00AEEF' : '#FDBA16' }}>
                </div>

                {/* Analyte Chip */}
                <div className="flex-1 bg-white border border-[#E2E8F0] rounded-xl p-5 shadow-sm hover:shadow-md transition-shadow relative overflow-hidden group">
                  <div 
                    className="absolute left-0 top-0 bottom-0 w-1 transition-all group-hover:w-2"
                    style={{ backgroundColor: marker.color === 'cyan' ? '#00AEEF' : '#FDBA16' }}
                  />
                  <div className="flex justify-between items-start mb-1">
                    <h4 className="font-bold text-[#1D2939] text-lg">{marker.name}</h4>
                    <span className="text-sm font-black tracking-tight" style={{ color: marker.color === 'cyan' ? '#00AEEF' : '#FDBA16' }}>
                      {marker.score}
                    </span>
                  </div>
                  <p className="text-sm text-[#475569]">{marker.description}</p>
                </div>
              </div>
            ))}

            {/* Hero Marker: Brain Omega Index */}
            <div 
              className="mt-6 ml-[-48px] lg:ml-[-32px] relative z-20 opacity-0 animate-ss3-pop-badge"
              style={{ animationDelay: '800ms' }}
            >
              <div className="bg-white border-2 border-[#1D2939] rounded-2xl p-6 md:p-8 shadow-2xl relative overflow-hidden flex flex-col sm:flex-row items-center sm:items-start gap-6">
                
                {/* Score Badge */}
                <div className="shrink-0 relative">
                  <svg className="w-24 h-24 transform -rotate-90" viewBox="0 0 100 100">
                    <circle cx="50" cy="50" r="45" fill="none" stroke="#E2E8F0" strokeWidth="10" />
                    <circle 
                      cx="50" cy="50" r="45" fill="none" 
                      stroke="#E61E26" strokeWidth="10" strokeLinecap="round"
                      strokeDasharray={`${79 * 2.827} 282.7`}
                    />
                  </svg>
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <span className="text-3xl font-black text-[#1D2939] leading-none">79</span>
                    <span className="text-[10px] font-bold text-[#475569] uppercase tracking-wider mt-1">Score</span>
                  </div>
                </div>

                <div className="flex-1 text-center sm:text-left">
                  <div className="inline-flex items-center justify-center sm:justify-start gap-2 mb-2">
                    <div className="w-2.5 h-2.5 rounded-full bg-[#E61E26]" />
                    <h3 className="font-extrabold text-xl md:text-2xl text-[#1D2939] tracking-tight">Brain Omega Index</h3>
                  </div>
                  <p className="text-[#475569] text-sm md:text-base leading-relaxed">
                    The synthesis of your brain's cellular structural health. An optimal score indicates peak cognitive support.
                  </p>
                </div>

              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}

export default SpectrumStack3;