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
    <div className="report-editorial min-h-screen pb-24 selection:bg-[#8E3B20] selection:text-white">
      {/* Magazine Cover / Hero */}
      <div className="relative w-full h-[80vh] min-h-[600px] flex flex-col justify-end p-8 md:p-16 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="/__mockup/images/editorial-hero.png" 
            alt="Abstract oil texture" 
            className="w-full h-full object-cover object-center opacity-90"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#1C1A18]/90 via-[#1C1A18]/40 to-transparent mix-blend-multiply" />
        </div>
        
        <div className="relative z-10 text-[#FDFBF7] max-w-4xl">
          <div className="flex items-center gap-4 mb-6 uppercase tracking-widest text-sm font-semibold text-[#F3F0E9]/80">
            <span>Helix Lipid Labs</span>
            <span className="w-12 h-px bg-[#F3F0E9]/40"></span>
            <span>Issue: April 22, 2026</span>
          </div>
          
          <h1 className="font-serif text-6xl md:text-8xl lg:text-[10rem] leading-none mb-4 tracking-tight">
            5.2<span className="text-4xl md:text-6xl lg:text-7xl font-sans tracking-normal font-light align-top">%</span>
          </h1>
          <h2 className="text-2xl md:text-4xl font-serif italic mb-8 max-w-2xl">
            Sarah Mitchell's Omega-3 Index: The Complete Biomarker Feature.
          </h2>
          
          <div className="flex items-center gap-4 editorial-rule-thin border-[#F3F0E9]/30 pb-6 w-max pr-12">
            <div className="w-3 h-3 rounded-full bg-[#E9B872]"></div>
            <span className="font-sans uppercase tracking-widest text-sm text-[#F3F0E9]">Status: Needs Attention</span>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-6 md:px-12 pt-16">

        {/* ===== Brain Omega Score ===== */}
        <div className="mb-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-4 lg:border-r border-gray-300 lg:pr-10">
              <p className="text-xs uppercase tracking-[0.3em] text-[var(--editorial-muted)] mb-3 font-semibold">Your Brain Omega Score</p>
              <div className="font-serif leading-[0.8] text-[var(--editorial-accent)] text-[7rem] md:text-[9rem]">
                64<span className="font-sans font-light text-2xl md:text-3xl text-[var(--editorial-muted)] align-top ml-1">/100</span>
              </div>
              <div className="flex flex-wrap items-center gap-3 mt-4">
                <span className="px-4 py-1.5 rounded-full bg-[var(--editorial-secondary)] text-[#F3F0E9] text-xs uppercase tracking-widest font-semibold">Tier: Fair</span>
                <span className="text-xs uppercase tracking-widest text-[var(--editorial-muted)]">▲ 25 pts since first test</span>
              </div>
            </div>
            <div className="lg:col-span-8">
              <h3 className="font-serif text-3xl md:text-4xl italic leading-snug mb-4">Good Start — Meaningful Room to Improve</h3>
              <p className="text-lg leading-relaxed text-[var(--editorial-text)] mb-8">
                A single 0–100 measure that combines seven fatty-acid markers into one picture of how well your profile supports your brain. You're on the right track, but significant gaps remain — focus on your lowest-scoring components, then retest in 3–4 months.
              </p>
              <div className="mb-2">
                <div className="relative h-3 w-full rounded-full bg-[var(--editorial-paper)] overflow-hidden">
                  <div className="h-full rounded-full" style={{ width: "64%", background: "linear-gradient(90deg, var(--editorial-accent), var(--editorial-secondary))" }} />
                </div>
                <div className="relative h-4">
                  <div className="absolute -translate-x-1/2 w-0.5 h-3 bg-[var(--editorial-text)]" style={{ left: "64%" }} />
                </div>
              </div>
              <div className="flex justify-between text-[10px] uppercase tracking-widest text-[var(--editorial-muted)] font-semibold">
                {bosTiers.map((t) => (
                  <span key={t} className={t === "Fair" ? "text-[var(--editorial-accent)] font-bold" : ""}>{t}</span>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-12">
            <p className="text-xs uppercase tracking-[0.3em] text-[var(--editorial-muted)] mb-6 font-semibold">
              The Seven Components <span className="normal-case tracking-normal text-[var(--editorial-muted)]">— weighted contribution to your score</span>
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-4">
              {bosComponents.map((c) => (
                <div key={c.name} className="flex items-center gap-4 border-b border-gray-200 pb-3">
                  <div className="w-36 shrink-0">
                    <span className="font-serif text-base block leading-tight">{c.name}</span>
                    <span className="text-[10px] uppercase tracking-widest text-[var(--editorial-muted)]">Weight {c.weight}</span>
                  </div>
                  <div className="flex-1 h-1.5 rounded-full bg-[var(--editorial-paper)] overflow-hidden">
                    <div className="h-full rounded-full" style={{ width: c.score + "%", backgroundColor: "var(--editorial-accent)" }} />
                  </div>
                  <div className="w-14 text-right font-serif text-lg text-[var(--editorial-accent)]">{c.value}</div>
                  <div className="w-10 text-right text-sm text-[var(--editorial-muted)]">{c.score}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="editorial-rule mb-16"></div>

        {/* Intro / Synthesis */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mb-24">
          <div className="lg:col-span-4 lg:border-r border-gray-300 pr-8">
            <p className="text-sm uppercase tracking-widest text-[var(--editorial-muted)] mb-4 font-semibold">The Synthesis</p>
            <h3 className="font-serif text-3xl md:text-4xl leading-snug text-[var(--editorial-secondary)]">
              "Your brain omega health is currently in the suboptimal range."
            </h3>
            <div className="mt-8 pt-8 border-t border-gray-300">
              <div className="mb-4">
                <span className="block text-xs uppercase tracking-widest text-[var(--editorial-muted)] mb-1">Patient</span>
                <span className="font-serif text-lg">Sarah Mitchell</span>
              </div>
              <div>
                <span className="block text-xs uppercase tracking-widest text-[var(--editorial-muted)] mb-1">Report ID</span>
                <span className="font-serif text-lg">HLL-8392-AX</span>
              </div>
            </div>
          </div>
          
          <div className="lg:col-span-8">
            <p className="text-xl md:text-2xl leading-relaxed text-[var(--editorial-text)] drop-cap font-light">
              Your overall omega-3 levels (specifically EPA and DHA) are below the cardioprotective and neuroprotective optimal range. This slight deficiency is contributing to an elevated inflammatory ratio (AA/EPA). While your Oleic Acid levels are adequate, focusing on increasing direct sources of EPA and DHA will help lower systemic inflammation and support long-term cognitive health.
            </p>
          </div>
        </div>

        <div className="editorial-rule mb-16"></div>

        {/* The Markers Grid */}
        <div className="mb-24">
          <div className="text-center mb-16">
            <h2 className="font-serif text-4xl md:text-5xl mb-4">The Complete Profile</h2>
            <p className="text-[var(--editorial-muted)] uppercase tracking-widest text-sm">A deep dive into your 6 key lipid markers</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-16">
            
            <EditorialMarker 
              name="Omega-3 Index"
              value="5.2%"
              status="Suboptimal"
              description="The percentage of EPA and DHA in your red blood cell membranes, serving as a long-term indicator of omega-3 status."
              interpretation="Your Omega-3 Index of 5.2% falls into the intermediate risk zone. Levels above 8% are strongly associated with better cardiovascular outcomes, improved cognitive function, and slower brain aging."
              tip="To reach the optimal >8% range, increase your intake of fatty fish (like wild salmon, mackerel, or sardines) to 3-4 times a week, or consider a high-quality fish or algal oil supplement."
              scale={[
                { label: "High Risk", range: "0-4%", active: false },
                { label: "Intermediate", range: "4-8%", active: true },
                { label: "Optimal", range: ">8%", active: false },
              ]}
              color="#D97762"
            />

            <EditorialMarker 
              name="DHA"
              value="3.1%"
              status="Adequate"
              description="A primary structural component of the human brain, cerebral cortex, and retina."
              interpretation="At 3.1%, your DHA level is considered adequate, meaning you have the baseline amount needed for normal neurological function, but you are missing out on the protective benefits of optimal levels (>4.5%)."
              tip="DHA is best obtained directly from marine sources. Plant-based ALA (found in flax and walnuts) converts very poorly to DHA in the body."
              scale={[
                { label: "Low", range: "<2.7%", active: false },
                { label: "Adequate", range: "2.7-4.5%", active: true },
                { label: "Optimal", range: ">4.5%", active: false },
              ]}
              color="#E9B872"
            />

            <EditorialMarker 
              name="EPA"
              value="1.1%"
              status="Adequate"
              description="A crucial fatty acid that reduces cellular inflammation and supports mood regulation."
              interpretation="Your EPA level is adequate at 1.1%. EPA acts as a powerful anti-inflammatory agent within the brain and body. Pushing this level above 1.5% can provide more robust mood support and inflammatory control."
              tip="EPA levels respond rapidly to dietary changes. Taking an EPA-dominant omega-3 supplement can efficiently raise this specific marker."
              scale={[
                { label: "Low", range: "<0.5%", active: false },
                { label: "Adequate", range: "0.5-1.5%", active: true },
                { label: "Optimal", range: ">1.5%", active: false },
              ]}
              color="#E9B872"
            />

            <EditorialMarker 
              name="AA / EPA Ratio"
              value="8.4"
              status="Moderate"
              description="The balance between arachidonic acid (pro-inflammatory) and EPA (anti-inflammatory)."
              interpretation="Your ratio of 8.4 indicates a moderate level of silent cellular inflammation. While not in the high-risk category, it suggests your body currently favors pro-inflammatory pathways."
              tip="You can improve this ratio from both ends: decrease AA by reducing grain-fed meat and industrial seed oils, and increase EPA through marine sources."
              scale={[
                { label: "Optimal", range: "<3", active: false },
                { label: "Moderate", range: "3-15", active: true },
                { label: "High Inflammation", range: ">15", active: false },
              ]}
              color="#E9B872"
            />

            <EditorialMarker 
              name="Omega-3 / Omega-6 Ratio"
              value="1:6"
              subtitle="(0.17)"
              status="Suboptimal"
              description="The overall balance between anti-inflammatory Omega-3s and generally pro-inflammatory Omega-6s."
              interpretation="A ratio of 1:6 (0.17) means you have roughly six times more Omega-6 in your cell membranes than Omega-3. Historically, human diets were closer to a 1:1 ratio. Your current ratio promotes a suboptimal inflammatory state."
              tip="Severely limit ultra-processed foods, soybean oil, corn oil, and sunflower oil, which are highly concentrated sources of Omega-6."
              scale={[
                { label: "Poor", range: "<1:5", active: true },
                { label: "Acceptable", range: "1:4-1:5", active: false },
                { label: "Optimal", range: ">1:4", active: false },
              ]}
              color="#D97762"
            />

            <EditorialMarker 
              name="Oleic Acid"
              value="22%"
              status="Optimal"
              description="A monounsaturated omega-9 fatty acid that promotes cardiovascular health and healthy cell membranes."
              interpretation="Your Oleic Acid level is 22%, falling perfectly into the adequate/optimal range. This indicates you are consuming a healthy amount of monounsaturated fats."
              tip="Maintain this excellent level by continuing to use extra virgin olive oil as your primary cooking and dressing oil, and enjoying avocados and macadamia nuts."
              scale={[
                { label: "Low", range: "<15%", active: false },
                { label: "Adequate", range: "15-25%", active: true },
                { label: "High", range: ">25%", active: false },
              ]}
              color="#4A8B8C"
            />

          </div>
        </div>

        {/* Pull Quote */}
        <div className="bg-[var(--editorial-secondary)] text-[#F3F0E9] p-12 md:p-20 text-center mb-24 rounded-sm">
          <p className="font-serif text-3xl md:text-5xl italic leading-tight mb-8">
            "Your body currently favors pro-inflammatory pathways. To reach the optimal &gt;8% range, increase your intake of fatty fish."
          </p>
          <p className="uppercase tracking-widest text-sm text-[#F3F0E9]/70 font-semibold">— Editorial Insight</p>
        </div>

        {/* ===== Results Over Time ===== */}
        <div className="mb-24">
          <div className="editorial-rule mb-12"></div>
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 mb-12 items-end">
            <div className="md:col-span-7">
              <p className="text-xs uppercase tracking-[0.3em] text-[var(--editorial-muted)] mb-3 font-semibold">Results Over Time</p>
              <h2 className="font-serif text-4xl md:text-5xl leading-tight">Eighteen Months of Progress</h2>
            </div>
            <div className="md:col-span-5 md:text-right">
              <p className="text-[var(--editorial-muted)] text-sm leading-relaxed">Four tests tracked across every analyte since your baseline. Each marker is trending in the right direction.</p>
              <div className="flex md:justify-end gap-3 mt-4 text-[10px] uppercase tracking-widest text-[var(--editorial-muted)] font-semibold">
                {trendTimeline.map((t) => (
                  <span key={t} className={t === trendTimeline[trendTimeline.length - 1] ? "text-[var(--editorial-accent)] font-bold" : ""}>{t}</span>
                ))}
              </div>
              <div className="flex md:justify-end gap-4 mt-4 text-[10px] uppercase tracking-widest text-[var(--editorial-muted)] font-semibold">
                <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full" style={{ background: trendTone.poor }}></span>Needs work</span>
                <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full" style={{ background: trendTone.fair }}></span>Fair</span>
                <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full" style={{ background: trendTone.good }}></span>Optimal</span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-10">
            {trendAnalytes.map((a) => {
              const first = a.values[0];
              const last = a.values[a.values.length - 1];
              const improved = a.dir === "up" ? last > first : last < first;
              const magnitude = Math.abs(last - first).toFixed(1);
              return (
                <div key={a.name} className="border-t border-[var(--editorial-text)] pt-5">
                  <div className="flex justify-between items-baseline mb-1">
                    <h3 className="font-serif text-2xl leading-tight pr-3">{a.name}</h3>
                    <span className="font-serif text-3xl text-[var(--editorial-accent)] whitespace-nowrap">{a.prefix}{last}{a.suffix}</span>
                  </div>
                  <div className="flex items-center gap-2 mb-4">
                    <span className="text-xs uppercase tracking-widest font-semibold" style={{ color: improved ? "var(--editorial-secondary)" : "var(--editorial-accent)" }}>
                      {a.dir === "up" ? "▲" : "▼"} {magnitude} improvement
                    </span>
                  </div>
                  <TrendSparkline values={a.values} dir={a.dir} range={a.range} idKey={a.name} />
                  <div className="flex justify-between text-[10px] uppercase tracking-widest text-[var(--editorial-muted)] font-semibold mt-2">
                    <span>{a.prefix}{first}{a.suffix} · {trendTimeline[0]}</span>
                    <span>{trendTimeline[trendTimeline.length - 1]}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Next Steps */}
        <div className="mb-24">
          <div className="editorial-rule mb-12"></div>
          <div className="grid grid-cols-1 md:grid-cols-12 gap-12">
            <div className="md:col-span-4">
              <h2 className="font-serif text-4xl mb-4">The Action Plan</h2>
              <p className="text-[var(--editorial-muted)] mb-8">Personalized next steps based on your lipid profile.</p>
            </div>
            
            <div className="md:col-span-8 space-y-12">
              <div className="flex gap-6">
                <div className="font-serif text-5xl text-[var(--editorial-muted)] opacity-50">01</div>
                <div>
                  <h3 className="font-serif text-2xl mb-2">Dietary Shifts</h3>
                  <p className="text-lg leading-relaxed text-[var(--editorial-text)]/80">
                    Consume cold-water fatty fish (salmon, sardines, herring) 3–4 times per week. Dramatically reduce intake of industrial seed oils (soybean, corn) commonly found in packaged foods to improve your ratios.
                  </p>
                </div>
              </div>

              <div className="flex gap-6">
                <div className="font-serif text-5xl text-[var(--editorial-muted)] opacity-50">02</div>
                <div>
                  <h3 className="font-serif text-2xl mb-2">Supplementation</h3>
                  <p className="text-lg leading-relaxed text-[var(--editorial-text)]/80">
                    Consider taking a high-quality, third-party tested Omega-3 supplement providing a combined total of at least 2,000mg (2g) of EPA + DHA daily, taken with a fat-containing meal for absorption.
                  </p>
                </div>
              </div>

              <div className="flex gap-6">
                <div className="font-serif text-5xl text-[var(--editorial-muted)] opacity-50">03</div>
                <div>
                  <h3 className="font-serif text-2xl mb-2">Retest Timeline</h3>
                  <p className="text-lg leading-relaxed text-[var(--editorial-text)]/80">
                    Red blood cell membranes take approximately 120 days to fully turn over. Implement these changes consistently and retest in 4 months (August 2026) to verify improvement.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="border-t border-[var(--editorial-text)] pt-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-6 text-sm uppercase tracking-widest font-semibold text-[var(--editorial-text)]">
          <div>
            <p>Analyzed by Helix Lipid Labs via Gas Chromatography-Mass Spectrometry (GC-MS).</p>
          </div>
          <div className="flex gap-8">
            <a href="#" className="hover:text-[var(--editorial-accent)] transition-colors">Questions?</a>
            <a href="#" className="hover:text-[var(--editorial-accent)] transition-colors">Download PDF</a>
          </div>
        </div>

      </div>
    </div>
  );
}

function TrendSparkline({ values, dir, range, idKey }: { values: number[]; dir: string; range?: { min: number; max: number; stops: [number, string][] }; idKey?: string }) {
  const w = 240, h = 60, pad = 8;
  const domMin = range ? range.min : Math.min(...values);
  const domMax = range ? range.max : Math.max(...values);
  const span = domMax - domMin || 1;
  const pts = values.map((v, i) => ({
    x: pad + (i / (values.length - 1)) * (w - pad * 2),
    y: h - pad - ((v - domMin) / span) * (h - pad * 2),
  }));
  const line = pts.map((p, i) => `${i === 0 ? "M" : "L"}${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(" ");
  const stroke = "var(--editorial-accent)";
  const gid = `trendgrad-${(idKey || "x").replace(/[^a-zA-Z0-9]/g, "")}`;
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
        return <circle key={i} cx={p.x} cy={p.y} r={isLast ? 4 : 2.5} fill={isLast ? stroke : "var(--editorial-paper)"} stroke={stroke} strokeWidth={1.5} vectorEffect="non-scaling-stroke" />;
      })}
    </svg>
  );
}

function EditorialMarker({ name, value, subtitle, status, description, interpretation, tip, scale, color }: any) {
  return (
    <div className="group border-t border-[var(--editorial-text)] pt-6">
      <div className="flex justify-between items-baseline mb-4">
        <h3 className="font-serif text-3xl font-medium">{name}</h3>
        <div className="text-right">
          <div className="font-serif text-4xl text-[var(--editorial-accent)]">{value}</div>
          {subtitle && <div className="text-sm text-[var(--editorial-muted)]">{subtitle}</div>}
        </div>
      </div>
      
      <p className="text-[var(--editorial-muted)] mb-8 text-sm uppercase tracking-wider">{description}</p>
      
      <div className="mb-8">
        <div className="flex w-full h-2 mb-2 bg-[var(--editorial-paper)]">
          {scale.map((s: any, i: number) => (
            <div 
              key={i} 
              className="flex-1 border-r border-[var(--editorial-bg)] last:border-r-0 transition-colors"
              style={{ backgroundColor: s.active ? color : 'transparent' }}
            />
          ))}
        </div>
        <div className="flex justify-between text-[10px] uppercase tracking-widest text-[var(--editorial-muted)] font-semibold">
          {scale.map((s: any, i: number) => (
            <div key={i} className={`flex-1 text-center ${s.active ? 'text-[var(--editorial-text)]' : ''}`}>
              {s.label} <br/> {s.range}
            </div>
          ))}
        </div>
      </div>

      <div className="space-y-4">
        <p className="text-base leading-relaxed text-[var(--editorial-text)]">
          <strong className="font-serif italic font-normal text-lg pr-2">The read:</strong> 
          {interpretation}
        </p>
        <div className="bg-[var(--editorial-paper)] p-4 border-l-2" style={{ borderColor: color }}>
          <p className="text-sm leading-relaxed text-[var(--editorial-text)]">
            <strong className="uppercase tracking-widest text-xs mb-1 block">Prescription</strong> 
            {tip}
          </p>
        </div>
      </div>
    </div>
  );
}
