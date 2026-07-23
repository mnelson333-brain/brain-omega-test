import { PhraseGaugeBase } from './PhraseGaugeBase';

export function PhraseOneDrop() {
  return (
    <PhraseGaugeBase
      phrase={<>A few drops of blood. <span className="text-[var(--bot-red)]">A lifetime of clarity.</span></>}
      accent="Five minutes at home is all it takes to see inside your brain health."
    />
  );
}
