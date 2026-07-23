import React from 'react';
import HeroV5Base from '../hero-v5-border/HeroV5Base';

export default function HeroV5Copy2() {
  return (
    <HeroV5Base
      lockupFrameClass="hv5b-frame-1"
      headline={<>The most important blood test for your <span className="text-[var(--bot-red)]">Brain</span><span className="text-[var(--bot-cyan)]">.</span></>}
      subCopy={<>Your kitchen table is the <span className="text-[var(--bot-red)]">new lab bench.</span></>}
      bodyCopy={'Clinical-grade analysis of your red blood cell membranes reveals exactly how well-defended your brain really is.'}
      showTrustRow={false}
    />
  );
}
