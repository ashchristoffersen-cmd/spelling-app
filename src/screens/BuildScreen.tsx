import { useState } from 'react';
import type { Story } from '../engine/types';
import { speak } from '../ui/speech';
import { SpellWord } from '../ui/SpellWord';
import styles from '../ui/ui.module.css';

interface Props {
  story: Story;
  onDone: () => void;
  onStop: () => void;
}

type Step = 'hear' | 'say' | 'sounds' | 'spell';

export function BuildScreen({ story, onDone, onStop }: Props) {
  const names = Object.keys(story.words);
  const [index, setIndex] = useState(0);
  const [step, setStep] = useState<Step>('hear');
  const [tapped, setTapped] = useState(0);
  const name = names[index];
  const word = story.words[name];

  function next() {
    if (index + 1 === names.length) return onDone();
    setIndex(index + 1);
    setStep('hear');
    setTapped(0);
  }

  return (
    <main className={styles.screen}>
      <header className={styles.header}>
        <span>Word {index + 1} of {names.length}</span>
        <button onClick={onStop}>Stop</button>
      </header>

      {step === 'hear' && (
        <div className={styles.stack}>
          <p>Listen to the word.</p>
          <button className={styles.primary} onClick={() => { speak(name, word.s); setStep('say'); }}>
            Hear it
          </button>
        </div>
      )}

      {step === 'say' && (
        <div className={styles.stack}>
          <p>Now you say the word.</p>
          <button onClick={() => speak(name, word.s)}>Hear it again</button>
          <button className={styles.primary} onClick={() => setStep('sounds')}>I said it</button>
        </div>
      )}

      {step === 'sounds' && (
        <div className={styles.stack}>
          <p>Say each sound. Tap a box for each one.</p>
          <div className={styles.row}>
            {word.g.map((_, i) => (
              <button
                key={i}
                className={i < tapped ? styles.boxTapped : styles.box}
                aria-label={`Sound ${i + 1}`}
                onClick={() => i === tapped && setTapped(i + 1)}
              />
            ))}
          </div>
          <button onClick={() => speak(name)}>Hear the word</button>
          <button className={styles.primary} disabled={tapped < word.g.length} onClick={() => setStep('spell')}>
            Spell it
          </button>
        </div>
      )}

      {step === 'spell' && <SpellWord key={name} name={name} word={word} onDone={next} />}
    </main>
  );
}
