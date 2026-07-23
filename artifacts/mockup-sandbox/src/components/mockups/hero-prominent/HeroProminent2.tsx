import React from 'react';
import './_hero-prominent-2.css';
import testKitImg from '../test-hero-brand/assets/omega-test.png';
import faviconImg from '../test-hero-brand/assets/brand-bot-favicon.svg';

export default function HeroProminent2() {
  return (
    <div className="hp2-hero-container relative min-h-[900px] w-full bg-[#F7F9FB] flex items-center justify-center overflow-hidden">
      {/* Background Grid & Accents */}
      <div className="absolute inset-0 hp2-bg-grid z-0" />
      <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-[#00AEEF] opacity-[0.04] rounded-full blur-[120px] z-0 -translate-y-1/4 translate-x-1/4" />
      <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-[#E61E26] opacity-[0.03] rounded-full blur-[100px] z-0 translate-y-1/3 -translate-x-1/4" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12 w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center py-20">
        
        {/* Left Column: Copy & CTA */}
        <div className="lg:col-span-5 flex flex-col items-start text-left">
          
          <div className="hp2-fade-up flex items-center gap-2.5 px-4 py-2 bg-white rounded-full border border-black/5 shadow-sm mb-8">
            <img src={faviconImg} alt="" className="w-5 h-5 object-contain" />
            <span className="text-xs font-bold uppercase tracking-widest text-[#1D2939]">
              Brain Omega Test&trade;
            </span>
          </div>

          <h1 className="hp2-fade-up hp2-delay-1 hp2-font-display text-5xl md:text-6xl lg:text-7xl leading-[1.05] text-[#1D2939] mb-6">
            The most important blood test for your <span className="text-[#00AEEF]">brain.</span>
          </h1>

          <p className="hp2-fade-up hp2-delay-2 text-xl md:text-2xl font-bold text-[#1D2939] mb-8 leading-snug">
            Take it at home &mdash; <span className="text-[#E61E26]">no doctor's order required.</span>
          </p>

          <div className="hp2-fade-up hp2-delay-3 flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto">
            <button className="w-full sm:w-auto bg-[#E61E26] hover:bg-[#CC1A22] text-white px-8 py-5 rounded-full text-lg font-black tracking-widest transition-transform hover:-translate-y-1 shadow-[0_8px_24px_rgba(230,30,38,0.3)] flex items-center justify-center gap-3">
              ORDER YOUR KIT
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </button>
            <div className="text-sm font-bold text-[#1D2939] opacity-70 px-4">
              $199 &bull; FSA/HSA Eligible
            </div>
          </div>

          <div className="hp2-fade-up hp2-delay-4 mt-10 flex items-center gap-8 border-t border-black/10 pt-6 w-full">
            <div className="flex items-center gap-2">
              <svg className="w-5 h-5 text-[#00AEEF]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
              </svg>
              <span className="text-sm font-bold uppercase tracking-wider text-[#1D2939]">CLIA-Certified</span>
            </div>
            <div className="flex items-center gap-2">
              <svg className="w-5 h-5 text-[#E61E26]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
              </svg>
              <span className="text-sm font-bold uppercase tracking-wider text-[#1D2939]">Simple Prick</span>
            </div>
          </div>

        </div>

        {/* Right Column: Visualization & Product */}
        <div className="lg:col-span-7 relative flex justify-center items-center hp2-fade-up hp2-delay-2 h-[600px]">
          
          {/* Main Score Element */}
          <div className="absolute z-20 left-4 md:left-12 top-1/2 -translate-y-1/2 hp2-glass rounded-[2.5rem] p-8 shadow-[0_20px_50px_rgba(29,41,57,0.1)] hp2-score-pulse w-[320px]">
            <div className="flex justify-between items-start mb-4">
              <div className="text-xs font-black uppercase tracking-widest text-[#1D2939]/50">Your Score</div>
              <div className="w-3 h-3 rounded-full bg-[#00AEEF] shadow-[0_0_10px_rgba(0,174,239,0.5)]"></div>
            </div>
            
            <div className="relative flex items-center justify-center mb-6">
              <svg viewBox="0 0 160 160" className="w-full h-full -rotate-90 drop-shadow-sm">
                <circle cx="80" cy="80" r="70" fill="none" stroke="#F7F9FB" strokeWidth="12" />
                <circle cx="80" cy="80" r="70" fill="none" stroke="#00AEEF" strokeWidth="12" strokeLinecap="round" strokeDasharray="439.8" strokeDashoffset="70" />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="hp2-font-display text-7xl text-[#1D2939] leading-none tracking-tighter">84</span>
              </div>
            </div>

            <div className="text-center">
              <div className="text-lg font-bold text-[#1D2939] mb-1">Brain Omega Index</div>
              <div className="text-sm font-bold text-[#00AEEF] uppercase tracking-widest px-3 py-1 bg-[#00AEEF]/10 rounded-full inline-block">Optimal Range</div>
            </div>
          </div>

          {/* Product Box Image */}
          <div className="absolute right-0 md:-right-8 top-1/2 -translate-y-1/2 z-10 w-[450px] md:w-[550px] pointer-events-none hp2-fade-up hp2-delay-3">
            <img src={testKitImg} alt="Brain Omega Test Kit" className="w-full h-auto drop-shadow-2xl" />
          </div>

          {/* Floating Data Card */}
          <div className="absolute bottom-8 right-12 md:right-24 z-30 hp2-glass rounded-2xl p-5 shadow-xl hp2-fade-up hp2-delay-5">
            <div className="text-[10px] font-black uppercase tracking-widest text-[#1D2939]/50 mb-3 border-b border-black/5 pb-2">Key Biomarkers</div>
            <div className="space-y-3">
              <div className="flex justify-between items-center gap-8">
                <span className="text-xs font-bold text-[#1D2939]">DHA</span>
                <span className="text-xs font-black text-[#00AEEF]">8.2%</span>
              </div>
              <div className="flex justify-between items-center gap-8">
                <span className="text-xs font-bold text-[#1D2939]">EPA</span>
                <span className="text-xs font-black text-[#00AEEF]">2.4%</span>
              </div>
              <div className="flex justify-between items-center gap-8">
                <span className="text-xs font-bold text-[#1D2939]">AA/EPA</span>
                <span className="text-xs font-black text-[#FDBA16]">1.8</span>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
