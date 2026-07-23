import React from "react";
import "./_group.css";

const BIOMARKERS = [
  { id: "01", name: "DHA", description: "The primary structural fat in your brain, crucial for membrane health." },
  { id: "02", name: "EPA", description: "A powerful anti-inflammatory fat that supports mood and cellular signaling." },
  { id: "03", name: "Omega 3 Index", description: "The total percentage of EPA and DHA in your red blood cell membranes." },
  { id: "04", name: "AA/EPA Ratio", description: "The balance between pro-inflammatory and anti-inflammatory cellular forces." },
  { id: "05", name: "Omega 6/Omega 3 Ratio", description: "Overall dietary balance reflecting systemic inflammatory potential." },
  { id: "06", name: "Oleic Acid", description: "A monounsaturated fat that supports myelin production and nerve signaling." },
];

export default function EditorialSpectrum() {
  return (
    <section className="w-full min-h-[900px] flex items-center justify-center bg-[#F0F4F8] text-[#1D2939] p-8 md:p-16 relative overflow-hidden font-figtree">
      <div className="max-w-7xl w-full mx-auto grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24 relative z-10">
        
        {/* Left Column: Typography & Spectrum */}
        <div className="lg:col-span-7 flex flex-col justify-center">
          
          <div className="mb-4">
            <span className="font-archivo uppercase tracking-widest text-xs font-bold bg-[#1D2939] text-[#F0F4F8] px-3 py-1 rounded-full inline-block">
              Patent Pending
            </span>
          </div>

          <h1 className="font-archivo text-6xl md:text-8xl font-bold uppercase leading-[0.9] tracking-tighter mb-6">
            The Brain <br />
            <span className="text-[#00AEEF]">Omega Index</span>
          </h1>
          
          <p className="text-xl md:text-2xl leading-relaxed mb-16 text-[#1D2939]/80 max-w-2xl">
            A single, powerful metric from 0 to 100 that cuts through the noise. 
            Computed from six critical blood biomarkers to give you a definitive picture of your cellular health.
          </p>

          {/* Spectrum Graphic */}
          <div className="mb-8">
            <div className="flex justify-between items-end mb-4 font-archivo uppercase font-bold tracking-wider text-sm">
              <div className="text-[#E61E26] w-[45%]">Needs Attention (0-44)</div>
              <div className="text-[#FDBA16] w-[35%]">Building (45-79)</div>
              <div className="text-[#00AEEF] w-[20%] text-right">Optimal (80-100)</div>
            </div>
            
            <div className="relative h-12 w-full flex rounded-full overflow-hidden shadow-inner mb-6 bg-white/50">
              <div className="h-full w-[45%] bg-[#E61E26] opacity-90"></div>
              <div className="h-full w-[35%] bg-[#FDBA16] opacity-90"></div>
              <div className="h-full w-[20%] bg-[#00AEEF] opacity-90"></div>
              
              {/* Marker at 84% */}
              <div className="absolute top-0 bottom-0 left-[84%] w-1 bg-[#1D2939] z-10 transform -translate-x-1/2"></div>
              <div className="absolute top-1/2 left-[84%] transform -translate-x-1/2 -translate-y-1/2 w-10 h-10 bg-[#1D2939] rounded-full border-4 border-[#F0F4F8] flex items-center justify-center shadow-xl z-20 transition-transform hover:scale-110 duration-300">
                <span className="font-archivo font-bold text-white text-sm">84</span>
              </div>
            </div>
          </div>
          
          <div className="font-archivo text-[140px] leading-none font-bold tracking-tighter text-[#1D2939] opacity-5 absolute -top-10 -left-10 pointer-events-none select-none">
            0-100
          </div>
          
        </div>

        {/* Right Column: Editorial List */}
        <div className="lg:col-span-5 flex flex-col justify-center">
          <div className="border-t-2 border-[#1D2939] pt-6 mb-8">
            <h3 className="font-archivo text-2xl font-bold uppercase tracking-tight mb-2">The Six Pillars</h3>
            <p className="text-sm text-[#1D2939]/70">The biomarkers comprising your composite score.</p>
          </div>

          <div className="space-y-6">
            {BIOMARKERS.map((biomarker) => (
              <div key={biomarker.id} className="group relative pl-12 border-b border-[#1D2939]/10 pb-6 hover:border-[#1D2939]/40 transition-colors">
                <span className="absolute left-0 top-0 font-archivo text-2xl font-bold text-[#1D2939]/30 group-hover:text-[#00AEEF] transition-colors">
                  {biomarker.id}
                </span>
                <h4 className="font-archivo text-xl font-bold uppercase tracking-tight mb-1">
                  {biomarker.name}
                </h4>
                <p className="text-[#1D2939]/80 leading-relaxed text-sm">
                  {biomarker.description}
                </p>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
