import { PhraseGaugeBase } from './PhraseGaugeBase';

export function PhraseKnowYourNumber() {
  return (
    <PhraseGaugeBase
      phrase={<>Your brain has a number. <span className="text-[var(--bot-cyan)]">Do you know yours?</span></>}
      accent="One score. Six biomarkers. A clear picture of your brain health."
    />
  );
}
