import type { Story, Word } from '../engine/types';
import extra from './stories/stage1-extra-words.json';
import data from './stories/stage1-story.json';

export const story: Story = data;

/** The Build round: the story's words, then the harder ones. */
export const buildWords: Record<string, Word> = { ...story.words, ...extra };
