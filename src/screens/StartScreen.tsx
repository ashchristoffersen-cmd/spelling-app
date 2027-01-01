import { speak, useNoAustralianVoice } from '../ui/speech';
import styles from '../ui/ui.module.css';

export function StartScreen({ title, onStart }: { title: string; onStart: () => void }) {
  const noVoice = useNoAustralianVoice();
  function start() {
    speak('Five words first. Then the story.');
    onStart();
  }
  return (
    <main className={styles.screen}>
      <h1>{title}</h1>
      <p>Five words first. Then the story.</p>
      <button className={styles.primary} onClick={start}>Start</button>
      {noVoice && (
        <p className={styles.warning}>
          For a parent: no Australian English voice was found. On the iPad, open Settings, Accessibility, then the spoken
          content voices, and download an English (Australia) voice.
        </p>
      )}
    </main>
  );
}
