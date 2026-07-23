import React from 'react';
import HeroV5Base from '../hero-v5-border/HeroV5Base';

export default function HeroV5Copy1() {
  return (
    <HeroV5Base
      lockupFrameClass="hv5b-frame-1"
      headline={<>The most important blood test for your <span className="text-[var(--bot-red)]">Brain</span><span className="text-[var(--bot-cyan)]">.</span></>}
      subCopy={<>One drop at home. <span className="text-[var(--bot-red)]">Zero gatekeepers.</span></>}
      bodyCopy={'A lab-grade snapshot of the omega-3s protecting your brain — measured at the cellular level, delivered as one definitive score.'}
      showTrustRow={false}
    />
  );
}
