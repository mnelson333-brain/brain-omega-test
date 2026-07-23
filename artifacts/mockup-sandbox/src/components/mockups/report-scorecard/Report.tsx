import React from "react";
import { Activity, Target, Zap, ArrowUpRight, CheckCircle2, ChevronRight, Brain, Heart, ChevronDown, TrendingUp } from "lucide-react";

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

const Fonts = () => (
  <style dangerouslySetInnerHTML={{__html: `
    @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700;800&family=Inter:wght@400;500;600&display=swap');
    
    .font-display {
      font-family: 'Outfit', sans-serif;
    }
    .font-body {
      font-family: 'Inter', sans-serif;
    }
    
    .score-gradient {
      background: linear-gradient(135deg, #00FF87 0%, #60EFFF 100%);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
    }

    .card-gradient {
      background: linear-gradient(180deg, rgba(30, 41, 59, 0.7) 0%, rgba(15, 23, 42, 0.7) 100%);
    }
    
    .progress-glow {
      filter: drop-shadow(0 0 8px rgba(0, 255, 135, 0.6));
    }
  `}} />
);

export function Report() {
  return (
    <div className="min-h-screen bg-[#0B0F19] text-slate-300 font-body selection:bg-[#00FF87] selection:text-slate-900 pb-24">
      <Fonts />
      
      {/* Navbar */}
      <nav className="border-b border-slate-800/50 bg-[#0B0F19]/80 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-5xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#00FF87] to-[#60EFFF] flex items-center justify-center">
              <Activity className="w-5 h-5 text-slate-900" />
            </div>
            <span className="font-display font-bold text-white text-xl tracking-tight">Helix<span className="text-slate-500">Labs</span></span>
          </div>
          <div className="flex items-center gap-4 text-sm font-medium">
            <div className="flex items-center gap-2">
              <img src={`https://api.dicebear.com/7.x/notionists/svg?seed=Sarah`} className="w-8 h-8 rounded-full bg-slate-800" alt="Avatar" />
              <span className="text-white hidden sm:block">Sarah Mitchell</span>
            </div>
          </div>
        </div>
      </nav>

      <main className="max-w-5xl mx-auto px-6 pt-12">
        
        {/* Header / Composite Score */}
        <section className="mb-16">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
            
            <div className="md:col-span-7">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-500/10 border border-orange-500/20 text-orange-400 font-medium text-sm mb-6">
                <Target className="w-4 h-4" /> Needs Attention
              </div>
              <h1 className="font-display text-5xl md:text-7xl font-bold text-white mb-6 tracking-tight leading-tight">
                Time to level up your <span className="score-gradient">omega health.</span>
              </h1>
              <p className="text-lg text-slate-400 leading-relaxed max-w-xl">
                Your brain and heart omega levels are currently suboptimal. By making targeted shifts, you can build momentum and reach the optimal zones for long-term vitality.
              </p>
            </div>
            
            <div className="md:col-span-5 flex justify-center md:justify-end">
              <div className="relative">
                {/* Outer Glow */}
                <div className="absolute inset-0 bg-[#00FF87] blur-[100px] opacity-20 rounded-full"></div>
                
                {/* Score Circle */}
                <div className="relative w-64 h-64 md:w-80 md:h-80 rounded-full border border-slate-800 bg-[#0F172A] flex flex-col items-center justify-center shadow-2xl">
                  {/* Circular Progress SVG */}
                  <svg className="absolute inset-0 w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                    <circle className="text-slate-800 stroke-current" strokeWidth="4" cx="50" cy="50" r="46" fill="transparent"></circle>
                    <circle 
                      className="text-[#00FF87] stroke-current progress-glow" 
                      strokeWidth="4" 
                      strokeLinecap="round" 
                      cx="50" cy="50" r="46" 
                      fill="transparent" 
                      strokeDasharray="289" 
                      strokeDashoffset="104" // represents approx 64%
                    ></circle>
                  </svg>
                  
                  <span className="font-display text-7xl font-bold text-white tracking-tighter">64<span className="text-3xl text-slate-500">/100</span></span>
                  <span className="font-medium text-slate-400 mt-2 uppercase tracking-widest text-sm">Omega Score</span>
                </div>
              </div>
            </div>

          </div>
        </section>

        {/* ===== Brain Omega Score ===== */}
        <section className="mb-16">
          <div className="card-gradient border border-slate-700/50 rounded-3xl p-8 md:p-10 relative overflow-hidden">
            <div className="absolute -right-20 -top-20 w-64 h-64 bg-[#00FF87] blur-[120px] opacity-10 rounded-full pointer-events-none"></div>

            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
              <div className="lg:col-span-4 lg:border-r lg:border-slate-700/50 lg:pr-8">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#00FF87]/10 border border-[#00FF87]/20 text-[#00FF87] font-medium text-xs uppercase tracking-widest mb-4">
                  Your Brain Omega Score
                </div>
                <div className="font-display font-bold leading-none tracking-tighter score-gradient text-8xl md:text-9xl">
                  64<span className="text-3xl md:text-4xl text-slate-500 align-top ml-1">/100</span>
                </div>
                <div className="flex flex-wrap items-center gap-3 mt-6">
                  <span className="px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-yellow-400/10 text-yellow-400">Tier: Fair</span>
                  <span className="inline-flex items-center gap-1 text-xs font-medium text-[#00FF87]">
                    <TrendingUp className="w-3.5 h-3.5" /> 25 pts since first test
                  </span>
                </div>
              </div>

              <div className="lg:col-span-8">
                <h2 className="font-display text-3xl md:text-4xl font-bold text-white leading-tight mb-4">Good Start — Meaningful Room to Improve</h2>
                <p className="text-slate-300 text-lg leading-relaxed mb-8">
                  A single 0–100 measure that combines seven fatty-acid markers into one picture of how well your profile supports your brain. You're on the right track, but significant gaps remain — focus on your lowest-scoring components, then retest in 3–4 months.
                </p>
                <div className="relative h-3 w-full bg-slate-800 rounded-full overflow-hidden">
                  <div className="h-full rounded-full progress-glow" style={{ width: "64%", background: "linear-gradient(135deg, #00FF87 0%, #60EFFF 100%)" }} />
                </div>
                <div className="relative h-3 mt-1">
                  <div className="absolute -translate-x-1/2 w-0.5 h-3 bg-white/60" style={{ left: "64%" }} />
                </div>
                <div className="flex justify-between text-[10px] uppercase tracking-widest font-medium mt-1">
                  {bosTiers.map((t) => (
                    <span key={t} className={t === "Fair" ? "text-[#00FF87] font-bold" : "text-slate-500"}>{t}</span>
                  ))}
                </div>
              </div>
            </div>

            <div className="relative z-10 mt-10 pt-8 border-t border-slate-800">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-6">
                The Seven Components <span className="text-slate-600 normal-case tracking-normal font-medium">— weighted contribution to your score</span>
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-4">
                {bosComponents.map((c) => (
                  <div key={c.name} className="flex items-center gap-4 border-b border-slate-800 pb-3">
                    <div className="w-36 shrink-0">
                      <span className="font-display font-semibold text-base text-white block leading-tight">{c.name}</span>
                      <span className="text-[10px] uppercase tracking-widest text-slate-500">Weight {c.weight}</span>
                    </div>
                    <div className="flex-1 h-2 bg-slate-800 rounded-full overflow-hidden">
                      <div className="h-full rounded-full" style={{ width: c.score + "%", background: "linear-gradient(135deg, #00FF87 0%, #60EFFF 100%)" }} />
                    </div>
                    <div className="w-14 text-right font-display font-bold text-lg text-white">{c.value}</div>
                    <div className="w-10 text-right text-sm text-slate-400">{c.score}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Synthesis */}
        <section className="mb-16">
          <div className="card-gradient border border-slate-700/50 rounded-3xl p-8 relative overflow-hidden">
            <div className="absolute top-0 right-0 p-8 opacity-5">
              <Brain className="w-64 h-64" />
            </div>
            <div className="relative z-10">
              <div className="flex items-center gap-3 mb-4">
                <Zap className="w-6 h-6 text-[#60EFFF]" />
                <h2 className="font-display text-2xl font-bold text-white">The Big Picture</h2>
              </div>
              <p className="text-slate-300 text-lg leading-relaxed max-w-4xl">
                Your overall omega-3 levels (specifically EPA and DHA) are below the cardioprotective and neuroprotective optimal range. This slight deficiency is contributing to an elevated inflammatory ratio (AA/EPA). While your Oleic Acid levels are adequate, focusing on increasing direct sources of EPA and DHA will help lower systemic inflammation and support long-term cognitive health.
              </p>
            </div>
          </div>
        </section>

        {/* Biomarkers Grid */}
        <section className="mb-20">
          <h2 className="font-display text-3xl font-bold text-white mb-8 flex items-center gap-3">
            Marker Breakdown <span className="text-sm font-medium px-3 py-1 bg-slate-800 rounded-full text-slate-400">6 Metrics</span>
          </h2>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            
            <ScoreCard 
              name="Omega-3 Index"
              description="EPA/DHA percentage in cell membranes."
              value="5.2"
              unit="%"
              status="Intermediate"
              statusColor="text-orange-400"
              statusBg="bg-orange-400/10"
              progress={((5.2) / 12) * 100}
              target="> 8.0%"
              interpretation="Levels above 8% are strongly associated with better cardiovascular outcomes and slower brain aging."
              tip="Increase fatty fish (salmon, sardines) to 3-4 times/week, or add a high-quality algal/fish oil."
              color="#F97316"
            />

            <ScoreCard 
              name="DHA"
              description="Primary structural component of the brain."
              value="3.1"
              unit="%"
              status="Adequate"
              statusColor="text-yellow-400"
              statusBg="bg-yellow-400/10"
              progress={((3.1) / 8) * 100}
              target="> 4.5%"
              interpretation="You have baseline amounts for normal function, but miss out on optimal protective benefits."
              tip="DHA is best from marine sources. Plant-based ALA converts poorly."
              color="#EAB308"
            />

            <ScoreCard 
              name="EPA"
              description="Reduces inflammation & supports mood."
              value="1.1"
              unit="%"
              status="Adequate"
              statusColor="text-yellow-400"
              statusBg="bg-yellow-400/10"
              progress={((1.1) / 3.0) * 100}
              target="> 1.5%"
              interpretation="Acts as a powerful anti-inflammatory. Pushing above 1.5% provides robust mood support."
              tip="Taking an EPA-dominant supplement efficiently raises this marker rapidly."
              color="#EAB308"
            />

            <ScoreCard 
              name="AA / EPA Ratio"
              description="Balance of pro vs anti-inflammatory."
              value="8.4"
              unit=""
              status="Moderate Risk"
              statusColor="text-orange-400"
              statusBg="bg-orange-400/10"
              progress={100 - ((8.4) / 25) * 100} // inverse logic visual
              target="< 3.0"
              interpretation="Indicates moderate silent cellular inflammation. Your body favors pro-inflammatory pathways."
              tip="Decrease grain-fed meat & seed oils. Increase marine EPA."
              color="#F97316"
              inverse={true}
            />

            <ScoreCard 
              name="Omega-3 / Omega-6"
              description="Overall balance of fatty acids."
              value="1:6"
              unit="(0.17)"
              status="Poor"
              statusColor="text-red-400"
              statusBg="bg-red-400/10"
              progress={((0.17) / 0.5) * 100}
              target="> 1:4 (0.25)"
              interpretation="Six times more Omega-6 than Omega-3. This promotes a suboptimal inflammatory state."
              tip="Severely limit ultra-processed foods and seed oils (soybean, corn, sunflower)."
              color="#EF4444"
            />

            <ScoreCard 
              name="Oleic Acid"
              description="Omega-9 for cardiovascular health."
              value="22"
              unit="%"
              status="Optimal"
              statusColor="text-[#00FF87]"
              statusBg="bg-[#00FF87]/10"
              progress={((22) / 35) * 100}
              target="15 - 25%"
              interpretation="Perfectly in the optimal range. You are consuming healthy monounsaturated fats."
              tip="Maintain by using extra virgin olive oil, avocados, and macadamia nuts."
              color="#00FF87"
            />

          </div>
        </section>

        {/* ===== Results Over Time ===== */}
        <section className="mb-20">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-8">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#00FF87]/10 border border-[#00FF87]/20 text-[#00FF87] font-medium text-xs uppercase tracking-widest mb-4">
                <TrendingUp className="w-3.5 h-3.5" /> Results Over Time
              </div>
              <h2 className="font-display text-3xl font-bold text-white flex items-center gap-3">
                18 Months of Progress
              </h2>
            </div>
            <div className="md:text-right">
              <p className="text-sm text-slate-400 max-w-sm md:ml-auto leading-relaxed">Four tests tracked across every analyte since your baseline — each marker trending toward its optimal zone.</p>
              <div className="flex md:justify-end gap-3 mt-3 text-[10px] uppercase tracking-widest font-medium">
                {trendTimeline.map((t) => (
                  <span key={t} className={t === trendTimeline[trendTimeline.length - 1] ? "text-[#00FF87] font-bold" : "text-slate-500"}>{t}</span>
                ))}
              </div>
              <div className="flex md:justify-end gap-4 mt-3 text-[10px] uppercase tracking-widest font-medium text-slate-400">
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
                <div key={a.name} className="bg-[#111827] border border-slate-800 rounded-3xl p-6 hover:border-slate-700 transition-colors group relative overflow-hidden">
                  <div className="absolute -right-16 -top-16 w-36 h-36 blur-[70px] rounded-full opacity-10 pointer-events-none bg-[#00FF87]"></div>
                  <div className="relative z-10 flex justify-between items-start mb-4">
                    <h3 className="font-display font-bold text-lg text-white leading-tight pr-3">{a.name}</h3>
                    <div className="font-display text-3xl font-bold text-white tracking-tight whitespace-nowrap">{a.prefix}{last}{a.suffix}</div>
                  </div>
                  <div className="relative z-10">
                    <ScorecardTrendSparkline values={a.values} range={a.range} idKey={a.name} />
                  </div>
                  <div className="relative z-10 flex justify-between items-center mt-4">
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-[#00FF87]/10 text-[#00FF87]">
                      <TrendingUp className="w-3 h-3" /> {magnitude} improvement
                    </span>
                    <span className="text-[10px] uppercase tracking-widest text-slate-500">{a.prefix}{first}{a.suffix} → {a.prefix}{last}{a.suffix}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Action Path */}
        <section className="mb-16">
          <h2 className="font-display text-3xl font-bold text-white mb-8 flex items-center gap-3">
            Your Action Path
          </h2>
          
          <div className="relative">
            {/* Connecting line */}
            <div className="absolute top-0 bottom-0 left-6 w-0.5 bg-slate-800 md:left-8"></div>
            
            <div className="space-y-6">
              
              <ActionStep 
                number="1"
                title="Dietary Shifts"
                desc="Consume cold-water fatty fish (salmon, sardines, herring) 3–4 times per week. Dramatically reduce intake of industrial seed oils (soybean, corn) commonly found in packaged foods to improve your ratios."
                icon={<Activity className="w-5 h-5 text-[#00FF87]" />}
              />

              <ActionStep 
                number="2"
                title="Targeted Supplementation"
                desc="Consider taking a high-quality, third-party tested Omega-3 supplement providing a combined total of at least 2,000mg (2g) of EPA + DHA daily, taken with a fat-containing meal for absorption."
                icon={<Zap className="w-5 h-5 text-[#60EFFF]" />}
              />

              <ActionStep 
                number="3"
                title="Retest & Verify"
                desc="Red blood cell membranes take approximately 120 days to fully turn over. Implement these changes consistently and retest in 4 months (August 2026) to verify improvement."
                icon={<Target className="w-5 h-5 text-[#B460FF]" />}
              />

            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="border-t border-slate-800/80 pt-8 pb-12 flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="text-slate-500 text-sm">
            Analyzed by Helix Lipid Labs via Gas Chromatography-Mass Spectrometry (GC-MS).
          </div>
          <div className="text-sm font-medium text-slate-400">
            Report ID: HLL-8392-AX • Collected Apr 22, 2026
          </div>
        </footer>

      </main>
    </div>
  );
}

function ScorecardTrendSparkline({ values, range, idKey }: { values: number[]; range?: { min: number; max: number; stops: [number, string][] }; idKey?: string }) {
  const w = 240, h = 60, pad = 8;
  const domMin = range ? range.min : Math.min(...values);
  const domMax = range ? range.max : Math.max(...values);
  const span = domMax - domMin || 1;
  const pts = values.map((v, i) => ({
    x: pad + (i / (values.length - 1)) * (w - pad * 2),
    y: h - pad - ((v - domMin) / span) * (h - pad * 2),
  }));
  const line = pts.map((p, i) => `${i === 0 ? "M" : "L"}${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(" ");
  const stroke = "#00FF87";
  const gid = `trendgrad-scorecard-${(idKey || "x").replace(/[^a-zA-Z0-9]/g, "")}`;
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
      <path d={line} fill="none" stroke={stroke} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
      {pts.map((p, i) => {
        const isLast = i === pts.length - 1;
        return <circle key={i} cx={p.x} cy={p.y} r={isLast ? 4 : 2.5} fill={isLast ? stroke : "#0B0F19"} stroke={stroke} strokeWidth={1.5} vectorEffect="non-scaling-stroke" />;
      })}
    </svg>
  );
}

function ScoreCard({ name, description, value, unit, status, statusColor, statusBg, progress, target, interpretation, tip, color, inverse = false }: any) {
  return (
    <div className="bg-[#111827] border border-slate-800 rounded-3xl p-6 hover:border-slate-700 transition-colors group relative overflow-hidden">
      {/* Background Glow */}
      <div 
        className="absolute -right-20 -top-20 w-40 h-40 blur-[80px] rounded-full opacity-20 pointer-events-none transition-opacity group-hover:opacity-30"
        style={{ backgroundColor: color }}
      ></div>

      <div className="flex justify-between items-start mb-6 relative z-10">
        <div>
          <h3 className="font-display font-bold text-xl text-white mb-1">{name}</h3>
          <p className="text-sm text-slate-400">{description}</p>
        </div>
        <div className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${statusBg} ${statusColor}`}>
          {status}
        </div>
      </div>

      <div className="flex items-end gap-2 mb-6 relative z-10">
        <span className="font-display text-4xl font-bold text-white tracking-tight">{value}</span>
        <span className="text-slate-500 font-medium mb-1">{unit}</span>
      </div>

      {/* Progress Bar */}
      <div className="mb-6 relative z-10">
        <div className="flex justify-between text-xs font-medium text-slate-500 mb-2">
          <span>Current</span>
          <span className="text-slate-300">Goal: {target}</span>
        </div>
        <div className="h-2 w-full bg-slate-800 rounded-full overflow-hidden">
          <div 
            className="h-full rounded-full transition-all duration-1000 ease-out"
            style={{ width: `${Math.max(5, Math.min(100, progress))}%`, backgroundColor: color }}
          ></div>
        </div>
      </div>

      <div className="space-y-4 relative z-10 border-t border-slate-800 pt-6">
        <div>
          <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-1">Analysis</h4>
          <p className="text-sm text-slate-300 leading-relaxed">{interpretation}</p>
        </div>
        <div className="bg-slate-800/50 rounded-xl p-4">
          <h4 className="text-xs font-bold uppercase tracking-wider text-[#60EFFF] mb-1">Level Up Tip</h4>
          <p className="text-sm text-slate-300 leading-relaxed">{tip}</p>
        </div>
      </div>
    </div>
  );
}

function ActionStep({ number, title, desc, icon }: any) {
  return (
    <div className="relative pl-16 md:pl-24 py-2 group">
      {/* Node */}
      <div className="absolute left-0 md:left-2 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-[#1E293B] border-4 border-[#0B0F19] flex items-center justify-center z-10 shadow-lg group-hover:scale-110 transition-transform">
        <span className="font-display font-bold text-white">{number}</span>
      </div>
      
      <div className="bg-[#111827] border border-slate-800 p-6 rounded-2xl group-hover:border-slate-700 transition-colors">
        <div className="flex items-center gap-3 mb-3">
          <div className="p-2 bg-slate-800 rounded-lg">
            {icon}
          </div>
          <h3 className="font-display font-bold text-xl text-white">{title}</h3>
        </div>
        <p className="text-slate-400 text-sm leading-relaxed max-w-3xl">
          {desc}
        </p>
      </div>
    </div>
  );
}
