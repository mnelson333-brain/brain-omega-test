import React, { useEffect, useState } from 'react';
import '../hero-left/_hero-left-5.css';
import './_hero-v5-border.css';
import { ArrowRight, FileBarChart, Microscope, Droplets, LogIn, ShoppingCart } from 'lucide-react';
import botLogo from '../test-hero-brand/assets/brand-bot-logo-trans.png';
import brandmark from '../test-hero-brand/assets/bot-seal.png';
import botWordmark from '../test-hero-brand/assets/bot-wordmark.png';
import botFavicon from '../test-hero-brand/assets/brand-bot-favicon.svg';

interface HeroV5BaseProps {
  lockupFrameClass: string;
  lockupInnerClass?: string;
  headline?: React.ReactNode;
  subCopy?: React.ReactNode;
  bodyCopy?: React.ReactNode;
  showTrustRow?: boolean;
}

export default function HeroV5Base({ lockupFrameClass, lockupInnerClass, headline, subCopy, bodyCopy, showTrustRow = true }: HeroV5BaseProps) {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setLoaded(true), 100);
    return () => clearTimeout(t);
  }, []);

  const score = 84;
  const angle = ((score * 3.6 - 90) * Math.PI) / 180;
  const gx = 100 + 90 * Math.cos(angle);
  const gy = 100 + 90 * Math.sin(angle);

  const analytes = [
    { name: 'DHA', value: '4.8%', pos: 85, color: 'var(--bot-cyan)' },
    { name: 'EPA', value: '1.3%', pos: 70, color: 'var(--bot-amber)' },
    { name: 'Omega 3 Index', value: '7.4%', pos: 80, color: 'var(--bot-cyan)' },
    { name: 'AA/EPA', value: '3:1', pos: 84, color: 'var(--bot-cyan)' },
    { name: 'Omega 6/Omega 3', value: '3.8:1', pos: 80, color: 'var(--bot-cyan)' },
    { name: 'Oleic Acid', value: '15.4%', pos: 82, color: 'var(--bot-cyan)' },
    { name: 'Brain Omega Index', value: '84', pos: 84, color: 'var(--bot-cyan)' },
  ];

  return (
    <div className="hl5-wrapper">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 w-full bg-white text-[var(--bot-navy)] border-b border-[var(--bot-border)] shadow-sm backdrop-blur-md">
        <div className="container flex h-[72px] items-center justify-between px-4 md:px-8 mx-auto max-w-7xl">
          <div className="flex items-center gap-8">
            <a href="#" className="flex items-center gap-3">
              <img src={botLogo} alt="Brain Omega Test" className="h-6 w-auto object-contain" />
            </a>
            
            <nav className="hidden md:flex items-center gap-8">
              <a href="#" className="text-sm hl5-display font-bold uppercase tracking-[0.15em] text-[#00AEEF] hover:text-[var(--bot-navy)] transition-colors flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#00AEEF] animate-pulse" />
                The Test
              </a>
              <div className="w-px h-3 bg-[var(--bot-border)]" />
              <a href="#" className="text-sm hl5-display font-bold uppercase tracking-[0.15em] text-[var(--bot-text)] hover:text-[var(--bot-navy)] transition-colors">
                Sample Report
              </a>
              <a href="#" className="text-sm hl5-display font-bold uppercase tracking-[0.15em] text-[var(--bot-text)] hover:text-[var(--bot-navy)] transition-colors">
                Protocol Formulations
              </a>
              <a href="#" className="text-sm hl5-display font-bold uppercase tracking-[0.15em] text-[var(--bot-text)] hover:text-[var(--bot-navy)] transition-colors">
                Clinical Data
              </a>
            </nav>
          </div>

          <div className="flex items-center gap-4">
            <a href="#" className="hidden md:flex items-center gap-2 text-xs hl5-display font-bold uppercase tracking-widest text-[var(--bot-text)] hover:text-[var(--bot-navy)] transition-colors">
              <LogIn className="w-3.5 h-3.5" />
              Log In
            </a>

            <button className="hidden md:flex items-center justify-center text-xs hl5-display font-bold uppercase tracking-widest text-[var(--bot-navy)] hover:bg-[var(--bot-bg)] border border-[var(--bot-border)] rounded-full px-5 h-9 transition-all">
              Get Baseline <ArrowRight className="ml-2 w-3 h-3" />
            </button>

            <button className="relative rounded-full text-[var(--bot-navy)] hover:bg-[var(--bot-bg)] h-10 w-10 flex items-center justify-center border border-transparent hover:border-[var(--bot-border)] transition-all">
              <ShoppingCart className="h-4 w-4" />
            </button>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="pt-32 pb-24 px-6 overflow-hidden relative flex-1 flex flex-col justify-center">
        <div className="absolute top-0 right-0 w-2/3 h-full bg-white -skew-x-12 translate-x-32 -z-0 hidden lg:block border-l border-[var(--bot-border)]" />
        <div className="absolute top-0 right-20 w-[600px] h-[600px] bg-[var(--bot-cyan)] opacity-[0.03] rounded-full blur-[120px] -z-0 pointer-events-none" />

        <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center relative z-10">
          
          {/* Left Column */}
          <div className="lg:col-span-5 max-w-xl">
            <div className={`mb-10 w-full max-w-[640px] ${lockupFrameClass}`}>
              <div className={`flex items-center gap-6 ${lockupInnerClass ?? ''}`}>
                <img src={brandmark} alt="Brain Omega Test seal" className="w-28 h-28 object-contain shrink-0" />
                <img src={botWordmark} alt="Brain Omega Test" className="flex-1 min-w-0 h-auto object-contain" />
              </div>
            </div>

            <h1 className="hl5-display text-4xl md:text-5xl font-bold text-[var(--bot-navy)] leading-[1.1] mb-6">
              {headline ?? (
                <>The most important blood test for your <span className="text-[var(--bot-cyan)]">brain.</span></>
              )}
            </h1>

            <p className="text-xl md:text-2xl hl5-display font-bold text-[var(--bot-navy)] mb-6 leading-snug">
              {subCopy ?? (
                <>Take it at home &mdash; <span className="text-[var(--bot-red)]">no doctor's order required.</span></>
              )}
            </p>

            <p className="text-lg text-[var(--bot-text)] mb-10 leading-relaxed">
              {bodyCopy ?? 'A clinical-grade blood test that maps your exact cellular levels of cognitive-protective fatty acids into one definitive report.'}
            </p>

            {/* Credibility chip + CTA Row */}
            <div className="flex flex-col sm:flex-row items-center gap-6">
              <button className="w-full sm:w-auto h-auto bg-[var(--bot-cyan)] hover:bg-[#009EDB] text-white px-8 py-4 rounded-full text-base font-bold tracking-wide transition-all shadow-xl hover:-translate-y-1 flex items-center justify-center gap-2">
                ORDER YOUR KIT <ArrowRight className="w-5 h-5" />
              </button>
              
              <div className="flex items-center gap-3 bg-white border border-[var(--bot-border)] rounded-full pl-2 pr-4 py-2 shadow-sm">
                <div className="w-10 h-10 rounded-full bg-[#CFFAFE] flex items-center justify-center text-[var(--bot-cyan)] font-bold hl5-display text-lg">
                  84
                </div>
                <div className="flex flex-col">
                  <span className="text-[10px] font-bold uppercase tracking-widest text-[var(--bot-text)] leading-tight">Quantified</span>
                  <span className="text-xs font-bold text-[var(--bot-navy)] leading-tight">Brain Omega Index</span>
                </div>
              </div>
            </div>

            {showTrustRow && (
              <div className="mt-8 flex items-center gap-6 text-sm font-semibold text-[var(--bot-text)] border-t border-[var(--bot-border)] pt-8">
                <div className="flex items-center gap-2">
                  <Microscope className="w-5 h-5 text-[var(--bot-cyan)]" />
                  CLIA-Certified
                </div>
                <div className="flex items-center gap-2">
                  <Droplets className="w-5 h-5 text-[var(--bot-cyan)]" />
                  Simple Prick
                </div>
              </div>
            )}
          </div>

          {/* Right Column - Existing Document Card */}
          <div className="lg:col-span-7 relative perspective-[1500px] mt-10 lg:mt-0">
            <div className="hl5-glass-card rounded-2xl p-6 md:p-8 hl5-3d-card relative mx-auto w-full max-w-[600px]">
              
              <div className="flex items-center justify-between border-b border-[var(--bot-border)] pb-4 mb-6">
                <div className="flex items-center gap-3">
                  <img src={botFavicon} alt="" className="w-8 h-8 object-contain" />
                  <div>
                    <div className="text-[10px] font-bold uppercase tracking-widest text-[var(--bot-text)]">Official Report</div>
                    <div className="hl5-display font-bold text-lg leading-none text-[var(--bot-navy)]">Brain Omega Test</div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="hidden sm:flex rounded-full border border-[var(--bot-border)] bg-[var(--bot-bg)] p-0.5">
                    <button className="px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest transition-all bg-[var(--bot-navy)] text-white shadow">
                      Results
                    </button>
                    <button className="px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest transition-all text-[var(--bot-text)] hover:text-[var(--bot-navy)]">
                      Trend
                    </button>
                    <button className="px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest transition-all text-[var(--bot-text)] hover:text-[var(--bot-navy)]">
                      Index
                    </button>
                  </div>
                  <div className="text-right hidden md:block">
                    <div className="text-[10px] font-bold uppercase tracking-widest text-[var(--bot-text)]">Patient ID</div>
                    <div className="font-mono text-xs font-semibold text-[var(--bot-navy)]">BOT-9482-11</div>
                  </div>
                </div>
              </div>

              <div className="relative">
                <div className="flex flex-col md:flex-row gap-8 items-center mb-8">
                  <div className="relative w-48 shrink-0 aspect-square flex items-center justify-center">
                    <svg viewBox="0 0 200 200" className="w-full h-full transform -rotate-90">
                      <circle cx="100" cy="100" r="90" fill="none" stroke="var(--bot-bg)" strokeWidth="12" />
                      <circle cx="100" cy="100" r="90" fill="none" stroke="var(--bot-red)" strokeWidth="12" strokeDasharray="248 317" strokeDashoffset="-3" />
                      <circle cx="100" cy="100" r="90" fill="none" stroke="var(--bot-amber)" strokeWidth="12" strokeDasharray="186 379" strokeDashoffset="-257" />
                      <circle cx="100" cy="100" r="90" fill="none" stroke="var(--bot-cyan)" strokeWidth="12" strokeDasharray="113 452" strokeDashoffset="-449" />
                    </svg>

                    {loaded && (
                      <svg viewBox="0 0 200 200" className="absolute inset-0 w-full h-full drop-shadow-sm transition-all duration-1000 ease-out">
                        <circle cx={gx.toFixed(1)} cy={gy.toFixed(1)} r="10" fill="white" stroke="var(--bot-navy)" strokeWidth="3" />
                        <circle cx={gx.toFixed(1)} cy={gy.toFixed(1)} r="3" fill="var(--bot-navy)" />
                      </svg>
                    )}

                    <div className="absolute inset-0 flex flex-col items-center justify-center pt-1">
                      <div className="text-[10px] font-bold uppercase tracking-widest text-[var(--bot-text)] mb-1">Index Score</div>
                      <span className="hl5-display font-bold text-5xl text-[var(--bot-navy)] tracking-tighter leading-none">
                        {loaded ? score : '0'}
                      </span>
                      <span className="text-xs font-bold uppercase tracking-widest text-[var(--bot-cyan)] mt-1 px-2 py-0.5 bg-[#CFFAFE] rounded-sm">OPTIMAL</span>
                    </div>
                  </div>

                  <div className="flex-1">
                    <h3 className="hl5-display font-bold text-xl text-[var(--bot-navy)] mb-2">Your Brain Omega Index</h3>
                    <p className="text-sm text-[var(--bot-text)] leading-relaxed mb-4">
                      Your score reflects the levels of neuroprotective fatty acids measured in your red blood cell membranes &mdash; one clear number, tracked over time.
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
                  {analytes.map((a) => (
                    <div key={a.name} className="flex items-center gap-4">
                      <div className="w-32 shrink-0">
                        <div className="text-xs font-bold text-[var(--bot-navy)] uppercase tracking-wider">{a.name}</div>
                      </div>
                      <div className="flex-1 relative h-3 bg-[var(--bot-bg)] rounded-full overflow-hidden">
                        <div className="absolute top-0 left-0 h-full hl5-spectrum-bar w-full opacity-30" />
                        {loaded && (
                          <div className="absolute top-0 left-0 h-full rounded-full transition-all duration-1000 ease-out" style={{ width: `${a.pos}%`, background: a.color }} />
                        )}
                      </div>
                      <div className="w-16 text-right">
                        <div className="text-sm font-bold text-[var(--bot-navy)]">{a.value}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Decorative background cards */}
            <div className="absolute top-6 -right-6 w-full max-w-[600px] h-full bg-white rounded-2xl opacity-50 transform rotate-3 border border-[var(--bot-border)] -z-10 shadow-lg pointer-events-none" />
            <div className="absolute top-12 -right-12 w-full max-w-[600px] h-full bg-[var(--bot-bg)] rounded-2xl opacity-80 transform rotate-6 border border-[var(--bot-border)] -z-20 pointer-events-none" />
          </div>
        </div>
      </section>
    </div>
  );
}
