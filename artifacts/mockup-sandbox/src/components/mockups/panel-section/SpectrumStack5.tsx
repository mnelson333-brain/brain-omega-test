import React from "react";
import "./_spectrum-stack5.css";

const markers = [
  { id: 1, name: "DHA", description: "The primary structural lipid of the brain.", color: "cyan", score: 85, hex: "#00AEEF" },
  { id: 2, name: "EPA", description: "Crucial for modulating cellular inflammation.", color: "cyan", score: 78, hex: "#00AEEF" },
  { id: 3, name: "Omega 3 Index", description: "Total combined EPA and DHA in RBC membranes.", color: "cyan", score: 82, hex: "#00AEEF" },
  { id: 4, name: "AA/EPA", description: "The balance of pro/anti-inflammatory fatty acids.", color: "gold", score: 65, hex: "#FDBA16" },
  { id: 5, name: "Omega 6/Omega 3", description: "Overall essential fatty acid inflammatory status.", color: "gold", score: 70, hex: "#FDBA16" },
  { id: 6, name: "Oleic Acid", description: "The key monounsaturated fat in your cell membranes.", color: "gold", score: 60, hex: "#FDBA16" },
];

export function SpectrumStack5() {
  return (
    <section className="w-full bg-[#F8FAFC] py-24 px-6 md:px-12 font-sans overflow-hidden">
      <div className="max-w-7xl mx-auto flex flex-col-reverse lg:flex-row gap-16 xl:gap-24">
        
        {/* Left Column: Spectrum Stack */}
        <div className="flex-1 flex flex-col gap-8 justify-center">
          <div className="bg-white rounded-3xl p-8 border border-[#E2E8F0] shadow-sm space-y-8">
            <h3 className="text-xl font-bold text-[#1D2939] pb-4 border-b border-[#E2E8F0]">
              Biomarker Stack
            </h3>
            <div className="space-y-6">
              {markers.map((marker, i) => (
                <div key={marker.id} className="group flex flex-col gap-2">
                  <div className="flex justify-between items-baseline text-sm font-bold text-[#1D2939]">
                    <span className="uppercase tracking-widest">{marker.name}</span>
                    <span className="text-[#475569]">{marker.score}</span>
                  </div>
                  <div className="relative h-2 w-full bg-[#E2E8F0] rounded-full overflow-hidden">
                    <div 
                      className={`absolute top-0 left-0 h-full rounded-full animate-slide-in-bar-5 ${marker.color === 'cyan' ? 'spectrum-bg-cyan-5' : 'spectrum-bg-gold-5'}`}
                      style={{ width: `${marker.score}%`, animationDelay: `${i * 100}ms` }}
                    />
                    <div 
                      className="absolute top-1/2 -translate-y-1/2 w-3 h-3 bg-white border border-[#1D2939] rounded-full shadow-sm animate-pop-in-marker-5 z-10"
                      style={{ left: `calc(${marker.score}% - 6px)`, animationDelay: `${(i * 100) + 400}ms` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-[#1D2939] rounded-3xl p-8 shadow-xl relative overflow-hidden">
            <div className="relative z-10 flex flex-col gap-6">
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="font-extrabold text-2xl text-white mb-2">Brain Omega Index</h3>
                  <p className="text-[#94a3b8] text-sm">Comprehensive synthesis</p>
                </div>
                <div className="text-4xl font-black text-white">
                  79<span className="text-lg text-[#64748b]">/100</span>
                </div>
              </div>
              <div className="relative h-5 w-full bg-black/30 rounded-full mt-2 p-1">
                <div 
                  className="absolute top-1 left-1 bottom-1 rounded-full spectrum-bg-hero-5 animate-slide-in-bar-5"
                  style={{ width: 'calc(79% - 8px)', animationDelay: '800ms' }}
                />
                <div 
                  className="absolute top-1/2 -translate-y-1/2 w-6 h-6 bg-white border-2 border-[#1D2939] rounded-full shadow-[0_0_10px_rgba(230,30,38,0.5)] animate-pop-in-marker-5 z-10 flex items-center justify-center"
                  style={{ left: `calc(79% - 12px)`, animationDelay: '1200ms' }}
                >
                  <div className="w-1.5 h-1.5 bg-[#E61E26] rounded-full" />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Editorial Brand Statement */}
        <div className="flex-[1.2] flex flex-col justify-center">
          <div className="mb-12">
            <h2 className="text-[#1D2939] text-5xl md:text-6xl font-black tracking-tight leading-[1.1] mb-6">
              Essential brain biomarkers.
            </h2>
            <div className="flex items-start gap-1">
              <span className="text-3xl font-black text-[#E61E26] tracking-tight">Brain</span>
              <span className="text-3xl font-light text-[#1D2939] tracking-tight">Omega Test</span>
              <span className="text-[#1D2939] text-sm font-bold mt-1">™</span>
            </div>
          </div>

          <div className="space-y-6">
            {markers.map(marker => (
              <div key={marker.id} className="group">
                <div className="inline-block relative">
                  <h4 className="text-3xl md:text-4xl font-extrabold text-[#1D2939] tracking-tight hover:text-[#475569] transition-colors cursor-default relative z-10">
                    {marker.name}
                  </h4>
                  <div 
                    className="absolute bottom-1 left-0 w-full h-3 -z-10 opacity-40 group-hover:opacity-100 transition-opacity rounded-sm"
                    style={{ backgroundColor: marker.hex }}
                  />
                </div>
                <p className="text-[#475569] text-lg mt-2 font-medium">
                  {marker.description}
                </p>
              </div>
            ))}
            
            <div className="group pt-6">
              <div className="inline-block relative">
                <h4 className="text-3xl md:text-4xl font-extrabold text-[#E61E26] tracking-tight hover:text-[#1D2939] transition-colors cursor-default relative z-10">
                  Brain Omega Index
                </h4>
                <div className="absolute bottom-1 left-0 w-full h-3 -z-10 bg-gradient-to-r from-[#E61E26] to-[#00AEEF] opacity-40 group-hover:opacity-100 transition-opacity rounded-sm" />
              </div>
              <p className="text-[#475569] text-lg mt-2 font-medium">
                The synthesis of all markers, scored 0-100.
              </p>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
