import { PhraseGaugeBase } from './PhraseGaugeBase';

export function PhraseFuelQuestion() {
  return (
    <PhraseGaugeBase
      phrase={<>Is your brain getting the <span className="text-[var(--bot-cyan)]">omega-3s it needs?</span></>}
      accent="Your cells already know the answer. Now you can too."
    />
  );
}
