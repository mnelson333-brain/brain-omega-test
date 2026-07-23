import { PhraseGaugeBase } from './PhraseGaugeBase';

export function PhraseMeasureManageOptimize() {
  return (
    <PhraseGaugeBase
      phrase={
        <>
          <span className="text-[var(--bot-cyan)]">Measure,</span>{' '}
          <span className="text-[var(--bot-gold)]">Manage,</span>{' '}
          <span className="text-[var(--bot-red)]">Optimize</span>{' '}
          <span className="text-[#1D2939]">your</span>{' '}
          <span className="font-brand text-[var(--bot-red)]">Brain</span>
          <span className="block font-brand-light text-[#1D2939] mt-1">and your future</span>
        </>
      }
      accent="One score turns brain health from a guess into a plan."
    />
  );
}
