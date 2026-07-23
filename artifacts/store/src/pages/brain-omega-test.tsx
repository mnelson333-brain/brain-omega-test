import React from 'react';
import { MOCK_PRODUCTS } from '@/data/products';
import { Link } from 'wouter';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { ArrowRight, Check, Shield, Activity, BarChart, FlaskConical, Droplet, Mail, FileBarChart, TrendingUp, Users, Microchip, ShieldCheck } from 'lucide-react';
import { useCartContext } from '@/hooks/use-cart-context';
import { SampleReportCard } from '@/components/results/SampleReportCard';
import { TrendChart } from '@/components/results/TrendChart';
import { FamilyDashboard } from '@/components/results/FamilyDashboard';
import { BrainOmegaIndexExplainer } from '@/components/results/BrainOmegaIndexExplainer';
import { OmegaFlowVisualization } from '@/components/results/OmegaFlowVisualization';
import { YOU, LATEST, tierColor } from '@/data/sampleResults';
import botFavicon from '@/assets/brand/brand-bot-favicon.svg';

export default function BrainOmegaTest() {
  const product = MOCK_PRODUCTS.find(p => p.handle === 'brain-omega-test');
  const { addItem } = useCartContext();

  if (!product) return null;

  return (
    <div className="w-full bg-[var(--dash-bg)] text-[var(--dash-text)]">
      {/* Hero Section — Score Dashboard (graduated from White Clinical mockup) */}
      <section className="overflow-hidden border-b border-[#E2E8F0] relative bg-white flex flex-col lg:flex-row">

        {/* Left Column: Data Centerpiece */}
        <div className="flex-1 relative flex flex-col items-center justify-center p-8 lg:p-12 overflow-hidden min-h-[50vh] bg-white">
          {/* Subtle Clinical Grid Pattern */}
          <div
            className="absolute inset-0 opacity-[0.03] pointer-events-none"
            style={{
              backgroundImage: 'linear-gradient(#1D2939 1px, transparent 1px), linear-gradient(90deg, #1D2939 1px, transparent 1px)',
              backgroundSize: '40px 40px'
            }}
          />

          {/* Brand gradient edge bar */}
          <div
            className="absolute left-0 top-0 bottom-0 w-2 pointer-events-none"
            style={{ background: 'linear-gradient(180deg, #00AEEF 0%, #FDBA16 50%, #E61E26 100%)' }}
          />

          {/* Inner frame with corner accents */}
          <div className="absolute inset-6 border border-slate-200 rounded-2xl pointer-events-none" />
          <div className="absolute top-6 left-6 w-8 h-8 border-t-[3px] border-l-[3px] border-[var(--bot-cyan)] rounded-tl-2xl pointer-events-none" />
          <div className="absolute top-6 right-6 w-8 h-8 border-t-[3px] border-r-[3px] border-[var(--bot-gold)] rounded-tr-2xl pointer-events-none" />
          <div className="absolute bottom-6 left-6 w-8 h-8 border-b-[3px] border-l-[3px] border-[var(--bot-red)] rounded-bl-2xl pointer-events-none" />
          <div className="absolute bottom-6 right-6 w-8 h-8 border-b-[3px] border-r-[3px] border-[#1D2939] rounded-br-2xl pointer-events-none" />

          {/* Brand phrase above the gauge */}
          <div className="relative z-10 max-w-2xl text-center mt-6 mb-2 px-8">
            <h2 className="font-display font-bold text-4xl lg:text-5xl leading-tight text-[#1D2939]">
              <span className="text-[var(--bot-cyan)]">Measure,</span>{' '}
              <span className="text-[var(--bot-gold)]">Manage,</span>{' '}
              <span className="text-[var(--bot-red)]">Optimize</span>{' '}
              <span className="text-[#1D2939]">your</span>{' '}
              <span className="font-brand text-[var(--bot-red)]">Brain</span>
              <span className="block font-brand-light text-[#1D2939] mt-1">and your future</span>
            </h2>
            <p className="text-sm font-medium text-slate-500 mt-3">One score turns brain health from a guess into a plan.</p>
          </div>

          {/* Central Gauge UI */}
          <div className="relative z-10 w-full max-w-[520px] aspect-square flex items-center justify-center">
            <svg viewBox="0 0 400 400" className="absolute inset-0 w-full h-full drop-shadow-sm">
              <defs>
                <linearGradient id="score-gradient-hero" x1="0%" y1="100%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#E61E26" />
                  <stop offset="45%" stopColor="#FDBA16" />
                  <stop offset="100%" stopColor="#00AEEF" />
                </linearGradient>
              </defs>
              <circle
                cx="200" cy="200" r="160"
                fill="none"
                stroke="#F1F5F9"
                strokeWidth="20"
                strokeDasharray="753 1005"
                strokeDashoffset="-126"
                transform="rotate(90 200 200)"
                strokeLinecap="round"
              />
              <circle
                cx="200" cy="200" r="160"
                fill="none"
                stroke="url(#score-gradient-hero)"
                strokeWidth="24"
                strokeDasharray="617 1005"
                strokeDashoffset="-126"
                transform="rotate(90 200 200)"
                strokeLinecap="round"
                style={{ filter: 'saturate(1.25)' }}
              />
              <g opacity="1">
                {[...Array(40)].map((_, i) => {
                  const tickAngle = (i * 6.75) - 225;
                  if (tickAngle > 45) return null;
                  return (
                    <line
                      key={i}
                      x1="200" y1="20" x2="200" y2="30"
                      stroke="#CBD5E1" strokeWidth="2"
                      transform={`rotate(${tickAngle} 200 200)`}
                    />
                  );
                })}
              </g>
            </svg>

            {/* Gauge Content */}
            <div className="relative z-10 flex flex-col items-center justify-center text-center bg-white w-64 h-64 rounded-full shadow-[0_8px_40px_rgba(0,174,239,0.2)] border-[3px] border-[var(--bot-cyan)] ring-8 ring-[#00AEEF]/10 mt-8">
              <div className="font-display text-lg text-[var(--bot-red)] font-bold tracking-wide mb-1">
                Brain Omega Index
              </div>
              <div className="font-display text-[6rem] leading-none font-bold text-[var(--bot-cyan)] tracking-tight">
                82
              </div>
              <div className="text-[11px] text-slate-500 mt-2 font-medium max-w-[150px] leading-snug">
                Optimal cellular fluidity and low inflammation tone.
              </div>
            </div>

            {/* Orbiting Biomarker Chips */}
            <div className="absolute top-[12%] left-[4%] bg-white border-2 border-[var(--bot-cyan)] rounded-xl pl-2 pr-4 py-2 flex items-center gap-3 shadow-[0_2px_10px_rgba(0,174,239,0.2)] transform -translate-x-2 hover:translate-x-0 transition-transform cursor-default">
              <div className="w-8 h-8 rounded-full bg-[var(--bot-cyan)]/15 flex items-center justify-center">
                <div className="w-2 h-2 rounded-full bg-[var(--bot-cyan)]"></div>
              </div>
              <div className="flex flex-col">
                <span className="text-[11px] text-slate-500 font-bold leading-tight">Omega 3 Index</span>
                <span className="text-sm font-display font-bold text-[#1D2939] leading-tight">8.4%</span>
              </div>
            </div>

            <div className="absolute top-[15%] right-[2%] bg-white border-2 border-[#1D2939] rounded-xl pl-2 pr-4 py-2 flex items-center gap-3 shadow-[0_2px_10px_rgba(29,41,57,0.18)] transform translate-x-2 hover:translate-x-0 transition-transform cursor-default">
              <div className="w-8 h-8 rounded-full bg-[#1D2939]/10 flex items-center justify-center">
                <div className="w-2 h-2 rounded-full bg-[#1D2939]"></div>
              </div>
              <div className="flex flex-col">
                <span className="text-[11px] text-slate-500 font-bold leading-tight">DHA</span>
                <span className="text-sm font-display font-bold text-[#1D2939] leading-tight">5.2%</span>
              </div>
            </div>

            <div className="absolute top-[45%] -left-[6%] bg-white border-2 border-[var(--bot-gold)] rounded-xl pl-2 pr-4 py-2 flex items-center gap-3 shadow-[0_2px_10px_rgba(253,186,22,0.25)] transform -translate-x-2 hover:translate-x-0 transition-transform cursor-default">
              <div className="w-8 h-8 rounded-full bg-[var(--bot-gold)]/15 flex items-center justify-center">
                <div className="w-2 h-2 rounded-full bg-[var(--bot-gold)]"></div>
              </div>
              <div className="flex flex-col">
                <span className="text-[11px] text-slate-500 font-bold leading-tight">AA/EPA Ratio</span>
                <span className="text-sm font-display font-bold text-[#1D2939] leading-tight">12.1</span>
              </div>
            </div>

            <div className="absolute top-[48%] -right-[4%] bg-white border-2 border-[var(--bot-cyan)] rounded-xl pl-2 pr-4 py-2 flex items-center gap-3 shadow-[0_2px_10px_rgba(0,174,239,0.2)] transform translate-x-2 hover:translate-x-0 transition-transform cursor-default">
              <div className="w-8 h-8 rounded-full bg-[var(--bot-cyan)]/15 flex items-center justify-center">
                <div className="w-2 h-2 rounded-full bg-[var(--bot-cyan)]"></div>
              </div>
              <div className="flex flex-col">
                <span className="text-[11px] text-slate-500 font-bold leading-tight">EPA</span>
                <span className="text-sm font-display font-bold text-[#1D2939] leading-tight">3.2%</span>
              </div>
            </div>

            <div className="absolute bottom-[18%] left-[2%] bg-white border-2 border-[var(--bot-red)] rounded-xl pl-2 pr-4 py-2 flex items-center gap-3 shadow-[0_2px_10px_rgba(230,30,38,0.2)] transform -translate-x-2 hover:translate-x-0 transition-transform cursor-default">
              <div className="w-8 h-8 rounded-full bg-[var(--bot-red)]/15 flex items-center justify-center">
                <div className="w-2 h-2 rounded-full bg-[var(--bot-red)]"></div>
              </div>
              <div className="flex flex-col">
                <span className="text-[11px] text-slate-500 font-bold leading-tight">Omega 6/3 Ratio</span>
                <span className="text-sm font-display font-bold text-[#1D2939] leading-tight">8.5</span>
              </div>
            </div>

            <div className="absolute bottom-[22%] right-[4%] bg-white border-2 border-[#1D2939] rounded-xl pl-2 pr-4 py-2 flex items-center gap-3 shadow-[0_2px_10px_rgba(29,41,57,0.18)] transform translate-x-2 hover:translate-x-0 transition-transform cursor-default">
              <div className="w-8 h-8 rounded-full bg-[#1D2939]/10 flex items-center justify-center">
                <div className="w-2 h-2 rounded-full bg-[#1D2939]"></div>
              </div>
              <div className="flex flex-col">
                <span className="text-[11px] text-slate-500 font-bold leading-tight">Oleic Acid</span>
                <span className="text-sm font-display font-bold text-[#1D2939] leading-tight">Optimal</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Narrative & Action Rail */}
        <div className="w-full lg:w-[600px] xl:w-[720px] bg-white border-l border-slate-200 flex flex-col z-20 shrink-0">
          <div className="p-8 lg:p-12 flex flex-col min-h-full justify-center">

            <div className="mb-10">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-full bg-slate-50 border border-slate-200 flex items-center justify-center p-2">
                  <img src={botFavicon} alt="" className="w-full h-full object-contain" />
                </div>
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-50 border border-slate-200 text-slate-500 font-bold text-[10px] tracking-widest shadow-sm">
                  <FlaskConical className="w-3.5 h-3.5" />
                  Clinical RBC Panel
                </div>
              </div>

              {/* Title Lockup */}
              <h1 className="flex flex-col leading-[0.95] text-[var(--bot-red)] mb-6">
                <span className="font-brand text-[3.5rem] tracking-tight">Brain</span>
                <span className="font-brand-light text-[3.5rem] tracking-tight flex items-start text-[var(--bot-red)]">
                  Omega Test
                  <sup className="text-2xl mt-3 ml-1">&trade;</sup>
                </span>
              </h1>

              <p className="text-2xl font-display font-bold text-[#1D2939] mb-6 leading-tight">
                Test, don't guess when it comes to your brain health.
              </p>

              <div className="text-[15px] text-slate-600 leading-relaxed space-y-4 font-medium">
                <p>
                  The Brain Omega Test is a simple, accurate at-home blood test. Collect your sample at home, send it into our lab, and results are posted to your personal dashboard within 7 days.
                </p>
                <p>
                  Results provide clear, actionable assessment of key biomarkers linked to brain health, metabolic health, inflammation tone, and cellular fluidity. Our patent-pending Brain Omega Index score gives you comprehensive insight into your results.
                </p>
              </div>
            </div>

            {/* Features Checklist */}
            <div className="space-y-4 mb-10 border-t border-slate-200 pt-8">
              {[
                { icon: Droplet, text: "Pain-free at-home finger prick collection" },
                { icon: ShieldCheck, text: "CLIA-certified independent lab analysis" },
                { icon: Microchip, text: "Personalized cognitive report & protocol" }
              ].map((item, i) => (
                <div key={i} className="flex items-start gap-4 text-sm font-bold text-[#1D2939]">
                  <div className="w-8 h-8 rounded-full bg-[var(--bot-cyan)]/10 border border-[var(--bot-cyan)]/20 flex items-center justify-center flex-shrink-0">
                    <item.icon className="w-4 h-4 text-[var(--bot-cyan)]" />
                  </div>
                  <span className="pt-1.5">{item.text}</span>
                </div>
              ))}
            </div>

            {/* The Product Card & CTA */}
            <div className="mt-auto bg-slate-50 border border-slate-200 rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row gap-5 items-center relative overflow-hidden group">
              <div className="w-24 h-24 sm:w-28 sm:h-28 bg-white rounded-xl p-3 flex items-center justify-center shrink-0 border border-slate-100 shadow-sm relative z-10">
                <img src={product.images[0]} alt="Test Kit" className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-500 ease-out" />
              </div>

              <div className="flex-1 flex flex-col items-center sm:items-start text-center sm:text-left relative z-10 w-full">
                <div className="text-xl font-bold font-display text-[#1D2939] mb-3 flex items-center gap-2">
                  Order Kit <span className="text-[var(--bot-cyan)]">- ${product.price}</span>
                </div>

                <button
                  className="w-full bg-[var(--bot-red)] text-white font-display font-bold tracking-widest text-sm h-12 rounded shadow-[0_4px_14px_rgba(230,30,38,0.25)] transition-all hover:bg-[#CC1A22] hover:shadow-[0_6px_20px_rgba(230,30,38,0.35)] flex items-center justify-center gap-2 group/btn"
                  onClick={() => addItem(product, product.variants[0])}
                >
                  Get Your Score
                  <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                </button>

                <div className="w-full flex items-center justify-between mt-3 px-1">
                  <span className="text-[10px] font-bold text-slate-500 tracking-widest">Free Shipping Both Ways</span>
                  <span className="text-[10px] font-bold text-[var(--bot-cyan)] tracking-widest">HSA/FSA Eligible</span>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Process Matrix */}
      <section className="py-24 bg-[var(--dash-bg)] border-b border-[#E2E8F0]">
        <div className="container px-4 md:px-8 mx-auto max-w-7xl">
          <div className="flex flex-col md:flex-row items-end justify-between mb-16 gap-6">
            <div className="max-w-2xl">
              <h2 className="text-4xl md:text-5xl font-display font-bold tracking-wider mb-4 uppercase text-[var(--bot-navy)]">Testing Methodology</h2>
              <p className="text-lg text-[var(--dash-muted)] font-medium">Three simple steps to unlock your cognitive baseline.</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { step: "01", title: "Collect Sample", desc: "Use the included lancet to collect a few drops of blood on the sample card. Takes under 5 minutes." },
              { step: "02", title: "Mail to Lab", desc: "Drop your sample in any mailbox using the prepaid return envelope. Our CLIA-certified lab processes it." },
              { step: "03", title: "Get Results", desc: "Receive your personalized digital dashboard detailing your Omega 3 Index and an actionable protocol." }
            ].map((item, i) => (
              <div key={item.step} className="bg-white rounded-2xl border border-[#E2E8F0] shadow-sm overflow-hidden flex flex-col">
                <div className="bg-[var(--bot-navy)] p-6 flex items-center justify-between">
                  <span className="font-display font-bold text-3xl text-white/20">{item.step}</span>
                  <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center border border-white/20">
                    <Activity className="w-5 h-5 text-[#00AEEF]" />
                  </div>
                </div>
                <div className="p-8 flex-1 flex flex-col">
                  <h3 className="text-xl font-display font-bold uppercase tracking-wider mb-4 text-[var(--bot-navy)]">{item.title}</h3>
                  <p className="text-[var(--dash-muted)] leading-relaxed font-medium">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* The Experience — Testing / Results / Trends / Family Dashboard */}
      <section className="py-24 bg-white border-b border-[#E2E8F0]">
        <div className="container px-4 md:px-8 mx-auto max-w-7xl">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <div className="text-xs font-bold uppercase tracking-widest text-[#00AEEF] mb-4">The Experience</div>
            <h2 className="text-4xl md:text-5xl font-display font-bold tracking-wider uppercase text-[var(--bot-navy)] mb-4">From First Prick to Family Dashboard</h2>
            <p className="text-lg text-[var(--dash-muted)] font-medium">Explore exactly what you get: the testing process, your results report, your trend over time, and one dashboard for the whole household.</p>
          </div>

          <Tabs defaultValue="testing" className="w-full">
            <TabsList className="w-full h-auto flex flex-wrap justify-center gap-2 bg-transparent p-0 mb-10">
              {[
                { value: "testing", label: "Testing", icon: Droplet },
                { value: "results", label: "Results", icon: FileBarChart },
                { value: "trends", label: "Trending", icon: TrendingUp },
                { value: "family", label: "Family Dashboard", icon: Users },
              ].map((t) => (
                <TabsTrigger
                  key={t.value}
                  value={t.value}
                  className="px-6 py-3 rounded-xl border border-[#E2E8F0] bg-white text-[var(--bot-navy)] text-xs font-display font-bold uppercase tracking-widest data-[state=active]:bg-[var(--bot-navy)] data-[state=active]:text-white data-[state=active]:border-[var(--bot-navy)] data-[state=active]:shadow-lg transition-all flex items-center gap-2"
                >
                  <t.icon className="w-4 h-4" />
                  {t.label}
                </TabsTrigger>
              ))}
            </TabsList>

            {/* TESTING */}
            <TabsContent value="testing">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {[
                  { icon: Droplet, color: "#E61E26", title: "1 · Collect at Home", desc: "A single-use lancet and collection card. A few drops from a finger prick — under five minutes, no lab visit, no appointment." },
                  { icon: Mail, color: "#FDBA16", title: "2 · Mail It In", desc: "Seal your sample card in the prepaid envelope and drop it in any mailbox. It ships to our CLIA-certified partner lab." },
                  { icon: FileBarChart, color: "#00AEEF", title: "3 · Results in Days", desc: "Gas chromatography measures the fatty acids in your red blood cell membranes. Your digital report arrives within days of lab receipt." },
                ].map((s) => (
                  <div key={s.title} className="bg-[var(--dash-bg)] rounded-2xl border border-[#E2E8F0] p-8">
                    <div className="w-12 h-12 rounded-xl bg-white border border-[#E2E8F0] flex items-center justify-center mb-6">
                      <s.icon className="w-6 h-6" style={{ color: s.color }} />
                    </div>
                    <h3 className="font-display font-bold text-lg uppercase tracking-wider text-[var(--bot-navy)] mb-3">{s.title}</h3>
                    <p className="text-sm text-[var(--dash-muted)] leading-relaxed font-medium">{s.desc}</p>
                  </div>
                ))}
              </div>
              <div className="mt-8 bg-[var(--bot-navy)] rounded-2xl p-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-white">
                <div className="flex items-center gap-4">
                  <Shield className="w-8 h-8 text-[#00AEEF] shrink-0" />
                  <p className="text-sm font-medium text-white/80">Every kit includes prepaid return shipping, and every sample is processed by an independent CLIA-certified laboratory.</p>
                </div>
                <Button className="bg-[#00AEEF] hover:bg-[#009EDB] text-white font-display font-bold uppercase tracking-widest text-xs px-6 shrink-0" onClick={() => addItem(product, product.variants[0])}>
                  Order Kit
                </Button>
              </div>
            </TabsContent>

            {/* RESULTS */}
            <TabsContent value="results">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
                <SampleReportCard result={LATEST} title="Sample Results Report" />
                <div>
                  <h3 className="text-3xl font-display font-bold uppercase tracking-wider text-[var(--bot-navy)] mb-6">Every number, explained.</h3>
                  <div className="space-y-5">
                    {[
                      { title: "One clear score", desc: "The Brain Omega Index synthesizes all six biomarkers into a single 0-100 number, color-coded by tier: Needs Work (0-44), Fair (45-79), Optimal (80-100)." },
                      { title: "Seven panel results", desc: "DHA, EPA, Omega 3 Index, AA/EPA, Omega 6/Omega 3, Oleic Acid, and the Brain Omega Index — each plotted on the red-to-cyan spectrum so you see exactly where you stand." },
                      { title: "A personalized protocol", desc: "Your report ends with specific dietary and supplementation guidance calibrated to your levels, plus a recommended retest date." },
                    ].map((f) => (
                      <div key={f.title} className="flex gap-4">
                        <div className="w-6 h-6 rounded-full bg-[#E0F5FE] border border-[#00AEEF]/40 flex items-center justify-center shrink-0 mt-0.5">
                          <Check className="w-3.5 h-3.5 text-[#00AEEF]" />
                        </div>
                        <div>
                          <h4 className="font-display font-bold text-sm uppercase tracking-wider text-[var(--bot-navy)] mb-1">{f.title}</h4>
                          <p className="text-sm text-[var(--dash-muted)] leading-relaxed font-medium">{f.desc}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </TabsContent>

            {/* TRENDS */}
            <TabsContent value="trends">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
                <div className="order-2 lg:order-1">
                  <h3 className="text-3xl font-display font-bold uppercase tracking-wider text-[var(--bot-navy)] mb-6">Your score is a trajectory, not a snapshot.</h3>
                  <p className="text-[var(--dash-muted)] leading-relaxed font-medium mb-6">
                    Membrane fatty acids respond to what you do — diet, supplementation, consistency. Retesting every 90 days shows whether your protocol is actually moving your number.
                  </p>
                  <div className="grid grid-cols-3 gap-3">
                    {YOU.history.slice(-3).map((h) => (
                      <div key={h.date} className="bg-[var(--dash-bg)] rounded-xl border border-[#E2E8F0] p-4 text-center">
                        <div className="text-[10px] font-bold uppercase tracking-widest text-[#64748B] mb-1">{h.date}</div>
                        <div className="font-display font-bold text-3xl" style={{ color: tierColor(h.score) }}>{h.score}</div>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="order-1 lg:order-2 bg-white rounded-2xl border border-[#E2E8F0] shadow-lg p-6">
                  <div className="flex items-center gap-2 text-[var(--bot-navy)] mb-4">
                    <TrendingUp className="w-5 h-5 text-[#00AEEF]" />
                    <span className="font-display font-bold text-sm uppercase tracking-widest">Sample Member — 4 Tests</span>
                  </div>
                  <TrendChart history={YOU.history} height={280} />
                </div>
              </div>
            </TabsContent>

            {/* FAMILY */}
            <TabsContent value="family">
              <FamilyDashboard />
            </TabsContent>
          </Tabs>
        </div>
      </section>

      {/* The Report Feature */}
      <section className="py-24 bg-white relative overflow-hidden">
        <div className="container px-4 md:px-8 mx-auto max-w-7xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
            
            <div className="lg:col-span-5 relative order-2 lg:order-1">
              <SampleReportCard result={LATEST} title="Sample Test Results" />
            </div>

            <div className="lg:col-span-7 order-1 lg:order-2">
              <h2 className="text-4xl md:text-5xl font-display font-bold tracking-wider mb-8 uppercase text-[var(--bot-navy)]">Why you need to know your numbers</h2>
              <div className="space-y-6 text-[var(--dash-muted)] leading-relaxed font-medium mb-12">
                <p>
                  Your brain is roughly 60% fat, and DHA is the most abundant structural fat in the brain. It's literally the building block of your cell membranes.
                </p>
                <p>
                  Despite taking supplements, many people have an Omega 3 Index below the optimal 8-12% range. You cannot manage what you don't measure.
                </p>
                <p>
                  A low Omega 3 Index is correlated with faster cognitive decline, brain fog, and mood instability. Knowing your number is the first step to optimizing your mind.
                </p>
              </div>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="bg-[var(--dash-bg)] p-6 rounded-xl border border-[#E2E8F0]">
                  <Activity className="w-6 h-6 text-[#00AEEF] mb-4" />
                  <h4 className="font-bold text-[var(--bot-navy)] font-display text-lg uppercase tracking-wider mb-2">Neuroplasticity</h4>
                  <p className="text-sm text-[var(--dash-muted)] leading-relaxed">Supports the creation of new neural pathways and connections.</p>
                </div>
                <div className="bg-[var(--dash-bg)] p-6 rounded-xl border border-[#E2E8F0]">
                  <Shield className="w-6 h-6 text-[#FDBA16] mb-4" />
                  <h4 className="font-bold text-[var(--bot-navy)] font-display text-lg uppercase tracking-wider mb-2">Neuroprotection</h4>
                  <p className="text-sm text-[var(--dash-muted)] leading-relaxed">Defends against age-related cognitive decline and structural decay.</p>
                </div>
              </div>
            </div>
            
          </div>
        </div>
      </section>

      {/* Brain Omega Index — Pulse Dots visualization */}
      <OmegaFlowVisualization />

      {/* Brain Omega Index Explainer */}
      <BrainOmegaIndexExplainer />

      {/* CTA */}
      <section className="py-24 border-t border-[#E2E8F0] bg-[var(--dash-bg)] relative">
        <div className="container px-4 mx-auto max-w-4xl text-center">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-white border border-[#E2E8F0] shadow-sm mb-8">
            <BarChart className="w-8 h-8 text-[var(--bot-navy)]" />
          </div>
          <h2 className="text-4xl md:text-6xl font-display font-bold tracking-wider mb-8 text-[var(--bot-navy)] uppercase">Take control of your cognitive destiny.</h2>
          <Button size="lg" className="bg-[#E61E26] hover:bg-[#CC1A22] text-white h-16 px-12 text-sm uppercase tracking-widest font-display font-bold rounded-xl shadow-lg transition-all hover:-translate-y-0.5" onClick={() => addItem(product, product.variants[0])}>
            Order The Test Kit
          </Button>
        </div>
      </section>
    </div>
  );
}
