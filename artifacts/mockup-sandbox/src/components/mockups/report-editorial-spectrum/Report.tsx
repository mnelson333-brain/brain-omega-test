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
    <div className="report-editorial-spectrum min-h-screen pb-24 selection:bg-[#E61E26] selection:text-white">
      {/* Header */}
      <header className="px-6 md:px-12 py-8 flex justify-between items-center border-b border-[var(--spectrum-border)]">
        <img 
          src="/__mockup/images/brand-bot-logo.png" 
          alt="Brain Omega Test" 
          className="h-8 md:h-10 object-contain"
        />
        <div className="text-right">
          <div className="text-xs font-bold uppercase tracking-widest text-[var(--spectrum-muted)]">Patient</div>
          <div className="font-semibold text-[var(--bot-navy)]">Sarah Mitchell</div>
        </div>
      </header>

      {/* Hero / Cover */}
      <div className="relative w-full overflow-hidden bg-[var(--spectrum-surface)]">
        <div className="absolute inset-0 z-0 opacity-10 mix-blend-multiply">
          <img 
            src="/__mockup/images/editorial-hero.png" 
            alt="Abstract texture" 
            className="w-full h-full object-cover object-center"
          />
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 py-24 md:py-32 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7">
            <div className="flex flex-wrap items-center gap-4 mb-8 text-xs font-bold uppercase tracking-widest text-[var(--spectrum-muted)]">
              <span>Helix Lipid Labs</span>
              <span className="w-8 h-px bg-[var(--spectrum-border)]"></span>
              <span>Issue: April 22, 2026</span>
              <span className="w-8 h-px bg-[var(--spectrum-border)]"></span>
              <span>ID: HLL-8392-AX</span>
            </div>
            
            <h2 className="text-2xl md:text-3xl font-light text-[var(--bot-slate)] mb-4">
              The Complete Biomarker Feature.
            </h2>
            <h1 className="font-display font-bold text-6xl md:text-8xl lg:text-[7rem] leading-[0.9] text-[var(--bot-navy)] uppercase tracking-tight mb-8">
              Your Omega-3 <br/>Index Results
            </h1>
            
            <div className="flex items-center gap-4 bg-white p-4 pr-8 rounded-full shadow-sm w-max border border-[var(--spectrum-border)]">
              <div className="w-4 h-4 rounded-full bg-[var(--bot-red)] shadow-[0_0_12px_rgba(230,30,38,0.4)]"></div>
              <span className="font-bold uppercase tracking-widest text-sm text-[var(--bot-navy)]">Status: Needs Attention</span>
            </div>
          </div>
          
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <div className="relative">
              <svg width="400" height="400" viewBox="0 0 400 400" className="w-full max-w-[320px] md:max-w-[400px] drop-shadow-2xl">
                {/* Background Track */}
                <circle cx="200" cy="200" r="180" fill="none" stroke="var(--spectrum-border)" strokeWidth="8" />
                
                {/* Red Zone (0-4%) */}
                <circle cx="200" cy="200" r="180" fill="none" stroke="var(--bot-red)" strokeWidth="12" strokeDasharray="1130" strokeDashoffset="848" className="opacity-20" transform="rotate(-90 200 200)" />
                {/* Yellow Zone (4-8%) */}
                <circle cx="200" cy="200" r="180" fill="none" stroke="var(--bot-gold)" strokeWidth="12" strokeDasharray="1130" strokeDashoffset="848" className="opacity-20" transform="rotate(0 200 200)" />
                {/* Cyan Zone (>8%) */}
                <circle cx="200" cy="200" r="180" fill="none" stroke="var(--bot-cyan)" strokeWidth="12" strokeDasharray="1130" strokeDashoffset="565" className="opacity-20" transform="rotate(90 200 200)" />
                
                {/* Actual Value Indicator */}
                <circle cx="200" cy="200" r="180" fill="none" stroke="var(--bot-red)" strokeWidth="16" strokeDasharray="1130" strokeDashoffset="750" strokeLinecap="round" transform="rotate(-90 200 200)" />
                
                <text x="200" y="220" textAnchor="middle" className="font-display font-bold text-[8rem]" fill="var(--bot-navy)">5.2<tspan fontSize="4rem" dy="-40">%</tspan></text>
              </svg>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 pt-24">

        {/* ===== Brain Omega Score ===== */}
        <div className="mb-32">
          <div className="bg-white border border-[var(--spectrum-border)] rounded-3xl shadow-sm p-8 md:p-12 relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-[var(--bot-red)] via-[var(--bot-gold)] to-[var(--bot-cyan)]"></div>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
              <div className="lg:col-span-4 lg:border-r border-[var(--spectrum-border)] lg:pr-10">
                <p className="text-xs uppercase tracking-widest text-[var(--bot-red)] mb-3 font-bold">Your Brain Omega Score</p>
                <div className="font-display font-bold leading-[0.8] text-[var(--bot-red)] text-[7rem] md:text-[9rem]">
                  64<span className="font-sans font-light text-2xl md:text-3xl text-[var(--spectrum-muted)] align-top ml-1">/100</span>
                </div>
                <div className="flex flex-wrap items-center gap-3 mt-4">
                  <span className="px-4 py-1.5 rounded-full bg-[var(--bot-red)] text-white text-xs uppercase tracking-widest font-bold">Tier: Fair</span>
                  <span className="text-[10px] uppercase tracking-widest text-[var(--spectrum-muted)] font-bold">▲ 25 pts since first test</span>
                </div>
              </div>
              <div className="lg:col-span-8">
                <h3 className="font-display font-bold uppercase text-3xl md:text-4xl leading-tight text-[var(--bot-navy)] mb-4">Good Start — Meaningful Room to Improve</h3>
                <p className="text-lg leading-relaxed text-[var(--bot-slate)] mb-8">
                  A single 0–100 measure that combines seven fatty-acid markers into one picture of how well your profile supports your brain. You're on the right track, but significant gaps remain — focus on your lowest-scoring components, then retest in 3–4 months.
                </p>
                <div className="mb-2">
                  <div className="relative h-3 w-full rounded-full bg-[var(--spectrum-surface)] overflow-hidden">
                    <div className="h-full rounded-full" style={{ width: "64%", background: "linear-gradient(90deg, var(--bot-red), var(--bot-gold))" }} />
                  </div>
                  <div className="relative h-4">
                    <div className="absolute -translate-x-1/2 w-0.5 h-3 bg-[var(--bot-navy)]" style={{ left: "64%" }} />
                  </div>
                </div>
                <div className="flex justify-between text-[10px] uppercase tracking-widest text-[var(--spectrum-muted)] font-bold">
                  {bosTiers.map((t) => (
                    <span key={t} className={t === "Fair" ? "text-[var(--bot-red)] font-bold" : ""}>{t}</span>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-12 pt-10 border-t border-[var(--spectrum-border)]">
              <p className="text-xs uppercase tracking-widest text-[var(--spectrum-muted)] mb-6 font-bold">
                The Seven Components <span className="normal-case tracking-normal font-medium">— weighted contribution to your score</span>
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-4">
                {bosComponents.map((c) => (
                  <div key={c.name} className="flex items-center gap-4 border-b border-[var(--spectrum-border)] pb-3">
                    <div className="w-36 shrink-0">
                      <span className="font-display font-bold uppercase text-base block leading-tight text-[var(--bot-navy)]">{c.name}</span>
                      <span className="text-[10px] uppercase tracking-widest text-[var(--spectrum-muted)] font-bold">Weight {c.weight}</span>
                    </div>
                    <div className="flex-1 h-1.5 rounded-full bg-[var(--spectrum-surface)] overflow-hidden">
                      <div className="h-full rounded-full" style={{ width: c.score + "%", backgroundColor: "var(--bot-red)" }} />
                    </div>
                    <div className="w-14 text-right font-display font-bold text-lg text-[var(--bot-red)]">{c.value}</div>
                    <div className="w-10 text-right text-sm text-[var(--spectrum-muted)] font-bold">{c.score}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Intro / Synthesis */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-24 mb-32">
          <div className="lg:col-span-5">
            <div className="border-l-4 border-[var(--bot-red)] pl-6">
              <p className="text-sm font-bold uppercase tracking-widest text-[var(--bot-red)] mb-4">The Synthesis</p>
              <h3 className="font-display font-bold text-3xl md:text-5xl leading-tight text-[var(--bot-navy)] uppercase">
                "Your brain omega health is currently in the suboptimal range."
              </h3>
            </div>
          </div>
          
          <div className="lg:col-span-7 flex items-center">
            <p className="text-xl md:text-2xl leading-relaxed text-[var(--bot-slate)] drop-cap">
              Your overall omega-3 levels (specifically EPA and DHA) are below the cardioprotective and neuroprotective optimal range. This slight deficiency is contributing to an elevated inflammatory ratio (AA/EPA). While your Oleic Acid levels are adequate, focusing on increasing direct sources of EPA and DHA will help lower systemic inflammation and support long-term cognitive health.
            </p>
          </div>
        </div>

        {/* The Markers Grid */}
        <div className="mb-32">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
            <div>
              <h2 className="font-display font-bold text-5xl md:text-6xl text-[var(--bot-navy)] uppercase tracking-tight mb-2">The Complete Profile</h2>
              <p className="text-[var(--bot-slate)] font-medium text-lg">A deep dive into your 6 key lipid markers</p>
            </div>
            <div className="flex gap-4">
              <div className="flex items-center gap-2"><div className="w-3 h-3 rounded-full bg-[var(--bot-red)]"></div><span className="text-xs font-bold uppercase tracking-widest">Attention</span></div>
              <div className="flex items-center gap-2"><div className="w-3 h-3 rounded-full bg-[var(--bot-gold)]"></div><span className="text-xs font-bold uppercase tracking-widest">Moderate</span></div>
              <div className="flex items-center gap-2"><div className="w-3 h-3 rounded-full bg-[var(--bot-cyan)]"></div><span className="text-xs font-bold uppercase tracking-widest">Optimal</span></div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            
            <SpectrumMarker 
              name="Omega-3 Index"
              value="5.2%"
              status="Suboptimal"
              description="The percentage of EPA and DHA in your red blood cell membranes, serving as a long-term indicator of omega-3 status."
              interpretation="Your Omega-3 Index of 5.2% falls into the intermediate risk zone. Levels above 8% are strongly associated with better cardiovascular outcomes, improved cognitive function, and slower brain aging."
              tip="To reach the optimal >8% range, increase your intake of fatty fish (like wild salmon, mackerel, or sardines) to 3-4 times a week, or consider a high-quality fish or algal oil supplement."
              scale={[
                { label: "High Risk", range: "0-4%", color: "var(--bot-red)", active: false },
                { label: "Intermediate", range: "4-8%", color: "var(--bot-gold)", active: true, isRed: true }, // Highlighted as red because of "Suboptimal" status
                { label: "Optimal", range: ">8%", color: "var(--bot-cyan)", active: false },
              ]}
              statusColor="var(--bot-red)"
            />

            <SpectrumMarker 
              name="DHA"
              value="3.1%"
              status="Adequate"
              description="A primary structural component of the human brain, cerebral cortex, and retina."
              interpretation="At 3.1%, your DHA level is considered adequate, meaning you have the baseline amount needed for normal neurological function, but you are missing out on the protective benefits of optimal levels (>4.5%)."
              tip="DHA is best obtained directly from marine sources. Plant-based ALA (found in flax and walnuts) converts very poorly to DHA in the body."
              scale={[
                { label: "Low", range: "<2.7%", color: "var(--bot-red)", active: false },
                { label: "Adequate", range: "2.7-4.5%", color: "var(--bot-gold)", active: true },
                { label: "Optimal", range: ">4.5%", color: "var(--bot-cyan)", active: false },
              ]}
              statusColor="var(--bot-gold)"
            />

            <SpectrumMarker 
              name="EPA"
              value="1.1%"
              status="Adequate"
              description="A crucial fatty acid that reduces cellular inflammation and supports mood regulation."
              interpretation="Your EPA level is adequate at 1.1%. EPA acts as a powerful anti-inflammatory agent within the brain and body. Pushing this level above 1.5% can provide more robust mood support and inflammatory control."
              tip="EPA levels respond rapidly to dietary changes. Taking an EPA-dominant omega-3 supplement can efficiently raise this specific marker."
              scale={[
                { label: "Low", range: "<0.5%", color: "var(--bot-red)", active: false },
                { label: "Adequate", range: "0.5-1.5%", color: "var(--bot-gold)", active: true },
                { label: "Optimal", range: ">1.5%", color: "var(--bot-cyan)", active: false },
              ]}
              statusColor="var(--bot-gold)"
            />

            <SpectrumMarker 
              name="AA / EPA Ratio"
              value="8.4"
              status="Moderate"
              description="The balance between arachidonic acid (pro-inflammatory) and EPA (anti-inflammatory)."
              interpretation="Your ratio of 8.4 indicates a moderate level of silent cellular inflammation. While not in the high-risk category, it suggests your body currently favors pro-inflammatory pathways."
              tip="You can improve this ratio from both ends: decrease AA by reducing grain-fed meat and industrial seed oils, and increase EPA through marine sources."
              scale={[
                { label: "Optimal", range: "<3", color: "var(--bot-cyan)", active: false },
                { label: "Moderate", range: "3-15", color: "var(--bot-gold)", active: true },
                { label: "High Inflammation", range: ">15", color: "var(--bot-red)", active: false },
              ]}
              statusColor="var(--bot-gold)"
            />

            <SpectrumMarker 
              name="Omega-3 / Omega-6 Ratio"
              value="1:6"
              subtitle="(0.17)"
              status="Suboptimal"
              description="The overall balance between anti-inflammatory Omega-3s and generally pro-inflammatory Omega-6s."
              interpretation="A ratio of 1:6 (0.17) means you have roughly six times more Omega-6 in your cell membranes than Omega-3. Historically, human diets were closer to a 1:1 ratio. Your current ratio promotes a suboptimal inflammatory state."
              tip="Severely limit ultra-processed foods, soybean oil, corn oil, and sunflower oil, which are highly concentrated sources of Omega-6."
              scale={[
                { label: "Poor", range: "<1:5", color: "var(--bot-red)", active: true },
                { label: "Acceptable", range: "1:4-1:5", color: "var(--bot-gold)", active: false },
                { label: "Optimal", range: ">1:4", color: "var(--bot-cyan)", active: false },
              ]}
              statusColor="var(--bot-red)"
            />

            <SpectrumMarker 
              name="Oleic Acid"
              value="22%"
              status="Optimal"
              description="A monounsaturated omega-9 fatty acid that promotes cardiovascular health and healthy cell membranes."
              interpretation="Your Oleic Acid level is 22%, falling perfectly into the adequate/optimal range. This indicates you are consuming a healthy amount of monounsaturated fats."
              tip="Maintain this excellent level by continuing to use extra virgin olive oil as your primary cooking and dressing oil, and enjoying avocados and macadamia nuts."
              scale={[
                { label: "Low", range: "<15%", color: "var(--bot-red)", active: false },
                { label: "Adequate", range: "15-25%", color: "var(--bot-gold)", active: true },
                { label: "High", range: ">25%", color: "var(--bot-cyan)", active: false },
              ]}
              statusColor="var(--bot-cyan)"
            />

          </div>
        </div>

        {/* Pull Quote */}
        <div className="relative bg-[var(--bot-navy)] text-white p-12 md:p-20 text-center mb-32 rounded-3xl overflow-hidden shadow-2xl">
          <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-[var(--bot-red)] via-[var(--bot-gold)] to-[var(--bot-cyan)]"></div>
          <p className="font-display font-bold text-3xl md:text-5xl leading-tight mb-8 uppercase tracking-wide">
            "Your body currently favors pro-inflammatory pathways. To reach the optimal &gt;8% range, increase your intake of fatty fish."
          </p>
          <p className="font-bold uppercase tracking-widest text-sm text-[var(--bot-cyan)]">— Editorial Insight</p>
        </div>

        {/* ===== Results Over Time ===== */}
        <div className="mb-32">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
            <div>
              <p className="text-sm font-bold uppercase tracking-widest text-[var(--bot-red)] mb-3">Results Over Time</p>
              <h2 className="font-display font-bold text-5xl md:text-6xl text-[var(--bot-navy)] uppercase tracking-tight mb-2">Eighteen Months of Progress</h2>
              <p className="text-[var(--bot-slate)] font-medium text-lg">Four tests tracked across every analyte since your baseline.</p>
            </div>
            <div className="md:text-right">
              <div className="flex md:justify-end gap-3 text-[10px] uppercase tracking-widest text-[var(--spectrum-muted)] font-bold">
                {trendTimeline.map((t) => (
                  <span key={t} className={t === trendTimeline[trendTimeline.length - 1] ? "text-[var(--bot-red)] font-bold" : ""}>{t}</span>
                ))}
              </div>
              <div className="flex md:justify-end gap-4 mt-4 text-[10px] uppercase tracking-widest text-[var(--spectrum-muted)] font-bold">
                <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full" style={{ background: trendTone.poor }}></span>Needs work</span>
                <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full" style={{ background: trendTone.fair }}></span>Fair</span>
                <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full" style={{ background: trendTone.good }}></span>Optimal</span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {trendAnalytes.map((a) => {
              const first = a.values[0];
              const last = a.values[a.values.length - 1];
              const magnitude = Math.abs(last - first).toFixed(1);
              return (
                <div key={a.name} className="bg-white border border-[var(--spectrum-border)] rounded-2xl p-8 shadow-sm hover:shadow-md transition-shadow relative overflow-hidden">
                  <div className="absolute top-0 left-0 w-full h-1" style={{ backgroundColor: "var(--bot-red)" }}></div>
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="font-display font-bold text-2xl uppercase text-[var(--bot-navy)] w-1/2 leading-none">{a.name}</h3>
                    <span className="font-display font-bold text-4xl leading-none text-[var(--bot-red)] whitespace-nowrap">{a.prefix}{last}{a.suffix}</span>
                  </div>
                  <div className="flex items-center gap-2 mb-5">
                    <span className="text-[10px] uppercase tracking-widest font-bold text-[var(--bot-cyan)]">
                      {a.dir === "up" ? "▲" : "▼"} {magnitude} improvement
                    </span>
                  </div>
                  <SpectrumTrendSparkline values={a.values} range={a.range} idKey={a.name} />
                  <div className="flex justify-between text-[10px] font-bold uppercase tracking-widest text-[var(--spectrum-muted)] mt-2">
                    <span>{a.prefix}{first}{a.suffix} · {trendTimeline[0]}</span>
                    <span>{trendTimeline[trendTimeline.length - 1]}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Next Steps */}
        <div className="mb-32">
          <div className="flex flex-col lg:flex-row gap-16">
            <div className="lg:w-1/3">
              <h2 className="font-display font-bold text-5xl md:text-6xl text-[var(--bot-navy)] uppercase tracking-tight mb-4">The Action Plan</h2>
              <p className="text-[var(--bot-slate)] text-lg">Personalized next steps based on your lipid profile.</p>
            </div>
            
            <div className="lg:w-2/3 space-y-8">
              <div className="bg-[var(--spectrum-surface)] p-8 md:p-10 rounded-2xl border border-[var(--spectrum-border)] relative overflow-hidden group hover:border-[var(--bot-navy)] transition-colors">
                <div className="absolute top-0 left-0 w-2 h-full bg-[var(--bot-navy)]"></div>
                <div className="flex flex-col md:flex-row gap-6 md:gap-10">
                  <div className="font-display font-bold text-6xl text-[var(--bot-red)] leading-none">01</div>
                  <div>
                    <h3 className="font-display font-bold text-3xl text-[var(--bot-navy)] uppercase mb-3">Dietary Shifts</h3>
                    <p className="text-lg leading-relaxed text-[var(--bot-slate)]">
                      Consume cold-water fatty fish (salmon, sardines, herring) 3–4 times per week. Dramatically reduce intake of industrial seed oils (soybean, corn) commonly found in packaged foods to improve your ratios.
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-[var(--spectrum-surface)] p-8 md:p-10 rounded-2xl border border-[var(--spectrum-border)] relative overflow-hidden group hover:border-[var(--bot-navy)] transition-colors">
                <div className="absolute top-0 left-0 w-2 h-full bg-[var(--bot-navy)]"></div>
                <div className="flex flex-col md:flex-row gap-6 md:gap-10">
                  <div className="font-display font-bold text-6xl text-[var(--bot-gold)] leading-none">02</div>
                  <div>
                    <h3 className="font-display font-bold text-3xl text-[var(--bot-navy)] uppercase mb-3">Supplementation</h3>
                    <p className="text-lg leading-relaxed text-[var(--bot-slate)]">
                      Consider taking a high-quality, third-party tested Omega-3 supplement providing a combined total of at least 2,000mg (2g) of EPA + DHA daily, taken with a fat-containing meal for absorption.
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-[var(--spectrum-surface)] p-8 md:p-10 rounded-2xl border border-[var(--spectrum-border)] relative overflow-hidden group hover:border-[var(--bot-navy)] transition-colors">
                <div className="absolute top-0 left-0 w-2 h-full bg-[var(--bot-navy)]"></div>
                <div className="flex flex-col md:flex-row gap-6 md:gap-10">
                  <div className="font-display font-bold text-6xl text-[var(--bot-cyan)] leading-none">03</div>
                  <div>
                    <h3 className="font-display font-bold text-3xl text-[var(--bot-navy)] uppercase mb-3">Retest Timeline</h3>
                    <p className="text-lg leading-relaxed text-[var(--bot-slate)]">
                      Red blood cell membranes take approximately 120 days to fully turn over. Implement these changes consistently and retest in 4 months (August 2026) to verify improvement.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="border-t-2 border-[var(--bot-navy)] pt-8 pb-12 flex flex-col md:flex-row justify-between items-start md:items-center gap-6 text-sm font-bold uppercase tracking-widest text-[var(--bot-navy)]">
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

function SpectrumTrendSparkline({ values, range, idKey }: { values: number[]; range?: { min: number; max: number; stops: [number, string][] }; idKey?: string }) {
  const w = 240, h = 60, pad = 8;
  const domMin = range ? range.min : Math.min(...values);
  const domMax = range ? range.max : Math.max(...values);
  const span = domMax - domMin || 1;
  const pts = values.map((v, i) => ({
    x: pad + (i / (values.length - 1)) * (w - pad * 2),
    y: h - pad - ((v - domMin) / span) * (h - pad * 2),
  }));
  const line = pts.map((p, i) => `${i === 0 ? "M" : "L"}${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(" ");
  const stroke = "var(--bot-red)";
  const gid = `trendgrad-spectrum-${(idKey || "x").replace(/[^a-zA-Z0-9]/g, "")}`;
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
        return <circle key={i} cx={p.x} cy={p.y} r={isLast ? 4 : 2.5} fill={isLast ? stroke : "var(--bot-white)"} stroke={stroke} strokeWidth={1.5} vectorEffect="non-scaling-stroke" />;
      })}
    </svg>
  );
}

function SpectrumMarker({ name, value, subtitle, status, description, interpretation, tip, scale, statusColor }: any) {
  return (
    <div className="bg-white border border-[var(--spectrum-border)] rounded-2xl p-8 shadow-sm hover:shadow-md transition-shadow flex flex-col relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-1" style={{ backgroundColor: statusColor }}></div>
      
      <div className="flex justify-between items-start mb-6">
        <h3 className="font-display font-bold text-3xl uppercase text-[var(--bot-navy)] w-1/2 leading-none">{name}</h3>
        <div className="text-right">
          <div className="font-display font-bold text-5xl leading-none" style={{ color: statusColor }}>{value}</div>
          {subtitle && <div className="text-sm font-bold text-[var(--spectrum-muted)] mt-1">{subtitle}</div>}
        </div>
      </div>
      
      <p className="text-[var(--spectrum-muted)] mb-8 text-sm font-medium">{description}</p>
      
      <div className="mb-8 flex-grow">
        <div className="flex w-full h-3 mb-3 rounded-full overflow-hidden bg-[var(--spectrum-surface)]">
          {scale.map((s: any, i: number) => {
            const displayColor = s.active ? (s.isRed ? 'var(--bot-red)' : s.color) : s.color;
            return (
              <div 
                key={i} 
                className="flex-1 transition-all duration-500"
                style={{ 
                  backgroundColor: displayColor,
                  opacity: s.active ? 1 : 0.2
                }}
              />
            );
          })}
        </div>
        <div className="flex justify-between text-[10px] font-bold uppercase tracking-widest text-[var(--spectrum-muted)]">
          {scale.map((s: any, i: number) => (
            <div key={i} className={`flex-1 text-center ${s.active ? 'text-[var(--bot-navy)]' : ''}`}>
              <span dangerouslySetInnerHTML={{ __html: s.label }}></span> <br/> <span className="opacity-70" dangerouslySetInnerHTML={{ __html: s.range }}></span>
            </div>
          ))}
        </div>
      </div>

      <div className="space-y-6 pt-6 border-t border-[var(--spectrum-border)]">
        <p className="text-sm leading-relaxed text-[var(--bot-slate)]">
          <strong className="font-bold text-[var(--bot-navy)] uppercase tracking-wider text-xs block mb-1">The read</strong> 
          <span dangerouslySetInnerHTML={{ __html: interpretation }}></span>
        </p>
        <div className="bg-[var(--spectrum-surface)] p-4 rounded-xl border-l-4" style={{ borderColor: statusColor }}>
          <p className="text-sm leading-relaxed text-[var(--bot-slate)]">
            <strong className="font-bold text-[var(--bot-navy)] uppercase tracking-wider text-xs block mb-1">Prescription</strong> 
            <span dangerouslySetInnerHTML={{ __html: tip }}></span>
          </p>
        </div>
      </div>
    </div>
  );
}
