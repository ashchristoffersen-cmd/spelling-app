import styles from '../ui/ui.module.css';

export function FinishScreen() {
  return (
    <main className={styles.screen}>
      <h1>All done for today.</h1>
      <p>You can close the app now.</p>
    </main>
  );
}
