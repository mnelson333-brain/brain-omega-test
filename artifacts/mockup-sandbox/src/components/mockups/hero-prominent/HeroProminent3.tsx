import React from 'react';
import './_hero-prominent-3.css';
import kitOpen from '../test-hero-brand/assets/kit-box-open.png';
import omegaTest from '../test-hero-brand/assets/omega-test.png';
import favicon from '../test-hero-brand/assets/brand-bot-favicon.svg';
import { ArrowRight, ShieldCheck, Droplets } from 'lucide-react';

export default function HeroProminent3() {
  return (
    <div className="hero-prominent-3-container">
      <div className="hero-prominent-3-grid" />
      <div className="hero-prominent-3-light" />
      
      <div className="max-w-[1400px] mx-auto w-full px-6 lg:px-12 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center relative z-10 py-20">
        
        {/* Left: Content */}
        <div className="flex flex-col gap-8">
          <div className="hp3-animate-fade-up flex items-center gap-3">
            <img src={favicon} alt="Brain Omega Test" className="w-8 h-8 opacity-90 brightness-150" />
            <span className="text-white/70 tracking-[0.2em] uppercase text-sm font-bold">Brain Omega Test™</span>
          </div>

          <h1 className="hero-prominent-3-title hp3-animate-fade-up hp3-delay-1 text-5xl md:text-6xl lg:text-7xl font-bold leading-[1.05] text-white drop-shadow-lg">
            The most important blood test for your <span className="text-[var(--bot-cyan)] inline-block">brain.</span>
          </h1>

          <p className="hp3-animate-fade-up hp3-delay-2 text-xl md:text-2xl text-white/70 font-medium leading-relaxed max-w-xl">
            Take it at home — <span className="text-white">no doctor's order required.</span> Measure your exact levels of cognitive-protective fatty acids.
          </p>

          <div className="hp3-animate-fade-up hp3-delay-3 flex flex-col sm:flex-row items-center gap-8 mt-4">
            <button className="bg-[var(--bot-cyan)] hover:bg-[#009EDB] text-white px-10 py-5 rounded-full text-lg font-bold tracking-widest uppercase transition-all shadow-[0_0_30px_rgba(0,174,239,0.4)] hover:shadow-[0_0_50px_rgba(0,174,239,0.6)] hover:-translate-y-1 flex items-center justify-center gap-3 w-full sm:w-auto group">
              ORDER YOUR KIT 
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1.5 transition-transform" />
            </button>
            <div className="flex items-center gap-6 text-sm font-semibold text-white/70 uppercase tracking-wide">
              <div className="flex items-center gap-2.5">
                <ShieldCheck className="w-5 h-5 text-[var(--bot-cyan)]" />
                CLIA-Certified
              </div>
              <div className="flex items-center gap-2.5">
                <Droplets className="w-5 h-5 text-[var(--bot-red)]" />
                Simple Prick
              </div>
            </div>
          </div>
        </div>

        {/* Right: Stage / Product */}
        <div className="relative h-[600px] lg:h-[700px] flex items-center justify-center hp3-animate-fade-up hp3-delay-2 mt-12 lg:mt-0">
          
          {/* Spotlight behind product */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-white rounded-full blur-[150px] opacity-10 pointer-events-none" />
          
          {/* Main Kit Box */}
          <img 
            src={kitOpen} 
            alt="Brain Omega Test Kit" 
            className="absolute z-20 w-[550px] lg:w-[650px] max-w-none hp3-float-main drop-shadow-[0_40px_50px_rgba(0,0,0,0.8)] object-contain"
            style={{ top: '50%', left: '50%' }}
          />
          
          {/* Test device floating */}
          <img 
            src={omegaTest} 
            alt="Blood spot card" 
            className="absolute z-30 w-[200px] lg:w-[240px] object-contain drop-shadow-[0_20px_30px_rgba(0,0,0,0.6)] hp3-float-sub"
            style={{ bottom: '15%', right: '5%', animationDelay: '-2s' }}
          />

          {/* Score Badge */}
          <div 
            className="absolute z-40 bg-[var(--bot-navy)]/90 border border-white/20 rounded-3xl p-6 md:p-8 shadow-[0_30px_60px_rgba(0,0,0,0.8)] backdrop-blur-2xl flex items-center gap-6 hp3-float-card"
            style={{ top: '10%', left: '0%', animationDelay: '-4s' }}
          >
            <div className="relative w-24 h-24 md:w-28 md:h-28 flex items-center justify-center">
              <svg viewBox="0 0 100 100" className="w-full h-full hp3-score-ring absolute inset-0 drop-shadow-[0_0_10px_rgba(0,174,239,0.5)]">
                <circle cx="50" cy="50" r="45" fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="6" />
                <circle 
                  cx="50" cy="50" r="45" fill="none" 
                  stroke="var(--bot-cyan)" strokeWidth="6" strokeLinecap="round"
                  className="hp3-score-circle"
                />
              </svg>
              <div className="relative z-10 flex flex-col items-center">
                <span className="hero-prominent-3-title text-5xl md:text-6xl text-white leading-none tracking-tighter">84</span>
              </div>
            </div>
            <div>
              <div className="text-[11px] text-white/50 font-bold uppercase tracking-widest mb-1.5">Your Score</div>
              <div className="text-xl md:text-2xl font-bold text-white leading-tight">Brain Omega<br/>Index</div>
              <div className="text-xs md:text-sm text-[var(--bot-cyan)] font-bold uppercase tracking-widest mt-2 flex items-center gap-1.5">
                <div className="w-2 h-2 rounded-full bg-[var(--bot-cyan)] animate-pulse" />
                Optimal Range
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
