import { useState } from 'react';
import { bareWord } from '../engine/spelling';
import type { Choice, Story } from '../engine/types';
import { speak } from '../ui/speech';
import { SpellWord } from '../ui/SpellWord';
import styles from '../ui/ui.module.css';

export function StoryScreen({ story, onDone }: { story: Story; onDone: () => void }) {
  const [pageId, setPageId] = useState(story.start);
  const [choice, setChoice] = useState<Choice | null>(null);
  const page = story.pages[pageId];

  function choose(c: Choice) {
    speak(c.word, story.words[c.word].s);
    setChoice(c);
  }

  function turn(to: string) {
    setChoice(null);
    setPageId(to);
    window.scrollTo(0, 0);
  }

  return (
    <main className={styles.screen}>
      <header className={styles.header}>
        <button onClick={() => speak(...page.text)}>Read it to me</button>
        <button onClick={onDone}>Stop</button>
      </header>

      {choice ? (
        <div className={styles.stack}>
          <p>{choice.hint}</p>
          <SpellWord key={choice.word} name={choice.word} word={story.words[choice.word]} onDone={() => turn(choice.to)} />
          <button onClick={() => setChoice(null)}>Back to the page</button>
        </div>
      ) : (
        <>
          <article className={styles.story}>
            {page.text.map((paragraph) => (
              <p key={paragraph}>
                {paragraph.split(' ').map((token, i) => (
                  <span key={i}>
                    <button className={styles.word} onClick={() => speak(bareWord(token))}>{token}</button>{' '}
                  </span>
                ))}
              </p>
            ))}
          </article>
          <div className={styles.row}>
            {page.choices.map((c) => (
              <button key={c.word} className={styles.primary} onClick={() => choose(c)}>{c.hint}</button>
            ))}
            {!page.choices.length && <button className={styles.primary} onClick={onDone}>The end</button>}
          </div>
        </>
      )}
    </main>
  );
}
