import React, { useEffect, useRef } from "react";
import "./EditorialScience.css";

export function EditorialScience() {
  const observerRef = useRef<IntersectionObserver | null>(null);

  useEffect(() => {
    observerRef.current = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("bot-editorial-fade-up");
            observerRef.current?.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );

    const elements = document.querySelectorAll(".reveal");
    elements.forEach((el) => observerRef.current?.observe(el));

    return () => observerRef.current?.disconnect();
  }, []);

  return (
    <div className="bot-editorial min-h-screen selection:bg-slate-800 selection:text-white pb-24">
      {/* Navigation */}
      <nav className="flex items-center justify-between px-8 py-6 max-w-7xl mx-auto border-b border-gray-200">
        <div className="font-bold tracking-widest text-sm uppercase">Brain Omega Test</div>
        <button className="text-xs font-semibold uppercase tracking-wider bg-slate-900 text-white px-6 py-2.5 rounded-full hover:bg-slate-800 transition-colors">
          Order Test
        </button>
      </nav>

      {/* Hero Header */}
      <header className="max-w-5xl mx-auto px-6 pt-20 pb-16 text-center reveal opacity-0">
        <div className="text-sm font-semibold tracking-widest text-yellow-600 uppercase mb-6">A Scientific Report</div>
        <h1 className="bot-editorial-serif text-5xl md:text-7xl font-bold text-slate-900 leading-tight mb-8">
          The Membrane That <br className="hidden md:block" /> Guards Your Mind
        </h1>
        <p className="text-lg md:text-xl text-slate-600 max-w-2xl mx-auto leading-relaxed">
          For decades, we’ve looked inside the skull for the origins of cognitive decline. But emerging science suggests the answers might be written in the very structure of our red blood cells.
        </p>
      </header>

      {/* Lead Image */}
      <div className="w-full max-w-6xl mx-auto px-6 mb-20 reveal opacity-0">
        <div className="aspect-[16/9] w-full overflow-hidden rounded-sm">
          <img 
            src="/__mockup/images/bot-editorial-cells.png" 
            alt="Microscopic view of red blood cells" 
            className="w-full h-full object-cover hover:scale-105 transition-transform duration-1000"
          />
        </div>
        <p className="text-xs text-slate-500 mt-3 text-right uppercase tracking-wider">Fig 1. Omega-3 fatty acids integrating into red blood cell membranes.</p>
      </div>

      {/* Article Body */}
      <article className="max-w-3xl mx-auto px-6 text-slate-800 text-lg leading-relaxed space-y-8">
        <p className="drop-cap reveal opacity-0">
          The human brain is an exquisitely complex machine, and nearly 60% of its dry weight is fat. Among these structural lipids, Docosahexaenoic Acid (DHA) stands out as arguably the most critical. It weaves itself into the membranes of neurons, facilitating rapid signal transmission and robust synaptic plasticity. Yet, the modern Western diet has quietly stripped this essential molecule from our plates, leading to a silent, systemic deficiency that scientists are only now beginning to understand.
        </p>

        <p className="reveal opacity-0">
          When we don't consume enough DHA, the brain struggles to maintain the integrity of its neural networks. Over decades, this subtle structural compromise can compound. While the effects might not be felt at age 30 or 40, researchers have identified a stark correlation between long-term Omega-3 status and cognitive longevity later in life.
        </p>

        <blockquote className="bot-editorial-quote reveal opacity-0">
          “Risk for incident AD in the highest RBC DHA quintile (Q5) was 49% lower compared with the lowest quintile (Q1).” <br/>
          <span className="text-sm font-sans font-normal text-slate-500 mt-4 block">— Sala-Vila et al., Nutrients 2022</span>
        </blockquote>

        <p className="reveal opacity-0">
          This observation is profound. A 49% lower risk of incident Alzheimer's disease was observed in those with the highest DHA levels in their red blood cells. It implies that understanding your current DHA status isn't just a matter of general wellness; it's a vital metric for long-term cognitive strategy. 
        </p>

        <div className="my-16 grid grid-cols-1 md:grid-cols-2 gap-8 items-center reveal opacity-0">
          <div>
            <img 
              src="/__mockup/images/bot-editorial-brain.png" 
              alt="Abstract brain waves" 
              className="w-full h-auto rounded-sm"
            />
          </div>
          <div>
            <h3 className="bot-editorial-serif text-3xl font-bold text-slate-900 mb-4">The Index of Insight</h3>
            <p className="text-base text-slate-600">
              Blood plasma levels fluctuate wildly based on what you ate yesterday. To get a true picture of tissue integration, science looks to the Red Blood Cell (RBC) membrane. Because red blood cells live for about 120 days, measuring their fatty acid composition provides a stable, long-term reflection of the brain's structural environment.
            </p>
          </div>
        </div>

        <p className="reveal opacity-0">
          This realization led to the development of the <strong>Brain Omega Test</strong>—a precision diagnostic tool that brings advanced laboratory lipidomic analysis directly to your home. It goes far beyond a generic "cholesterol panel" to quantify the exact ratio of critical fats that your body is using to build its cells.
        </p>

        <h2 className="bot-editorial-serif text-3xl font-bold text-slate-900 mt-12 mb-6 reveal opacity-0">Decoding the Brain Omega Index</h2>
        <p className="reveal opacity-0 mb-8">
          The test distills complex lipid chemistry into a singular, actionable metric: the Brain Omega Index. Graded on a scale of 0 to 100, it categorizes your neurological fatty acid profile into three distinct tiers:
        </p>

        <div className="space-y-6 reveal opacity-0">
          <div className="flex flex-col md:flex-row border-t border-slate-200 pt-6">
            <div className="w-48 font-bold text-slate-900 uppercase tracking-wider text-sm flex items-center mb-2 md:mb-0">
              <span className="w-3 h-3 rounded-full bg-red-600 mr-3"></span> Needs Work (0–44)
            </div>
            <div className="flex-1 text-slate-600 text-base">
              A profile dominated by inflammatory Omega-6s, indicating a structural deficit of DHA and EPA. Immediate dietary intervention is highly recommended.
            </div>
          </div>
          
          <div className="flex flex-col md:flex-row border-t border-slate-200 pt-6">
            <div className="w-48 font-bold text-slate-900 uppercase tracking-wider text-sm flex items-center mb-2 md:mb-0">
              <span className="w-3 h-3 rounded-full bg-yellow-500 mr-3"></span> Fair (45–79)
            </div>
            <div className="flex-1 text-slate-600 text-base">
              Average levels for a Western diet, but below the threshold associated with optimal cognitive protection. Targeted supplementation can bridge the gap.
            </div>
          </div>

          <div className="flex flex-col md:flex-row border-t border-b border-slate-200 py-6">
            <div className="w-48 font-bold text-slate-900 uppercase tracking-wider text-sm flex items-center mb-2 md:mb-0">
              <span className="w-3 h-3 rounded-full bg-teal-500 mr-3"></span> Optimal (80–100)
            </div>
            <div className="flex-1 text-slate-600 text-base">
              A robust membrane profile closely matching the cohorts associated with the lowest risk of cognitive decline. Maintain current lifestyle habits.
            </div>
          </div>
        </div>

        <p className="reveal opacity-0 mt-8">
          Alongside the core index, the report details specific analytes: DHA, EPA, total Omega-3 Index, the AA:EPA inflammatory ratio, and the Omega-6:Omega-3 balance. It provides the exact data required to optimize your cellular architecture.
        </p>

        {/* Conclusion & CTA */}
        <div className="mt-20 bg-slate-900 text-white rounded-sm p-10 md:p-16 text-center reveal opacity-0">
          <h2 className="bot-editorial-serif text-4xl mb-6">Knowledge is the Foundation</h2>
          <p className="text-slate-300 text-lg max-w-xl mx-auto mb-10">
            You cannot optimize what you do not measure. Discover the precise fatty acid composition of your cellular membranes with a simple, at-home blood collection kit.
          </p>
          <div className="bg-white/5 p-8 rounded-sm max-w-2xl mx-auto flex flex-col md:flex-row items-center gap-8 mb-10 border border-white/10">
            <div className="w-full md:w-1/2">
              <img src="/__mockup/images/bot-editorial-product.png" alt="Brain Omega Test Kit" className="w-full rounded-sm shadow-2xl" />
            </div>
            <div className="w-full md:w-1/2 text-left">
              <h4 className="text-xl font-bold mb-2">Brain Omega Test</h4>
              <ul className="text-sm text-slate-400 space-y-2 mb-6">
                <li>• At-home finger-prick collection</li>
                <li>• CLIA-certified lab analysis</li>
                <li>• Comprehensive lipidomic report</li>
                <li>• Personalized actionable insights</li>
              </ul>
              <button className="w-full bg-white text-slate-900 font-bold uppercase tracking-wider py-4 rounded-sm hover:bg-slate-100 transition-colors">
                Order Your Test
              </button>
            </div>
          </div>
          <p className="text-xs text-slate-500 uppercase tracking-widest">Ships within 24 hours</p>
        </div>
      </article>

      <footer className="max-w-5xl mx-auto px-6 mt-32 text-center text-slate-400 text-sm reveal opacity-0">
        <div className="w-12 h-[1px] bg-slate-300 mx-auto mb-8"></div>
        <p className="mb-4">Brain Omega Test is a diagnostic tool intended to monitor dietary fatty acid intake. It is not intended to diagnose, treat, cure, or prevent any disease.</p>
        <p>© 2025 Brain Omega Test. All rights reserved.</p>
      </footer>
    </div>
  );
}
