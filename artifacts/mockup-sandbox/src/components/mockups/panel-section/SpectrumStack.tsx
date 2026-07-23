import React from "react";
import { Info } from "lucide-react";
import "./_spectrum-stack.css";

const markers = [
  {
    id: 1,
    name: "DHA",
    description: "The primary structural lipid of the brain.",
    color: "cyan",
    score: 85,
    delay: 0,
  },
  {
    id: 2,
    name: "EPA",
    description: "Crucial for modulating cellular inflammation.",
    color: "cyan",
    score: 78,
    delay: 100,
  },
  {
    id: 3,
    name: "Omega 3 Index",
    description: "Total combined EPA and DHA in RBC membranes.",
    color: "cyan",
    score: 82,
    delay: 200,
  },
  {
    id: 4,
    name: "AA/EPA",
    description: "The balance of pro/anti-inflammatory fatty acids.",
    color: "gold",
    score: 65,
    delay: 300,
  },
  {
    id: 5,
    name: "Omega 6/Omega 3",
    description: "Overall essential fatty acid inflammatory status.",
    color: "gold",
    score: 70,
    delay: 400,
  },
  {
    id: 6,
    name: "Oleic Acid",
    description: "The key monounsaturated fat in your cell membranes.",
    color: "gold",
    score: 60,
    delay: 500,
  },
];

export function SpectrumStack() {
  return (
    <section className="w-full bg-[#F8FAFC] py-24 px-6 md:px-12 font-figtree font-sans text-[#1D2939] overflow-hidden">
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-16 xl:gap-24">
        
        {/* Left Column: Context & Brand */}
        <div className="flex-1 flex flex-col justify-center space-y-8 lg:sticky lg:top-24 h-max">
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
              <span className="text-2xl font-black text-[#E61E26] tracking-tight">Brain</span>
              <span className="text-2xl font-light text-[#1D2939] tracking-tight flex items-start">
                Omega Test<sup className="text-[10px] mt-1 ml-0.5">™</sup>
              </span>
            </div>
          </div>
        </div>

        {/* Right Column: Spectrum Stack */}
        <div className="flex-[1.2] flex flex-col gap-5">
          
          <div className="bg-white rounded-2xl p-6 md:p-8 shadow-sm border border-[#E2E8F0] space-y-6">
            <div className="flex justify-between items-end pb-4 border-b border-[#E2E8F0] mb-2">
              <h3 className="font-bold text-lg text-[#1D2939]">Individual Analytes</h3>
              <div className="flex gap-4 text-xs font-semibold uppercase tracking-wider text-[#475569]">
                <span className="flex items-center gap-1"><div className="w-2 h-2 rounded-full bg-[#E61E26]" /> Needs Work</span>
                <span className="flex items-center gap-1"><div className="w-2 h-2 rounded-full bg-[#00AEEF]" /> Optimal</span>
              </div>
            </div>

            {markers.map((marker) => (
              <div key={marker.id} className="group flex flex-col gap-2">
                <div className="flex justify-between items-baseline">
                  <div className="flex items-center gap-2">
                    <h4 className="font-bold text-[#1D2939] text-base">{marker.name}</h4>
                    <Info className="w-4 h-4 text-[#cbd5e1] group-hover:text-[#475569] transition-colors cursor-help" />
                  </div>
                  <span className="text-sm font-medium text-[#475569]">{marker.score}</span>
                </div>
                
                <p className="text-sm text-[#475569] mb-1">{marker.description}</p>
                
                <div className="relative h-3 w-full bg-[#E2E8F0] rounded-full overflow-hidden">
                  <div 
                    className={`absolute top-0 left-0 h-full rounded-full animate-slide-in-bar ${marker.color === 'cyan' ? 'spectrum-bg-cyan' : 'spectrum-bg-gold'}`}
                    style={{ width: `${marker.score}%`, animationDelay: `${marker.delay}ms` }}
                  />
                  <div 
                    className="absolute top-1/2 -translate-y-1/2 w-4 h-4 bg-white border-2 border-[#1D2939] rounded-full shadow-md animate-pop-in-marker z-10"
                    style={{ left: `calc(${marker.score}% - 8px)`, animationDelay: `${marker.delay + 600}ms` }}
                  />
                </div>
              </div>
            ))}
          </div>

          {/* Hero Marker: Brain Omega Index */}
          <div className="bg-[#1D2939] rounded-2xl p-6 md:p-8 shadow-xl relative overflow-hidden mt-4">
            <div className="absolute top-0 right-0 w-64 h-64 bg-[#00AEEF] opacity-10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/4 pointer-events-none" />
            
            <div className="relative z-10 flex flex-col gap-6">
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="font-extrabold text-2xl text-white mb-2 tracking-tight">Brain Omega Index</h3>
                  <p className="text-[#94a3b8] text-base max-w-sm">All markers synthesized into one clear 0-100 score.</p>
                </div>
                <div className="text-5xl font-black text-white tracking-tighter">
                  79<span className="text-xl text-[#64748b] font-medium ml-1">/100</span>
                </div>
              </div>

              <div className="relative h-6 w-full bg-black/20 rounded-full mt-4 p-1 backdrop-blur-sm">
                <div 
                  className="absolute top-1 left-1 bottom-1 rounded-full spectrum-bg-hero animate-slide-in-bar"
                  style={{ width: 'calc(79% - 8px)', animationDelay: '800ms' }}
                />
                <div 
                  className="absolute top-1/2 -translate-y-1/2 w-8 h-8 bg-white border-[3px] border-[#1D2939] rounded-full shadow-[0_0_15px_rgba(0,174,239,0.5)] flex items-center justify-center animate-pop-in-marker z-10"
                  style={{ left: `calc(79% - 16px)`, animationDelay: '1400ms' }}
                >
                  <div className="w-2.5 h-2.5 bg-[#00AEEF] rounded-full" />
                </div>
              </div>

              <div className="flex justify-between text-xs font-bold uppercase tracking-widest text-[#64748b] mt-1">
                <span>0</span>
                <span>Optimal Zone</span>
                <span>100</span>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

export default SpectrumStack;