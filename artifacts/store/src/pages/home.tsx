import React, { useEffect, useState } from 'react';
import { Link } from 'wouter';
import { Button } from '@/components/ui/button';
import { ProductCard } from '@/components/ui/product-card';
import { MOCK_PRODUCTS } from '@/data/products';
import { ArrowRight, ArrowUpRight, Activity, ShieldCheck, Microscope, Droplets, FileBarChart, TrendingUp } from 'lucide-react';
import { TrendChart } from '@/components/results/TrendChart';
import { OmegaFlowVisualization, OmegaFlowHeroCard } from '@/components/results/OmegaFlowVisualization';
import { YOU, LATEST, tierFor, tierColor } from '@/data/sampleResults';
import brandmark from '@/assets/brand/brandmark.png';
import botSeal from '@/assets/brand/bot-seal.png';
import botWordmark from '@/assets/brand/bot-wordmark.png';
import botFavicon from '@/assets/brand/brand-bot-favicon.svg';
import { PanelSection } from '@/components/panel-section';

export default function Home() {
  const featuredProducts = MOCK_PRODUCTS.slice(0, 3);
  const [loaded, setLoaded] = useState(false);
  const [heroView, setHeroView] = useState<'report' | 'trend' | 'index'>('report');

  useEffect(() => {
    const t = setTimeout(() => setLoaded(true), 100);
    const interval = setInterval(() => {
      setHeroView((v) => (v === 'report' ? 'trend' : v === 'trend' ? 'index' : 'report'));
    }, 7000);
    return () => {
      clearTimeout(t);
      clearInterval(interval);
    };
  }, []);

  const score = LATEST.score;
  const angle = ((score * 3.6 - 90) * Math.PI) / 180;
  const gx = 100 + 90 * Math.cos(angle);
  const gy = 100 + 90 * Math.sin(angle);
  const first = YOU.history[0];
  const delta = score - first.score;

  return (
    <div className="flex flex-col w-full bg-[var(--bot-bg)] text-[var(--bot-navy)] font-sans selection:bg-[#00AEEF] selection:text-white">

      {/* Hero Section — Index Report design */}
      <section className="pt-16 pb-24 px-6 overflow-hidden relative">
        <div className="absolute top-0 right-0 w-2/3 h-full bg-white -skew-x-12 translate-x-32 -z-0 hidden lg:block border-l border-[var(--bot-border)]" />
        <div className="absolute -top-40 right-20 w-[600px] h-[600px] bg-[var(--bot-cyan)] opacity-[0.03] rounded-full blur-[120px] -z-0" />

        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center relative z-10">
          <div className="lg:col-span-5 max-w-xl">
            <div className="ir-animate-fade-up mb-10 w-full max-w-[640px] bg-white border border-[var(--bot-border)] rounded-2xl px-8 py-7 shadow-[0_2px_10px_rgba(29,41,57,0.04)]">
              <div className="flex items-center gap-6">
                <img src={botSeal} alt="Brain Omega Test seal" className="w-28 h-28 object-contain shrink-0" />
                <img src={botWordmark} alt="Brain Omega Test" className="flex-1 min-w-0 h-auto object-contain" />
              </div>
            </div>

            <h1 className="ir-animate-fade-up ir-delay-1 font-display text-4xl md:text-5xl font-bold text-[var(--bot-navy)] leading-[1.1] mb-6">
              The most important blood test for your <span className="text-[var(--bot-red)]">Brain</span><span className="text-[var(--bot-cyan)]">.</span>
            </h1>

            <p className="ir-animate-fade-up ir-delay-1 text-xl md:text-2xl font-display font-bold text-[var(--bot-navy)] mb-6 leading-snug">
              One drop of blood. No doctor's order required. <span className="text-[var(--bot-red)]">Information that will change your brain and your life.</span>
            </p>

            <p className="ir-animate-fade-up ir-delay-2 text-lg md:text-xl text-[var(--bot-text)] mb-8 leading-relaxed">
              Six brain-critical fatty acid analytes, measured with precision. One score. Your Brain Omega Index — the benchmark you'll track for a lifetime.
            </p>

            <div className="ir-animate-fade-up ir-delay-3 flex flex-col sm:flex-row items-center gap-4">
              <Button
                size="lg"
                className="w-full sm:w-auto h-auto bg-[var(--bot-cyan)] hover:bg-[#009EDB] text-white px-8 py-4 rounded-full text-base font-bold tracking-wide transition-all shadow-xl hover:-translate-y-1 flex items-center justify-center gap-2"
                asChild
              >
                <Link href="/brain-omega-test">
                  ORDER YOUR KIT <ArrowRight className="w-5 h-5" />
                </Link>
              </Button>
            </div>

          </div>

          <div className="lg:col-span-7 ir-animate-fade-up ir-delay-4 relative ir-perspective mt-10 lg:mt-0">
            {/* The Hero Document Visualization */}
            <div className="ir-glass-card rounded-2xl p-6 md:p-8 ir-3d-card relative mx-auto w-full max-w-[600px] bg-white">

              <div className="flex items-center justify-between border-b border-[var(--bot-border)] pb-4 mb-6">
                <div className="flex items-center gap-3">
                  <img src={botFavicon} alt="" className="w-8 h-8 object-contain" />
                  <div>
                    <div className="text-[10px] font-bold uppercase tracking-widest text-[var(--bot-text)]">Official Report</div>
                    <div className="font-display font-bold text-lg leading-none text-[var(--bot-navy)]">Brain Omega Test</div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="hidden sm:flex rounded-full border border-[var(--bot-border)] bg-[var(--bot-bg)] p-0.5">
                    {(['report', 'trend', 'index'] as const).map((v) => (
                      <button
                        key={v}
                        onClick={() => setHeroView(v)}
                        className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest transition-all ${
                          heroView === v ? 'bg-[var(--bot-navy)] text-white shadow' : 'text-[var(--bot-text)] hover:text-[var(--bot-navy)]'
                        }`}
                      >
                        {v === 'report' ? 'Results' : v === 'trend' ? 'Trend' : 'Index'}
                      </button>
                    ))}
                  </div>
                  <div className="text-right hidden md:block">
                    <div className="text-[10px] font-bold uppercase tracking-widest text-[var(--bot-text)]">Patient ID</div>
                    <div className="font-mono text-xs font-semibold text-[var(--bot-navy)]">BOT-9482-11</div>
                  </div>
                </div>
              </div>

              <div className="relative min-h-[460px]">
                {/* REPORT VIEW */}
                <div className={`transition-all duration-700 ${heroView === 'report' ? 'opacity-100 translate-y-0 relative' : 'opacity-0 -translate-y-3 absolute inset-0 pointer-events-none overflow-hidden'}`}>
                  <div className="flex flex-col md:flex-row gap-8 items-center mb-8">
                    <div className="relative w-48 shrink-0 aspect-square flex items-center justify-center">
                      <svg viewBox="0 0 200 200" className="w-full h-full transform -rotate-90">
                        <circle cx="100" cy="100" r="90" fill="none" stroke="var(--bot-bg)" strokeWidth="12" />
                        <circle cx="100" cy="100" r="90" fill="none" stroke="var(--bot-red)" strokeWidth="12" strokeDasharray="248 317" strokeDashoffset="-3" />
                        <circle cx="100" cy="100" r="90" fill="none" stroke="var(--bot-amber)" strokeWidth="12" strokeDasharray="186 379" strokeDashoffset="-257" />
                        <circle cx="100" cy="100" r="90" fill="none" stroke="var(--bot-cyan)" strokeWidth="12" strokeDasharray="113 452" strokeDashoffset="-449" />
                      </svg>

                      {loaded && (
                        <svg viewBox="0 0 200 200" className="absolute inset-0 w-full h-full drop-shadow-sm">
                          <circle cx={gx.toFixed(1)} cy={gy.toFixed(1)} r="10" fill="white" stroke="var(--bot-navy)" strokeWidth="3" />
                          <circle cx={gx.toFixed(1)} cy={gy.toFixed(1)} r="3" fill="var(--bot-navy)" />
                        </svg>
                      )}

                      <div className="absolute inset-0 flex flex-col items-center justify-center pt-1">
                        <div className="text-[10px] font-bold uppercase tracking-widest text-[var(--bot-text)] mb-1">Index Score</div>
                        <span className="font-display font-bold text-5xl text-[var(--bot-navy)] tracking-tighter leading-none">
                          {loaded ? score : '0'}
                        </span>
                        <span className="text-xs font-bold uppercase tracking-widest text-[var(--bot-cyan)] mt-1 px-2 py-0.5 bg-[#CFFAFE] rounded-sm">{tierFor(score)}</span>
                      </div>
                    </div>

                    <div className="flex-1">
                      <h3 className="font-display font-bold text-xl text-[var(--bot-navy)] mb-2">Your Brain Omega Index</h3>
                      <p className="text-sm text-[var(--bot-text)] leading-relaxed mb-4">
                        Your score reflects the levels of neuroprotective fatty acids measured in your red blood cell membranes — one clear number, tracked over time.
                      </p>
                      <div className="grid grid-cols-3 gap-2">
                        <div className="p-2 bg-[var(--bot-bg)] rounded-md border border-[var(--bot-border)] text-center">
                          <div className="text-[10px] font-bold text-[var(--bot-red)] uppercase tracking-wider mb-1">Needs Work</div>
                          <div className="text-xs font-semibold text-[var(--bot-navy)]">0-44</div>
                        </div>
                        <div className="p-2 bg-[var(--bot-bg)] rounded-md border border-[var(--bot-border)] text-center">
                          <div className="text-[10px] font-bold text-[var(--bot-amber)] uppercase tracking-wider mb-1">Fair</div>
                          <div className="text-xs font-semibold text-[var(--bot-navy)]">45-79</div>
                        </div>
                        <div className="p-2 bg-[#CFFAFE] border border-[var(--bot-cyan)] rounded-md text-center">
                          <div className="text-[10px] font-bold text-[var(--bot-cyan)] uppercase tracking-wider mb-1">Optimal</div>
                          <div className="text-xs font-semibold text-[var(--bot-navy)]">80-100</div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div className="text-[10px] font-bold uppercase tracking-widest text-[var(--bot-text)] border-b border-[var(--bot-border)] pb-2 mb-4">Detailed Biomarkers</div>
                    {LATEST.analytes.map((a) => (
                      <div key={a.name} className="flex items-center gap-4">
                        <div className="w-32 shrink-0">
                          <div className="text-xs font-bold text-[var(--bot-navy)] uppercase tracking-wider">{a.name}</div>
                        </div>
                        <div className="flex-1 relative h-3 bg-[var(--bot-bg)] rounded-full overflow-hidden">
                          <div className="absolute top-0 left-0 h-full ir-spectrum-bar w-full opacity-30" />
                          {loaded && (
                            <div className="absolute top-0 left-0 h-full ir-progress-fill rounded-full" style={{ width: `${a.pos}%`, background: a.color }} />
                          )}
                        </div>
                        <div className="w-16 text-right">
                          <div className="text-sm font-bold text-[var(--bot-navy)]">{a.value}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* TREND VIEW */}
                <div className={`transition-all duration-700 ${heroView === 'trend' ? 'opacity-100 translate-y-0 relative' : 'opacity-0 translate-y-3 absolute inset-0 pointer-events-none overflow-hidden'}`}>
                  <div className="flex items-center justify-between pb-4 mb-4 border-b border-[var(--bot-border)]">
                    <div>
                      <div className="text-[10px] font-bold uppercase tracking-widest text-[var(--bot-text)]">Retest Every 90 Days</div>
                      <div className="font-display font-bold text-xl text-[var(--bot-navy)] flex items-center gap-2">
                        <TrendingUp className="w-5 h-5 text-[var(--bot-cyan)]" />
                        Index Trend — 4 Tests
                      </div>
                    </div>
                    <div className="text-right">
                      <span className="font-display font-bold text-3xl text-[var(--bot-navy)] leading-none">
                        {first.score} <span className="text-base text-[#94A3B8]">→</span> {score}
                      </span>
                      <div
                        className="mt-1 inline-block px-2.5 py-0.5 rounded-full text-[10px] font-bold text-white uppercase tracking-widest"
                        style={{ backgroundColor: tierColor(score) }}
                      >
                        +{delta} since {first.date}
                      </div>
                    </div>
                  </div>
                  <TrendChart history={YOU.history} height={300} />
                  <div className="mt-4 flex flex-wrap items-center justify-center gap-5 text-[9px] font-bold uppercase tracking-widest text-[var(--bot-text)]">
                    <span className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-[var(--bot-red)]" /> Needs Work 0-44</span>
                    <span className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-[var(--bot-amber)]" /> Fair 45-79</span>
                    <span className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-[var(--bot-cyan)]" /> Optimal 80-100</span>
                  </div>
                </div>

                {/* INDEX VIEW */}
                <div className={`transition-all duration-700 ${heroView === 'index' ? 'opacity-100 translate-y-0 relative' : 'opacity-0 translate-y-3 absolute inset-0 pointer-events-none overflow-hidden'}`}>
                  {heroView === 'index' && <OmegaFlowHeroCard />}
                </div>
              </div>
            </div>

            {/* Decorative background cards */}
            <div className="absolute top-6 -right-6 w-full max-w-[600px] h-full bg-white rounded-2xl opacity-50 transform rotate-3 border border-[var(--bot-border)] -z-10 shadow-lg" />
            <div className="absolute top-12 -right-12 w-full max-w-[600px] h-full bg-[var(--bot-bg)] rounded-2xl opacity-80 transform rotate-6 border border-[var(--bot-border)] -z-20" />
          </div>
        </div>
      </section>

      {/* Science Quote Section */}
      <section className="py-24 px-6 bg-[var(--bot-navy)] text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-full h-1 ir-spectrum-bar" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[var(--bot-cyan)] opacity-5 rounded-full blur-[100px] pointer-events-none" />

        <div className="max-w-4xl mx-auto text-center relative z-10">
          <img src={brandmark} alt="" className="w-12 h-12 mx-auto mb-8 opacity-20 brightness-0 invert object-contain" />
          <h2 className="font-display text-3xl md:text-5xl font-bold mb-8 leading-tight">
            "Risk for incident AD in the highest RBC DHA quintile (Q5) was <span className="text-[var(--bot-cyan)]">49% lower</span> compared with the lowest quintile (Q1)."
          </h2>
          <p className="text-sm font-bold uppercase tracking-widest text-[var(--bot-cyan)]">
            — Sala-Vila et al., Nutrients 2022
          </p>
        </div>
      </section>

      {/* Brain Omega Index — Pulse Dots visualization */}
      <OmegaFlowVisualization />

      {/* Inside the Report */}
      <section className="py-24 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="font-display text-4xl font-bold text-[var(--bot-navy)] mb-4">Inside the Report</h2>
            <p className="text-lg text-[var(--bot-text)] max-w-2xl mx-auto">
              Your results are delivered in a comprehensive digital dashboard and printable PDF, translating complex lab data into clear action.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-[var(--bot-bg)] rounded-2xl p-8 border border-[var(--bot-border)]">
              <div className="w-12 h-12 rounded-xl bg-white border border-[var(--bot-border)] flex items-center justify-center mb-6 text-[var(--bot-cyan)]">
                <FileBarChart className="w-6 h-6" />
              </div>
              <h3 className="font-display text-xl font-bold text-[var(--bot-navy)] mb-3">Your Brain's Report Card</h3>
              <p className="text-[var(--bot-text)] leading-relaxed">Six brain biomarkers, one definitive grade: your Brain Omega Index.</p>
            </div>
            <div className="bg-[var(--bot-bg)] rounded-2xl p-8 border border-[var(--bot-border)]">
              <div className="w-12 h-12 rounded-xl bg-white border border-[var(--bot-border)] flex items-center justify-center mb-6 text-[var(--bot-amber)]">
                <Activity className="w-6 h-6" />
              </div>
              <h3 className="font-display text-xl font-bold text-[var(--bot-navy)] mb-3">Where You Stand, Marker by Marker</h3>
              <p className="text-[var(--bot-text)] leading-relaxed">Every analyte measured and plotted on its own scale for easy understanding and interpretation.</p>
            </div>
            <div className="bg-[var(--bot-bg)] rounded-2xl p-8 border border-[var(--bot-border)]">
              <div className="w-12 h-12 rounded-xl bg-white border border-[var(--bot-border)] flex items-center justify-center mb-6 text-[var(--bot-red)]">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <h3 className="font-display text-xl font-bold text-[var(--bot-navy)] mb-3">Built to Move Your Score</h3>
              <p className="text-[var(--bot-text)] leading-relaxed">Recommendations personalized to your exact results — built to improve and optimize your next test.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Biomarkers Breakdown */}
      <PanelSection />

      {/* Clinical Protocols */}
      <section className="py-24 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row items-end justify-between mb-12 gap-6 pb-6 border-b border-[var(--bot-border)]">
            <div className="max-w-2xl">
              <div className="text-[var(--bot-cyan)] text-sm font-bold uppercase tracking-widest mb-4">After Your Results</div>
              <h2 className="font-display text-4xl md:text-5xl font-bold text-[var(--bot-navy)]">Clinical Protocols</h2>
            </div>
            <Button variant="ghost" className="text-[var(--bot-navy)] uppercase tracking-widest font-bold text-xs hover:bg-[var(--bot-bg)] hidden md:flex" asChild>
              <Link href="/products">View All Protocols <ArrowUpRight className="ml-2 w-4 h-4" /></Link>
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          <div className="mt-12 text-center md:hidden">
            <Button variant="outline" size="lg" className="w-full h-14 text-sm uppercase tracking-widest font-bold border-[var(--bot-border)] text-[var(--bot-navy)] bg-white" asChild>
              <Link href="/products">View All Protocols</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Footer CTA */}
      <section className="py-32 px-6 text-center bg-[var(--bot-bg)] relative">
        <div className="absolute bottom-0 left-0 w-full h-1 ir-spectrum-bar" />
        <div className="max-w-3xl mx-auto">
          <img src={brandmark} alt="" className="w-16 h-16 mx-auto mb-8 object-contain" />
          <h2 className="font-display text-4xl md:text-5xl font-bold text-[var(--bot-navy)] mb-6">Quantify your cognitive future.</h2>
          <p className="text-xl text-[var(--bot-text)] mb-10">Get the clinical-grade at-home test for $199.</p>
          <Button
            size="lg"
            className="h-auto bg-[var(--bot-cyan)] hover:bg-[#009EDB] text-white px-10 py-5 rounded-full text-lg font-bold tracking-wide transition-all shadow-xl hover:-translate-y-1 inline-flex items-center gap-2"
            asChild
          >
            <Link href="/brain-omega-test">
              ORDER THE TEST <ArrowRight className="w-5 h-5" />
            </Link>
          </Button>
        </div>
      </section>

    </div>
  );
}
