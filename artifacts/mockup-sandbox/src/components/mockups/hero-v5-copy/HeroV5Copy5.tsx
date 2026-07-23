import React from 'react';
import HeroV5Base from '../hero-v5-border/HeroV5Base';

export default function HeroV5Copy5() {
  return (
    <HeroV5Base
      lockupFrameClass="hv5b-frame-1"
      headline={<>The most important blood test for your <span className="text-[var(--bot-red)]">Brain</span><span className="text-[var(--bot-cyan)]">.</span></>}
      subCopy={<>Test at home. <span className="text-[var(--bot-red)]">Trust the science.</span></>}
      bodyCopy={'Certified lab chemistry quantifies your cellular omega levels and distills them into one clear, trackable number for your brain.'}
      showTrustRow={false}
    />
  );
}
