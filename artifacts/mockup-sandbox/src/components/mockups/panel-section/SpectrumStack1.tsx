import React from "react";
import { Info } from "lucide-react";
import "./_spectrum-stack-1.css";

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

export function SpectrumStack1() {
  return (
    <section className="w-full bg-[#F8FAFC] py-24 px-6 md:px-12 font-figtree font-sans text-[#1D2939] overflow-hidden min-h-[100dvh]">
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

        {/* Right Column: Branded Report Card */}
        <div className="flex-[1.2] flex flex-col">
          <div className="bg-[#1D2939] rounded-2xl shadow-2xl overflow-hidden border border-[#E2E8F0]/10 relative">
            
            {/* Top Brand Rule */}
            <div className="h-2 w-full bg-gradient-to-r from-[#E61E26] to-[#00AEEF]" />

            {/* Header Band */}
            <div className="px-6 md:px-8 py-5 border-b border-white/10 bg-white/5 flex justify-between items-center backdrop-blur-sm">
              <div className="flex items-center gap-1.5">
                <span className="text-xl font-black text-[#E61E26] tracking-tight">Brain</span>
                <span className="text-xl font-light text-white tracking-tight flex items-start">
                  Omega Test<sup className="text-[10px] mt-1 ml-0.5">™</sup>
                </span>
              </div>
              <div className="text-xs font-bold uppercase tracking-widest text-[#00AEEF] bg-[#00AEEF]/10 px-3 py-1.5 rounded-full border border-[#00AEEF]/20">
                Official Report
              </div>
            </div>

            <div className="p-6 md:p-8 space-y-8">
              
              {/* Individual Analytes Header */}
              <div className="flex justify-between items-end pb-4 border-b border-white/10">
                <h3 className="font-bold text-lg text-white">Analyte Breakdown</h3>
                <div className="flex gap-4 text-xs font-semibold uppercase tracking-wider text-white/50">
                  <span className="flex items-center gap-1.5"><div className="w-2 h-2 rounded-full bg-[#E61E26]" /> Monitor</span>
                  <span className="flex items-center gap-1.5"><div className="w-2 h-2 rounded-full bg-[#00AEEF]" /> Optimal</span>
                </div>
              </div>

              {/* The 6 Analytes List */}
              <div className="space-y-6">
                {markers.map((marker) => (
                  <div key={marker.id} className="group flex flex-col gap-2 relative">
                    <div className="flex justify-between items-baseline">
                      <div className="flex items-center gap-2">
                        <h4 className="font-semibold text-white text-base">{marker.name}</h4>
                        <Info className="w-4 h-4 text-white/30 group-hover:text-white/60 transition-colors cursor-help" />
                      </div>
                      <span className="text-sm font-bold text-white/80">{marker.score}</span>
                    </div>
                    
                    <p className="text-sm text-[#94a3b8] mb-1 leading-relaxed">{marker.description}</p>
                    
                    <div className="relative h-2 w-full bg-white/10 rounded-full overflow-hidden">
                      <div 
                        className={`absolute top-0 left-0 h-full rounded-full ss1-animate-bar ${marker.color === 'cyan' ? 'bg-[#00AEEF]' : 'bg-[#FDBA16]'}`}
                        style={{ '--target-width': `${marker.score}%`, animationDelay: `${marker.delay}ms` } as React.CSSProperties}
                      />
                    </div>
                    <div 
                      className="absolute bottom-[-4px] w-3 h-3 bg-white border-2 border-[#1D2939] rounded-full shadow-md ss1-animate-marker z-10"
                      style={{ left: `calc(${marker.score}% - 6px)`, animationDelay: `${marker.delay + 600}ms` }}
                    />
                  </div>
                ))}
              </div>

              {/* Hero Marker: Brain Omega Index */}
              <div className="pt-8 border-t border-white/10 relative overflow-hidden mt-8">
                {/* Glow effect behind the hero score */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-gradient-to-r from-[#E61E26]/20 to-[#00AEEF]/20 blur-3xl pointer-events-none rounded-full" />
                
                <div className="relative z-10 flex flex-col gap-6 bg-white/5 border border-white/10 p-6 rounded-xl backdrop-blur-md">
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="font-extrabold text-2xl text-white mb-2 tracking-tight flex items-center gap-2">
                        Brain Omega Index
                        <div className="px-2 py-0.5 rounded text-[10px] uppercase tracking-bolder bg-white/10 text-white font-bold border border-white/20">Synthesis</div>
                      </h3>
                      <p className="text-[#94a3b8] text-sm max-w-sm">
                        Your overall cognitive health score, derived from all 6 essential biomarkers.
                      </p>
                    </div>
                    <div className="text-5xl font-black text-transparent bg-clip-text bg-gradient-to-br from-[#E61E26] to-[#00AEEF] tracking-tighter drop-shadow-sm">
                      79<span className="text-xl text-white/50 font-medium ml-1">/100</span>
                    </div>
                  </div>

                  <div className="relative h-4 w-full bg-black/40 rounded-full mt-2 p-0.5 border border-white/5 shadow-inner">
                    <div 
                      className="absolute top-0.5 left-0.5 bottom-0.5 rounded-full bg-gradient-to-r from-[#E61E26] to-[#00AEEF] ss1-animate-bar"
                      style={{ '--target-width': 'calc(79% - 4px)', animationDelay: '800ms' } as React.CSSProperties}
                    />
                    <div 
                      className="absolute top-1/2 -translate-y-1/2 w-6 h-6 bg-white border-[3px] border-[#1D2939] rounded-full shadow-[0_0_15px_rgba(0,174,239,0.5)] flex items-center justify-center ss1-animate-marker z-10"
                      style={{ left: `calc(79% - 12px)`, animationDelay: '1400ms' }}
                    >
                      <div className="w-1.5 h-1.5 bg-[#1D2939] rounded-full" />
                    </div>
                  </div>

                  <div className="flex justify-between text-[10px] font-bold uppercase tracking-widest text-[#94a3b8] mt-1">
                    <span>Needs Attention (0)</span>
                    <span className="text-[#00AEEF]">Optimal Zone</span>
                    <span>Excellent (100)</span>
                  </div>
                </div>
              </div>

            </div>
          </div>
        </div>

      </div>
    </section>
  );
}

export default SpectrumStack1;