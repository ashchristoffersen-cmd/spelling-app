import { useState } from 'react';
import { buildWords, story } from './content/story';
import { BuildScreen } from './screens/BuildScreen';
import { FinishScreen } from './screens/FinishScreen';
import { StartScreen } from './screens/StartScreen';
import { StoryScreen } from './screens/StoryScreen';

type Screen = 'start' | 'build' | 'story' | 'finish';

export function App() {
  const [screen, setScreen] = useState<Screen>('start');
  const finish = () => setScreen('finish');

  if (screen === 'start') return <StartScreen title={story.title} onStart={() => setScreen('build')} />;
  if (screen === 'build') return <BuildScreen words={buildWords} onDone={() => setScreen('story')} onStop={finish} />;
  if (screen === 'story') return <StoryScreen story={story} onDone={finish} />;
  return <FinishScreen />;
}
