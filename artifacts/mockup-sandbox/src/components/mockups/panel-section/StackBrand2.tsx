import React from "react";
import "./_stackbrand2.css";

const markers = [
  { id: 1, name: "DHA", description: "Primary structural lipid", color: "cyan", score: "8.5%", delay: 0 },
  { id: 2, name: "EPA", description: "Cellular inflammation", color: "cyan", score: "2.1%", delay: 100 },
  { id: 3, name: "Omega 3 Index", description: "Total EPA + DHA", color: "cyan", score: "10.6%", delay: 200 },
  { id: 4, name: "AA/EPA", description: "Inflammatory balance", color: "gold", score: "1.8", delay: 300 },
  { id: 5, name: "Omega 6/Omega 3", description: "Overall ratio", color: "gold", score: "4.2", delay: 400 },
  { id: 6, name: "Oleic Acid", description: "Monounsaturated fat", color: "gold", score: "14.5%", delay: 500 },
];

export function StackBrand2() {
  return (
    <section className="w-full bg-[#F8FAFC] py-24 px-6 md:px-12 font-sans text-[#1D2939] overflow-hidden min-h-[100dvh] flex items-center">
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-16 xl:gap-20 w-full">
        
        {/* Left Column: Context */}
        <div className="flex-[0.85] flex flex-col justify-center space-y-8">
          <div className="space-y-5">
            <div className="flex items-center gap-3">
              <span className="h-[3px] w-10 rounded-full bg-[#E61E26]" />
              <p className="text-[#E61E26] font-bold tracking-[0.2em] uppercase text-sm">
                The Panel
              </p>
            </div>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-[#1D2939] leading-[1.1] tracking-tight">
              Essential brain{" "}
              <span className="relative inline-block">
                biomarkers.
                <span className="absolute left-0 -bottom-1 h-[6px] w-full rounded-full bg-gradient-to-r from-[#E61E26] via-[#FDBA16] to-[#00AEEF] opacity-80" />
              </span>
            </h2>

            {/* Quote Card */}
            <figure className="relative mt-6 max-w-xl rounded-2xl bg-white border border-[#E2E8F0] shadow-md overflow-hidden">
              <span className="absolute left-0 top-0 h-full w-1.5 bg-gradient-to-b from-[#E61E26] via-[#FDBA16] to-[#00AEEF]" />
              <div className="p-7 pl-9">
                <svg className="w-9 h-9 mb-3 text-[#E61E26]" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M9.6 5.4C6.4 7 4.5 9.7 4.5 13.2c0 3 1.8 5.1 4.3 5.1 2.1 0 3.7-1.5 3.7-3.6 0-2-1.4-3.4-3.3-3.4-.3 0-.7 0-.8.1.3-1.8 1.9-3.7 3.6-4.6L9.6 5.4zm9.2 0c-3.2 1.6-5.1 4.3-5.1 7.8 0 3 1.8 5.1 4.3 5.1 2.1 0 3.7-1.5 3.7-3.6 0-2-1.4-3.4-3.3-3.4-.3 0-.7 0-.8.1.3-1.8 1.9-3.7 3.6-4.6l-2.4-1.4z" />
                </svg>
                <blockquote className="text-lg md:text-xl text-[#1D2939] leading-relaxed font-medium">
                  &ldquo;Cognitive decline begins decades before memory symptoms appear. The fatty acid composition of your cell membranes is a controllable risk factor for neurological health. We measure six research-backed biomarkers and distill them into one clear score &mdash; your starting point for protecting your future brain.&rdquo;
                </blockquote>
                <figcaption className="mt-5 pt-4 border-t border-[#E2E8F0] flex items-center gap-3">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#1D2939] text-white font-black text-sm tracking-tight ring-2 ring-[#00AEEF]/40">
                    MN
                  </span>
                  <span className="flex flex-col">
                    <span className="font-bold text-[#1D2939]">Dr. Michael Nelson</span>
                    <span className="text-sm text-[#475569]">
                      CEO/Founder,{" "}
                      <span className="font-black text-[#E61E26]">Brain</span>{" "}
                      <span className="font-light text-[#1D2939]">
                        Omega Test<sup className="text-[9px]">™</sup>
                      </span>
                    </span>
                  </span>
                </figcaption>
              </div>
            </figure>

            {/* Brand accent dots */}
            <div className="flex items-center gap-2 pl-1">
              <span className="h-2 w-2 rounded-full bg-[#00AEEF]" />
              <span className="h-2 w-2 rounded-full bg-[#FDBA16]" />
              <span className="h-2 w-2 rounded-full bg-[#E61E26]" />
              <span className="ml-2 text-xs uppercase tracking-widest font-semibold text-[#475569]">
                Measured. Managed. Optimized.
              </span>
            </div>
          </div>
        </div>

        {/* Right Column: Brand Lockup & Stat Tiles */}
        <div className="flex-[1.15] flex flex-col gap-6">
          
          {/* Brand Lockup (Promoted) */}
          <div className="flex items-center gap-1 stack-brand2-animate-fade pb-2" style={{animationDelay: '0ms'}}>
            <span className="text-4xl md:text-5xl font-black text-[#E61E26] tracking-tight">Brain</span>
            <span className="text-4xl md:text-5xl font-light text-[#1D2939] tracking-tight flex items-start">
              Omega Test<sup className="text-xl md:text-2xl mt-1 ml-1 font-medium">™</sup>
            </span>
          </div>

          {/* Hero Tile */}
          <div className="bg-[#E61E26] rounded-2xl p-8 shadow-xl relative overflow-hidden flex flex-col sm:flex-row justify-between items-center gap-8 stack-brand2-animate-fade" style={{animationDelay: '100ms'}}>
            <div className="absolute inset-0 bg-pattern-diagonal-hero opacity-30 pointer-events-none" />
            
            <div className="relative z-10 flex flex-col gap-2 max-w-xs text-center sm:text-left">
              <h3 className="font-black text-3xl text-white tracking-tight uppercase">Brain Omega Index</h3>
              <p className="text-white/90 text-sm font-medium leading-relaxed">
                The synthesis of your essential fatty acid profile, scored for cognitive longevity.
              </p>
            </div>
            
            {/* Cyan Score Ring */}
            <div className="relative z-10 flex flex-col items-center justify-center shrink-0 w-32 h-32 md:w-36 md:h-36">
              <svg className="absolute inset-0 w-full h-full -rotate-90 drop-shadow-md" viewBox="0 0 100 100">
                <circle cx="50" cy="50" r="44" fill="none" stroke="rgba(255,255,255,0.2)" strokeWidth="8" />
                <circle cx="50" cy="50" r="44" fill="none" stroke="#00AEEF" strokeWidth="8" strokeLinecap="round" strokeDasharray="276" strokeDashoffset="58" />
              </svg>
              <div className="relative flex flex-col items-center">
                <div className="text-4xl md:text-5xl font-black text-white tracking-tighter leading-none">
                  79
                </div>
                <div className="text-sm font-bold text-white/80">
                  /100
                </div>
              </div>
            </div>
          </div>

          {/* Stat Grid */}
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {markers.map((marker) => {
              const isCyan = marker.color === 'cyan';
              const bgClass = isCyan ? 'bg-[#00AEEF]' : 'bg-[#FDBA16]';
              const textClass = isCyan ? 'text-white' : 'text-[#1D2939]';
              const descClass = isCyan ? 'text-white/90' : 'text-[#1D2939]/80';
              const patternClass = isCyan ? 'bg-pattern-diagonal-cyan' : 'bg-pattern-diagonal-gold';
              const scoreTextClass = isCyan ? 'text-[#00AEEF]' : 'text-[#1D2939]';

              return (
                <div 
                  key={marker.id} 
                  className={`${bgClass} rounded-2xl p-5 shadow-sm flex flex-col relative overflow-hidden group stack-brand2-animate-fade border border-black/5 min-h-[140px]`}
                  style={{ animationDelay: `${marker.delay + 200}ms` }}
                >
                  <div className={`absolute inset-0 ${patternClass} opacity-60 pointer-events-none`} />
                  
                  <div className="relative z-10 mb-4">
                    <h4 className={`font-black text-sm uppercase tracking-widest mb-1 ${textClass}`}>
                      {marker.name}
                    </h4>
                    <p className={`text-xs font-medium leading-snug line-clamp-2 pr-2 ${descClass}`}>
                      {marker.description}
                    </p>
                  </div>
                  
                  {/* White Score Chip */}
                  <div className="relative z-10 mt-auto self-start bg-white rounded-md px-2.5 py-1 shadow-sm border border-black/5">
                    <span className={`text-lg font-black tracking-tighter leading-none ${scoreTextClass}`}>
                      {marker.score}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>

        </div>
      </div>
    </section>
  );
}