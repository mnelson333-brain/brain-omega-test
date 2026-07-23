import React from 'react';
import './_brand-banner-3.css';
import { ShieldCheck, Droplet, ChevronRight } from 'lucide-react';
import botLogo from '../test-hero-brand/assets/brand-bot-logo.png';
import brandMark from '../test-hero-brand/assets/brandmark.png';

export default function BrandBanner3() {
  return (
    <div className="bb3-container">
      <header className="bb3-nav">
        <div className="bb3-nav-container">
          <div className="bb3-nav-left">
            <img src={botLogo} alt="Brain Omega Test" className="bb3-nav-logo" />
            <nav className="bb3-nav-links">
              <a href="#test" className="bb3-nav-link bb3-active">THE TEST</a>
              <a href="#report" className="bb3-nav-link">SAMPLE REPORT</a>
              <a href="#protocol" className="bb3-nav-link">PROTOCOL FORMULATIONS</a>
              <a href="#clinical" className="bb3-nav-link">CLINICAL DATA</a>
            </nav>
          </div>
          <div className="bb3-nav-right">
            <button className="bb3-btn-outline">GET BASELINE</button>
          </div>
        </div>
      </header>

      <div className="bb3-spectrum-line"></div>

      <section className="bb3-hero-band">
        <div className="bb3-hero-container">
          <div className="bb3-seal-visual hidden lg:flex">
            <div className="bb3-seal-container">
              <img src={brandMark} alt="Brain Omega Test Certification Seal" className="bb3-seal-img" />
            </div>
          </div>

          <div className="bb3-hero-content">
            <h1 className="bb3-hero-title">
              Brain <span className="bb3-cyan">Omega</span> Test
            </h1>
            
            <h2 className="bb3-hero-subtitle">
              The most important blood test for your brain.
            </h2>
            
            <p className="bb3-hero-body">
              A clinical-grade at-home blood test measuring omega-3 fatty acids in red blood cells. Take it at home &mdash; no doctor's order required.
            </p>
            
            <div className="bb3-hero-actions">
              <button className="bb3-btn-primary">
                ORDER YOUR KIT <ChevronRight className="w-4 h-4 ml-2" />
              </button>
            </div>
            
            <div className="bb3-trust-cues">
              <div className="bb3-trust-cue">
                <ShieldCheck className="w-5 h-5 bb3-red" />
                <span>CLIA-Certified</span>
              </div>
              <div className="bb3-trust-cue">
                <Droplet className="w-5 h-5 bb3-red" />
                <span>Simple Prick</span>
              </div>
            </div>
          </div>
        </div>
      </section>
      
      <section className="bb3-content-placeholder">
        {/* Placeholder for remaining page content */}
      </section>
    </div>
  );
}
