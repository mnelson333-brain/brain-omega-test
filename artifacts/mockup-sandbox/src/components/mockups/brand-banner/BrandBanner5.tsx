import React from 'react';
import './_brand-banner-5.css';
import brandLogo from '../test-hero-brand/assets/brand-bot-logo.png';
import brandMark from '../test-hero-brand/assets/brandmark.png';

export default function BrandBanner5() {
  return (
    <div className="bot-bb5-container">
      {/* Navigation */}
      <nav className="bot-bb5-nav">
        <div className="bot-bb5-nav-inner">
          <a href="#" className="bot-bb5-nav-logo-link">
            <img src={brandLogo} alt="Brain Omega Test" className="bot-bb5-nav-logo" />
          </a>
          
          <div className="bot-bb5-nav-links">
            <a href="#" className="bot-bb5-nav-link">The Test</a>
            <a href="#" className="bot-bb5-nav-link">Sample Report</a>
            <a href="#" className="bot-bb5-nav-link">Protocol Formulations</a>
            <a href="#" className="bot-bb5-nav-link">Clinical Data</a>
          </div>

          <button className="bot-bb5-nav-btn">
            Get Baseline
          </button>
        </div>
      </nav>

      {/* Main Content */}
      <main className="bot-bb5-hero">
        <div className="bot-bb5-hero-bg-accent" />
        
        <div className="bot-bb5-hero-inner">
          <div className="bot-bb5-brand-lockup">
            <img src={brandMark} alt="Brandmark" className="bot-bb5-brandmark" />
            <h1 className="bot-bb5-brand-text">
              Brain Omega Test<span className="bot-bb5-trademark">™</span>
            </h1>
          </div>

          <h2 className="bot-bb5-headline">
            The most important blood test for your brain.
          </h2>
          <p className="bot-bb5-subhead">
            Take it at home — no doctor's order required.
          </p>

          <div className="bot-bb5-actions">
            <button className="bot-bb5-cta">
              Order Your Kit
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="5" y1="12" x2="19" y2="12"></line>
                <polyline points="12 5 19 12 12 19"></polyline>
              </svg>
            </button>

            <div className="bot-bb5-score-badge">
              <div className="bot-bb5-score-circle">84</div>
              <span className="bot-bb5-score-label">Brain Omega Index</span>
            </div>
          </div>

          <div className="bot-bb5-trust-cues">
            <div className="bot-bb5-trust-item">
              <svg className="bot-bb5-trust-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
              </svg>
              CLIA-Certified
            </div>
            <div className="bot-bb5-trust-item">
              <svg className="bot-bb5-trust-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="10"></circle>
                <path d="M12 16v-4"></path>
                <path d="M12 8h.01"></path>
              </svg>
              Simple Prick
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
