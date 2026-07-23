import React from "react";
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
  return (
    <div className="report-spectrum-rail min-h-screen pb-24 selection:bg-[#E61E26] selection:text-white">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-md px-6 md:px-12 py-4 flex justify-between items-center border-b border-[var(--rail-border)]">
        <img 
          src="/__mockup/images/brand-bot-logo.png" 
          alt="Brain Omega Test" 
          className="h-8 md:h-10 object-contain"
        />
        <div className="text-right flex items-center gap-6">
          <div className="hidden md:block text-right">
            <div className="text-[10px] font-bold uppercase tracking-widest text-[var(--rail-muted)]">Lab</div>
            <div className="font-semibold text-xs text-[var(--bot-navy)]">Helix Lipid Labs</div>
          </div>
          <div className="text-right">
            <div className="text-[10px] font-bold uppercase tracking-widest text-[var(--rail-muted)]">Patient</div>
            <div className="font-semibold text-sm text-[var(--bot-navy)]">Sarah Mitchell</div>
          </div>
        </div>
      </header>

      {/* Hero / Cover */}
      <div className="relative w-full bg-[var(--bot-navy)] text-white overflow-hidden">
        <div className="absolute inset-0 z-0 opacity-10">
           <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                <path d="M 40 0 L 0 0 0 40" fill="none" stroke="currentColor" strokeWidth="1"/>
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#grid)" />
          </svg>
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 pt-24 pb-32">
          <div className="flex flex-wrap items-center gap-4 mb-8 text-[10px] font-bold uppercase tracking-widest text-[var(--bot-cyan)]">
            <span>ID: HLL-8392-AX</span>
            <span className="w-8 h-px bg-white/20"></span>
            <span>Issued: Apr 22, 2026</span>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-end">
            <div className="lg:col-span-8">
              <h1 className="font-display font-bold text-7xl md:text-[8rem] leading-[0.85] text-white uppercase tracking-tight mb-8">
                Brain Omega <br/>
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[var(--bot-red)] via-[var(--bot-gold)] to-[var(--bot-cyan)]">
                  Spectrum
                </span>
              </h1>
              <p className="text-xl md:text-2xl text-[var(--rail-surface)] opacity-80 max-w-2xl font-light">
                A definitive clinical profile of your neurological lipid biomarkers, mapped along the optimal spectrum.
              </p>
            </div>
            
            <div className="lg:col-span-4 flex lg:justify-end">
              <div className="bg-white/10 backdrop-blur p-6 rounded-2xl border border-white/20">
                <div className="text-[10px] font-bold uppercase tracking-widest text-white/60 mb-2">Overall Status</div>
                <div className="flex items-center gap-4">
                  <div className="w-4 h-4 rounded-full bg-[var(--bot-red)] shadow-[0_0_12px_rgba(230,30,38,0.8)]"></div>
                  <span className="font-display font-bold uppercase text-3xl text-white">Needs Attention</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 pt-16">

        {/* ===== Brain Omega Score ===== */}
        <div className="bg-white rounded-3xl p-8 md:p-12 shadow-sm border border-[var(--rail-border)] mb-12 -mt-20 relative z-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">

            {/* Score */}
            <div className="lg:col-span-4 lg:border-r border-[var(--rail-border)] lg:pr-10">
              <p className="text-sm font-bold uppercase tracking-widest text-[var(--bot-red)] mb-4">Your Brain Omega Score</p>
              <div className="font-display font-bold leading-[0.8] text-[8rem] md:text-[9rem]">
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[var(--bot-red)] via-[var(--bot-gold)] to-[var(--bot-cyan)]">64</span>
                <span className="font-display font-bold text-2xl md:text-3xl text-[var(--rail-muted)] align-top ml-1">/100</span>
              </div>
              <div className="flex flex-wrap items-center gap-3 mt-6">
                <span className="px-4 py-1.5 rounded-full bg-[var(--bot-gold)] text-[var(--bot-navy)] text-xs font-bold uppercase tracking-widest">Tier: Fair</span>
                <span className="text-xs font-bold uppercase tracking-widest text-[var(--bot-cyan)]">▲ 25 pts since first test</span>
              </div>
            </div>

            {/* Headline + meaning + gauge */}
            <div className="lg:col-span-8">
              <h3 className="font-display font-bold text-3xl md:text-4xl uppercase leading-tight text-[var(--bot-navy)] mb-4">Good Start — Meaningful Room to Improve</h3>
              <p className="text-lg leading-relaxed text-[var(--bot-slate)] mb-8">
                A single 0–100 measure that combines seven fatty-acid markers into one picture of how well your profile supports your brain. You're on the right track, but significant gaps remain — focus on your lowest-scoring components, then retest in 3–4 months.
              </p>
              <div className="relative h-3 w-full rounded-full bg-[var(--rail-surface)] overflow-hidden">
                <div className="h-full rounded-full" style={{ width: "64%", background: "linear-gradient(90deg, var(--bot-red), var(--bot-gold), var(--bot-cyan))" }} />
              </div>
              <div className="relative h-3">
                <div className="absolute -translate-x-1/2 w-0.5 h-3 bg-[var(--bot-navy)]" style={{ left: "64%" }} />
              </div>
              <div className="flex justify-between text-[9px] md:text-[10px] font-bold uppercase tracking-widest text-[var(--rail-muted)]">
                {bosTiers.map((t) => (
                  <span key={t} className={t === "Fair" ? "text-[var(--bot-gold)]" : ""}>{t}</span>
                ))}
              </div>
            </div>
          </div>

          {/* Weighted Breakdown */}
          <div className="mt-12 pt-10 border-t border-[var(--rail-border)]">
            <p className="text-sm font-bold uppercase tracking-widest text-[var(--bot-navy)] mb-6">
              The Seven Components <span className="text-[var(--rail-muted)] font-medium normal-case tracking-normal">— weighted contribution to your score</span>
            </p>

            {/* DHA — dominant */}
            <div className="rounded-2xl border-2 border-[var(--bot-cyan)] bg-[var(--rail-surface)] p-5 md:p-6 mb-6">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-3">
                  <span className="font-display font-bold text-2xl md:text-3xl text-[var(--bot-navy)] uppercase">{bosComponents[0].name}</span>
                  <span className="text-[10px] font-bold uppercase tracking-widest px-2 py-0.5 rounded bg-[var(--bot-cyan)] text-white">Weight {bosComponents[0].weight}</span>
                </div>
                <div className="flex items-baseline gap-3 text-right">
                  <span className="font-display font-bold text-3xl text-[var(--bot-cyan)]">{bosComponents[0].value}</span>
                  <span className="text-sm font-bold text-[var(--rail-muted)]">Score {bosComponents[0].score}</span>
                </div>
              </div>
              <div className="h-3 rounded-full bg-white overflow-hidden">
                <div className="h-full rounded-full" style={{ width: bosComponents[0].score + "%", backgroundColor: "var(--bot-cyan)" }} />
              </div>
            </div>

            {/* Remaining six */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-4">
              {bosComponents.slice(1).map((c) => (
                <div key={c.name} className="flex items-center gap-4 border-b border-[var(--rail-border)] pb-3">
                  <div className="w-32 shrink-0">
                    <div className="font-display font-bold text-base text-[var(--bot-navy)] uppercase leading-tight">{c.name}</div>
                    <div className="text-[10px] font-bold uppercase tracking-widest text-[var(--rail-muted)]">Weight {c.weight}</div>
                  </div>
                  <div className="flex-1 h-1.5 rounded-full bg-[var(--rail-surface)] overflow-hidden">
                    <div className="h-full rounded-full" style={{ width: c.score + "%", backgroundColor: "var(--bot-cyan)" }} />
                  </div>
                  <div className="w-14 text-right font-display font-bold text-lg text-[var(--bot-cyan)]">{c.value}</div>
                  <div className="w-10 text-right text-sm font-bold text-[var(--rail-muted)]">{c.score}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Intro / Synthesis */}
        <div className="bg-white rounded-3xl p-8 md:p-12 shadow-sm border border-[var(--rail-border)] mb-24 relative z-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            <div className="lg:col-span-4">
              <p className="text-sm font-bold uppercase tracking-widest text-[var(--bot-red)] mb-4">Clinical Synthesis</p>
              <h3 className="font-display font-bold text-3xl md:text-4xl leading-tight text-[var(--bot-navy)] uppercase">
                Your brain omega health is currently in the suboptimal range.
              </h3>
            </div>
            
            <div className="lg:col-span-8">
              <p className="text-lg md:text-xl leading-relaxed text-[var(--bot-slate)] drop-cap">
                Your overall omega-3 levels (specifically EPA and DHA) are below the cardioprotective and neuroprotective optimal range. This slight deficiency is contributing to an elevated inflammatory ratio (AA/EPA). While your Oleic Acid levels are adequate, focusing on increasing direct sources of EPA and DHA will help lower systemic inflammation and support long-term cognitive health.
              </p>
            </div>
          </div>
        </div>

        {/* The Markers Grid with Rail */}
        <div className="mb-32 relative">
          <div className="mb-16 text-center">
            <h2 className="font-display font-bold text-5xl md:text-6xl text-[var(--bot-navy)] uppercase tracking-tight mb-2">The Spectrum Rail</h2>
            <p className="text-[var(--bot-slate)] font-medium text-lg">Your 6 key lipid markers, aligned from attention to optimal.</p>
          </div>

          <div className="relative">
            {/* The Rail Line */}
            <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-2 md:-ml-1 rounded-full rail-gradient shadow-inner z-0"></div>

            <div className="space-y-12 md:space-y-24 relative z-10 py-12">
              
              <SpectrumStation 
                name="Omega-3 Index"
                value="5.2%"
                status="Suboptimal"
                description="The percentage of EPA and DHA in your red blood cell membranes, serving as a long-term indicator of omega-3 status."
                interpretation="Your Omega-3 Index of 5.2% falls into the intermediate risk zone. Levels above 8% are strongly associated with better cardiovascular outcomes, improved cognitive function, and slower brain aging."
                tip="To reach the optimal &gt;8% range, increase your intake of fatty fish (like wild salmon, mackerel, or sardines) to 3-4 times a week, or consider a high-quality fish or algal oil supplement."
                statusColor="var(--bot-red)"
                position="left"
                activeZone="1"
              />

              <SpectrumStation 
                name="Omega-3 / Omega-6"
                value="1:6"
                subtitle="(0.17)"
                status="Suboptimal"
                description="The overall balance between anti-inflammatory Omega-3s and generally pro-inflammatory Omega-6s."
                interpretation="A ratio of 1:6 (0.17) means you have roughly six times more Omega-6 in your cell membranes than Omega-3. Historically, human diets were closer to a 1:1 ratio. Your current ratio promotes a suboptimal inflammatory state."
                tip="Severely limit ultra-processed foods, soybean oil, corn oil, and sunflower oil, which are highly concentrated sources of Omega-6."
                statusColor="var(--bot-red)"
                position="right"
                activeZone="1"
              />

              <SpectrumStation 
                name="AA / EPA Ratio"
                value="8.4"
                status="Moderate"
                description="The balance between arachidonic acid (pro-inflammatory) and EPA (anti-inflammatory)."
                interpretation="Your ratio of 8.4 indicates a moderate level of silent cellular inflammation. While not in the high-risk category, it suggests your body currently favors pro-inflammatory pathways."
                tip="You can improve this ratio from both ends: decrease AA by reducing grain-fed meat and industrial seed oils, and increase EPA through marine sources."
                statusColor="var(--bot-gold)"
                position="left"
                activeZone="2"
              />
              
              <SpectrumStation 
                name="DHA"
                value="3.1%"
                status="Adequate"
                description="A primary structural component of the human brain, cerebral cortex, and retina."
                interpretation="At 3.1%, your DHA level is considered adequate, meaning you have the baseline amount needed for normal neurological function, but you are missing out on the protective benefits of optimal levels (&gt;4.5%)."
                tip="DHA is best obtained directly from marine sources. Plant-based ALA (found in flax and walnuts) converts very poorly to DHA in the body."
                statusColor="var(--bot-gold)"
                position="right"
                activeZone="2"
              />

              <SpectrumStation 
                name="EPA"
                value="1.1%"
                status="Adequate"
                description="A crucial fatty acid that reduces cellular inflammation and supports mood regulation."
                interpretation="Your EPA level is adequate at 1.1%. EPA acts as a powerful anti-inflammatory agent within the brain and body. Pushing this level above 1.5% can provide more robust mood support and inflammatory control."
                tip="EPA levels respond rapidly to dietary changes. Taking an EPA-dominant omega-3 supplement can efficiently raise this specific marker."
                statusColor="var(--bot-gold)"
                position="left"
                activeZone="2"
              />

              <SpectrumStation 
                name="Oleic Acid"
                value="22%"
                status="Optimal"
                description="A monounsaturated omega-9 fatty acid that promotes cardiovascular health and healthy cell membranes."
                interpretation="Your Oleic Acid level is 22%, falling perfectly into the adequate/optimal range. This indicates you are consuming a healthy amount of monounsaturated fats."
                tip="Maintain this excellent level by continuing to use extra virgin olive oil as your primary cooking and dressing oil, and enjoying avocados and macadamia nuts."
                statusColor="var(--bot-cyan)"
                position="right"
                activeZone="3"
              />

            </div>
          </div>
        </div>

        {/* ===== Results Over Time ===== */}
        <div className="mb-32">
          <div className="text-center mb-12">
            <p className="text-sm font-bold uppercase tracking-widest text-[var(--bot-cyan)] mb-2">Results Over Time</p>
            <h2 className="font-display font-bold text-5xl md:text-6xl text-[var(--bot-navy)] uppercase tracking-tight mb-4">Eighteen Months of Progress</h2>
            <div className="flex flex-wrap justify-center items-center gap-2 text-[10px] md:text-xs font-bold uppercase tracking-widest text-[var(--rail-muted)]">
              {trendTimeline.map((t) => (
                <span key={t} className={`px-3 py-1 rounded-full ${t === trendTimeline[trendTimeline.length - 1] ? "bg-[var(--bot-cyan)] text-white" : "bg-[var(--rail-surface)]"}`}>{t}</span>
              ))}
            </div>
            <div className="flex flex-wrap justify-center items-center gap-4 mt-4 text-[10px] md:text-xs font-bold uppercase tracking-widest text-[var(--rail-muted)]">
              <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full" style={{ background: trendTone.poor }}></span>Needs work</span>
              <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full" style={{ background: trendTone.fair }}></span>Fair</span>
              <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full" style={{ background: trendTone.good }}></span>Optimal</span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {trendAnalytes.map((a) => {
              const first = a.values[0];
              const last = a.values[a.values.length - 1];
              const magnitude = Math.abs(last - first).toFixed(1);
              return (
                <div key={a.name} className="bg-white border border-[var(--rail-border)] rounded-2xl p-6 md:p-8 shadow-sm hover:shadow-md transition-shadow relative overflow-hidden">
                  <div className="absolute top-0 left-0 w-2 h-full bg-[var(--bot-cyan)]"></div>
                  <div className="flex justify-between items-start mb-4">
                    <h3 className="font-display font-bold text-2xl uppercase text-[var(--bot-navy)] leading-none pr-3">{a.name}</h3>
                    <div className="font-display font-bold text-4xl leading-none text-[var(--bot-cyan)] whitespace-nowrap">{a.prefix}{last}{a.suffix}</div>
                  </div>
                  <RailTrendSparkline values={a.values} range={a.range} idKey={a.name} />
                  <div className="flex justify-between items-center text-[10px] font-bold uppercase tracking-widest text-[var(--rail-muted)] mt-3">
                    <span>{a.prefix}{first}{a.suffix} · {trendTimeline[0]}</span>
                    <span style={{ color: "#16A34A" }}>{a.dir === "up" ? "▲" : "▼"} {magnitude} improvement</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Action Plan */}
        <div className="mb-32">
          <div className="text-center mb-16">
            <h2 className="font-display font-bold text-5xl md:text-6xl text-[var(--bot-navy)] uppercase tracking-tight mb-4">The Action Plan</h2>
            <p className="text-[var(--bot-slate)] text-lg">Personalized next steps based on your spectrum reading.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <ActionCard 
              num="01"
              title="Dietary Shifts"
              color="var(--bot-red)"
              text="Consume cold-water fatty fish (salmon, sardines, herring) 3–4 times per week. Dramatically reduce intake of industrial seed oils (soybean, corn) commonly found in packaged foods to improve your ratios."
            />
            <ActionCard 
              num="02"
              title="Supplementation"
              color="var(--bot-gold)"
              text="Consider taking a high-quality, third-party tested Omega-3 supplement providing a combined total of at least 2,000mg (2g) of EPA + DHA daily, taken with a fat-containing meal for absorption."
            />
            <ActionCard 
              num="03"
              title="Retest Timeline"
              color="var(--bot-cyan)"
              text="Red blood cell membranes take approximately 120 days to fully turn over. Implement these changes consistently and retest in 4 months (August 2026) to verify improvement."
            />
          </div>
        </div>

        {/* Footer */}
        <div className="border-t border-[var(--rail-border)] pt-8 pb-12 flex flex-col md:flex-row justify-between items-start md:items-center gap-6 text-[10px] md:text-xs font-bold uppercase tracking-widest text-[var(--bot-navy)]">
          <div>
            <p>Analyzed by Helix Lipid Labs via Gas Chromatography-Mass Spectrometry (GC-MS).</p>
          </div>
          <div className="flex gap-8">
            <a href="#" className="hover:text-[var(--bot-cyan)] transition-colors">Questions?</a>
            <a href="#" className="hover:text-[var(--bot-cyan)] transition-colors">Download PDF</a>
          </div>
        </div>

      </div>
    </div>
  );
}

function RailTrendSparkline({ values, range, idKey }: { values: number[]; range?: { min: number; max: number; stops: [number, string][] }; idKey?: string }) {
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
  const gid = `trendgrad-rail-${(idKey || "x").replace(/[^a-zA-Z0-9]/g, "")}`;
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

function SpectrumStation({ name, value, subtitle, status, description, interpretation, tip, statusColor, position, activeZone }: any) {
  const isLeft = position === "left";
  
  return (
    <div className={`flex flex-col md:flex-row items-center gap-8 ${isLeft ? 'md:flex-row-reverse' : ''}`}>
      
      {/* Empty space for desktop layout */}
      <div className="hidden md:block md:w-1/2"></div>
      
      {/* The Dot on the rail */}
      <div className="absolute left-6 md:left-1/2 w-8 h-8 rounded-full border-4 border-white z-20 shadow-md flex items-center justify-center bg-white -ml-3 md:-ml-4">
        <div className="w-3 h-3 rounded-full" style={{ backgroundColor: statusColor }}></div>
      </div>
      
      {/* The Content */}
      <div className="w-full pl-16 md:pl-0 md:w-1/2 flex">
        <div className={`bg-white border border-[var(--rail-border)] rounded-2xl p-6 md:p-8 shadow-sm hover:shadow-md transition-shadow w-full ${isLeft ? 'md:mr-12' : 'md:ml-12'} relative overflow-hidden group`}>
          
          <div className="absolute top-0 left-0 w-2 h-full" style={{ backgroundColor: statusColor }}></div>
          
          <div className="flex flex-col xl:flex-row justify-between xl:items-start mb-4 gap-4">
            <div>
              <div className="text-[10px] font-bold uppercase tracking-widest mb-1" style={{ color: statusColor }}>Status: {status}</div>
              <h3 className="font-display font-bold text-3xl uppercase text-[var(--bot-navy)] leading-none">{name}</h3>
            </div>
            <div className="xl:text-right">
              <div className="font-display font-bold text-5xl leading-none" style={{ color: statusColor }}>{value}</div>
              {subtitle && <div className="text-sm font-bold text-[var(--rail-muted)] mt-1">{subtitle}</div>}
            </div>
          </div>
          
          <p className="text-[var(--rail-muted)] mb-6 text-sm font-medium">{description}</p>
          
          <div className="space-y-4 pt-6 border-t border-[var(--rail-border)]">
            <p className="text-sm leading-relaxed text-[var(--bot-slate)]">
              <strong className="font-bold text-[var(--bot-navy)] uppercase tracking-wider text-[10px] block mb-1">The Read</strong> 
              <span dangerouslySetInnerHTML={{ __html: interpretation }}></span>
            </p>
            <div className="bg-[var(--rail-surface)] p-4 rounded-xl">
              <p className="text-sm leading-relaxed text-[var(--bot-slate)]">
                <strong className="font-bold text-[var(--bot-navy)] uppercase tracking-wider text-[10px] block mb-1">Prescription</strong> 
                <span dangerouslySetInnerHTML={{ __html: tip }}></span>
              </p>
            </div>
          </div>
          
        </div>
      </div>
    </div>
  );
}

function ActionCard({ num, title, text, color }: any) {
  return (
    <div className="bg-white p-8 md:p-10 rounded-3xl border border-[var(--rail-border)] relative overflow-hidden group hover:shadow-lg transition-all duration-300">
      <div className="absolute top-0 left-0 w-full h-1" style={{ backgroundColor: color }}></div>
      <div className="font-display font-bold text-7xl opacity-10 leading-none absolute -top-2 right-4 pointer-events-none" style={{ color: color }}>{num}</div>
      <div className="font-display font-bold text-4xl mb-4 leading-none" style={{ color: color }}>{num}</div>
      <h3 className="font-display font-bold text-2xl text-[var(--bot-navy)] uppercase mb-4">{title}</h3>
      <p className="text-base leading-relaxed text-[var(--bot-slate)]">{text}</p>
    </div>
  );
}
