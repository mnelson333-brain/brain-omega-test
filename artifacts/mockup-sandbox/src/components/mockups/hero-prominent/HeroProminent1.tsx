import React from 'react';
import './_hero-prominent-1.css';
import botFavicon from '../test-hero-brand/assets/brand-bot-favicon.svg';
import omegaTestKit from '../test-hero-brand/assets/omega-test.png';

export default function HeroProminent1() {
  return (
    <div className="hero-prominent-1">
      <div className="hero-prominent-1-bg-pattern" />
      
      {/* Background Masthead */}
      <div className="hero-prominent-1-masthead hero-prominent-1-display">
        Brain Omega Test&trade;
      </div>

      {/* Header */}
      <header className="relative z-20 w-full max-w-7xl mx-auto px-6 py-6 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <img src={botFavicon} alt="Brain Omega Test Logo" className="w-10 h-10" />
          <div className="hero-prominent-1-display text-xl tracking-tight leading-none pt-1">
            Brain <span className="font-sans font-light tracking-normal text-base">Omega Test&trade;</span>
          </div>
        </div>
        <div className="hidden md:flex items-center gap-6 font-bold text-sm uppercase tracking-widest text-[#1D2939]">
          <a href="#" className="hover:text-[#E61E26] transition-colors">The Science</a>
          <a href="#" className="hover:text-[#E61E26] transition-colors">How it Works</a>
          <a href="#" className="hover:text-[#E61E26] transition-colors">Sample Report</a>
        </div>
      </header>

      {/* Main Content */}
      <main className="relative z-10 flex-1 w-full max-w-7xl mx-auto px-6 flex flex-col lg:flex-row items-center justify-center gap-12 lg:gap-24 pt-12 pb-24">
        
        {/* Left Copy */}
        <div className="flex-1 text-center lg:text-left pt-12 lg:pt-0 max-w-2xl lg:max-w-none">
          <div className="hero-prominent-1-fade-up inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white text-[#E61E26] text-xs font-black uppercase tracking-widest mb-8 border border-[#E61E26]/20 shadow-sm">
            <span className="w-2 h-2 rounded-full bg-[#E61E26] animate-pulse" />
            Clinical-Grade At-Home Testing
          </div>

          <h1 className="hero-prominent-1-fade-up hero-prominent-1-delay-1 hero-prominent-1-display text-5xl md:text-6xl lg:text-7xl xl:text-[5rem] text-[#1D2939] leading-[1.05] mb-8">
            The most important blood test for your <span className="text-[#00AEEF]">brain.</span>
          </h1>

          <p className="hero-prominent-1-fade-up hero-prominent-1-delay-2 text-xl md:text-2xl font-medium text-[#1D2939]/80 mb-10 leading-snug">
            Take it at home &mdash; <span className="font-bold text-[#E61E26]">no doctor's order required.</span> Measure your exact cellular levels of cognitive-protective fatty acids.
          </p>

          <div className="hero-prominent-1-cta-wrapper hero-prominent-1-fade-up hero-prominent-1-delay-3 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-6">
            <button className="hero-prominent-1-button w-full sm:w-auto justify-center">
              Order Your Kit
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12h14M12 5l7 7-7 7"/>
              </svg>
            </button>
            
            <div className="flex flex-col gap-3">
              <div className="hero-prominent-1-trust-badge">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
                  <path d="M9 12l2 2 4-4"/>
                </svg>
                CLIA-Certified
              </div>
              <div className="hero-prominent-1-trust-badge">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/>
                </svg>
                Simple Prick
              </div>
            </div>
          </div>
        </div>

        {/* Right Product */}
        <div className="flex-1 relative w-full max-w-lg lg:max-w-none flex justify-center hero-prominent-1-fade-up hero-prominent-1-delay-4 mt-12 lg:mt-0">
          <div className="hero-prominent-1-product-glow" />
          
          <div className="relative">
            <img 
              src={omegaTestKit} 
              alt="Brain Omega Test Kit" 
              className="hero-prominent-1-product-image w-full h-auto max-w-[500px] object-contain"
            />
            
            <div className="hero-prominent-1-score-badge">
              <div className="text-[10px] font-black uppercase tracking-widest text-[#1D2939]/50 mb-3">Your Result</div>
              <div className="hero-prominent-1-score-ring">
                <span className="hero-prominent-1-display text-4xl mt-1">84</span>
              </div>
              <div className="text-xs font-bold uppercase tracking-widest text-[#00AEEF] mt-2 bg-[#00AEEF]/10 px-2 py-1 rounded">Optimal</div>
            </div>

            {/* Biomarker Floating Labels */}
            <div className="absolute top-1/4 -left-8 bg-white/90 backdrop-blur px-3 py-2 rounded-lg shadow-sm border border-black/5 text-xs font-bold text-[#1D2939] uppercase tracking-wider">
              <span className="text-[#00AEEF] mr-2">&bull;</span> DHA Level
            </div>
            <div className="absolute bottom-1/4 -right-4 bg-white/90 backdrop-blur px-3 py-2 rounded-lg shadow-sm border border-black/5 text-xs font-bold text-[#1D2939] uppercase tracking-wider">
              <span className="text-[#FDBA16] mr-2">&bull;</span> EPA Ratio
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
