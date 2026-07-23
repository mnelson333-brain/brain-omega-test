import React, { useEffect, useState, useRef } from "react";
import "./IndexJourney.css";
import { ArrowRight, ChevronRight, Activity, Brain, Droplets, ShieldCheck, Microscope, Info, ArrowDown, ArrowUp } from "lucide-react";

export function IndexJourney() {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("hero");
  
  // The Journey Score State
  const [score, setScore] = useState({
    value: 0,
    label: "Calculating...",
    color: "var(--bot-navy)",
    factors: [] as {name: string, val: string, impact: "up"|"down"|"neutral"}[]
  });

  const sectionsRef = useRef<{ [key: string]: HTMLElement | null }>({});

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
      
      // Determine active section based on scroll position
      const scrollY = window.scrollY + window.innerHeight / 2;
      let current = "hero";
      
      Object.entries(sectionsRef.current).forEach(([id, el]) => {
        if (el && el.offsetTop <= scrollY) {
          current = id;
        }
      });
      
      if (current !== activeSection) {
        setActiveSection(current);
        
        // Update score based on narrative section
        switch(current) {
          case "hero":
            setScore({ value: 42, label: "Needs Work", color: "var(--bot-red)", factors: [] });
            break;
          case "dha":
            setScore({ 
              value: 58, 
              label: "Fair", 
              color: "var(--bot-amber)", 
              factors: [{name: "DHA", val: "4.1%", impact: "up"}] 
            });
            break;
          case "epa":
            setScore({ 
              value: 72, 
              label: "Fair", 
              color: "var(--bot-amber)", 
              factors: [{name: "DHA", val: "4.1%", impact: "up"}, {name: "EPA", val: "1.2%", impact: "up"}] 
            });
            break;
          case "ratios":
            setScore({ 
              value: 86, 
              label: "Optimal", 
              color: "var(--bot-cyan)", 
              factors: [
                {name: "DHA", val: "4.1%", impact: "up"}, 
                {name: "EPA", val: "1.2%", impact: "up"},
                {name: "AA:EPA", val: "2.8", impact: "neutral"}
              ] 
            });
            break;
          case "cta":
            setScore({ value: 0, label: "Your Number", color: "var(--bot-navy)", factors: [] });
            break;
        }
      }
    };
    
    // Initial setup
    handleScroll();
    
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [activeSection]);

  const ctaClick = () => alert("Redirecting to checkout");

  // Gauge calculations
  const displayScore = score.value;
  const angle = ((displayScore * 3.6 - 90) * Math.PI) / 180;
  const gx = 100 + 90 * Math.cos(angle);
  const gy = 100 + 90 * Math.sin(angle);

  const setRef = (id: string) => (el: HTMLElement | null) => {
    sectionsRef.current[id] = el;
  };

  return (
    <div className="ij-root min-h-screen relative">
      {/* Navigation */}
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-white/95 backdrop-blur-md shadow-sm border-b border-[var(--bot-border)] py-3' : 'bg-transparent py-5'}`}>
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <img src="/__mockup/images/brand-bot-logo.png" alt="Brain Omega Test" className="h-8 object-contain" />
          </div>
          <button 
            onClick={ctaClick}
            className="bg-[var(--bot-navy)] hover:bg-[#0F172A] text-white px-6 py-2.5 rounded-full text-sm font-bold tracking-wide transition-colors shadow-lg"
          >
            ORDER KIT
          </button>
        </div>
      </nav>

      {/* Narrative Container */}
      <div className="max-w-7xl mx-auto px-6 pt-32 pb-20 relative">
        
        {/* The Sticky Score Character */}
        <div className="hidden lg:block absolute right-6 top-32 w-80 ij-sticky-score">
          <div className="ij-glass rounded-3xl p-8 relative overflow-hidden transition-all duration-700" style={{ borderColor: score.color }}>
            <div className="text-xs font-bold uppercase tracking-widest text-[var(--bot-text)] mb-6">
              The Index Journey
            </div>
            
            <div className="relative w-full aspect-square flex items-center justify-center mb-6">
               <svg viewBox="0 0 200 200" className="w-full h-full transform -rotate-90">
                 <circle cx="100" cy="100" r="90" fill="none" stroke="var(--bot-bg)" strokeWidth="16" />
                 {/* Background segments */}
                 <circle cx="100" cy="100" r="90" fill="none" stroke="var(--bot-red)" strokeWidth="16" strokeDasharray="248 317" strokeDashoffset="-3" opacity="0.2" />
                 <circle cx="100" cy="100" r="90" fill="none" stroke="var(--bot-amber)" strokeWidth="16" strokeDasharray="186 379" strokeDashoffset="-257" opacity="0.2" />
                 <circle cx="100" cy="100" r="90" fill="none" stroke="var(--bot-cyan)" strokeWidth="16" strokeDasharray="113 452" strokeDashoffset="-449" opacity="0.2" />
                 
                 {/* Active Value Arc */}
                 {displayScore > 0 && (
                   <circle cx="100" cy="100" r="90" fill="none" stroke={score.color} strokeWidth="16" strokeDasharray={`${displayScore * 5.65} 1000`} className="transition-all duration-1000 ease-out" />
                 )}
               </svg>
               
               {/* Score marker */}
               {displayScore > 0 && (
                 <svg viewBox="0 0 200 200" className="absolute inset-0 w-full h-full drop-shadow-md transition-all duration-1000 ease-out">
                   <circle cx={gx.toFixed(1)} cy={gy.toFixed(1)} r="12" fill="white" stroke={score.color} strokeWidth="4" />
                   <circle cx={gx.toFixed(1)} cy={gy.toFixed(1)} r="3.5" fill={score.color} />
                 </svg>
               )}
               
               <div className="absolute inset-0 flex flex-col items-center justify-center pt-2">
                 <span className="font-display font-bold text-6xl ij-number-transition tracking-tighter" style={{ color: score.color }}>
                   {displayScore > 0 ? displayScore : "?"}
                 </span>
                 <span className="text-xs font-bold uppercase tracking-widest mt-1" style={{ color: score.color }}>
                   {score.label}
                 </span>
               </div>
            </div>

            {/* Factors List */}
            <div className="space-y-3 min-h-[120px]">
              {score.factors.map((factor, i) => (
                <div key={i} className="flex items-center justify-between text-sm font-semibold p-2 rounded-lg bg-gray-50 ij-animate-fade-up">
                  <span className="text-[var(--bot-navy)]">{factor.name}</span>
                  <div className="flex items-center gap-2">
                    <span className="text-[var(--bot-text)]">{factor.val}</span>
                    {factor.impact === 'up' && <ArrowUp className="w-4 h-4 text-[var(--bot-cyan)]" />}
                    {factor.impact === 'down' && <ArrowDown className="w-4 h-4 text-[var(--bot-red)]" />}
                    {factor.impact === 'neutral' && <ChevronRight className="w-4 h-4 text-[var(--bot-amber)]" />}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="lg:w-[60%]">
          {/* Section 1: Hero */}
          <section ref={setRef("hero")} className="min-h-[80vh] flex flex-col justify-center relative pb-32">
            <div className="ij-animate-fade-up inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white border border-[var(--bot-border)] text-xs font-bold uppercase tracking-widest text-[var(--bot-navy)] mb-8 shadow-sm">
              <span className="w-2 h-2 rounded-full bg-[var(--bot-cyan)] animate-pulse"></span>
              The Single Metric
            </div>
            
            <h1 className="ij-animate-fade-up ij-delay-1 font-display text-5xl md:text-7xl font-bold text-[var(--bot-navy)] leading-[1.05] mb-8">
              Every body has a <br/>
              <span className="text-[var(--bot-cyan)]">baseline.</span>
            </h1>
            
            <p className="ij-animate-fade-up ij-delay-2 text-xl text-[var(--bot-text)] mb-10 leading-relaxed max-w-xl">
              We compress millions of lipid molecules into a single, tracking score from 0-100. 
              The Brain Omega Index isn't just a number—it's the sum of your cellular architecture.
            </p>

            <div className="ij-animate-fade-up ij-delay-3 flex flex-col sm:flex-row items-center gap-4">
              <button 
                onClick={ctaClick}
                className="w-full sm:w-auto bg-[var(--bot-navy)] hover:bg-[#0F172A] text-white px-8 py-4 rounded-full text-base font-bold tracking-wide transition-all shadow-xl hover:-translate-y-1 flex items-center justify-center gap-2"
              >
                FIND YOUR NUMBER <ArrowRight className="w-5 h-5" />
              </button>
            </div>

            {/* Mobile Score Preview (since sticky is hidden on lg) */}
            <div className="mt-16 lg:hidden ij-glass rounded-2xl p-6 border-t-4 border-[var(--bot-red)]">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-xs font-bold uppercase tracking-widest text-[var(--bot-text)] mb-1">Example Score</div>
                  <div className="font-display text-4xl font-bold text-[var(--bot-red)]">42<span className="text-xl text-[var(--bot-text)]">/100</span></div>
                </div>
                <div className="text-right">
                  <div className="px-3 py-1 bg-[#FEE2E2] text-[var(--bot-red)] text-xs font-bold uppercase tracking-widest rounded-full">Needs Work</div>
                </div>
              </div>
            </div>
          </section>

          {/* Section 2: DHA */}
          <section ref={setRef("dha")} className="min-h-[80vh] flex flex-col justify-center py-20 border-t border-[var(--bot-border)]">
            <div className="w-16 h-16 bg-[var(--bot-cyan)] rounded-2xl flex items-center justify-center text-white mb-8 shadow-lg shadow-[var(--bot-cyan)]/20">
              <Brain className="w-8 h-8" />
            </div>
            <h2 className="font-display text-4xl md:text-5xl font-bold text-[var(--bot-navy)] mb-6">
              It starts with <span className="text-[var(--bot-cyan)]">DHA.</span>
            </h2>
            <p className="text-lg text-[var(--bot-text)] mb-8 leading-relaxed max-w-xl">
              DHA is the primary structural lipid of your brain. It literally builds the membranes of your neurons. A higher DHA percentage pushes your Index up significantly.
            </p>
            
            <div className="bg-white rounded-2xl p-6 border border-[var(--bot-border)] shadow-sm max-w-xl">
              <div className="flex items-start gap-4">
                <Info className="w-6 h-6 text-[var(--bot-cyan)] shrink-0 mt-1" />
                <div>
                  <p className="font-semibold text-[var(--bot-navy)] italic mb-2">
                    "Risk for incident AD in the highest RBC DHA quintile (Q5) was 49% lower compared with the lowest quintile (Q1)."
                  </p>
                  <p className="text-xs font-bold uppercase tracking-widest text-[var(--bot-text)]">— Sala-Vila et al., Nutrients 2022</p>
                </div>
              </div>
            </div>
          </section>

          {/* Section 3: EPA */}
          <section ref={setRef("epa")} className="min-h-[80vh] flex flex-col justify-center py-20 border-t border-[var(--bot-border)]">
            <div className="w-16 h-16 bg-[var(--bot-amber)] rounded-2xl flex items-center justify-center text-white mb-8 shadow-lg shadow-[var(--bot-amber)]/20">
              <Activity className="w-8 h-8" />
            </div>
            <h2 className="font-display text-4xl md:text-5xl font-bold text-[var(--bot-navy)] mb-6">
              Supported by <span className="text-[var(--bot-amber)]">EPA.</span>
            </h2>
            <p className="text-lg text-[var(--bot-text)] mb-8 leading-relaxed max-w-xl">
              While DHA provides structure, EPA modulates inflammation. Optimal levels of both fatty acids working together create a resilient cellular environment, further elevating your score.
            </p>

            <div className="grid grid-cols-2 gap-4 max-w-xl">
              <div className="bg-white p-6 rounded-2xl border border-[var(--bot-border)]">
                <div className="text-3xl font-display font-bold text-[var(--bot-navy)] mb-2">DHA</div>
                <div className="text-sm font-semibold text-[var(--bot-text)]">Structure & Function</div>
              </div>
              <div className="bg-white p-6 rounded-2xl border border-[var(--bot-border)]">
                <div className="text-3xl font-display font-bold text-[var(--bot-navy)] mb-2">EPA</div>
                <div className="text-sm font-semibold text-[var(--bot-text)]">Inflammation & Mood</div>
              </div>
            </div>
          </section>

          {/* Section 4: Ratios */}
          <section ref={setRef("ratios")} className="min-h-[80vh] flex flex-col justify-center py-20 border-t border-[var(--bot-border)]">
            <div className="w-16 h-16 bg-[var(--bot-navy)] rounded-2xl flex items-center justify-center text-white mb-8 shadow-lg">
              <ShieldCheck className="w-8 h-8 text-[var(--bot-cyan)]" />
            </div>
            <h2 className="font-display text-4xl md:text-5xl font-bold text-[var(--bot-navy)] mb-6">
              Balanced by <span className="text-[var(--bot-cyan)]">Ratios.</span>
            </h2>
            <p className="text-lg text-[var(--bot-text)] mb-8 leading-relaxed max-w-xl">
              Absolute levels aren't enough. We analyze the tension between pro-inflammatory Omega-6s and anti-inflammatory Omega-3s. A tight ratio locks in an Optimal Index score.
            </p>

            <div className="space-y-4 max-w-xl">
              <div className="bg-white rounded-xl p-5 border border-[var(--bot-border)] flex items-center justify-between">
                <div>
                  <div className="font-bold text-[var(--bot-navy)]">AA:EPA Ratio</div>
                  <div className="text-sm text-[var(--bot-text)]">Cellular inflammation balance</div>
                </div>
                <div className="text-right">
                  <div className="font-display font-bold text-xl text-[var(--bot-cyan)]">&lt; 3:1</div>
                  <div className="text-[10px] font-bold uppercase tracking-widest text-[var(--bot-cyan)]">Optimal Target</div>
                </div>
              </div>
              <div className="bg-white rounded-xl p-5 border border-[var(--bot-border)] flex items-center justify-between">
                <div>
                  <div className="font-bold text-[var(--bot-navy)]">Omega-6 : Omega-3</div>
                  <div className="text-sm text-[var(--bot-text)]">Overall dietary lipid balance</div>
                </div>
                <div className="text-right">
                  <div className="font-display font-bold text-xl text-[var(--bot-cyan)]">&lt; 4:1</div>
                  <div className="text-[10px] font-bold uppercase tracking-widest text-[var(--bot-cyan)]">Optimal Target</div>
                </div>
              </div>
            </div>
          </section>

          {/* Section 5: CTA */}
          <section ref={setRef("cta")} className="min-h-[70vh] flex flex-col justify-center py-20 border-t border-[var(--bot-border)]">
            <h2 className="font-display text-5xl md:text-7xl font-bold text-[var(--bot-navy)] mb-6">
              What's your <br/>number?
            </h2>
            <p className="text-xl text-[var(--bot-text)] mb-10 leading-relaxed max-w-xl">
              A standard blood panel ignores these critical biomarkers. Stop guessing and get the clinical-grade data you need to optimize your cognitive span.
            </p>
            
            <div className="bg-white rounded-3xl p-8 border border-[var(--bot-border)] shadow-xl max-w-xl">
              <div className="flex flex-col sm:flex-row gap-6 items-center">
                <img src="/__mockup/images/bot-premium-kit.png" alt="Test Kit" className="w-32 h-32 object-cover rounded-xl" />
                <div>
                  <h3 className="font-bold text-xl text-[var(--bot-navy)] mb-2">Brain Omega Test Kit</h3>
                  <ul className="space-y-2 mb-6 text-sm text-[var(--bot-text)]">
                    <li className="flex items-center gap-2"><CheckIcon /> Simple at-home finger prick</li>
                    <li className="flex items-center gap-2"><CheckIcon /> CLIA-certified lab analysis</li>
                    <li className="flex items-center gap-2"><CheckIcon /> Full digital report & action plan</li>
                  </ul>
                  <button 
                    onClick={ctaClick}
                    className="w-full bg-[var(--bot-cyan)] hover:bg-[#009EDB] text-white px-6 py-3 rounded-full font-bold tracking-wide transition-colors"
                  >
                    ORDER NOW — $149
                  </button>
                </div>
              </div>
            </div>
          </section>

        </div>
      </div>
      
      {/* Footer */}
      <footer className="py-8 px-6 bg-white border-t border-[var(--bot-border)] text-sm text-[var(--bot-text)] text-center md:text-left relative z-10">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-3 font-bold text-[var(--bot-navy)] uppercase tracking-wider text-xs">
            <img src="/__mockup/images/brand-bot-logo.png" className="h-4" />
            © {new Date().getFullYear()} Brain Omega Test
          </div>
          <div className="flex gap-6 font-semibold uppercase tracking-wider text-xs">
            <a href="#" className="hover:text-[var(--bot-cyan)]">Terms</a>
            <a href="#" className="hover:text-[var(--bot-cyan)]">Privacy</a>
            <a href="#" className="hover:text-[var(--bot-cyan)]">Contact</a>
          </div>
        </div>
        <div className="max-w-7xl mx-auto mt-6 text-xs text-gray-500 max-w-4xl text-left">
          *These statements have not been evaluated by the Food and Drug Administration. This product is not intended to diagnose, treat, cure, or prevent any disease.
        </div>
      </footer>
    </div>
  );
}

function CheckIcon() {
  return <svg className="w-4 h-4 text-[var(--bot-cyan)]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>;
}
