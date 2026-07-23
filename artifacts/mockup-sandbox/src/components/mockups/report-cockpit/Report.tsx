import React from 'react';
import { Activity, AlertTriangle, ArrowDown, ArrowUp, ArrowRight, Brain, Heart, ChevronRight, Download, Info, CheckCircle2 } from 'lucide-react';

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
    <div className="min-h-screen bg-[#0a0a0c] text-[#a1a1aa] font-sans selection:bg-[#06b6d4] selection:text-[#000000] pb-24">
      <style dangerouslySetInnerHTML={{__html: `
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;600;700&display=swap');
        
        .font-mono { font-family: 'JetBrains Mono', monospace; }
        .font-sans { font-family: 'Inter', sans-serif; }
        
        .grid-bg {
          background-size: 40px 40px;
          background-image: 
            linear-gradient(to right, rgba(255, 255, 255, 0.03) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(255, 255, 255, 0.03) 1px, transparent 1px);
        }
      `}} />

      {/* Top Navigation / Header */}
      <header className="border-b border-[#27272a] bg-[#0a0a0c]/80 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-[1280px] mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded bg-[#06b6d4] flex items-center justify-center text-[#0a0a0c]">
              <Brain size={18} className="stroke-[2.5]" />
            </div>
            <div>
              <h1 className="text-white font-semibold text-sm tracking-wide uppercase">Helix Lipid Labs</h1>
              <p className="text-[10px] text-[#71717a] uppercase tracking-wider font-mono">Terminal // Omega-3 Analysis</p>
            </div>
          </div>
          
          <div className="flex items-center gap-6">
            <div className="flex flex-col items-end">
              <span className="text-xs text-[#71717a] uppercase tracking-wider">Patient</span>
              <span className="text-white font-medium text-sm">Mitchell, Sarah</span>
            </div>
            <div className="flex flex-col items-end">
              <span className="text-xs text-[#71717a] uppercase tracking-wider">Report ID</span>
              <span className="text-white font-mono text-sm">HLL-8392-AX</span>
            </div>
            <div className="flex flex-col items-end">
              <span className="text-xs text-[#71717a] uppercase tracking-wider">Collected</span>
              <span className="text-white font-mono text-sm">2026-04-22</span>
            </div>
            <button className="ml-4 flex items-center gap-2 bg-[#27272a] hover:bg-[#3f3f46] text-white px-4 py-2 rounded text-xs uppercase tracking-wider font-semibold transition-colors border border-[#3f3f46]">
              <Download size={14} />
              Export PDF
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-[1280px] mx-auto px-6 py-8 relative grid-bg">

        {/* ===== Brain Omega Score ===== */}
        <section className="mb-12">
          <div className="flex items-center gap-2 mb-4">
            <h2 className="text-lg font-semibold text-white uppercase tracking-wide">Brain Omega Score</h2>
            <div className="h-[1px] flex-1 bg-[#27272a]"></div>
          </div>

          <div className="bg-[#18181b] border border-[#27272a] rounded-lg p-6 md:p-8 relative overflow-hidden">
            <div className="absolute top-0 left-0 w-1 h-full bg-[#06b6d4]"></div>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
              <div className="lg:col-span-4 lg:border-r lg:border-[#27272a] lg:pr-8">
                <div className="text-[10px] uppercase tracking-wider text-[#71717a] font-semibold mb-3 font-mono">Composite Index</div>
                <div className="flex items-end gap-2">
                  <span className="text-[6rem] md:text-[7rem] font-mono text-[#06b6d4] leading-[0.8] tracking-tight">64</span>
                  <span className="text-xl font-mono text-[#71717a] mb-3">/100</span>
                </div>
                <div className="flex flex-wrap items-center gap-3 mt-5">
                  <span className="px-2 py-0.5 rounded text-[10px] uppercase tracking-wider font-bold border" style={{ borderColor: "#f59e0b", color: "#f59e0b", backgroundColor: "#f59e0b15" }}>Tier: Fair</span>
                  <span className="text-[10px] font-mono uppercase tracking-wider text-[#71717a]">▲ 25 pts since first test</span>
                </div>
              </div>
              <div className="lg:col-span-8">
                <h3 className="text-2xl md:text-3xl font-semibold text-white leading-snug mb-4">Good Start — Meaningful Room to Improve</h3>
                <p className="text-sm text-[#d4d4d8] leading-relaxed mb-8 max-w-2xl">
                  A single 0–100 measure that combines seven fatty-acid markers into one picture of how well your profile supports your brain. You're on the right track, but significant gaps remain — focus on your lowest-scoring components, then retest in 3–4 months.
                </p>
                <div className="mb-2">
                  <div className="relative h-2 w-full rounded-full bg-[#27272a] overflow-hidden">
                    <div className="h-full rounded-full" style={{ width: "64%", background: "linear-gradient(90deg, #0e7490, #06b6d4)" }} />
                  </div>
                  <div className="relative h-3">
                    <div className="absolute -translate-x-1/2 w-1 h-3 bg-white shadow-[0_0_8px_rgba(255,255,255,0.8)] rounded-full" style={{ left: "64%" }} />
                  </div>
                </div>
                <div className="flex justify-between text-[9px] font-mono uppercase tracking-wider text-[#71717a]">
                  {bosTiers.map((t) => (
                    <span key={t} className={t === "Fair" ? "text-[#06b6d4] font-bold" : ""}>{t}</span>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-10 pt-8 border-t border-[#27272a]">
              <div className="text-[10px] uppercase tracking-wider text-[#71717a] font-semibold mb-6 font-mono">
                Weighted Components <span className="text-[#71717a]/70">// contribution to composite</span>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-3">
                {bosComponents.map((c) => (
                  <div key={c.name} className="flex items-center gap-4 border-b border-[#27272a] pb-3">
                    <div className="w-36 shrink-0">
                      <span className="text-white text-sm font-bold block leading-tight tracking-wide">{c.name}</span>
                      <span className="text-[9px] font-mono uppercase tracking-wider text-[#71717a]">Weight {c.weight}</span>
                    </div>
                    <div className="flex-1 h-1.5 rounded-full bg-[#27272a] overflow-hidden">
                      <div className="h-full rounded-full" style={{ width: c.score + "%", backgroundColor: "#06b6d4" }} />
                    </div>
                    <div className="w-14 text-right text-base font-mono text-[#06b6d4]">{c.value}</div>
                    <div className="w-10 text-right text-xs font-mono text-[#71717a]">{c.score}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Strip: Global Metrics */}
        <section className="mb-8 flex gap-4">
          <div className="flex-1 bg-[#18181b] border border-[#27272a] p-5 rounded relative overflow-hidden">
            <div className="absolute top-0 left-0 w-1 h-full bg-[#f59e0b]"></div>
            <div className="flex justify-between items-start mb-2">
              <span className="text-xs uppercase tracking-wider text-[#a1a1aa] font-semibold">System Verdict</span>
              <AlertTriangle size={16} className="text-[#f59e0b]" />
            </div>
            <div className="text-2xl font-semibold text-white mb-1">Suboptimal Baseline</div>
            <div className="text-sm">Intervention required to reach cardioprotective zones.</div>
          </div>

          <div className="flex-1 bg-[#18181b] border border-[#27272a] p-5 rounded relative overflow-hidden">
            <div className="absolute top-0 left-0 w-1 h-full bg-[#f59e0b]"></div>
            <div className="flex justify-between items-start mb-2">
              <span className="text-xs uppercase tracking-wider text-[#a1a1aa] font-semibold">Inflammatory Load</span>
              <Activity size={16} className="text-[#a1a1aa]" />
            </div>
            <div className="flex items-baseline gap-2 mb-1">
              <span className="text-3xl font-mono text-white">8.4</span>
              <span className="text-xs font-mono text-[#f59e0b]">MODERATE</span>
            </div>
            <div className="text-sm">AA/EPA Ratio indicates elevated silent inflammation.</div>
          </div>

          <div className="flex-1 bg-[#18181b] border border-[#27272a] p-5 rounded relative overflow-hidden">
            <div className="absolute top-0 left-0 w-1 h-full bg-[#06b6d4]"></div>
            <div className="flex justify-between items-start mb-2">
              <span className="text-xs uppercase tracking-wider text-[#a1a1aa] font-semibold">Recommended Retest</span>
            </div>
            <div className="text-3xl font-mono text-white mb-1">90 <span className="text-lg text-[#71717a]">days</span></div>
            <div className="text-sm">Allow 3 months for RBC membrane turnover post-intervention.</div>
          </div>
        </section>

        {/* Dashboard Grid - 6 Markers */}
        <div className="mb-12">
          <div className="flex items-center gap-2 mb-4">
            <h2 className="text-lg font-semibold text-white uppercase tracking-wide">Marker Telemetry</h2>
            <div className="h-[1px] flex-1 bg-[#27272a]"></div>
          </div>
          
          <div className="grid grid-cols-3 gap-4">
            
            {/* Marker 1: Omega-3 Index */}
            <MarkerCard 
              name="Omega-3 Index"
              desc="Percentage of EPA + DHA in red blood cell membranes. Primary indicator of cardiovascular health."
              value="5.2"
              unit="%"
              status="intermediate"
              color="#f59e0b"
              ranges={[
                { label: 'High Risk', min: 0, max: 4, width: '33.3%' },
                { label: 'Int.', min: 4, max: 8, width: '33.3%' },
                { label: 'Optimal', min: 8, max: 12, width: '33.3%' }
              ]}
              position={((5.2 - 0) / 12) * 100}
              target="> 8.0%"
              delta="-2.8%"
              interpretation="Your RBC membranes show intermediate levels of EPA and DHA. While not at high risk, you are missing the cardioprotective benefits of an optimal >8% index."
              action="Increase daily combined EPA+DHA intake by 1,000–2,000 mg via high-quality fish oil or algal oil."
              trend={[3.9, 4.1, 4.8, 5.2]}
            />

            {/* Marker 2: DHA */}
            <MarkerCard 
              name="DHA"
              desc="Docosahexaenoic Acid. Crucial structural fat in the brain and retina. Supports cognitive longevity."
              value="3.1"
              unit="%"
              status="adequate"
              color="#22c55e"
              ranges={[
                { label: 'Low', min: 0, max: 2.7, width: '38%' },
                { label: 'Adequate', min: 2.7, max: 4.5, width: '25%' },
                { label: 'Optimal', min: 4.5, max: 7, width: '37%' }
              ]}
              position={((3.1 - 0) / 7) * 100}
              target="> 4.5%"
              delta="-1.4%"
              interpretation="DHA levels are adequate to prevent deficiency, but suboptimal for maximum cognitive support and neuroprotection."
              action="Prioritize fatty fish (salmon, sardines) 2x/week or ensure your supplement leans heavy on DHA."
              trend={[2.8, 2.9, 3.0, 3.1]}
            />

            {/* Marker 3: EPA */}
            <MarkerCard 
              name="EPA"
              desc="Eicosapentaenoic Acid. Key anti-inflammatory fatty acid. Modulates mood and systemic inflammation."
              value="1.1"
              unit="%"
              status="adequate"
              color="#22c55e"
              ranges={[
                { label: 'Low', min: 0, max: 0.5, width: '25%' },
                { label: 'Adeq.', min: 0.5, max: 1.5, width: '50%' },
                { label: 'Opt.', min: 1.5, max: 2.0, width: '25%' }
              ]}
              position={((1.1 - 0) / 2) * 100}
              target="> 1.5%"
              delta="-0.4%"
              interpretation="Your EPA is strictly adequate but leans toward the lower boundary, reducing its potential to actively suppress systemic inflammation."
              action="A dedicated high-EPA supplement can efficiently push this marker into the optimal anti-inflammatory zone."
              trend={[0.8, 0.9, 1.0, 1.1]}
            />

            {/* Marker 4: AA/EPA Ratio */}
            <MarkerCard 
              name="AA/EPA Ratio"
              desc="Ratio of pro-inflammatory Arachidonic Acid to anti-inflammatory EPA. A measure of 'silent inflammation'."
              value="8.4"
              unit=""
              status="moderate"
              color="#f59e0b"
              ranges={[
                { label: 'Optimal', min: 1.5, max: 3, width: '20%' },
                { label: 'Moderate', min: 3, max: 15, width: '60%' },
                { label: 'High', min: 15, max: 20, width: '20%' }
              ]}
              position={((8.4 - 1.5) / 18.5) * 100}
              target="1.5 - 3.0"
              delta="+5.4"
              invertGoodBad
              interpretation="A ratio of 8.4 indicates a moderate inflammatory load. Your cellular environment favors inflammation over resolution."
              action="To lower this ratio, you must simultaneously increase EPA intake and decrease Omega-6 (AA) consumption."
              trend={[12.1, 10.5, 9.2, 8.4]}
            />

            {/* Marker 5: Omega-3/Omega-6 Ratio */}
            <MarkerCard 
              name="O3 / O6 Ratio"
              desc="Balance between total anti-inflammatory Omega-3s and pro-inflammatory Omega-6s."
              value="0.17"
              unit=""
              status="suboptimal"
              color="#ef4444"
              ranges={[
                { label: 'Poor', min: 0, max: 0.2, width: '50%' },
                { label: 'Accept.', min: 0.2, max: 0.25, width: '12.5%' },
                { label: 'Optimal', min: 0.25, max: 0.4, width: '37.5%' }
              ]}
              position={((0.17 - 0) / 0.4) * 100}
              target="> 0.25"
              delta="-0.08"
              interpretation="At approximately 1:6, your ratio heavily favors Omega-6s, reflecting a standard Western diet imbalance that drives chronic disease risk."
              action="Drastically cut seed oils (soybean, corn, safflower) found in processed foods and restaurant meals."
              trend={[0.12, 0.14, 0.15, 0.17]}
            />

            {/* Marker 6: Oleic Acid */}
            <MarkerCard 
              name="Oleic Acid"
              desc="Monounsaturated fat (Omega-9). Primary component of olive oil. Correlates with heart health."
              value="22.0"
              unit="%"
              status="adequate"
              color="#22c55e"
              ranges={[
                { label: 'Low', min: 0, max: 15, width: '37.5%' },
                { label: 'Adequate', min: 15, max: 25, width: '25%' },
                { label: 'High', min: 25, max: 40, width: '37.5%' }
              ]}
              position={((22.0 - 0) / 40) * 100}
              target="> 25%"
              delta="-3.0%"
              interpretation="Your Oleic Acid levels are adequate, suggesting reasonable but not optimal intake of monounsaturated fats."
              action="Swap out remaining polyunsaturated cooking oils for extra virgin olive oil or avocado oil."
              trend={[19.5, 20.2, 21.1, 22.0]}
            />

          </div>
        </div>

        {/* Results Over Time */}
        <div className="mb-12">
          <div className="flex items-center gap-2 mb-4">
            <h2 className="text-lg font-semibold text-white uppercase tracking-wide">Results Over Time</h2>
            <div className="h-[1px] flex-1 bg-[#27272a]"></div>
          </div>

          <div className="bg-[#18181b] border border-[#27272a] rounded-lg p-6 md:p-8 relative overflow-hidden">
            <div className="absolute top-0 left-0 w-1 h-full bg-[#06b6d4]"></div>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8 pb-6 border-b border-[#27272a]">
              <div>
                <div className="text-[10px] uppercase tracking-wider text-[#71717a] font-semibold mb-2 font-mono">18-Month Time Series</div>
                <h3 className="text-2xl font-semibold text-white leading-snug">Every Analyte Trending Toward Target</h3>
                <p className="text-sm text-[#d4d4d8] mt-2 max-w-xl leading-relaxed">Four sequential panels tracked since baseline. All seven markers are improving.</p>
              </div>
              <div className="flex flex-col items-start md:items-end gap-3 shrink-0">
                <div className="flex gap-3 text-[9px] font-mono uppercase tracking-wider text-[#71717a]">
                  {trendTimeline.map((t) => (
                    <span key={t} className={t === trendTimeline[trendTimeline.length - 1] ? "text-[#06b6d4] font-bold" : ""}>{t}</span>
                  ))}
                </div>
                <div className="flex gap-4 text-[9px] font-mono uppercase tracking-wider text-[#71717a]">
                  <span className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-full" style={{ background: trendTone.poor }}></span>Needs work</span>
                  <span className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-full" style={{ background: trendTone.fair }}></span>Fair</span>
                  <span className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-full" style={{ background: trendTone.good }}></span>Optimal</span>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {trendAnalytes.map((a) => {
                const first = a.values[0];
                const last = a.values[a.values.length - 1];
                const magnitude = Math.abs(last - first).toFixed(1);
                return (
                  <div key={a.name} className="bg-[#0a0a0c] border border-[#27272a] rounded p-4">
                    <div className="flex justify-between items-start mb-2">
                      <h4 className="text-white font-bold text-sm tracking-wide leading-tight pr-2">{a.name}</h4>
                      <div className="text-xl font-mono text-[#06b6d4] leading-none whitespace-nowrap">{a.prefix}{last}{a.suffix}</div>
                    </div>
                    <div className="mb-3">
                      <span className="text-[10px] font-mono uppercase tracking-wider text-[#22c55e]">
                        ▲ {magnitude} improvement
                      </span>
                    </div>
                    <CockpitTrendSparkline values={a.values} range={a.range} idKey={a.name} />
                    <div className="flex justify-between text-[9px] font-mono uppercase tracking-wider text-[#71717a] mt-2">
                      <span>{a.prefix}{first}{a.suffix} · {trendTimeline[0]}</span>
                      <span>{trendTimeline[trendTimeline.length - 1]}</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Synthesis & Next Steps */}
        <div className="grid grid-cols-2 gap-6">
          <section className="bg-[#18181b] border border-[#27272a] rounded p-6">
            <div className="flex items-center gap-2 mb-4">
              <Brain className="text-[#06b6d4]" size={20} />
              <h2 className="text-lg font-semibold text-white uppercase tracking-wide">Synthesis: System State</h2>
            </div>
            <div className="space-y-4 text-sm text-[#d4d4d8] leading-relaxed">
              <p>
                Your lipid telemetry indicates a state of <strong className="text-white">chronic low-grade inflammation</strong> driven by an imbalance in fatty acid intake. While you have successfully avoided severe deficiency, your cellular infrastructure is not optimized for longevity.
              </p>
              <p>
                The critical bottleneck is the <strong className="text-white">AA/EPA ratio (8.4)</strong> combined with a <strong className="text-white">suboptimal Omega-3 Index (5.2%)</strong>. This combination implies that your body's "brakes" on inflammation (EPA) are overpowered by the "accelerator" (Arachidonic Acid).
              </p>
              <p>
                For a patient in the 35-65 age bracket targeting cognitive preservation, shifting the Omega-3 Index above 8% is non-negotiable to ensure neuronal membrane fluidity and synaptic efficiency.
              </p>
            </div>
          </section>

          <section className="bg-[#18181b] border border-[#27272a] rounded p-6">
            <div className="flex items-center gap-2 mb-4">
              <Activity className="text-[#06b6d4]" size={20} />
              <h2 className="text-lg font-semibold text-white uppercase tracking-wide">Action Protocol</h2>
            </div>
            <div className="space-y-3">
              {[
                {
                  title: "Aggressive EPA/DHA Supplementation",
                  desc: "Initiate 2,000mg combined EPA/DHA daily. Take with your fattiest meal for optimal absorption."
                },
                {
                  title: "Omega-6 Displacement",
                  desc: "Audit pantry for industrial seed oils (canola, soybean, corn). Replace completely with EVOO, avocado oil, or butter."
                },
                {
                  title: "Whole Food Integration",
                  desc: "Incorporate 'SMASH' fish (Salmon, Mackerel, Anchovies, Sardines, Herring) minimum twice weekly."
                },
                {
                  title: "Retest Schedule",
                  desc: "Red blood cell turnover takes ~120 days. Schedule next panel in exactly 90-100 days to verify protocol efficacy."
                }
              ].map((rec, i) => (
                <div key={i} className="flex items-start gap-3 p-3 bg-[#0a0a0c] border border-[#27272a] rounded">
                  <div className="mt-0.5 text-[#06b6d4] font-mono text-xs">{`0${i+1}`}</div>
                  <div>
                    <div className="text-white text-sm font-semibold mb-1">{rec.title}</div>
                    <div className="text-xs text-[#a1a1aa]">{rec.desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>

      </main>

      <footer className="max-w-[1280px] mx-auto px-6 mt-12 py-6 border-t border-[#27272a] flex justify-between items-center text-xs text-[#71717a]">
        <div className="flex items-center gap-2">
          <Brain size={14} />
          <span>Helix Lipid Labs © 2026</span>
        </div>
        <div className="font-mono">
          CLIA ID: 05D2119932 • DIRECTOR: R. CHEN, MD, PHD
        </div>
        <div>
          This report is for educational purposes and is not a substitute for medical advice.
        </div>
      </footer>
    </div>
  );
}

// Subcomponents

function CockpitTrendSparkline({ values, range, idKey }: { values: number[]; range?: { min: number; max: number; stops: [number, string][] }; idKey?: string }) {
  const w = 240, h = 60, pad = 8;
  const domMin = range ? range.min : Math.min(...values);
  const domMax = range ? range.max : Math.max(...values);
  const span = domMax - domMin || 1;
  const pts = values.map((v, i) => ({
    x: pad + (i / (values.length - 1)) * (w - pad * 2),
    y: h - pad - ((v - domMin) / span) * (h - pad * 2),
  }));
  const line = pts.map((p, i) => `${i === 0 ? "M" : "L"}${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(" ");
  const stroke = "#06b6d4";
  const gid = `trendgrad-cockpit-${(idKey || "x").replace(/[^a-zA-Z0-9]/g, "")}`;
  const orderedStops = range ? [...range.stops].sort((a, b) => b[0] - a[0]) : [];
  return (
    <svg viewBox={`0 0 ${w} ${h}`} className="w-full h-14" preserveAspectRatio="none">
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
        return <circle key={i} cx={p.x} cy={p.y} r={isLast ? 4 : 2.5} fill={isLast ? stroke : "#18181b"} stroke={stroke} strokeWidth={1.5} vectorEffect="non-scaling-stroke" />;
      })}
    </svg>
  );
}

function MarkerCard({ 
  name, desc, value, unit, status, color, ranges, position, target, delta, interpretation, action, trend, invertGoodBad = false 
}: any) {
  
  // Safe bounds for position pointer
  const posPct = Math.max(0, Math.min(100, position));

  return (
    <div className="bg-[#18181b] border border-[#27272a] rounded-lg p-5 flex flex-col h-full hover:border-[#3f3f46] transition-colors relative group">
      
      {/* Header */}
      <div className="flex justify-between items-start mb-3">
        <div>
          <h3 className="text-white font-bold text-sm tracking-wide">{name}</h3>
          <p className="text-[10px] text-[#71717a] mt-0.5 max-w-[200px] leading-tight line-clamp-2" title={desc}>{desc}</p>
        </div>
        <div className="px-2 py-0.5 rounded text-[9px] uppercase tracking-wider font-bold border" style={{ borderColor: color, color: color, backgroundColor: `${color}15` }}>
          {status}
        </div>
      </div>

      {/* Primary Value */}
      <div className="flex items-end gap-1 mb-4">
        <span className="text-4xl font-mono text-white leading-none tracking-tight">{value}</span>
        <span className="text-sm font-mono text-[#71717a] mb-1">{unit}</span>
      </div>

      {/* Visual Range Bar */}
      <div className="mb-4">
        <div className="flex justify-between text-[9px] font-mono text-[#71717a] mb-1 uppercase">
          {ranges.map((r: any, i: number) => (
            <span key={i}>{r.label}</span>
          ))}
        </div>
        <div className="h-2 w-full flex rounded-full overflow-hidden bg-[#27272a] relative">
          {ranges.map((r: any, i: number) => {
            const isBad = invertGoodBad ? i === 2 : i === 0;
            const isOk = invertGoodBad ? i === 1 : i === 1;
            const isGood = invertGoodBad ? i === 0 : i === 2;
            
            let bg = '#3f3f46';
            if (isBad) bg = '#7f1d1d';
            if (isOk) bg = '#78350f';
            if (isGood) bg = '#14532d';

            return (
              <div key={i} style={{ width: r.width, backgroundColor: bg }} className="h-full border-r border-[#18181b] last:border-0" />
            )
          })}
          
          {/* Indicator Pin */}
          <div 
            className="absolute top-0 bottom-0 w-1 bg-white shadow-[0_0_8px_rgba(255,255,255,0.8)] z-10 rounded-full"
            style={{ left: `calc(${posPct}% - 2px)` }}
          />
        </div>
        <div className="flex justify-between text-[9px] font-mono text-[#71717a] mt-1">
          <span>{ranges[0].min}</span>
          <span>{ranges[ranges.length-1].max}</span>
        </div>
      </div>

      {/* Data Sub-grid */}
      <div className="grid grid-cols-2 gap-2 mb-4 bg-[#0a0a0c] p-2 rounded border border-[#27272a]">
        <div>
          <div className="text-[9px] uppercase text-[#71717a] mb-0.5">Target</div>
          <div className="text-xs font-mono text-white">{target}</div>
        </div>
        <div>
          <div className="text-[9px] uppercase text-[#71717a] mb-0.5">Delta to Target</div>
          <div className="text-xs font-mono" style={{ color: color }}>{delta}</div>
        </div>
      </div>

      <div className="flex-1"></div>

      {/* Hover Reveal: Interpretation & Action */}
      <div className="text-xs text-[#a1a1aa] leading-relaxed mb-3">
        <span className="text-white font-medium">Intel: </span> {interpretation}
      </div>
      
      <div className="text-xs leading-relaxed bg-[#0a0a0c] p-2 rounded border border-[#27272a] mt-auto">
        <span className="text-[#06b6d4] font-medium flex items-center gap-1 mb-1"><ChevronRight size={12} /> Directive</span> 
        {action}
      </div>

    </div>
  );
}
