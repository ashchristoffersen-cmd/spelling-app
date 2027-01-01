import { useState } from 'react';
import { praise, splitWrongly, wrongBoxes } from '../engine/spelling';
import type { Word } from '../engine/types';
import { speak } from './speech';
import styles from './ui.module.css';

interface Props {
  name: string;
  word: Word;
  onDone: () => void;
}

const ALPHABET = [...'abcdefghijklmnopqrstuvwxyz'];

/** Spell one word letter by letter, one box per sound. Never shows the word before a second miss. */
export function SpellWord({ name, word, onDone }: Props) {
  const empty = () => word.g.map(() => '');
  const [boxes, setBoxes] = useState(empty);
  const [active, setActive] = useState(0);
  const [marked, setMarked] = useState<number[]>([]);
  const [misses, setMisses] = useState(0);
  const [showing, setShowing] = useState(false);
  const [correct, setCorrect] = useState(false);
  const [wrongSplit, setWrongSplit] = useState(false);

  function edit(i: number, letters: string) {
    setBoxes(boxes.map((b, j) => (j === i ? letters : b)));
    setMarked(marked.filter((m) => m !== i));
    setWrongSplit(false);
  }

  function select(i: number) {
    setActive(i);
    if (marked.includes(i)) edit(i, '');
  }

  function type(letter: string) {
    // No sound is spelled with more than four letters (as in "eigh").
    if (boxes[active].length < 4) edit(active, boxes[active] + letter);
  }

  function erase() {
    const i = boxes[active] || active === 0 ? active : active - 1;
    setActive(i);
    edit(i, boxes[i].slice(0, -1));
  }

  function check() {
    const wrong = wrongBoxes(boxes, word.g);
    if (!wrong.length) {
      setCorrect(true);
      speak(name);
      return;
    }
    setMarked(wrong);
    setActive(wrong[0]);
    // Right letters in the wrong boxes is not a spelling miss.
    if (splitWrongly(boxes, word.g)) {
      setWrongSplit(true);
      return;
    }
    setMisses(misses + 1);
    if (misses >= 1) setShowing(true);
    speak(name);
  }

  function hide() {
    setShowing(false);
    setBoxes(empty());
    setActive(0);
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
        {boxes.map((letters, i) => (
          <button
            key={i}
            className={[
              marked.includes(i) ? styles.boxWrong : styles.box,
              !correct && i === active ? styles.boxActive : '',
            ].join(' ')}
            aria-label={`Box ${i + 1}: ${letters || 'empty'}`}
            aria-pressed={!correct && i === active}
            disabled={correct}
            onClick={() => select(i)}
          >
            {letters}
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
          <p role="status">
            {wrongSplit
              ? 'Right letters. Put one sound in each box.'
              : marked.length
                ? 'Tap a marked box and try it again.'
                : 'One sound in each box.'}
          </p>
          <div className={styles.keys}>
            {ALPHABET.map((letter) => (
              <button key={letter} className={styles.key} onClick={() => type(letter)}>{letter}</button>
            ))}
            <button className={styles.wideKey} onClick={erase}>Delete</button>
            <button
              className={styles.wideKey}
              disabled={active === boxes.length - 1}
              onClick={() => select(active + 1)}
            >
              Next box
            </button>
          </div>
          <button className={styles.primary} disabled={boxes.includes('')} onClick={check}>Check</button>
        </>
      )}
    </div>
  );
}
