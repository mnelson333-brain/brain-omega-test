import React from 'react';
import { FileText, ArrowRight, Activity, Beaker } from 'lucide-react';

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
    <div className="min-h-screen bg-[#f7f5f0] text-[#2c2b28] font-serif selection:bg-[#d5d0c4] pb-32">
      <style dangerouslySetInnerHTML={{__html: `
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;1,400;1,500&family=Plus+Jakarta+Sans:wght@400;500;600&display=swap');
        
        .font-serif { font-family: 'Cormorant Garamond', serif; }
        .font-sans { font-family: 'Plus Jakarta Sans', sans-serif; }
        
        .drop-cap::first-letter {
          font-size: 4rem;
          line-height: 0.8;
          float: left;
          margin-right: 0.15em;
          margin-top: -0.05em;
          color: #5c6a5e;
          font-weight: 500;
        }
      `}} />

      {/* Top Border / Header */}
      <div className="w-full border-b border-[#e2dfd6] bg-[#fdfcfb]">
        <div className="max-w-3xl mx-auto px-6 py-8 flex justify-between items-end">
          <div>
            <h1 className="font-sans text-[10px] tracking-widest uppercase text-[#8b8882] mb-1">Confidential Results</h1>
            <div className="font-serif text-2xl tracking-wide text-[#2c2b28]">Brain Omega Test</div>
          </div>
          <div className="text-right font-sans text-xs text-[#8b8882] space-y-1">
            <p><span className="font-medium text-[#5c6a5e]">Sarah Mitchell</span> • HLL-8392-AX</p>
            <p>Collected: April 22, 2026</p>
            <p>Processed by: Helix Lipid Labs</p>
          </div>
        </div>
      </div>

      <main className="max-w-2xl mx-auto px-6 pt-20">
        {/* ===== Brain Omega Score ===== */}
        <section className="mb-24">
          <p className="font-sans text-[10px] tracking-widest uppercase text-[#8b8882] mb-6">Your Brain Omega Score</p>

          <div className="flex flex-col sm:flex-row sm:items-end gap-6 mb-8">
            <div className="font-serif leading-[0.8] text-[#5c6a5e] text-[7rem] sm:text-[8rem]">
              64<span className="font-sans font-medium text-2xl text-[#8b8882] align-top ml-1">/100</span>
            </div>
            <div className="pb-3">
              <div className="flex flex-wrap items-center gap-3">
                <span className="font-sans text-[10px] tracking-widest uppercase px-3 py-1.5 bg-[#7a8b7c] text-[#fdfcfb]">Tier: Fair</span>
                <span className="font-sans text-[10px] tracking-widest uppercase text-[#7a8b7c]">▲ 25 pts since first test</span>
              </div>
              <h2 className="font-serif text-2xl sm:text-3xl italic text-[#2c2b28] mt-3 leading-snug">Good Start — Meaningful Room to Improve</h2>
            </div>
          </div>

          <p className="font-serif text-xl text-[#2c2b28] leading-relaxed mb-10">
            A single 0–100 measure that combines seven fatty-acid markers into one picture of how well your profile supports your brain. You're on the right track, but significant gaps remain — focus on your lowest-scoring components, then retest in 3–4 months.
          </p>

          {/* Gauge */}
          <div className="mb-3">
            <div className="relative h-[6px] w-full bg-[#e2dfd6] overflow-hidden">
              <div className="h-full" style={{ width: "64%", background: "linear-gradient(90deg, #a3b0a4, #7a8b7c, #5c6a5e)" }} />
            </div>
            <div className="relative h-4">
              <div className="absolute -translate-x-1/2 w-[1px] h-4 bg-[#2c2b28]" style={{ left: "64%" }} />
            </div>
          </div>
          <div className="flex justify-between font-sans text-[10px] tracking-wider uppercase text-[#8b8882] mb-16">
            {bosTiers.map((t) => (
              <span key={t} className={t === "Fair" ? "text-[#5c6a5e] font-semibold" : ""}>{t}</span>
            ))}
          </div>

          {/* Seven components */}
          <div className="bg-[#fdfcfb] border border-[#e2dfd6] shadow-sm p-8">
            <h3 className="font-sans text-[10px] tracking-widest uppercase text-[#8b8882] mb-8">The Seven Components — weighted contribution</h3>
            <div className="space-y-5">
              {bosComponents.map((c) => (
                <div key={c.name} className="flex items-center gap-4 border-b border-[#e2dfd6] pb-4 last:border-b-0 last:pb-0">
                  <div className="w-40 shrink-0">
                    <span className="font-serif text-lg text-[#2c2b28] block leading-tight">{c.name}</span>
                    <span className="font-sans text-[10px] tracking-wider uppercase text-[#8b8882]">Weight {c.weight}</span>
                  </div>
                  <div className="flex-1 h-1.5 bg-[#e2dfd6] overflow-hidden">
                    <div className="h-full bg-[#7a8b7c]" style={{ width: c.score + "%" }} />
                  </div>
                  <div className="w-16 text-right font-serif text-xl text-[#5c6a5e]">{c.value}</div>
                  <div className="w-8 text-right font-sans text-xs text-[#8b8882]">{c.score}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Divider */}
        <div className="flex justify-center mb-24 opacity-30">
          <div className="w-16 border-t border-[#2c2b28]"></div>
        </div>

        {/* Editorial Opening */}
        <section className="mb-24">
          <p className="font-serif text-2xl text-[#5c6a5e] mb-8 italic">Dear Sarah,</p>
          <div className="prose prose-lg text-[#2c2b28] font-serif leading-relaxed space-y-6 text-xl">
            <p className="drop-cap">
              We have finished analyzing your blood-spot sample, looking closely at the fatty acid composition of your red blood cell membranes. These microscopic structures are the gatekeepers of your cognitive longevity and cardiovascular health. What we found is a foundation that is fundamentally stable, but one that presents a clear and actionable opportunity for optimization.
            </p>
            <p>
              Your overarching Omega-3 Index sits precisely in the intermediate zone. You are absorbing enough protective fats to avoid acute deficiency, but you have not yet reached the optimal cardioprotective threshold that we want to see for robust long-term health. The following pages detail exactly what this means and, more importantly, how we can gently steer these numbers toward their ideal state.
            </p>
          </div>
        </section>

        {/* Divider */}
        <div className="flex justify-center mb-24 opacity-30">
          <div className="w-16 border-t border-[#2c2b28]"></div>
        </div>

        {/* Markers */}
        <div className="space-y-24">
          
          <MarkerSection 
            title="The Omega-3 Index"
            description="The definitive measure of EPA and DHA in your red blood cell membranes, representing your long-term omega-3 status."
            value="5.2"
            unit="%"
            zones={[
              { label: 'High Risk', min: 0, max: 4, width: '25%' },
              { label: 'Intermediate', min: 4, max: 8, width: '25%' },
              { label: 'Optimal', min: 8, max: 16, width: '50%' }
            ]}
            position={32.5}
            interpretation="At 5.2%, your index falls into the intermediate range. You are currently positioned above the high-risk threshold, which is commendable. However, reaching an index above 8% is strongly associated with enhanced cardiovascular protection and cognitive resilience."
            tip="Consider this an invitation to incrementally increase your intake of marine-based omega-3s, aiming to bridge the gap toward the 8% target."
          />

          <MarkerSection 
            title="Docosahexaenoic Acid (DHA)"
            description="The most abundant omega-3 fatty acid in the brain, critical for maintaining neuronal membrane fluidity and cognitive function."
            value="3.1"
            unit="%"
            zones={[
              { label: 'Low', min: 0, max: 2.7, width: '30%' },
              { label: 'Adequate', min: 2.7, max: 4.5, width: '20%' },
              { label: 'Optimal', min: 4.5, max: 9, width: '50%' }
            ]}
            position={34}
            interpretation="Your DHA level is adequate, meaning your brain is currently receiving the essential structural components it requires. Yet, in the pursuit of cognitive longevity, 'adequate' leaves room for meaningful enhancement."
            tip="Focusing specifically on DHA-rich sources, such as cold-water fatty fish or targeted algal oil, can elevate this marker into the optimal tier."
          />

          <MarkerSection 
            title="Eicosapentaenoic Acid (EPA)"
            description="A powerful regulatory fatty acid that plays a central role in modulating cellular inflammation and supporting mood."
            value="1.1"
            unit="%"
            zones={[
              { label: 'Low', min: 0, max: 0.5, width: '15%' },
              { label: 'Adequate', min: 0.5, max: 1.5, width: '30%' },
              { label: 'Optimal', min: 1.5, max: 3.5, width: '55%' }
            ]}
            position={33}
            interpretation="Similar to your DHA, your EPA level sits comfortably within the adequate range. This suggests your body has a reasonable baseline capacity to manage inflammatory responses, though pushing this above 1.5% would offer more robust systemic support."
            tip="A balanced EPA/DHA supplement could serve as a reliable tool to gently elevate this specific fraction of your lipid profile."
          />

          <MarkerSection 
            title="AA to EPA Ratio"
            description="The balance between arachidonic acid (a pro-inflammatory omega-6) and EPA (an anti-inflammatory omega-3). It acts as a barometer for cellular inflammation."
            value="8.4"
            unit="ratio"
            zones={[
              { label: 'Optimal', min: 1.5, max: 3, width: '15%' },
              { label: 'Moderate', min: 3, max: 15, width: '60%' },
              { label: 'High', min: 15, max: 25, width: '25%' }
            ]}
            position={45}
            interpretation="Your ratio of 8.4 indicates a moderate level of cellular inflammation. It is a very typical result for a modern diet, but it tilts slightly more toward inflammation than we prefer for long-term health."
            tip="Reducing intake of processed seed oils while simultaneously increasing EPA will naturally bring this delicate ratio back into an optimal balance."
          />

          <MarkerSection 
            title="Omega-3 to Omega-6 Ratio"
            description="A broader look at your overall dietary fat balance. Historically, human diets featured a nearly 1:1 ratio, but modern diets heavily favor omega-6s."
            value="0.17"
            unit="(1:6)"
            zones={[
              { label: 'Poor', min: 0, max: 0.2, width: '40%' },
              { label: 'Acceptable', min: 0.2, max: 0.25, width: '10%' },
              { label: 'Optimal', min: 0.25, max: 0.5, width: '50%' }
            ]}
            position={34}
            interpretation="This result is currently suboptimal. A ratio of 1:6 reflects a systemic imbalance, meaning omega-6 fatty acids are disproportionately occupying space in your cell membranes that should ideally belong to omega-3s."
            tip="This is often remedied not just by adding omega-3s, but by consciously minimizing hidden omega-6s found in packaged foods and restaurant meals."
          />

          <MarkerSection 
            title="Oleic Acid"
            description="A heart-healthy monounsaturated fat, most famously found in olive oil, known for supporting cardiovascular and metabolic health."
            value="22"
            unit="%"
            zones={[
              { label: 'Low', min: 0, max: 15, width: '25%' },
              { label: 'Adequate', min: 15, max: 25, width: '25%' },
              { label: 'High', min: 25, max: 60, width: '50%' }
            ]}
            position={42.5}
            interpretation="Your oleic acid levels are splendidly adequate. This suggests that healthy monounsaturated fats are already a meaningful part of your dietary landscape, providing a strong foundation for your cardiovascular system."
            tip="Continue your current habits regarding olive oil, avocados, or certain nuts—they are serving you well."
          />

        </div>

        {/* Divider */}
        <div className="flex justify-center my-24 opacity-30">
          <div className="w-16 border-t border-[#2c2b28]"></div>
        </div>

        {/* ===== Results Over Time ===== */}
        <section className="mb-8">
          <p className="font-sans text-[10px] tracking-widest uppercase text-[#8b8882] mb-4">Results Over Time</p>
          <h2 className="font-serif text-3xl text-[#2c2b28] mb-3">Eighteen Months of Progress</h2>
          <p className="font-serif text-lg text-[#5a5852] italic mb-8">Four tests, tracked across every analyte since your baseline. Each marker is quietly moving in the right direction.</p>

          <div className="flex flex-wrap gap-x-4 gap-y-2 mb-4 font-sans text-[10px] tracking-widest uppercase text-[#8b8882]">
            {trendTimeline.map((t) => (
              <span key={t} className={t === trendTimeline[trendTimeline.length - 1] ? "text-[#5c6a5e] font-semibold" : ""}>{t}</span>
            ))}
          </div>

          <div className="flex flex-wrap gap-x-4 gap-y-2 mb-10 font-sans text-[10px] tracking-widest uppercase text-[#8b8882]">
            <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full" style={{ background: trendTone.poor }}></span>Needs work</span>
            <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full" style={{ background: trendTone.fair }}></span>Fair</span>
            <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full" style={{ background: trendTone.good }}></span>Optimal</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {trendAnalytes.map((a) => {
              const first = a.values[0];
              const last = a.values[a.values.length - 1];
              const magnitude = Math.abs(last - first).toFixed(1);
              return (
                <div key={a.name} className="bg-[#fdfcfb] border border-[#e2dfd6] shadow-sm p-6">
                  <div className="flex justify-between items-baseline mb-1">
                    <h3 className="font-serif text-xl text-[#2c2b28] leading-tight pr-3">{a.name}</h3>
                    <span className="font-serif text-2xl text-[#5c6a5e] whitespace-nowrap">{a.prefix}{last}{a.suffix}</span>
                  </div>
                  <div className="font-sans text-[10px] tracking-wider uppercase text-[#7a8b7c] font-semibold mb-4">
                    {a.dir === "up" ? "▲" : "▼"} {magnitude} improvement
                  </div>
                  <StorytellerTrendSparkline values={a.values} range={a.range} idKey={a.name} />
                  <div className="flex justify-between font-sans text-[10px] tracking-wider uppercase text-[#8b8882] mt-3">
                    <span>{a.prefix}{first}{a.suffix} · {trendTimeline[0]}</span>
                    <span>{trendTimeline[trendTimeline.length - 1]}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Synthesis & Next Steps */}
        <section className="mt-32 pt-16 border-t border-[#e2dfd6]">
          <h2 className="font-serif text-3xl text-[#2c2b28] mb-6">Moving Forward</h2>
          <div className="prose prose-lg text-[#2c2b28] font-serif leading-relaxed mb-12">
            <p>
              When we look at your results collectively, a clear narrative emerges. Your foundational habits are sound, as evidenced by your excellent Oleic Acid levels. However, the modern dietary environment has left you slightly deficient in the crucial, marine-derived omega-3s. The moderate AA/EPA ratio and suboptimal Omega-3/Omega-6 balance are quiet signals from your cells asking for a subtle shift in resources.
            </p>
          </div>

          <div className="bg-[#fdfcfb] border border-[#e2dfd6] p-8 space-y-8 shadow-sm">
            <h3 className="font-sans text-sm tracking-widest uppercase text-[#8b8882]">Your Personal Protocol</h3>
            
            <div className="flex gap-6">
              <div className="mt-1 text-[#7a8b7c] font-serif text-xl italic">01</div>
              <div>
                <h4 className="font-serif text-xl text-[#2c2b28] mb-2">Introduce a High-Quality Supplement</h4>
                <p className="font-serif text-[#5a5852] leading-relaxed">To predictably move your Omega-3 Index from 5.2% to above 8%, we recommend a daily supplement providing at least 1000mg of combined EPA and DHA. Look for a triglyceride or phospholipid form for optimal absorption.</p>
              </div>
            </div>

            <div className="flex gap-6">
              <div className="mt-1 text-[#7a8b7c] font-serif text-xl italic">02</div>
              <div>
                <h4 className="font-serif text-xl text-[#2c2b28] mb-2">Embrace Cold-Water Fish</h4>
                <p className="font-serif text-[#5a5852] leading-relaxed">Aim to incorporate wild-caught salmon, sardines, or mackerel into your meals twice a week. These whole-food sources provide omega-3s packaged with critical co-factors that supplements cannot entirely replicate.</p>
              </div>
            </div>

            <div className="flex gap-6">
              <div className="mt-1 text-[#7a8b7c] font-serif text-xl italic">03</div>
              <div>
                <h4 className="font-serif text-xl text-[#2c2b28] mb-2">Audit Your Cooking Oils</h4>
                <p className="font-serif text-[#5a5852] leading-relaxed">To improve your Omega-3 to Omega-6 ratio, gradually phase out industrial seed oils (like soybean, corn, and sunflower oil) in your pantry, replacing them with the extra-virgin olive oil your body already utilizes so well.</p>
              </div>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="mt-32 pt-16 pb-16 flex flex-col items-center text-center">
          <div className="font-serif text-2xl text-[#2c2b28] italic mb-4">In good health,</div>
          <img 
            src="data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyMDAgNjAiPjxwYXRoIGQ9Ik0zMCw0MCBDMjUsMzAgMzUsMTAgNTAsMjAgQzU1LDIzIDYwLDM1IDY1LDI1IEM3MCwxNSA2MCwxMCA2NSwxMCBDNzUsMTAgODUsNDAgOTUsMzUgQzEwNSwzMCAxMTUsMTUgMTI1LDIwIEMxMzUsMjUgMTQ1LDQwIDE1NSwzNSBDMTYwLDMyIDE2NSwyNSAxNzAsMjUiIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzJjMmIyOCIgc3Ryb2tlLXdpZHRoPSIyIiBzdHJva2UtbGluZWNhcD0icm91bmQiIHN0cm9rZS1saW5lam9pbj0icm91bmQiLz48L3N2Zz4=" 
            alt="Signature" 
            className="h-16 mb-6 opacity-80"
          />
          <div className="font-sans text-xs tracking-widest uppercase text-[#8b8882] space-y-1">
            <p>Dr. Eleanor Vance, MD</p>
            <p>Chief Medical Officer, Helix Lipid Labs</p>
          </div>
        </footer>

      </main>
    </div>
  );
}

function StorytellerTrendSparkline({ values, range, idKey }: { values: number[]; range?: { min: number; max: number; stops: [number, string][] }; idKey?: string }) {
  const w = 240, h = 60, pad = 8;
  const domMin = range ? range.min : Math.min(...values);
  const domMax = range ? range.max : Math.max(...values);
  const span = domMax - domMin || 1;
  const pts = values.map((v, i) => ({
    x: pad + (i / (values.length - 1)) * (w - pad * 2),
    y: h - pad - ((v - domMin) / span) * (h - pad * 2),
  }));
  const line = pts.map((p, i) => `${i === 0 ? "M" : "L"}${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(" ");
  const stroke = "#5c6a5e";
  const gid = `trendgrad-storyteller-${(idKey || "x").replace(/[^a-zA-Z0-9]/g, "")}`;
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
      {range && <rect x={0} y={0} width={w} height={h} fill={`url(#${gid})`} opacity={0.22} />}
      <path d={line} fill="none" stroke={stroke} strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
      {pts.map((p, i) => {
        const isLast = i === pts.length - 1;
        return <circle key={i} cx={p.x} cy={p.y} r={isLast ? 4 : 2.5} fill={isLast ? stroke : "#fdfcfb"} stroke={stroke} strokeWidth={1.5} vectorEffect="non-scaling-stroke" />;
      })}
    </svg>
  );
}

function MarkerSection({ title, description, value, unit, zones, position, interpretation, tip }: any) {
  return (
    <div className="group">
      <h2 className="font-serif text-3xl text-[#2c2b28] mb-3">{title}</h2>
      <p className="font-serif text-lg text-[#5a5852] italic mb-8">{description}</p>
      
      {/* Editorial Data Viz */}
      <div className="my-10 px-4 py-8 bg-white border border-[#e2dfd6] shadow-sm relative">
        <div className="flex items-baseline justify-between mb-8">
          <div className="font-sans text-sm tracking-widest uppercase text-[#8b8882]">Measured Value</div>
          <div className="flex items-baseline gap-2">
            <span className="font-serif text-4xl text-[#2c2b28]">{value}</span>
            <span className="font-sans text-sm text-[#8b8882]">{unit}</span>
          </div>
        </div>

        <div className="relative pt-6 pb-2">
          {/* Track */}
          <div className="h-[2px] w-full flex bg-[#e2dfd6]">
            {zones.map((zone: any, i: number) => (
              <div 
                key={i} 
                style={{ width: zone.width }} 
                className={`h-full relative border-r-2 border-white last:border-r-0 ${
                  zone.label.includes('Optimal') ? 'bg-[#7a8b7c]' : 
                  zone.label.includes('High Risk') || zone.label.includes('Poor') ? 'bg-[#8b6a65]' : 'bg-[#d5d0c4]'
                }`}
              />
            ))}
          </div>
          
          {/* Pin */}
          <div 
            className="absolute top-4 -ml-2 flex flex-col items-center"
            style={{ left: `${position}%` }}
          >
            <div className="w-4 h-4 rounded-full bg-[#2c2b28] border-2 border-white shadow-sm shadow-black/10 z-10" />
            <div className="w-[1px] h-6 bg-[#2c2b28] opacity-20 -mt-2" />
          </div>

          {/* Labels */}
          <div className="flex w-full mt-4">
            {zones.map((zone: any, i: number) => (
              <div key={i} style={{ width: zone.width }} className="font-sans text-[10px] tracking-wider uppercase text-[#8b8882] text-center pr-2">
                {zone.label}
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="space-y-6 text-[#2c2b28] font-serif leading-relaxed text-lg">
        <p>{interpretation}</p>
        <div className="flex gap-4 p-6 bg-[#f7f5f0] border-l-2 border-[#7a8b7c]">
          <div className="font-sans text-[10px] tracking-widest uppercase text-[#7a8b7c] mt-1 shrink-0">Recommendation</div>
          <p className="text-[#5a5852] m-0">{tip}</p>
        </div>
      </div>
    </div>
  );
}
