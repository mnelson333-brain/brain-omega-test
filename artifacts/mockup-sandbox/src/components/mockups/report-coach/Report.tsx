import React from "react";
import { ArrowRight, CheckCircle2, ChevronRight, Activity, Zap, ShieldAlert, ArrowUpRight, Check } from "lucide-react";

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
    <div className="min-h-screen bg-[#FDFDFD] text-[#1A1A1A] font-sans selection:bg-[#FF4D00] selection:text-white pb-24">
      <style dangerouslySetInnerHTML={{__html: `
        @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap');
        
        .font-jakarta {
          font-family: 'Plus Jakarta Sans', sans-serif;
        }
      `}} />
      
      {/* HEADER */}
      <header className="px-6 py-8 md:px-12 lg:px-24 border-b border-gray-100 bg-white sticky top-0 z-50 flex flex-col md:flex-row md:items-center justify-between gap-4 font-jakarta">
        <div>
          <div className="text-sm font-semibold tracking-wider text-gray-400 uppercase mb-1">Helix Lipid Labs</div>
          <h1 className="text-2xl font-extrabold tracking-tight">Brain Omega Report</h1>
        </div>
        <div className="flex items-center gap-6 text-sm">
          <div>
            <span className="text-gray-500 block text-xs uppercase font-bold tracking-wider">Patient</span>
            <span className="font-semibold">Sarah Mitchell</span>
          </div>
          <div>
            <span className="text-gray-500 block text-xs uppercase font-bold tracking-wider">Collected</span>
            <span className="font-semibold">April 22, 2026</span>
          </div>
          <div className="px-4 py-2 bg-gray-100 rounded-full font-bold text-gray-700">
            ID: HLL-8392-AX
          </div>
        </div>
      </header>

      <main className="max-w-[1280px] mx-auto px-6 md:px-12 lg:px-24 pt-16 font-jakarta">

        {/* ===== Brain Omega Score ===== */}
        <section className="mb-24">
          <div className="bg-white rounded-3xl border border-gray-100 shadow-xl shadow-gray-200/40 p-8 md:p-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
              <div className="lg:col-span-4 lg:border-r lg:border-gray-100 lg:pr-10">
                <div className="text-xs font-bold tracking-wider text-gray-400 uppercase mb-4">Your Brain Omega Score</div>
                <div className="font-extrabold leading-[0.8] text-[#FF4D00] text-[6rem] md:text-[8rem] tracking-tight">
                  64<span className="font-bold text-2xl md:text-3xl text-gray-400 align-top ml-1">/100</span>
                </div>
                <div className="flex flex-wrap items-center gap-3 mt-6">
                  <span className="inline-flex items-center gap-2 px-3 py-1 bg-amber-100 text-amber-800 rounded-full text-sm font-bold tracking-wide">Tier: Fair</span>
                  <span className="text-xs uppercase tracking-wider font-bold text-green-600">▲ 25 pts since first test</span>
                </div>
              </div>
              <div className="lg:col-span-8">
                <h3 className="text-3xl md:text-4xl font-extrabold leading-tight tracking-tight mb-4">Good Start — Meaningful Room to Improve</h3>
                <p className="text-xl text-gray-600 leading-relaxed font-medium mb-8">
                  A single 0–100 measure that combines seven fatty-acid markers into one picture of how well your profile supports your brain. You're on the right track, but significant gaps remain — focus on your lowest-scoring components, then retest in 3–4 months.
                </p>
                <div className="mb-2">
                  <div className="relative h-4 w-full rounded-full bg-gray-100 overflow-hidden">
                    <div className="h-full rounded-full" style={{ width: "64%", background: "linear-gradient(90deg, #FF8A4D, #FF4D00)" }} />
                  </div>
                  <div className="relative h-4">
                    <div className="absolute -translate-x-1/2 w-1 h-4 bg-gray-900 rounded-sm" style={{ left: "64%" }} />
                  </div>
                </div>
                <div className="flex justify-between text-[10px] uppercase tracking-wider text-gray-400 font-bold">
                  {bosTiers.map((t) => (
                    <span key={t} className={t === "Fair" ? "text-[#FF4D00]" : ""}>{t}</span>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-12 pt-10 border-t border-gray-100">
              <div className="text-xs font-bold tracking-wider text-gray-400 uppercase mb-6">
                The Seven Components <span className="normal-case tracking-normal text-gray-400">— weighted contribution to your score</span>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-4">
                {bosComponents.map((c) => (
                  <div key={c.name} className="flex items-center gap-4 border-b border-gray-100 pb-3">
                    <div className="w-36 shrink-0">
                      <span className="text-base font-bold block leading-tight">{c.name}</span>
                      <span className="text-[10px] uppercase tracking-wider text-gray-400 font-bold">Weight {c.weight}</span>
                    </div>
                    <div className="flex-1 h-2 rounded-full bg-gray-100 overflow-hidden">
                      <div className="h-full rounded-full" style={{ width: c.score + "%", backgroundColor: "#FF4D00" }} />
                    </div>
                    <div className="w-14 text-right text-lg font-extrabold text-[#FF4D00]">{c.value}</div>
                    <div className="w-10 text-right text-sm font-bold text-gray-500">{c.score}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* HERO VERDICT & ACTIONS */}
        <section className="mb-24">
          <div className="mb-12 max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-amber-100 text-amber-800 rounded-full text-sm font-bold tracking-wide mb-6">
              <Activity size={16} /> Action Required
            </div>
            <h2 className="text-5xl font-extrabold leading-tight tracking-tight mb-6">
              You're at a turning point, Sarah. Let's optimize.
            </h2>
            <p className="text-xl text-gray-600 leading-relaxed font-medium">
              Your overall Omega-3 Index is <span className="text-black font-bold">5.2%</span>. You're in the intermediate zone—not in danger, but leaving cognitive benefits on the table. Here is your personalized playbook to reach the 8% optimal target.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Action 1 */}
            <div className="bg-[#FF4D00] text-white rounded-3xl p-8 shadow-xl shadow-orange-500/20 transform transition hover:-translate-y-1">
              <div className="text-orange-200 text-sm font-bold tracking-wider uppercase mb-8 flex justify-between items-center">
                Action 1 <Zap size={18} />
              </div>
              <h3 className="text-2xl font-bold mb-4">Add 2g of EPA+DHA daily</h3>
              <p className="text-orange-100 mb-8 font-medium">
                Your current EPA (1.1%) and DHA (3.1%) are adequate, but to push your overall index past 8%, you need a sustained increase in intake.
              </p>
              <div className="bg-white/10 rounded-2xl p-4 flex items-start gap-3">
                <CheckCircle2 className="text-white shrink-0 mt-0.5" size={20} />
                <span className="text-sm font-medium">Take a high-quality algae or fish oil supplement with breakfast.</span>
              </div>
            </div>

            {/* Action 2 */}
            <div className="bg-gray-900 text-white rounded-3xl p-8 shadow-xl transform transition hover:-translate-y-1">
              <div className="text-gray-400 text-sm font-bold tracking-wider uppercase mb-8 flex justify-between items-center">
                Action 2 <ShieldAlert size={18} />
              </div>
              <h3 className="text-2xl font-bold mb-4">Cut industrial seed oils</h3>
              <p className="text-gray-300 mb-8 font-medium">
                Your Omega-3 to Omega-6 ratio is 0.17 (suboptimal). You have too much inflammatory Omega-6 competing with your healthy fats.
              </p>
              <div className="bg-white/10 rounded-2xl p-4 flex items-start gap-3">
                <CheckCircle2 className="text-white shrink-0 mt-0.5" size={20} />
                <span className="text-sm font-medium">Swap soybean, corn, and sunflower oils for extra virgin olive oil or avocado oil.</span>
              </div>
            </div>

            {/* Action 3 */}
            <div className="bg-gray-100 rounded-3xl p-8 relative overflow-hidden transform transition hover:-translate-y-1">
              <div className="text-gray-500 text-sm font-bold tracking-wider uppercase mb-8 flex justify-between items-center">
                Action 3 <ArrowUpRight size={18} />
              </div>
              <h3 className="text-2xl font-bold mb-4">Retest in 90 days</h3>
              <p className="text-gray-600 mb-8 font-medium">
                Red blood cells turn over every 120 days. A 90-day retest will accurately show if your new regimen is changing your cellular composition.
              </p>
              <button className="w-full bg-black text-white rounded-2xl py-4 font-bold hover:bg-gray-800 transition flex items-center justify-center gap-2">
                Schedule Retest <ChevronRight size={18} />
              </button>
            </div>
          </div>
        </section>

        {/* EVIDENCE SECTION */}
        <section className="mb-24">
          <div className="flex items-end justify-between mb-12">
            <div>
              <h2 className="text-3xl font-extrabold mb-4">The Evidence</h2>
              <p className="text-gray-600 font-medium max-w-2xl">
                Here is exactly why we recommended the actions above. 4 of your 6 markers are in acceptable ranges, but we're aiming for optimal.
              </p>
            </div>
            <div className="hidden md:flex items-center gap-2 bg-green-50 text-green-700 px-4 py-2 rounded-full font-bold text-sm">
              <Check size={16} /> 4 / 6 in healthy range
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-12 gap-y-16">
            
            {/* Marker 1 */}
            <div className="group">
              <div className="flex justify-between items-start mb-2">
                <div>
                  <h4 className="text-xl font-bold flex items-center gap-2">
                    Omega-3 Index 
                    <span className="text-xs px-2 py-1 bg-orange-100 text-orange-700 rounded-full font-bold tracking-wider uppercase">Informs Action 1</span>
                  </h4>
                  <p className="text-sm text-gray-500 font-medium">% of EPA+DHA in red blood cells</p>
                </div>
                <div className="text-3xl font-extrabold text-orange-500">5.2%</div>
              </div>
              
              {/* Custom Viz */}
              <div className="relative h-4 w-full bg-gray-100 rounded-full my-6 flex overflow-hidden">
                <div className="h-full bg-red-100 w-[20%]" />
                <div className="h-full bg-orange-200 w-[30%]" />
                <div className="h-full bg-green-100 w-[50%]" />
                
                {/* Pin */}
                <div className="absolute top-1/2 -translate-y-1/2 w-4 h-8 bg-[#FF4D00] rounded-sm shadow-md" style={{ left: '35%' }} />
              </div>
              <div className="flex justify-between text-xs font-bold text-gray-400 mb-4">
                <span>&lt;4% High Risk</span>
                <span>4-8% Intermediate</span>
                <span>&gt;8% Optimal</span>
              </div>

              <p className="text-gray-700 text-sm leading-relaxed mb-4">
                This is your master score. At 5.2%, you're in the intermediate zone. Your cells have a fair amount of protective fats, but increasing this past 8% is strongly linked to slower cognitive aging and cardiovascular protection.
              </p>
              <div className="bg-gray-50 p-4 rounded-xl border border-gray-100">
                <p className="text-sm font-semibold text-gray-900"><span className="text-gray-500">Coach's tip:</span> Consistency is key. A single large dose of fish once a week won't move this as effectively as daily supplementation.</p>
              </div>
            </div>

            {/* Marker 2 */}
            <div className="group">
              <div className="flex justify-between items-start mb-2">
                <div>
                  <h4 className="text-xl font-bold flex items-center gap-2">
                    DHA
                  </h4>
                  <p className="text-sm text-gray-500 font-medium">Docosahexaenoic Acid (% of total)</p>
                </div>
                <div className="text-3xl font-extrabold text-gray-900">3.1%</div>
              </div>
              
              {/* Custom Viz */}
              <div className="relative h-4 w-full bg-gray-100 rounded-full my-6 flex overflow-hidden">
                <div className="h-full bg-red-100 w-[25%]" />
                <div className="h-full bg-green-200 w-[30%]" />
                <div className="h-full bg-green-100 w-[45%]" />
                
                {/* Pin */}
                <div className="absolute top-1/2 -translate-y-1/2 w-4 h-8 bg-black rounded-sm shadow-md" style={{ left: '33%' }} />
              </div>
              <div className="flex justify-between text-xs font-bold text-gray-400 mb-4">
                <span>&lt;2.7% Low</span>
                <span>2.7-4.5% Adequate</span>
                <span>&gt;4.5% Optimal</span>
              </div>

              <p className="text-gray-700 text-sm leading-relaxed mb-4">
                DHA makes up over 90% of the omega-3s in your brain. At 3.1%, you have an adequate baseline, supporting basic neurological function and memory consolidation, but there's room to build a stronger reserve.
              </p>
              <div className="bg-gray-50 p-4 rounded-xl border border-gray-100">
                <p className="text-sm font-semibold text-gray-900"><span className="text-gray-500">Coach's tip:</span> If supplementing, ensure your formula has at least 500mg of DHA specifically.</p>
              </div>
            </div>

            {/* Marker 3 */}
            <div className="group">
              <div className="flex justify-between items-start mb-2">
                <div>
                  <h4 className="text-xl font-bold flex items-center gap-2">
                    EPA
                  </h4>
                  <p className="text-sm text-gray-500 font-medium">Eicosapentaenoic Acid (% of total)</p>
                </div>
                <div className="text-3xl font-extrabold text-gray-900">1.1%</div>
              </div>
              
              {/* Custom Viz */}
              <div className="relative h-4 w-full bg-gray-100 rounded-full my-6 flex overflow-hidden">
                <div className="h-full bg-red-100 w-[20%]" />
                <div className="h-full bg-green-200 w-[40%]" />
                <div className="h-full bg-green-100 w-[40%]" />
                
                {/* Pin */}
                <div className="absolute top-1/2 -translate-y-1/2 w-4 h-8 bg-black rounded-sm shadow-md" style={{ left: '45%' }} />
              </div>
              <div className="flex justify-between text-xs font-bold text-gray-400 mb-4">
                <span>&lt;0.5% Low</span>
                <span>0.5-1.5% Adequate</span>
                <span>&gt;1.5% Optimal</span>
              </div>

              <p className="text-gray-700 text-sm leading-relaxed mb-4">
                EPA is your primary anti-inflammatory omega-3. At 1.1%, you are doing a fair job keeping baseline inflammation in check, which is crucial for mood stability and joint health.
              </p>
              <div className="bg-gray-50 p-4 rounded-xl border border-gray-100">
                <p className="text-sm font-semibold text-gray-900"><span className="text-gray-500">Coach's tip:</span> Wild-caught salmon is one of the most bioavailable sources of EPA. Aim for 2 servings a week.</p>
              </div>
            </div>

            {/* Marker 4 */}
            <div className="group">
              <div className="flex justify-between items-start mb-2">
                <div>
                  <h4 className="text-xl font-bold flex items-center gap-2">
                    AA/EPA Ratio
                  </h4>
                  <p className="text-sm text-gray-500 font-medium">Arachidonic Acid to EPA</p>
                </div>
                <div className="text-3xl font-extrabold text-gray-900">8.4</div>
              </div>
              
              {/* Custom Viz */}
              <div className="relative h-4 w-full bg-gray-100 rounded-full my-6 flex overflow-hidden flex-row-reverse">
                <div className="h-full bg-red-100 w-[40%]" />
                <div className="h-full bg-green-200 w-[40%]" />
                <div className="h-full bg-green-100 w-[20%]" />
                
                {/* Pin */}
                <div className="absolute top-1/2 -translate-y-1/2 w-4 h-8 bg-black rounded-sm shadow-md" style={{ right: '55%' }} />
              </div>
              <div className="flex justify-between text-xs font-bold text-gray-400 mb-4">
                <span>&gt;15 High</span>
                <span>3-15 Moderate</span>
                <span>1.5-3 Optimal</span>
              </div>

              <p className="text-gray-700 text-sm leading-relaxed mb-4">
                This measures cellular inflammation (AA is pro-inflammatory, EPA is anti-inflammatory). At 8.4, you have moderate, manageable inflammation. It's not a red flag, but lowering it will help recovery and systemic health.
              </p>
              <div className="bg-gray-50 p-4 rounded-xl border border-gray-100">
                <p className="text-sm font-semibold text-gray-900"><span className="text-gray-500">Coach's tip:</span> You can lower this ratio by increasing EPA, decreasing AA (found in grain-fed meats), or ideally both.</p>
              </div>
            </div>

            {/* Marker 5 */}
            <div className="group">
              <div className="flex justify-between items-start mb-2">
                <div>
                  <h4 className="text-xl font-bold flex items-center gap-2">
                    Omega-3 / 6 Ratio
                    <span className="text-xs px-2 py-1 bg-gray-200 text-gray-800 rounded-full font-bold tracking-wider uppercase">Informs Action 2</span>
                  </h4>
                  <p className="text-sm text-gray-500 font-medium">Overall fat balance</p>
                </div>
                <div className="text-3xl font-extrabold text-orange-500">0.17</div>
              </div>
              
              {/* Custom Viz */}
              <div className="relative h-4 w-full bg-gray-100 rounded-full my-6 flex overflow-hidden">
                <div className="h-full bg-red-100 w-[30%]" />
                <div className="h-full bg-orange-200 w-[20%]" />
                <div className="h-full bg-green-100 w-[50%]" />
                
                {/* Pin */}
                <div className="absolute top-1/2 -translate-y-1/2 w-4 h-8 bg-[#FF4D00] rounded-sm shadow-md" style={{ left: '20%' }} />
              </div>
              <div className="flex justify-between text-xs font-bold text-gray-400 mb-4">
                <span>&lt;0.2 Poor</span>
                <span>0.2-0.25 Accept</span>
                <span>&gt;0.25 Optimal</span>
              </div>

              <p className="text-gray-700 text-sm leading-relaxed mb-4">
                Your ratio is 1:6, meaning for every 1 part Omega-3, you have 6 parts Omega-6. This is suboptimal. Modern diets skew heavily toward Omega-6, which outcompetes Omega-3 for absorption in your cells.
              </p>
              <div className="bg-gray-50 p-4 rounded-xl border border-gray-100">
                <p className="text-sm font-semibold text-gray-900"><span className="text-gray-500">Coach's tip:</span> Ruthlessly cut out seed oils (soybean, corn) in dressings and packaged foods to fix this ratio quickly.</p>
              </div>
            </div>

            {/* Marker 6 */}
            <div className="group">
              <div className="flex justify-between items-start mb-2">
                <div>
                  <h4 className="text-xl font-bold flex items-center gap-2">
                    Oleic Acid
                  </h4>
                  <p className="text-sm text-gray-500 font-medium">% of total fatty acids</p>
                </div>
                <div className="text-3xl font-extrabold text-gray-900">22%</div>
              </div>
              
              {/* Custom Viz */}
              <div className="relative h-4 w-full bg-gray-100 rounded-full my-6 flex overflow-hidden">
                <div className="h-full bg-gray-200 w-[20%]" />
                <div className="h-full bg-green-200 w-[40%]" />
                <div className="h-full bg-green-100 w-[40%]" />
                
                {/* Pin */}
                <div className="absolute top-1/2 -translate-y-1/2 w-4 h-8 bg-black rounded-sm shadow-md" style={{ left: '45%' }} />
              </div>
              <div className="flex justify-between text-xs font-bold text-gray-400 mb-4">
                <span>&lt;15% Low</span>
                <span>15-25% Adequate</span>
                <span>&gt;25% High</span>
              </div>

              <p className="text-gray-700 text-sm leading-relaxed mb-4">
                Oleic acid is a healthy monounsaturated fat (Omega-9) famous in the Mediterranean diet. At 22%, you have a strong, adequate level supporting cardiovascular health and metabolic flexibility.
              </p>
              <div className="bg-gray-50 p-4 rounded-xl border border-gray-100">
                <p className="text-sm font-semibold text-gray-900"><span className="text-gray-500">Coach's tip:</span> Keep doing what you're doing. Olive oil, avocados, and certain nuts are maintaining this healthy level.</p>
              </div>
            </div>

          </div>
        </section>

        {/* RESULTS OVER TIME */}
        <section className="mb-24">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm font-bold tracking-wide mb-6">
                <ArrowUpRight size={16} /> Results Over Time
              </div>
              <h2 className="text-3xl font-extrabold mb-4 tracking-tight">Eighteen months of progress, Sarah.</h2>
              <p className="text-gray-600 font-medium max-w-2xl">
                Four tests tracked across every analyte since your baseline. Every single marker is trending in the right direction.
              </p>
            </div>
            <div className="flex flex-col items-start md:items-end gap-3 shrink-0">
              <div className="flex gap-3 text-xs uppercase tracking-wider font-bold text-gray-400">
                {trendTimeline.map((t) => (
                  <span key={t} className={t === trendTimeline[trendTimeline.length - 1] ? "text-[#FF4D00]" : ""}>{t}</span>
                ))}
              </div>
              <div className="flex gap-4 text-[10px] uppercase tracking-wider font-bold text-gray-400">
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
                <div key={a.name} className="bg-white rounded-3xl border border-gray-100 shadow-xl shadow-gray-200/40 p-6">
                  <div className="flex justify-between items-start mb-1">
                    <h4 className="text-lg font-bold leading-tight pr-2">{a.name}</h4>
                    <div className="text-2xl font-extrabold text-[#FF4D00] whitespace-nowrap">{a.prefix}{last}{a.suffix}</div>
                  </div>
                  <div className="mb-4">
                    <span className="inline-flex items-center gap-1 text-xs uppercase tracking-wider font-bold text-green-600">
                      <ArrowUpRight size={14} /> {magnitude} improvement
                    </span>
                  </div>
                  <CoachTrendSparkline values={a.values} range={a.range} idKey={a.name} />
                  <div className="flex justify-between text-[10px] uppercase tracking-wider text-gray-400 font-bold mt-2">
                    <span>{a.prefix}{first}{a.suffix} · {trendTimeline[0]}</span>
                    <span>{trendTimeline[trendTimeline.length - 1]}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* IMAGE BREAK */}
        <section className="mb-24 rounded-3xl overflow-hidden relative h-[400px]">
          <img src="/__mockup/images/salmon-dish.png" alt="Healthy salmon dish" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent flex items-end p-12">
            <div>
              <h3 className="text-white text-3xl font-bold mb-2">Fuel your focus.</h3>
              <p className="text-gray-300 font-medium text-lg">Real food is the foundation. Supplements are the edge.</p>
            </div>
          </div>
        </section>

      </main>

      {/* FOOTER */}
      <footer className="border-t border-gray-200 bg-gray-50 pt-16 pb-12 font-jakarta">
        <div className="max-w-[1280px] mx-auto px-6 md:px-12 lg:px-24 flex flex-col md:flex-row justify-between items-start gap-8">
          <div>
            <div className="text-xl font-extrabold mb-4">Helix Lipid Labs</div>
            <p className="text-sm text-gray-500 max-w-sm">
              This report is for educational and informational purposes only and does not constitute medical advice. Consult your healthcare provider before beginning any supplementation protocol.
            </p>
          </div>
          <div className="text-sm font-medium text-gray-400 text-right">
            Report ID: HLL-8392-AX <br/>
            Processed at CLIA Facility #9283-A
          </div>
        </div>
      </footer>
    </div>
  );
}

function CoachTrendSparkline({ values, range, idKey }: { values: number[]; range?: { min: number; max: number; stops: [number, string][] }; idKey?: string }) {
  const w = 240, h = 60, pad = 8;
  const domMin = range ? range.min : Math.min(...values);
  const domMax = range ? range.max : Math.max(...values);
  const span = domMax - domMin || 1;
  const pts = values.map((v, i) => ({
    x: pad + (i / (values.length - 1)) * (w - pad * 2),
    y: h - pad - ((v - domMin) / span) * (h - pad * 2),
  }));
  const line = pts.map((p, i) => `${i === 0 ? "M" : "L"}${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(" ");
  const stroke = "#FF4D00";
  const gid = `trendgrad-coach-${(idKey || "x").replace(/[^a-zA-Z0-9]/g, "")}`;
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
        return <circle key={i} cx={p.x} cy={p.y} r={isLast ? 4 : 2.5} fill={isLast ? stroke : "#FFFFFF"} stroke={stroke} strokeWidth={1.5} vectorEffect="non-scaling-stroke" />;
      })}
    </svg>
  );
}
