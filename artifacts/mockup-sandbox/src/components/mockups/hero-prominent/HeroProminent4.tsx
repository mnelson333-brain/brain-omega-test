import React from 'react';
import './_hero-prominent-4.css';
import botFavicon from '../test-hero-brand/assets/brand-bot-favicon.svg';
import omegaTest from '../test-hero-brand/assets/omega-test.png';

export default function HeroProminent4() {
  return (
    <div className="hp4-container">
      {/* Background Elements */}
      <div className="hp4-showroom-bg"></div>
      
      <div className="max-w-7xl mx-auto w-full px-6 md:px-12 grid grid-cols-1 lg:grid-cols-2 gap-16 relative z-10">
        
        {/* Left Column: Copy */}
        <div className="flex flex-col justify-center pt-12 lg:pt-0">
          <div className="hp4-animate-up flex items-center gap-3 mb-8">
            <img src={botFavicon} alt="Brain Omega Test Logo" className="w-8 h-8" />
            <span className="font-bold text-[var(--hp4-navy)] tracking-tight uppercase text-sm">
              Brain Omega Test&trade;
            </span>
          </div>

          <h1 className="hp4-animate-up hp4-delay-1 hp4-display text-5xl sm:text-6xl lg:text-[72px] leading-[1.05] text-[var(--hp4-navy)] mb-6">
            The most important blood test for your <span className="text-[var(--hp4-cyan)]">brain.</span>
          </h1>

          <p className="hp4-animate-up hp4-delay-2 text-xl sm:text-2xl text-[var(--hp4-navy)] font-medium mb-8 leading-snug">
            Take it at home &mdash; <span className="text-[var(--hp4-red)]">no doctor's order required.</span>
          </p>

          <div className="hp4-animate-up hp4-delay-3 flex flex-col sm:flex-row items-center gap-5 mb-10">
            <button className="hp4-cta-btn w-full sm:w-auto px-10 py-5 rounded-full font-bold text-lg tracking-wide flex items-center justify-center gap-3">
              ORDER YOUR KIT
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2.5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </button>
            <div className="flex items-center gap-4 text-sm font-bold text-[var(--hp4-navy)] opacity-80">
              <span className="flex items-center gap-1.5">
                <svg className="w-5 h-5 text-[var(--hp4-cyan)]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                CLIA-Certified
              </span>
              <span className="w-1 h-1 bg-[#CBD5E1] rounded-full"></span>
              <span className="flex items-center gap-1.5">
                <svg className="w-5 h-5 text-[var(--hp4-red)]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
                </svg>
                Simple Prick
              </span>
            </div>
          </div>
        </div>

        {/* Right Column: Product Presentation */}
        <div className="relative flex items-center justify-center min-h-[500px] lg:min-h-[700px]">
          <div className="hp4-showroom-light"></div>
          
          {/* Main Kit Image */}
          <div className="hp4-animate-up hp4-delay-2 relative z-10 hp4-float-item w-[110%] ml-[-5%] lg:w-[130%] lg:ml-0">
            <img 
              src={omegaTest} 
              alt="Brain Omega Test Kit" 
              className="w-full h-auto object-contain drop-shadow-2xl mix-blend-multiply"
              style={{ filter: 'brightness(1.05) contrast(1.05)' }}
            />
          </div>

          {/* Floating UI Card: Score */}
          <div className="hp4-animate-up hp4-delay-4 absolute top-[10%] lg:top-[15%] right-0 lg:-right-8 z-20 hp4-glass-card rounded-2xl p-6 flex flex-col items-center gap-4 hp4-float-item" style={{ animationDelay: '-2s' }}>
            <div className="text-[10px] font-bold tracking-widest text-gray-500 uppercase">Brain Omega Index</div>
            <div className="relative w-28 h-28 flex items-center justify-center">
              <svg className="absolute inset-0 w-full h-full hp4-score-ring" viewBox="0 0 100 100">
                <circle className="hp4-ring-bg" cx="50" cy="50" r="45" />
                <circle className="hp4-ring-value" cx="50" cy="50" r="45" />
              </svg>
              <div className="flex flex-col items-center">
                <span className="hp4-display text-4xl text-[var(--hp4-navy)] leading-none mt-1">84</span>
              </div>
            </div>
            <div className="bg-[#E0F2FE] text-[var(--hp4-cyan)] px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
              Optimal
            </div>
          </div>

          {/* Floating UI Pill: Biomarker 1 */}
          <div className="hp4-animate-up hp4-delay-5 absolute bottom-[25%] left-0 lg:-left-12 z-20 hp4-data-pill rounded-xl px-4 py-3 flex items-center gap-4 hp4-float-item" style={{ animationDelay: '-4s' }}>
            <div className="flex flex-col">
              <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">DHA Level</span>
              <span className="text-sm font-bold text-[var(--hp4-navy)]">8.5%</span>
            </div>
            <div className="w-12 h-1.5 bg-gray-100 rounded-full overflow-hidden">
              <div className="h-full bg-[var(--hp4-cyan)] w-[85%] rounded-full"></div>
            </div>
          </div>

          {/* Floating UI Pill: Biomarker 2 */}
          <div className="hp4-animate-up hp4-delay-5 absolute bottom-[10%] lg:bottom-[15%] right-[10%] lg:right-[5%] z-20 hp4-data-pill rounded-xl px-4 py-3 flex items-center gap-4 hp4-float-item" style={{ animationDelay: '-1s' }}>
            <div className="flex flex-col">
              <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">EPA Level</span>
              <span className="text-sm font-bold text-[var(--hp4-navy)]">2.1%</span>
            </div>
            <div className="w-12 h-1.5 bg-gray-100 rounded-full overflow-hidden">
              <div className="h-full bg-[var(--hp4-cyan)] w-[70%] rounded-full"></div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
