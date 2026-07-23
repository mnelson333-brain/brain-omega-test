import React from 'react';
import HeroV5Base from '../hero-v5-border/HeroV5Base';

export default function HeroV5Copy3() {
  return (
    <HeroV5Base
      lockupFrameClass="hv5b-frame-1"
      headline={<>The most important blood test for your <span className="text-[var(--bot-red)]">Brain</span><span className="text-[var(--bot-cyan)]">.</span></>}
      subCopy={<>One drop of blood. No doctor's order required. <span className="text-[var(--bot-red)]">Information that will change your brain and your life.</span></>}
      bodyCopy={"Six brain-critical fatty acid analytes, measured with precision. One score. Your Brain Omega Index — the benchmark you'll track for a lifetime."}
      showTrustRow={false}
    />
  );
}
