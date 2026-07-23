import React, { useId } from 'react';
import './omega-flow.css';

const BIOMARKERS = [
  { id: '01', name: 'DHA', description: 'Primary structural brain fat', color: '#00AEEF', delay: 0, y: 5.83 },
  { id: '02', name: 'EPA', description: 'Anti-inflammatory signaling', color: '#4A90E2', delay: 0.5, y: 23.5 },
  { id: '03', name: 'Omega 3 Index', description: 'Total RBC membrane %', color: '#7B61FF', delay: 1.0, y: 41.17 },
  { id: '04', name: 'AA/EPA Ratio', description: 'Cellular balance', color: '#E61E26', delay: 1.5, y: 58.83 },
  { id: '05', name: 'Omega 6/3', description: 'Systemic potential', color: '#FDBA16', delay: 2.0, y: 76.5 },
  { id: '06', name: 'Oleic Acid', description: 'Myelin production', color: '#00C48C', delay: 2.5, y: 94.17 },
];

export function OmegaFlowHeroCard() {
  const uid = useId();
  return (
    <div className="w-full h-[460px] relative font-sans flex items-center">
      {/* Chips column */}
      <div className="w-[200px] sm:w-[230px] h-full flex flex-col justify-between py-1 z-20 relative shrink-0">
        {BIOMARKERS.map((marker) => (
          <div key={marker.id} className="bofv-chip-item relative">
            <div
              className="bofv-chip-card bg-white p-2.5 rounded-lg shadow-sm flex items-center gap-3 relative z-20 h-[60px] border-2"
              style={{ borderColor: marker.color }}
            >
              <span className="font-display text-lg font-bold text-[#1D2939]/20">{marker.id}</span>
              <div className="flex-1 min-w-0">
                <h4 className="font-display text-[11px] font-bold uppercase tracking-tight text-[#1D2939] truncate">{marker.name}</h4>
                <p className="text-[10px] text-[#1D2939]/60 truncate leading-tight mt-0.5">{marker.description}</p>
              </div>
              <div className="w-1.5 h-1.5 rounded-full shrink-0" style={{ backgroundColor: marker.color }} />
            </div>
          </div>
        ))}
      </div>

      {/* Flow lines */}
      <div className="absolute left-[200px] sm:left-[230px] right-[120px] top-1 bottom-1 z-10">
        <svg className="w-full h-full overflow-visible" preserveAspectRatio="none" viewBox="0 0 100 100">
          <defs>
            {BIOMARKERS.map(m => (
              <path key={`bofvh-def-${m.id}`} id={`bofv-path-${uid}-${m.id}`} d={`M 0,${m.y} C 40,${m.y} 60,50 100,50`} />
            ))}
          </defs>
          {BIOMARKERS.map((m) => (
            <g key={m.id}>
              <path d={`M 0,${m.y} C 40,${m.y} 60,50 100,50`} stroke="rgba(29, 41, 57, 0.08)" strokeWidth="1.5" fill="none" />
              <circle r="1.4" fill={m.color}>
                <animateMotion dur="6s" repeatCount="indefinite" begin={`${m.delay}s`}>
                  <mpath href={`#bofv-path-${uid}-${m.id}`} />
                </animateMotion>
                <animate attributeName="opacity" values="0;1;1;0" keyTimes="0;0.05;0.95;1" dur="6s" repeatCount="indefinite" begin={`${m.delay}s`} />
              </circle>
              <circle r="1.4" fill={m.color}>
                <animateMotion dur="6s" repeatCount="indefinite" begin={`${m.delay + 3}s`}>
                  <mpath href={`#bofv-path-${uid}-${m.id}`} />
                </animateMotion>
                <animate attributeName="opacity" values="0;1;1;0" keyTimes="0;0.05;0.95;1" dur="6s" repeatCount="indefinite" begin={`${m.delay + 3}s`} />
              </circle>
            </g>
          ))}
        </svg>
      </div>

      {/* Score marker */}
      <div className="absolute right-0 top-0 bottom-0 w-[120px] flex flex-col items-center justify-center z-20 bofv-fade-in-delayed">
        <div className="w-20 h-20 bg-white rounded-full border-4 border-[#00AEEF] flex flex-col items-center justify-center shadow-xl bofv-marker-pulse">
          <span className="font-display font-bold text-[#1D2939] text-3xl leading-none">84</span>
        </div>
        <div className="mt-3 text-center">
          <div className="text-[9px] font-bold text-[#1D2939]/50 uppercase tracking-widest">Composite</div>
          <div className="font-display text-xs font-bold uppercase tracking-tight text-[#1D2939]">Omega Index</div>
          <span className="mt-1 inline-block text-[9px] font-bold uppercase tracking-widest text-[#00AEEF] px-2 py-0.5 bg-[#CFFAFE] rounded-sm">Optimal</span>
        </div>
      </div>
    </div>
  );
}

export function OmegaFlowVisualization() {
  const uid = useId();
  return (
    <section className="bofv-container w-full flex items-center justify-center px-6 py-24 relative overflow-hidden font-sans">
      <div className="max-w-7xl w-full mx-auto flex flex-col xl:flex-row gap-12 xl:gap-8 items-center xl:items-stretch">

        {/* Left Column: Typography */}
        <div className="w-full xl:w-[320px] flex flex-col justify-center flex-shrink-0 z-20">
          <div className="mb-4">
            <span className="font-display uppercase tracking-widest text-[10px] font-bold bg-[#1D2939] text-[#F0F4F8] px-3 py-1 rounded-full inline-block">
              Patent Pending
            </span>
          </div>

          <h2 className="font-display text-5xl md:text-6xl lg:text-7xl font-bold uppercase leading-[0.9] tracking-tighter mb-6 text-[#1D2939]">
            The Brain <br />
            <span className="text-[#00AEEF]">Omega Index</span>
          </h2>

          <p className="text-lg md:text-xl leading-relaxed text-[#1D2939]/80 mb-8 xl:mb-0">
            A single, powerful metric that cuts through the noise. We map the flow of six critical biomarkers to compute a definitive picture of your cellular health.
          </p>
        </div>

        {/* Right Column: Flowline + Spectrum Visualization */}
        <div className="flex-1 w-full flex flex-col lg:flex-row items-center justify-between relative h-auto lg:h-[600px] z-10 gap-8 lg:gap-0 mt-8 xl:mt-0">

          {/* 1. Chips Column */}
          <div className="w-full lg:w-[280px] lg:h-full flex flex-col justify-between gap-3 lg:gap-0 z-20 relative">
            <div className="text-xs font-bold text-[#1D2939]/50 uppercase tracking-widest mb-2 lg:mb-0 lg:absolute lg:top-[-30px] lg:left-0">Raw Biomarkers</div>
            {BIOMARKERS.map((marker) => (
              <div key={marker.id} className="bofv-chip-item relative">
                <div
                  className="bofv-chip-card bg-white p-3 lg:p-4 rounded-xl shadow-sm flex items-center gap-4 relative z-20 h-[70px] border-2"
                  style={{ borderColor: marker.color }}
                >
                  <span className="font-display text-2xl font-bold text-[#1D2939]/20">{marker.id}</span>
                  <div className="flex-1 min-w-0">
                    <h4 className="font-display text-sm font-bold uppercase tracking-tight text-[#1D2939] truncate">{marker.name}</h4>
                    <p className="text-[11px] text-[#1D2939]/60 truncate leading-tight mt-0.5">{marker.description}</p>
                  </div>
                  <div className="w-2 h-2 rounded-full" style={{ backgroundColor: marker.color }} />
                </div>
              </div>
            ))}
          </div>

          {/* 2. SVG Flow Lines */}
          <div className="hidden lg:block absolute left-[280px] top-0 bottom-0 z-10" style={{ right: '60.8px' }}>
            <svg className="w-full h-full overflow-visible" preserveAspectRatio="none" viewBox="0 0 100 100">
              <defs>
                {BIOMARKERS.map(m => (
                  <path key={`bofv-def-${m.id}`} id={`bofv-path-${uid}-${m.id}`} d={`M 0,${m.y} C 40,${m.y} 60,50 100,50`} />
                ))}
              </defs>
              {BIOMARKERS.map((m) => (
                <g key={m.id}>
                  <path d={`M 0,${m.y} C 40,${m.y} 60,50 100,50`} stroke="rgba(29, 41, 57, 0.08)" strokeWidth="1.5" fill="none" />

                  <circle r="1.2" fill={m.color}>
                    <animateMotion dur="6s" repeatCount="indefinite" begin={`${m.delay}s`}>
                      <mpath href={`#bofv-path-${uid}-${m.id}`} />
                    </animateMotion>
                    <animate attributeName="opacity" values="0;1;1;0" keyTimes="0;0.05;0.95;1" dur="6s" repeatCount="indefinite" begin={`${m.delay}s`} />
                  </circle>

                  <circle r="1.2" fill={m.color}>
                    <animateMotion dur="6s" repeatCount="indefinite" begin={`${m.delay + 3}s`}>
                      <mpath href={`#bofv-path-${uid}-${m.id}`} />
                    </animateMotion>
                    <animate attributeName="opacity" values="0;1;1;0" keyTimes="0;0.05;0.95;1" dur="6s" repeatCount="indefinite" begin={`${m.delay + 3}s`} />
                  </circle>
                </g>
              ))}
            </svg>
          </div>

          {/* Mobile connecting line */}
          <div className="block lg:hidden h-8 w-px border-l-2 border-dashed border-[#00AEEF]" />

          {/* 3. Spectrum Bar Column */}
          <div className="w-full lg:w-[380px] lg:h-full relative z-20">

            {/* Desktop Precise Layout */}
            <div className="hidden lg:block absolute inset-0 pointer-events-none bofv-fade-in-delayed">

              {/* Text Above */}
              <div className="absolute bottom-[calc(100%-300px+32px)] left-0 right-0 pointer-events-auto">
                <div className="text-left mb-6">
                  <div className="text-xs font-bold text-[#1D2939]/50 uppercase tracking-widest mb-2">Composite Score</div>
                  <div className="font-display text-3xl font-bold uppercase tracking-tight text-[#1D2939]">Brain Omega Index</div>
                </div>
                <div className="flex justify-between items-end mb-3 font-display uppercase font-bold tracking-wider text-[10px] lg:text-xs">
                  <div className="text-[#E61E26] w-[45%] pr-2 leading-tight">Needs<br />Attention</div>
                  <div className="text-[#FDBA16] w-[35%] px-1 leading-tight text-center">Building</div>
                  <div className="text-[#00AEEF] w-[20%] pl-2 leading-tight text-right">Optimal</div>
                </div>
              </div>

              {/* Spectrum Bar */}
              <div className="absolute top-[300px] -translate-y-1/2 left-0 right-0 h-4 rounded-full overflow-hidden bg-white shadow-inner pointer-events-auto">
                <div className="h-full w-[45%] bg-[#E61E26] opacity-90 float-left" />
                <div className="h-full w-[35%] bg-[#FDBA16] opacity-90 float-left" />
                <div className="h-full w-[20%] bg-[#00AEEF] opacity-90 float-left" />
              </div>

              {/* Top indicator pin */}
              <div className="absolute top-[300px] left-[84%] w-[2px] h-8 bg-[#1D2939] -translate-x-1/2 -translate-y-[32px] rounded-full z-10 pointer-events-auto" />

              {/* Marker */}
              <div className="absolute top-[300px] left-[84%] -translate-x-1/2 -translate-y-1/2 w-14 h-14 bg-white rounded-full border-4 border-[#00AEEF] flex items-center justify-center shadow-xl z-20 bofv-marker-pulse pointer-events-auto">
                <span className="font-display font-bold text-[#1D2939] text-xl leading-none">84</span>
              </div>

              {/* Text Below */}
              <div className="absolute top-[calc(300px+16px)] left-0 right-0 pointer-events-auto">
                <div className="flex justify-between items-start mt-2 font-sans font-medium text-[#1D2939]/40 text-[10px]">
                  <span>0</span>
                  <span className="absolute left-[45%] transform -translate-x-1/2">45</span>
                  <span className="absolute left-[80%] transform -translate-x-1/2">80</span>
                  <span>100</span>
                </div>
              </div>
            </div>

            {/* Mobile Standard Layout */}
            <div className="block lg:hidden w-full max-w-sm mx-auto bofv-fade-in-delayed text-center md:text-left">
              <div className="mb-8">
                <div className="text-xs font-bold text-[#1D2939]/50 uppercase tracking-widest mb-2">Composite Score</div>
                <div className="font-display text-3xl font-bold uppercase tracking-tight text-[#1D2939]">Brain Omega Index</div>
              </div>
              <div className="relative w-full">
                <div className="flex justify-between items-end mb-3 font-display uppercase font-bold tracking-wider text-[10px]">
                  <div className="text-[#E61E26] w-[45%] pr-2 leading-tight text-left">Needs<br />Attention</div>
                  <div className="text-[#FDBA16] w-[35%] px-1 leading-tight text-center">Building</div>
                  <div className="text-[#00AEEF] w-[20%] pl-2 leading-tight text-right">Optimal</div>
                </div>
                <div className="relative h-4 w-full flex rounded-full overflow-hidden shadow-inner bg-white">
                  <div className="h-full w-[45%] bg-[#E61E26] opacity-90" />
                  <div className="h-full w-[35%] bg-[#FDBA16] opacity-90" />
                  <div className="h-full w-[20%] bg-[#00AEEF] opacity-90" />
                </div>
                <div className="flex justify-between items-start mt-2 font-sans font-medium text-[#1D2939]/40 text-[10px]">
                  <span>0</span>
                  <span className="absolute left-[45%] transform -translate-x-1/2">45</span>
                  <span className="absolute left-[80%] transform -translate-x-1/2">80</span>
                  <span>100</span>
                </div>
                <div className="w-full pointer-events-none relative h-16">
                  <div className="absolute top-0 w-[2px] h-8 bg-[#1D2939] -translate-y-2 -translate-x-1/2 rounded-full z-10" style={{ left: '84%' }} />
                  <div className="absolute top-6 transform -translate-x-1/2 w-14 h-14 bg-white rounded-full border-4 border-[#00AEEF] flex items-center justify-center shadow-xl z-20 bofv-marker-pulse" style={{ left: '84%' }}>
                    <span className="font-display font-bold text-[#1D2939] text-xl leading-none">84</span>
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
