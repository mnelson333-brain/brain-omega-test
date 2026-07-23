import React from 'react';
import './_hero-prominent-5.css';
import { Microscope, Droplet, ArrowRight } from 'lucide-react';
import botFavicon from '../test-hero-brand/assets/brand-bot-favicon.svg';
import omegaTestKit from '../test-hero-brand/assets/omega-test.png';

export default function HeroProminent5() {
  return (
    <div className="hp5-wrapper">
      <div className="hp5-bg-accent" />
      <div className="hp5-bg-accent-2" />
      
      <div className="hp5-brand-mark">
        <img src={botFavicon} alt="Brain Omega Test Logo" className="hp5-brand-icon" />
        <div className="hp5-brand-name">
          Brain <span>Omega Test™</span>
        </div>
      </div>

      <div className="hp5-container">
        <div className="hp5-content">
          <div className="hp5-urgency">Protect Your Cognitive Future</div>
          <h1 className="hp5-title">
            The most important blood test for your <span>brain.</span>
          </h1>
          <p className="hp5-subtitle">
            Take it at home — <span>no doctor's order required.</span>
          </p>
          
          <div className="hp5-cta-group">
            <button className="hp5-btn">
              ORDER YOUR KIT <ArrowRight size={20} strokeWidth={3} />
            </button>
            <div className="hp5-trust-cues">
              <div className="hp5-trust-item">
                <Microscope size={20} className="hp5-trust-icon" />
                <span>CLIA-Certified</span>
              </div>
              <div className="hp5-trust-item">
                <Droplet size={20} className="hp5-trust-icon" />
                <span>Simple Prick</span>
              </div>
            </div>
          </div>
        </div>

        <div className="hp5-visual">
          <div className="hp5-product-backdrop" />
          <img src={omegaTestKit} alt="Brain Omega Test Kit" className="hp5-product-img" />
          
          <div className="hp5-score-badge">
            <div className="hp5-score-ring">
              <svg viewBox="0 0 100 100" className="hp5-score-svg">
                <circle cx="50" cy="50" r="44" fill="none" stroke="#F7F9FB" strokeWidth="8" />
                <circle cx="50" cy="50" r="44" fill="none" stroke="#00AEEF" strokeWidth="8" strokeLinecap="round" strokeDasharray="276" strokeDashoffset="44" />
              </svg>
              <span className="hp5-score-num">84</span>
            </div>
            <div className="hp5-score-text">
              <span className="hp5-score-label">Brain Omega Index</span>
              <span className="hp5-score-desc">Optimal Range</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
