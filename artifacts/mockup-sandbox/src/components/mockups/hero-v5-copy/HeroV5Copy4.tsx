import React from 'react';
import HeroV5Base from '../hero-v5-border/HeroV5Base';

export default function HeroV5Copy4() {
  return (
    <HeroV5Base
      lockupFrameClass="hv5b-frame-1"
      headline={<>The most important blood test for your <span className="text-[var(--bot-red)]">Brain</span><span className="text-[var(--bot-cyan)]">.</span></>}
      subCopy={<>From finger prick to <span className="text-[var(--bot-red)]">full picture.</span></>}
      bodyCopy={'Every cell membrane tells a story. Your report maps the exact fatty-acid levels your brain runs on — down to the decimal.'}
      showTrustRow={false}
    />
  );
}
