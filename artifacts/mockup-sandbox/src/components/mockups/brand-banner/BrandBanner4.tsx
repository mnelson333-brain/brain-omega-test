import React from 'react';
import './_brand-banner-4.css';
import brandmark from '../test-hero-brand/assets/brandmark.png';
import botLogo from '../test-hero-brand/assets/brand-bot-logo.png';
import { Microscope, Droplets } from 'lucide-react';

export default function BrandBanner4() {
  return (
    <div className="bb4-container">
      {/* Subtle Background Elements */}
      <div className="bb4-bg-pattern"></div>
      <div className="bb4-bg-gradient"></div>

      {/* Slim Nav Bar */}
      <nav className="bb4-nav">
        <div className="bb4-nav-brand">
          <img src={botLogo} alt="Brain Omega Test Logo" className="bb4-nav-logo" />
        </div>
        
        <div className="bb4-nav-links">
          <a href="#" className="bb4-nav-link">The Test</a>
          <a href="#" className="bb4-nav-link">Sample Report</a>
          <a href="#" className="bb4-nav-link">Protocol Formulations</a>
          <a href="#" className="bb4-nav-link">Clinical Data</a>
        </div>

        <button className="bb4-nav-cta">Get Baseline</button>
      </nav>

      {/* Centered Hero Content */}
      <main className="bb4-hero">
        
        {/* Brandmark Seal */}
        <div className="bb4-seal-wrapper">
          <img src={brandmark} alt="Brain Omega Test Seal" className="bb4-seal" />
        </div>

        {/* Refined Typography Lockup */}
        <h1 className="bb4-title">
          Brain Omega Test<span className="bb4-title-tm">™</span>
        </h1>
        
        <h2 className="bb4-subtitle">
          The most important blood test for your brain.
        </h2>
        
        <p className="bb4-description">
          Take it at home &mdash; no doctor's order required.
        </p>
        
        <button className="bb4-hero-cta">
          Order Your Kit
        </button>
        
        <div className="bb4-trust-bar">
          <div className="bb4-trust-item">
            <Microscope size={16} className="bb4-trust-icon" />
            <span>CLIA-Certified</span>
          </div>
          <div className="bb4-trust-item">
            <Droplets size={16} className="bb4-trust-icon" />
            <span>Simple Prick</span>
          </div>
        </div>

      </main>
    </div>
  );
}
