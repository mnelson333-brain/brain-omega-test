import React from 'react';
import './_brand-banner-2.css';
import brandLogo from '../test-hero-brand/assets/brand-bot-logo.png';
import brandMark from '../test-hero-brand/assets/brandmark.png';
import kitBoxOpen from '../test-hero-brand/assets/kit-box-open.png';

export default function BrandBanner2() {
  return (
    <div className="brand-banner-2-container">
      {/* Navigation */}
      <nav className="brand-banner-2-nav">
        <div className="brand-banner-2-nav-logo">
          <img src={brandLogo} alt="Brain Omega Test Logo" />
        </div>
        
        <div className="brand-banner-2-nav-links">
          <a href="#" className="brand-banner-2-nav-link">The Test</a>
          <a href="#" className="brand-banner-2-nav-link">Sample Report</a>
          <a href="#" className="brand-banner-2-nav-link">Protocol Formulations</a>
          <a href="#" className="brand-banner-2-nav-link">Clinical Data</a>
        </div>

        <button className="brand-banner-2-btn-nav">Get Baseline</button>
      </nav>

      {/* Main Content */}
      <main className="brand-banner-2-main">
        <div className="brand-banner-2-split">
          
          {/* Left Column - Editorial Lockup */}
          <div className="brand-banner-2-left">
            <div className="brand-banner-2-lockup">
              <div className="brand-banner-2-seal">
                <img src={brandMark} alt="Brain Omega Test Seal" />
              </div>
              <h1 className="brand-banner-2-brand-name">
                <span>Brain</span>
                <span>Omega</span>
                <span>Test</span>
              </h1>
            </div>

            <div className="brand-banner-2-spectrum-rule" />

            <h2 className="brand-banner-2-subtitle">
              The most important blood test for your brain.
            </h2>
            
            <p className="brand-banner-2-description">
              Take it at home &mdash; no doctor's order required. Measure your red blood cell omega-3 levels and get your Brain Omega Index.
            </p>

            <div className="brand-banner-2-actions">
              <button className="brand-banner-2-btn-large">
                Order Your Kit
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="5" y1="12" x2="19" y2="12"></line>
                  <polyline points="12 5 19 12 12 19"></polyline>
                </svg>
              </button>

              <div className="brand-banner-2-trust-cues">
                <div className="brand-banner-2-trust-item">
                  <svg className="brand-banner-2-trust-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
                    <polyline points="22 4 12 14.01 9 11.01"></polyline>
                  </svg>
                  CLIA-Certified
                </div>
                <div className="brand-banner-2-trust-item">
                  <svg className="brand-banner-2-trust-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
                  </svg>
                  Simple Prick
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - Visual */}
          <div className="brand-banner-2-right">
            <div className="brand-banner-2-product-wrapper">
              <img 
                src={kitBoxOpen} 
                alt="Brain Omega Test Kit Box" 
                className="brand-banner-2-product-img"
              />
            </div>
          </div>

        </div>
      </main>
    </div>
  );
}
