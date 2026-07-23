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
    <div className="report-vivid min-h-screen pb-24 overflow-x-hidden">
      {/* Header */}
      <header className="px-6 py-8 md:px-12 flex justify-between items-center border-b-[8px] border-[var(--brand-red)] bg-white relative z-20">
        <img 
          src="/__mockup/images/brand-bot-logo.png" 
          alt="Brain Omega Test" 
          className="h-8 md:h-10 object-contain"
        />
        <div className="text-right">
          <div className="font-display text-[var(--brand-navy)] text-lg md:text-xl tracking-wider">Patient: Sarah Mitchell</div>
          <div className="text-sm font-semibold text-[var(--brand-slate)] tracking-widest uppercase">ID: HLL-8392-AX</div>
        </div>
      </header>

      {/* Magazine Hero */}
      <div className="relative w-full min-h-[70vh] flex flex-col md:flex-row border-b-4 border-[var(--brand-black)] bg-[var(--brand-navy)]">
        
        {/* Left: Huge typography block */}
        <div className="flex-1 flex flex-col justify-center p-8 md:p-16 lg:p-20 relative z-10">
          <div className="inline-block bg-[var(--brand-red)] text-white font-display text-xl md:text-2xl px-4 py-1 mb-8 w-max tracking-widest">
            THE BIOMARKER FEATURE
          </div>
          
          <h1 className="font-display text-[12rem] md:text-[16rem] lg:text-[20rem] leading-[0.8] tracking-tighter text-white mb-6">
            5.2<span className="text-6xl md:text-8xl lg:text-9xl align-top text-[var(--brand-cyan)] ml-2">%</span>
          </h1>
          
          <h2 className="text-2xl md:text-4xl text-white font-light text-balance mb-12 border-l-4 border-[var(--brand-gold)] pl-6">
            Sarah Mitchell's Omega-3 Index
          </h2>

          <div className="flex items-center gap-4 bg-white/10 w-max px-6 py-4 rounded-full backdrop-blur-sm border border-white/20">
            <div className="w-4 h-4 rounded-full bg-[var(--brand-red)] animate-pulse"></div>
            <span className="font-display uppercase tracking-widest text-lg text-white">Status: Needs Attention</span>
          </div>
        </div>

        {/* Right: Abstract Graphic/Texture */}
        <div className="flex-1 relative min-h-[40vh] md:min-h-full overflow-hidden hidden md:block">
           <img 
              src="/__mockup/images/editorial-hero.png" 
              alt="Abstract oil texture" 
              className="absolute inset-0 w-full h-full object-cover opacity-60 mix-blend-luminosity"
            />
            <div className="absolute inset-0 bg-gradient-to-tr from-[var(--brand-navy)] via-transparent to-[var(--brand-cyan)] mix-blend-color opacity-80" />
            <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI4IiBoZWlnaHQ9IjgiPgo8cmVjdCB3aWR0aD0iOCIgaGVpZ2h0PSI4IiBmaWxsPSIjZmZmIiBmaWxsLW9wYWNpdHk9IjAuMDUiLz4KPHBhdGggZD0iTTAgMGg0djRIMEptNCA0aDR2NEg0eiIgZmlsbD0iI2ZmZiIgZmlsbC1vcGFjaXR5PSIwLjA1Ii8+Cjwvc3ZnPg==')] opacity-30" />
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 pt-20">

        {/* ===== Brain Omega Score ===== */}
        <div className="mb-24 border-4 border-[var(--brand-black)] bg-white shadow-[12px_12px_0px_0px_var(--brand-navy)]">
          <div className="border-b-4 border-[var(--brand-black)] bg-[var(--brand-navy)] px-6 md:px-10 py-4">
            <p className="font-display text-xl md:text-2xl tracking-widest text-[var(--brand-gold)]">Your Brain Omega Score</p>
          </div>

          <div className="p-6 md:p-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-4 lg:border-r-4 border-[var(--brand-black)] lg:pr-8">
              <div className="font-display leading-[0.8] text-[var(--brand-cyan)] text-[8rem] md:text-[10rem]">
                64<span className="font-display text-3xl md:text-4xl text-[var(--brand-slate)] align-top ml-1">/100</span>
              </div>
              <div className="flex flex-wrap items-center gap-3 mt-6">
                <span className="font-display px-4 py-1.5 bg-[var(--brand-gold)] text-[var(--brand-black)] text-sm tracking-widest">Tier: Fair</span>
                <span className="font-display text-sm tracking-widest text-[var(--brand-slate)]">▲ 25 pts since first test</span>
              </div>
            </div>

            <div className="lg:col-span-8">
              <h3 className="font-display text-3xl md:text-5xl uppercase leading-[1.05] text-[var(--brand-black)] mb-5">Good Start — Meaningful Room to Improve</h3>
              <p className="text-lg leading-relaxed text-[var(--brand-slate)] font-medium mb-8">
                A single 0–100 measure that combines seven fatty-acid markers into one picture of how well your profile supports your brain. You're on the right track, but significant gaps remain — focus on your lowest-scoring components, then retest in 3–4 months.
              </p>
              <div className="mb-2">
                <div className="relative h-4 w-full border-2 border-[var(--brand-black)] bg-gray-100 overflow-hidden">
                  <div className="h-full" style={{ width: "64%", background: "linear-gradient(90deg, var(--brand-cyan), var(--brand-gold))" }} />
                  <div className="absolute top-0 -translate-x-1/2 w-1 h-full bg-[var(--brand-black)]" style={{ left: "64%" }} />
                </div>
              </div>
              <div className="flex justify-between text-[10px] md:text-xs uppercase font-display tracking-widest mt-2">
                {bosTiers.map((t) => (
                  <span key={t} className={t === "Fair" ? "text-[var(--brand-cyan)] font-bold" : "text-gray-400"}>{t}</span>
                ))}
              </div>
            </div>
          </div>

          <div className="border-t-4 border-[var(--brand-black)] p-6 md:p-10 bg-gray-50">
            <p className="font-display text-lg md:text-xl tracking-widest text-[var(--brand-black)] mb-6">
              The Seven Components <span className="text-[var(--brand-slate)]">— Weighted Contribution</span>
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-4">
              {bosComponents.map((c) => (
                <div key={c.name} className="flex items-center gap-4 border-b-2 border-[var(--brand-black)]/10 pb-3">
                  <div className="w-36 shrink-0">
                    <span className="font-display text-base md:text-lg uppercase block leading-tight text-[var(--brand-black)]">{c.name}</span>
                    <span className="text-[10px] uppercase font-display tracking-widest text-[var(--brand-slate)]">Weight {c.weight}</span>
                  </div>
                  <div className="flex-1 h-2 border border-[var(--brand-black)] bg-gray-100 overflow-hidden">
                    <div className="h-full bg-[var(--brand-cyan)]" style={{ width: c.score + "%" }} />
                  </div>
                  <div className="w-14 text-right font-display text-lg text-[var(--brand-black)]">{c.value}</div>
                  <div className="w-10 text-right text-sm font-semibold text-[var(--brand-slate)]">{c.score}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Intro / Synthesis */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mb-24">
          <div className="lg:col-span-4 lg:border-r-4 border-[var(--brand-black)] pr-8">
            <div className="bg-[var(--brand-black)] text-white p-6">
              <p className="font-display text-2xl tracking-widest text-[var(--brand-gold)] mb-4">THE SYNTHESIS</p>
              <h3 className="font-display text-3xl md:text-4xl leading-tight text-white uppercase">
                "Your brain omega health is currently in the suboptimal range."
              </h3>
            </div>
          </div>
          
          <div className="lg:col-span-8 flex items-center">
            <p className="text-xl md:text-[22px] leading-relaxed text-[var(--brand-slate)] drop-cap font-medium">
              Your overall omega-3 levels (specifically EPA and DHA) are below the cardioprotective and neuroprotective optimal range. This slight deficiency is contributing to an elevated inflammatory ratio (AA/EPA). While your Oleic Acid levels are adequate, focusing on increasing direct sources of EPA and DHA will help lower systemic inflammation and support long-term cognitive health.
            </p>
          </div>
        </div>

        {/* The Markers Grid */}
        <div className="mb-24">
          <div className="mb-16 border-b-8 border-[var(--brand-black)] pb-4 flex flex-col md:flex-row md:justify-between md:items-end">
            <h2 className="font-display text-6xl md:text-8xl uppercase tracking-tight text-[var(--brand-black)]">The Profile</h2>
            <p className="font-display text-xl text-[var(--brand-slate)] uppercase tracking-widest mt-4 md:mt-0">6 Key Lipid Markers</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            
            <VividMarker 
              name="Omega-3 Index"
              value="5.2%"
              status="Suboptimal"
              description="The percentage of EPA and DHA in your red blood cell membranes, serving as a long-term indicator of omega-3 status."
              interpretation="Your Omega-3 Index of 5.2% falls into the intermediate risk zone. Levels above 8% are strongly associated with better cardiovascular outcomes, improved cognitive function, and slower brain aging."
              tip="To reach the optimal >8% range, increase your intake of fatty fish (like wild salmon, mackerel, or sardines) to 3-4 times a week, or consider a high-quality fish or algal oil supplement."
              scale={[
                { label: "High Risk", range: "0-4%", active: false, color: 'var(--brand-red)' },
                { label: "Intermediate", range: "4-8%", active: true, color: 'var(--brand-gold)' },
                { label: "Optimal", range: ">8%", active: false, color: 'var(--brand-cyan)' },
              ]}
              accentColor="var(--brand-gold)"
            />

            <VividMarker 
              name="DHA"
              value="3.1%"
              status="Adequate"
              description="A primary structural component of the human brain, cerebral cortex, and retina."
              interpretation="At 3.1%, your DHA level is considered adequate, meaning you have the baseline amount needed for normal neurological function, but you are missing out on the protective benefits of optimal levels (>4.5%)."
              tip="DHA is best obtained directly from marine sources. Plant-based ALA (found in flax and walnuts) converts very poorly to DHA in the body."
              scale={[
                { label: "Low", range: "<2.7%", active: false, color: 'var(--brand-red)' },
                { label: "Adequate", range: "2.7-4.5%", active: true, color: 'var(--brand-gold)' },
                { label: "Optimal", range: ">4.5%", active: false, color: 'var(--brand-cyan)' },
              ]}
              accentColor="var(--brand-gold)"
            />

            <VividMarker 
              name="EPA"
              value="1.1%"
              status="Adequate"
              description="A crucial fatty acid that reduces cellular inflammation and supports mood regulation."
              interpretation="Your EPA level is adequate at 1.1%. EPA acts as a powerful anti-inflammatory agent within the brain and body. Pushing this level above 1.5% can provide more robust mood support and inflammatory control."
              tip="EPA levels respond rapidly to dietary changes. Taking an EPA-dominant omega-3 supplement can efficiently raise this specific marker."
              scale={[
                { label: "Low", range: "<0.5%", active: false, color: 'var(--brand-red)' },
                { label: "Adequate", range: "0.5-1.5%", active: true, color: 'var(--brand-gold)' },
                { label: "Optimal", range: ">1.5%", active: false, color: 'var(--brand-cyan)' },
              ]}
              accentColor="var(--brand-gold)"
            />

            <VividMarker 
              name="AA / EPA Ratio"
              value="8.4"
              status="Moderate"
              description="The balance between arachidonic acid (pro-inflammatory) and EPA (anti-inflammatory)."
              interpretation="Your ratio of 8.4 indicates a moderate level of silent cellular inflammation. While not in the high-risk category, it suggests your body currently favors pro-inflammatory pathways."
              tip="You can improve this ratio from both ends: decrease AA by reducing grain-fed meat and industrial seed oils, and increase EPA through marine sources."
              scale={[
                { label: "Optimal", range: "<3", active: false, color: 'var(--brand-cyan)' },
                { label: "Moderate", range: "3-15", active: true, color: 'var(--brand-gold)' },
                { label: "High Inflammation", range: ">15", active: false, color: 'var(--brand-red)' },
              ]}
              accentColor="var(--brand-gold)"
            />

            <VividMarker 
              name="Omega-3 / Omega-6 Ratio"
              value="1:6"
              subtitle="(0.17)"
              status="Suboptimal"
              description="The overall balance between anti-inflammatory Omega-3s and generally pro-inflammatory Omega-6s."
              interpretation="A ratio of 1:6 (0.17) means you have roughly six times more Omega-6 in your cell membranes than Omega-3. Historically, human diets were closer to a 1:1 ratio. Your current ratio promotes a suboptimal inflammatory state."
              tip="Severely limit ultra-processed foods, soybean oil, corn oil, and sunflower oil, which are highly concentrated sources of Omega-6."
              scale={[
                { label: "Poor", range: "<1:5", active: true, color: 'var(--brand-red)' },
                { label: "Acceptable", range: "1:4-1:5", active: false, color: 'var(--brand-gold)' },
                { label: "Optimal", range: ">1:4", active: false, color: 'var(--brand-cyan)' },
              ]}
              accentColor="var(--brand-red)"
            />

            <VividMarker 
              name="Oleic Acid"
              value="22%"
              status="Optimal"
              description="A monounsaturated omega-9 fatty acid that promotes cardiovascular health and healthy cell membranes."
              interpretation="Your Oleic Acid level is 22%, falling perfectly into the adequate/optimal range. This indicates you are consuming a healthy amount of monounsaturated fats."
              tip="Maintain this excellent level by continuing to use extra virgin olive oil as your primary cooking and dressing oil, and enjoying avocados and macadamia nuts."
              scale={[
                { label: "Low", range: "<15%", active: false, color: 'var(--brand-red)' },
                { label: "Adequate", range: "15-25%", active: true, color: 'var(--brand-cyan)' },
                { label: "High", range: ">25%", active: false, color: 'var(--brand-red)' },
              ]}
              accentColor="var(--brand-cyan)"
            />

          </div>
        </div>

        {/* Pull Quote */}
        <div className="bg-[var(--brand-red)] text-white p-12 md:p-24 relative overflow-hidden mb-24 shadow-[16px_16px_0px_0px_var(--brand-navy)] border-4 border-[var(--brand-black)]">
          {/* Decorative huge quotes */}
          <div className="absolute top-0 left-4 text-[15rem] font-display text-white/20 leading-none">"</div>
          <div className="relative z-10 max-w-4xl mx-auto text-center">
            <p className="font-display text-4xl md:text-6xl uppercase leading-[1.1] mb-8 text-white">
              Your body currently favors pro-inflammatory pathways. To reach the optimal &gt;8% range, increase your intake of fatty fish.
            </p>
            <div className="inline-block bg-white text-[var(--brand-red)] font-display text-xl px-6 py-2 tracking-widest">
              EDITORIAL INSIGHT
            </div>
          </div>
        </div>

        {/* ===== Results Over Time ===== */}
        <div className="mb-24">
          <div className="mb-12 border-b-8 border-[var(--brand-black)] pb-4 flex flex-col md:flex-row md:justify-between md:items-end">
            <div>
              <div className="inline-block bg-[var(--brand-cyan)] text-white font-display text-lg px-4 py-1 mb-4 w-max tracking-widest">
                RESULTS OVER TIME
              </div>
              <h2 className="font-display text-6xl md:text-8xl uppercase tracking-tight text-[var(--brand-black)]">18 Months of Progress</h2>
            </div>
            <div className="mt-6 md:mt-0 md:text-right">
              <p className="font-medium text-lg text-[var(--brand-slate)] max-w-sm md:ml-auto">Four tests tracked across every analyte since your baseline — each marker moving the right way.</p>
              <div className="flex md:justify-end gap-3 mt-4 font-display text-sm md:text-base tracking-widest">
                {trendTimeline.map((t) => (
                  <span key={t} className={t === trendTimeline[trendTimeline.length - 1] ? "text-[var(--brand-cyan)] font-bold" : "text-gray-400"}>{t}</span>
                ))}
              </div>
              <div className="flex md:justify-end gap-4 mt-3 font-display text-[10px] md:text-xs tracking-widest uppercase text-[var(--brand-slate)]">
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
                <div key={a.name} className="border-4 border-[var(--brand-black)] bg-white shadow-[8px_8px_0px_0px_var(--brand-slate)]">
                  <div className="p-5 border-b-4 border-[var(--brand-black)] bg-gray-50 flex justify-between items-start">
                    <h3 className="font-display text-2xl md:text-3xl uppercase text-[var(--brand-black)] leading-tight max-w-[62%]">{a.name}</h3>
                    <div className="font-display text-4xl text-[var(--brand-cyan)] whitespace-nowrap">{a.prefix}{last}{a.suffix}</div>
                  </div>
                  <div className="p-5">
                    <VividTrendSparkline values={a.values} range={a.range} idKey={a.name} />
                    <div className="flex justify-between items-center mt-4">
                      <span className="font-display text-xs tracking-widest bg-[var(--brand-cyan)] text-white px-3 py-1">
                        ▲ {magnitude} improvement
                      </span>
                      <span className="font-display text-[10px] tracking-widest text-[var(--brand-slate)]">{a.prefix}{first}{a.suffix} → {a.prefix}{last}{a.suffix}</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Next Steps */}
        <div className="mb-24 bg-gray-50 p-8 md:p-16 border-4 border-[var(--brand-black)]">
          <div className="mb-12 border-b-4 border-[var(--brand-black)] pb-6">
            <h2 className="font-display text-6xl md:text-7xl uppercase text-[var(--brand-black)]">The Action Plan</h2>
            <p className="font-medium text-xl text-[var(--brand-slate)] mt-2">Personalized next steps based on your lipid profile.</p>
          </div>
          
          <div className="grid grid-cols-1 gap-12">
            <div className="flex flex-col md:flex-row gap-6 md:gap-12 items-start">
              <div className="font-display text-7xl md:text-8xl text-[var(--brand-cyan)] leading-none border-b-8 border-[var(--brand-cyan)] min-w-[100px]">01</div>
              <div>
                <h3 className="font-display text-4xl uppercase mb-4 text-[var(--brand-black)]">Dietary Shifts</h3>
                <p className="text-xl leading-relaxed text-[var(--brand-slate)] font-medium max-w-3xl">
                  Consume cold-water fatty fish (salmon, sardines, herring) 3–4 times per week. Dramatically reduce intake of industrial seed oils (soybean, corn) commonly found in packaged foods to improve your ratios.
                </p>
              </div>
            </div>

            <div className="flex flex-col md:flex-row gap-6 md:gap-12 items-start">
              <div className="font-display text-7xl md:text-8xl text-[var(--brand-gold)] leading-none border-b-8 border-[var(--brand-gold)] min-w-[100px]">02</div>
              <div>
                <h3 className="font-display text-4xl uppercase mb-4 text-[var(--brand-black)]">Supplementation</h3>
                <p className="text-xl leading-relaxed text-[var(--brand-slate)] font-medium max-w-3xl">
                  Consider taking a high-quality, third-party tested Omega-3 supplement providing a combined total of at least 2,000mg (2g) of EPA + DHA daily, taken with a fat-containing meal for absorption.
                </p>
              </div>
            </div>

            <div className="flex flex-col md:flex-row gap-6 md:gap-12 items-start">
              <div className="font-display text-7xl md:text-8xl text-[var(--brand-red)] leading-none border-b-8 border-[var(--brand-red)] min-w-[100px]">03</div>
              <div>
                <h3 className="font-display text-4xl uppercase mb-4 text-[var(--brand-black)]">Retest Timeline</h3>
                <p className="text-xl leading-relaxed text-[var(--brand-slate)] font-medium max-w-3xl">
                  Red blood cell membranes take approximately 120 days to fully turn over. Implement these changes consistently and retest in 4 months (August 2026) to verify improvement.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="bg-[var(--brand-navy)] text-white p-8 border-t-[12px] border-[var(--brand-cyan)] flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          <div className="font-display text-lg tracking-widest text-white/70 uppercase">
            Analyzed by Helix Lipid Labs via Gas Chromatography-Mass Spectrometry (GC-MS).
          </div>
          <div className="flex gap-8 font-display text-xl tracking-widest">
            <a href="#" className="text-[var(--brand-cyan)] hover:text-white transition-colors uppercase">Questions?</a>
            <a href="#" className="text-[var(--brand-gold)] hover:text-white transition-colors uppercase">Download PDF</a>
          </div>
        </div>

      </div>
    </div>
  );
}

function VividTrendSparkline({ values, range, idKey }: { values: number[]; range?: { min: number; max: number; stops: [number, string][] }; idKey?: string }) {
  const w = 240, h = 64, pad = 10;
  const domMin = range ? range.min : Math.min(...values);
  const domMax = range ? range.max : Math.max(...values);
  const span = domMax - domMin || 1;
  const pts = values.map((v, i) => ({
    x: pad + (i / (values.length - 1)) * (w - pad * 2),
    y: h - pad - ((v - domMin) / span) * (h - pad * 2),
  }));
  const line = pts.map((p, i) => `${i === 0 ? "M" : "L"}${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(" ");
  const stroke = "var(--brand-cyan)";
  const gid = `trendgrad-vivid-${(idKey || "x").replace(/[^a-zA-Z0-9]/g, "")}`;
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
      <path d={line} fill="none" stroke={stroke} strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
      {pts.map((p, i) => {
        const isLast = i === pts.length - 1;
        return <circle key={i} cx={p.x} cy={p.y} r={isLast ? 5 : 3} fill={isLast ? stroke : "#fff"} stroke={isLast ? "var(--brand-black)" : stroke} strokeWidth={2} vectorEffect="non-scaling-stroke" />;
      })}
    </svg>
  );
}

function VividMarker({ name, value, subtitle, status, description, interpretation, tip, scale, accentColor }: any) {
  return (
    <div className="border-4 border-[var(--brand-black)] bg-white flex flex-col h-full shadow-[8px_8px_0px_0px_var(--brand-slate)] transition-transform hover:-translate-y-1 hover:shadow-[12px_12px_0px_0px_var(--brand-cyan)]">
      <div className="p-6 md:p-8 border-b-4 border-[var(--brand-black)] bg-gray-50 flex justify-between items-start">
        <h3 className="font-display text-3xl md:text-4xl uppercase text-[var(--brand-black)] max-w-[60%] leading-tight">{name}</h3>
        <div className="text-right">
          <div className="font-display text-5xl md:text-6xl text-[var(--brand-black)]" style={{ color: accentColor }}>{value}</div>
          {subtitle && <div className="font-display text-xl text-[var(--brand-slate)] mt-1">{subtitle}</div>}
        </div>
      </div>
      
      <div className="p-6 md:p-8 flex-1 flex flex-col">
        <p className="text-[var(--brand-slate)] font-semibold mb-8 text-sm uppercase tracking-widest leading-relaxed">
          {description}
        </p>
        
        <div className="mb-10">
          <div className="marker-scale-bar mb-3 rounded-full overflow-hidden border border-gray-200">
            {scale.map((s: any, i: number) => (
              <div 
                key={i} 
                className="marker-scale-segment"
                style={{ backgroundColor: s.active ? s.color : '#e5e7eb' }}
              />
            ))}
          </div>
          <div className="flex justify-between text-xs uppercase font-display tracking-widest">
            {scale.map((s: any, i: number) => (
              <div key={i} className={`flex-1 text-center ${s.active ? 'text-[var(--brand-black)] font-bold' : 'text-gray-400'}`}>
                {s.label} <span className="block mt-1">{s.range}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-6 mt-auto">
          <p className="text-base leading-relaxed text-[var(--brand-black)] font-medium">
            <strong className="font-display text-xl text-[var(--brand-black)] mr-2 uppercase tracking-wide">The read:</strong> 
            {interpretation}
          </p>
          <div className="bg-[var(--brand-black)] text-white p-5 border-l-8" style={{ borderLeftColor: accentColor }}>
            <p className="text-sm leading-relaxed">
              <strong className="font-display text-lg uppercase tracking-widest mb-2 block text-white/80">Prescription</strong> 
              {tip}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
