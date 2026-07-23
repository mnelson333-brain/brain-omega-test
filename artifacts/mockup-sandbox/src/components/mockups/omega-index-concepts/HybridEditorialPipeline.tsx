import React from "react";
import "./HybridEditorialPipeline.css";

const BIOMARKERS = [
  { id: "01", name: "DHA", description: "The primary structural fat in your brain, crucial for membrane health." },
  { id: "02", name: "EPA", description: "A powerful anti-inflammatory fat that supports mood and cellular signaling." },
  { id: "03", name: "Omega 3 Index", description: "The total percentage of EPA and DHA in your red blood cell membranes." },
  { id: "04", name: "AA/EPA Ratio", description: "The balance between pro-inflammatory and anti-inflammatory cellular forces." },
  { id: "05", name: "Omega 6/Omega 3 Ratio", description: "Overall dietary balance reflecting systemic inflammatory potential." },
  { id: "06", name: "Oleic Acid", description: "A monounsaturated fat that supports myelin production and nerve signaling." },
];

export default function HybridEditorialPipeline() {
  return (
    <section className="w-full min-h-screen flex items-center justify-center hyb-ep-bg font-figtree p-8 relative overflow-hidden">
      <div className="max-w-7xl w-full mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 relative z-10">
        
        {/* Left Column: Editorial & Biomarkers */}
        <div className="lg:col-span-8 flex flex-col justify-center pr-0 lg:pr-12">
          
          <div className="mb-4 hyb-ep-fade-in-up">
            <span className="font-archivo uppercase tracking-widest text-xs font-bold bg-[#1D2939] text-[#F0F4F8] px-3 py-1 rounded-full inline-block">
              Patent Pending
            </span>
          </div>

          <h1 className="font-archivo text-5xl md:text-7xl font-bold uppercase leading-[0.9] tracking-tighter mb-6 hyb-ep-fade-in-up hyb-ep-stagger-1 text-[#1D2939]">
            Brain <span className="text-[#00AEEF]">Omega Index</span>
          </h1>
          
          <p className="text-xl md:text-2xl leading-relaxed mb-12 text-[#1D2939]/80 max-w-2xl hyb-ep-fade-in-up hyb-ep-stagger-2">
            A single, powerful metric computed from six critical blood biomarkers to give you a definitive picture of your cellular health.
          </p>

          <div className="space-y-6 relative">
            {/* SVG Connectors behind the list linking to the right */}
            <svg className="absolute top-0 right-0 w-full h-full pointer-events-none hidden lg:block" style={{ width: '150%', right: '-50%' }}>
              <path d="M 400 40 C 600 40, 700 200, 800 350" className="hyb-ep-flow-line" />
              <path d="M 400 130 C 600 130, 700 200, 800 350" className="hyb-ep-flow-line" />
              <path d="M 400 220 C 600 220, 700 300, 800 350" className="hyb-ep-flow-line" />
              <path d="M 400 310 C 600 310, 700 300, 800 350" className="hyb-ep-flow-line" />
              <path d="M 400 400 C 600 400, 700 400, 800 350" className="hyb-ep-flow-line" />
              <path d="M 400 490 C 600 490, 700 400, 800 350" className="hyb-ep-flow-line" />
            </svg>

            {BIOMARKERS.map((biomarker, i) => (
              <div 
                key={biomarker.id} 
                className={`group relative pl-12 border-b border-[#1D2939]/10 pb-6 hover:border-[#00AEEF]/40 transition-colors hyb-ep-fade-in-up hyb-ep-stagger-${i+1} bg-white/40 p-4 rounded-xl backdrop-blur-sm shadow-sm`}
              >
                <span className="absolute left-4 top-4 font-archivo text-2xl font-bold text-[#1D2939]/30 group-hover:text-[#00AEEF] transition-colors">
                  {biomarker.id}
                </span>
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-archivo text-xl font-bold uppercase tracking-tight mb-1 text-[#1D2939]">
                      {biomarker.name}
                    </h4>
                    <p className="text-[#1D2939]/80 leading-relaxed text-sm max-w-md">
                      {biomarker.description}
                    </p>
                  </div>
                  <div className="w-3 h-3 rounded-full bg-[#1D2939]/20 group-hover:bg-[#00AEEF] transition-colors shrink-0 relative z-10 hidden lg:block" />
                </div>
              </div>
            ))}
          </div>

        </div>

        {/* Right Column: Vertical Pipeline */}
        <div className="lg:col-span-4 flex justify-center lg:justify-end items-center mt-12 lg:mt-0 relative">
          
          <div className="relative h-[600px] w-32 flex flex-col items-center">
            
            {/* Tier labels (left side of pipeline) */}
            <div className="absolute -left-32 top-0 bottom-0 w-28 flex flex-col justify-between py-8 text-right pr-4 font-archivo uppercase font-bold text-xs tracking-wider">
              <div className="text-[#00AEEF] flex flex-col items-end">
                <span>Optimal</span>
                <span className="opacity-60">80-100</span>
              </div>
              <div className="text-[#FDBA16] flex flex-col items-end absolute top-[40%] right-4">
                <span>Building</span>
                <span className="opacity-60">45-79</span>
              </div>
              <div className="text-[#E61E26] flex flex-col items-end absolute bottom-8 right-4">
                <span>Needs Attn</span>
                <span className="opacity-60">0-44</span>
              </div>
            </div>

            {/* Pipeline Background */}
            <div className="h-full w-4 bg-white/50 rounded-full shadow-inner relative overflow-hidden flex flex-col-reverse">
              {/* Colored Tiers inside pipeline bg */}
              <div className="w-full h-[45%] bg-[#E61E26]/20"></div>
              <div className="w-full h-[35%] bg-[#FDBA16]/20"></div>
              <div className="w-full h-[20%] bg-[#00AEEF]/20"></div>
              
              {/* Active Fill Bar (Animated) */}
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-[#1D2939] to-[#00AEEF] hyb-ep-fill-bar rounded-full" style={{ height: '84%' }}></div>
            </div>

            {/* Scale lines */}
            <div className="absolute right-12 top-0 bottom-0 w-4 flex flex-col justify-between py-4">
              {[100, 80, 60, 45, 20, 0].map((tick) => (
                <div key={tick} className="absolute w-full border-t border-[#1D2939]/20" style={{ bottom: `${tick}%` }}>
                  <span className="absolute left-6 top-[-8px] text-[10px] font-mono text-[#1D2939]/40">{tick}</span>
                </div>
              ))}
            </div>

            {/* Score Marker */}
            <div className="absolute w-24 h-24 bg-white rounded-full shadow-2xl border-[6px] border-[#00AEEF] flex items-center justify-center hyb-ep-marker hyb-ep-pulse z-20 left-1/2" style={{ bottom: 'calc(84% - 48px)' }}>
              <span className="font-archivo text-4xl font-bold text-[#1D2939] tracking-tighter">84</span>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
