import React, { useEffect, useState } from 'react';
import { ArrowRight, FileBarChart, Microscope, Droplets, LogIn } from 'lucide-react';
import './_hero-left-4.css';

import botLogo from '../test-hero-brand/assets/brand-bot-logo-trans.png';
import brandmark from '../test-hero-brand/assets/bot-seal.png';
import botWordmark from '../test-hero-brand/assets/bot-wordmark.png';
import botFavicon from '../test-hero-brand/assets/brand-bot-favicon.svg';

export default function HeroLeft4() {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setLoaded(true), 100);
    return () => clearTimeout(t);
  }, []);

  const score = 84;
  const angle = ((score * 3.6 - 90) * Math.PI) / 180;
  const gx = 100 + 90 * Math.cos(angle);
  const gy = 100 + 90 * Math.sin(angle);

  const analytes = [
    { name: 'DHA', value: '4.8%', pos: 85, color: 'var(--hl4-cyan)' },
    { name: 'EPA', value: '1.3%', pos: 70, color: 'var(--hl4-amber)' },
    { name: 'Omega 3 Index', value: '7.4%', pos: 80, color: 'var(--hl4-cyan)' },
    { name: 'AA/EPA', value: '3:1', pos: 84, color: 'var(--hl4-cyan)' },
    { name: 'Omega 6/Omega 3', value: '3.8:1', pos: 80, color: 'var(--hl4-cyan)' },
    { name: 'Oleic Acid', value: '15.4%', pos: 82, color: 'var(--hl4-cyan)' },
    { name: 'Brain Omega Index', value: '84', pos: 84, color: 'var(--hl4-cyan)' },
  ];

  return (
    <div className="hl4-container">
      {/* Header */}
      <header className="hl4-header">
        <div className="hl4-header-inner">
          <div className="hl4-header-left">
            <a href="#" className="hl4-header-logo-link">
              <img src={botLogo} alt="Brain Omega Test" className="hl4-header-logo" />
            </a>
            
            <nav className="hl4-nav">
              <a href="#" className="hl4-nav-link hl4-nav-active">
                <span className="hl4-nav-dot" />
                The Test
              </a>
              <div className="hl4-nav-divider" />
              <a href="#" className="hl4-nav-link">Sample Report</a>
              <a href="#" className="hl4-nav-link">Protocol Formulations</a>
              <a href="#" className="hl4-nav-link">Clinical Data</a>
            </nav>
          </div>

          <div className="hl4-header-right">
            <a href="#" className="hl4-header-login">
              <LogIn className="w-3.5 h-3.5" />
              Log In
            </a>
            <a href="#" className="hl4-btn-ghost">
              Get Baseline <ArrowRight className="ml-2 w-3 h-3" />
            </a>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="hl4-hero">
        <div className="hl4-bg-skew" />
        <div className="hl4-bg-glow" />
        
        <div className="hl4-grid">
          {/* LEFT COLUMN - DESIGN FOCUS */}
          <div className="hl4-col-left">
            {/* Watermark Seal */}
            <div className="hl4-watermark">
              <img src={brandmark} alt="" />
            </div>

            <div className="hl4-content-wrapper">
              <div className="hl4-big-logo-wrap">
                <img src={brandmark} alt="Brain Omega Test seal" className="hl4-big-seal" />
                <img src={botWordmark} alt="Brain Omega Test" className="hl4-big-logo" />
              </div>

              <h1 className="hl4-headline">
                The most important blood test for your <span className="hl4-text-cyan">brain.</span>
              </h1>

              <p className="hl4-subheadline">
                Take it at home &mdash; <span className="hl4-text-red">no doctor's order required.</span>
              </p>

              <p className="hl4-body">
                A clinical-grade blood test that maps your exact cellular levels of cognitive-protective fatty acids into one definitive report.
              </p>

              <div className="hl4-cta-wrap">
                <a href="#" className="hl4-btn-primary">
                  ORDER YOUR KIT <ArrowRight className="w-5 h-5" />
                </a>
              </div>

              <div className="hl4-trust-cues">
                <div className="hl4-trust-cue">
                  <Microscope className="w-5 h-5 hl4-text-cyan" />
                  CLIA-Certified
                </div>
                <div className="hl4-trust-cue">
                  <Droplets className="w-5 h-5 hl4-text-cyan" />
                  Simple Prick
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN - AS-IS */}
          <div className="hl4-col-right">
            <div className="hl4-card ir-3d-card">
              <div className="hl4-card-header">
                <div className="hl4-card-logo-group">
                  <img src={botFavicon} alt="" className="hl4-card-favicon" />
                  <div>
                    <div className="hl4-card-eyebrow">Official Report</div>
                    <div className="hl4-card-title">Brain Omega Test</div>
                  </div>
                </div>
                <div className="hl4-card-meta-group">
                  <div className="hl4-pill-nav">
                    <button className="hl4-pill-btn hl4-pill-active">Results</button>
                    <button className="hl4-pill-btn">Trend</button>
                    <button className="hl4-pill-btn">Index</button>
                  </div>
                  <div className="hl4-patient-id">
                    <div className="hl4-card-eyebrow text-right">Patient ID</div>
                    <div className="hl4-patient-code">BOT-9482-11</div>
                  </div>
                </div>
              </div>

              <div className="hl4-report-view">
                <div className="hl4-gauge-section">
                  <div className="hl4-gauge-wrap">
                    <svg viewBox="0 0 200 200" className="hl4-gauge-svg">
                      <circle cx="100" cy="100" r="90" fill="none" stroke="var(--hl4-bg)" strokeWidth="12" />
                      <circle cx="100" cy="100" r="90" fill="none" stroke="var(--hl4-red)" strokeWidth="12" strokeDasharray="248 317" strokeDashoffset="-3" />
                      <circle cx="100" cy="100" r="90" fill="none" stroke="var(--hl4-amber)" strokeWidth="12" strokeDasharray="186 379" strokeDashoffset="-257" />
                      <circle cx="100" cy="100" r="90" fill="none" stroke="var(--hl4-cyan)" strokeWidth="12" strokeDasharray="113 452" strokeDashoffset="-449" />
                    </svg>

                    {loaded && (
                      <svg viewBox="0 0 200 200" className="hl4-gauge-dot">
                        <circle cx={gx.toFixed(1)} cy={gy.toFixed(1)} r="10" fill="white" stroke="var(--hl4-navy)" strokeWidth="3" />
                        <circle cx={gx.toFixed(1)} cy={gy.toFixed(1)} r="3" fill="var(--hl4-navy)" />
                      </svg>
                    )}

                    <div className="hl4-gauge-center">
                      <div className="hl4-gauge-label">Index Score</div>
                      <div className="hl4-gauge-score">{loaded ? score : '0'}</div>
                      <div className="hl4-gauge-tier">Optimal</div>
                    </div>
                  </div>

                  <div className="hl4-gauge-info">
                    <h3 className="hl4-gauge-heading">Your Brain Omega Index</h3>
                    <p className="hl4-gauge-desc">
                      Your score reflects the levels of neuroprotective fatty acids measured in your red blood cell membranes &mdash; one clear number, tracked over time.
                    </p>
                    <div className="hl4-tier-grid">
                      <div className="hl4-tier-card">
                        <div className="hl4-tier-label hl4-text-red">Needs Work</div>
                        <div className="hl4-tier-range">0-44</div>
                      </div>
                      <div className="hl4-tier-card">
                        <div className="hl4-tier-label hl4-text-amber">Fair</div>
                        <div className="hl4-tier-range">45-79</div>
                      </div>
                      <div className="hl4-tier-card hl4-tier-optimal">
                        <div className="hl4-tier-label hl4-text-cyan">Optimal</div>
                        <div className="hl4-tier-range">80-100</div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="hl4-biomarkers">
                  <div className="hl4-bio-heading">Detailed Biomarkers</div>
                  {analytes.map((a) => (
                    <div key={a.name} className="hl4-bio-row">
                      <div className="hl4-bio-name">{a.name}</div>
                      <div className="hl4-bio-bar-bg">
                        <div className="hl4-bio-bar-gradient" />
                        {loaded && (
                          <div className="hl4-bio-bar-fill" style={{ width: `${a.pos}%`, background: a.color }} />
                        )}
                      </div>
                      <div className="hl4-bio-val">{a.value}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
