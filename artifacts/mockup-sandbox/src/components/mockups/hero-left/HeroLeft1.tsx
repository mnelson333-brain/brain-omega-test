import React, { useEffect, useState } from 'react';
import './_hero-left-1.css';
import { ArrowRight, LogIn, FileBarChart, Microscope, Droplets, Menu } from 'lucide-react';
import botLogo from '../test-hero-brand/assets/brand-bot-logo-trans.png';
import botFavicon from '../test-hero-brand/assets/brand-bot-favicon.svg';
import brandmark from '../test-hero-brand/assets/bot-seal.png';
import botWordmark from '../test-hero-brand/assets/bot-wordmark.png';

// Mock data based on home.tsx
const LATEST = {
  score: 84,
  analytes: [
    { name: 'DHA', value: '4.8%', pos: 85, color: 'var(--bot-cyan)' },
    { name: 'EPA', value: '1.3%', pos: 70, color: 'var(--bot-amber)' },
    { name: 'Omega 3 Index', value: '7.4%', pos: 80, color: 'var(--bot-cyan)' },
    { name: 'AA/EPA', value: '3:1', pos: 84, color: 'var(--bot-cyan)' },
    { name: 'Omega 6/Omega 3', value: '3.8:1', pos: 80, color: 'var(--bot-cyan)' },
    { name: 'Oleic Acid', value: '15.4%', pos: 82, color: 'var(--bot-cyan)' },
    { name: 'Brain Omega Index', value: '84', pos: 84, color: 'var(--bot-cyan)' },
  ]
};

const tierFor = (score: number) => {
  if (score < 45) return 'Needs Work';
  if (score < 80) return 'Fair';
  return 'Optimal';
};

export default function HeroLeft1() {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setLoaded(true), 100);
    return () => clearTimeout(t);
  }, []);

  const score = LATEST.score;
  const angle = ((score * 3.6 - 90) * Math.PI) / 180;
  const gx = 100 + 90 * Math.cos(angle);
  const gy = 100 + 90 * Math.sin(angle);

  return (
    <div className="hero-left-1-mockup flex flex-col w-full selection:bg-[#00AEEF] selection:text-white">
      {/* HEADER */}
      <header className="fixed top-0 left-0 right-0 z-50 w-full bg-white border-b border-[var(--bot-border)] shadow-sm">
        <div className="container flex h-[72px] items-center justify-between px-4 md:px-8 mx-auto max-w-[1280px]">
          <div className="flex items-center gap-8">
            <a href="#" className="flex items-center gap-3">
              <img src={botLogo} alt="Brain Omega Test" className="h-7 w-auto object-contain" />
            </a>
            
            <nav className="hidden md:flex items-center gap-8">
              <a href="#" className="text-sm font-display font-bold uppercase tracking-[0.15em] text-[var(--bot-cyan)] hover:text-[var(--bot-navy)] transition-colors flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[var(--bot-cyan)] animate-pulse" />
                The Test
              </a>
              <div className="w-px h-3 bg-[var(--bot-border)]" />
              <a href="#" className="text-sm font-display font-bold uppercase tracking-[0.15em] text-[var(--bot-text)] hover:text-[var(--bot-navy)] transition-colors">
                Sample Report
              </a>
              <a href="#" className="text-sm font-display font-bold uppercase tracking-[0.15em] text-[var(--bot-text)] hover:text-[var(--bot-navy)] transition-colors">
                Protocol Formulations
              </a>
              <a href="#" className="text-sm font-display font-bold uppercase tracking-[0.15em] text-[var(--bot-text)] hover:text-[var(--bot-navy)] transition-colors">
                Clinical Data
              </a>
            </nav>
          </div>

          <div className="flex items-center gap-4">
            <a href="#" className="hidden md:flex items-center gap-2 text-xs font-display font-bold uppercase tracking-widest text-[var(--bot-text)] hover:text-[var(--bot-navy)] transition-colors">
              <LogIn className="w-3.5 h-3.5" />
              Log In
            </a>

            <a href="#" className="hidden md:flex items-center justify-center text-xs font-display font-bold uppercase tracking-widest text-white bg-[var(--bot-cyan)] hover:bg-[#009EDB] border border-transparent rounded-full px-5 h-9 transition-colors">
              Get Baseline <ArrowRight className="ml-2 w-3 h-3" />
            </a>

            <button className="md:hidden text-[var(--bot-navy)] p-2">
              <Menu className="h-6 w-6" />
            </button>
          </div>
        </div>
      </header>

      {/* HERO SECTION */}
      <section className="pt-[136px] pb-24 px-6 overflow-hidden relative min-h-[900px] flex flex-col justify-center">
        <div className="absolute top-0 right-0 w-2/3 h-full bg-white -skew-x-12 translate-x-32 -z-0 hidden lg:block border-l border-[var(--bot-border)]" />
        <div className="absolute top-20 right-20 w-[600px] h-[600px] bg-[var(--bot-cyan)] opacity-[0.03] rounded-full blur-[120px] -z-0 pointer-events-none" />

        <div className="max-w-[1280px] mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center relative z-10">
          
          {/* LEFT COLUMN - DESIGN AREA */}
          <div className="lg:col-span-5 max-w-xl flex flex-col items-start">
            
            {/* BRAND MASTHEAD */}
            <div className="hl1-animate-fade-up hl1-delay-1 mb-8 w-full max-w-[640px] flex items-center gap-6">
              <img src={brandmark} alt="Brain Omega Test seal" className="w-28 h-28 object-contain shrink-0" />
              <img src={botWordmark} alt="Brain Omega Test" className="flex-1 min-w-0 h-auto object-contain drop-shadow-sm" />
            </div>

            <h1 className="hl1-animate-fade-up hl1-delay-2 font-display text-4xl md:text-5xl font-bold text-[var(--bot-navy)] leading-[1.1] mb-6">
              The most important blood test for your <span className="text-[var(--bot-cyan)]">brain.</span>
            </h1>

            <p className="hl1-animate-fade-up hl1-delay-2 text-xl font-display font-bold text-[var(--bot-navy)] mb-4 leading-snug">
              Take it at home &mdash; <span className="text-[var(--bot-red)]">no doctor's order required.</span>
            </p>

            <p className="hl1-animate-fade-up hl1-delay-3 text-lg text-[var(--bot-text)] mb-10 leading-relaxed max-w-[440px]">
              A clinical-grade blood test that maps your exact cellular levels of cognitive-protective fatty acids into one definitive report.
            </p>

            <div className="hl1-animate-fade-up hl1-delay-3 flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto">
              <a
                href="#"
                className="w-full sm:w-auto h-auto bg-[var(--bot-cyan)] hover:bg-[#009EDB] text-white px-10 py-4 rounded-full text-lg font-display font-bold tracking-widest uppercase transition-all shadow-lg hover:shadow-xl hover:-translate-y-1 flex items-center justify-center gap-3"
              >
                ORDER YOUR KIT <ArrowRight className="w-5 h-5" />
              </a>
            </div>

            <div className="hl1-animate-fade-up hl1-delay-4 mt-10 flex items-center gap-8 text-sm font-semibold text-[var(--bot-navy)] border-t border-[var(--bot-border)] pt-8 w-full max-w-[440px]">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center border border-[var(--bot-border)] shadow-sm">
                  <Microscope className="w-4 h-4 text-[var(--bot-cyan)]" />
                </div>
                CLIA-Certified
              </div>
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center border border-[var(--bot-border)] shadow-sm">
                  <Droplets className="w-4 h-4 text-[var(--bot-cyan)]" />
                </div>
                Simple Prick
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN - AS IS */}
          <div className="lg:col-span-7 hl1-animate-fade-up hl1-delay-4 relative hl1-perspective mt-10 lg:mt-0 lg:pl-12">
            
            {/* The Hero Document Visualization */}
            <div className="hl1-glass-card rounded-2xl p-6 md:p-8 hl1-3d-card relative mx-auto w-full max-w-[600px] bg-white z-10">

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

              <div className="relative min-h-[460px]">
                {/* REPORT VIEW */}
                <div className="transition-all duration-700 opacity-100 translate-y-0 relative">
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
                    {LATEST.analytes.map((a) => (
                      <div key={a.name} className="flex items-center gap-4">
                        <div className="w-32 shrink-0">
                          <div className="text-xs font-bold text-[var(--bot-navy)] uppercase tracking-wider">{a.name}</div>
                        </div>
                        <div className="flex-1 relative h-3 bg-[var(--bot-bg)] rounded-full overflow-hidden">
                          <div className="absolute top-0 left-0 h-full hl1-spectrum-bar w-full opacity-30" />
                          {loaded && (
                            <div className="absolute top-0 left-0 h-full hl1-progress-fill rounded-full" style={{ width: `${a.pos}%`, background: a.color }} />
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
            </div>

            {/* Decorative background cards */}
            <div className="absolute top-6 right-2 w-full max-w-[600px] h-full bg-white rounded-2xl opacity-50 transform rotate-3 border border-[var(--bot-border)] shadow-lg z-0" />
            <div className="absolute top-12 -right-4 w-full max-w-[600px] h-full bg-[var(--bot-bg)] rounded-2xl opacity-80 transform rotate-6 border border-[var(--bot-border)] -z-10" />
          </div>
        </div>
      </section>
    </div>
  );
}
