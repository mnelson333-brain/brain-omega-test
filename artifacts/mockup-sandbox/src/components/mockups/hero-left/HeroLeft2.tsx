import React from 'react';
import './_hero-left-2.css';
import { FileBarChart, Microscope, Droplets, ArrowRight } from 'lucide-react';

import botLogo from '../test-hero-brand/assets/brand-bot-logo-trans.png';
import brandmark from '../test-hero-brand/assets/bot-seal.png';
import botWordmark from '../test-hero-brand/assets/bot-wordmark.png';
import botFavicon from '../test-hero-brand/assets/brand-bot-favicon.svg';

export default function HeroLeft2() {
  const score = 84;
  const angle = ((score * 3.6 - 90) * Math.PI) / 180;
  const gx = 100 + 90 * Math.cos(angle);
  const gy = 100 + 90 * Math.sin(angle);

  const analytes = [
    { name: 'DHA', value: '4.8%', pos: 85, color: '#00AEEF' },
    { name: 'EPA', value: '1.3%', pos: 70, color: '#FDBA16' },
    { name: 'Omega 3 Index', value: '7.4%', pos: 80, color: '#00AEEF' },
    { name: 'AA/EPA', value: '3:1', pos: 84, color: '#00AEEF' },
    { name: 'Omega 6/Omega 3', value: '3.8:1', pos: 80, color: '#00AEEF' },
    { name: 'Oleic Acid', value: '15.4%', pos: 82, color: '#00AEEF' },
    { name: 'Brain Omega Index', value: '84', pos: 84, color: '#00AEEF' },
  ];

  return (
    <div className="hl2-wrapper selection:bg-[#00AEEF] selection:text-white pb-24">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 w-full bg-white text-[var(--hl2-navy)] border-b border-[var(--hl2-border)] shadow-sm">
        <div className="container flex h-[72px] items-center justify-between px-4 md:px-8 mx-auto max-w-7xl">
          <div className="flex items-center gap-8">
            <a href="#" className="flex items-center gap-3">
              <img src={botLogo} alt="Brain Omega Test" className="h-6 w-auto object-contain" />
            </a>
            
            <nav className="hidden md:flex items-center gap-8">
              <a href="#" className="text-sm hl2-display font-bold uppercase tracking-[0.15em] text-[var(--hl2-cyan)] hover:opacity-80 transition-colors flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[var(--hl2-cyan)] animate-pulse" />
                The Test
              </a>
              <div className="w-px h-3 bg-[var(--hl2-border)]" />
              <a href="#" className="text-sm hl2-display font-bold uppercase tracking-[0.15em] text-[var(--hl2-text)] hover:text-[var(--hl2-navy)] transition-colors">
                Sample Report
              </a>
              <a href="#" className="text-sm hl2-display font-bold uppercase tracking-[0.15em] text-[var(--hl2-text)] hover:text-[var(--hl2-navy)] transition-colors">
                Protocol Formulations
              </a>
              <a href="#" className="text-sm hl2-display font-bold uppercase tracking-[0.15em] text-[var(--hl2-text)] hover:text-[var(--hl2-navy)] transition-colors">
                Clinical Data
              </a>
            </nav>
          </div>

          <div className="flex items-center gap-6">
            <a href="#" className="hidden md:flex items-center gap-2 text-xs hl2-display font-bold uppercase tracking-widest text-[var(--hl2-text)] hover:text-[var(--hl2-navy)] transition-colors">
              Log In
            </a>

            <button className="hidden md:flex items-center text-xs hl2-display font-bold uppercase tracking-widest text-[var(--hl2-cyan)] hover:bg-[var(--hl2-bg)] border border-[var(--hl2-cyan)] rounded-full px-5 h-9 transition-colors">
              Get Baseline <ArrowRight className="ml-2 w-3 h-3" />
            </button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="pt-32 pb-16 px-6 overflow-hidden relative">
        <div className="absolute top-0 right-0 w-2/3 h-full bg-white -skew-x-12 translate-x-32 -z-0 hidden lg:block border-l border-[var(--hl2-border)]" />
        <div className="absolute -top-40 right-20 w-[600px] h-[600px] bg-[var(--hl2-cyan)] opacity-[0.03] rounded-full blur-[120px] -z-0" />

        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center relative z-10">
          
          {/* LEFT SIDE - Redesigned */}
          <div className="lg:col-span-5 max-w-xl">
            {/* Certificate-style Lockup */}
            <div className="mb-10">
              <div className="flex flex-col items-start gap-5">
                <img src={brandmark} alt="Brain Omega Test Seal" className="w-32 h-32 object-contain" />
                <img src={botWordmark} alt="Brain Omega Test" className="w-full max-w-[600px] h-auto object-contain" />
              </div>
              <div className="hl2-spectrum-rule mt-6 max-w-[600px]"></div>
            </div>

            <h1 className="hl2-display text-4xl md:text-5xl font-bold text-[var(--hl2-navy)] leading-[1.1] mb-6">
              The most important blood test for your <span className="text-[var(--hl2-cyan)]">brain.</span>
            </h1>

            <p className="text-xl md:text-2xl hl2-display font-bold text-[var(--hl2-navy)] mb-6 leading-snug">
              Take it at home &mdash; <span className="text-[var(--hl2-red)]">no doctor's order required.</span>
            </p>

            <p className="text-lg md:text-xl text-[var(--hl2-text)] mb-8 leading-relaxed">
              A clinical-grade blood test that maps your exact cellular levels of cognitive-protective fatty acids into one definitive report.
            </p>

            <div className="flex flex-col sm:flex-row items-center gap-4">
              <button className="w-full sm:w-auto h-auto bg-[var(--hl2-cyan)] hover:bg-[#009EDB] text-white px-8 py-4 rounded-full text-base font-bold tracking-wide transition-all shadow-xl hover:-translate-y-1 flex items-center justify-center gap-2">
                ORDER YOUR KIT <ArrowRight className="w-5 h-5" />
              </button>
            </div>

            <div className="mt-8 flex items-center gap-6 text-sm font-semibold text-[var(--hl2-text)] border-t border-[var(--hl2-border)] pt-8 max-w-[480px]">
              <div className="flex items-center gap-2">
                <Microscope className="w-5 h-5 text-[var(--hl2-cyan)]" />
                CLIA-Certified
              </div>
              <div className="flex items-center gap-2">
                <Droplets className="w-5 h-5 text-[var(--hl2-cyan)]" />
                Simple Prick
              </div>
            </div>
          </div>

          {/* RIGHT SIDE - As-is Document Card */}
          <div className="lg:col-span-7 relative hl2-perspective mt-10 lg:mt-0">
            <div className="hl2-glass-card rounded-2xl p-6 md:p-8 hl2-3d-card relative mx-auto w-full max-w-[600px] bg-white">

              <div className="flex items-center justify-between border-b border-[var(--hl2-border)] pb-4 mb-6">
                <div className="flex items-center gap-3">
                  <img src={botFavicon} alt="" className="w-8 h-8 object-contain" />
                  <div>
                    <div className="text-[10px] font-bold uppercase tracking-widest text-[var(--hl2-text)]">Official Report</div>
                    <div className="hl2-display font-bold text-lg leading-none text-[var(--hl2-navy)]">Brain Omega Test</div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="text-right hidden md:block">
                    <div className="text-[10px] font-bold uppercase tracking-widest text-[var(--hl2-text)]">Patient ID</div>
                    <div className="font-mono text-xs font-semibold text-[var(--hl2-navy)]">BOT-9482-11</div>
                  </div>
                </div>
              </div>

              <div className="relative min-h-[460px]">
                <div className="opacity-100 translate-y-0 relative transition-all duration-700">
                  <div className="flex flex-col md:flex-row gap-8 items-center mb-8">
                    <div className="relative w-48 shrink-0 aspect-square flex items-center justify-center">
                      <svg viewBox="0 0 200 200" className="w-full h-full transform -rotate-90">
                        <circle cx="100" cy="100" r="90" fill="none" stroke="var(--hl2-bg)" strokeWidth="12" />
                        <circle cx="100" cy="100" r="90" fill="none" stroke="var(--hl2-red)" strokeWidth="12" strokeDasharray="248 317" strokeDashoffset="-3" />
                        <circle cx="100" cy="100" r="90" fill="none" stroke="var(--hl2-gold)" strokeWidth="12" strokeDasharray="186 379" strokeDashoffset="-257" />
                        <circle cx="100" cy="100" r="90" fill="none" stroke="var(--hl2-cyan)" strokeWidth="12" strokeDasharray="113 452" strokeDashoffset="-449" />
                      </svg>

                      <svg viewBox="0 0 200 200" className="absolute inset-0 w-full h-full drop-shadow-sm">
                        <circle cx={gx.toFixed(1)} cy={gy.toFixed(1)} r="10" fill="white" stroke="var(--hl2-navy)" strokeWidth="3" />
                        <circle cx={gx.toFixed(1)} cy={gy.toFixed(1)} r="3" fill="var(--hl2-navy)" />
                      </svg>

                      <div className="absolute inset-0 flex flex-col items-center justify-center pt-1">
                        <div className="text-[10px] font-bold uppercase tracking-widest text-[var(--hl2-text)] mb-1">Index Score</div>
                        <span className="hl2-display font-bold text-5xl text-[var(--hl2-navy)] tracking-tighter leading-none">
                          84
                        </span>
                        <span className="text-xs font-bold uppercase tracking-widest text-[var(--hl2-cyan)] mt-1 px-2 py-0.5 bg-[#CFFAFE] rounded-sm">Optimal</span>
                      </div>
                    </div>

                    <div className="flex-1">
                      <h3 className="hl2-display font-bold text-xl text-[var(--hl2-navy)] mb-2">Your Brain Omega Index</h3>
                      <p className="text-sm text-[var(--hl2-text)] leading-relaxed mb-4">
                        Your score reflects the levels of neuroprotective fatty acids measured in your red blood cell membranes &mdash; one clear number, tracked over time.
                      </p>
                      <div className="grid grid-cols-3 gap-2">
                        <div className="p-2 bg-[var(--hl2-bg)] rounded-md border border-[var(--hl2-border)] text-center">
                          <div className="text-[10px] font-bold text-[var(--hl2-red)] uppercase tracking-wider mb-1">Needs Work</div>
                          <div className="text-xs font-semibold text-[var(--hl2-navy)]">0-44</div>
                        </div>
                        <div className="p-2 bg-[var(--hl2-bg)] rounded-md border border-[var(--hl2-border)] text-center">
                          <div className="text-[10px] font-bold text-[var(--hl2-gold)] uppercase tracking-wider mb-1">Fair</div>
                          <div className="text-xs font-semibold text-[var(--hl2-navy)]">45-79</div>
                        </div>
                        <div className="p-2 bg-[#CFFAFE] border border-[var(--hl2-cyan)] rounded-md text-center">
                          <div className="text-[10px] font-bold text-[var(--hl2-cyan)] uppercase tracking-wider mb-1">Optimal</div>
                          <div className="text-xs font-semibold text-[var(--hl2-navy)]">80-100</div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div className="text-[10px] font-bold uppercase tracking-widest text-[var(--hl2-text)] border-b border-[var(--hl2-border)] pb-2 mb-4">Detailed Biomarkers</div>
                    {analytes.map((a) => (
                      <div key={a.name} className="flex items-center gap-4">
                        <div className="w-32 shrink-0">
                          <div className="text-xs font-bold text-[var(--hl2-navy)] uppercase tracking-wider">{a.name}</div>
                        </div>
                        <div className="flex-1 relative h-3 bg-[var(--hl2-bg)] rounded-full overflow-hidden">
                          <div className="absolute top-0 left-0 h-full hl2-spectrum-bar w-full opacity-30" />
                          <div className="absolute top-0 left-0 h-full rounded-full transition-all duration-1000" style={{ width: `${a.pos}%`, background: a.color }} />
                        </div>
                        <div className="w-16 text-right">
                          <div className="text-sm font-bold text-[var(--hl2-navy)]">{a.value}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="absolute top-6 -right-6 w-full max-w-[600px] h-full bg-white rounded-2xl opacity-50 transform rotate-3 border border-[var(--hl2-border)] -z-10 shadow-lg" />
            <div className="absolute top-12 -right-12 w-full max-w-[600px] h-full bg-[var(--hl2-bg)] rounded-2xl opacity-80 transform rotate-6 border border-[var(--hl2-border)] -z-20" />
          </div>
        </div>
      </section>
    </div>
  );
}
