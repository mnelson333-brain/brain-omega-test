import React, { useEffect, useState } from 'react';
import { ArrowRight, FileBarChart, Microscope, Droplets, LogIn } from 'lucide-react';
import './_hero-left-3.css';

import botLogo from '../test-hero-brand/assets/brand-bot-logo-trans.png';
import brandmark from '../test-hero-brand/assets/bot-seal.png';
import botWordmark from '../test-hero-brand/assets/bot-wordmark.png';
import botFavicon from '../test-hero-brand/assets/brand-bot-favicon.svg';

const MOCK_ANALYTES = [
  { name: 'DHA', value: '4.8%', pos: 85, color: '#00AEEF' },
  { name: 'EPA', value: '1.3%', pos: 70, color: '#FDBA16' },
  { name: 'Omega 3 Index', value: '7.4%', pos: 80, color: '#00AEEF' },
  { name: 'AA/EPA', value: '3:1', pos: 84, color: '#00AEEF' },
  { name: 'Omega 6/Omega 3', value: '3.8:1', pos: 80, color: '#00AEEF' },
  { name: 'Oleic Acid', value: '15.4%', pos: 82, color: '#00AEEF' },
  { name: 'Brain Omega Index', value: '84', pos: 84, color: '#00AEEF' },
];

export default function HeroLeft3() {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setLoaded(true), 100);
    return () => clearTimeout(t);
  }, []);

  const score = 84;
  const angle = ((score * 3.6 - 90) * Math.PI) / 180;
  const gx = 100 + 90 * Math.cos(angle);
  const gy = 100 + 90 * Math.sin(angle);

  return (
    <div className="hero-left-3-wrapper flex flex-col w-full relative overflow-hidden">
      
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 w-full bg-white text-[var(--bot-navy)] shadow-sm backdrop-blur-md border-b border-[var(--bot-border)]">
        <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between px-6 lg:px-8">
          <div className="flex items-center gap-8">
            <a href="#" className="flex items-center gap-3">
              <img src={botLogo} alt="Brain Omega Test" className="h-6 w-auto object-contain" />
            </a>
            
            <nav className="hidden lg:flex items-center gap-8">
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

          <div className="flex items-center gap-6">
            <a href="#" className="hidden md:flex items-center gap-2 text-xs font-display font-bold uppercase tracking-widest text-[var(--bot-text)] hover:text-[var(--bot-navy)] transition-colors">
              <LogIn className="w-3.5 h-3.5" />
              Log In
            </a>
            <a href="#" className="hidden md:flex items-center text-xs font-display font-bold uppercase tracking-widest text-[var(--bot-navy)] hover:bg-[var(--bot-bg)] border border-[var(--bot-border)] rounded-full px-5 py-2 transition-colors">
              Get Baseline <ArrowRight className="ml-2 w-3 h-3" />
            </a>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="pt-32 pb-24 px-6 lg:px-8 overflow-hidden relative flex-1 flex items-center">
        {/* Background Decorative Elements */}
        <div className="absolute top-0 right-0 w-2/3 h-full bg-white -skew-x-12 translate-x-32 -z-0 hidden lg:block border-l border-[var(--bot-border)]" />
        <div className="absolute -top-40 right-20 w-[600px] h-[600px] bg-[var(--bot-cyan)] opacity-[0.04] rounded-full blur-[120px] -z-0 pointer-events-none" />
        
        {/* Grid Container */}
        <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center relative z-10">
          
          {/* LEFT SIDE: DESIGN FOCUS */}
          <div className="lg:col-span-5 max-w-xl">
            {/* BIG BRAND LOCKUP (Replaces traditional text headline) */}
            <div className="hl3-animate-fade-up hl3-delay-1 mb-8 w-full max-w-[660px] flex items-center gap-6">
              <img src={brandmark} alt="Brain Omega Test seal" className="w-32 h-32 object-contain shrink-0" />
              <img src={botWordmark} alt="Brain Omega Test" className="flex-1 min-w-0 h-auto object-contain block drop-shadow-sm" />
            </div>

            {/* Supporting Headline directly under the logo */}
            <h2 className="hl3-animate-fade-up hl3-delay-2 font-display text-3xl md:text-4xl font-bold text-[var(--bot-navy)] mb-6 leading-tight">
              The most important blood test for your <span className="text-[var(--bot-cyan)]">brain.</span>
            </h2>

            {/* Body Copy */}
            <div className="hl3-animate-fade-up hl3-delay-3 space-y-4 mb-10">
              <p className="text-xl md:text-2xl font-bold text-[var(--bot-navy)] leading-snug">
                Take it at home &mdash; <span className="text-[var(--bot-red)]">no doctor's order required.</span>
              </p>
              <p className="text-lg md:text-xl text-[var(--bot-text)] leading-relaxed max-w-md">
                A clinical-grade blood test that maps your exact cellular levels of cognitive-protective fatty acids into one definitive report.
              </p>
            </div>

            {/* CTA */}
            <div className="hl3-animate-fade-up hl3-delay-3 flex flex-col sm:flex-row items-center gap-4">
              <a href="#" className="w-full sm:w-auto inline-flex h-14 items-center justify-center gap-2 bg-[var(--bot-cyan)] hover:bg-[#009EDB] text-white px-8 rounded-full text-base font-bold tracking-wide transition-all shadow-xl hover:-translate-y-1">
                ORDER YOUR KIT <ArrowRight className="w-5 h-5" />
              </a>
            </div>

            {/* Trust Cues */}
            <div className="hl3-animate-fade-up hl3-delay-4 mt-10 flex flex-wrap items-center gap-6 text-sm font-semibold text-[var(--bot-text)] border-t border-[var(--bot-border)] pt-8">
              <div className="flex items-center gap-2">
                <Microscope className="w-5 h-5 text-[var(--bot-cyan)]" />
                CLIA-Certified
              </div>
              <div className="flex items-center gap-2">
                <Droplets className="w-5 h-5 text-[var(--bot-cyan)]" />
                Simple Prick
              </div>
            </div>
          </div>

          {/* RIGHT SIDE: EXISTING HERO CARD */}
          <div className="lg:col-span-7 hl3-animate-fade-up hl3-delay-4 relative hl3-perspective mt-10 lg:mt-0">
            {/* The Hero Document Visualization */}
            <div className="hl3-glass-card rounded-2xl p-6 md:p-8 hl3-3d-card relative mx-auto w-full max-w-[600px] bg-white">

              {/* Card Header */}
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

              {/* REPORT VIEW */}
              <div className="relative min-h-[460px] opacity-100 translate-y-0 transition-all duration-700">
                <div className="flex flex-col md:flex-row gap-8 items-center mb-8">
                  {/* Gauge */}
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
                      <span className="text-xs font-bold uppercase tracking-widest text-[var(--bot-cyan)] mt-1 px-2 py-0.5 bg-[#CFFAFE] rounded-sm">Optimal</span>
                    </div>
                  </div>

                  {/* Tier legend */}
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

                {/* Bars */}
                <div className="space-y-4">
                  <div className="text-[10px] font-bold uppercase tracking-widest text-[var(--bot-text)] border-b border-[var(--bot-border)] pb-2 mb-4">Detailed Biomarkers</div>
                  {MOCK_ANALYTES.map((a) => (
                    <div key={a.name} className="flex items-center gap-4">
                      <div className="w-32 shrink-0">
                        <div className="text-xs font-bold text-[var(--bot-navy)] uppercase tracking-wider">{a.name}</div>
                      </div>
                      <div className="flex-1 relative h-3 bg-[var(--bot-bg)] rounded-full overflow-hidden">
                        <div className="absolute top-0 left-0 h-full hl3-spectrum-bar w-full opacity-30" />
                        {loaded && (
                          <div className="absolute top-0 left-0 h-full hl3-progress-fill rounded-full" style={{ width: `${a.pos}%`, background: a.color }} />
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
            <div className="absolute top-6 -right-6 w-full max-w-[600px] h-full bg-white rounded-2xl opacity-50 transform rotate-3 border border-[var(--bot-border)] -z-10 shadow-lg" />
            <div className="absolute top-12 -right-12 w-full max-w-[600px] h-full bg-[var(--bot-bg)] rounded-2xl opacity-80 transform rotate-6 border border-[var(--bot-border)] -z-20" />
          </div>
        </div>
      </section>
    </div>
  );
}
