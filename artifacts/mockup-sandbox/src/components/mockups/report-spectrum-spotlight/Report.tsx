import React, { useEffect, useState } from "react";
import "./_group.css";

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
  const [mounted, setMounted] = useState(false);
  
  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <div className="report-spectrum-spotlight min-h-screen pb-24 selection:bg-[#E61E26] selection:text-white">
      {/* Header */}
      <header className="px-6 md:px-12 py-6 flex justify-between items-center border-b border-[var(--spectrum-border)] bg-white sticky top-0 z-50 shadow-sm">
        <div className="flex items-center gap-4">
          <img 
            src="/__mockup/images/brand-bot-logo.png" 
            alt="Brain Omega Test" 
            className="h-8 md:h-10 object-contain"
          />
        </div>
        <div className="text-right">
          <div className="text-xs font-bold uppercase tracking-widest text-[var(--spectrum-muted)]">Patient Profile</div>
          <div className="font-bold text-[var(--bot-navy)]">Sarah Mitchell</div>
        </div>
      </header>

      {/* Hero / Cover */}
      <div className="relative w-full overflow-hidden bg-gradient-to-b from-[var(--spectrum-surface)] to-white border-b border-[var(--spectrum-border)]">
        <div className="absolute inset-0 z-0 opacity-5 pointer-events-none">
           <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <pattern id="dotPattern" x="0" y="0" width="20" height="20" patternUnits="userSpaceOnUse">
                  <circle cx="2" cy="2" r="1.5" fill="var(--bot-navy)"></circle>
                </pattern>
              </defs>
              <rect width="100%" height="100%" fill="url(#dotPattern)"></rect>
            </svg>
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 py-16 md:py-24 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <div className="inline-flex flex-wrap items-center gap-3 mb-6 px-4 py-2 bg-white rounded-full border border-[var(--spectrum-border)] text-xs font-bold uppercase tracking-widest text-[var(--spectrum-muted)] shadow-sm">
              <span className="text-[var(--bot-navy)]">ID: HLL-8392-AX</span>
              <span className="w-1 h-1 rounded-full bg-[var(--spectrum-border)]"></span>
              <span>April 22, 2026</span>
            </div>
            
            <h1 className="font-display font-bold text-5xl md:text-7xl leading-[0.95] text-[var(--bot-navy)] uppercase tracking-tight mb-6">
              Brain Omega Test<br/><span className="text-[var(--spectrum-muted)]">Results</span>
            </h1>
            
            <p className="text-xl md:text-2xl leading-relaxed text-[var(--bot-slate)] mb-10 max-w-xl">
              Your overall omega-3 levels (specifically EPA and DHA) are below the cardioprotective and neuroprotective optimal range. This slight deficiency is contributing to an elevated inflammatory ratio (AA/EPA). While your Oleic Acid levels are adequate, focusing on increasing direct sources of EPA and DHA will help lower systemic inflammation and support long-term cognitive health.
            </p>
            
            <div className="flex items-center gap-4 bg-white p-4 pr-6 rounded-2xl shadow-md w-max border-2 border-[var(--bot-red)]">
              <div className="w-5 h-5 rounded-full bg-[var(--bot-red)] shadow-[0_0_15px_rgba(230,30,38,0.5)]"></div>
              <div>
                <div className="text-xs font-bold uppercase tracking-widest text-[var(--spectrum-muted)]">Overall Status</div>
                <span className="font-bold text-lg text-[var(--bot-navy)]">Needs Attention</span>
              </div>
            </div>
          </div>
          
          <div className="flex justify-center items-center">
            <div className="relative w-full max-w-[400px] aspect-square bg-white rounded-full shadow-xl flex items-center justify-center p-8 border border-[var(--spectrum-border)]">
              <svg viewBox="0 0 200 200" className="w-full h-full -rotate-90 drop-shadow-md">
                {/* Background arc */}
                <circle cx="100" cy="100" r="90" fill="none" stroke="var(--spectrum-surface)" strokeWidth="12" />
                
                {/* Progress arc - Suboptimal (4-8% range equivalent for visual) */}
                <circle 
                  cx="100" cy="100" r="90" 
                  fill="none" 
                  stroke="var(--bot-red)" 
                  strokeWidth="16" 
                  strokeLinecap="round"
                  strokeDasharray="565.48" 
                  strokeDashoffset={mounted ? (565.48 - (565.48 * 0.45)) : 565.48} 
                  className="gauge-arc"
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center text-center rotate-0">
                <div className="text-sm font-bold uppercase tracking-widest text-[var(--spectrum-muted)] mb-2">Omega-3 Index</div>
                <div className="font-display font-bold text-7xl text-[var(--bot-navy)] leading-none">5.2<span className="text-4xl text-[var(--spectrum-muted)]">%</span></div>
                <div className="mt-2 text-sm font-bold text-[var(--bot-red)] uppercase tracking-widest bg-red-50 px-3 py-1 rounded-full">Suboptimal</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 pt-20">

        {/* ===== Brain Omega Score ===== */}
        <div className="mb-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-6">

            {/* Score Card */}
            <div className="lg:col-span-4 bg-white rounded-3xl p-8 shadow-sm border border-[var(--spectrum-border)] flex flex-col">
              <div className="text-xs font-bold uppercase tracking-widest text-[var(--spectrum-muted)] mb-3">Your Brain Omega Score</div>
              <div className="flex items-end gap-1 mb-6">
                <span className="font-display font-bold text-8xl leading-none text-[var(--bot-cyan)]">64</span>
                <span className="font-display font-bold text-3xl text-[var(--spectrum-muted)] mb-2">/100</span>
              </div>
              <div className="flex flex-wrap items-center gap-3 mt-auto">
                <span className="inline-block px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest" style={{ backgroundColor: "rgba(253,186,22,0.15)", color: "var(--bot-gold)" }}>Tier: Fair</span>
                <span className="text-xs font-bold uppercase tracking-widest text-[var(--bot-cyan)]">▲ 25 pts since first test</span>
              </div>
            </div>

            {/* Headline + meaning + gauge */}
            <div className="lg:col-span-8 bg-white rounded-3xl p-8 shadow-sm border border-[var(--spectrum-border)] flex flex-col">
              <h2 className="font-display font-bold text-3xl md:text-4xl uppercase tracking-tight leading-tight text-[var(--bot-navy)] mb-4">Good Start — Meaningful Room to Improve</h2>
              <p className="text-base md:text-lg leading-relaxed text-[var(--bot-slate)] mb-8">
                A single 0–100 measure that combines seven fatty-acid markers into one picture of how well your profile supports your brain. You're on the right track, but significant gaps remain — focus on your lowest-scoring components, then retest in 3–4 months.
              </p>
              <div className="mt-auto">
                <div className="relative h-3 w-full rounded-full bg-[var(--spectrum-surface)] overflow-hidden">
                  <div className="h-full rounded-full" style={{ width: "64%", background: "linear-gradient(90deg, var(--bot-red), var(--bot-gold), var(--bot-cyan))" }} />
                </div>
                <div className="relative h-3">
                  <div className="absolute -translate-x-1/2 w-0.5 h-3 bg-[var(--bot-navy)]" style={{ left: "64%" }} />
                </div>
                <div className="flex justify-between text-[9px] md:text-[10px] font-bold uppercase tracking-widest text-[var(--spectrum-muted)]">
                  {bosTiers.map((t) => (
                    <span key={t} className={t === "Fair" ? "text-[var(--bot-gold)]" : ""}>{t}</span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Weighted Breakdown */}
          <div className="bg-white rounded-3xl p-8 shadow-sm border border-[var(--spectrum-border)]">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-2 mb-6">
              <h2 className="font-display font-bold text-3xl text-[var(--bot-navy)] uppercase tracking-tight">The Seven Components</h2>
              <span className="text-xs font-bold uppercase tracking-widest text-[var(--spectrum-muted)]">Weighted contribution to your score</span>
            </div>

            {/* DHA — dominant */}
            <div className="rounded-2xl border-2 border-[var(--bot-cyan)] bg-[var(--spectrum-surface)] p-5 md:p-6 mb-6">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-3">
                  <span className="font-display font-bold text-2xl md:text-3xl text-[var(--bot-navy)] uppercase">{bosComponents[0].name}</span>
                  <span className="text-[10px] font-bold uppercase tracking-widest px-2 py-0.5 rounded bg-[var(--bot-cyan)] text-white">Weight {bosComponents[0].weight}</span>
                </div>
                <div className="flex items-baseline gap-3 text-right">
                  <span className="font-display font-bold text-3xl text-[var(--bot-cyan)]">{bosComponents[0].value}</span>
                  <span className="text-sm font-bold text-[var(--spectrum-muted)]">Score {bosComponents[0].score}</span>
                </div>
              </div>
              <div className="h-3 rounded-full bg-white overflow-hidden">
                <div className="h-full rounded-full" style={{ width: bosComponents[0].score + "%", backgroundColor: "var(--bot-cyan)" }} />
              </div>
            </div>

            {/* Remaining six */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-4">
              {bosComponents.slice(1).map((c) => (
                <div key={c.name} className="flex items-center gap-4 border-b border-[var(--spectrum-border)] pb-3">
                  <div className="w-32 shrink-0">
                    <div className="font-display font-bold text-base text-[var(--bot-navy)] uppercase leading-tight">{c.name}</div>
                    <div className="text-[10px] font-bold uppercase tracking-widest text-[var(--spectrum-muted)]">Weight {c.weight}</div>
                  </div>
                  <div className="flex-1 h-1.5 rounded-full bg-[var(--spectrum-surface)] overflow-hidden">
                    <div className="h-full rounded-full" style={{ width: c.score + "%", backgroundColor: "var(--bot-cyan)" }} />
                  </div>
                  <div className="w-14 text-right font-display font-bold text-lg text-[var(--bot-cyan)]">{c.value}</div>
                  <div className="w-10 text-right text-sm font-bold text-[var(--spectrum-muted)]">{c.score}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mb-12 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <h2 className="font-display font-bold text-4xl md:text-5xl text-[var(--bot-navy)] uppercase tracking-tight mb-2">Biomarker Details</h2>
            <p className="text-[var(--spectrum-muted)] font-medium text-lg">A deep dive into your 6 key lipid markers</p>
          </div>
          <div className="flex gap-4 p-2 bg-white rounded-full border border-[var(--spectrum-border)] shadow-sm">
            <div className="flex items-center gap-2 px-3 py-1"><div className="w-2.5 h-2.5 rounded-full bg-[var(--bot-red)]"></div><span className="text-xs font-bold uppercase tracking-widest text-[var(--bot-navy)]">Attention</span></div>
            <div className="flex items-center gap-2 px-3 py-1"><div className="w-2.5 h-2.5 rounded-full bg-[var(--bot-gold)]"></div><span className="text-xs font-bold uppercase tracking-widest text-[var(--bot-navy)]">Moderate</span></div>
            <div className="flex items-center gap-2 px-3 py-1"><div className="w-2.5 h-2.5 rounded-full bg-[var(--bot-cyan)]"></div><span className="text-xs font-bold uppercase tracking-widest text-[var(--bot-navy)]">Optimal</span></div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-24">
          
          <SpotlightCard 
            name="Omega-3 Index"
            value="5.2%"
            status="Suboptimal"
            description="The percentage of EPA and DHA in your red blood cell membranes, serving as a long-term indicator of omega-3 status."
            interpretation="Your Omega-3 Index of 5.2% falls into the intermediate risk zone. Levels above 8% are strongly associated with better cardiovascular outcomes, improved cognitive function, and slower brain aging."
            tip="To reach the optimal >8% range, increase your intake of fatty fish (like wild salmon, mackerel, or sardines) to 3-4 times a week, or consider a high-quality fish or algal oil supplement."
            statusColor="var(--bot-red)"
            progress={0.45}
            mounted={mounted}
          />

          <SpotlightCard 
            name="DHA"
            value="3.1%"
            status="Adequate"
            description="A primary structural component of the human brain, cerebral cortex, and retina."
            interpretation="At 3.1%, your DHA level is considered adequate, meaning you have the baseline amount needed for normal neurological function, but you are missing out on the protective benefits of optimal levels (>4.5%)."
            tip="DHA is best obtained directly from marine sources. Plant-based ALA (found in flax and walnuts) converts very poorly to DHA in the body."
            statusColor="var(--bot-gold)"
            progress={0.65}
            mounted={mounted}
          />

          <SpotlightCard 
            name="EPA"
            value="1.1%"
            status="Adequate"
            description="A crucial fatty acid that reduces cellular inflammation and supports mood regulation."
            interpretation="Your EPA level is adequate at 1.1%. EPA acts as a powerful anti-inflammatory agent within the brain and body. Pushing this level above 1.5% can provide more robust mood support and inflammatory control."
            tip="EPA levels respond rapidly to dietary changes. Taking an EPA-dominant omega-3 supplement can efficiently raise this specific marker."
            statusColor="var(--bot-gold)"
            progress={0.7}
            mounted={mounted}
          />

          <SpotlightCard 
            name="AA / EPA Ratio"
            value="8.4"
            status="Moderate"
            description="The balance between arachidonic acid (pro-inflammatory) and EPA (anti-inflammatory)."
            interpretation="Your ratio of 8.4 indicates a moderate level of silent cellular inflammation. While not in the high-risk category, it suggests your body currently favors pro-inflammatory pathways."
            tip="You can improve this ratio from both ends: decrease AA by reducing grain-fed meat and industrial seed oils, and increase EPA through marine sources."
            statusColor="var(--bot-gold)"
            progress={0.5}
            mounted={mounted}
          />

          <SpotlightCard 
            name="Omega-3 / Omega-6"
            value="1:6"
            subtitle="(0.17)"
            status="Suboptimal"
            description="The overall balance between anti-inflammatory Omega-3s and generally pro-inflammatory Omega-6s."
            interpretation="A ratio of 1:6 (0.17) means you have roughly six times more Omega-6 in your cell membranes than Omega-3. Historically, human diets were closer to a 1:1 ratio. Your current ratio promotes a suboptimal inflammatory state."
            tip="Severely limit ultra-processed foods, soybean oil, corn oil, and sunflower oil, which are highly concentrated sources of Omega-6."
            statusColor="var(--bot-red)"
            progress={0.3}
            mounted={mounted}
          />

          <SpotlightCard 
            name="Oleic Acid"
            value="22%"
            status="Optimal"
            description="A monounsaturated omega-9 fatty acid that promotes cardiovascular health and healthy cell membranes."
            interpretation="Your Oleic Acid level is 22%, falling perfectly into the adequate/optimal range. This indicates you are consuming a healthy amount of monounsaturated fats."
            tip="Maintain this excellent level by continuing to use extra virgin olive oil as your primary cooking and dressing oil, and enjoying avocados and macadamia nuts."
            statusColor="var(--bot-cyan)"
            progress={0.9}
            mounted={mounted}
          />

        </div>

        {/* ===== Results Over Time ===== */}
        <div className="mb-24">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <p className="text-sm font-bold uppercase tracking-widest text-[var(--bot-cyan)] mb-2">Results Over Time</p>
              <h2 className="font-display font-bold text-4xl md:text-5xl text-[var(--bot-navy)] uppercase tracking-tight">Eighteen Months of Progress</h2>
            </div>
            <div className="flex flex-col items-start md:items-end gap-3">
              <div className="flex flex-wrap gap-2 p-2 bg-white rounded-full border border-[var(--spectrum-border)] shadow-sm">
                {trendTimeline.map((t) => (
                  <span key={t} className={`px-3 py-1 rounded-full text-[10px] md:text-xs font-bold uppercase tracking-widest ${t === trendTimeline[trendTimeline.length - 1] ? "bg-[var(--bot-cyan)] text-white" : "text-[var(--spectrum-muted)]"}`}>{t}</span>
                ))}
              </div>
              <div className="flex items-center gap-4 text-[10px] md:text-xs font-bold uppercase tracking-widest text-[var(--spectrum-muted)]">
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
                <div key={a.name} className="bg-white rounded-3xl p-6 shadow-sm hover:shadow-lg transition-all border border-[var(--spectrum-border)] flex flex-col">
                  <div className="flex justify-between items-start mb-4">
                    <h3 className="font-display font-bold text-2xl uppercase text-[var(--bot-navy)] leading-tight pr-3">{a.name}</h3>
                    <div className="font-display font-bold text-3xl leading-none text-[var(--bot-cyan)] whitespace-nowrap">{a.prefix}{last}{a.suffix}</div>
                  </div>
                  <SpotlightTrendSparkline values={a.values} range={a.range} idKey={a.name} />
                  <div className="flex justify-between items-center text-[10px] font-bold uppercase tracking-widest text-[var(--spectrum-muted)] mt-3">
                    <span>{a.prefix}{first}{a.suffix} · {trendTimeline[0]}</span>
                    <span style={{ color: "#16A34A" }}>{a.dir === "up" ? "▲" : "▼"} {magnitude} improvement</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Action Plan */}
        <div className="bg-[var(--bot-navy)] rounded-3xl p-8 md:p-16 mb-24 relative overflow-hidden shadow-2xl">
          <div className="absolute top-0 right-0 w-64 h-64 bg-[var(--bot-cyan)] opacity-10 rounded-full blur-3xl transform translate-x-1/2 -translate-y-1/2"></div>
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-[var(--bot-red)] opacity-10 rounded-full blur-3xl transform -translate-x-1/2 translate-y-1/2"></div>
          
          <div className="text-center mb-12 relative z-10">
            <h2 className="font-display font-bold text-4xl md:text-5xl text-white uppercase tracking-tight mb-4">The Action Plan</h2>
            <p className="text-[var(--spectrum-muted)] text-lg text-slate-300">Personalized next steps based on your lipid profile.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 relative z-10">
            <div className="bg-white/10 backdrop-blur-md border border-white/20 p-8 rounded-2xl hover:bg-white/15 transition-colors">
              <div className="w-12 h-12 bg-[var(--bot-red)] rounded-full flex items-center justify-center font-display font-bold text-2xl text-white mb-6">1</div>
              <h3 className="font-display font-bold text-2xl text-white uppercase mb-3">Dietary Shifts</h3>
              <p className="text-slate-300 leading-relaxed">
                Consume cold-water fatty fish (salmon, sardines, herring) 3–4 times per week. Dramatically reduce intake of industrial seed oils (soybean, corn) commonly found in packaged foods to improve your ratios.
              </p>
            </div>

            <div className="bg-white/10 backdrop-blur-md border border-white/20 p-8 rounded-2xl hover:bg-white/15 transition-colors">
              <div className="w-12 h-12 bg-[var(--bot-gold)] rounded-full flex items-center justify-center font-display font-bold text-2xl text-white mb-6 text-black">2</div>
              <h3 className="font-display font-bold text-2xl text-white uppercase mb-3">Supplementation</h3>
              <p className="text-slate-300 leading-relaxed">
                Consider taking a high-quality, third-party tested Omega-3 supplement providing a combined total of at least 2,000mg (2g) of EPA + DHA daily, taken with a fat-containing meal for absorption.
              </p>
            </div>

            <div className="bg-white/10 backdrop-blur-md border border-white/20 p-8 rounded-2xl hover:bg-white/15 transition-colors">
              <div className="w-12 h-12 bg-[var(--bot-cyan)] rounded-full flex items-center justify-center font-display font-bold text-2xl text-[var(--bot-navy)] mb-6">3</div>
              <h3 className="font-display font-bold text-2xl text-white uppercase mb-3">Retest Timeline</h3>
              <p className="text-slate-300 leading-relaxed">
                Red blood cell membranes take approximately 120 days to fully turn over. Implement these changes consistently and retest in 4 months (August 2026) to verify improvement.
              </p>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="border-t border-[var(--spectrum-border)] pt-8 pb-12 flex flex-col md:flex-row justify-between items-center gap-6 text-sm font-bold uppercase tracking-widest text-[var(--spectrum-muted)]">
          <div className="flex items-center gap-3">
             <img src="/__mockup/images/brand-bot-logo.png" alt="Brain Omega Test" className="h-6 grayscale opacity-50" />
             <span className="w-1 h-1 rounded-full bg-[var(--spectrum-border)]"></span>
             <p>Analyzed by Helix Lipid Labs via Gas Chromatography-Mass Spectrometry (GC-MS).</p>
          </div>
          <div className="flex gap-8">
            <button className="text-[var(--bot-navy)] hover:text-[var(--bot-cyan)] transition-colors">Questions?</button>
            <button className="text-[var(--bot-navy)] hover:text-[var(--bot-cyan)] transition-colors">Download PDF</button>
          </div>
        </div>

      </div>
    </div>
  );
}

function SpotlightTrendSparkline({ values, range, idKey }: { values: number[]; range?: { min: number; max: number; stops: [number, string][] }; idKey?: string }) {
  const w = 240, h = 60, pad = 8;
  const domMin = range ? range.min : Math.min(...values);
  const domMax = range ? range.max : Math.max(...values);
  const span = domMax - domMin || 1;
  const pts = values.map((v, i) => ({
    x: pad + (i / (values.length - 1)) * (w - pad * 2),
    y: h - pad - ((v - domMin) / span) * (h - pad * 2),
  }));
  const line = pts.map((p, i) => `${i === 0 ? "M" : "L"}${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(" ");
  const stroke = "var(--bot-cyan)";
  const gid = `trendgrad-spot-${(idKey || "x").replace(/[^a-zA-Z0-9]/g, "")}`;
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
      {range && <rect x={0} y={0} width={w} height={h} fill={`url(#${gid})`} opacity={0.22} />}
      <path d={line} fill="none" stroke={stroke} strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
      {pts.map((p, i) => {
        const isLast = i === pts.length - 1;
        return <circle key={i} cx={p.x} cy={p.y} r={isLast ? 4 : 2.5} fill={isLast ? stroke : "white"} stroke={stroke} strokeWidth={1.5} vectorEffect="non-scaling-stroke" />;
      })}
    </svg>
  );
}

function SpotlightCard({ name, value, subtitle, status, description, interpretation, tip, statusColor, progress, mounted }: any) {
  const dasharray = 188.49; // 2 * PI * 30
  const dashoffset = mounted ? dasharray - (dasharray * progress) : dasharray;

  return (
    <div className="bg-white rounded-3xl p-6 shadow-sm hover:shadow-lg transition-all border border-[var(--spectrum-border)] flex flex-col relative group">
      
      <div className="flex items-start justify-between mb-6">
        <div className="relative w-20 h-20 flex-shrink-0 bg-[var(--spectrum-surface)] rounded-full flex items-center justify-center">
          <svg viewBox="0 0 80 80" className="w-full h-full -rotate-90 absolute inset-0">
            <circle cx="40" cy="40" r="30" fill="none" stroke="var(--spectrum-border)" strokeWidth="6" />
            <circle 
              cx="40" cy="40" r="30" 
              fill="none" 
              stroke={statusColor} 
              strokeWidth="6" 
              strokeLinecap="round"
              strokeDasharray={dasharray} 
              strokeDashoffset={dashoffset} 
              className="gauge-arc"
            />
          </svg>
          <div className="relative font-bold text-lg text-[var(--bot-navy)]">{value.replace('%','')}</div>
        </div>
        <div className="text-right">
           <div className="inline-block px-3 py-1 rounded-full text-xs font-bold uppercase tracking-widest" style={{ backgroundColor: `${statusColor}20`, color: statusColor }}>
             {status}
           </div>
        </div>
      </div>

      <div className="mb-4">
        <h3 className="font-display font-bold text-3xl uppercase text-[var(--bot-navy)] leading-tight mb-1 flex items-baseline gap-2">
          {name}
          {subtitle && <span className="text-lg text-[var(--spectrum-muted)] normal-case">{subtitle}</span>}
        </h3>
        <p className="text-[var(--bot-navy)] font-display font-bold text-2xl">{value}</p>
      </div>
      
      <p className="text-[var(--spectrum-muted)] text-sm mb-6 flex-grow">{description}</p>
      
      <div className="space-y-4 pt-4 border-t border-[var(--spectrum-border)]">
        <div>
           <strong className="text-[10px] font-bold text-[var(--bot-navy)] uppercase tracking-widest block mb-1">The Read</strong>
           <p className="text-sm text-[var(--bot-slate)] leading-relaxed" dangerouslySetInnerHTML={{ __html: interpretation }}></p>
        </div>
        <div className="bg-[var(--spectrum-surface)] p-3 rounded-lg">
           <strong className="text-[10px] font-bold text-[var(--bot-navy)] uppercase tracking-widest block mb-1">Prescription</strong>
           <p className="text-sm text-[var(--bot-slate)] leading-relaxed" dangerouslySetInnerHTML={{ __html: tip }}></p>
        </div>
      </div>
      
    </div>
  );
}
