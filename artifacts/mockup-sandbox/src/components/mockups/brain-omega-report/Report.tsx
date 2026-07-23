import React from "react";
import { Brain, Droplet, Activity, Info, ChevronRight, FileText, Beaker } from "lucide-react";

// Google fonts wrapper
const Fonts = () => (
  <style dangerouslySetInnerHTML={{__html: `
    @import url('https://fonts.googleapis.com/css2?family=Lora:ital,wght@0,400..700;1,400..700&family=Plus+Jakarta+Sans:wght@300..800&display=swap');
    
    .font-serif {
      font-family: 'Lora', serif;
    }
    .font-sans {
      font-family: 'Plus Jakarta Sans', sans-serif;
    }
  `}} />
);

export function Report() {
  return (
    <div className="min-h-screen bg-[#F9F7F4] text-[#1D2B36] font-sans selection:bg-[#2B5A5C] selection:text-white">
      <Fonts />
      
      {/* Top Accent Bar */}
      <div className="h-2 w-full bg-gradient-to-r from-[#2B5A5C] via-[#4A8B8C] to-[#E9B872]"></div>

      <div className="max-w-4xl mx-auto px-6 py-12 md:px-12 md:py-16">
        
        {/* Header */}
        <header className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 gap-8">
          <div>
            <div className="flex items-center gap-3 mb-6">
              <Brain className="w-8 h-8 text-[#2B5A5C]" />
              <span className="font-serif text-xl tracking-tight text-[#2B5A5C] font-semibold">Helix Lipid Labs</span>
            </div>
            <h1 className="font-serif text-4xl md:text-5xl text-[#1D2B36] font-medium mb-4">
              Brain Omega Report
            </h1>
            <div className="flex flex-col sm:flex-row gap-4 sm:gap-8 text-sm text-[#4A5D6B]">
              <div>
                <span className="uppercase tracking-wider text-xs font-semibold block mb-1">Patient</span>
                <span className="text-base text-[#1D2B36]">Sarah Mitchell</span>
              </div>
              <div>
                <span className="uppercase tracking-wider text-xs font-semibold block mb-1">Sample Collected</span>
                <span className="text-base text-[#1D2B36]">April 22, 2026</span>
              </div>
              <div>
                <span className="uppercase tracking-wider text-xs font-semibold block mb-1">Report ID</span>
                <span className="text-base text-[#1D2B36]">HLL-8392-AX</span>
              </div>
            </div>
          </div>
          
          {/* Overall Score / Status */}
          <div className="bg-white p-6 rounded-2xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-[#E8E2D9] max-w-sm w-full md:w-auto">
            <div className="flex items-start gap-4">
              <div className="w-16 h-16 rounded-full border-4 border-[#E9B872] flex items-center justify-center shrink-0">
                <span className="font-serif text-2xl font-semibold text-[#E9B872]">!</span>
              </div>
              <div>
                <h3 className="font-sans font-semibold text-lg text-[#1D2B36] mb-1">Needs Attention</h3>
                <p className="text-sm text-[#4A5D6B] leading-relaxed">
                  Your brain omega health is currently in the suboptimal range. Targeted dietary adjustments can help bring these markers back into balance.
                </p>
              </div>
            </div>
          </div>
        </header>

        {/* Introduction / Synthesis */}
        <section className="mb-16 bg-[#2B5A5C] text-white rounded-3xl p-8 md:p-10 shadow-lg relative overflow-hidden">
          <div className="absolute top-0 right-0 opacity-10 pointer-events-none transform translate-x-1/4 -translate-y-1/4">
            <svg width="400" height="400" viewBox="0 0 100 100" fill="currentColor">
              <circle cx="50" cy="50" r="50" />
            </svg>
          </div>
          <h2 className="font-serif text-2xl md:text-3xl mb-4 relative z-10">What your results mean together</h2>
          <p className="text-[#E0EBEB] text-lg leading-relaxed max-w-3xl relative z-10 font-light">
            Your overall omega-3 levels (specifically EPA and DHA) are below the cardioprotective and neuroprotective optimal range. This slight deficiency is contributing to an elevated inflammatory ratio (AA/EPA). While your Oleic Acid levels are adequate, focusing on increasing direct sources of EPA and DHA will help lower systemic inflammation and support long-term cognitive health.
          </p>
        </section>

        {/* The Markers */}
        <div className="mb-16">
          <h2 className="font-serif text-3xl text-[#1D2B36] mb-8 border-b border-[#E8E2D9] pb-4">Biomarker Analysis</h2>
          
          <div className="space-y-6">
            
            {/* Marker 1: Omega-3 Index */}
            <MarkerCard 
              name="Omega-3 Index"
              description="The percentage of EPA and DHA in your red blood cell membranes, serving as a long-term indicator of omega-3 status."
              value="5.2"
              unit="%"
              status="suboptimal"
              zones={[
                { label: "High Risk", min: 0, max: 4, color: "#D97762" },
                { label: "Intermediate", min: 4, max: 8, color: "#E9B872" },
                { label: "Optimal", min: 8, max: 12, color: "#4A8B8C" }
              ]}
              currentValue={5.2}
              minVal={0}
              maxVal={12}
              interpretation="Your Omega-3 Index of 5.2% falls into the intermediate risk zone. Levels above 8% are strongly associated with better cardiovascular outcomes, improved cognitive function, and slower brain aging."
              tip="To reach the optimal >8% range, increase your intake of fatty fish (like wild salmon, mackerel, or sardines) to 3-4 times a week, or consider a high-quality fish or algal oil supplement."
            />

            {/* Marker 2: DHA */}
            <MarkerCard 
              name="DHA (Docosahexaenoic Acid)"
              description="A primary structural component of the human brain, cerebral cortex, and retina."
              value="3.1"
              unit="%"
              status="suboptimal"
              zones={[
                { label: "Low", min: 0, max: 2.7, color: "#D97762" },
                { label: "Adequate", min: 2.7, max: 4.5, color: "#E9B872" },
                { label: "Optimal", min: 4.5, max: 8, color: "#4A8B8C" }
              ]}
              currentValue={3.1}
              minVal={0}
              maxVal={8}
              interpretation="At 3.1%, your DHA level is considered adequate, meaning you have the baseline amount needed for normal neurological function, but you are missing out on the protective benefits of optimal levels (>4.5%)."
              tip="DHA is best obtained directly from marine sources. Plant-based ALA (found in flax and walnuts) converts very poorly to DHA in the body."
            />

            {/* Marker 3: EPA */}
            <MarkerCard 
              name="EPA (Eicosapentaenoic Acid)"
              description="A crucial fatty acid that reduces cellular inflammation and supports mood regulation."
              value="1.1"
              unit="%"
              status="suboptimal"
              zones={[
                { label: "Low", min: 0, max: 0.5, color: "#D97762" },
                { label: "Adequate", min: 0.5, max: 1.5, color: "#E9B872" },
                { label: "Optimal", min: 1.5, max: 3.0, color: "#4A8B8C" }
              ]}
              currentValue={1.1}
              minVal={0}
              maxVal={3.0}
              interpretation="Your EPA level is adequate at 1.1%. EPA acts as a powerful anti-inflammatory agent within the brain and body. Pushing this level above 1.5% can provide more robust mood support and inflammatory control."
              tip="EPA levels respond rapidly to dietary changes. Taking an EPA-dominant omega-3 supplement can efficiently raise this specific marker."
            />

            {/* Marker 4: AA/EPA Ratio */}
            <MarkerCard 
              name="AA / EPA Ratio"
              description="The balance between arachidonic acid (pro-inflammatory) and EPA (anti-inflammatory)."
              value="8.4"
              unit=""
              status="suboptimal"
              inverse={true}
              zones={[
                { label: "Optimal", min: 0, max: 3, color: "#4A8B8C" },
                { label: "Moderate", min: 3, max: 15, color: "#E9B872" },
                { label: "High Inflammation", min: 15, max: 25, color: "#D97762" }
              ]}
              currentValue={8.4}
              minVal={0}
              maxVal={25}
              interpretation="Your ratio of 8.4 indicates a moderate level of silent cellular inflammation. While not in the high-risk category, it suggests your body currently favors pro-inflammatory pathways."
              tip="You can improve this ratio from both ends: decrease AA by reducing grain-fed meat and industrial seed oils, and increase EPA through marine sources."
            />

            {/* Marker 5: Omega-3 / Omega-6 Ratio */}
            <MarkerCard 
              name="Omega-3 / Omega-6 Ratio"
              description="The overall balance between anti-inflammatory Omega-3s and generally pro-inflammatory Omega-6s."
              value="1:6"
              unit="(0.17)"
              status="suboptimal"
              zones={[
                { label: "Poor (<1:5)", min: 0, max: 0.20, color: "#D97762" },
                { label: "Acceptable", min: 0.20, max: 0.25, color: "#E9B872" },
                { label: "Optimal (>1:4)", min: 0.25, max: 0.5, color: "#4A8B8C" }
              ]}
              currentValue={0.17}
              minVal={0}
              maxVal={0.5}
              markerOverride="1:6"
              interpretation="A ratio of 1:6 (0.17) means you have roughly six times more Omega-6 in your cell membranes than Omega-3. Historically, human diets were closer to a 1:1 ratio. Your current ratio promotes a suboptimal inflammatory state."
              tip="Severely limit ultra-processed foods, soybean oil, corn oil, and sunflower oil, which are highly concentrated sources of Omega-6."
            />

            {/* Marker 6: Oleic Acid */}
            <MarkerCard 
              name="Oleic Acid"
              description="A monounsaturated omega-9 fatty acid that promotes cardiovascular health and healthy cell membranes."
              value="22"
              unit="%"
              status="optimal"
              zones={[
                { label: "Low", min: 0, max: 15, color: "#D97762" },
                { label: "Adequate", min: 15, max: 25, color: "#4A8B8C" },
                { label: "High", min: 25, max: 35, color: "#E9B872" }
              ]}
              currentValue={22}
              minVal={0}
              maxVal={35}
              interpretation="Your Oleic Acid level is 22%, falling perfectly into the adequate/optimal range. This indicates you are consuming a healthy amount of monounsaturated fats."
              tip="Maintain this excellent level by continuing to use extra virgin olive oil as your primary cooking and dressing oil, and enjoying avocados and macadamia nuts."
            />

          </div>
        </div>

        {/* Next Steps */}
        <section className="bg-white rounded-3xl p-8 md:p-10 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-[#E8E2D9] mb-16">
          <div className="flex items-center gap-3 mb-6">
            <Activity className="w-6 h-6 text-[#2B5A5C]" />
            <h2 className="font-serif text-2xl text-[#1D2B36]">Personalized Next Steps</h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 bg-[#F9F7F4] rounded-2xl">
              <h3 className="font-semibold text-[#1D2B36] mb-3 flex items-center gap-2">
                <span className="bg-[#2B5A5C] text-white w-6 h-6 rounded-full flex items-center justify-center text-xs">1</span>
                Dietary Shifts
              </h3>
              <p className="text-sm text-[#4A5D6B] leading-relaxed">
                Consume cold-water fatty fish (salmon, sardines, herring) 3–4 times per week. Dramatically reduce intake of industrial seed oils (soybean, corn) commonly found in packaged foods to improve your ratios.
              </p>
            </div>
            
            <div className="p-6 bg-[#F9F7F4] rounded-2xl">
              <h3 className="font-semibold text-[#1D2B36] mb-3 flex items-center gap-2">
                <span className="bg-[#2B5A5C] text-white w-6 h-6 rounded-full flex items-center justify-center text-xs">2</span>
                Supplementation
              </h3>
              <p className="text-sm text-[#4A5D6B] leading-relaxed">
                Consider taking a high-quality, third-party tested Omega-3 supplement providing a combined total of at least 2,000mg (2g) of EPA + DHA daily, taken with a fat-containing meal for absorption.
              </p>
            </div>

            <div className="p-6 bg-[#F9F7F4] rounded-2xl">
              <h3 className="font-semibold text-[#1D2B36] mb-3 flex items-center gap-2">
                <span className="bg-[#2B5A5C] text-white w-6 h-6 rounded-full flex items-center justify-center text-xs">3</span>
                Retest Timeline
              </h3>
              <p className="text-sm text-[#4A5D6B] leading-relaxed">
                Red blood cell membranes take approximately 120 days to fully turn over. Implement these changes consistently and retest in 4 months (August 2026) to verify improvement.
              </p>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="border-t border-[#E8E2D9] pt-8 flex flex-col md:flex-row justify-between items-center gap-6 text-sm text-[#7D8C97]">
          <div className="flex items-center gap-2">
            <Beaker className="w-5 h-5" />
            <span>Analyzed by Helix Lipid Labs via Gas Chromatography-Mass Spectrometry (GC-MS).</span>
          </div>
          <div className="flex gap-6">
            <a href="#" className="hover:text-[#2B5A5C] transition-colors underline underline-offset-4 decoration-[#E8E2D9]">Questions about your results?</a>
            <a href="#" className="hover:text-[#2B5A5C] transition-colors underline underline-offset-4 decoration-[#E8E2D9]">Download PDF</a>
          </div>
        </footer>

      </div>
    </div>
  );
}

// Marker Card Component
function MarkerCard({ 
  name, 
  description, 
  value, 
  unit, 
  zones, 
  currentValue, 
  minVal, 
  maxVal, 
  interpretation, 
  tip,
  markerOverride,
  inverse = false
}: any) {
  
  // Calculate position percentage
  let pct = ((currentValue - minVal) / (maxVal - minVal)) * 100;
  pct = Math.max(0, Math.min(100, pct)); // clamp

  return (
    <div className="bg-white rounded-2xl p-6 md:p-8 shadow-[0_2px_10px_rgb(0,0,0,0.02)] border border-[#E8E2D9] transition-all duration-300 hover:shadow-[0_8px_30px_rgb(0,0,0,0.04)]">
      
      {/* Top Row: Title & Value */}
      <div className="flex flex-col md:flex-row md:justify-between md:items-start mb-6 gap-4">
        <div className="max-w-xl">
          <h3 className="font-serif text-xl font-medium text-[#1D2B36] mb-1">{name}</h3>
          <p className="text-sm text-[#7D8C97]">{description}</p>
        </div>
        <div className="flex items-baseline gap-1 bg-[#F9F7F4] px-4 py-2 rounded-xl">
          <span className="text-3xl font-serif text-[#1D2B36] font-medium tracking-tight">{value}</span>
          <span className="text-sm text-[#4A5D6B] font-medium">{unit}</span>
        </div>
      </div>

      {/* The Visualization Scale */}
      <div className="mb-8">
        <div className="relative h-4 w-full rounded-full overflow-hidden flex bg-gray-100">
          {zones.map((zone: any, i: number) => {
            const widthPct = ((zone.max - zone.min) / (maxVal - minVal)) * 100;
            return (
              <div 
                key={i} 
                style={{ width: `${widthPct}%`, backgroundColor: zone.color }}
                className="h-full opacity-80"
              />
            );
          })}
        </div>
        
        {/* The Marker & Labels */}
        <div className="relative w-full h-8 mt-2">
          {/* Marker Point */}
          <div 
            className="absolute top-0 flex flex-col items-center transform -translate-x-1/2 -translate-y-8"
            style={{ left: `${pct}%` }}
          >
            <div className="w-0.5 h-6 bg-[#1D2B36] shadow-sm"></div>
            <div className="w-3 h-3 bg-[#1D2B36] rounded-full mt-[-2px] border-2 border-white shadow-md"></div>
          </div>

          {/* Zone Labels */}
          {zones.map((zone: any, i: number) => {
            const leftPct = ((zone.min - minVal) / (maxVal - minVal)) * 100;
            // Center the label in its zone
            const widthPct = ((zone.max - zone.min) / (maxVal - minVal)) * 100;
            const centerPct = leftPct + (widthPct / 2);
            
            return (
              <div 
                key={i} 
                className="absolute top-0 text-[11px] font-semibold tracking-wider uppercase transform -translate-x-1/2 whitespace-nowrap"
                style={{ left: `${centerPct}%`, color: zone.color }}
              >
                {zone.label}
              </div>
            );
          })}
        </div>
      </div>

      {/* Bottom Row: Interpretation & Tip */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-6 border-t border-[#F0ECE6]">
        <div>
          <h4 className="text-xs uppercase tracking-wider font-semibold text-[#7D8C97] mb-2 flex items-center gap-1">
            <Info className="w-3.5 h-3.5" /> What this means
          </h4>
          <p className="text-sm text-[#1D2B36] leading-relaxed">
            {interpretation}
          </p>
        </div>
        <div className="bg-[#F9F7F4] p-4 rounded-xl">
          <h4 className="text-xs uppercase tracking-wider font-semibold text-[#2B5A5C] mb-2">
            How to improve
          </h4>
          <p className="text-sm text-[#4A5D6B] leading-relaxed">
            {tip}
          </p>
        </div>
      </div>

    </div>
  );
}
