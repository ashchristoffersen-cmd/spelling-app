import { useState } from 'react';
import { makeTiles, praise, wrongBoxes } from '../engine/spelling';
import type { Word } from '../engine/types';
import { speak } from './speech';
import styles from './ui.module.css';

interface Props {
  name: string;
  word: Word;
  onDone: () => void;
}

/** Spell one word with tiles. Never shows the word before a second miss. */
export function SpellWord({ name, word, onDone }: Props) {
  const empty = () => word.g.map(() => null as string | null);
  const [tiles] = useState(() => makeTiles(word, Math.random));
  const [boxes, setBoxes] = useState(empty);
  const [marked, setMarked] = useState<number[]>([]);
  const [misses, setMisses] = useState(0);
  const [showing, setShowing] = useState(false);
  const [correct, setCorrect] = useState(false);

  function place(tile: string) {
    const i = boxes.indexOf(null);
    if (i < 0) return;
    setBoxes(boxes.map((b, j) => (j === i ? tile : b)));
    setMarked(marked.filter((m) => m !== i));
  }

  function clear(i: number) {
    setBoxes(boxes.map((b, j) => (j === i ? null : b)));
  }

  function check() {
    const wrong = wrongBoxes(boxes, word.g);
    if (!wrong.length) {
      setCorrect(true);
      speak(name);
      return;
    }
    setMarked(wrong);
    setMisses(misses + 1);
    if (misses >= 1) setShowing(true);
    speak(name);
  }

  function hide() {
    setShowing(false);
    setBoxes(empty());
    setMarked([]);
    speak(name);
  }

  if (showing) {
    return (
      <div className={styles.stack}>
        <p>Look at the word. Then hide it and spell it.</p>
        <p className={styles.bigWord}>{name}</p>
        <button className={styles.primary} onClick={hide}>Hide it</button>
      </div>
    );
  }

  return (
    <div className={styles.stack}>
      <div className={styles.row}>
        <button onClick={() => speak(name)}>Hear the word</button>
        <button onClick={() => speak(word.s)}>Hear the sentence</button>
      </div>
      <div className={styles.row}>
        {boxes.map((unit, i) => (
          <button
            key={i}
            className={marked.includes(i) ? styles.boxWrong : styles.box}
            aria-label={`Box ${i + 1}: ${unit ?? 'empty'}`}
            disabled={correct}
            onClick={() => clear(i)}
          >
            {unit}
          </button>
        ))}
      </div>
      {correct ? (
        <>
          <p role="status">{praise(word)}</p>
          <button className={styles.primary} onClick={onDone}>Next</button>
        </>
      ) : (
        <>
          <div className={styles.row}>
            {tiles.map((tile) => (
              <button key={tile} className={styles.tile} onClick={() => place(tile)}>{tile}</button>
            ))}
          </div>
          <p role="status">{marked.length ? 'Tap a marked box and try it again.' : ''}</p>
          <button className={styles.primary} disabled={boxes.includes(null)} onClick={check}>Check</button>
        </>
      )}
    </div>
  );
}
