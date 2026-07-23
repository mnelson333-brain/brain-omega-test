import React from 'react';
import './_brand-banner-1.css';
import brandBotLogo from '../test-hero-brand/assets/brand-bot-logo.png';
import brandmark from '../test-hero-brand/assets/brandmark.png';
import kitBoxClosed from '../test-hero-brand/assets/kit-box-closed.png';

export default function BrandBanner1() {
  return (
    <div className="bot-banner-1-wrapper">
      {/* Top Navigation */}
      <nav className="bot-banner-1-nav">
        <a href="#home" className="flex items-center">
          <img src={brandBotLogo} alt="Brain Omega Test Logo" className="bot-banner-1-nav-logo" />
        </a>
        
        <div className="bot-banner-1-nav-links">
          <a href="#test" className="bot-banner-1-nav-link">The Test</a>
          <a href="#report" className="bot-banner-1-nav-link">Sample Report</a>
          <a href="#protocols" className="bot-banner-1-nav-link">Protocol Formulations</a>
          <a href="#data" className="bot-banner-1-nav-link">Clinical Data</a>
        </div>

        <button className="bot-banner-1-nav-btn">
          Get Baseline
        </button>
      </nav>

      {/* Hero Section */}
      <main className="bot-banner-1-hero">
        <div className="bot-banner-1-container">
          {/* Content Left */}
          <div className="bot-banner-1-content">
            <div className="bot-banner-1-brand-lockup">
              <img src={brandmark} alt="Brain Omega Test Seal" className="bot-banner-1-brand-icon" />
              <h1 className="bot-banner-1-brand-name">
                Brain<br/>Omega Test<span className="bot-banner-1-brand-tm">™</span>
              </h1>
            </div>
            
            <h2 className="bot-banner-1-headline">
              The most important blood test for your brain.
            </h2>
            
            <p className="bot-banner-1-copy">
              A clinical-grade assessment of your cellular omega-3 fatty acids. 
              Take it at home &mdash; <span className="bot-banner-1-copy-bold">no doctor's order required.</span>
            </p>
            
            <div className="bot-banner-1-actions">
              <button className="bot-banner-1-cta">
                Order Your Kit
              </button>
              
              <div className="bot-banner-1-trust-group">
                <div className="bot-banner-1-trust-item">
                  <svg className="bot-banner-1-trust-icon" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  CLIA-Certified
                </div>
                <div className="bot-banner-1-trust-item">
                  <svg className="bot-banner-1-trust-icon" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
                  </svg>
                  Simple Prick
                </div>
              </div>
            </div>
          </div>
          
          {/* Visual Right */}
          <div className="bot-banner-1-visual">
            <img src={kitBoxClosed} alt="Brain Omega Test Kit" className="bot-banner-1-kit-img" />
          </div>
        </div>
      </main>
    </div>
  );
}
