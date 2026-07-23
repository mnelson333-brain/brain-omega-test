import React from "react";
import { Brain, Heart, Activity, ArrowRight, Droplets, Info, ShieldAlert, Zap } from "lucide-react";
import "./_group.css";

const Fonts = () => (
  <style dangerouslySetInnerHTML={{__html: `
    @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700&family=Space+Grotesk:wght@300;400;500;600;700&display=swap');
  `}} />
);

const bosComponents = [
  { name: "DHA", weight: "50%", value: "3.1%", score: 62 },
  { name: "EPA", weight: "10%", value: "1.1%", score: 68 },
  { name: "Omega-3 Index", weight: "10%", value: "5.2%", score: 58 },
  { name: "AA / EPA Ratio", weight: "8%", value: "8.4", score: 55 },
  { name: "Oleic Acid", weight: "8%", value: "22%", score: 70 },
  { name: "Omega-3 / Omega-6", weight: "8%", value: "1:5.9", score: 64 },
  { name: "Arachidonic Acid", weight: "6%", value: "9.2%", score: 82 },
];

const bosTiers = ["Critical", "Low", "Suboptimal", "Fair", "Good", "Optimal"];

const trendTimeline = ["Aug '24", "Jan '25", "Aug '25", "Apr '26"];

const trendTone: Record<string, string> = { poor: "#dc2626", fair: "#d97706", good: "#16a34a" };

const trendAnalytes = [
  { name: "Omega-3 Index", prefix: "", suffix: "%", values: [3.8, 4.6, 5.0, 5.2], dir: "up", range: { min: 3, max: 9, stops: [[3, "poor"], [4, "fair"], [8, "good"], [9, "good"]] as [number, string][] } },
  { name: "DHA", prefix: "", suffix: "%", values: [1.9, 2.4, 2.8, 3.1], dir: "up", range: { min: 1.5, max: 5, stops: [[1.5, "poor"], [2.7, "fair"], [4.5, "good"], [5, "good"]] as [number, string][] } },
  { name: "EPA", prefix: "", suffix: "%", values: [0.6, 0.8, 1.0, 1.1], dir: "up", range: { min: 0.4, max: 2, stops: [[0.4, "poor"], [0.5, "fair"], [1.5, "good"], [2, "good"]] as [number, string][] } },
  { name: "AA / EPA Ratio", prefix: "", suffix: "", values: [14.2, 11.5, 9.6, 8.4], dir: "down", range: { min: 2, max: 15, stops: [[2, "good"], [3, "fair"], [8, "poor"], [15, "poor"]] as [number, string][] } },
  { name: "Oleic Acid", prefix: "", suffix: "%", values: [20.0, 21.0, 21.5, 22.0], dir: "up", range: { min: 14, max: 26, stops: [[14, "fair"], [15, "good"], [25, "good"], [26, "fair"]] as [number, string][] } },
  { name: "Omega-3 / Omega-6", prefix: "1:", suffix: "", values: [8.9, 7.4, 6.5, 5.9], dir: "down", range: { min: 3, max: 10, stops: [[3, "good"], [4, "fair"], [6, "poor"], [10, "poor"]] as [number, string][] } },
  { name: "Arachidonic Acid", prefix: "", suffix: "%", values: [11.8, 10.7, 9.8, 9.2], dir: "down", range: { min: 8, max: 13, stops: [[8, "good"], [9, "fair"], [11, "poor"], [13, "poor"]] as [number, string][] } },
];

export function Report() {
  return (
    <div className="bodymap-container min-h-screen relative overflow-hidden pb-32">
      <Fonts />
      
      {/* Background ambient glows */}
      <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-[#00d2ff] opacity-10 blur-[150px] rounded-full pointer-events-none"></div>
      <div className="absolute top-[40%] right-[-10%] w-[40%] h-[60%] bg-[#ff3366] opacity-[0.08] blur-[150px] rounded-full pointer-events-none"></div>
      
      {/* Header Grid */}
      <header className="relative z-10 grid grid-cols-1 md:grid-cols-12 gap-8 p-8 md:p-12 border-b border-white/5 bg-[#0a0e17]/80 backdrop-blur-xl">
        <div className="md:col-span-8 flex flex-col justify-end">
          <div className="flex items-center gap-4 mb-8">
            <div className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center bg-white/5">
              <Activity className="w-6 h-6 text-[#00d2ff]" />
            </div>
            <div>
              <div className="text-xs uppercase tracking-[0.2em] text-[#94a3b8] font-semibold mb-1">Helix Lipid Labs</div>
              <div className="text-[#e2e8f0] text-sm">Precision Diagnostics</div>
            </div>
          </div>
          
          <h1 className="heading-font text-5xl md:text-7xl font-bold tracking-tight text-white mb-6">
            Inside <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00d2ff] to-[#ff3366]">Out</span>
          </h1>
          
          <div className="flex flex-wrap gap-x-12 gap-y-6 text-sm">
            <div>
              <div className="text-[#94a3b8] uppercase tracking-wider text-[10px] font-bold mb-2">Patient</div>
              <div className="text-white text-lg font-medium">Sarah Mitchell</div>
            </div>
            <div>
              <div className="text-[#94a3b8] uppercase tracking-wider text-[10px] font-bold mb-2">Sample Date</div>
              <div className="text-white text-lg font-medium">April 22, 2026</div>
            </div>
            <div>
              <div className="text-[#94a3b8] uppercase tracking-wider text-[10px] font-bold mb-2">Report ID</div>
              <div className="text-[#00d2ff] text-lg font-mono">HLL-8392-AX</div>
            </div>
          </div>
        </div>
        
        {/* Status Box */}
        <div className="md:col-span-4 flex items-end">
          <div className="glass-panel p-8 rounded-3xl w-full relative overflow-hidden group border-l-4 border-l-[#f59e0b]">
            <div className="absolute -right-4 -top-4 text-[#f59e0b] opacity-10 transform group-hover:scale-110 transition-transform duration-700">
              <ShieldAlert className="w-32 h-32" />
            </div>
            <div className="relative z-10">
              <div className="text-[#f59e0b] font-bold tracking-widest text-xs uppercase mb-4 flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-[#f59e0b] animate-pulse"></div>
                Status
              </div>
              <h2 className="heading-font text-3xl text-white font-medium mb-4">Needs Attention</h2>
              <p className="text-[#94a3b8] text-sm leading-relaxed">
                Your brain omega health is currently in the suboptimal range. Targeted dietary adjustments can help bring these markers back into balance.
              </p>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-[1400px] mx-auto px-6 md:px-12 py-16 relative z-10">

        {/* ===== Brain Omega Score ===== */}
        <section className="mb-24 glass-panel p-8 md:p-12 rounded-3xl relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-[#00d2ff]/5 to-transparent pointer-events-none"></div>
          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-4 lg:border-r lg:border-white/10 lg:pr-10">
              <div className="text-[10px] uppercase tracking-[0.2em] text-[#94a3b8] font-bold mb-4">Your Brain Omega Score</div>
              <div className="heading-font font-bold leading-[0.8] text-[#00d2ff] text-[6rem] md:text-[8rem] glow-brain">
                64<span className="font-light text-2xl md:text-3xl text-[#94a3b8] align-top ml-1">/100</span>
              </div>
              <div className="flex flex-wrap items-center gap-3 mt-6">
                <span className="px-4 py-1.5 rounded-full text-xs uppercase tracking-widest font-bold border border-[#f59e0b] text-[#f59e0b] bg-[#f59e0b]/10">Tier: Fair</span>
                <span className="text-xs uppercase tracking-widest text-[#94a3b8]">▲ 25 pts since first test</span>
              </div>
            </div>
            <div className="lg:col-span-8">
              <h3 className="heading-font text-3xl md:text-4xl text-white font-medium leading-snug mb-4">Good Start — Meaningful Room to Improve</h3>
              <p className="text-lg text-[#e2e8f0] leading-relaxed font-light mb-8">
                A single 0–100 measure that combines seven fatty-acid markers into one picture of how well your profile supports your brain. You're on the right track, but significant gaps remain — focus on your lowest-scoring components, then retest in 3–4 months.
              </p>
              <div className="mb-2">
                <div className="relative h-3 w-full rounded-full bg-white/10 overflow-hidden">
                  <div className="h-full rounded-full" style={{ width: "64%", background: "linear-gradient(90deg, #00d2ff, #ff3366)" }} />
                </div>
                <div className="relative h-4">
                  <div className="absolute -translate-x-1/2 w-0.5 h-3 bg-white shadow-[0_0_8px_rgba(255,255,255,0.8)]" style={{ left: "64%" }} />
                </div>
              </div>
              <div className="flex justify-between text-[10px] uppercase tracking-widest text-[#94a3b8] font-bold">
                {bosTiers.map((t) => (
                  <span key={t} className={t === "Fair" ? "text-[#00d2ff]" : ""}>{t}</span>
                ))}
              </div>
            </div>
          </div>

          <div className="relative z-10 mt-12 pt-10 border-t border-white/10">
            <div className="text-[10px] uppercase tracking-[0.2em] text-[#94a3b8] font-bold mb-6">
              The Seven Components <span className="text-[#94a3b8]/70 normal-case tracking-normal">— weighted contribution to your score</span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-4">
              {bosComponents.map((c) => (
                <div key={c.name} className="flex items-center gap-4 border-b border-white/5 pb-3">
                  <div className="w-36 shrink-0">
                    <span className="text-white text-base font-medium block leading-tight">{c.name}</span>
                    <span className="text-[10px] uppercase tracking-widest text-[#94a3b8]">Weight {c.weight}</span>
                  </div>
                  <div className="flex-1 h-1.5 rounded-full bg-white/10 overflow-hidden">
                    <div className="h-full rounded-full" style={{ width: c.score + "%", backgroundColor: "#00d2ff" }} />
                  </div>
                  <div className="w-14 text-right text-lg font-mono text-[#00d2ff]">{c.value}</div>
                  <div className="w-10 text-right text-sm text-[#94a3b8]">{c.score}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Synthesis Section */}
        <section className="mb-24 max-w-4xl glass-panel p-8 md:p-12 rounded-3xl relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-[#00d2ff]/5 to-transparent"></div>
          <h3 className="heading-font text-2xl text-white mb-6 relative z-10 flex items-center gap-3">
            <Zap className="text-[#00d2ff] w-6 h-6" /> System Overview
          </h3>
          <p className="text-lg md:text-xl text-[#e2e8f0] leading-relaxed font-light relative z-10">
            Your overall omega-3 levels (specifically EPA and DHA) are below the cardioprotective and neuroprotective optimal range. This slight deficiency is contributing to an elevated inflammatory ratio (AA/EPA). While your Oleic Acid levels are adequate, focusing on increasing direct sources of EPA and DHA will help lower systemic inflammation and support long-term cognitive health.
          </p>
        </section>

        {/* Anatomical Visualization Area */}
        <div className="relative min-h-[1200px] lg:min-h-[1000px] mb-32 flex flex-col lg:flex-row items-center justify-center gap-12">
          
          {/* Left Markers (Brain focused) */}
          <div className="w-full lg:w-1/3 flex flex-col gap-8 order-2 lg:order-1 relative z-20">
            <SystemLabel icon={<Brain />} title="Neurological System" color="#00d2ff" />
            
            <BiomarkerCard 
              name="Omega-3 Index"
              value="5.2"
              unit="%"
              status="Suboptimal"
              color="#f59e0b"
              systemColor="#00d2ff"
              pct={((5.2 - 0) / (12 - 0)) * 100}
              description="EPA and DHA in red blood cell membranes; long-term indicator."
              interpretation="Falls into the intermediate risk zone. >8% is strongly associated with better cardiovascular outcomes and slower brain aging."
              tip="Increase intake of fatty fish to 3-4 times a week, or consider a high-quality algal oil supplement."
            />

            <BiomarkerCard 
              name="DHA"
              value="3.1"
              unit="%"
              status="Adequate"
              color="#f59e0b"
              systemColor="#00d2ff"
              pct={((3.1 - 0) / (8 - 0)) * 100}
              description="A primary structural component of the human brain and retina."
              interpretation="Adequate for normal neurological function, but missing out on the protective benefits of optimal levels (>4.5%)."
              tip="Best obtained directly from marine sources. Plant-based ALA converts poorly to DHA."
            />
          </div>

          {/* Center Anatomy Image */}
          <div className="w-full lg:w-1/3 flex justify-center order-1 lg:order-2 relative z-0">
            <div className="relative w-full max-w-[400px] aspect-[3/4]">
              <img 
                src="/__mockup/images/anatomy-bodymap.png" 
                alt="Human anatomical illustration highlighting brain and heart systems" 
                className="w-full h-full object-contain filter drop-shadow-[0_0_30px_rgba(0,210,255,0.15)]"
              />
              {/* Connecting Lines (Decorative) */}
              <svg className="absolute inset-0 w-full h-full pointer-events-none" style={{ zIndex: -1 }}>
                <path d="M 50,150 Q -50,150 -100,200" className="line-brain fill-none" strokeWidth="1" strokeDasharray="4 4" />
                <path d="M 250,150 Q 350,150 400,250" className="line-inflammation fill-none" strokeWidth="1" strokeDasharray="4 4" />
                <path d="M 150,300 Q -50,300 -100,400" className="line-heart fill-none" strokeWidth="1" strokeDasharray="4 4" />
              </svg>
            </div>
          </div>

          {/* Right Markers (Heart / Systemic) */}
          <div className="w-full lg:w-1/3 flex flex-col gap-8 order-3 relative z-20">
            <SystemLabel icon={<Heart />} title="Cardiovascular" color="#ff3366" />
            
            <BiomarkerCard 
              name="EPA"
              value="1.1"
              unit="%"
              status="Adequate"
              color="#f59e0b"
              systemColor="#ff3366"
              pct={((1.1 - 0) / (3.0 - 0)) * 100}
              description="Reduces cellular inflammation and supports mood regulation."
              interpretation="Acts as a powerful anti-inflammatory agent. Pushing above 1.5% provides more robust mood support."
              tip="EPA levels respond rapidly. Taking an EPA-dominant omega-3 supplement can efficiently raise this."
            />

            <BiomarkerCard 
              name="Oleic Acid"
              value="22"
              unit="%"
              status="Optimal"
              color="#10b981"
              systemColor="#ff3366"
              pct={((22 - 0) / (35 - 0)) * 100}
              description="Promotes cardiovascular health and healthy cell membranes."
              interpretation="Perfectly in the optimal range. Indicates healthy consumption of monounsaturated fats."
              tip="Maintain by using extra virgin olive oil as primary oil, and enjoying avocados and macadamia nuts."
            />
            
            <div className="mt-4">
              <SystemLabel icon={<Activity />} title="Systemic Balance" color="#ffb700" />
            </div>

            <BiomarkerCard 
              name="AA / EPA Ratio"
              value="8.4"
              unit=""
              status="Moderate"
              color="#f59e0b"
              systemColor="#ffb700"
              pct={((8.4 - 0) / (25 - 0)) * 100}
              description="Balance between pro-inflammatory (AA) and anti-inflammatory (EPA)."
              interpretation="Indicates moderate silent cellular inflammation. Body currently favors pro-inflammatory pathways."
              tip="Decrease AA by reducing grain-fed meat and seed oils, and increase EPA through marine sources."
            />

            <BiomarkerCard 
              name="Omega-3/6 Ratio"
              value="1:6"
              unit="(0.17)"
              status="Suboptimal"
              color="#ef4444"
              systemColor="#ffb700"
              pct={((0.17 - 0) / (0.5 - 0)) * 100}
              description="Balance between anti-inflammatory Omega-3s and pro-inflammatory Omega-6s."
              interpretation="Six times more Omega-6 than Omega-3. Your current ratio promotes a suboptimal inflammatory state."
              tip="Severely limit ultra-processed foods, soybean, corn, and sunflower oils."
            />
          </div>
        </div>

        {/* ===== Results Over Time ===== */}
        <section className="mb-24 glass-panel p-8 md:p-12 rounded-3xl relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-[#00d2ff]/5 to-transparent pointer-events-none"></div>
          <div className="relative z-10">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 pb-6 border-b border-white/10">
              <div>
                <div className="text-[10px] uppercase tracking-[0.2em] text-[#94a3b8] font-bold mb-3">Results Over Time</div>
                <h2 className="heading-font text-3xl md:text-4xl font-semibold text-white">Eighteen Months of Progress</h2>
                <p className="text-[#94a3b8] text-sm mt-3 max-w-xl leading-relaxed">Four tests tracked across every analyte since your baseline. Each marker is trending in the right direction.</p>
              </div>
              <div className="flex flex-col items-start md:items-end gap-3 shrink-0">
                <div className="flex gap-3 text-[10px] uppercase tracking-widest text-[#94a3b8] font-bold">
                  {trendTimeline.map((t) => (
                    <span key={t} className={t === trendTimeline[trendTimeline.length - 1] ? "text-[#00d2ff]" : ""}>{t}</span>
                  ))}
                </div>
                <div className="flex gap-4 text-[10px] uppercase tracking-widest text-[#94a3b8] font-bold">
                  <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full" style={{ background: trendTone.poor }}></span>Needs work</span>
                  <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full" style={{ background: trendTone.fair }}></span>Fair</span>
                  <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full" style={{ background: trendTone.good }}></span>Optimal</span>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {trendAnalytes.map((a) => {
                const first = a.values[0];
                const last = a.values[a.values.length - 1];
                const magnitude = Math.abs(last - first).toFixed(1);
                return (
                  <div key={a.name} className="glass-panel p-6 rounded-2xl relative overflow-hidden">
                    <div className="absolute top-0 left-0 bottom-0 w-1 opacity-50 bg-[#00d2ff]"></div>
                    <div className="flex justify-between items-start mb-4">
                      <h4 className="text-white font-medium text-base leading-tight pr-2">{a.name}</h4>
                      <div className="text-2xl font-light text-white font-mono tracking-tighter whitespace-nowrap">{a.prefix}{last}{a.suffix}</div>
                    </div>
                    <div className="mb-3">
                      <span className="text-xs uppercase tracking-widest font-bold text-[#10b981]">
                        ▲ {magnitude} improvement
                      </span>
                    </div>
                    <BodymapTrendSparkline values={a.values} range={a.range} idKey={a.name} />
                    <div className="flex justify-between text-[10px] uppercase tracking-widest text-[#94a3b8] font-bold mt-2">
                      <span>{a.prefix}{first}{a.suffix} · {trendTimeline[0]}</span>
                      <span>{trendTimeline[trendTimeline.length - 1]}</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Action Protocol */}
        <section className="mb-24">
          <div className="flex items-center gap-4 mb-10 border-b border-white/10 pb-6">
            <div className="w-10 h-10 rounded-xl bg-white text-[#0a0e17] flex items-center justify-center">
              <ArrowRight className="w-5 h-5" />
            </div>
            <h2 className="heading-font text-3xl font-semibold text-white">Action Protocol</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <ActionCard 
              number="01"
              title="Dietary Shifts"
              description="Consume cold-water fatty fish (salmon, sardines, herring) 3–4 times per week. Dramatically reduce intake of industrial seed oils (soybean, corn) commonly found in packaged foods to improve your ratios."
            />
            <ActionCard 
              number="02"
              title="Supplementation"
              description="Consider taking a high-quality, third-party tested Omega-3 supplement providing a combined total of at least 2,000mg (2g) of EPA + DHA daily, taken with a fat-containing meal for absorption."
            />
            <ActionCard 
              number="03"
              title="Retest Timeline"
              description="Red blood cell membranes take approximately 120 days to fully turn over. Implement these changes consistently and retest in 4 months (August 2026) to verify improvement."
            />
          </div>
        </section>

      </main>

      {/* Footer */}
      <footer className="relative z-10 border-t border-white/10 bg-[#0a0e17] px-6 py-8 md:px-12 flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="flex items-center gap-3 text-[#94a3b8] text-sm">
          <Activity className="w-4 h-4" />
          Analyzed by Helix Lipid Labs via Gas Chromatography-Mass Spectrometry (GC-MS).
        </div>
        <div className="flex items-center gap-6">
          <button className="text-sm font-medium text-white hover:text-[#00d2ff] transition-colors uppercase tracking-wider">
            Ask an Expert
          </button>
          <button className="text-sm font-medium text-white hover:text-[#00d2ff] transition-colors uppercase tracking-wider border border-white/20 px-4 py-2 rounded-full hover:border-[#00d2ff]/50 bg-white/5">
            Download Raw Data
          </button>
        </div>
      </footer>
    </div>
  );
}

// Components

function BodymapTrendSparkline({ values, range, idKey }: { values: number[]; range?: { min: number; max: number; stops: [number, string][] }; idKey?: string }) {
  const w = 240, h = 60, pad = 8;
  const domMin = range ? range.min : Math.min(...values);
  const domMax = range ? range.max : Math.max(...values);
  const span = domMax - domMin || 1;
  const pts = values.map((v, i) => ({
    x: pad + (i / (values.length - 1)) * (w - pad * 2),
    y: h - pad - ((v - domMin) / span) * (h - pad * 2),
  }));
  const line = pts.map((p, i) => `${i === 0 ? "M" : "L"}${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(" ");
  const stroke = "#00d2ff";
  const gid = `trendgrad-bodymap-${(idKey || "x").replace(/[^a-zA-Z0-9]/g, "")}`;
  const orderedStops = range ? [...range.stops].sort((a, b) => b[0] - a[0]) : [];
  return (
    <svg viewBox={`0 0 ${w} ${h}`} className="w-full h-16" preserveAspectRatio="none">
      {range && (
        <defs>
          <linearGradient id={gid} x1="0" y1="0" x2="0" y2="1">
            {orderedStops.map(([v, tone], i) => (
              <stop key={i} offset={`${(((domMax - v) / span) * 100).toFixed(1)}%`} stopColor={trendTone[tone]} />
            ))}
          </linearGradient>
        </defs>
      )}
      {range && <rect x={0} y={0} width={w} height={h} fill={`url(#${gid})`} opacity={0.3} />}
      <path d={line} fill="none" stroke={stroke} strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
      {pts.map((p, i) => {
        const isLast = i === pts.length - 1;
        return <circle key={i} cx={p.x} cy={p.y} r={isLast ? 4 : 2.5} fill={isLast ? stroke : "#0a0e17"} stroke={stroke} strokeWidth={1.5} vectorEffect="non-scaling-stroke" />;
      })}
    </svg>
  );
}

function SystemLabel({ icon, title, color }: { icon: React.ReactNode, title: string, color: string }) {
  return (
    <div className="flex items-center gap-3 mb-2" style={{ color }}>
      <div className="w-8 h-8 rounded-full flex items-center justify-center border border-current bg-current bg-opacity-10">
        {React.cloneElement(icon as React.ReactElement<{ className?: string }>, { className: "w-4 h-4" })}
      </div>
      <span className="heading-font text-sm uppercase tracking-[0.15em] font-semibold">{title}</span>
    </div>
  );
}

function BiomarkerCard({ 
  name, value, unit, status, color, pct, description, interpretation, tip, systemColor 
}: any) {
  return (
    <div className="glass-panel p-6 rounded-2xl relative overflow-hidden group hover:border-white/20 transition-all duration-300">
      {/* Subtle indicator strip */}
      <div className="absolute top-0 left-0 bottom-0 w-1 opacity-50" style={{ backgroundColor: systemColor }}></div>
      
      <div className="flex justify-between items-start mb-4">
        <div>
          <h4 className="text-white font-medium text-lg mb-1">{name}</h4>
          <span className="text-xs uppercase tracking-wider font-bold px-2 py-1 rounded-full bg-white/5 border border-white/10" style={{ color }}>
            {status}
          </span>
        </div>
        <div className="text-right">
          <div className="text-3xl font-light text-white font-mono tracking-tighter">
            {value} <span className="text-sm text-[#94a3b8] font-sans tracking-normal ml-1">{unit}</span>
          </div>
        </div>
      </div>

      {/* Meter */}
      <div className="mb-6 mt-6 relative h-1.5 bg-white/10 rounded-full w-full">
        <div 
          className="absolute top-1/2 -translate-y-1/2 h-3 w-1 bg-white shadow-[0_0_8px_rgba(255,255,255,0.8)] z-10 transition-all duration-1000"
          style={{ left: `${Math.max(0, Math.min(100, pct))}%` }}
        ></div>
        {/* Gradient fill based on value area */}
        <div 
          className="absolute top-0 left-0 bottom-0 rounded-full opacity-60 transition-all duration-1000"
          style={{ width: `${Math.max(0, Math.min(100, pct))}%`, background: `linear-gradient(90deg, transparent, ${color})` }}
        ></div>
      </div>

      <p className="text-sm text-[#94a3b8] mb-6 line-clamp-2 group-hover:line-clamp-none transition-all">{description}</p>

      <div className="grid grid-cols-1 gap-4 pt-4 border-t border-white/5 opacity-80 group-hover:opacity-100 transition-opacity">
        <div>
          <div className="text-[10px] uppercase tracking-widest text-[#94a3b8] mb-1 flex items-center gap-1">
            <Info className="w-3 h-3" /> Impact
          </div>
          <p className="text-xs text-[#e2e8f0] leading-relaxed">{interpretation}</p>
        </div>
        <div>
          <div className="text-[10px] uppercase tracking-widest text-[#94a3b8] mb-1 flex items-center gap-1">
            <Activity className="w-3 h-3" /> Protocol
          </div>
          <p className="text-xs text-[#00d2ff] leading-relaxed font-medium">{tip}</p>
        </div>
      </div>
    </div>
  );
}

function ActionCard({ number, title, description }: { number: string, title: string, description: string }) {
  return (
    <div className="glass-panel p-8 rounded-2xl border border-white/5 hover:bg-white/[0.03] transition-colors relative overflow-hidden group">
      <div className="absolute -right-4 -bottom-8 text-8xl font-black text-white/5 group-hover:text-white/10 transition-colors pointer-events-none heading-font">
        {number}
      </div>
      <div className="text-xs font-mono text-[#00d2ff] mb-4">STEP {number}</div>
      <h4 className="text-xl text-white font-medium mb-3">{title}</h4>
      <p className="text-sm text-[#94a3b8] leading-relaxed relative z-10">
        {description}
      </p>
    </div>
  );
}
