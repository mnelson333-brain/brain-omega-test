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
    <div className="report-editorial-dark min-h-screen pb-24 selection:bg-[#E61E26] selection:text-white">
      {/* Magazine Cover / Hero */}
      <div className="relative w-full h-[85vh] min-h-[600px] flex flex-col justify-end p-8 md:p-16 overflow-hidden bg-[#111827]">
        <div className="absolute inset-0 z-0">
          <img 
            src="/__mockup/images/editorial-hero.png" 
            alt="Abstract dark texture" 
            className="w-full h-full object-cover object-center opacity-40 mix-blend-luminosity"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#111827] via-[#111827]/80 to-transparent" />
        </div>
        
        <div className="relative z-10 text-white max-w-5xl">
          <div className="flex items-center gap-4 mb-8 uppercase tracking-[0.2em] text-xs font-bold text-[#00AEEF]">
            <span className="glowing-text-cyan">Helix Lipid Labs</span>
            <span className="w-12 h-px bg-[#00AEEF]/50"></span>
            <span>Issue: April 22, 2026</span>
          </div>
          
          <h1 className="font-display font-bold text-7xl md:text-9xl lg:text-[12rem] leading-[0.8] mb-6 tracking-tighter uppercase text-white">
            5.2<span className="text-5xl md:text-7xl lg:text-[8rem] font-sans tracking-normal font-light align-top text-[#E61E26] glowing-text-red">%</span>
          </h1>
          <h2 className="text-3xl md:text-5xl font-display uppercase tracking-wide mb-8 max-w-3xl text-gray-300 leading-tight">
            Sarah Mitchell's Omega-3 Index: <br/>
            <span className="text-white">The Complete Biomarker Feature.</span>
          </h2>
          
          <div className="flex items-center gap-4 border-b border-[#475467] pb-6 w-max pr-12">
            <div className="w-3 h-3 rounded-full bg-[#E61E26] animate-pulse instrument-glow-red"></div>
            <span className="font-sans uppercase tracking-[0.15em] text-sm text-gray-300 font-bold">Status: Needs Attention</span>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 pt-20">

        {/* ===== Brain Omega Score ===== */}
        <div className="mb-32">
          <div className="bg-[#1D2939] border border-[#475467] p-8 md:p-12 relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-1" style={{ backgroundColor: "#00AEEF" }}></div>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
              <div className="lg:col-span-4 lg:border-r border-[#475467] lg:pr-10">
                <p className="text-xs uppercase tracking-[0.2em] text-[#00AEEF] mb-3 font-bold glowing-text-cyan">Your Brain Omega Score</p>
                <div className="font-display font-bold leading-[0.8] text-[#00AEEF] text-[7rem] md:text-[9rem] glowing-text-cyan">
                  64<span className="font-sans font-light text-2xl md:text-3xl text-gray-400 align-top ml-1">/100</span>
                </div>
                <div className="flex flex-wrap items-center gap-3 mt-4">
                  <span className="px-4 py-1.5 rounded-sm bg-[#00AEEF] text-[#111827] text-xs uppercase tracking-widest font-bold">Tier: Fair</span>
                  <span className="text-[10px] uppercase tracking-[0.2em] text-gray-500 font-bold">▲ 25 pts since first test</span>
                </div>
              </div>
              <div className="lg:col-span-8">
                <h3 className="font-display font-bold uppercase text-3xl md:text-4xl leading-tight text-white mb-4">Good Start — Meaningful Room to Improve</h3>
                <p className="text-lg leading-relaxed text-gray-300 font-light mb-8">
                  A single 0–100 measure that combines seven fatty-acid markers into one picture of how well your profile supports your brain. You're on the right track, but significant gaps remain — focus on your lowest-scoring components, then retest in 3–4 months.
                </p>
                <div className="mb-2">
                  <div className="relative h-3 w-full rounded-sm bg-[#111827] instrument-bar overflow-hidden">
                    <div className="h-full rounded-sm instrument-glow-cyan" style={{ width: "64%", backgroundColor: "#00AEEF" }} />
                  </div>
                  <div className="relative h-4">
                    <div className="absolute -translate-x-1/2 w-0.5 h-3 bg-white" style={{ left: "64%" }} />
                  </div>
                </div>
                <div className="flex justify-between text-[9px] uppercase tracking-[0.2em] text-gray-500 font-bold">
                  {bosTiers.map((t) => (
                    <span key={t} className={t === "Fair" ? "text-[#00AEEF] glowing-text-cyan" : ""}>{t}</span>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-12 pt-10 border-t border-[#475467]">
              <p className="text-xs uppercase tracking-[0.2em] text-[#00AEEF] mb-6 font-bold glowing-text-cyan">
                The Seven Components <span className="normal-case tracking-normal text-gray-400 font-normal">— weighted contribution to your score</span>
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-4">
                {bosComponents.map((c) => (
                  <div key={c.name} className="flex items-center gap-4 border-b border-[#475467]/50 pb-3">
                    <div className="w-36 shrink-0">
                      <span className="font-display font-bold uppercase text-base block leading-tight text-white">{c.name}</span>
                      <span className="text-[9px] uppercase tracking-[0.2em] text-gray-500 font-bold">Weight {c.weight}</span>
                    </div>
                    <div className="flex-1 h-1.5 rounded-sm bg-[#111827] instrument-bar overflow-hidden">
                      <div className="h-full rounded-sm" style={{ width: c.score + "%", backgroundColor: "#00AEEF" }} />
                    </div>
                    <div className="w-14 text-right font-display font-bold text-lg text-[#00AEEF]">{c.value}</div>
                    <div className="w-10 text-right text-sm text-gray-400 font-bold">{c.score}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Intro / Synthesis */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 mb-32">
          <div className="lg:col-span-4 lg:border-r border-[#475467] pr-8 flex flex-col justify-between">
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-[#00AEEF] mb-4 font-bold glowing-text-cyan">The Synthesis</p>
              <h3 className="font-display text-4xl md:text-5xl uppercase leading-tight text-white mb-8">
                "Your brain omega health is currently in the suboptimal range."
              </h3>
            </div>
            <div className="pt-8 border-t border-[#475467]">
              <div className="mb-6">
                <span className="block text-[10px] uppercase tracking-[0.2em] text-[#475467] mb-1 font-bold">Patient</span>
                <span className="font-display text-2xl uppercase tracking-wider text-white">Sarah Mitchell</span>
              </div>
              <div>
                <span className="block text-[10px] uppercase tracking-[0.2em] text-[#475467] mb-1 font-bold">Report ID</span>
                <span className="font-display text-2xl uppercase tracking-wider text-gray-300">HLL-8392-AX</span>
              </div>
            </div>
          </div>
          
          <div className="lg:col-span-8">
            <p className="text-xl md:text-2xl leading-relaxed text-gray-300 drop-cap font-light">
              Your overall omega-3 levels (specifically EPA and DHA) are below the cardioprotective and neuroprotective optimal range. This slight deficiency is contributing to an elevated inflammatory ratio (AA/EPA). While your Oleic Acid levels are adequate, focusing on increasing direct sources of EPA and DHA will help lower systemic inflammation and support long-term cognitive health.
            </p>
          </div>
        </div>

        {/* The Markers Grid */}
        <div className="mb-32">
          <div className="flex flex-col md:flex-row md:items-end justify-between border-b-2 border-[#475467] pb-8 mb-16 gap-6">
            <div>
              <h2 className="font-display font-bold uppercase text-5xl md:text-6xl text-white tracking-tight">The Complete Profile</h2>
            </div>
            <p className="text-[#00AEEF] uppercase tracking-[0.2em] text-xs font-bold glowing-text-cyan text-right">
              A deep dive into your 6 key lipid markers
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-24">
            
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
              color="#E61E26"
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
              color="#FDBA16"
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
              color="#FDBA16"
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
              color="#FDBA16"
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
              color="#E61E26"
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
              color="#00AEEF"
            />

          </div>
        </div>

        {/* Pull Quote */}
        <div className="bg-[#1D2939] border border-[#475467] p-12 md:p-24 text-center mb-32 relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[#00AEEF] to-transparent opacity-50"></div>
          <p className="font-display font-light text-4xl md:text-6xl uppercase leading-[1.1] mb-10 text-white">
            "Your body currently favors pro-inflammatory pathways. To reach the optimal <span className="text-[#00AEEF] glowing-text-cyan">&gt;8%</span> range, increase your intake of fatty fish."
          </p>
          <p className="uppercase tracking-[0.3em] text-xs text-[#E61E26] font-bold">— Editorial Insight</p>
        </div>

        {/* ===== Results Over Time ===== */}
        <div className="mb-32">
          <div className="flex flex-col md:flex-row md:items-end justify-between border-b-2 border-[#475467] pb-8 mb-16 gap-6">
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-[#00AEEF] mb-3 font-bold glowing-text-cyan">Results Over Time</p>
              <h2 className="font-display font-bold uppercase text-5xl md:text-6xl text-white tracking-tight">Eighteen Months of Progress</h2>
            </div>
            <div className="md:text-right">
              <p className="text-gray-400 text-sm leading-relaxed font-light max-w-sm">Four tests tracked across every analyte since your baseline. Each marker is trending in the right direction.</p>
              <div className="flex md:justify-end gap-3 mt-4 text-[10px] uppercase tracking-[0.2em] text-gray-500 font-bold">
                {trendTimeline.map((t) => (
                  <span key={t} className={t === trendTimeline[trendTimeline.length - 1] ? "text-[#00AEEF] glowing-text-cyan" : ""}>{t}</span>
                ))}
              </div>
              <div className="flex md:justify-end gap-4 mt-4 text-[10px] uppercase tracking-[0.2em] text-gray-500 font-bold">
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
                <div key={a.name} className="group bg-[#1D2939] p-6 border border-[#475467] hover:border-gray-500 transition-colors relative">
                  <div className="absolute top-0 left-0 w-full h-1" style={{ backgroundColor: "#00AEEF" }}></div>
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="font-display font-bold uppercase text-2xl tracking-wide text-white pr-3 leading-none">{a.name}</h3>
                    <span className="font-display font-bold text-3xl text-[#00AEEF] glowing-text-cyan whitespace-nowrap leading-none">{a.prefix}{last}{a.suffix}</span>
                  </div>
                  <div className="flex items-center gap-2 mb-5">
                    <span className="text-[10px] uppercase tracking-[0.2em] font-bold text-[#00AEEF]">
                      {a.dir === "up" ? "▲" : "▼"} {magnitude} improvement
                    </span>
                  </div>
                  <DarkTrendSparkline values={a.values} range={a.range} idKey={a.name} />
                  <div className="flex justify-between text-[9px] uppercase tracking-[0.2em] text-gray-500 font-bold mt-2">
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
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
            <div className="lg:col-span-4">
              <h2 className="font-display text-5xl uppercase font-bold text-white mb-6">The Action Plan</h2>
              <p className="text-[#00AEEF] uppercase tracking-widest text-xs font-bold glowing-text-cyan mb-8">Personalized next steps based on your lipid profile.</p>
              <div className="w-full h-px bg-[#475467] mb-8 lg:mb-0"></div>
            </div>
            
            <div className="lg:col-span-8 space-y-16">
              <div className="flex flex-col md:flex-row gap-8">
                <div className="font-display text-7xl md:text-8xl font-bold text-[#1D2939]" style={{ textShadow: '1px 1px 0 #475467, -1px -1px 0 #475467, 1px -1px 0 #475467, -1px 1px 0 #475467' }}>
                  01
                </div>
                <div className="pt-4">
                  <h3 className="font-display uppercase text-3xl mb-4 text-white">Dietary Shifts</h3>
                  <p className="text-lg leading-relaxed text-gray-400 font-light">
                    Consume cold-water fatty fish (salmon, sardines, herring) 3–4 times per week. Dramatically reduce intake of industrial seed oils (soybean, corn) commonly found in packaged foods to improve your ratios.
                  </p>
                </div>
              </div>

              <div className="flex flex-col md:flex-row gap-8">
                <div className="font-display text-7xl md:text-8xl font-bold text-[#1D2939]" style={{ textShadow: '1px 1px 0 #475467, -1px -1px 0 #475467, 1px -1px 0 #475467, -1px 1px 0 #475467' }}>
                  02
                </div>
                <div className="pt-4">
                  <h3 className="font-display uppercase text-3xl mb-4 text-white">Supplementation</h3>
                  <p className="text-lg leading-relaxed text-gray-400 font-light">
                    Consider taking a high-quality, third-party tested Omega-3 supplement providing a combined total of at least 2,000mg (2g) of EPA + DHA daily, taken with a fat-containing meal for absorption.
                  </p>
                </div>
              </div>

              <div className="flex flex-col md:flex-row gap-8">
                <div className="font-display text-7xl md:text-8xl font-bold text-[#1D2939]" style={{ textShadow: '1px 1px 0 #475467, -1px -1px 0 #475467, 1px -1px 0 #475467, -1px 1px 0 #475467' }}>
                  03
                </div>
                <div className="pt-4">
                  <h3 className="font-display uppercase text-3xl mb-4 text-white">Retest Timeline</h3>
                  <p className="text-lg leading-relaxed text-gray-400 font-light">
                    Red blood cell membranes take approximately 120 days to fully turn over. Implement these changes consistently and retest in 4 months (August 2026) to verify improvement.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="border-t border-[#475467] pt-12 pb-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-8 text-[10px] uppercase tracking-[0.2em] font-bold text-gray-500">
          <div>
            <p>Analyzed by Helix Lipid Labs via Gas Chromatography-Mass Spectrometry (GC-MS).</p>
          </div>
          <div className="flex gap-10">
            <a href="#" className="hover:text-white transition-colors">Questions?</a>
            <a href="#" className="text-[#00AEEF] hover:text-white transition-colors glowing-text-cyan">Download PDF</a>
          </div>
        </div>

      </div>
    </div>
  );
}

function DarkTrendSparkline({ values, range, idKey }: { values: number[]; range?: { min: number; max: number; stops: [number, string][] }; idKey?: string }) {
  const w = 240, h = 60, pad = 8;
  const domMin = range ? range.min : Math.min(...values);
  const domMax = range ? range.max : Math.max(...values);
  const span = domMax - domMin || 1;
  const pts = values.map((v, i) => ({
    x: pad + (i / (values.length - 1)) * (w - pad * 2),
    y: h - pad - ((v - domMin) / span) * (h - pad * 2),
  }));
  const line = pts.map((p, i) => `${i === 0 ? "M" : "L"}${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(" ");
  const stroke = "#00AEEF";
  const gid = `trendgrad-dark-${(idKey || "x").replace(/[^a-zA-Z0-9]/g, "")}`;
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
      {range && <rect x={0} y={0} width={w} height={h} fill={`url(#${gid})`} opacity={0.32} />}
      <path d={line} fill="none" stroke={stroke} strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
      {pts.map((p, i) => {
        const isLast = i === pts.length - 1;
        return <circle key={i} cx={p.x} cy={p.y} r={isLast ? 4 : 2.5} fill={isLast ? stroke : "#111827"} stroke={stroke} strokeWidth={1.5} vectorEffect="non-scaling-stroke" />;
      })}
    </svg>
  );
}

function EditorialMarker({ name, value, subtitle, status, description, interpretation, tip, scale, color }: any) {
  const isRed = color === "#E61E26";
  const isCyan = color === "#00AEEF";
  const glowClass = isRed ? "instrument-glow-red" : isCyan ? "instrument-glow-cyan" : "instrument-glow-gold";
  const textGlowClass = isRed ? "glowing-text-red" : isCyan ? "glowing-text-cyan" : "";

  return (
    <div className="group bg-[#1D2939] p-8 border border-[#475467] hover:border-gray-500 transition-colors relative">
      <div className="absolute top-0 left-0 w-full h-1" style={{ backgroundColor: color }}></div>
      
      <div className="flex justify-between items-start mb-6">
        <h3 className="font-display font-bold uppercase text-3xl tracking-wide">{name}</h3>
        <div className="text-right">
          <div className={`font-display font-bold text-5xl leading-none ${textGlowClass}`} style={{ color }}>{value}</div>
          {subtitle && <div className="text-sm font-bold text-gray-500 mt-1 uppercase tracking-widest">{subtitle}</div>}
        </div>
      </div>
      
      <p className="text-gray-400 mb-10 text-xs uppercase tracking-widest leading-relaxed">{description}</p>
      
      <div className="mb-10">
        <div className="flex w-full h-3 mb-3 bg-[#111827] instrument-bar rounded-sm overflow-hidden">
          {scale.map((s: any, i: number) => (
            <div 
              key={i} 
              className={`flex-1 border-r border-[#1D2939] last:border-r-0 transition-colors ${s.active ? glowClass : ''}`}
              style={{ backgroundColor: s.active ? color : 'transparent' }}
            />
          ))}
        </div>
        <div className="flex justify-between text-[9px] uppercase tracking-[0.2em] text-gray-500 font-bold">
          {scale.map((s: any, i: number) => (
            <div key={i} className={`flex-1 text-center px-1 ${s.active ? 'text-white' : ''}`}>
              {s.label} <span className="block opacity-50 mt-1">{s.range}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="space-y-6">
        <p className="text-sm leading-relaxed text-gray-300 font-light">
          <strong className="font-display uppercase tracking-widest text-white text-base pr-3 font-bold">The read:</strong> 
          {interpretation}
        </p>
        <div className="bg-[#111827] p-5 border-l-2" style={{ borderColor: color }}>
          <p className="text-sm leading-relaxed text-gray-300 font-light">
            <strong className="font-display uppercase tracking-widest text-[#00AEEF] text-xs mb-2 block">Prescription</strong> 
            {tip}
          </p>
        </div>
      </div>
    </div>
  );
}
